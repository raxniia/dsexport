import HomeClient from "@/components/HomeClient";
import { SEED_NEWS, type NewsItem } from "@/lib/news";

// Les actualités sont lues côté serveur (rafraîchies toutes les heures) pour que la page
// envoyée aux visiteurs et à Google contienne déjà le dernier bulletin.
export const revalidate = 3600;

const SB_URL = "https://tussqnweiyhxusudhbrm.supabase.co";
const SB_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_lQbaxEDCONNT4earmFZ3cg_Squ1nz0c";
const FIELDS = "id,bulletin_date,published_at,organisme,category,title_fr,title_ar,title_en,summary_fr,summary_ar,summary_en,source_label,url,is_official";

async function latestNews(): Promise<NewsItem[]> {
  try {
    const url = `${SB_URL}/rest/v1/trade_news?select=${FIELDS}&published=eq.true&order=bulletin_date.desc,published_at.desc&limit=120`;
    const res = await fetch(url, { headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` }, next: { revalidate: 3600 } });
    if (!res.ok) return SEED_NEWS;
    const data = (await res.json()) as NewsItem[];
    return Array.isArray(data) && data.length ? data : SEED_NEWS;
  } catch {
    return SEED_NEWS;
  }
}

export default async function Home() {
  return <HomeClient initialNews={await latestNews()} />;
}
