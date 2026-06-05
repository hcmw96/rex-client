-- Dashboard tables (run after schema.sql)

create table if not exists public.clients (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  first_name text default '',
  business_name text not null default '',
  package_name text not null default 'Get Found',
  keywords text[] default '{}',
  onboarding_completed_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.rankings (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  date date not null default (current_date),
  keywords_ranking int not null default 0,
  in_top_10 int not null default 0,
  in_top_3 int not null default 0,
  rankings_json jsonb not null default '{}',
  analysis text,
  created_at timestamptz default now()
);

create table if not exists public.links (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  status text not null default 'pending',
  created_at timestamptz default now()
);

create table if not exists public.rex_actions (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  description text not null,
  created_at timestamptz default now()
);

alter table public.clients enable row level security;
alter table public.rankings enable row level security;
alter table public.links enable row level security;
alter table public.rex_actions enable row level security;

create policy "Clients select own"
  on public.clients for select using (auth.uid() = id);
create policy "Clients insert own"
  on public.clients for insert with check (auth.uid() = id);
create policy "Clients update own"
  on public.clients for update using (auth.uid() = id);

create policy "Rankings select own"
  on public.rankings for select
  using (auth.uid() = client_id);
create policy "Links select own"
  on public.links for select
  using (auth.uid() = client_id);
create policy "Rex actions select own"
  on public.rex_actions for select
  using (auth.uid() = client_id);

create index if not exists rankings_client_created_idx
  on public.rankings (client_id, created_at desc);
create index if not exists rankings_client_date_idx
  on public.rankings (client_id, date desc);
create index if not exists rex_actions_client_created_idx
  on public.rex_actions (client_id, created_at desc);
create index if not exists links_client_status_created_idx
  on public.links (client_id, status, created_at desc);
