// Demo requests go to the GymBro API, which saves them as leads for the sales team's follow-up app.
// Override the API with VITE_API_URL at build time (e.g. http://localhost:5000/api for local testing).
const API_URL = (import.meta.env.VITE_API_URL || 'https://gymbro-application.onrender.com/api').replace(/\/+$/, '');

// The API runs on a plan that sleeps when idle; waking it can take most of a minute.
const TIMEOUT_MS = 75_000;

/** utm_source / utm_campaign of the visit, so the lead says where it came from. */
function campaign() {
  try {
    const q = new URLSearchParams(window.location.search);
    return [q.get('utm_source'), q.get('utm_campaign')].filter(Boolean).join(' / ').slice(0, 100) || undefined;
  } catch {
    return undefined;
  }
}

/**
 * Sends the form. Resolves when the request is stored; rejects with an Error whose message can be
 * shown to the visitor (field problems, rate limit, or a network failure).
 */
export async function sendDemoRequest(form) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let res;
  try {
    res = await fetch(`${API_URL}/public/demo-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name.trim(),
        gym: form.gym.trim(),
        phone: form.phone.trim(),
        members: form.members || undefined,
        campaign: campaign(),
        website: form.website || undefined,
      }),
      signal: controller.signal,
    });
  } catch {
    throw new Error("Couldn't reach us. Check your connection and try again.");
  } finally {
    clearTimeout(timer);
  }
  if (res.ok) return;
  if (res.status === 429) throw new Error('Too many requests from this network. Please try again in a few minutes.');
  const body = await res.json().catch(() => null);
  throw new Error(body?.errors?.[0] || body?.message || "Couldn't send your request. Please try again.");
}
