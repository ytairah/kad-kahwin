// POST /api/bayar with the customer's Firebase ID token → a CHIP checkout link.
//   {slug, galeri}         → activate a draft card (galeri: true adds the guest photo gallery)
//                            (suara: true adds voice wishes to a classic design; interactive ones include them)
//                            (kod: a promo code; the card is refused, not charged in full, if the code no longer works)
//   {slug, tambah:'galeri'|'suara'} → add one of these to a card that is already live
import { admin, json, pengguna, chip } from './_lib/server.js';
import { harga, jenis, semakKod, NAMA, GALERI_SEN, SUARA_SEN } from './_lib/harga.js';
import { tempohGaleri } from './galeri.js';

export async function POST(request) {
  const u = await pengguna(request);
  if (!u) return json({ error: 'Sila log masuk semula.' }, 401);
  let b = {};
  try { b = await request.json(); } catch {}
  const slug = String(b.slug || ''), tambah = b.tambah === 'galeri' || b.tambah === 'suara', tSuara = b.tambah === 'suara';
  if (!/^[a-z0-9][a-z0-9-]{2,39}$/.test(slug)) return json({ error: 'Kad tidak sah.' }, 400);
  if (!process.env.CHIP_SECRET_KEY || !process.env.CHIP_BRAND_ID) return json({ error: 'Pembayaran belum dibuka. Sila cuba sebentar lagi.', kod: 'manual' }, 503); // the page then offers payment on WhatsApp

  const { db, FieldValue } = admin();
  const w = await db.collection('weddings').doc(slug).get();
  if (!w.exists || w.data().uid !== u.uid) return json({ error: 'Kad tidak dijumpai.' }, 404);
  const tpl = (w.data().d && w.data().d.tpl) || 'klasik', bolehSuara = jenis(tpl) === 'klasik' && !w.data().suara;
  if (tSuara) {
    if (w.data().status !== 'aktif') return json({ error: 'Ucapan suara boleh ditambah selepas kad aktif.' }, 409);
    if (!bolehSuara) return json({ error: 'Ucapan suara sudah ada untuk kad ini.' }, 409);
  } else if (tambah) {
    if (w.data().status !== 'aktif') return json({ error: 'Galeri boleh ditambah selepas kad aktif.' }, 409);
    if (w.data().galeri) return json({ error: 'Galeri sudah ada untuk kad ini.' }, 409);
    const t = tempohGaleri((w.data().d || {}).tarikh);
    if (t && Date.now() > t.tamat) return json({ error: 'Tempoh muat naik gambar untuk majlis ini sudah tamat.' }, 409);
  } else if (w.data().status !== 'draf') return json({ error: 'Kad ini sudah aktif.' }, 409);
  const galeri = tambah ? !tSuara : !!b.galeri && !w.data().galeri;
  const suara = tSuara || (!tambah && !!b.suara && bolehSuara);

  const m = await db.collection('meta').doc('kedai').get();
  const khas = Math.round(Number(w.data().hargaKhas) || 0);
  let kod = null;
  if (b.kod && !tambah && khas < 100) {
    kod = semakKod(b.kod, (m.exists && m.data().kod) || {});
    if (!kod.ok) return json({ error: kod.sebab, kod: 'promo' }, 409);
  }
  const h = kod ? { sen: kod[jenis(tpl)], promo: false } : khas >= 100 ? { sen: khas, promo: false } : harga(tpl, (m.exists && m.data().dibayar) || 0);
  const namaKad = `Kad jemputan digital: ${NAMA[tpl] || 'Klasik'}${khas >= 100 ? ', design khas' : ''}${kod ? `, kod ${kod.kod}` : ''} (/${slug})`;
  const namaGaleri = `Galeri gambar tetamu (/${slug})`;
  const products = [...(tambah ? [] : [{ name: namaKad, price: h.sen }]), ...(galeri ? [{ name: namaGaleri, price: GALERI_SEN }] : []), ...(suara ? [{ name: `Ucapan suara tetamu (/${slug})`, price: SUARA_SEN }] : [])];
  const jumlah = products.reduce((a, p) => a + p.price, 0);
  const nama = products.map(p => p.name).join(' + ');
  const origin = process.env.SITE_URL || new URL(request.url).origin;
  const balik = `${origin}/akaun?bayar=${encodeURIComponent(slug)}${tSuara ? '&suara=1' : tambah ? '&galeri=1' : ''}#kad/${slug}`;
  const batal = tambah ? `#kad/${slug}` : `#bayar/${slug}`;

  const dw = w.data().d || {}, pasangan = [dw.perempuan, dw.lelaki].map(x => x && x.panggilan).filter(Boolean).join(' dan ');
  const namaAkaun = String(u.name || pasangan || (u.email || '').split('@')[0]).replace(/[^\p{L}\p{M}\p{N} .,'@/()-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 120); // the Google account's name; an email login has none, so the couple's
  let p;
  try {
    p = await chip('/purchases/', {
      method: 'POST',
      body: {
        brand_id: process.env.CHIP_BRAND_ID,
        client: { email: u.email || w.data().email, ...(namaAkaun ? { full_name: namaAkaun } : {}) }, // with a name CHIP skips its "Full Name" page
        purchase: { currency: 'MYR', products },
        reference: slug,
        send_receipt: true,
        success_callback: `${origin}/api/chip`,
        success_redirect: balik,
        failure_redirect: `${origin}/akaun?gagal=1${batal}`,
        cancel_redirect: `${origin}/akaun?batal=1${batal}`,
      },
    });
  } catch (e) {
    console.error(e);
    return json({ error: 'Halaman pembayaran tidak dapat dibuka. Sila cuba lagi.' }, 502);
  }
  await db.collection('orders').doc(p.id).set({
    slug, uid: u.uid, email: u.email || '', tpl, nama, sen: jumlah, khas: khas >= 100, promo: !tambah && h.promo, galeri, suara, tambah, kod: kod ? kod.kod : '',
    status: 'created', test: !!p.is_test, createdAt: FieldValue.serverTimestamp(),
  });
  return json({ url: p.checkout_url });
}
