"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient, type Session } from "@supabase/supabase-js";
import {
  Users, CalendarDays, Globe2, Briefcase, Gauge, Bot, Newspaper, LogOut, RefreshCw, Download,
  Search, MessageCircle, Phone, Mail, Check, Trash2, Loader2, Lock, Eye, EyeOff, Plus, X, ImagePlus, Images, Megaphone, Pencil,
} from "lucide-react";

// Same public Supabase project as the site. Data is protected by RLS:
// only signed-in users whose e-mail is in admin_emails can read it.
const supabase = createClient(
  "https://tussqnweiyhxusudhbrm.supabase.co",
  "sb_publishable_lQbaxEDCONNT4earmFZ3cg_Squ1nz0c",
  { auth: { persistSession: true, storageKey: "ds-admin" } },
);

type Row = Record<string, unknown> & { id: string; created_at: string };
type TabKey = "network" | "bookings" | "investors" | "projects" | "readiness" | "assistant" | "news" | "posts" | "products";

const TABS: { key: TabKey; table: string; label: string; icon: React.ElementType; cols: [string, string][]; flag?: { col: string; on: string; off: string } }[] = [
  { key: "network", table: "network_members", label: "Réseau", icon: Users, flag: { col: "approved", on: "Publié", off: "En attente" },
    cols: [["created_at", "Date"], ["kind", "Type"], ["company", "Entreprise"], ["contact_name", "Contact"], ["phone", "Téléphone"], ["email", "E-mail"], ["country", "Pays"], ["sector", "Secteur"], ["products", "Produits / besoins"]] },
  { key: "bookings", table: "bookings", label: "Rendez-vous", icon: CalendarDays,
    cols: [["created_at", "Reçu le"], ["status", "Statut"], ["full_name", "Nom"], ["company", "Entreprise"], ["phone", "Téléphone"], ["email", "E-mail"], ["topic", "Sujet"], ["duration", "Durée"], ["preferred_date", "Date souhaitée"], ["preferred_time", "Heure"], ["message", "Message"]] },
  { key: "investors", table: "investor_profiles", label: "Investisseurs", icon: Globe2,
    cols: [["created_at", "Date"], ["full_name", "Nom"], ["organization", "Organisation"], ["country", "Pays"], ["email", "E-mail"], ["phone", "Téléphone"], ["sectors", "Secteurs"], ["ticket", "Montant"], ["deal_type", "Partenariat"], ["message", "Message"]] },
  { key: "projects", table: "investment_projects", label: "Projets", icon: Briefcase, flag: { col: "approved", on: "Publié", off: "En attente" },
    cols: [["created_at", "Date"], ["title", "Projet"], ["company", "Entreprise"], ["contact_name", "Contact"], ["phone", "Téléphone"], ["email", "E-mail"], ["wilaya", "Wilaya"], ["sector", "Secteur"], ["amount_range", "Montant"], ["deal_type", "Partenariat"], ["stage", "Stade"], ["description", "Description"]] },
  { key: "readiness", table: "readiness_results", label: "Scores export", icon: Gauge,
    cols: [["created_at", "Date"], ["score", "Score"], ["target_country", "Pays visé"], ["contact", "Contact"]] },
  { key: "assistant", table: "assistant_messages", label: "Questions IA", icon: Bot,
    cols: [["created_at", "Date"], ["lang", "Langue"], ["journey", "Parcours"], ["question", "Question"]] },
  { key: "news", table: "trade_news", label: "Actualités", icon: Newspaper, flag: { col: "published", on: "En ligne", off: "Masqué" },
    cols: [["bulletin_date", "Bulletin"], ["category", "Catégorie"], ["organisme", "Organisme"], ["title_fr", "Titre"], ["source_label", "Source"], ["url", "Lien"]] },
  { key: "posts", table: "posts", label: "Articles & événements", icon: Images, flag: { col: "published", on: "En ligne", off: "Masqué" },
    cols: [["event_date", "Date"], ["cover_url", "Photo"], ["title", "Titre"], ["location", "Lieu"], ["gallery", "Galerie"], ["body", "Texte"]] },
  { key: "products", table: "product_ads", label: "Produits (bande)", icon: Megaphone, flag: { col: "published", on: "En ligne", off: "Masqué" },
    cols: [["photo_url", "Photo"], ["name_fr", "Produit"], ["name_ar", "Nom (arabe)"], ["company", "Entreprise"], ["sort", "Ordre"], ["created_at", "Ajouté le"]] },
];

