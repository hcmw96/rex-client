# Rex Client Portal

A polished Next.js 14 client onboarding portal with dark theme, Framer Motion step transitions, and Supabase Auth + data persistence.

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** — design tokens in `tailwind.config.ts`
- **Framer Motion** — fade/slide step transitions
- **Supabase** — magic link auth + `onboarding_profiles` table

## Design system

| Token | Value |
|-------|-------|
| Background | `#0a0a0a` |
| Card surface | `#111111` |
| Elevated | `#1a1a1a` |
| Border | `#222222` |
| Text primary | `#f0f0f0` |
| Text secondary | `#888888` |
| Accent green | `#4ade80` |
| Accent gold | `#fbbf24` |
| Font | Inter (Google Fonts) |

## Onboarding flow (7 steps)

1. Welcome — business name hero
2. Business basics — name, URL, address, phone, GBP URL
3. What you do — services, ideal customer, area served
4. Competitors — up to 5 URLs
5. Keywords — up to 10 phrases
6. Access — Google OAuth placeholders
7. Confirmation — package summary → dashboard

## Setup

1. Copy env vars:

```bash
cp .env.local.example .env.local
```

2. Create a [Supabase](https://supabase.com) project and add:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL` (e.g. `http://localhost:3000`)

3. Run the SQL in `supabase/schema.sql`, `supabase/dashboard-schema.sql`, `supabase/rankings-migration.sql`, `supabase/content-schema.sql`, `supabase/ai-visibility-schema.sql`, `supabase/reports-schema.sql`, and `supabase/stripe-schema.sql` in the Supabase SQL editor.

4. In Supabase **Authentication → URL Configuration**, set:

- **Site URL**: your `NEXT_PUBLIC_SITE_URL`
- **Redirect URLs**: `http://localhost:3000/auth/callback` (and production URL)

5. Enable **Email** provider for magic links.

6. Install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — sign in with magic link, complete onboarding, data saves on the final step.

## Deploy (Netlify)

The repo includes `netlify.toml` with `@netlify/plugin-nextjs`. Connect the repo in Netlify and set all variables from `.env.local.example` in **Site settings → Environment variables**.

- **Build command:** `npm run build` (configured in `netlify.toml`)
- **Publish directory:** leave unset — the Next.js plugin handles output (do not set `.next` as publish)
- **Supabase redirect URL:** add your Netlify URL + `/auth/callback`
- **Stripe webhook:** `https://your-site.netlify.app/api/webhooks/stripe`

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint
