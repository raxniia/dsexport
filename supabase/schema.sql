-- =====================================================================
-- DS EXPORT — base de données complète (à coller UNE fois dans
-- Supabase → SQL Editor → New query → Run). Ré-exécutable sans risque.
-- =====================================================================
create extension if not exists pgcrypto;

-- ---------- Admin ----------
create table if not exists public.admin_emails (email text primary key);
insert into public.admin_emails (email) values ('delliouas@gmail.com') on conflict do nothing;
alter table public.admin_emails enable row level security;
revoke all on public.admin_emails from anon, authenticated;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_emails where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- Tables ----------
create table if not exists public.network_members (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null default 'exporter' check (kind in ('exporter','importer','partner')),
  company text not null check (char_length(company) <= 200),
  contact_name text check (char_length(contact_name) <= 150),
  email text check (char_length(email) <= 200),
  phone text check (char_length(phone) <= 50),
  country text check (char_length(country) <= 100),
  sector text check (char_length(sector) <= 150),
  products text check (char_length(products) <= 2000),
  approved boolean not null default false
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) <= 150),
  company text check (char_length(company) <= 200),
  email text check (char_length(email) <= 200),
  phone text check (char_length(phone) <= 50),
  topic text not null default 'export' check (char_length(topic) <= 40),
  duration int not null default 30 check (duration in (30, 60)),
  preferred_date date,
  preferred_time text check (char_length(preferred_time) <= 20),
  message text check (char_length(message) <= 3000),
  lang text check (lang in ('fr','ar','en')),
  status text not null default 'new' check (status in ('new','confirmed','done','cancelled'))
);

create table if not exists public.readiness_results (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  score int check (score between 0 and 100),
  answers jsonb,
  target_country text check (char_length(target_country) <= 100),
  contact text check (char_length(contact) <= 200)
);

create table if not exists public.assistant_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  question text not null check (char_length(question) <= 4000),
  journey text check (char_length(journey) <= 40),
  lang text
);

create table if not exists public.trade_news (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  bulletin_date date not null default current_date,
  published_at date not null default current_date,
  organisme text not null check (char_length(organisme) <= 80),
  category text not null default 'actualite' check (category in ('actualite','loi','procedure','institution','marche','evenement','operation')),
  title_fr text not null check (char_length(title_fr) <= 300),
  title_ar text check (char_length(title_ar) <= 300),
  title_en text check (char_length(title_en) <= 300),
  summary_fr text check (char_length(summary_fr) <= 2000),
  summary_ar text check (char_length(summary_ar) <= 2000),
  summary_en text check (char_length(summary_en) <= 2000),
  source_label text not null check (char_length(source_label) <= 120),
  url text not null check (url ~ '^https://'),
  is_official boolean not null default false,
  published boolean not null default true,
  unique (url, title_fr)
);
create index if not exists trade_news_bulletin_idx on public.trade_news (bulletin_date desc);

create table if not exists public.investor_profiles (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) <= 150),
  organization text check (char_length(organization) <= 200),
  country text check (char_length(country) <= 100),
  email text check (char_length(email) <= 200),
  phone text check (char_length(phone) <= 50),
  sectors text check (char_length(sectors) <= 500),
  ticket text check (char_length(ticket) <= 30),
  deal_type text check (char_length(deal_type) <= 30),
  message text check (char_length(message) <= 3000),
  lang text
);

create table if not exists public.investment_projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  company text not null check (char_length(company) <= 200),
  contact_name text check (char_length(contact_name) <= 150),
  email text check (char_length(email) <= 200),
  phone text check (char_length(phone) <= 50),
  wilaya text check (char_length(wilaya) <= 80),
  sector text check (char_length(sector) <= 150),
  title text not null check (char_length(title) <= 200),
  description text check (char_length(description) <= 3000),
  amount_range text check (char_length(amount_range) <= 30),
  deal_type text check (char_length(deal_type) <= 30),
  stage text check (char_length(stage) <= 30),
  lang text,
  approved boolean not null default false
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null check (char_length(title) <= 300),
  event_date date default current_date,
  location text check (char_length(location) <= 200),
  lang text default 'fr',
  body text,
  cover_url text,
  gallery text[] not null default '{}',
  published boolean not null default true
);

create table if not exists public.product_ads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  photo_url text not null,
  name_fr text not null check (char_length(name_fr) <= 150),
  name_ar text check (char_length(name_ar) <= 150),
  name_en text check (char_length(name_en) <= 150),
  company text check (char_length(company) <= 200),
  link text,
  sort int not null default 0,
  published boolean not null default true
);

-- ---------- Sécurité (RLS) ----------
do $$
declare t text;
begin
  foreach t in array array['network_members','bookings','readiness_results','assistant_messages','trade_news',
                           'investor_profiles','investment_projects','posts','product_ads'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('drop policy if exists "admin all" on public.%I', t);
    execute format('create policy "admin all" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Formulaires publics : envoi seulement (personne ne peut relire les données)
do $$
declare t text;
begin
  foreach t in array array['network_members','bookings','readiness_results','assistant_messages','investor_profiles','investment_projects'] loop
    execute format('grant insert on public.%I to anon', t);
    execute format('drop policy if exists "public insert" on public.%I', t);
    execute format('create policy "public insert" on public.%I for insert to anon, authenticated with check (true)', t);
  end loop;
end $$;
-- Un visiteur ne peut pas s'auto-publier
drop policy if exists "public insert" on public.network_members;
create policy "public insert" on public.network_members for insert to anon, authenticated with check (approved = false);
drop policy if exists "public insert" on public.investment_projects;
create policy "public insert" on public.investment_projects for insert to anon, authenticated with check (approved = false);

-- Lecture publique : uniquement les éléments publiés, et sans les coordonnées
grant select (id, created_at, kind, company, country, sector, products, approved) on public.network_members to anon;
drop policy if exists "public read" on public.network_members;
create policy "public read" on public.network_members for select to anon using (approved);

grant select (id, created_at, wilaya, sector, title, description, amount_range, deal_type, stage, approved) on public.investment_projects to anon;
drop policy if exists "public read" on public.investment_projects;
create policy "public read" on public.investment_projects for select to anon using (approved);

grant select on public.trade_news, public.posts, public.product_ads to anon;
drop policy if exists "public read" on public.trade_news;
create policy "public read" on public.trade_news for select to anon using (published);
drop policy if exists "public read" on public.posts;
create policy "public read" on public.posts for select to anon using (published);
drop policy if exists "public read" on public.product_ads;
create policy "public read" on public.product_ads for select to anon using (published);

-- ---------- Photos (Storage) ----------
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do update set public = true;
drop policy if exists "media admin insert" on storage.objects;
create policy "media admin insert" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin update" on storage.objects;
create policy "media admin update" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin delete" on storage.objects;
create policy "media admin delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());

select 'DS EXPORT : base prête ✔' as resultat;
