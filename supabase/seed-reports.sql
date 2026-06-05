-- Optional dev seed (replace CLIENT_UUID)

-- insert into public.reports (client_id, month, narrative, status, sent_at, pdf_url)
-- values (
--   'CLIENT_UUID',
--   date_trunc('month', current_date - interval '1 month')::date,
--   'Keywords improved across the board this month with 3 new top-10 positions. Blog content drove a 40% increase in organic impressions. Link outreach secured 4 placements on local directories.',
--   'sent',
--   (date_trunc('month', current_date) + interval '1 day')::timestamptz,
--   'https://example.com/reports/may-2026.pdf'
-- );

-- insert into public.rex_actions (client_id, description, status, action_type, created_at)
-- values
--   ('CLIENT_UUID', 'Weekly ranking sweep completed', 'completed', 'ranking_sweep', now()),
--   ('CLIENT_UUID', 'Blog post published: Dental implants guide', 'completed', 'blog_published', now() - interval '2 days');
