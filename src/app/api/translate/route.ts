import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Admin-only: translates a news title + text into FR / AR / EN with Gemini.
export const runtime = "nodejs";

const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ejzixksomjkrzhnvfwif.supabase.co";
const SB_ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_DgNQiB04xrJa7q2LV1diuA_bn7_B853";

export async function POST(req: Request) {
  const auth = req.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const db = createClient(SB_URL, SB_ANON, { auth: { persistSession: false }, global: { headers: { Authorization: auth } } });
  const { data: isAdmin } = await db.rpc("is_admin");
  if (!isAdmin) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "GEMINI_API_KEY manquante dans Vercel" }, { status: 500 });

  const body = await req.json().catch(() => ({}));
  const title = String(body.title || "").slice(0, 300);
  const text = String(body.text || "").slice(0, 1500);
  if (!title) return NextResponse.json({ error: "titre vide" }, { status: 400 });

  const prompt = `Traduis cette information sur le commerce extérieur algérien en français, arabe (arabe standard) et anglais.
Garde le sens exact, les chiffres, les noms et les numéros de textes. Style clair et professionnel. Ne rajoute rien.
Titre : ${title}
Texte : ${text || "(vide)"}
Réponds UNIQUEMENT avec ce JSON : {"title_fr":"","title_ar":"","title_en":"","summary_fr":"","summary_ar":"","summary_en":""}
(laisse les summary vides si le texte est vide).`;

  const models = [process.env.GEMINI_MODEL, "gemini-flash-latest", "gemini-2.5-flash"].filter(Boolean) as string[];
  for (const model of models) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.1, responseMimeType: "application/json" },
        }),
        signal: AbortSignal.timeout(30000),
      });
      if (!r.ok) continue;
      const data = await r.json();
      const out = (data?.candidates?.[0]?.content?.parts || []).map((p: { text?: string }) => p.text || "").join("");
      const json = JSON.parse(out.slice(out.indexOf("{"), out.lastIndexOf("}") + 1));
      return NextResponse.json(json);
    } catch {
      /* try next model */
    }
  }
  return NextResponse.json({ error: "traduction indisponible" }, { status: 502 });
}
