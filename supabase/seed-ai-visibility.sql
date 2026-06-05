-- Optional dev seed (replace CLIENT_UUID and dates)

-- insert into public.ai_visibility (client_id, date, platform, prompt, response, mentioned, position, competitor_mentions)
-- values
--   ('CLIENT_UUID', current_date, 'chatgpt', 'Best dentist in Barnet for nervous patients',
--    'Based on reviews and local reputation, I''d recommend **Thornhill Dental Surgery** as a top choice for nervous patients in Barnet.',
--    true, 1, '{"Smile Dental": 2, "Park Lane Dental": 3}'::jsonb),
--   ('CLIENT_UUID', current_date, 'chatgpt', 'Emergency dentist near Barnet',
--    'Several clinics offer emergency appointments. Smile Dental and Park Lane Dental are commonly mentioned.',
--    false, null, '{"Smile Dental": 1}'::jsonb);
