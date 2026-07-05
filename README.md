<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/021c2405-dbee-41bd-894a-3c0338796670

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Backend (Leads / CRM Inbox)

The contact form now saves real leads to a Supabase project (free tier),
instead of only storing them in the browser.

- `.env` already contains `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for
  the project that was set up for you. The anon key is safe to expose in
  client code — it can only insert new leads, nothing else.
- Leads are readable/manageable only through the `admin-leads` Edge Function,
  which is gated by an admin key. Open the "CRM Inbox" button on the site and
  enter the key `iBLla1oHZLDdvUf5IUmix4EmcvskzX4J` to view, update, or delete
  leads.
- You can rotate this key again anytime: edit the `ADMIN_KEY` constant at the
  top of the `admin-leads` Edge Function in your Supabase dashboard
  (Project → Edge Functions → admin-leads) and redeploy.
- The Supabase project, `leads` table, and Edge Function were created for you
  and are already live — no further setup needed to test locally or deploy.

