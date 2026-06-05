-- Stripe & subscription columns (run after dashboard-schema.sql)

alter table public.clients
  add column if not exists stripe_customer_id text,
  add column if not exists stripe_subscription_id text,
  add column if not exists subscription_status text default 'inactive',
  add column if not exists active boolean default false,
  add column if not exists monthly_fee int,
  add column if not exists business_url text default '',
  add column if not exists address text default '',
  add column if not exists phone text default '',
  add column if not exists gbp_url text default '',
  add column if not exists service_description text default '',
  add column if not exists ideal_customer text default '',
  add column if not exists area_served text default '',
  add column if not exists competitor_urls text[] default '{}',
  add column if not exists start_date date;

create index if not exists idx_clients_stripe_customer
  on public.clients (stripe_customer_id);
create index if not exists idx_clients_stripe_sub
  on public.clients (stripe_subscription_id);

-- Allow clients to update own business fields
create policy "Clients update own business"
  on public.clients for update
  using (auth.uid() = id);
