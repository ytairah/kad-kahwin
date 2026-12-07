# Titik Rintik Creation: platform kad jemputan digital

Satu website untuk semua pelanggan. Setiap pasangan dapat link sendiri, contohnya `/irfan-nadia`.

| Halaman | Kegunaan |
|---|---|
| `/` | Laman utama Titik Rintik Creation |
| `/contoh` | Kad contoh (Irfan & Nadia) |
| `/akaun` | Pelanggan log masuk, isi borang, pratonton, tengok RSVP dan ucapan, kongsi link |
| `/admin` | Admin: senarai semua kad, aktifkan kad selepas bayaran |
| `/<link-kad>` | Kad jemputan pasangan (fail `kad.html`) |

## Data (Firestore)
- `weddings/{link}`: `uid`, `email`, `status` (`draf` / `aktif` / `tamat`), `d` (butiran kad)
- `weddings/{link}/media/main`: gambar oval dan kod QR (dikecilkan dalam pelayar)
- `weddings/{link}/wishes`, `weddings/{link}/rsvp`
- `admins/{uid}`: senarai admin, ditambah secara manual di Firebase console

Peraturan keselamatan ada dalam `firestore.rules`.

## Muzik
Fail dalam `muzik/`, senarainya dalam `js/lib.js` (`MUSIC`). Untuk kegunaan komersial, guna lagu yang ada lesen.
