// GET /api/luput: run daily by Vercel Cron. A card closes 4 months after its wedding date.
import { admin, json } from './_lib/server.js';
import { padamAwan, padamFolder } from './_lib/awan.js';

export const tamatPada = tarikh => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(tarikh || '');
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1 + 4, +m[3])); // 4 months after the wedding
  return d.getTime() - 8 * 3600e3 + 86400e3; // end of that day, Malaysia time
};

export async function GET(request) {
  const s = process.env.CRON_SECRET;
  if (s && request.headers.get('authorization') !== `Bearer ${s}`) return json({ error: 'unauthorized' }, 401);
  const { db, FieldValue } = admin();
  const q = await db.collection('weddings').where('status', '==', 'aktif').get();
  const now = Date.now();
  const tamat = q.docs.filter(d => { const t = tamatPada(d.data().d && d.data().d.tarikh); return t && now > t; });
  await Promise.all(tamat.map(d => d.ref.update({ status: 'tamat', updatedAt: FieldValue.serverTimestamp() })));
  // the couple's uploaded songs are removed with the card
  const lagu = tamat.flatMap(d => { const x = d.data().d || {}; return [x.laguSendiri && x.laguSendiri.pid, ...(Array.isArray(x.piring) ? x.piring.map(r => r && r.pid) : [])]; }).filter(Boolean);
  await Promise.all(lagu.map(id => padamAwan(id, 'video').catch(() => false)));
  // and the guest gallery: its pictures on Cloudinary and their list in Firestore
  for (const d of tamat.filter(d => d.data().galeri)) {
    await padamFolder(`tr/g/${d.id}/`, 'image').catch(() => false);
    const g = await d.ref.collection('galeri').get();
    for (let i = 0; i < g.docs.length; i += 400) { const b = db.batch(); g.docs.slice(i, i + 400).forEach(x => b.delete(x.ref)); await b.commit(); }
  }
  // and the guests' voices with their sound files
  for (const d of tamat) {
    const g = await d.ref.collection('suara').get();
    for (let i = 0; i < g.docs.length; i += 200) { const b = db.batch(); g.docs.slice(i, i + 200).forEach(x => { b.delete(x.ref.collection('fail').doc('a')); b.delete(x.ref); }); await b.commit(); }
  }
  // emails once sat in the card's own document, which guests can read: move any that are left to the private list
  const lama = (await db.collection('weddings').get()).docs.filter(d => d.data().email != null);
  for (let i = 0; i < lama.length; i += 200) {
    const b = db.batch();
    lama.slice(i, i + 200).forEach(d => {
      const x = d.data();
      if (x.uid && x.email) b.set(db.collection('pelanggan').doc(x.uid), { email: x.email }, { merge: true });
      b.update(d.ref, { email: FieldValue.delete() });
    });
    await b.commit();
  }
  return json({ tamat: tamat.length, emel: lama.length });
}
