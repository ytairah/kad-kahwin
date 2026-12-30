// Prices in sen. Launch prices hold for the first 20 paid cards or until 31 Jan 2027 (Malaysia time), whichever comes first.
export const PROMO_HAD = 20 + 1; // 20 customers, plus the owner's own RM1 test on 24 Dec 2026, which is in the count
export const PROMO_TAMAT = Date.parse('2027-02-01T00:00:00+08:00');
const BIASA = { klasik: 4900, interaktif: 7900 };
const PROMO = { klasik: 2900, interaktif: 5900 };
// The guest photo gallery, bought with the card or added later
export const GALERI_SEN = 1000;
// Voice wishes: an add-on for the classic designs; the interactive ones include it
export const SUARA_SEN = 1000;
export const NAMA = { klasik: 'Klasik', piring: 'Piring Hitam', jalan: 'Jalan', surat: 'Surat', bonceng: 'Bonceng', taip: 'Typewriter', taman: 'Secret Garden', melur: 'Melur', cincin: 'Sarung Cincin', kereta: 'Kereta Pengantin', batik: 'Batik', songket: 'Songket', garden: 'Klasik Garden', telefon: 'Telefon Pengantin', group: 'Group Chat', arcade: 'Arcade Love Game' };

export const jenis = tpl => (['klasik', 'melur', 'kereta', 'batik', 'songket', 'garden', 'cincin'].includes(tpl) || !NAMA[tpl] ? 'klasik' : 'interaktif');
export const promoAktif = (dibayar, now = Date.now()) => now < PROMO_TAMAT && dibayar < PROMO_HAD;
export function harga(tpl, dibayar, now = Date.now()) {
  const j = jenis(tpl);
  const promo = promoAktif(dibayar, now);
  return { sen: (promo ? PROMO : BIASA)[j], biasa: BIASA[j], promo };
}
