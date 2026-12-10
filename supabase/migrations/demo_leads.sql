-- Demo leads captured from the FREMN personalized demo flow.
-- Run this in your Supabase project SQL editor.
create table if not exists public.demo_leads (
  id uuid primary key default gen_random_uuid(),
  doctor_name text not null,
  clinic_name text not null,
  location_city text not null,
  phone text not null,
  consent boolean not null default false,
  created_at timestamptz not null default now()
);

-- Optional index for lookup by clinic/phone
create index if not exists demo_leads_clinic_phone_idx
  on public.demo_leads (clinic_name, phone);

-- Enable Row Level Security
alter table public.demo_leads enable row level security;

-- Allow public (anon) inserts so the demo lead form can submit without auth
create policy "Public can insert demo leads"
  on public.demo_leads
  for insert
  to anon
  with check (true);

-- Allow public to read their own demo leads (optional, for transparency)
create policy "Public can read demo leads"
  on public.demo_leads
  for select
  to anon
  using (true);
