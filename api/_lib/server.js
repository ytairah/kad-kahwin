// Shared server helpers: Firebase Admin, CHIP Collect, Telegram, and activating a paid card.
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import crypto from 'node:crypto';
import { jenis } from './harga.js';

const CHIP = process.env.CHIP_API_BASE || 'https://gate.chip-in.asia/api/v1';

export function admin() {
  if (!getApps().length) {
    if (process.env.FIRESTORE_EMULATOR_HOST) initializeApp({ projectId: 'e-invite-8a9b6' }); // local tests only
    else {
      const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT || 'null');
      if (!sa) throw new Error('FIREBASE_SERVICE_ACCOUNT belum ditetapkan');
      initializeApp({ credential: cert(sa) });
    }
  }
  return { db: getFirestore(), FieldValue };
}

export const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

// The signed-in customer, from the Firebase ID token the page sends. Verified here with Google's public
// certificates (RS256, audience = our project) instead of firebase-admin/auth, which does not load on Vercel.
const PROJECT = 'e-invite-8a9b6';
let sijil = null, sijilTamat = 0;
async function sijilGoogle() {
  if (sijil && Date.now() < sijilTamat) return sijil;
  const r = await fetch('https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com');
  sijil = await r.json();
  const age = /max-age=(\d+)/.exec(r.headers.get('cache-control') || '');
  sijilTamat = Date.now() + (age ? +age[1] : 3600) * 1000;
  return sijil;
}
const b64 = s => Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
export async function sahToken(token) {
  const [h, p, sig] = String(token).split('.');
  if (!h || !p) return null;
  const head = JSON.parse(b64(h)), c = JSON.parse(b64(p)), now = Date.now() / 1000;
  if (process.env.FIREBASE_AUTH_EMULATOR_HOST) { if (c.aud === PROJECT) return { ...c, uid: c.user_id }; return null; } // local tests only
  if (head.alg !== 'RS256' || !sig) return null;
  const pem = (await sijilGoogle())[head.kid];
  if (!pem) return null;
  if (!crypto.verify('RSA-SHA256', Buffer.from(h + '.' + p), new crypto.X509Certificate(pem).publicKey, b64(sig))) return null;
  if (c.aud !== PROJECT || c.iss !== 'https://securetoken.google.com/' + PROJECT) return null;
  if (!(c.exp > now) || !(c.iat <= now + 300) || !c.sub) return null;
  return { ...c, uid: c.sub };
}
export async function pengguna(request) {
  const m = /^Bearer (.+)$/.exec(request.headers.get('authorization') || '');
  if (!m) return null;
  try { return await sahToken(m[1]); } catch { return null; }
}

export async function chip(path, { method = 'GET', body } = {}) {
  const key = process.env.CHIP_SECRET_KEY;
  if (!key) throw new Error('CHIP_SECRET_KEY belum ditetapkan');
  const r = await fetch(CHIP + path, {
    method,
    headers: { authorization: 'Bearer ' + key, 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await r.text();
  let data = null; try { data = JSON.parse(text); } catch {}
  if (!r.ok) throw new Error(`CHIP ${method} ${path} ${r.status}: ${text.slice(0, 300)}`);
  return data;
}

// CHIP signs each callback with the company key: RSA PKCS#1 v1.5 over SHA-256 of the raw body, base64 in X-Signature.
let kunciAwam = null;
export async function sahTandatangan(raw, sig) {
  if (!sig) return false;
  if (!kunciAwam) kunciAwam = await chip('/public_key/'); // a JSON string holding the PEM
  try { return crypto.verify('sha256', Buffer.from(raw), kunciAwam, Buffer.from(sig, 'base64')); } catch { return false; }
}

export async function telegram(text) {
  const t = process.env.TELEGRAM_BOT_TOKEN, c = process.env.TELEGRAM_CHAT_ID;
  if (!t || !c) return !t ? 'tiada-token' : 'tiada-id';
  try {
    const r = await fetch(`https://api.telegram.org/bot${t}/sendMessage`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: c, text, disable_web_page_preview: true }),
    });
    if (r.ok) return '';
    const j = await r.json().catch(() => ({})); console.error('telegram', r.status, j.description);
    return r.status === 401 || r.status === 404 ? 'token-salah' : /chat not found/i.test(j.description || '') ? 'id-salah' : /blocked|initiate/i.test(j.description || '') ? 'belum-start' : 'ralat-' + r.status;
  } catch { return 'talian'; }
}

const rm = sen => 'RM' + (sen / 100).toFixed(sen % 100 ? 2 : 0);

// Called by the CHIP callback and by /api/semak. Safe to call any number of times for the same purchase:
// only the first call that sees it paid activates the card, counts the sale and sends the Telegram message.
export async function aktifkan(p, origin) {
  if (!p || p.status !== 'paid') return { aktif: false };
  const { db, FieldValue } = admin();
  const oRef = db.collection('orders').doc(p.id);
  const hasil = await db.runTransaction(async tx => {
    const o = await tx.get(oRef);
    if (!o.exists) return { aktif: false, sebab: 'tiada-order' };
    const od = o.data();
    if (od.status === 'paid') return { aktif: true, slug: od.slug, baru: false };
    const dibayar = (p.payment && p.payment.amount) ?? (p.purchase && p.purchase.total);
    if (dibayar != null && dibayar < od.sen) return { aktif: false, sebab: 'jumlah' };
    const wRef = db.collection('weddings').doc(od.slug);
    const w = await tx.get(wRef);
    const mRef = db.collection('meta').doc('kedai');
    tx.update(oRef, { status: 'paid', paidAt: FieldValue.serverTimestamp(), test: !!p.is_test });
    const kemas = { updatedAt: FieldValue.serverTimestamp() };
    if (!od.tambah && w.exists && w.data().status === 'draf') kemas.status = 'aktif';
    // paid for a classic design, then changed the draft to an interactive one before paying: it goes live as the one paid for
    const tplKini = w.exists && (w.data().d || {}).tpl;
    if (kemas.status && !od.khas && jenis(tplKini) !== 'klasik' && jenis(od.tpl) === 'klasik') kemas['d.tpl'] = od.tpl || 'klasik';
    if (od.galeri) kemas.galeri = true;
    if (od.suara) kemas.suara = true;
    if (w.exists && (kemas.status || kemas.galeri || kemas.suara)) tx.update(wRef, kemas);
    // only a card sale counts towards the launch price (an add-on does not)
    // and a payment under RM10 is the owner testing (a special price), not a customer
    // a promo code sale is counted under its code instead
    if (!p.is_test && od.kod) tx.set(mRef, { kod: { [od.kod]: FieldValue.increment(1) } }, { merge: true });
    else if (!p.is_test && !od.tambah && od.sen >= 1000) tx.set(mRef, { dibayar: FieldValue.increment(1) }, { merge: true });
    return { aktif: true, slug: od.slug, baru: true, od };
  });
  if (hasil.baru) {
    const od = hasil.od;
    await telegram(`${od.tambah ? (od.suara ? '🎙️ Tambah ucapan suara' : '📷 Tambah galeri') : '💌 Order baru'}${p.is_test ? ' (UJIAN)' : ''}\n${od.nama} · ${rm(od.sen)}\nKad: ${origin}/${od.slug}\nEmel: ${od.email || '-'}`);
  }
  return { aktif: hasil.aktif, slug: hasil.slug };
}
