# Hafi — Rwanda's community marketplace

Hafi helps students, local businesses and communities in Rwanda discover and post products, accommodation and services.

## Stack
- React + Vite frontend
- Supabase Auth for email/password accounts
- Supabase Postgres for marketplace listings
- Row Level Security: public can browse active listings; signed-in sellers can manage only their own listings

## Connect Supabase
1. In your Supabase project, open **SQL Editor** and run all of `supabase/schema.sql`.
2. In **Project Settings → API** (or **Data API**), copy the Project URL and publishable key (or legacy anon key).
3. Copy `.env.example` to `.env` in the project root and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Never put a service-role key or database password in frontend variables or GitHub.

## Run
```bash
npm install
npm run dev
```
Run `npm run build` for a production build.

## Current scope
Marketplace browsing, search, category filters, session-only saved items, email sign-in/sign-up and authenticated listing creation. Demo listings appear until Supabase environment variables are configured. Payments, chat, delivery and order processing are not yet integrated.
