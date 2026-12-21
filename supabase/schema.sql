-- ============================================================================
-- NN GROUP (NOOR ALA NOOR GLOBAL TRADING & TOURISM)
-- Supabase PostgreSQL Schema & Production Seed
-- Run this in your Supabase SQL Editor to initialize the live CMS database.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. SITE SETTINGS (Single row CMS config)
create table if not exists public.site_settings (
  id text primary key default 'default',
  brand_name text not null,
  brand_subtitle text not null,
  brand_tagline text not null,
  hero_eyebrow text not null,
  hero_title text not null,
  hero_subtitle text not null,
  hero_image text not null,
  hero_primary_cta text not null,
  hero_secondary_cta text not null,
  hero_badge_value text not null,
  hero_badge_label text not null,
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

-- 2. SECTORS (4 Main Business Divisions)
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

-- 3. E-COMMERCE PRODUCTS (For E-Commerce Sector Storefront)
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

-- 4. TRAVEL & VISA PACKAGES (For Travel, Visa & Tourism Sector)
create table if not exists public.travel_packages (
  id text primary key,
  title text not null,
  destination text not null,
  country text not null,
  category text not null,
  duration text not null,
  price text not null,
  image text not null,
  badge text,
  inclusions jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  created_at timestamptz default now()
);

-- 5. GLOBAL COUNTRIES / MARKETS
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

-- 6. TESTIMONIALS / CLIENT STORIES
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

-- 7. INSIGHTS / EDITORIAL ARTICLES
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

-- 8. ENQUIRIES / CRM LEADS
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

-- Enable Row Level Security
alter table public.site_settings enable row level security;
alter table public.sectors enable row level security;
alter table public.ecommerce_products enable row level security;
alter table public.travel_packages enable row level security;
alter table public.countries enable row level security;
alter table public.testimonials enable row level security;
alter table public.insights enable row level security;
alter table public.enquiries enable row level security;

-- Public read policies for storefront content
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read sectors" on public.sectors for select using (true);
create policy "Public read ecommerce_products" on public.ecommerce_products for select using (true);
create policy "Public read travel_packages" on public.travel_packages for select using (true);
create policy "Public read countries" on public.countries for select using (true);
create policy "Public read testimonials" on public.testimonials for select using (true);
create policy "Public read insights" on public.insights for select using (true);

-- Public insert for enquiries (lead capture)
create policy "Public insert enquiries" on public.enquiries for insert with check (true);
