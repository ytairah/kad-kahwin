// POST /api/semak {slug}: when the customer comes back from paying, ask CHIP directly about their latest
// purchase for this card, in case the callback has not arrived yet.
import { admin, json, pengguna, chip, aktifkan } from './_lib/server.js';

export async function POST(request) {
  const u = await pengguna(request);
  if (!u) return json({ error: 'Sila log masuk semula.' }, 401);
  let slug = '', galeri = false, suara = false;
  try { const b = await request.json(); slug = String(b.slug || ''); galeri = !!b.galeri; suara = !!b.suara; } catch {}
  const { db } = admin();
  const w = await db.collection('weddings').doc(slug).get();
  if (!w.exists || w.data().uid !== u.uid) return json({ error: 'Kad tidak dijumpai.' }, 404);
  if (suara ? w.data().suara : galeri ? w.data().galeri : w.data().status === 'aktif') return json({ aktif: true });
  const q = await db.collection('orders').where('slug', '==', slug).where('uid', '==', u.uid).get();
  const terkini = q.docs.filter(d => suara ? d.data().suara : !galeri || d.data().tambah).sort((a, b) => (b.data().createdAt?.toMillis?.() || 0) - (a.data().createdAt?.toMillis?.() || 0)).slice(0, 3);
  const origin = process.env.SITE_URL || new URL(request.url).origin;
  for (const o of terkini) {
    try {
      const p = await chip(`/purchases/${o.id}/`);
      const r = await aktifkan(p, origin);
      if (r.aktif) return json({ aktif: true });
    } catch (e) { console.error(e); }
  }
  return json({ aktif: false });
}
