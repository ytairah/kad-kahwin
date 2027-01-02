// English for the account page: the page is written in Malay; when the site language is English this
// swaps the page's own Malay strings (text, placeholders, labels, alerts) for English as they appear.
// Only exact strings written by us are swapped, so names and wishes typed by customers stay as they are.
import {TEMA} from '/js/tema.js';

const D={
  // light start
  'Kad ini untuk majlis apa?':'What is this card for?','Ayat dan atur cara dalam kad akan ikut pilihan ini.':'The wording and programme on the card follow this choice.',
  'Ayat dan atur cara dalam kad ikut pilihan ini. Ayat yang anda tulis sendiri tidak berubah.':"The wording and programme on the card follow this choice. Lines you wrote yourself don't change.",
  'Pertunangan':'Engagement','Pernikahan':'Nikah','Perkahwinan':'Wedding','Bertandang':'Bertandang',
  'Majlis tunang dan sarung cincin':'Engagement and ring ceremony','Majlis akad nikah':'The solemnisation ceremony','Walimatulurus atau resepsi':'Walimatulurus or wedding reception','Majlis di pihak pasangan':"The reception on the other family's side",
  'Akad nikah pada hari yang sama':'Nikah on the same day','Pasangan bukan Muslim':'Non-Muslim couple','Seterusnya →':'Next →','← Kembali':'← Back',
  'Siapa dan bila?':'Who and when?','Yang lain boleh isi kemudian.':'The rest can wait.','Nama dia (perempuan)':'Her short name','Nama dia (lelaki)':'His short name',
  'Belum pasti tarikh atau tempat? Tinggalkan dulu.':'Not sure of the date or venue yet? Leave them for now.','Tengok kad saya →':'See my card →','Sila isi kedua-dua nama panggilan.':'Please fill in both short names.',
  'Menyediakan kad anda…':'Preparing your card…','Ucapan dalam kad':'Greeting on the card',
  'Sikit lagi sebelum bayar':'Almost ready to pay','Butiran ini belum diisi:':'These details are still empty:','Isi sekarang':'Fill them in now',
  'Majlis Akad Nikah':'Nikah Ceremony','Majlis Bertandang':'Wedding Reception (Bertandang)',
  // list
  'Kad Saya':'My Cards','← Kad Saya':'← My Cards','+ Buat kad baharu':'+ Create a new card','Memuatkan…':'Loading…',
  'Selamat datang!':'Welcome!','Anda belum ada kad jemputan. Mulakan dengan menekan ':"You don't have an invitation yet. Start by tapping ",
  'Buat kad baharu':'Create a new card','. Anda boleh isi butiran majlis, lihat pratonton dan ubah bila-bila masa.':'. You can fill in the event details, preview it and make changes any time.',
  'Tarikh belum diisi':'Date not set yet','Lihat kad':'View card','Urus':'Manage','Draf':'Draft','Aktif':'Active','Tamat':'Ended',
  // create
  'Kad baharu':'New card','Mula dengan nama panggilan pengantin. Butiran lain boleh diisi selepas ini.':"Start with the couple's short names. You can fill in the rest afterwards.",
  'Nama panggilan pengantin lelaki':"Groom's short name",'Nama panggilan pengantin perempuan':"Bride's short name",
  'Link kad anda':'Your card link','Huruf kecil, nombor dan tanda sempang sahaja. Tidak boleh ditukar selepas dibuat.':"Lowercase letters, numbers and hyphens only. It can't be changed once created.",
  'Reka bentuk':'Design','Boleh ditukar bila-bila masa selepas ini.':'You can change it any time later.','Buat kad':'Create card','Lihat demo ↗':'View demo ↗',
  'Sila isi kedua-dua nama panggilan.':'Please fill in both short names.',
  'Link perlu 3–40 aksara: huruf kecil, nombor atau tanda sempang, dan bukan perkataan simpanan.':'The link must be 3–40 characters: lowercase letters, numbers or hyphens, and not a reserved word.',
  'Anda sudah ada kad dengan link ini.':'You already have a card with this link.','Link ini sudah digunakan. Sila pilih link lain.':'This link is taken. Please choose another one.',
  // manage
  'Kad tidak dijumpai atau anda tiada akses.':"Card not found, or you don't have access to it.",'Pratonton kad ↗':'Preview card ↗',
  'Butiran kad':'Card details','Ucapan':'Wishes','Hadiah':'Gifts','Kongsi':'Share',
  // payment
  'Terima kasih! Kad anda kini aktif.':'Thank you! Your card is now active.',' Resit telah dihantar ke e-mel anda. ':' A receipt has been sent to your email. ',
  'Tempoh kad ini telah tamat (4 bulan selepas tarikh majlis). Tetamu tidak lagi boleh membukanya.':'This card has expired (4 months after the event date). Guests can no longer open it.',
  'MP3 atau M4A, maksimum 10MB. Gunakan lagu yang anda ada hak atau kebenaran untuk guna.':'MP3 or M4A, up to 10MB. Use a song you have the right or permission to use.',
  'Lagu anda sendiri':'Your own song','Muat naik lagu':'Upload a song','Tukar lagu':'Change song','Buang':'Remove','Memuat naik…':'Uploading…',
  'Muzik latar (jika tiada lagu sendiri)':'Background music (if you have no song of your own)','Muzik latar (tidak digunakan selagi ada lagu sendiri)':'Background music (not used while you have your own song)',
  'Tajuk lagu':'Song title','Keterangan ringkas':'Short caption','cth. Lagu kami':'e.g. Our song','Piring I':'Record I','Piring II':'Record II','Piring III':'Record III',
  'Piring ada 3 piring hitam. Muat naik lagu anda untuk setiap piring; piring yang kosong guna lagu asal. MP3 atau M4A, maksimum 10MB. Gunakan lagu yang anda ada hak atau kebenaran untuk guna.':'Piring has 3 records. Upload a song for each one; an empty record keeps its original song. MP3 or M4A, up to 10MB. Use a song you have the right or permission to use.',
  'Saya ada hak atau kebenaran untuk guna lagu yang saya muat naik.':'I have the right or permission to use the songs I upload.','Baca terma':'Read the terms','Tandakan kotak pengesahan lagu dahulu.':'Tick the song confirmation box first.',
  'Fail terlalu besar. Maksimum 10MB.':'The file is too big. 10MB at most.','Sila pilih fail lagu (MP3 atau M4A).':'Please choose a song file (MP3 or M4A).',
  'Muat naik gagal. Semak sambungan internet.':'Upload failed. Check your internet connection.','Muat naik lagu belum dibuka. Sila cuba sebentar lagi.':'Song uploads are not open yet. Please try again shortly.',
  'Galeri':'Gallery',
  '🎙️ Ucapan suara tetamu':'🎙️ Guest voice wishes',
  '🎙️ Ucapan suara tetamu (+RM10)':'🎙️ Guest voice wishes (+RM10)',
  '🎙️ Ucapan suara tetamu · RM10':'🎙️ Guest voice wishes · RM10',
  'Termasuk':'Included',
  'Tetamu rakam ucapan dalam kad. Dengar dan pilih mana yang ditunjuk dalam tab ':'Guests record a wish in the card. Listen and pick which ones to show in the ',
  'Tetamu rakam ucapan suara dalam kad. Anda dengar dulu, kemudian pilih mana yang ditunjuk.':'Guests record a voice wish in the card. You listen first, then pick which ones to show.',
  'Tambah ucapan suara':'Add voice wishes',
  'Tambah ucapan suara (+RM10)':'Add voice wishes (+RM10)',
  ' + Ucapan suara ':' + Voice wishes ',
  'Ucapan suara':'Voice wishes',
  'Ucapan suara sudah aktif.':'Voice wishes are on.',
  'Hanya anda boleh dengar suara baru. Hidupkan ':'Only you can hear a new voice. Turn on ',
  'Tunjuk dalam kad':'Show in the card',
  ' untuk suara yang tetamu lain boleh dengar.':' for the voices other guests may hear.',
  'Belum ada suara. Bila tetamu hantar, suara mereka keluar di sini.':'No voices yet. When guests send one, it appears here.',
  'Ucapan suara belum dibuka. Cuba lagi nanti.':'Voice wishes are not open yet. Please try again later.',
  'Suara ini tidak dapat dimainkan. Cuba Simpan.':"This voice can't be played here. Try Save.",
  'Suara tidak dapat disimpan. Cuba lagi.':"The voice couldn't be saved. Please try again.",
  'Suara tidak dapat dibuang. Cuba lagi.':"The voice couldn't be removed. Please try again.",
  'Tidak dapat disimpan. Cuba lagi.':"Couldn't save. Please try again.",
  'Buang suara ini? Ia tidak boleh dikembalikan.':"Remove this voice? This can't be undone.",
  'Ucapan suara boleh ditambah selepas kad aktif.':'Voice wishes can be added once the card is live.',
  'Ucapan suara sudah ada untuk kad ini.':'This card already has voice wishes.',
  'Ucapan suara dihidupkan selepas bayaran disahkan, dalam masa 1 hari bekerja.':'Voice wishes are switched on once payment is confirmed, within 1 working day.',
  'Bayaran belum dapat disahkan. Jika anda sudah membayar, ucapan suara akan aktif dalam beberapa minit; muat semula halaman ini nanti.':"We couldn't confirm the payment yet. If you have paid, voice wishes switch on within a few minutes; reload this page later.",
  'Galeri gambar tetamu':'Guest photo gallery',
  'Tambah Galeri gambar tetamu (+RM10)':'Add the guest photo gallery (+RM10)',
  'Tetamu tekan butang dalam kad atau imbas poster QR untuk berkongsi gambar majlis. Gambar terus keluar dalam galeri live, ada tayangan slaid untuk skrin besar, dan anda boleh muat turun semuanya.':'Guests tap a button in the card or scan a QR poster to share photos from the wedding. Photos appear in a live gallery, there is a slideshow for a big screen, and you can download them all.',
  'Tetamu tekan butang ':'Guests tap the ',
  '📷 Kongsi gambar majlis':'📷 Share your photos',
  ' dalam kad, atau imbas poster QR di majlis, untuk berkongsi gambar. Gambar terus keluar dalam galeri live. Tetamu boleh memuat naik gambar dari hari majlis hingga sehari selepasnya, dan dipadam bersama kad (4 bulan selepas majlis).':' button in the card, or scan the QR poster at the event, to share photos. Photos appear in the live gallery straight away. Guests can upload from the wedding day until the day after, and it is deleted with the card (4 months after the wedding).',
  'Tetamu muat naik dari kamera atau galeri telefon, tanpa log masuk':"Guests upload from their phone's camera or gallery, no sign-in needed",
  'Galeri live dengan tayangan slaid untuk skrin besar di majlis':'A live gallery with a slideshow for a big screen at the event',
  'Poster QR untuk dicetak':'A QR poster to print',
  'Anda boleh buang gambar dan muat turun semuanya (ZIP)':'You can remove photos and download them all (ZIP)',
  'Tambah galeri':'Add gallery',
  'Pilih ':'Choose ',
  ' di page bayaran semasa mengaktifkan kad.':' on the payment page when you activate your card.',
  'Tambah Galeri gambar tetamu':'Add the guest photo gallery',
  'Lihat galeri contoh ↗':'See a sample gallery ↗',
  'Galeri anda sudah aktif.':'Your gallery is on.',
  ' Kongsi link atau cetak poster QR untuk majlis.':' Share the link or print the QR poster for the event.',
  'Buka galeri ↗':'Open gallery ↗',
  'Poster QR untuk cetak ↗':'QR poster to print ↗',
  'Untuk buang gambar atau muat turun semua (ZIP), buka galeri di peranti yang anda log masuk sekarang. Untuk skrin besar di majlis, buka galeri dan tekan ':"To remove photos or download them all (ZIP), open the gallery on a device where you're signed in. For a big screen at the event, open the gallery and tap ",
  'Tayangan slaid':'Slideshow',
  'Bayaran belum dapat disahkan. Jika anda sudah membayar, galeri akan aktif dalam beberapa minit; muat semula halaman ini nanti.':"We couldn't confirm the payment yet. If you have paid, the gallery switches on within a few minutes; reload this page later.",
  'Pembayaran tidak selesai. Tiada caj dibuat; anda boleh cuba semula.':"The payment didn't go through. You weren't charged; you can try again.",
  'Galeri boleh ditambah selepas kad aktif.':'The gallery can be added once the card is live.',
  'Galeri sudah ada untuk kad ini.':'This card already has the gallery.',
  'Tambahan':'Add-ons',
  '📷 Galeri gambar tetamu':'📷 Guest photo gallery',
  '📷 Galeri gambar tetamu (+RM10)':'📷 Guest photo gallery (+RM10)',
  '📷 Galeri gambar tetamu · RM10':'📷 Guest photo gallery · RM10',
  'Aktif':'Active',
  'Urus link galeri dan poster QR dalam tab ':'Manage the gallery link and QR poster in the ',
  'Tetamu berkongsi gambar majlis dalam satu galeri live.':'Guests share their photos from the wedding in one live gallery.',
  '. Bila ditanda, butang itu keluar dalam pratonton dan harga dikemas kini.':'. When ticked, the button appears in the preview and the price updates.',
  'Macam mana galeri berfungsi':'How the gallery works',
  '? Macam mana galeri berfungsi':'? How the gallery works',
  'Tetamu buka galeri':'Guests open the gallery',
  'Tekan butang ':'Tap the ',
  ' dalam kad jemputan, atau imbas poster QR yang anda letak di majlis.':' button in the invitation, or scan the QR poster at your event.',
  'Kongsi gambar':'Share photos',
  'Ambil gambar atau pilih dari galeri telefon. Tak perlu log masuk atau muat turun aplikasi.':"Take a photo or pick from the phone's gallery. No sign-in or app needed.",
  'Gambar terus keluar':'Photos appear right away',
  'Semua gambar muncul dalam galeri live. Pasang ':'Every photo shows up in the live gallery. Put the ',
  'tayangan slaid':'slideshow',
  ' di skrin besar semasa majlis.':' on a big screen during the event.',
  'Simpan kenangan':'Keep the memories',
  'Muat turun semua gambar sekali gus (ZIP). Anda juga boleh membuang gambar yang tidak sesuai.':'Download all photos at once (ZIP). You can also remove any that are not suitable.',
  'Tetamu boleh memuat naik gambar dari hari majlis hingga sehari selepasnya. Galeri boleh dilihat dan dimuat turun sehingga kad tamat (4 bulan selepas majlis). Poster QR boleh dicetak dalam saiz A4, A5 atau A6.':'Guests can upload from the wedding day until the day after. The gallery can be viewed and downloaded until the card expires (4 months after the wedding). The QR poster prints in A4, A5 or A6.',
  'Lihat contoh galeri ↗':'See a sample gallery ↗',
  'Lihat contoh poster ↗':'See a sample poster ↗',
  ' (design khas)':' (custom design)',
  ' + Galeri ':' + Gallery ',
  'Tempoh muat naik gambar untuk majlis ini sudah tamat, jadi galeri tidak boleh ditambah lagi.':'The photo upload period for this wedding has ended, so the gallery can no longer be added.',
  'Tempoh muat naik gambar untuk majlis ini sudah tamat.':'The photo upload period for this wedding has ended.',
  'Menyediakan kad anda…':'Setting up your card…','Link belum dipilih':'Link not chosen yet','Link dipilih semasa bayaran':'You choose the link when you pay',
  '. Isi butiran dan tekan ':'. Fill in the details and tap ','Simpan':'Save','. Bila siap, teruskan ke bayaran.':". When you're done, continue to payment.",
  'Seterusnya: Bayar →':'Next: Pay →','Bayar dan aktifkan':'Pay and activate','Kad anda':'Your card','← Kembali ke butiran kad':'← Back to card details','Ubah butiran':'Edit details',
  'Pilih link kad anda':'Choose your card link','Huruf kecil, nombor dan tanda sempang sahaja. Link ini dikongsi kepada tetamu dan tidak boleh ditukar selepas bayaran.':"Lowercase letters, numbers and hyphens only. You share this link with guests, and it can't be changed after payment.",
  'Link perlu 3–40 aksara: huruf kecil, nombor atau tanda sempang.':'The link needs 3–40 characters: lowercase letters, numbers or hyphens.','Menyemak…':'Checking…',
  'Link ini sudah digunakan. Cuba link lain.':'This link is taken. Try another one.','Link ini sudah digunakan. Sila pilih link lain.':'This link is taken. Please choose another one.',
  'Sila pilih link kad yang sah.':'Please choose a valid card link.','Menyimpan link…':'Saving the link…',
  'Aktifkan kad anda':'Activate your card','Kad ini masih ':'This card is still a ','draf':'draft',
  ', jadi hanya anda boleh melihatnya. Selepas bayaran disahkan, kad terus aktif supaya tetamu boleh membuka, RSVP dan menghantar ucapan sehingga 4 bulan selepas majlis.':', so only you can see it. Once payment is confirmed, it goes live right away so guests can open it, RSVP and send wishes until 4 months after the event.',
  'Saya setuju dengan ':'I agree to the ','Terma':'Terms',' dan ':' and ','Polisi refund':'Refund Policy',
  'Satu langkah lagi: bayar melalui WhatsApp':'One more step: pay on WhatsApp','Bayar melalui WhatsApp':'Pay on WhatsApp',
  'Kad anda sudah disimpan. Tekan butang di bawah dan hantar mesej yang sudah siap ditulis; kami akan balas dengan cara bayaran.':'Your card is saved. Tap the button below and send the message we wrote for you; we will reply with how to pay.',
  'Kad diaktifkan selepas bayaran disahkan, dalam masa 1 hari bekerja.':'Your card goes live once payment is confirmed, within 1 working day.',
  'Galeri dihidupkan selepas bayaran disahkan, dalam masa 1 hari bekerja.':'The gallery is switched on once payment is confirmed, within 1 working day.',
  'Bayar hanya mengikut butiran yang diberi oleh nombor rasmi kami, +60 11-6443 1810.':'Only pay to the details given by our official number, +60 11-6443 1810.',
  'Bayar & aktifkan':'Pay & activate','FPX, kad debit/kredit atau e-wallet melalui CHIP':'FPX, debit/credit card or e-wallet via CHIP','Harga pelancaran':'Launch price','Hashtag majlis':'Wedding hashtag','Dipaparkan bawah nama pengantin. Tetamu tekan untuk salin dan guna dalam posting mereka. Pilih cadangan atau taip sendiri.':"Shown under the couple's names. Guests tap to copy it for their posts. Pick a suggestion or type your own.",'Pratonton langsung':'Live preview','Sembunyi':'Hide','Tunjuk pratonton':'Show preview','Besarkan pratonton':'Enlarge preview','Tutup':'Close','Pratonton kad':'Card preview','Harga design khas':'Custom design price',
  'Sila isi ':'Please fill in the ','tarikh majlis':'event date',' dalam butiran kad dahulu.':' in the card details first.',
  'Sila tandakan persetujuan dengan Terma dan Polisi refund.':'Please tick to agree to the Terms and Refund Policy.','Membuka halaman bayaran…':'Opening the payment page…',
  'Pembayaran dibatalkan. Anda boleh cuba semula bila-bila masa.':'Payment cancelled. You can try again any time.',
  'Pembayaran tidak berjaya. Tiada caj dibuat; sila cuba semula.':'Payment failed. You were not charged; please try again.','Mengesahkan bayaran anda…':'Confirming your payment…',
  'Bayaran belum dapat disahkan. Jika anda sudah membayar, kad akan aktif secara automatik dalam beberapa minit; muat semula halaman ini nanti. Jika masih draf selepas 1 jam, sila ':"We couldn't confirm the payment yet. If you have paid, the card will activate on its own within a few minutes; reload this page later. If it is still a draft after 1 hour, please ",
  'hubungi kami':'contact us',
  'Kod promo (jika ada)':'Promo code (if you have one)','Guna kod':'Apply','Harga dengan kod promo':'Price with promo code','✓ Kod diterima. Harga sudah dikemas kini.':'✓ Code accepted. The price is updated.',
  'Kod ini tidak sah. Semak ejaan dan cuba lagi.':'This code is not valid. Check the spelling and try again.','Promo untuk kod ini sudah tamat.':'This promo has ended.','Kod ini sudah habis digunakan.':'This code has been fully used.','Kod tidak dapat disemak. Sila cuba lagi.':'The code could not be checked. Please try again.',
  'Tekan ':'Tap ',' dahulu, atau kosongkan ruang kod promo.':' first, or clear the promo code box.',
  'Sila log masuk semula.':'Please sign in again.','Kad tidak sah.':'Invalid card.','Pembayaran belum dibuka. Sila cuba sebentar lagi.':'Payments are not open yet. Please try again shortly.',
  'Kad tidak dijumpai.':'Card not found.','Kad ini sudah aktif.':'This card is already active.','Halaman pembayaran tidak dapat dibuka. Sila cuba lagi.':"The payment page couldn't be opened. Please try again.",
  // form sections
  'Pengantin':'Couple','Tuan rumah':'Hosts','Tarikh dan masa':'Date and time','Tempat':'Venue','Aturcara':'Programme','Kod pakaian':'Dress code','Gambar':'Photo',
  'Salam kaut':'Money gift','Senarai hadiah (Shopee)':'Gift list (Shopee)','Hubungi':'Contacts','Soalan lazim':'FAQ','Doa dan muzik':'Prayer and music',
  'Warna tema':'Theme colour','Bahasa kad':'Card language','Bahasa yang tetamu nampak dalam kad. Ayat yang anda tulis sendiri tidak berubah.':'The language your guests see on the card. Anything you wrote yourself stays as it is.','Warna dikunci selepas kad aktif.':'The colour is locked once the card is active.',
  'Pilih satu warna. Boleh ditukar selagi kad masih draf; selepas bayar dan aktif, warna tidak boleh ditukar.':"Pick one colour. You can change it while the card is a draft; after payment and activation it can't be changed.",
  'Link kad tidak berubah. Tekan Simpan, kemudian Pratonton untuk melihat.':"The card link stays the same. Tap Save, then Preview to see it.",
  'Majlis ini di pihak':'This reception is hosted by the','Pengantin perempuan ("puteri kami")':"Bride's family (\"our daughter\")",'Pengantin lelaki ("putera kami")':"Groom's family (\"our son\")",
  'Nama pengantin lelaki dalam kad':"Groom's name on the card",'Nama pengantin perempuan dalam kad':"Bride's name on the card",'Nama penuh pengantin lelaki (termasuk bin)':"Groom's full name (with bin, if any)",'Nama penuh pengantin perempuan (termasuk binti)':"Bride's full name (with binti, if any)",
  'Majlis':'Ceremony','Menentukan ucapan pembuka dan perkataan dalam kad.':'Sets the opening greeting and the wording on the card.','Bukan Muslim':'Non-Muslim',
  'Ucapan & harapan dan muzik':'Wishes and music','Ucapan & harapan untuk pengantin':'Wishes for the couple',
  'Ucapan pembuka: ':'Opening greeting: ',' · Tajuk: ':' · Title: ',' · Bahagian doa menjadi ':' · The prayer section becomes ',' · Tarikh Hijrah tidak dipaparkan':' · No Hijri date shown',' · Bahagian ':' · Section: ',
  'Nama bapa, dengan gelaran':"Father's name, with title",'Nama ibu, dengan gelaran':"Mother's name, with title",
  'Tarikh majlis':'Event date','Tarikh Hijrah (pilihan)':'Hijri date (optional)','Masa mula':'Start time','Masa tamat':'End time',
  'Nama tempat':'Venue name','Kawasan ringkas':'Area','Alamat penuh':'Full address','Pautan Google Maps (pilihan)':'Google Maps link (optional)',
  'Jika kosong, peta dicari menggunakan nama tempat dan alamat.':"If empty, the map is found from the venue name and address.",
  '+ Tambah acara':'+ Add item','Masa':'Time','Acara':'Item','Keterangan':'Description','Ikon':'Icon',
  'Tarikh akhir RSVP':'RSVP deadline','Bilangan maksimum orang bagi setiap RSVP':'Maximum people per RSVP',
  'Paparkan bahagian kod pakaian':'Show the dress code section','Tajuk':'Title','+ Tambah warna':'+ Add colour','Warna':'Colour','Nama warna':'Colour name',
  'Nama Jawi pengantin perempuan':"Bride's name in Jawi",'Nama Jawi pengantin lelaki':"Groom's name in Jawi",'Nama panggilan, ditulis besar dalam kad. Isi kedua-duanya; jika kosong, nama Rumi dipaparkan.':'The short name, written large on the card. Fill in both; if left empty, the names appear in Rumi.','Papan kekunci Jawi':'Jawi keyboard','Jarak':'Space',
  'Gambar group':'Group photo','Gambar anda berdua, atau kucing anda! Jika tiada, sepasang kucing pengantin dipaparkan.':'A photo of the two of you, or your cat! Without one, a pair of wedding cats is shown.','Geng dalam group':'Friends in the group','Kawan dan sepupu yang menyampuk dalam group. Tukar nama dan ayat ikut geng anda, atau buang yang tak perlu. Ayat keluar mengikut urutan.':'Friends and cousins who chip in during the chat. Change the names and lines to match your own people, or remove any you do not need. Lines appear in this order.','Apa dia cakap':'What they say',
  'Gambar wallpaper':'Wallpaper photo','Gambar anda berdua, menegak. Contohnya gambar tunang. Jika tiada, wallpaper tema yang anda pilih dipaparkan.':'A portrait photo of the two of you, for example from your engagement. Without one, the wallpaper of the theme you picked is shown.',
  'Gambar polaroid 1':'Polaroid photo 1','Gambar polaroid 2':'Polaroid photo 2','Gambar polaroid 3':'Polaroid photo 3','Jika tiada, huruf awal nama pengantin dipaparkan.':"If none, the couple's initials are shown.",
  'Gambar dalam bingkai oval':'Photo in the oval frame','Gambar pasangan atau pelamin, milik anda atau yang jurugambar benarkan. Jika tiada, gambar pelamin asal digunakan.':"A photo of the couple or the dais, your own or one your photographer allows. If none, the default dais photo is used.",
  'Tiada':'None','Buang gambar':'Remove photo',
  'Paparkan bahagian salam kaut':'Show the money gift section','No. akaun':'Account no.','Nama pemegang akaun':'Account holder name',
  'Kod QR (DuitNow atau bank)':'QR code (DuitNow or bank)','Muat naik tangkapan skrin kod QR. Ia dikecilkan secara automatik.':'Upload a screenshot of the QR code. It is resized automatically.',
  'Paparkan senarai hadiah':'Show the gift list','Nama penerima':"Recipient's name",'No. telefon penerima':"Recipient's phone no.",'Alamat penghantaran':'Delivery address',
  'Tetamu nampak alamat ini selepas menempah hadiah. Sesiapa yang ada link kad boleh mendapatkannya, jadi gunakan alamat yang anda selesa kongsi.':"Guests see this address after reserving a gift. Anyone with the card link can get it, so use an address you're comfortable sharing.",
  '+ Tambah hadiah':'+ Add gift','Nama barang':'Item name','Anggaran harga':'Approx. price','Link Shopee':'Shopee link',
  'Dapur':'Kitchen','Bilik tidur':'Bedroom','Pinggan mangkuk':'Tableware','Elektrik':'Electrical','Rumah':'Home',
  '+ Tambah orang':'+ Add person','Nama':'Name','Peranan':'Role','No. telefon (WhatsApp)':'Phone no. (WhatsApp)',
  '+ Tambah soalan':'+ Add question','Soalan':'Question','Jawapan':'Answer','Doa pengantin':'Prayer for the couple','Muzik latar':'Background music','Tiada muzik':'No music','Muzik game 8-bit (asal)':'8-bit game music (original)',
  'Tetamu':'Guests','Cincin':'Ring','Mahkota':'Crown','Kamera':'Camera','Hati':'Heart','Hidangan':'Meal','Doa':'Prayer','Muzik':'Music','Kereta':'Car',
  'Pratonton ↗':'Preview ↗','Simpan':'Save','Menyimpan…':'Saving…','Disimpan ✓':'Saved ✓','Ada perubahan belum disimpan':'You have unsaved changes',
  'Butiran kad telah disimpan. Tekan ':'Card details saved. Tap ','Pratonton':'Preview',' untuk melihat kad.':' to see the card.',
  'Gambar tidak dapat dibaca. Cuba fail lain (JPG atau PNG).':"The picture couldn't be read. Try another file (JPG or PNG).",
  // templates
  'Klasik':'Classic','Piring Hitam':'Vinyl',
  'Sampul berlilin dan kad berenda, gaya tradisional.':'Wax-sealed envelope and lace card, traditional style.',
  'Jemputan dalam bentuk piring hitam: setiap trek satu bahagian majlis.':'An invitation shaped like a vinyl record: each track is one part of the event.',
  'Tetamu bantu pengantin ketuk pintu, kemudian berjalan ke majlis. Ada senarai hadiah Shopee.':'Guests help the couple knock on the door, then walk to the event. Includes a Shopee gift list.',
  'Sampul pos di peti surat depan rumah, dibuka seperti surat yang sampai.':'A posted envelope in the letterbox, opened like a letter that just arrived.',
  'Gambar pengantin':'Photo of the couple','Terselit di sebelah kad tarikh. Jika tiada, corak bunga dipaparkan.':'Tucked beside the date card. Without one, the flower pattern is shown.',
  'Kereta pengantin lalu atas kad, reben mengikut skrol tetamu. Boleh letak gambar anda dalam polaroid.':'The wedding car drives over the card, and a ribbon follows your guests as they scroll. Your own photos can go in the polaroids.',
  'Bunga batik terbuka dari tengah, kemudian nama pengantin keluar perlahan dalam tulisan Jawi.':'Batik flowers part from the middle, then your names appear slowly in Jawi script.',
  'Tetamu tolong sarungkan cincin, kemudian jemputan terbuka dengan kelopak gugur. Untuk majlis pertunangan atau akad nikah.':'Guests slide the ring on, then the invitation opens in falling petals. For engagements or nikah ceremonies.',
  'Majlis Pertunangan':'Engagement Ceremony',
  'Tetamu tarik jumbai, kain songket terbuka, dan torak menenun nama pengantin dengan benang emas.':'Guests pull the tassel, the songket opens, and a shuttle weaves your names in gold thread.',
  'Tetamu masuk ke taman orkid dan melur. Bunga berkembang dan daun bergerak sepanjang kad dibaca.':'Guests step into a garden of orchids and jasmine. Flowers bloom and leaves sway as they read.',
  'Sampul berlapik bunga dengan cop lilin. Nama pengantin ditulis perlahan di depan mata tetamu.':'A flower-lined envelope with a wax seal. The couple\'s names are written slowly before your guests\' eyes.',
  'Skrin tetamu bertukar jadi telefon pengantin. Setiap app satu bahagian majlis.':"The guest's screen turns into the couple's phone. Every app is one part of the day.",
  'Tetamu ditambah ke dalam group chat keluarga. Tekan untuk tanya, pengantin balas dengan tarikh, peta dan kod pakaian.':'Guests are added to the family group chat. They tap to ask, and the couple reply with the date, the map and the dress code.',
  'Masukkan coin, bantu pengantin melompat sampai ke pelamin. Tetamu yang sudi hadir ikut berlari sekali.':'Insert a coin and help the couple jump all the way to the dais. Guests who say yes run along with them.',
  'Tetamu buka langsir dan lihat majlis anda disiapkan: pemain violin, meja panjang, sampai pelamin siap berbunga.':'Guests part the curtains and watch your day being prepared: a violinist, a long table, then the dais in full bloom.',
  'Tetamu buka langsir dan berjalan bawah bunga wisteria sampai ke taman air pancut.':'Guests part the curtains and walk under wisteria to a fountain garden.',
  'Tetamu buka pagar dan berjalan dalam taman mawar sampai ke pelamin. Setiap sentuhan menumbuhkan bunga.':'Guests open the gate and walk through a rose garden to the dais. Every touch grows a flower.',
  'Tetamu tolong pengantin taip surat jemputan. Peta, RSVP dan hadiah terus atas kertas.':'Guests help the couple type the invitation. Map, RSVP and gifts are right on the paper.',
  'Pengantin naik kapcai berhias; jalan bergerak mengikut tatal skrin.':'The couple ride a decorated kapcai; the road moves as you scroll.',
  // RSVP
  'Memuatkan RSVP…':'Loading RSVPs…','Jumlah orang hadir':'Total people attending','Respons hadir':'Attending responses','Tidak hadir':'Not attending',
  'Muat turun (Excel / CSV)':'Download (Excel / CSV)','Telefon':'Phone','Kehadiran':'Attendance','Orang':'People','Hadir':'Attending',
  'Belum ada RSVP. Kongsi link kad anda kepada tetamu.':'No RSVPs yet. Share your card link with your guests.',
  'Padam RSVP ini?':'Delete this RSVP?','Tidak dapat dipadam.':"Couldn't delete it.",'Padam':'Delete','Buang':'Remove',
  // wishes
  'Memuatkan ucapan…':'Loading wishes…','Belum ada ucapan.':'No wishes yet.','Buang ucapan ini?':'Remove this wish?','Tidak dapat dibuang.':"Couldn't remove it.",
  // gifts
  'Senarai hadiah belum diisi. Buka tab Butiran kad, bahagian Senarai hadiah.':'The gift list is empty. Open the Card details tab, Gift list section.',
  ' · belum ditempah':' · not reserved yet','Buka semula':'Reopen','Buka semula hadiah ini supaya tetamu lain boleh menempahnya?':'Reopen this gift so other guests can reserve it?',
  'Tidak dapat dibuka semula.':"Couldn't reopen it.",
  // share
  'Majlis gabung: nama bapa pihak pasangan':"Joint event: partner's father",'Majlis gabung: nama ibu pihak pasangan':"Joint event: partner's mother",'Isi hanya jika majlis ini gabungan dua keluarga. Nama mereka keluar dalam mesej jemputan WhatsApp sahaja. Jika tidak, biarkan kosong.':'Fill in only if both families are hosting together. Their names appear in the WhatsApp invitation message only. Otherwise, leave it blank.',
  'Jemput tetamu':'Invite your guests','Mesej jemputan sudah siap ditulis, lengkap dengan link kad. Pilih siapa yang anda mahu jemput dan tekan hantar.':'Your invitation message is ready, with the card link included. Choose who to invite and press send.','Hantar jemputan di WhatsApp':'Send invitation on WhatsApp','Lihat atau ubah mesej':'See or edit the message',
  'Link kad':'Card link','Salin':'Copy','Kongsi di WhatsApp':'Share on WhatsApp','Mesej jemputan':'Invitation message','Salin mesej':'Copy message',
  'Link dengan nama tetamu':'Link with a guest name','Nama tetamu akan tertera pada sampul: "Kepada Encik Ali".':'The guest\'s name appears on the envelope: "Kepada Encik Ali" (To Encik Ali).',
  'cth. Encik Ali sekeluarga':'e.g. Encik Ali sekeluarga','Salin link':'Copy link','Disalin ✓':'Copied ✓','Salin:':'Copy:',
  'Bapa pengantin':"Bride's father",'cth. Irfan':'e.g. Irfan','cth. Nadia':'e.g. Nadia','cth. Pastel Lembut':'e.g. Soft Pastels',
};
// theme names (BM → English) come from the theme list itself
Object.values(TEMA).forEach(l=>l.forEach(t=>{if(t.n&&t.e)D[t.n]=t.e}));

