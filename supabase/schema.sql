-- ============================================================================
-- NN GROUP (NOOR ALA NOOR GLOBAL TRADING & TOURISM)
-- Full Production Supabase PostgreSQL Schema (All Modules + CMS)
-- Run this in your Supabase SQL Editor, then click "Sync Seed Data" in /admin.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. SITE SETTINGS (Homepage Hero, Slides, Tea Banner, KPIs, Contact & Global Copy)
create table if not exists public.site_settings (
  id text primary key default 'default',
  brand_name text not null,
  brand_subtitle text not null,
  brand_tagline text not null,
  hero_eyebrow text not null,
  hero_title text not null,
  hero_subtitle text not null,
  hero_image text not null,
  hero_slides jsonb not null default '[]'::jsonb,
  hero_primary_cta text not null,
  hero_secondary_cta text not null,
  hero_badge_value text not null,
  hero_badge_label text not null,
  tea_eyebrow text default 'GLOBAL INITIATIVE',
  tea_title text default 'Tea for Madinah.',
  tea_subtitle text default 'Contribute towards serving tea in Madinah and be part of a continuous act of kindness.',
  tea_image text default 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=1400&q=85',
  tea_cta text default 'Donate Tea Now',
  about_eyebrow text not null,
  about_title text not null,
  about_highlight_word text not null,
  about_description text not null,
  stat_clients text not null,
  stat_clients_label text not null,
  stat_countries text not null,
  stat_countries_label text not null,
  stat_experience text not null,
  stat_experience_label text not null,
  network_eyebrow text not null,
  network_title text not null,
  network_description text not null,
  cta_title text not null,
  cta_subtitle text not null,
  phone text not null,
  whatsapp text not null,
  email text not null,
  address text not null,
  story_video_url text default '',
  updated_at timestamptz default now()
);

-- Safely add new columns if site_settings already exists from earlier setup
alter table public.site_settings add column if not exists hero_slides jsonb not null default '[]'::jsonb;
alter table public.site_settings add column if not exists tea_eyebrow text default 'GLOBAL INITIATIVE';
alter table public.site_settings add column if not exists tea_title text default 'Tea for Madinah.';
alter table public.site_settings add column if not exists tea_subtitle text default 'Contribute towards serving tea in Madinah and be part of a continuous act of kindness.';
alter table public.site_settings add column if not exists tea_image text default 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=1400&q=85';
alter table public.site_settings add column if not exists tea_cta text default 'Donate Tea Now';

-- 2. SECTORS (6 Core Business Divisions)
create table if not exists public.sectors (
  id text primary key,
  slug text unique not null,
  title text not null,
  short_title text not null,
  eyebrow text not null,
  tagline text not null,
  description text not null,
  hero_description text not null,
  image text not null,
  hero_image text not null,
  icon text not null default 'briefcase',
  stats jsonb not null default '[]'::jsonb,
  highlights jsonb not null default '[]'::jsonb,
  offerings jsonb not null default '[]'::jsonb,
  process jsonb not null default '[]'::jsonb,
  faqs jsonb not null default '[]'::jsonb,
  display_order int not null default 1,
  active boolean not null default true,
  updated_at timestamptz default now()
);

-- 3. TEA FOR MADINAH / CHARITY E-COMMERCE CATALOG
create table if not exists public.madinah_items (
  id text primary key,
  name text not null,
  subtitle text not null,
  category text not null default 'Beverages & Tea',
  price_inr numeric(10,2) not null default 25,
  image text not null,
  badge text,
  presets jsonb not null default '[1, 10, 20, 50, 100]'::jsonb,
  active boolean not null default true,
  display_order int not null default 1,
  created_at timestamptz default now()
);

-- 4. REAL ESTATE PROPERTIES PORTFOLIO
create table if not exists public.real_estate_properties (
  id text primary key,
  title text not null,
  location text not null,
  category text not null default 'Apartments',
  badge text not null default 'Featured',
  yield_label text not null default 'Prime Investment',
  beds text not null default '2 Bed',
  baths text not null default '2 Bath',
  area text not null default '1,400 sq.ft',
  image text not null,
  featured boolean not null default true,
  active boolean not null default true,
  created_at timestamptz default now()
);

-- 5. E-COMMERCE PRODUCTS (Commerce Marketplace Sector)
create table if not exists public.ecommerce_products (
  id text primary key,
  name text not null,
  slug text unique not null,
  category text not null,
  price numeric(10,2) not null,
  compare_price numeric(10,2),
  currency text not null default 'AED',
  image text not null,
  badge text,
  rating numeric(2,1) not null default 4.9,
  reviews_count int not null default 24,
  stock int not null default 50,
  short_description text not null,
  featured boolean not null default false,
  created_at timestamptz default now()
);

-- 6. TRAVEL & HOSPITALITY PACKAGES
create table if not exists public.travel_packages (
  id text primary key,
  title text not null,
  destination text not null,
  country text not null,
  category text not null,
  duration text not null,
  price text not null default 'Enquire',
  image text not null,
  badge text,
  inclusions jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  created_at timestamptz default now()
);

-- 7. GLOBAL COUNTRIES / MARKETS
create table if not exists public.countries (
  id text primary key,
  name text not null,
  code text not null,
  flag text not null,
  region text not null,
  hub_city text not null,
  description text not null,
  services jsonb not null default '[]'::jsonb,
  office_address text not null,
  active boolean not null default true
);

