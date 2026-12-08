import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Daily job (Vercel Cron): Gemini + Google Search grounding finds the latest
// Algerian export/import news and inserts it into public.trade_news.
// Env (Vercel → Settings → Environment Variables, never in GitHub):
//   GEMINI_API_KEY, SUPABASE_SERVICE_ROLE_KEY, CRON_SECRET, optional GEMINI_MODEL

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const CATEGORIES = ["actualite", "loi", "procedure", "institution", "marche", "evenement", "operation"] as const;
type Category = (typeof CATEGORIES)[number];

const OFFICIAL = /(^|\.)(gov\.dz|aps\.dz|joradp\.dz|bank-of-algeria\.dz|algex\.dz|caci\.dz|cagex\.dz|safex\.dz|douane\.gov\.dz|commerce\.gov\.dz|mf\.gov\.dz)$/i;

type Item = {
  published_at?: string;
  organisme?: string;
  category?: string;
  title_fr?: string; title_ar?: string; title_en?: string;
  summary_fr?: string; summary_ar?: string; summary_en?: string;
  source_label?: string;
  url?: string;
};

function algiersDate(d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Algiers" }).format(d);
}

function prompt(today: string) {
  return `Aujourd'hui nous sommes le ${today} (Algérie).
Cherche avec Google Search les actualités des dernières 48 heures sur le COMMERCE EXTÉRIEUR de l'Algérie, surtout l'EXPORTATION (et l'importation si cela concerne les exportateurs) :
- lois, décrets, arrêtés (JORADP), loi de finances, droits de douane, interdictions/levées ;
- procédures et documents (domiciliation, certificats d'origine, plateformes numériques, délais) ;
- institutions : Ministère du Commerce extérieur et de la Promotion des exportations, Douanes, Banque d'Algérie, ALGEX, CACI, CAGEX, ports, ZLECAf ;
- chiffres, nouveaux marchés, opérations d'export, salons et événements.
Cherche en arabe, en français et en anglais. Sources préférées : aps.dz, joradp.dz, commerce.gov.dz, douane.gov.dz, El Moudjahid, Echorouk, TSA, Algérie360, Ennahar, El Watan, Radio Algérienne.
N'invente RIEN. Ignore les rumeurs et les doublons. Si rien de nouveau, renvoie [].

Réponds UNIQUEMENT avec un tableau JSON (sans texte autour, sans \`\`\`), 0 à 8 objets :
{"published_at":"YYYY-MM-DD","organisme":"organisme concerné en français","category":"loi|procedure|institution|marche|evenement|operation|actualite","title_fr":"...","title_ar":"...","title_en":"...","summary_fr":"1-2 phrases : ce qui s'est passé et l'impact pratique pour les exportateurs","summary_ar":"...","summary_en":"...","source_label":"nom du média ou de l'organisme","url":"URL https exacte de l'article"}
Titres max 200 caractères, résumés max 400, reformulés avec tes mots.`;
}

function extractJson(text: string): Item[] {
  const s = text.indexOf("[");
  const e = text.lastIndexOf("]");
  if (s < 0 || e <= s) return [];
  try {
    const v = JSON.parse(text.slice(s, e + 1));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

// Grounding links are Google redirect URLs; follow them to the real article.
async function resolveUrl(u: string): Promise<string> {
  if (!/vertexaisearch\.cloud\.google\.com\/grounding-api-redirect/.test(u)) return u;
  try {
    const r = await fetch(u, { redirect: "manual", signal: AbortSignal.timeout(8000) });
    return r.headers.get("location") || u;
  } catch {
    return u;
  }
}

const host = (u: string) => {
  try { return new URL(u).hostname.replace(/^www\./, "").toLowerCase(); } catch { return ""; }
};

const clip = (s: unknown, n: number) => String(s ?? "").trim().slice(0, n);

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const key = process.env.GEMINI_API_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ejzixksomjkrzhnvfwif.supabase.co";
  if (!key || !serviceKey) {
    return NextResponse.json({ error: "missing GEMINI_API_KEY or SUPABASE_SERVICE_ROLE_KEY" }, { status: 500 });
  }

  const today = algiersDate();
  const models = [process.env.GEMINI_MODEL, "gemini-flash-latest", "gemini-2.5-flash"].filter(Boolean) as string[];

  let text = "";
  let sources: string[] = [];
  let used = "";
  const errors: string[] = [];
  for (const model of models) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt(today) }] }],
          tools: [{ google_search: {} }],
          generationConfig: { temperature: 0.2 },
        }),
        signal: AbortSignal.timeout(45000),
      });
      if (!r.ok) { errors.push(`${model}: ${r.status} ${(await r.text()).slice(0, 200)}`); continue; }
      const data = await r.json();
      const cand = data?.candidates?.[0];
      text = (cand?.content?.parts || []).map((p: { text?: string }) => p.text || "").join("");
      sources = (cand?.groundingMetadata?.groundingChunks || [])
        .map((c: { web?: { uri?: string } }) => c.web?.uri)
        .filter(Boolean);
      used = model;
      if (text) break;
    } catch (e) {
      errors.push(`${model}: ${(e as Error).message}`);
    }
  }
  if (!text) return NextResponse.json({ ok: false, errors }, { status: 502 });

  // Only keep items whose link really came from the Google Search results.
  const resolvedSources = await Promise.all(sources.map(resolveUrl));
  const sourceHosts = new Set(resolvedSources.map(host).filter(Boolean));

  const rows = [];
  for (const it of extractJson(text)) {
    let url = clip(it.url, 1000);
    url = await resolveUrl(url);
    const h = host(url);
    if (!/^https:\/\//.test(url) || !h || !sourceHosts.has(h)) continue;
    if (!it.title_fr || !it.title_ar || !it.summary_fr) continue;
    const category: Category = (CATEGORIES as readonly string[]).includes(String(it.category))
      ? (it.category as Category) : "actualite";
    const pub = /^\d{4}-\d{2}-\d{2}$/.test(String(it.published_at)) ? String(it.published_at) : today;
    rows.push({
      bulletin_date: today,
      published_at: pub > today ? today : pub,
      organisme: clip(it.organisme || it.source_label || "Commerce extérieur", 120),
      category,
      title_fr: clip(it.title_fr, 200), title_ar: clip(it.title_ar, 200), title_en: clip(it.title_en || it.title_fr, 200),
      summary_fr: clip(it.summary_fr, 400), summary_ar: clip(it.summary_ar, 400), summary_en: clip(it.summary_en || it.summary_fr, 400),
      source_label: clip(it.source_label || h, 120),
      url,
      is_official: OFFICIAL.test(h),
      published: true,
    });
  }

  const db = createClient(sbUrl, serviceKey, { auth: { persistSession: false } });
  let inserted = 0;
  if (rows.length) {
    const { data, error } = await db
      .from("trade_news")
      .upsert(rows, { onConflict: "url,title_fr", ignoreDuplicates: true })
      .select("url");
    if (error) return NextResponse.json({ ok: false, model: used, error: error.message }, { status: 500 });
    inserted = data?.length || 0;
  }

  return NextResponse.json({ ok: true, date: today, model: used, found: rows.length, inserted, errors });
}
