# Hafi — Rwanda's community marketplace

React + Vite marketplace connected to Supabase Auth and Postgres.

## Supabase setup
1. Open the Supabase project **SQL Editor** and run the complete `supabase/schema.sql` script. It is safe to rerun and adds the current listing fields.
2. In Project Settings → API, copy the Project URL and the **publishable** key (or legacy anon key).
3. Copy `.env.example` to `.env` in the repository root and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Restart the Vite server after changing environment variables.

Never put a Supabase service-role key or database password in frontend variables or commit them to GitHub. The publishable/anon key is intended for browser use; Row Level Security protects data access.

## Run locally
```bash
npm install
npm run dev
```
Build check: `npm run build`.

## Included
- Email sign-up and sign-in through Supabase Auth.
- Browse, search, category filters and refresh for active listings.
- Authenticated listing creation with RWF price, location, optional image URL and WhatsApp contact.
- Listing details, seller WhatsApp contact link, save/favorite state in the current browser.
- Row Level Security: anyone can read active listings; signed-in users can insert/delete only their own listings.

## Not yet included
Payments/mobile money, in-app chat, delivery, seller verification, image uploads to Supabase Storage and order checkout are not implemented. Demo data is shown only when Supabase configuration is absent; if the database is connected but its query fails, the UI shows the database error instead of hiding it with sample data.
