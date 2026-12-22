# MarketMind AI 📊

**Turn business questions into structured strategy.**

MarketMind AI is an interactive market-intelligence and startup-strategy workspace. It helps early-stage founders and people exploring business ideas organise market inputs, compare competitors, understand customer feedback, structure a SWOT analysis and develop strategic next steps.

## Why I built it

Early-stage business decisions often involve scattered information and untested assumptions. MarketMind AI explores how these activities can be brought into one workspace, helping users organise what they know, identify what still needs validation and turn observations into a structured plan.

## Features

- **Dashboard:** Overview of the current business workspace and activity.
- **Market research:** Organise opportunity areas, potential threats, customer problems and assumptions from the information entered.
- **Competitor intelligence:** Add and compare competitor positioning, products, customer segments, pricing, strengths, weaknesses and channels.
- **Customer intelligence:** Generate three draft customer personas and organise customer feedback.
- **Feedback analysis:** Identify simple sentiment and recurring themes from entered feedback.
- **SWOT analysis:** Add, edit and manage strengths, weaknesses, opportunities and threats.
- **AI strategy consultant:** Request structured recommendations for differentiation, pricing, customer segments, acquisition and competitive threats.
- **Strategy reports:** Generate a printable report that can be saved as PDF through the browser print dialog.
- **Cloud workspace:** Optional Supabase authentication and per-user workspace persistence.

## Technology

- HTML, CSS and JavaScript
- Vite
- Supabase JavaScript client
- Supabase Authentication and PostgreSQL
- PostgreSQL Row Level Security (RLS)
- Supabase Edge Functions
- Anthropic Claude API for selected AI-assisted tasks

The Anthropic API key is intended to be stored as a Supabase Function secret and called server-side. It should never be placed in frontend code.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

For Windows PowerShell, copy the example file with:

```powershell
Copy-Item .env.example .env
```

Add your Supabase project URL and public anon key to `.env` to enable cloud integration. Without Supabase credentials, the application can run in local demo mode using browser storage and sample logic.

## Supabase setup

1. Create a Supabase project.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to your local `.env`.
3. Install and sign in to the Supabase CLI.
4. Link the project and apply the migration:

```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

5. Store the Anthropic key as a function secret and deploy the Edge Function:

```bash
supabase secrets set ANTHROPIC_API_KEY=YOUR_ANTHROPIC_API_KEY
supabase functions deploy ai
```

Do not commit `.env`, provider API keys, Supabase service-role keys or other secrets. The anon key is designed for client use, but access must still be protected by correctly configured RLS policies.

## Important data and AI limitations

- The application does **not** retrieve live market data.
- Market size and source details must be entered by the user; verify them independently.
- Demo competitor profiles and prices are illustrative sample data, not verified companies or market benchmarks.
- Demo-mode outputs use local sample logic and are not live AI research.
- AI-generated outputs are based on supplied workspace information and general reasoning. They may be incomplete or incorrect and should be treated as hypotheses, not verified business advice.
- AI functionality requires a configured Supabase backend and Anthropic API key. API usage may incur costs; add rate limits and spending controls before wider use.

## Project status

This is an independent portfolio project and developing application. Cloud setup, deployment configuration and end-to-end behaviour should be tested in the target environment before relying on it with important business data.

## Future improvements

- Connect trusted market-data sources and retain source citations.
- Add data-import workflows for competitor and customer research.
- Improve AI output evaluation and evidence traceability.
- Add per-user AI rate limits and spending controls.
- Expand report customisation and export options.
- Conduct usability testing with founders and improve accessibility.

## Project story

I developed the concept and used AI-assisted development to build an interactive tool that brings several early-stage business-analysis workflows together. The project explores product thinking, business analysis, market intelligence and practical applications of AI in strategic decision-making.