type FieldType = "text" | "email" | "tel" | "textarea" | "select" | "date" | "time" | "number" | "checkbox" | "url" | "image" | "images";
type Field = { k: string; l: string; t: FieldType; req?: boolean; opts?: string[]; def?: string | boolean | number; full?: boolean };
const today = () => new Date().toISOString().slice(0, 10);
const FIELDS: Partial<Record<TabKey, Field[]>> = {
  network: [
    { k: "kind", l: "Type", t: "select", req: true, opts: ["exporter", "importer", "partner"], def: "exporter" },
    { k: "company", l: "Entreprise", t: "text", req: true }, { k: "contact_name", l: "Contact", t: "text", req: true },
    { k: "phone", l: "Téléphone", t: "tel" }, { k: "email", l: "E-mail", t: "email" },
    { k: "country", l: "Pays", t: "text" }, { k: "sector", l: "Secteur", t: "text" },
    { k: "products", l: "Produits / besoins", t: "textarea", full: true },
    { k: "approved", l: "Publier sur le site", t: "checkbox", def: true },
  ],
  bookings: [
    { k: "full_name", l: "Nom du client", t: "text", req: true }, { k: "phone", l: "Téléphone", t: "tel", req: true },
    { k: "company", l: "Entreprise", t: "text" }, { k: "email", l: "E-mail", t: "email" },
    { k: "topic", l: "Sujet", t: "select", req: true, opts: ["export", "import", "market", "opportunity", "admin", "other"], def: "export" },
    { k: "duration", l: "Durée (min)", t: "select", opts: ["30", "60"], def: "30" },
    { k: "preferred_date", l: "Date", t: "date", def: today() }, { k: "preferred_time", l: "Heure", t: "time" },
    { k: "status", l: "Statut", t: "select", opts: ["new", "confirmed", "done", "cancelled"], def: "confirmed" },
    { k: "message", l: "Notes", t: "textarea", full: true },
  ],
  investors: [
    { k: "full_name", l: "Nom", t: "text", req: true }, { k: "organization", l: "Organisation", t: "text" },
    { k: "country", l: "Pays", t: "text", req: true }, { k: "email", l: "E-mail", t: "email", req: true },
    { k: "phone", l: "Téléphone", t: "tel" }, { k: "sectors", l: "Secteurs", t: "text" },
    { k: "ticket", l: "Montant", t: "select", opts: ["lt100k", "100k-500k", "500k-2m", "2m-10m", "gt10m", "undisclosed"], def: "undisclosed" },
    { k: "deal_type", l: "Partenariat", t: "select", opts: ["jv", "offtake", "equity", "supply", "industrial", "other"], def: "jv" },
    { k: "message", l: "Notes", t: "textarea", full: true },
  ],
  projects: [
    { k: "company", l: "Entreprise", t: "text", req: true }, { k: "contact_name", l: "Contact", t: "text", req: true },
    { k: "phone", l: "Téléphone", t: "tel", req: true }, { k: "email", l: "E-mail", t: "email" },
    { k: "wilaya", l: "Wilaya", t: "text" }, { k: "sector", l: "Secteur", t: "text", req: true },
    { k: "title", l: "Titre du projet (affiché sur le site)", t: "text", req: true, full: true },
    { k: "amount_range", l: "Montant", t: "select", opts: ["lt100k", "100k-500k", "500k-2m", "2m-10m", "gt10m", "undisclosed"], def: "undisclosed" },
    { k: "deal_type", l: "Partenariat", t: "select", req: true, opts: ["jv", "offtake", "equity", "supply", "industrial", "other"], def: "offtake" },
    { k: "stage", l: "Stade", t: "select", opts: ["idea", "running", "expansion", "export"], def: "running" },
    { k: "description", l: "Description (affichée sans le nom de l’entreprise)", t: "textarea", full: true },
    { k: "approved", l: "Publier sur le site", t: "checkbox", def: true },
  ],
  news: [
    { k: "bulletin_date", l: "Date du bulletin", t: "date", def: today() }, { k: "published_at", l: "Date de la source", t: "date", def: today() },
    { k: "organisme", l: "Organisme (ex. Douanes algériennes)", t: "text", req: true },
    { k: "category", l: "Catégorie", t: "select", req: true, opts: ["loi", "procedure", "institution", "marche", "evenement", "operation", "actualite"], def: "actualite" },
    { k: "title_fr", l: "Titre (français)", t: "text", req: true, full: true },
    { k: "title_ar", l: "Titre (arabe)", t: "text", full: true }, { k: "title_en", l: "Titre (anglais)", t: "text", full: true },
    { k: "summary_fr", l: "Résumé (français)", t: "textarea", full: true }, { k: "summary_ar", l: "Résumé (arabe)", t: "textarea", full: true },
    { k: "summary_en", l: "Résumé (anglais)", t: "textarea", full: true },
    { k: "source_label", l: "Source (ex. APS)", t: "text", req: true }, { k: "url", l: "Lien de la source (https://…)", t: "url", req: true },
    { k: "is_official", l: "Source officielle", t: "checkbox", def: false }, { k: "published", l: "Afficher sur le site", t: "checkbox", def: true },
  ],
  products: [
    { k: "photo_url", l: "Photo du produit (carrée de préférence)", t: "image", req: true, full: true },
    { k: "name_fr", l: "Nom du produit (français)", t: "text", req: true }, { k: "name_ar", l: "Nom (arabe)", t: "text" },
    { k: "name_en", l: "Nom (anglais)", t: "text" }, { k: "company", l: "Entreprise / marque", t: "text" },
    { k: "link", l: "Lien (optionnel, sinon WhatsApp)", t: "url" }, { k: "sort", l: "Ordre d’affichage (0 = en premier)", t: "number", def: 0 },
    { k: "published", l: "Afficher dans la bande", t: "checkbox", def: true },
  ],
  posts: [
    { k: "title", l: "Titre", t: "text", req: true, full: true },
    { k: "event_date", l: "Date de l’événement", t: "date", def: today() }, { k: "location", l: "Lieu (ex. SAFEX, Alger)", t: "text" },
    { k: "lang", l: "Langue du texte", t: "select", opts: ["fr", "ar", "en"], def: "fr" },
    { k: "body", l: "Texte de l’article", t: "textarea", full: true },
    { k: "cover_url", l: "Photo principale", t: "image", full: true },
    { k: "gallery", l: "Autres photos (galerie)", t: "images", full: true },
    { k: "published", l: "Publier sur le site", t: "checkbox", def: true },
  ],
};
const OPT_LABEL: Record<string, string> = { fr: "Français", ar: "العربية", en: "English", "30": "30 min", "60": "60 min",
  loi: "Loi", procedure: "Procédure", institution: "Organisme", marche: "Marché / chiffres", evenement: "Événement", operation: "Opération export", actualite: "Actualité" };