const HARI={Ahad:'Sunday',Isnin:'Monday',Selasa:'Tuesday',Rabu:'Wednesday',Khamis:'Thursday',Jumaat:'Friday',Sabtu:'Saturday'};
const BULAN={Januari:'January',Februari:'February',Mac:'March',April:'April',Mei:'May',Jun:'June',Julai:'July',Ogos:'August',September:'September',Oktober:'October',November:'November',Disember:'December'};
const BLN3={Jan:'Jan',Feb:'Feb',Mac:'Mar',Apr:'Apr',Mei:'May',Jun:'Jun',Jul:'Jul',Ogo:'Aug',Sep:'Sep',Okt:'Oct',Nov:'Nov',Dis:'Dec'};
const R=[
  [/^Langkah (\d) daripada 3$/,(m,a)=>`Step ${a} of 3`],
  [/^Sila isi: (.*)\.$/,(m,a)=>'Please fill in: '+a.split(', ').map(x=>tr(x)).join(', ')+'.'],
  [/^Ralat (\d+)$/,(m,a)=>'Error '+a],
  [/^Harga: $/,()=>'Price: '],
  [/^Lagu asal: (.*)$/,(m,a)=>'Original song: '+a],
  [/^Memuat naik… (\d+)%$/,(m,a)=>`Uploading… ${a}%`],
  [/^Muat naik gagal \((\d+)\)$/,(m,a)=>`Upload failed (${a})`],
  [/^✓ (.*) boleh digunakan$/,(m,a)=>`✓ ${a} is available`],
  [/^Link tidak dapat disimpan \((.*)\)\.$/,(m,a)=>`The link couldn't be saved (${a}).`],
  [/^Kad tidak dapat dibuat \((.*)\)\.$/,(m,a)=>`The card couldn't be created (${a}).`],
  [/^Senarai kad tidak dapat dimuatkan \((.*)\)\.$/,(m,a)=>`Your cards couldn't be loaded (${a}).`],
  [/^Tidak dapat disimpan \((.*)\)\. Jika gambar terlalu besar, cuba gambar yang lebih kecil\.$/,(m,a)=>`Couldn't save (${a}). If the picture is too big, try a smaller one.`],
  [/^RSVP tidak dapat dimuatkan \((.*)\)\.$/,(m,a)=>`RSVPs couldn't be loaded (${a}).`],
  [/^Ucapan tidak dapat dimuatkan \((.*)\)\.$/,(m,a)=>`Wishes couldn't be loaded (${a}).`],
  [/^Senarai tempahan tidak dapat dimuatkan \((.*)\)\. .*$/,(m,a)=>`Reservations couldn't be loaded (${a}).`],
  [/^(\d+) respons · dikemas kini secara langsung$/,(m,a)=>`${a} response${a==1?'':'s'} · updated live`],
  [/^(\d+) ucapan\. Anda boleh membuang ucapan yang tidak sesuai\.$/,(m,a)=>`${a} wish${a==1?'':'es'}. You can remove any that aren't suitable.`],
  [/^(\d+) daripada (\d+) hadiah sudah ditempah · dikemas kini secara langsung$/,(m,a,b)=>`${a} of ${b} gifts reserved · updated live`],
  [/^ · ditempah oleh $/,()=>' · reserved by '],
  [/^ pada (.*)$/,(m,a)=>' on '+a],
  [/^(.*) · (Klasik|Piring Hitam|Jalan|Surat|Bonceng) · (.*)$/,(m,a,b,c)=>`${tr(a)} · ${tr(b)} · ${c}`],
  [/^(Ahad|Isnin|Selasa|Rabu|Khamis|Jumaat|Sabtu), (\d+) (\S+) (\d{4})(.*)$/,(m,h,d,b,y,rest)=>`${HARI[h]}, ${d} ${BULAN[b]||b} ${y}${rest}`],
];
function tr(s){
  if(D[s]!=null)return D[s];
  const t=s.trim();if(!t)return s;
  const pre=s.slice(0,s.indexOf(t)),post=s.slice(s.indexOf(t)+t.length);
  if(D[t]!=null)return pre+D[t]+post;
  if(t.endsWith(' *')&&D[t.slice(0,-2)]!=null)return pre+D[t.slice(0,-2)]+' *'+post;
  for(const [re,f] of R){const m=s.match(re)||t.match(re);if(m)return (m.input===s?'':pre)+f(...m)+(m.input===s?'':post)}
  // short dates in lists and tables: "12 Dis, 3:15 PTG"
  if(/\b\d{1,2} (Jan|Feb|Mac|Apr|Mei|Jun|Jul|Ogo|Sep|Okt|Nov|Dis)\b/.test(s))return s.replace(/\b(\d{1,2}) (Jan|Feb|Mac|Apr|Mei|Jun|Jul|Ogo|Sep|Okt|Nov|Dis)\b/g,(m,d,b)=>`${d} ${BLN3[b]}`).replace(/\bPG\b/g,'AM').replace(/\bPTG\b/g,'PM');
  return s;
}
const ATTR=['placeholder','aria-label','title'];
const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA']);
function walk(root){
  if(root.nodeType===3){if(root.parentNode&&!SKIP.has(root.parentNode.nodeName)){const v=tr(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v}return}
  if(root.nodeType!==1||SKIP.has(root.nodeName))return;
  ATTR.forEach(a=>{const v=root.getAttribute(a);if(v){const n=tr(v);if(n!==v)root.setAttribute(a,n)}});
  root.childNodes.forEach(walk);
}
export function englishPage(){
  document.title='My Account · Titik Rintik Creation';
  const wrapF=f=>m=>f(typeof m==='string'?tr(m):m);
  window.alert=wrapF(window.alert.bind(window));window.confirm=wrapF(window.confirm.bind(window));
  const _p=window.prompt.bind(window);window.prompt=(m,d)=>_p(tr(m),d);
  walk(document.body);
  new MutationObserver(ms=>ms.forEach(m=>{
    if(m.type==='characterData')walk(m.target);
    else if(m.type==='attributes')walk(m.target);
    else m.addedNodes.forEach(walk);
  })).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR});
}
