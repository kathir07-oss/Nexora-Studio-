// Minimal Supabase config for the Nexora Studio site.
//
// SUPABASE_ANON_KEY is a public, restricted key — it's meant to be exposed in
// client-side code. It can only INSERT new leads (see the RLS policy on the
// `leads` table); it cannot read, update, or delete them.
//
// Reading/managing leads goes through the `admin-leads` Edge Function, which
// requires the admin key set in the Leads Inbox and uses the service role key
// server-side (never exposed to the browser).

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const ADMIN_LEADS_FUNCTION_URL = `${SUPABASE_URL}/functions/v1/admin-leads`;

export interface NewLeadPayload {
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}

/** Insert a new lead directly into the `leads` table via the REST API. */
export async function submitLead(payload: NewLeadPayload): Promise<void> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Failed to save lead (${res.status}): ${text}`);
  }
}
