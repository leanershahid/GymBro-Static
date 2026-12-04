// Demo requests go straight to the Sales Desk's Supabase database through one public function,
// `submit_demo_request` (see the Sales Desk repo's supabase/schema.sql). The website can't read or
// change anything else there. The project URL and anon key are public by design — set them as
// VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY (Vercel → Settings → Environment Variables).
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const TIMEOUT_MS = 30_000;

/** utm_source / utm_campaign of the visit, so the lead says where it came from. */
function campaign() {
  try {
    const q = new URLSearchParams(window.location.search);
    return [q.get('utm_source'), q.get('utm_campaign')].filter(Boolean).join(' / ').slice(0, 100) || null;
  } catch {
    return null;
  }
}

/**
 * Sends the form. Resolves when the request is stored; rejects with an Error whose message can be
 * shown to the visitor (field problems, too many requests, or a network failure).
 */
export async function sendDemoRequest(form) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) throw new Error("Demo requests aren't set up yet. Please WhatsApp or call us.");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let res;
  try {
    res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/submit_demo_request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      body: JSON.stringify({
        p_name: form.name.trim(),
        p_gym: form.gym.trim(),
        p_phone: form.phone.trim(),
        p_members: form.members || null,
        p_campaign: campaign(),
        p_website: form.website || null,
      }),
      signal: controller.signal,
    });
  } catch {
    throw new Error("Couldn't reach us. Check your connection and try again.");
  } finally {
    clearTimeout(timer);
  }
  if (res.ok) return;
  const body = await res.json().catch(() => null);
  // The database's own messages are written for visitors ("Please enter a valid phone number.").
  throw new Error(body?.message && res.status < 500 ? body.message : "Couldn't send your request. Please try again.");
}
