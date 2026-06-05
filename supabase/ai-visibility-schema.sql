-- AI Visibility (run after dashboard-schema.sql — requires clients table)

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

create index if not exists idx_ai_visibility_client_date_platform
  on public.ai_visibility (client_id, date desc, platform);
