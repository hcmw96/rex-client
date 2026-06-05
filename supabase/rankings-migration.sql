-- Extend rankings for Rankings page (run on existing projects)

alter table public.rankings
  add column if not exists date date,
  add column if not exists rankings_json jsonb not null default '{}',
  add column if not exists in_top_3 int not null default 0,
  add column if not exists analysis text;

-- Backfill date from created_at where missing
update public.rankings
set date = (created_at at time zone 'UTC')::date
where date is null;

create index if not exists rankings_client_date_idx
  on public.rankings (client_id, date desc);
