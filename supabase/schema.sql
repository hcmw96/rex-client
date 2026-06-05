-- Run this in your Supabase SQL editor

create table if not exists public.onboarding_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  business_name text not null default '',
  business_url text default '',
  address text default '',
  phone text default '',
  gbp_url text default '',
  service_description text default '',
  ideal_customer text default '',
  area_served text default '',
  competitor_urls text[] default '{}',
  keywords text[] default '{}',
  package_name text default 'Growth',
  start_date date,
  google_search_connected boolean default false,
  google_business_connected boolean default false,
  completed_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.onboarding_profiles enable row level security;

create policy "Users can view own profile"
  on public.onboarding_profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.onboarding_profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.onboarding_profiles for update
  using (auth.uid() = id);

create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger onboarding_profiles_updated_at
  before update on public.onboarding_profiles
  for each row execute function public.handle_updated_at();

-- ai_visibility (written by rex-agent; requires public.clients — see dashboard-schema.sql)
-- Prefer running supabase/ai-visibility-schema.sql after clients exists.
create table if not exists public.ai_visibility (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  date date not null,
  platform text not null check (platform in ('chatgpt', 'perplexity', 'google_ai')),
  prompt text not null,
  response text not null,
  mentioned boolean not null,
  position integer,
  competitor_mentions jsonb default '{}',
  created_at timestamptz default now()
);

alter table public.ai_visibility enable row level security;

create policy "AI visibility select own"
  on public.ai_visibility for select
  using (auth.uid() = client_id);

create index if not exists idx_ai_visibility_client
  on public.ai_visibility (client_id, date desc);