async function resizeImage(file: File, max = 1600): Promise<Blob> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    return await new Promise<Blob>((res) => c.toBlob((b) => res(b || file), "image/jpeg", 0.82));
  } finally { URL.revokeObjectURL(url); }
}
async function uploadImage(file: File): Promise<string> {
  const blob = await resizeImage(file);
  const ext = blob.type === "image/gif" ? "gif" : blob.type === "image/png" ? "png" : blob.type === "image/webp" ? "webp" : "jpg";
  const path = `posts/${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, blob, { contentType: blob.type || "image/jpeg", upsert: false });
  if (error) throw error;
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}

function AddModal({ tab, label, onClose, onSaved, row }: { tab: TabKey; label: string; onClose: () => void; onSaved: (row: Row) => void; row?: Row }) {
  const fields = FIELDS[tab]!;
  const init: Record<string, unknown> = {};
  fields.forEach((f) => {
    const cur = row?.[f.k];
    if (row && cur !== undefined && cur !== null) init[f.k] = f.t === "date" ? String(cur).slice(0, 10) : f.t === "number" || f.k === "duration" ? String(cur) : cur;
    else init[f.k] = f.t === "images" ? [] : row && f.t === "checkbox" ? false : f.def ?? (f.t === "checkbox" ? false : "");
  });
  const [v, setV] = useState<Record<string, unknown>>(init);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const table = TABS.find((t) => t.key === tab)!.table;

  const onFiles = async (k: string, files: FileList | null, multi: boolean) => {
    if (!files?.length) return;
    setUploading(true); setError("");
    try {
      const urls: string[] = [];
      for (const f of Array.from(files).slice(0, multi ? 20 : 1)) urls.push(await uploadImage(f));
      setV((x) => ({ ...x, [k]: multi ? [...((x[k] as string[]) || []), ...urls] : urls[0] }));
    } catch (e) { setError("Échec de l’envoi de la photo : " + (e as Error).message); }
    setUploading(false);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const missing = fields.find((f) => f.req && (f.t === "image" ? !v[f.k] : false));
    if (missing) { setError(`Ajoutez : ${missing.l}`); return; }
    setBusy(true); setError("");
    const payload: Record<string, unknown> = {};
    fields.forEach((f) => {
      const x = v[f.k];
      if (f.t === "checkbox") payload[f.k] = !!x;
      else if (f.t === "images") payload[f.k] = x || [];
      else if (f.k === "duration") payload[f.k] = Number(x || 30);
      else if (f.t === "number") payload[f.k] = Number(x || 0);
      else payload[f.k] = typeof x === "string" ? (x.trim() || null) : x ?? null;
    });
    const { data, error } = row
      ? await supabase.from(table).update(payload).eq("id", row.id).select("*").single()
      : await supabase.from(table).insert(payload).select("*").single();
    setBusy(false);
    if (error) { setError(error.message); return; }
    onSaved(data as Row);
  };

  const inp = (f: Field) => {
    const common = { required: f.req, className: "field mt-1", value: String(v[f.k] ?? ""), onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV({ ...v, [f.k]: e.target.value }) };
    if (f.t === "textarea") return <textarea rows={f.k === "body" ? 8 : 3} {...common} dir="auto" />;
    if (f.t === "select") return <select {...common}>{f.opts!.map((o) => <option key={o} value={o}>{OPT_LABEL[o] || LABELS[o] || o}</option>)}</select>;
    if (f.t === "checkbox") return (
      <label className="mt-1 flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={!!v[f.k]} onChange={(e) => setV({ ...v, [f.k]: e.target.checked })} className="h-4 w-4 accent-[#c9a227]" />Oui</label>
    );
    if (f.t === "image" || f.t === "images") {
      const multi = f.t === "images";
      const list = multi ? ((v[f.k] as string[]) || []) : v[f.k] ? [String(v[f.k])] : [];
      return (
        <div className="mt-1">
          <div className="flex flex-wrap gap-2">
            {list.map((u, i) => (
              <div key={u} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={u} alt="" className="h-20 w-28 rounded-lg object-cover ring-1 ring-ink/10" />
                <button type="button" onClick={() => setV({ ...v, [f.k]: multi ? list.filter((_, j) => j !== i) : "" })} className="absolute -end-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-red-600 text-white"><X size={12} /></button>
              </div>
            ))}
            <label className="grid h-20 w-28 cursor-pointer place-items-center rounded-lg border-2 border-dashed border-ink/20 text-muted hover:border-brand">
              {uploading ? <Loader2 className="animate-spin" size={18} /> : <span className="flex flex-col items-center gap-1 text-[11px] font-semibold"><ImagePlus size={18} />{multi ? "Ajouter" : list.length ? "Changer" : "Choisir"}</span>}
              <input type="file" accept="image/*" multiple={multi} className="hidden" onChange={(e) => { onFiles(f.k, e.target.files, multi); e.target.value = ""; }} />
            </label>
          </div>
        </div>
      );
    }
    return <input type={f.t} {...common} dir={f.k.endsWith("_ar") ? "rtl" : "auto"} />;
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={onClose}>
      <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-cream p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">{row ? "Modifier" : "Ajouter"} — {label}</h2>
          <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-white"><X size={16} /></button>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.k} className={f.full || f.t === "textarea" ? "sm:col-span-2" : ""}>
              <span className="text-xs font-semibold text-muted">{f.l}{f.req ? " *" : ""}</span>
              {inp(f)}
            </div>
          ))}
        </div>
        {error && <p className="mt-3 text-sm font-medium text-red-600">{error}</p>}
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold ring-1 ring-ink/10">Annuler</button>
          <button type="submit" disabled={busy || uploading} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-gold-light disabled:opacity-60">
            {busy ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}

const SITE_NEWS_URL = "https://dsexport.vercel.app/#bulletin";
const NEWS_UI = {
  ar: { h: "إضافة خبر أو معلومة تصدير", lang: "لغة الكتابة", title: "العنوان", text: "نص الخبر / المعلومة", cat: "القسم", org: "الجهة المعنية", link: "رابط المصدر (اختياري)", date: "التاريخ", tr: "ترجمة تلقائية", trs: "الترجمات (راجعها قبل النشر)", pub: "نشر الآن على الموقع", save: "نشر", cancel: "إلغاء", hint: "يكفي أن تكتب بلغة واحدة: الترجمة إلى اللغتين الأخريين تتم تلقائياً عند النشر.", excl: "سيظهر الخبر بعلامة «حصري DS EXPORT» إن لم تضع رابط مصدر." },
  fr: { h: "Ajouter une actualité / info export", lang: "Langue de rédaction", title: "Titre", text: "Texte de l’information", cat: "Rubrique", org: "Organisme concerné", link: "Lien de la source (optionnel)", date: "Date", tr: "Traduire automatiquement", trs: "Traductions (vérifiez avant de publier)", pub: "Publier maintenant sur le site", save: "Publier", cancel: "Annuler", hint: "Écrivez dans une seule langue : la traduction dans les deux autres se fait automatiquement à la publication.", excl: "Sans lien de source, l’info apparaît avec le badge « Exclusif DS EXPORT »." },
};
const NEWS_CATS: [string, string, string][] = [
  ["loi", "⚖️ قوانين وتنظيمات", "⚖️ Lois et réglementation"],
  ["procedure", "📋 إجراءات ووثائق", "📋 Procédures et documents"],
  ["institution", "🏛️ هيئات ومؤسسات", "🏛️ Organismes"],
  ["marche", "📊 أرقام وأسواق", "📊 Chiffres et marchés"],
  ["evenement", "📅 معارض وفعاليات", "📅 Salons et événements"],
  ["operation", "🚢 عمليات تصدير", "🚢 Opérations d’export"],
  ["actualite", "📰 خبر عام", "📰 Actualité"],
];

function NewsModal({ onClose, onSaved }: { onClose: () => void; onSaved: (row: Row) => void }) {
  const [lang, setLang] = useState<"ar" | "fr" | "en">("ar");
  const ui = lang === "ar" ? NEWS_UI.ar : NEWS_UI.fr;
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [category, setCategory] = useState("actualite");
  const [organisme, setOrganisme] = useState("DS EXPORT");
  const [url, setUrl] = useState("");
  const [date, setDate] = useState(today());
  const [published, setPublished] = useState(true);
  const [tr, setTr] = useState<Record<string, string> | null>(null);
  const [busy, setBusy] = useState<"" | "tr" | "save">("");
  const [error, setError] = useState("");

  const translate = async (): Promise<Record<string, string> | null> => {
    setBusy("tr"); setError("");
    try {
      const { data: s } = await supabase.auth.getSession();
      const r = await fetch("/api/translate", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${s.session?.access_token || ""}` },
        body: JSON.stringify({ title, text }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "erreur");
      const out: Record<string, string> = {};
      for (const k of ["title_fr", "title_ar", "title_en", "summary_fr", "summary_ar", "summary_en"]) out[k] = String(j[k] || "");
      out[`title_${lang}`] = title; if (text) out[`summary_${lang}`] = text;
      setTr(out);
      return out;
    } catch (e) {
      setError((lang === "ar" ? "تعذّرت الترجمة التلقائية: " : "Traduction impossible : ") + (e as Error).message);
      return null;
    } finally { setBusy(""); }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    let t = tr;
    if (!t) t = await translate();
    // Without translation, keep the original text in every language.
    const g = (k: string, fallback: string) => (t?.[k] || "").trim() || fallback;
    setBusy("save"); setError("");
    const link = url.trim();
    const host = (() => { try { return new URL(link).hostname.replace(/^www\./, ""); } catch { return ""; } })();
    const payload = {
      bulletin_date: date, published_at: date, category,
      organisme: (organisme.trim() || "DS EXPORT").slice(0, 80),
      title_fr: g("title_fr", title).slice(0, 300), title_ar: g("title_ar", title).slice(0, 300), title_en: g("title_en", title).slice(0, 300),
      summary_fr: g("summary_fr", text) || null, summary_ar: g("summary_ar", text) || null, summary_en: g("summary_en", text) || null,
      source_label: link ? (host || "Source").slice(0, 120) : "DS EXPORT",
      url: /^https:\/\//.test(link) ? link : SITE_NEWS_URL,
      is_official: /(^|\.)(gov\.dz|aps\.dz|joradp\.dz|bank-of-algeria\.dz|algex\.dz|caci\.dz|cagex\.dz|safex\.dz)$/i.test(host),
      published,
    };
    if (link && !/^https:\/\//.test(link)) { setBusy(""); setError(lang === "ar" ? "الرابط يجب أن يبدأ بـ https://" : "Le lien doit commencer par https://"); return; }
    const { data, error } = await supabase.from("trade_news").insert(payload).select("*").single();
    setBusy("");
    if (error) { setError(error.message); return; }
    onSaved(data as Row);
  };

  const L = (s: string, el: React.ReactNode, full = false) => (
    <div className={full ? "sm:col-span-2" : ""}><span className="text-xs font-semibold text-muted">{s}</span>{el}</div>
  );
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={onClose}>
      <form onSubmit={save} onClick={(e) => e.stopPropagation()} dir={dir} className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-cream p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">{ui.h}</h2>
          <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-white"><X size={16} /></button>
        </div>
        <p className="mt-2 text-xs text-muted">{ui.hint}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {L(ui.lang, <select className="field mt-1" value={lang} onChange={(e) => { setLang(e.target.value as "ar" | "fr" | "en"); setTr(null); }}>
            <option value="ar">العربية</option><option value="fr">Français</option><option value="en">English</option></select>)}
          {L(ui.cat, <select className="field mt-1" value={category} onChange={(e) => setCategory(e.target.value)}>
            {NEWS_CATS.map(([k, ar, fr]) => <option key={k} value={k}>{lang === "ar" ? ar : fr}</option>)}</select>)}
          {L(ui.title + " *", <input required maxLength={300} dir="auto" className="field mt-1" value={title} onChange={(e) => { setTitle(e.target.value); setTr(null); }} />, true)}
          {L(ui.text, <textarea rows={5} maxLength={1500} dir="auto" className="field mt-1" value={text} onChange={(e) => { setText(e.target.value); setTr(null); }} />, true)}
          {L(ui.org, <input maxLength={80} dir="auto" className="field mt-1" value={organisme} onChange={(e) => setOrganisme(e.target.value)} placeholder="Douanes algériennes, ALGEX, CACI…" />)}
          {L(ui.date, <input type="date" className="field mt-1" value={date} onChange={(e) => setDate(e.target.value)} />)}
          {L(ui.link, <input type="url" dir="ltr" className="field mt-1" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" />, true)}
        </div>
        {!url.trim() && <p className="mt-2 text-xs font-semibold text-brand-dark">★ {ui.excl}</p>}

        <div className="mt-4">
          <button type="button" disabled={!title.trim() || !!busy} onClick={translate} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-ink/10 disabled:opacity-50">
            {busy === "tr" ? <Loader2 size={15} className="animate-spin" /> : <Globe2 size={15} />}{ui.tr}
          </button>
        </div>
        {tr && (
          <div className="mt-3 grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-ink/5 sm:grid-cols-2">
            <p className="text-xs font-bold text-muted sm:col-span-2">{ui.trs}</p>
            {(["fr", "ar", "en"] as const).filter((l) => l !== lang).flatMap((l) => [
              <div key={"t" + l} className="sm:col-span-2"><span className="text-[11px] font-semibold uppercase text-muted">{l} — {ui.title}</span>
                <input dir={l === "ar" ? "rtl" : "ltr"} className="field mt-1" value={tr[`title_${l}`]} onChange={(e) => setTr({ ...tr, [`title_${l}`]: e.target.value })} /></div>,
              text ? <div key={"s" + l} className="sm:col-span-2"><span className="text-[11px] font-semibold uppercase text-muted">{l} — {ui.text}</span>
                <textarea rows={3} dir={l === "ar" ? "rtl" : "ltr"} className="field mt-1" value={tr[`summary_${l}`]} onChange={(e) => setTr({ ...tr, [`summary_${l}`]: e.target.value })} /></div> : null,
            ])}
          </div>
        )}

        <label className="mt-4 flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} className="h-4 w-4 accent-[#c9a227]" />{ui.pub}</label>
        {error && <p className="mt-3 text-sm font-medium text-red-600">{error}</p>}
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold ring-1 ring-ink/10">{ui.cancel}</button>
          <button type="submit" disabled={!!busy || !title.trim()} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-gold-light disabled:opacity-60">
            {busy ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}{ui.save}
          </button>
        </div>
      </form>
    </div>
  );
}

const LABELS: Record<string, string> = {
  exporter: "Exportateur", importer: "Acheteur étranger", partner: "Partenaire",
  export: "Export", import: "Import", market: "Nouveau marché", opportunity: "Opportunité", admin: "Administratif", other: "Autre",
  jv: "Joint-venture", offtake: "Achat garanti", equity: "Participation", supply: "Approvisionnement", industrial: "Industriel",
  "lt100k": "< 100 k$", "100k-500k": "100–500 k$", "500k-2m": "0,5–2 M$", "2m-10m": "2–10 M$", "gt10m": "> 10 M$", undisclosed: "Non communiqué",
  idea: "Idée", running: "En activité", expansion: "Extension",
  new: "Nouveau", confirmed: "Confirmé", done: "Terminé", cancelled: "Annulé",
};

const fmtDate = (v: unknown) => {
  if (typeof v !== "string") return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return new Date(v + "T12:00:00").toLocaleDateString("fr-FR");
  const d = new Date(v);
  return isNaN(+d) ? v : d.toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
};
const show = (k: string, v: unknown) => {
  if (v === null || v === undefined || v === "") return "—";
  if (k === "created_at" || k.endsWith("_date") || k === "published_at") return fmtDate(v);
  if (k === "duration") return `${v} min`;
  if (k === "score") return `${v} %`;
  if (typeof v === "string" && LABELS[v]) return LABELS[v];
  return String(v);
};
const waNum = (p: unknown) => {
  if (typeof p !== "string") return null;
  let d = p.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0") && d.length === 10) d = "213" + d.slice(1);
  return d.length >= 9 ? d : null;
};

function toCSV(rows: Row[], cols: [string, string][]) {
  const esc = (x: string) => `"${x.replace(/"/g, '""')}"`;
  const head = cols.map(([, l]) => esc(l)).join(";");
  const body = rows.map((r) => cols.map(([k]) => esc(show(k, r[k]))).join(";")).join("\n");
  return "﻿" + head + "\n" + body;
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!ready) return <div className="grid min-h-screen place-items-center bg-cream"><Loader2 className="animate-spin text-brand" /></div>;
  return session ? <Dashboard email={session.user.email || ""} /> : <Login />;
}