-- 8. TESTIMONIALS / CLIENT STORIES
create table if not exists public.testimonials (
  id text primary key,
  name text not null,
  role text not null,
  location text not null,
  sector text not null,
  quote text not null,
  avatar text not null,
  rating int not null default 5,
  created_at timestamptz default now()
);

-- 9. INSIGHTS / IMPACT ARTICLES
create table if not exists public.insights (
  id text primary key,
  slug text unique not null,
  title text not null,
  category text not null,
  excerpt text not null,
  content text not null,
  image text not null,
  author text not null,
  read_time text not null,
  published_at text not null,
  featured boolean not null default false
);

-- 10. ENQUIRIES & SPONSORSHIP ORDERS CRM
create table if not exists public.enquiries (
  id text primary key default gen_random_uuid()::text,
  full_name text not null,
  email text not null,
  phone text not null,
  sector text not null,
  country text not null default 'UAE',
  message text not null,
  source text not null default 'website',
  status text not null default 'new',
  created_at timestamptz default now()
);

-- ============================================================================
-- TABLE GRANTS (Required by PostgreSQL before RLS policies are evaluated)
-- RLS policies below strictly enforce that only admin@nngroupglobal.com can write
-- via authenticated JWT; service_role (SUPABASE_SECRET_KEY) bypasses RLS.
-- ============================================================================
grant usage on schema public to anon, authenticated, service_role;
grant select on all tables in schema public to anon, authenticated;
grant insert on public.enquiries to anon, authenticated;
grant insert, update, delete on all tables in schema public to authenticated;
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to anon, authenticated, service_role;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.site_settings enable row level security;
alter table public.sectors enable row level security;
alter table public.madinah_items enable row level security;
alter table public.real_estate_properties enable row level security;
alter table public.ecommerce_products enable row level security;
alter table public.travel_packages enable row level security;
alter table public.countries enable row level security;
alter table public.testimonials enable row level security;
alter table public.insights enable row level security;
alter table public.enquiries enable row level security;

-- Drop & recreate public read policies idempotently
do $$
begin
  -- site_settings
  drop policy if exists "Public read site_settings" on public.site_settings;
  create policy "Public read site_settings" on public.site_settings for select using (true);

  -- sectors
  drop policy if exists "Public read sectors" on public.sectors;
  create policy "Public read sectors" on public.sectors for select using (true);

  -- madinah_items
  drop policy if exists "Public read madinah_items" on public.madinah_items;
  create policy "Public read madinah_items" on public.madinah_items for select using (true);

  -- real_estate_properties
  drop policy if exists "Public read real_estate_properties" on public.real_estate_properties;
  create policy "Public read real_estate_properties" on public.real_estate_properties for select using (true);

  -- ecommerce_products
  drop policy if exists "Public read ecommerce_products" on public.ecommerce_products;
  create policy "Public read ecommerce_products" on public.ecommerce_products for select using (true);

  -- travel_packages
  drop policy if exists "Public read travel_packages" on public.travel_packages;
  create policy "Public read travel_packages" on public.travel_packages for select using (true);

  -- countries
  drop policy if exists "Public read countries" on public.countries;
  create policy "Public read countries" on public.countries for select using (true);

  -- testimonials
  drop policy if exists "Public read testimonials" on public.testimonials;
  create policy "Public read testimonials" on public.testimonials for select using (true);

  -- insights
  drop policy if exists "Public read insights" on public.insights;
  create policy "Public read insights" on public.insights for select using (true);

  -- enquiries (public insert for lead & order capture)
  drop policy if exists "Public insert enquiries" on public.enquiries;
  create policy "Public insert enquiries" on public.enquiries for insert with check (true);

  -- Full admin access for admin@nngroupglobal.com across all 10 CMS tables
  drop policy if exists "Admin full access site_settings" on public.site_settings;
  create policy "Admin full access site_settings" on public.site_settings for all to authenticated
    using ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com')
    with check ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com');

  drop policy if exists "Admin full access sectors" on public.sectors;
  create policy "Admin full access sectors" on public.sectors for all to authenticated
    using ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com')
    with check ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com');

  drop policy if exists "Admin full access madinah_items" on public.madinah_items;
  create policy "Admin full access madinah_items" on public.madinah_items for all to authenticated
    using ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com')
    with check ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com');

  drop policy if exists "Admin full access real_estate_properties" on public.real_estate_properties;
  create policy "Admin full access real_estate_properties" on public.real_estate_properties for all to authenticated
    using ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com')
    with check ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com');

  drop policy if exists "Admin full access ecommerce_products" on public.ecommerce_products;
  create policy "Admin full access ecommerce_products" on public.ecommerce_products for all to authenticated
    using ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com')
    with check ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com');

  drop policy if exists "Admin full access travel_packages" on public.travel_packages;
  create policy "Admin full access travel_packages" on public.travel_packages for all to authenticated
    using ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com')
    with check ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com');

  drop policy if exists "Admin full access countries" on public.countries;
  create policy "Admin full access countries" on public.countries for all to authenticated
    using ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com')
    with check ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com');

  drop policy if exists "Admin full access testimonials" on public.testimonials;
  create policy "Admin full access testimonials" on public.testimonials for all to authenticated
    using ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com')
    with check ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com');

  drop policy if exists "Admin full access insights" on public.insights;
  create policy "Admin full access insights" on public.insights for all to authenticated
    using ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com')
    with check ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com');

  drop policy if exists "Admin full access enquiries" on public.enquiries;
  create policy "Admin full access enquiries" on public.enquiries for all to authenticated
    using ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com')
    with check ((auth.jwt() ->> 'email') = 'admin@nngroupglobal.com');
end $$;
