// POST /api/muat with the customer's Firebase ID token.
//   {jenis:'lagu'}        → signed fields for uploading one song to Cloudinary (in the customer's own folder)
//   {padam:'<public_id>'} → remove a song the customer uploaded earlier
import { json, pengguna } from './_lib/server.js';
import { awanSedia, borangMuatNaik, padamAwan } from './_lib/awan.js';

export async function POST(request) {
  const u = await pengguna(request);
  if (!u) return json({ error: 'Sila log masuk semula.' }, 401);
  if (!awanSedia()) return json({ error: 'Muat naik lagu belum dibuka. Sila cuba sebentar lagi.' }, 503);
  let b = {};
  try { b = await request.json(); } catch {}
  const folder = `tr/u/${u.uid}/lagu`;
  if (b.padam) {
    const id = String(b.padam);
    if (!id.startsWith(folder + '/')) return json({ error: 'Fail tidak sah.' }, 400);
    await padamAwan(id, 'video');
    return json({ ok: true });
  }
  if (b.jenis === 'lagu') {
    // the song is kept as uploaded and an MP3 copy at 96 kbps is made at once: small enough for phones
    return json(borangMuatNaik({ folder, allowed_formats: 'mp3,m4a,aac,wav,ogg,oga,flac', eager: 'br_96k/mp3' }));
  }
  return json({ error: 'Permintaan tidak sah.' }, 400);
}
