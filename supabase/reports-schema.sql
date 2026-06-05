-- Reports + rex_actions extensions (run after dashboard-schema.sql)

alter table public.rex_actions
  add column if not exists status text not null default 'completed'
    check (status in ('pending', 'completed')),
  add column if not exists action_type text;

create index if not exists rex_actions_client_month_idx
  on public.rex_actions (client_id, created_at desc);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  month date not null,
  narrative text not null default '',
  status text not null default 'draft'
    check (status in ('draft', 'sent')),
  sent_at timestamptz,
  pdf_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (client_id, month)
);

alter table public.reports enable row level security;

create policy "Reports select own"
  on public.reports for select
  using (auth.uid() = client_id);

create index if not exists reports_client_month_idx
  on public.reports (client_id, month desc);
