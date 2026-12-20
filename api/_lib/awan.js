// Cloudinary: signed uploads straight from the browser, and removing files. The secret stays on the server.
import crypto from 'node:crypto';

export const awanSedia = () => !!(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);

// Cloudinary's signature: the parameters sorted by name, joined as a=b&c=d, then the secret, hashed with SHA-1
export function tandatangan(params) {
  const s = Object.keys(params).filter(k => params[k] !== '' && params[k] != null).sort().map(k => `${k}=${params[k]}`).join('&');
  return crypto.createHash('sha1').update(s + process.env.CLOUDINARY_API_SECRET).digest('hex');
}

// The fields the browser sends with its file (plus the file itself)
export function borangMuatNaik(params) {
  const p = { ...params, timestamp: Math.floor(Date.now() / 1000) };
  return { cloud: process.env.CLOUDINARY_CLOUD_NAME, fields: { ...p, api_key: process.env.CLOUDINARY_API_KEY, signature: tandatangan(p) } };
}

// Remove one file. type is 'video' for audio, 'image' for pictures
export async function padamAwan(publicId, type = 'video') {
  if (!awanSedia() || !publicId) return false;
  const p = { public_id: publicId, timestamp: Math.floor(Date.now() / 1000), invalidate: 'true' };
  const body = new URLSearchParams({ ...p, api_key: process.env.CLOUDINARY_API_KEY, signature: tandatangan(p) });
  const r = await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/${type}/destroy`, { method: 'POST', body });
  return r.ok;
}

// Remove every picture under a folder (a card's guest gallery when the card expires)
export async function padamFolder(prefix, type = 'image') {
  if (!awanSedia() || !prefix) return false;
  const auth = Buffer.from(`${process.env.CLOUDINARY_API_KEY}:${process.env.CLOUDINARY_API_SECRET}`).toString('base64');
  const r = await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/resources/${type}/upload?prefix=${encodeURIComponent(prefix)}`, { method: 'DELETE', headers: { authorization: 'Basic ' + auth } });
  return r.ok;
}