function Login() {
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const redirect = `${window.location.origin}/admin`;
    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({ email, password: pwd });
      if (error) setMsg({ ok: false, text: error.message.includes("confirm") ? "E-mail pas encore confirmé : ouvrez le lien reçu par e-mail." : "E-mail ou mot de passe incorrect." });
    } else if (mode === "signup") {
      const { error } = await supabase.auth.signUp({ email, password: pwd, options: { emailRedirectTo: redirect } });
      setMsg(error ? { ok: false, text: error.message } : { ok: true, text: "Compte créé. Ouvrez l’e-mail de confirmation, puis revenez ici pour vous connecter." });
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: redirect });
      setMsg(error ? { ok: false, text: error.message } : { ok: true, text: "Si ce compte existe, un e-mail de réinitialisation a été envoyé." });
    }
    setBusy(false);
  };

  return (
    <main className="navy-mesh grid min-h-screen place-items-center px-4 py-10 text-white">
      <form onSubmit={submit} className="w-full max-w-sm rounded-[28px] bg-cream p-7 text-ink shadow-2xl">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/icon-round.png" alt="DS EXPORT" width={44} height={44} className="h-11 w-11 rounded-full" />
          <div><p className="font-display text-lg font-bold">DS EXPORT</p><p className="text-xs text-muted">Espace administrateur</p></div>
        </div>
        <h1 className="mt-6 text-xl font-bold">{mode === "login" ? "Connexion" : mode === "signup" ? "Créer le compte admin" : "Mot de passe oublié"}</h1>
        <div className="mt-4 space-y-3">
          <input required type="email" autoComplete="email" className="field" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
          {mode !== "reset" && (
            <div className="relative">
              <input required minLength={8} type={showPwd ? "text" : "password"} autoComplete={mode === "signup" ? "new-password" : "current-password"}
                className="field pe-11" placeholder="Mot de passe (8 caractères min.)" value={pwd} onChange={(e) => setPwd(e.target.value)} />
              <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute end-3 top-1/2 -translate-y-1/2 text-muted" aria-label="afficher">
                {showPwd ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          )}
        </div>
        {msg && <p className={`mt-3 text-sm font-medium ${msg.ok ? "text-emerald-700" : "text-red-600"}`}>{msg.text}</p>}
        <button type="submit" disabled={busy} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 font-semibold text-gold-light disabled:opacity-60">
          {busy ? <Loader2 size={16} className="animate-spin" /> : <Lock size={16} />}
          {mode === "login" ? "Se connecter" : mode === "signup" ? "Créer le compte" : "Envoyer le lien"}
        </button>
        <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs font-semibold text-brand-dark">
          {mode !== "login" && <button type="button" onClick={() => { setMode("login"); setMsg(null); }}>← Connexion</button>}
          {mode === "login" && <button type="button" onClick={() => { setMode("signup"); setMsg(null); }}>Première fois ? Créer le compte</button>}
          {mode === "login" && <button type="button" onClick={() => { setMode("reset"); setMsg(null); }}>Mot de passe oublié</button>}
        </div>
        <p className="mt-5 text-[11px] leading-relaxed text-muted">Accès réservé : seuls les e-mails autorisés par DS EXPORT voient les données.</p>
      </form>
    </main>
  );
}

