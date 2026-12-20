// POST /api/galeri — the guest photo gallery (an add-on bought with the card).
//   {slug}                      → signed fields for a guest to upload one photo (no sign-in needed)
//   {slug, padam:'<public_id>'} → the couple removes a photo (with their Firebase ID token)
// The card is read the way any guest reads it (only live cards are public), so no server credentials are needed.
import { json, pengguna } from './_lib/server.js';
import { awanSedia, borangMuatNaik, padamAwan } from './_lib/awan.js';

const PROJEK = 'e-invite-8a9b6';
const nilai = v => v == null ? null : 'stringValue' in v ? v.stringValue : 'booleanValue' in v ? v.booleanValue
  : 'mapValue' in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, nilai(x)])) : null;

async function bacaKad(slug) {
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJEK}/databases/(default)/documents/weddings/${slug}`);
  if (!r.ok) return null;
  const f = (await r.json()).fields || {};
  return { uid: nilai(f.uid), status: nilai(f.status), galeri: nilai(f.galeri) === true, tarikh: (nilai(f.d) || {}).tarikh || '' };
}

// Guests can add photos from the wedding day (Malaysia time) until the end of the 7th day after it
export function tempohGaleri(tarikh) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(tarikh || '');
  if (!m) return null;
  const mula = Date.UTC(+m[1], +m[2] - 1, +m[3]) - 8 * 3600e3;
  return { mula, tamat: mula + 8 * 86400e3 };
}

export async function POST(request) {
  let b = {};
  try { b = await request.json(); } catch {}
  const slug = String(b.slug || '');
  if (!/^[a-z0-9][a-z0-9-]{2,39}$/.test(slug)) return json({ error: 'Kad tidak sah.' }, 400);
  if (!awanSedia()) return json({ error: 'Galeri belum dibuka. Sila cuba sebentar lagi.' }, 503);
  const kad = await bacaKad(slug);
  if (!kad || kad.status !== 'aktif' || !kad.galeri) return json({ error: 'Galeri tidak dijumpai.' }, 404);
  const folder = `tr/g/${slug}`;

  if (b.padam) {
    const u = await pengguna(request);
    if (!u || u.uid !== kad.uid) return json({ error: 'Hanya pemilik kad boleh membuang gambar.' }, 403);
    const id = String(b.padam);
    if (!id.startsWith(folder + '/')) return json({ error: 'Fail tidak sah.' }, 400);
    await padamAwan(id, 'image');
    return json({ ok: true });
  }

  const t = tempohGaleri(kad.tarikh), now = Date.now();
  if (!t || now < t.mula) return json({ error: 'Galeri dibuka pada hari majlis.', kod: 'belum' }, 403);
  if (now > t.tamat) return json({ error: 'Galeri sudah ditutup untuk gambar baru.', kod: 'tutup' }, 403);
  return json(borangMuatNaik({ folder, allowed_formats: 'jpg,jpeg,png,webp' }));
}
