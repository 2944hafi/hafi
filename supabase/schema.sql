-- Hafi marketplace schema. Safe to run repeatedly in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.listings (
 id uuid primary key default gen_random_uuid(),
 seller_id uuid not null references auth.users(id) on delete cascade,
 title text not null check (char_length(title) between 3 and 90),
 description text not null default '',
 price numeric(14,2) not null check (price >= 0),
 category text not null check (category in ('Electronics','Housing','Services','Fashion','Books')),
 location text not null,
 image_url text,
 seller_whatsapp text,
 status text not null default 'active' check (status in ('active','sold','hidden')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.listings add column if not exists image_url text;
alter table public.listings add column if not exists seller_whatsapp text;
create index if not exists listings_status_created_idx on public.listings(status,created_at desc);
create index if not exists listings_category_idx on public.listings(category);
alter table public.listings enable row level security;
drop policy if exists "Anyone can read active listings" on public.listings;
create policy "Anyone can read active listings" on public.listings for select using (status='active' or auth.uid()=seller_id);
drop policy if exists "Signed-in users can create own listings" on public.listings;
create policy "Signed-in users can create own listings" on public.listings for insert to authenticated with check (auth.uid()=seller_id);
drop policy if exists "Sellers can update own listings" on public.listings;
create policy "Sellers can update own listings" on public.listings for update to authenticated using (auth.uid()=seller_id) with check (auth.uid()=seller_id);
drop policy if exists "Sellers can delete own listings" on public.listings;
create policy "Sellers can delete own listings" on public.listings for delete to authenticated using (auth.uid()=seller_id);
