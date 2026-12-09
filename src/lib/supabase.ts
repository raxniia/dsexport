import { createClient } from "@supabase/supabase-js";

// Publishable (public) values — safe to ship to the browser. RLS protects the data.
const url = "https://tussqnweiyhxusudhbrm.supabase.co";
const key = "sb_publishable_lQbaxEDCONNT4earmFZ3cg_Squ1nz0c";

export const supabase = createClient(url, key, { auth: { persistSession: false } });