function Dashboard({ email }: { email: string }) {
  const [tab, setTab] = useState<TabKey>("network");
  const [data, setData] = useState<Partial<Record<TabKey, Row[]>>>({});
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const [onlyPending, setOnlyPending] = useState(false);
  const [adding, setAdding] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [editing, setEditing] = useState<Row | null>(null);
  useEffect(() => { setEditing(null); }, [tab]);

  const load = useCallback(async () => {
    setLoading(true);
    supabase.rpc("is_admin").then(({ data }) => setIsAdmin(data === true), () => setIsAdmin(null));
    const res = await Promise.all(TABS.map((t) =>
      supabase.from(t.table).select("*").order(t.key === "news" ? "bulletin_date" : t.key === "posts" ? "event_date" : t.key === "products" ? "sort" : "created_at", { ascending: t.key === "products" }).limit(1000)));
    const next: Partial<Record<TabKey, Row[]>> = {};
    res.forEach((r, i) => { next[TABS[i].key] = (r.data as Row[]) || []; });
    setData(next);
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  const conf = TABS.find((t) => t.key === tab)!;
  const rows = useMemo(() => {
    let r = data[tab] || [];
    if (onlyPending && conf.flag) r = r.filter((x) => !x[conf.flag!.col]);
    if (onlyPending && tab === "bookings") r = r.filter((x) => x.status === "new");
    if (q.trim()) {
      const s = q.toLowerCase();
      r = r.filter((x) => conf.cols.some(([k]) => String(x[k] ?? "").toLowerCase().includes(s)));
    }
    return r;
  }, [data, tab, q, onlyPending, conf]);

  const update = async (id: string, patch: Record<string, unknown>) => {
    const { error } = await supabase.from(conf.table).update(patch).eq("id", id);
    if (!error) setData((d) => ({ ...d, [tab]: (d[tab] || []).map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
    else alertMsg(error.message);
  };
  const remove = async (id: string) => {
    if (!window.confirm("Supprimer définitivement cette ligne ?")) return;
    const { error } = await supabase.from(conf.table).delete().eq("id", id);
    if (!error) setData((d) => ({ ...d, [tab]: (d[tab] || []).filter((x) => x.id !== id) }));
    else alertMsg(error.message);
  };
  const [err, setErr] = useState("");
  const alertMsg = (m: string) => { setErr(m); setTimeout(() => setErr(""), 5000); };
  const [fetching, setFetching] = useState(false);
  const [fetchMsg, setFetchMsg] = useState("");
  const fetchNews = async () => {
    setFetching(true); setFetchMsg("Recherche des actualités officielles sur Google avec Gemini… (jusqu’à 1–2 min)");
    try {
      const { data: s } = await supabase.auth.getSession();
      const r = await fetch("/api/cron/news", { method: "POST", headers: { authorization: `Bearer ${s.session?.access_token || ""}` } });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) setFetchMsg("⚠ " + (j.error || (j.errors || []).join(" | ") || `Erreur ${r.status}`));
      else setFetchMsg(j.inserted ? `✔ ${j.inserted} nouvelle(s) actualité(s) ajoutée(s), dont ${j.official} de sources officielles.` : "Aucune nouvelle actualité trouvée pour le moment (ou déjà publiées).");
      load();
    } catch (e) { setFetchMsg("⚠ " + (e as Error).message); }
    setFetching(false);
  };

  const exportCSV = () => {
    const blob = new Blob([toCSV(rows, conf.cols)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `ds-export-${conf.key}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const canDelete = ["network", "bookings", "investors", "projects", "news", "posts", "products"].includes(tab);
  const privateCount = (["network", "bookings", "investors", "projects", "readiness", "assistant"] as TabKey[]).reduce((n, k) => n + (data[k]?.length || 0), 0);

  return (
    <main className="min-h-screen bg-cream text-ink">
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-ink text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <a href="/" className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/icon-round.png" alt="DS EXPORT" width={36} height={36} className="h-9 w-9 rounded-full" />
            <span className="font-display font-bold">Admin <span className="gold-text">DS EXPORT</span></span>
          </a>
          <div className="flex items-center gap-2 text-sm">
            <span className="hidden text-white/60 sm:inline">{email}</span>
            <button onClick={load} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Actualiser">
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            </button>
            <button onClick={() => supabase.auth.signOut()} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2 hover:bg-white/20"><LogOut size={15} />Sortir</button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6">
        {isAdmin === false && (
          <div className="mb-5 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-800">
            L’e-mail <b>{email}</b> n’est pas administrateur. Ajoutez-le dans Supabase → Table Editor → <b>admin_emails</b> (exactement la même adresse), puis cliquez sur ↻.
          </div>
        )}
        {isAdmin === true && !loading && privateCount === 0 && (
          <div className="mb-5 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-800">
            ✔ Vous êtes administrateur (<b>{email}</b>). La base est encore vide : les inscriptions apparaîtront ici dès qu’elles arrivent.
          </div>
        )}
        {err && <div className="mb-4 rounded-2xl bg-red-50 p-3 text-sm text-red-700">{err}</div>}
        {fetchMsg && tab === "news" && <div className="mb-4 rounded-2xl bg-white p-3 text-sm ring-1 ring-ink/10">{fetchMsg}</div>}

        {/* stat cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-9">
          {TABS.map((t) => {
            const I = t.icon;
            const list = data[t.key] || [];
            const pending = t.flag ? list.filter((x) => !x[t.flag!.col]).length : t.key === "bookings" ? list.filter((x) => x.status === "new").length : 0;
            return (
              <button key={t.key} onClick={() => { setTab(t.key); setQ(""); setOnlyPending(false); }}
                className={`rounded-2xl p-4 text-start transition ${tab === t.key ? "bg-ink text-white shadow-lg" : "bg-white ring-1 ring-ink/5 hover:ring-brand"}`}>
                <div className="flex items-center justify-between">
                  <I size={18} className={tab === t.key ? "text-gold-light" : "text-brand-dark"} />
                  {pending > 0 && <span className="rounded-full gold-bg px-2 py-0.5 text-[10px] font-bold text-ink">{pending} new</span>}
                </div>
                <p className="mt-3 font-display text-2xl font-bold">{list.length}</p>
                <p className={`text-xs ${tab === t.key ? "text-white/70" : "text-muted"}`}>{t.label}</p>
              </button>
            );
          })}
        </div>

        {/* toolbar */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <h1 className="me-auto font-display text-2xl font-bold">{conf.label}</h1>
          <label className="relative">
            <Search size={15} className="absolute start-3 top-1/2 -translate-y-1/2 text-muted" />
            <input className="field w-64 ps-9 !py-2 text-sm" placeholder="Rechercher…" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          {(conf.flag || tab === "bookings") && (
            <button onClick={() => setOnlyPending(!onlyPending)} className={`rounded-full px-4 py-2 text-sm font-semibold ${onlyPending ? "bg-ink text-gold-light" : "bg-white ring-1 ring-ink/10"}`}>
              À traiter seulement
            </button>
          )}
          <button onClick={exportCSV} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-ink/10 hover:ring-brand"><Download size={15} />Excel (CSV)</button>
          {tab === "news" && (
              <button onClick={fetchNews} disabled={fetching} className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-bold text-gold-light shadow disabled:opacity-60">
                {fetching ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}News officielles (Google)
              </button>
            )}
          {FIELDS[tab] && (
            <button onClick={() => setAdding(true)} className="inline-flex items-center gap-1.5 rounded-full gold-bg px-4 py-2 text-sm font-bold text-ink shadow"><Plus size={16} />Ajouter</button>
          )}
        </div>

        {/* table */}
        <div className="mt-4 overflow-x-auto rounded-2xl bg-white ring-1 ring-ink/5">
          <table className="w-full min-w-[900px] text-sm">
            <thead className="bg-soft text-start text-xs uppercase tracking-wide text-muted">
              <tr>
                {conf.flag && <th className="px-3 py-3 text-start">Statut</th>}
                {conf.cols.map(([k, l]) => <th key={k} className="px-3 py-3 text-start">{l}</th>)}
                <th className="px-3 py-3 text-start">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan={99} className="px-3 py-10 text-center text-muted"><Loader2 className="mx-auto animate-spin" /></td></tr>}
              {!loading && rows.length === 0 && <tr><td colSpan={99} className="px-3 py-10 text-center text-muted">Aucune donnée pour le moment.</td></tr>}
              {!loading && rows.map((r) => {
                const wa = waNum(r.phone);
                const mail = typeof r.email === "string" && r.email ? r.email : null;
                return (
                  <tr key={r.id} className="border-t border-ink/5 align-top hover:bg-cream/60">
                    {conf.flag && (
                      <td className="px-3 py-3">
                        <button onClick={() => update(r.id, { [conf.flag!.col]: !r[conf.flag!.col] })}
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${r[conf.flag.col] ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                          {r[conf.flag.col] ? `✓ ${conf.flag.on}` : conf.flag.off}
                        </button>
                      </td>
                    )}
                    {conf.cols.map(([k]) => (
                      <td key={k} className="max-w-[260px] px-3 py-3">
                        {k === "status" && tab === "bookings" ? (
                          <select value={String(r.status || "new")} onChange={(e) => update(r.id, { status: e.target.value })} className="rounded-lg border border-ink/10 bg-white px-2 py-1 text-xs font-semibold">
                            {["new", "confirmed", "done", "cancelled"].map((s) => <option key={s} value={s}>{LABELS[s]}</option>)}
                          </select>
                        ) : k === "cover_url" || k === "photo_url" ? (
                          r[k] ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={String(r[k])} alt="" className="h-12 w-16 rounded-md object-cover" />
                          ) : <span className="text-muted">—</span>
                        ) : k === "gallery" ? (
                          <span>{Array.isArray(r.gallery) ? `${r.gallery.length} photo(s)` : "—"}</span>
                        ) : k === "url" ? (
                          <a href={String(r.url)} target="_blank" rel="noopener noreferrer" className="text-brand-dark underline">ouvrir</a>
                        ) : (
                          <span className={`block ${["message", "description", "products", "question", "title_fr", "body", "title"].includes(k) ? "line-clamp-3" : "truncate"}`} title={String(r[k] ?? "")}>{show(k, r[k])}</span>
                        )}
                      </td>
                    ))}
                    <td className="px-3 py-3">
                      <div className="flex gap-1.5">
                        {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="grid h-8 w-8 place-items-center rounded-full bg-[#25D366] text-white" title="WhatsApp"><MessageCircle size={14} /></a>}
                        {typeof r.phone === "string" && r.phone && <a href={`tel:${r.phone}`} className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white" title="Appeler"><Phone size={14} /></a>}
                        {mail && <a href={`mailto:${mail}`} className="grid h-8 w-8 place-items-center rounded-full bg-soft" title="E-mail"><Mail size={14} /></a>}
                        {tab === "bookings" && r.status !== "confirmed" && <button onClick={() => update(r.id, { status: "confirmed" })} className="grid h-8 w-8 place-items-center rounded-full bg-emerald-100 text-emerald-800" title="Confirmer"><Check size={14} /></button>}
                        {FIELDS[tab] && <button onClick={() => setEditing(r)} className="grid h-8 w-8 place-items-center rounded-full bg-amber-50 text-amber-700" title="Modifier"><Pencil size={14} /></button>}
                        {canDelete && <button onClick={() => remove(r.id)} className="grid h-8 w-8 place-items-center rounded-full bg-red-50 text-red-600" title="Supprimer"><Trash2 size={14} /></button>}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {editing && FIELDS[tab] && (
          <AddModal key={editing.id} tab={tab} label={conf.label} row={editing} onClose={() => setEditing(null)}
            onSaved={(row) => { setData((d) => ({ ...d, [tab]: (d[tab] || []).map((x) => (x.id === row.id ? row : x)) })); setEditing(null); }} />
        )}
        {adding && tab === "news" && (
          <NewsModal onClose={() => setAdding(false)}
            onSaved={(row) => { setData((d) => ({ ...d, news: [row, ...(d.news || [])] })); setAdding(false); }} />
        )}
        {adding && tab !== "news" && FIELDS[tab] && (
          <AddModal tab={tab} label={conf.label} onClose={() => setAdding(false)}
            onSaved={(row) => { setData((d) => ({ ...d, [tab]: [row, ...(d[tab] || [])] })); setAdding(false); }} />
        )}
        <p className="mt-3 text-xs text-muted">{rows.length} ligne(s). « Publié » rend une inscription du réseau ou un projet visible sur le site (projets sans nom d’entreprise).</p>
      </div>
    </main>
  );
}
