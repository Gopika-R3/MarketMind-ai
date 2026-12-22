# MarketMind AI

Market research, competitor and customer intelligence, SWOT, an AI strategy consultant and printable strategy reports.
Vite + Supabase (auth, Postgres with row-level security) + a Supabase Edge Function that calls Claude. The API key never reaches the browser.

Without Supabase keys the app runs in local demo mode (browser storage, sample logic, clearly labelled).

## Run locally
    npm install
    cp .env.example .env     # add your Supabase URL and anon key
    npm run dev

## Set up the backend (about 10 minutes)
1. Create a project at supabase.com. Copy the URL and anon key into `.env`.
2. Install the Supabase CLI, then:
       supabase login
       supabase link --project-ref YOUR_REF
       supabase db push
       supabase secrets set ANTHROPIC_API_KEY=your_key
       supabase functions deploy ai
3. In Supabase → Authentication, choose whether email confirmation is required.

## Deploy
Push to GitHub, import the repo in Vercel or Netlify, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, deploy. Add the site URL under Supabase → Authentication → URL configuration.

## Before real users
- Each AI call costs you money. Add per-user rate limits in the edge function and a spend cap with your AI provider.
- The app fetches no live market data. Market size appears only when a user enters it with a source.
- PDF: open a report and use the browser's print dialog (Save as PDF). Print styles are included.
- Add a privacy policy: users store business data here.
