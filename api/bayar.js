// POST /api/bayar {slug} with the customer's Firebase ID token → a CHIP checkout link for their draft card.
import { admin, json, pengguna, chip } from './_lib/server.js';
import { harga, NAMA } from './_lib/harga.js';

export async function POST(request) {
  const u = await pengguna(request);
  if (!u) return json({ error: 'Sila log masuk semula.' }, 401);
  let slug = '';
  try { slug = String((await request.json()).slug || ''); } catch {}
  if (!/^[a-z0-9][a-z0-9-]{2,39}$/.test(slug)) return json({ error: 'Kad tidak sah.' }, 400);
  if (!process.env.CHIP_SECRET_KEY || !process.env.CHIP_BRAND_ID) return json({ error: 'Pembayaran belum dibuka. Sila cuba sebentar lagi.' }, 503);

  const { db, FieldValue } = admin();
  const w = await db.collection('weddings').doc(slug).get();
  if (!w.exists || w.data().uid !== u.uid) return json({ error: 'Kad tidak dijumpai.' }, 404);
  if (w.data().status !== 'draf') return json({ error: 'Kad ini sudah aktif.' }, 409);

  const tpl = (w.data().d && w.data().d.tpl) || 'klasik';
  const m = await db.collection('meta').doc('kedai').get();
  const khas = Math.round(Number(w.data().hargaKhas) || 0);
  const h = khas >= 100 ? { sen: khas, promo: false } : harga(tpl, (m.exists && m.data().dibayar) || 0);
  const nama = `Kad jemputan digital: ${NAMA[tpl] || 'Klasik'}${khas >= 100 ? ', design khas' : ''} (/${slug})`;
  const origin = process.env.SITE_URL || new URL(request.url).origin;
  const balik = `${origin}/akaun?bayar=${encodeURIComponent(slug)}#kad/${slug}`;

  let p;
  try {
    p = await chip('/purchases/', {
      method: 'POST',
      body: {
        brand_id: process.env.CHIP_BRAND_ID,
        client: { email: u.email || w.data().email },
        purchase: { currency: 'MYR', products: [{ name: nama, price: h.sen }] },
        reference: slug,
        send_receipt: true,
        success_callback: `${origin}/api/chip`,
        success_redirect: balik,
        failure_redirect: `${origin}/akaun?gagal=1#bayar/${slug}`,
        cancel_redirect: `${origin}/akaun?batal=1#bayar/${slug}`,
      },
    });
  } catch (e) {
    console.error(e);
    return json({ error: 'Halaman pembayaran tidak dapat dibuka. Sila cuba lagi.' }, 502);
  }
  await db.collection('orders').doc(p.id).set({
    slug, uid: u.uid, email: u.email || '', tpl, nama, sen: h.sen, promo: h.promo,
    status: 'created', test: !!p.is_test, createdAt: FieldValue.serverTimestamp(),
  });
  return json({ url: p.checkout_url });
}
