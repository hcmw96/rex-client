-- Content tables for Content page

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  title text not null,
  target_keyword text default '',
  word_count int not null default 0,
  content text not null default '',
  status text not null default 'draft'
    check (status in ('draft', 'approved', 'published')),
  published_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.gbp_posts (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  content text not null default '',
  keyword text default '',
  post_type text not null default 'treatment'
    check (post_type in ('treatment', 'social_proof', 'local')),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'posted')),
  scheduled_at timestamptz,
  posted_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.blog_posts enable row level security;
alter table public.gbp_posts enable row level security;

create policy "Blog posts select own"
  on public.blog_posts for select
  using (auth.uid() = client_id);
create policy "Blog posts update own"
  on public.blog_posts for update
  using (auth.uid() = client_id);

create policy "GBP posts select own"
  on public.gbp_posts for select
  using (auth.uid() = client_id);
create policy "GBP posts update own"
  on public.gbp_posts for update
  using (auth.uid() = client_id);

create index if not exists blog_posts_client_created_idx
  on public.blog_posts (client_id, created_at desc);
create index if not exists gbp_posts_client_scheduled_idx
  on public.gbp_posts (client_id, scheduled_at desc nulls last);
create index if not exists gbp_posts_client_created_idx
  on public.gbp_posts (client_id, created_at desc);
