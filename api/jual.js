// POST /api/jual {slug, sen, galeri, suara} with an admin's ID token: a customer paid by hand (bank transfer or QR,
// arranged on WhatsApp). {uji: true} only sends a test message to the owner's Telegram.
// {percuma: true, slug, link, galeri} gives a card away: a draft gets its link if it has none yet, goes live, and is
// recorded at RM0. It does not use up a launch slot.
// Activates the card, keeps a record of the sale and counts it towards the launch price.
import { admin, json, pengguna, telegram } from './_lib/server.js';

export async function POST(request) {
  const u = await pengguna(request);
  if (!u) return json({ error: 'Sila log masuk semula.' }, 401);
  let b = {};
  try { b = await request.json(); } catch {}
  const slug = String(b.slug || ''), sen = Math.round(Number(b.sen) || 0);
  const okSlug = s => /^[a-z0-9][a-z0-9-]{2,39}$/.test(s), beri = b.percuma === true;
  if (b.uji !== true && (!okSlug(slug) || (!beri && slug.startsWith('draf-')))) return json({ error: 'Kad ini belum ada link sendiri.' }, 400);
  const link = beri && slug.startsWith('draf-') ? String(b.link || '') : slug;
  if (beri && (!okSlug(link) || link.startsWith('draf-') || link.endsWith('-'))) return json({ error: 'Link tidak sah.' }, 400);
  if (b.uji !== true && !beri && !(sen >= 100 && sen <= 200000)) return json({ error: 'Jumlah tidak sah.' }, 400);
  let db, FieldValue;
  try { ({ db, FieldValue } = admin()); } catch (e) { console.error(e); return json({ error: 'Pelayan belum disediakan (FIREBASE_SERVICE_ACCOUNT).', kod: 'pelayan' }, 503); }
  if (!(await db.collection('admins').doc(u.uid).get()).exists) return json({ error: 'Bukan akaun admin.' }, 403);
  if (b.uji === true) { const sebab = await telegram('🔔 Ujian noti Titik Rintik. Kalau nampak mesej ni, noti order dah berfungsi!'); return json({ ok: !sebab, sebab }); }

  if (beri) {
    const dRef = db.collection('weddings').doc(slug), kRef = db.collection('weddings').doc(link);
    const ralat = await db.runTransaction(async tx => {
      const w = await tx.get(dRef), pindah = link !== slug;
      if (!w.exists) return 'Kad tidak dijumpai.';
      const x = w.data();
      if (x.status !== 'draf') return 'Kad ini sudah aktif.';
      if (!/^\d{4}-\d{2}-\d{2}$/.test((x.d || {}).tarikh || '')) return 'Tarikh majlis belum diisi. Minta dia isi dulu.';
      if (pindah && (await tx.get(kRef)).exists) return 'Link ini sudah digunakan. Pilih link lain.';
      const e = await tx.get(db.collection('pelanggan').doc(x.uid)), email = (e.exists && e.data().email) || x.email || '';
      const media = pindah ? (await tx.get(dRef.collection('media'))).docs : [];
      const now = FieldValue.serverTimestamp(), baru = { status: 'aktif', updatedAt: now, ...(b.galeri || x.galeri ? { galeri: true } : {}), ...(b.suara || x.suara ? { suara: true } : {}) };
      if (pindah) {
        tx.set(kRef, { ...x, ...baru, dari: slug });
        media.forEach(m => { tx.set(kRef.collection('media').doc(m.id), m.data()); tx.delete(m.ref); });
        tx.delete(dRef);
      } else tx.update(dRef, baru);
      tx.set(db.collection('orders').doc('percuma-' + link), { slug: link, uid: x.uid, email, tpl: (x.d || {}).tpl || 'klasik', sen: 0, galeri: !!b.galeri, suara: !!b.suara, tambah: false,
        cara: 'percuma', oleh: u.uid, status: 'percuma', test: false, createdAt: now });
      return '';
    });
    return ralat ? json({ error: ralat }, 409) : json({ ok: true, link });
  }

  const wRef = db.collection('weddings').doc(slug), oRef = db.collection('orders').doc('manual-' + slug);
  const ralat = await db.runTransaction(async tx => {
    const w = await tx.get(wRef);
    if (!w.exists) return 'Kad tidak dijumpai.';
    if (w.data().status !== 'draf') return 'Kad ini sudah aktif.';
    const e = await tx.get(db.collection('pelanggan').doc(w.data().uid)), email = (e.exists && e.data().email) || w.data().email || '';
    const galeri = !!b.galeri || !!w.data().galeri, now = FieldValue.serverTimestamp();
    tx.update(wRef, { status: 'aktif', updatedAt: now, ...(galeri ? { galeri: true } : {}), ...(b.suara || w.data().suara ? { suara: true } : {}) });
    tx.set(oRef, { slug, uid: w.data().uid, email, tpl: (w.data().d || {}).tpl || 'klasik', sen, galeri: !!b.galeri, suara: !!b.suara, tambah: false,
      cara: 'manual', oleh: u.uid, status: 'paid', test: false, createdAt: now, paidAt: now });
    tx.set(db.collection('meta').doc('kedai'), { dibayar: FieldValue.increment(1) }, { merge: true });
    return '';
  });
  return ralat ? json({ error: ralat }, 409) : json({ ok: true });
}
