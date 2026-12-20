// POST /api/chip: CHIP's success_callback. Verifies the signature on the raw body, then activates the card.
import { json, sahTandatangan, aktifkan } from './_lib/server.js';

export async function POST(request) {
  const raw = await request.text();
  if (!(await sahTandatangan(raw, request.headers.get('x-signature')))) return json({ error: 'signature' }, 401);
  let p; try { p = JSON.parse(raw); } catch { return json({ error: 'body' }, 400); }
  const origin = process.env.SITE_URL || new URL(request.url).origin;
  try { await aktifkan(p, origin); } catch (e) { console.error(e); return json({ error: 'retry' }, 500); } // non-2xx makes CHIP retry
  return json({ ok: true });
}
