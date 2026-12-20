// GET /api/harga → today's prices, so the account page shows what the customer will actually pay.
import { admin, json } from './_lib/server.js';
import { harga, PROMO_HAD, GALERI_SEN } from './_lib/harga.js';

export async function GET() {
  let dibayar = 0;
  try { const m = await admin().db.collection('meta').doc('kedai').get(); dibayar = (m.exists && m.data().dibayar) || 0; } catch {}
  return json({ klasik: harga('klasik', dibayar), interaktif: harga('jalan', dibayar), bakiPromo: Math.max(0, PROMO_HAD - dibayar), galeri: GALERI_SEN });
}
