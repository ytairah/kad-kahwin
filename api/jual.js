// POST /api/jual {slug, sen, galeri} with an admin's ID token: a customer paid by hand (bank transfer or QR,
// arranged on WhatsApp). {uji: true} only sends a test message to the owner's Telegram.
// Activates the card, keeps a record of the sale and counts it towards the launch price.
import { admin, json, pengguna, telegram } from './_lib/server.js';

export async function POST(request) {
  const u = await pengguna(request);
  if (!u) return json({ error: 'Sila log masuk semula.' }, 401);
  let b = {};
  try { b = await request.json(); } catch {}
  const slug = String(b.slug || ''), sen = Math.round(Number(b.sen) || 0);
  if (b.uji !== true && (!/^[a-z0-9][a-z0-9-]{2,39}$/.test(slug) || slug.startsWith('draf-'))) return json({ error: 'Kad ini belum ada link sendiri.' }, 400);
  if (b.uji !== true && !(sen >= 100 && sen <= 200000)) return json({ error: 'Jumlah tidak sah.' }, 400);
  let db, FieldValue;
  try { ({ db, FieldValue } = admin()); } catch (e) { console.error(e); return json({ error: 'Pelayan belum disediakan (FIREBASE_SERVICE_ACCOUNT).', kod: 'pelayan' }, 503); }
  if (!(await db.collection('admins').doc(u.uid).get()).exists) return json({ error: 'Bukan akaun admin.' }, 403);
  if (b.uji === true) { const sebab = await telegram('🔔 Ujian noti Titik Rintik. Kalau nampak mesej ni, noti order dah berfungsi!'); return json({ ok: !sebab, sebab }); }

  const wRef = db.collection('weddings').doc(slug), oRef = db.collection('orders').doc('manual-' + slug);
  const ralat = await db.runTransaction(async tx => {
    const w = await tx.get(wRef);
    if (!w.exists) return 'Kad tidak dijumpai.';
    if (w.data().status !== 'draf') return 'Kad ini sudah aktif.';
    const galeri = !!b.galeri || !!w.data().galeri, now = FieldValue.serverTimestamp();
    tx.update(wRef, { status: 'aktif', updatedAt: now, ...(galeri ? { galeri: true } : {}) });
    tx.set(oRef, { slug, uid: w.data().uid, email: w.data().email || '', tpl: (w.data().d || {}).tpl || 'klasik', sen, galeri: !!b.galeri, tambah: false,
      cara: 'manual', oleh: u.uid, status: 'paid', test: false, createdAt: now, paidAt: now });
    tx.set(db.collection('meta').doc('kedai'), { dibayar: FieldValue.increment(1) }, { merge: true });
    return '';
  });
  return ralat ? json({ error: ralat }, 409) : json({ ok: true });
}
