// GET /api/harga → today's prices, so the account page shows what the customer will actually pay.
import { admin, json } from './_lib/server.js';
import { harga, PROMO_HAD, GALERI_SEN, SUARA_SEN } from './_lib/harga.js';

export async function GET() {
  let dibayar = 0, pangkalan = false; // pangkalan: the server can read the database (its Firebase key works)
  try { const m = await admin().db.collection('meta').doc('kedai').get(); dibayar = (m.exists && m.data().dibayar) || 0; pangkalan = true; } catch (e) { console.error('harga', e.message.slice(0, 120)); }
  return json({ klasik: harga('klasik', dibayar), interaktif: harga('jalan', dibayar), bakiPromo: Math.max(0, PROMO_HAD - dibayar), galeri: GALERI_SEN, suara: SUARA_SEN, pangkalan });
}
