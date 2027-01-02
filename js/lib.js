// Titik Rintik Creation: shared Firebase setup, formatting helpers and the sample card.
export const FB_CONFIG={
  apiKey:"AIzaSyAjiHHzXI5BTY3MN24XrWooU43hICDj2z4",
  // On our own domain, Google sign-in runs through titikrintik.com/__/auth (proxied to Firebase in vercel.json),
  // so the sign-in window shows titikrintik.com instead of the Firebase project address.
  authDomain:/(^|\.)titikrintik\.com$/.test(location.hostname)?"titikrintik.com":"e-invite-8a9b6.firebaseapp.com",
  projectId:"e-invite-8a9b6",
  storageBucket:"e-invite-8a9b6.firebasestorage.app",
  messagingSenderId:"784567745430",
  appId:"1:784567745430:web:0b01ea885b96817138fbb7"
};
const V='13.4.0',G=`https://www.gstatic.com/firebasejs/${V}/`;
let appP=null;
export const app=()=>appP||(appP=import(G+'firebase-app.js').then(m=>m.initializeApp(FB_CONFIG)));
// The sample card (/contoh and every design's demo) uses the root 'wishes' and 'rsvp' collections.
// Those stay inside the page: a visitor trying the demo sees sample wishes plus their own, and nothing is written.
const DEMO_COL=['wishes','rsvp'];
const SAMPLE_WISHES=[
  ['Kak Long & keluarga','Selamat pengantin baru {L} & {P}! Semoga berkekalan hingga ke Jannah dan dikurniakan zuriat yang soleh dan solehah.',2],
  ['Aiman, rakan sekerja','Tahniah bro! Jaga {P} baik-baik. Semoga rumah tangga sentiasa dalam rahmat-Nya.',5],
  ['Mak Ngah','Barakallahu lakuma wa baraka alaikuma wa jama\'a bainakuma fi khair. Tak sabar nak jumpa di majlis nanti.',27],
  ['Sarah & Hafiz','Congratulations to the both of you! Semoga bahagia dunia akhirat.',51],
  ['Geng sekolah lama','Akhirnya! Selamat pengantin baru, jumpa kat pelamin 💐',75]
];
const fakeTs=t=>({toMillis:()=>t,toDate:()=>new Date(t),seconds:Math.floor(t/1000),nanoseconds:0});
let demoW=null,demoL=[];
const demoWishes=()=>{if(!demoW){const now=Date.now();demoW=SAMPLE_WISHES.map(([name,msg,h])=>({name,msg:msg.replace(/\{L\}/g,DEMO_NAMA[0]).replace(/\{P\}/g,DEMO_NAMA[1]),at:fakeTs(now-h*3600e3)}))}return demoW};
// a design with its own sample wishes (an engagement is not a wedding)
export const ucapanContoh=(l,a,b)=>{const now=Date.now();demoW=l.map(([name,msg,h])=>({name,msg:msg.replace(/\{L\}/g,a).replace(/\{P\}/g,b),at:fakeTs(now-h*3600e3)}))};
const isDemoCol=c=>!!(c&&c.__demo);
export const firestore=async()=>{const [a,fs]=await Promise.all([app(),import(G+'firebase-firestore.js')]);
  return {db:fs.getFirestore(a),...fs,
    collection:(db,...p)=>p.length===1&&DEMO_COL.includes(p[0])?{__demo:p[0]}:fs.collection(db,...p),
    query:(c,...q)=>isDemoCol(c)?c:fs.query(c,...q),
    onSnapshot:(q,...r)=>{if(!isDemoCol(q))return fs.onSnapshot(q,...r);const cb=r.find(x=>typeof x==='function');
      const fire=()=>{const l=q.__demo==='wishes'?[...demoWishes()].sort((x,y)=>y.at.toMillis()-x.at.toMillis()):[];cb({docs:l.map((w,i)=>({id:'demo'+i,data:()=>w})),size:l.length,empty:!l.length})};
      demoL.push(fire);setTimeout(fire,0);return()=>{demoL=demoL.filter(f=>f!==fire)}},
    addDoc:async(c,v)=>{if(!isDemoCol(c))return fs.addDoc(c,v);if(c.__demo==='wishes'){demoWishes().push({...v,at:fakeTs(Date.now())});demoL.forEach(f=>f())}return {id:'demo'}}
  }};
export const authLib=async()=>{const [a,au]=await Promise.all([app(),import(G+'firebase-auth.js')]);return {auth:au.getAuth(a),...au}};

export const BRAND='Titik Rintik Creation';
// every visit to a demo starts fresh: forget any RSVP or gift a visitor made there before
{const seg=decodeURIComponent(location.pathname.split('/')[1]||'').replace(/\.html$/,'').toLowerCase();
 if(['','index','kad','contoh','garden','songket','piring','jalan','cincin','surat','tiket','bonceng','taip','taman','glasshouse','courtyard','melur','kereta','batik','telefon','group','arcade','jodoh','emboss'].includes(seg))
  try{['kr','kr:contoh','kh:contoh'].forEach(k=>localStorage.removeItem(k))}catch(e){}}
export const RESERVED=['akaun','game','admin','kad','contoh','index','api','assets','js','muzik','borang','daftar','login','garden','songket','piring','jalan','cincin','surat','tiket','bonceng','taip','taman','glasshouse','courtyard','melur','kereta','batik','telefon','group','arcade','jodoh','emboss','terma','soalan-lazim','hubungi','info','refund','privasi','galeri','g'];
// Background music offered in the form: key → [name, file]. Add a song only with a licence that covers this business and keep the proof.
//   wedding: "Wedding - Wedding Trailer Music" by HitsLab, Pixabay Content License, 23 Dec 2026
//            https://pixabay.com/music/wedding-wedding-wedding-trailer-music-269139/
//   crystal: "Fantasy Worlds - Crystal Caverns" by Vadim_Makes_Sound, Pixabay Content License, 23 Dec 2026
//            https://pixabay.com/music/fantasy-dreamy-childrens-fantasy-worlds-crystal-caverns-569995/
//   flute: "Flute Meadow Breeze Melody" by Alex Morgan, Pixabay Content License, 23 Dec 2026
//            https://pixabay.com/music/scotland-flute-meadow-breeze-melody-578506/
//   ukulele: "Ukulele Summer Music" by Tunetank, Pixabay Content License, 23 Dec 2026
//            https://pixabay.com/music/indie-pop-ukulele-summer-music-348484/
export const MUSIC={'wedding':['Wedding (HitsLab)','/muzik/wedding.mp3'],'crystal':['Crystal Caverns (Vadim)','/muzik/crystal.mp3'],'flute':['Meadow Breeze (Alex Morgan)','/muzik/flute.mp3'],'ukulele':['Ukulele Summer (Tunetank)','/muzik/ukulele.mp3'],'piano':['With You (Harumachi)','/muzik/with-you.mp3'],'tiada':['Tiada muzik','']};
// the song a design plays when the couple has not picked one; a design not listed here is silent
export const LAGU_TPL={cincin:'piano',klasik:'wedding',melur:'wedding',kereta:'wedding',taip:'wedding',group:'wedding',telefon:'wedding',taman:'crystal',glasshouse:'crystal',courtyard:'crystal',batik:'flute',songket:'flute',garden:'flute',jalan:'ukulele',bonceng:'ukulele'};
// a template's own song: the demo always plays it; a card keeps the song its owner chose, unless that is still the form's default
// A song the couple uploaded (Cloudinary only), as [name, url]; null when there is none
export const awanUrl=u=>/^https:\/\/res\.cloudinary\.com\//.test(String(u||''));
export const laguSendiri=(d,demo)=>!demo&&d&&d.laguSendiri&&awanUrl(d.laguSendiri.url)?[d.laguSendiri.nama||'',d.laguSendiri.url]:null;
// Piring's three records when the couple has not uploaded their own
// Songs under the Pixabay Content License (keep the proof). A record with no file turns with only the crackle of the needle.
//   I: "With You (Romantic Emotional Piano)" by HarumachiMusic, 23 Dec 2026
//      https://pixabay.com/music/modern-classical-with-you-romantic-emotional-piano-203994/
export const PIRING_DEF=[
 {t:'With You',te:'With You',s:{ms:'Piano',en:'Piano'},src:'/muzik/with-you.mp3'},
 {t:'Lagu Kedua',te:'Second Song',s:{ms:'Lagu kami',en:'Our song'},src:''},
 {t:'Lagu Ketiga',te:'Third Song',s:{ms:'Lagu kami',en:'Our song'},src:''}];
export const songFor=(lagu,tpl,demo)=>MUSIC[demo||!lagu||lagu==='its-you'?LAGU_TPL[tpl]:lagu]||MUSIC[LAGU_TPL[tpl]]||['',''];
// the designs a customer can choose; a card with no tpl is Klasik
// designs not offered to new customers for now; cards already made with them keep working
export const SOROK=['surat','group'];
import {jenisMajlis,majlisTpl,masaMajlis,aturMajlis,ATUR_BAHASA} from '/js/majlis.js';
export const TEMPLATES=[
  ['klasik','Klasik','Sampul berlilin dan kad berenda, gaya tradisional.'],
  ['piring','Piring Hitam','Jemputan dalam bentuk piring hitam: setiap trek satu bahagian majlis.'],
  ['jalan','Jalan','Tetamu bantu pengantin ketuk pintu, kemudian berjalan ke majlis. Ada senarai hadiah Shopee.'],
  ['surat','Surat','Sampul pos di peti surat depan rumah, dibuka seperti surat yang sampai.'],
  ['bonceng','Bonceng','Pengantin naik kapcai berhias; jalan bergerak mengikut tatal skrin.'],
  ['taip','Typewriter','Tetamu tolong pengantin taip surat jemputan. Peta, RSVP dan hadiah terus atas kertas.'],
  ['courtyard','Courtyard','Tetamu buka langsir dan lihat majlis anda disiapkan: pemain violin, meja panjang, sampai pelamin siap berbunga.'],
  ['glasshouse','Glasshouse','Tetamu buka langsir dan berjalan bawah bunga wisteria sampai ke taman air pancut.'],
  ['taman','Secret Garden','Tetamu buka pagar dan berjalan dalam taman mawar sampai ke pelamin. Setiap sentuhan menumbuhkan bunga.'],
  ['telefon','Telefon Pengantin','Skrin tetamu bertukar jadi telefon pengantin. Setiap app satu bahagian majlis.'],
  ['group','Group Chat','Tetamu ditambah ke dalam group chat keluarga. Tekan untuk tanya, pengantin balas dengan tarikh, peta dan kod pakaian.'],
  ['arcade','Arcade Love Game','Masukkan coin, bantu pengantin melompat sampai ke pelamin. Tetamu yang sudi hadir ikut berlari sekali.'],
  ['melur','Melur','Sampul berlapik bunga dengan cop lilin. Nama pengantin ditulis perlahan di depan mata tetamu.'],
  ['cincin','Sarung Cincin','Tetamu tolong sarungkan cincin, kemudian jemputan terbuka dengan kelopak gugur. Untuk majlis pertunangan atau akad nikah.'],
  ['kereta','Kereta Pengantin','Kereta pengantin lalu atas kad, reben mengikut skrol tetamu. Boleh letak gambar anda dalam polaroid.'],
  ['batik','Batik','Bunga batik terbuka dari tengah, kemudian nama pengantin keluar perlahan dalam tulisan Jawi.'],
  ['songket','Songket','Tetamu tarik jumbai, kain songket terbuka, dan torak menenun nama pengantin dengan benang emas.'],
  ['garden','Klasik Garden','Tetamu masuk ke taman orkid dan melur. Bunga berkembang dan daun bergerak sepanjang kad dibaca.']
];
// designs sold at the Classic price
export const jenisTpl=k=>!k||k==='klasik'||k==='melur'||k==='kereta'||k==='batik'||k==='songket'||k==='garden'||k==='cincin'||k==='glasshouse'||k==='courtyard'?'klasik':'interaktif';
export const tplName=k=>(TEMPLATES.find(t=>t[0]===k)||TEMPLATES[0])[1];
export const ICONS={people:'Tetamu',ring:'Cincin',crown:'Mahkota',cam:'Kamera',heart:'Hati',food:'Hidangan',pray:'Doa',music:'Muzik',gift:'Hadiah',car:'Kereta'};

// pictures come from the database as text: keep only real picture data, so nothing else can reach the page
export const tapisMedia=m=>{const o={};for(const[k,v]of Object.entries(m||{}))if(typeof v==='string'&&/^data:(image\/(jpeg|png|webp|gif)|audio\/[a-z0-9.+-]+);base64,[A-Za-z0-9+/=]+$/.test(v))o[k]=v;return o};
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const slugify=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/&/g,'-').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40);
export const validSlug=s=>/^[a-z0-9][a-z0-9-]{2,39}$/.test(s)&&!RESERVED.includes(s);

const HARI=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'];
const BULAN=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'];
export const toDate=(ymd,hm='00:00')=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(String(ymd||'')))return null;const [y,m,d]=String(ymd||'').split('-').map(Number),[H,M]=String(hm||'0:0').split(':').map(Number);const t=new Date(y,(m||1)-1,d||1,H||0,M||0);return isNaN(t)?null:t};
export const tarikhPanjang=ymd=>{const t=toDate(ymd);return t?`${HARI[t.getDay()]}, ${t.getDate()} ${BULAN[t.getMonth()]} ${t.getFullYear()}`:''};
export const tarikhRingkas=ymd=>{const t=toDate(ymd);return t?`${t.getDate()} ${BULAN[t.getMonth()]} ${t.getFullYear()}`:''};
export const tarikhCaps=ymd=>{const t=toDate(ymd);return t?`${HARI[t.getDay()]} · ${t.getDate()} ${BULAN[t.getMonth()].slice(0,3)} ${t.getFullYear()}`.toUpperCase():''};
export const masa=hm=>{const [H,M]=String(hm||'').split(':').map(Number);if(isNaN(H))return'';const h=H%12||12,w=H<12?'pagi':H<14?'tengah hari':H<19?'petang':'malam';return `${h}:${String(M||0).padStart(2,'0')} ${w}`};
export const masaPendek=hm=>{const [H,M]=String(hm||'').split(':').map(Number);if(isNaN(H))return'';const h=H%12||12,w=H<12?'PAGI':H<14?'TGH':H<19?'PTG':'MLM';return `${h}:${String(M||0).padStart(2,'0')} ${w}`};
export const waNum=t=>{let d=String(t||'').replace(/\D/g,'');if(d.startsWith('0'))d='6'+d;return d};

// The sample card (also the starting point for a new card in the form)
export const DEMO={
  pihak:'perempuan',
  lelaki:{panggilan:'Irfan',penuh:'Irfan Zulkifli',bin:'bin Zulkifli'},
  perempuan:{panggilan:'Nadia',penuh:'Nadia Hakim',bin:'binti Hakim'},
  bapa:'Encik Hakim bin Rahman',ibu:'Puan Salmah binti Yusof',
  tarikh:'2027-03-20',mula:'11:00',tamat:'16:00',hijrah:'11 Syawal 1448H',
  tempat:{nama:'Dewan Taman Rimba',kawasan:'Hulu Langat',alamat:'Lot 12, Jalan Hutan Lipur,\n43100 Hulu Langat, Selangor',peta:''},
  aturcara:[{masa:'11:00',acara:'Ketibaan Tetamu',ikon:'people'},{masa:'12:30',acara:'Ketibaan Pengantin',ikon:'ring'},{masa:'13:00',acara:'Majlis Bersanding',ikon:'crown'},{masa:'14:00',acara:'Sesi Bergambar',ikon:'cam'},{masa:'16:00',acara:'Majlis Bersurai',ikon:'heart'}],
  rsvp:{akhir:'2027-03-01',maks:5},
  pakaian:{on:true,tajuk:'',ket:'Kami amat menghargai jika tetamu dapat memadankan busana dengan palet lembut ini.',warna:[{hex:'#56622c',nama:'Zaitun'},{hex:'#a4505f',nama:'Mawar'},{hex:'#ece0c8',nama:'Krim'}]},
  hubungi:[{nama:'Encik Hakim',peranan:'Bapa pengantin perempuan',tel:'012-345 6789'},{nama:'Puan Salmah',peranan:'Ibu pengantin perempuan',tel:'013-987 6543'},{nama:'Aiman',peranan:'Abang pengantin',tel:'017-123 4567'}],
  salam:{on:true,bank:'Maybank',akaun:'1234 5678 9012',nama:'Nadia binti Hakim'},
  hadiah:{on:true,penerima:'Nadia Hakim',tel:'012-345 6789',alamat:'No. 8, Jalan Melur 3,\nTaman Seri Melur,\n43000 Kajang, Selangor',item:[{id:'h1',nama:'Periuk nasi 1.8L',harga:'± RM 229',ikon:'dapur',link:'https://shopee.com.my/search?keyword=periuk%20nasi%201.8L',gambar:''},{id:'h2',nama:'Set cadar king',harga:'± RM 159',ikon:'tidur',link:'https://shopee.com.my/search?keyword=set%20cadar%20king',gambar:''},{id:'h3',nama:'Set pinggan mangkuk 24 keping',harga:'± RM 189',ikon:'pinggan',link:'https://shopee.com.my/search?keyword=set%20pinggan%20mangkuk',gambar:''},{id:'h4',nama:'Air fryer 5L',harga:'± RM 259',ikon:'elektrik',link:'https://shopee.com.my/search?keyword=air%20fryer%205L',gambar:''},{id:'h5',nama:'Vakum tanpa wayar',harga:'± RM 299',ikon:'rumah',link:'https://shopee.com.my/search?keyword=vacuum%20cordless',gambar:''}]},
  faq:[{s:'Pukul berapa sebaiknya saya tiba?',j:'Jamuan bermula jam 11:00 pagi. Pengantin dijangka tiba sekitar 12:30 tengah hari.'},{s:'Adakah tempat letak kereta disediakan?',j:'Ya, di dalam kawasan dewan. Tempat agak terhad, jadi digalakkan berkongsi kenderaan.'},{s:'Bolehkah saya membawa anak-anak?',j:'Boleh, anak-anak dialu-alukan. Sila masukkan mereka dalam bilangan orang semasa RSVP.'},{s:'Bila tarikh akhir RSVP?',j:'Mohon maklumkan kehadiran sebelum tarikh akhir supaya kami dapat membuat persiapan.'}],
  doa:"Ya Allah, berkatilah majlis ini. Kurniakanlah kepada kedua mempelai ini kebahagiaan, ketenangan dan kasih sayang yang berpanjangan. Jadikanlah mereka pasangan yang saling melengkapi di dunia dan di akhirat. Amin ya Rabbal 'Alamin.",
  lagu:'its-you'
};
// Each design's demo has its own couple: [groom, bride, bride's father, bride's mother]
const PASANGAN=[
  [{panggilan:'Adam',jawi:'ادم',penuh:'Adam Idris',bin:'bin Abdul Ghani'},{panggilan:'Sofea',jawi:'صوفيا',penuh:'Sofea Aisha',bin:'binti Muhammad Saifuddin'},['Muhammad Saifuddin','bin Ahmad'],['Rohani','binti Hassan']],
  [{panggilan:'Mateen',penuh:'Muhammad Mateen Haq',bin:'bin Muhamad Saiful'},{panggilan:'Shasha',penuh:'Nur Aulia Alisha',bin:'binti Mohd Yusoff'},['Mohd Yusoff','bin Ismail'],['Zaleha','binti Osman']],
  [{panggilan:'Irfan',penuh:'Ammar Irfan',bin:'bin Izuddin'},{panggilan:'Ayra',penuh:'Ayra Delisha',bin:'binti Mohd Noor'},['Mohd Noor','bin Hashim'],['Norlia','binti Ahmad']],
  [{panggilan:'Rasyad',penuh:'Amrun Rasyad',bin:'bin Abdullah'},{panggilan:'Anggun',penuh:'Anggun Ariana',bin:'binti Saiful Nizam'},['Saiful Nizam','bin Kamarudin'],['Haslinda','binti Yaakob']],
  [{panggilan:'Irfan',penuh:'Irfan Hakimi',bin:'bin Zulkifli'},{panggilan:'Nadia',penuh:'Nadia Safiya',bin:'binti Hakim'},['Hakim','bin Rahman'],['Salmah','binti Yusof']]
];
const PASANGAN_TPL={klasik:0,kad:0,jalan:2,piring:1,surat:3,bonceng:0,taip:4,taman:4,glasshouse:4,courtyard:4,melur:4,kereta:0,batik:0,songket:0,garden:0,telefon:0,group:0,arcade:0};
let DEMO_NAMA=['Irfan','Nadia'];
// The names part of a design's demo, laid over the demo data `base` (Malay, or English with en)
export const demoNama=(tpl,base,en)=>{
  const [l,p,[b1,b2],[i1,i2]]=PASANGAN[PASANGAN_TPL[tpl]??0];DEMO_NAMA=[l.panggilan,p.panggilan];
  const hub=(base.hubungi||[]).map((c,k)=>k===0?{...c,nama:(en?'Mr ':'Encik ')+b1}:k===1?{...c,nama:(en?'Mrs ':'Puan ')+i1}:c);
  return {lelaki:{...l},perempuan:{...p},
    bapa:en?`Mr ${b1}`:`Encik ${b1} ${b2}`,ibu:en?`Mrs ${i1}`:`Puan ${i1} ${i2}`,hubungi:hub,
    salam:{...base.salam,nama:`${p.penuh} ${p.bin}`},hadiah:{...base.hadiah,penerima:p.penuh},hashtag:`#${l.panggilan}${p.panggilan}Selamanya`}};
// A blank card for a new customer: structure of DEMO, wording kept, personal details cleared
export const BLANK=()=>{const d=JSON.parse(JSON.stringify(DEMO));
  d.lelaki={panggilan:'',penuh:'',bin:''};d.perempuan={panggilan:'',penuh:'',bin:''};d.bapa='';d.ibu='';d.tarikh='';d.hijrah='';
  d.tempat={nama:'',kawasan:'',alamat:'',peta:''};d.hubungi=[{nama:'',peranan:'',tel:''}];d.salam={on:false,bank:'',akaun:'',nama:''};d.hadiah={on:false,penerima:'',tel:'',alamat:'',item:[]};d.rsvp={akhir:'',maks:5};
  d.faq=d.faq.slice(1,3);return d};

// The sample wording in both languages. Switching the card's language swaps only the lines the couple has not changed.
export const DOA_UMUM_EN='May this union be filled with love, patience and happiness, and may the couple always complete each other, all their lives.';
// An engagement card (cincin) starts with its own programme and prayer. Only sample wording the couple has not changed is swapped.
const DOA_TUNANG='Ya Allah, berkatilah pertunangan ini. Permudahkanlah setiap urusan mereka, peliharalah hati mereka, dan satukanlah mereka dalam ikatan pernikahan pada waktu yang terbaik. Amin.',
 DOA_TUNANG_UMUM='Semoga setiap langkah pertunangan ini dipermudahkan, dan membawa mereka ke hari bahagia dengan penuh kasih sayang.';
const kunciAtur=l=>JSON.stringify((l||[]).map(a=>[a.masa,a.acara]));
// Lay the sample programme and prayer of the card's occasion over the card. d.aturAsal remembers the sample last put in,
// so a programme the couple has edited is never touched.
export const tukarMajlis=d=>{const en=d.bahasa==='en',b=d.agama==='bukan',j=jenisMajlis(d),t=j==='tunang';if(en)tukarBahasa(d,false);
  const ada=kunciAtur(d.aturcara);
  if([d.aturAsal,kunciAtur(aturMajlis('kahwin')),kunciAtur(aturMajlis('tunang'))].includes(ada)){d.aturcara=aturMajlis(j,d.mula,d.tamat,!b&&d.nikahSama);d.aturAsal=kunciAtur(d.aturcara)}
  if([DEMO.doa,DOA_UMUM,DOA_TUNANG,DOA_TUNANG_UMUM].includes(d.doa))d.doa=t?(b?DOA_TUNANG_UMUM:DOA_TUNANG):b?DOA_UMUM:DEMO.doa;
  if(en)tukarBahasa(d,true);return d};
// A design's demo shown for another occasion (/contoh?tpl=garden&majlis=tunang): laid over the demo data B
const UCAPAN_TUNANG={ms:[['Kak Long sekeluarga','Tahniah {L} & {P}! Semoga dipermudahkan segala urusan sampai hari bahagia.',2],['Aiman','Tahniah bro! Selangkah lagi. Jaga {P} elok-elok.',5],['Mak Ngah','Alhamdulillah, tumpang gembira untuk kamu berdua.',27],['Sarah & Hafiz','Selamat bertunang!',51]],
 en:[['Kak Long & family','Congratulations {L} & {P}! May everything go smoothly until the big day.',2],['Aiman','Congrats bro! One step closer. Take good care of {P}.',5],['Mak Ngah','Alhamdulillah, so happy for you both.',27],['Sarah & Hafiz','Happy engagement to the both of you!',51]]};
export const contohMajlis=(d,m,L)=>{if(!m||!majlisTpl(d.tpl).includes(m)||m===jenisMajlis(d))return d;
  const w=masaMajlis(m),o={...d,majlis:m,...w,aturcara:aturMajlis(m,w.mula,w.tamat,false,L),faq:d.faq.slice(1)};
  if(m==='tunang'){o.doa=CONTOH().find(x=>x[0]===DOA_TUNANG)[L==='en'?1:0];o.hashtag=`#${d.lelaki.panggilan}${d.perempuan.panggilan}Bertunang`;ucapanContoh(UCAPAN_TUNANG[L],d.lelaki.panggilan,d.perempuan.panggilan)}
  else if(d.tpl==='cincin'){o.doa=CONTOH().find(x=>x[0]===DEMO.doa)[L==='en'?1:0];o.hashtag=`#${d.perempuan.panggilan}${d.lelaki.panggilan}Selamanya`;ucapanContoh(SAMPLE_WISHES,d.lelaki.panggilan,d.perempuan.panggilan)}
  if(m==='tandang'){const n=(d.lelaki.bin||'').replace(/^bin /,'');o.pihak='lelaki';o.bapa=L==='en'?`Mr ${n}`:`Encik ${n}`;o.ibu=L==='en'?'Mrs Aminah':'Puan Aminah binti Salleh';
    o.hubungi=[{nama:o.bapa,peranan:L==='en'?"Groom's father":'Bapa pengantin lelaki',tel:'012-345 6789'},{nama:o.ibu,peranan:L==='en'?"Groom's mother":'Ibu pengantin lelaki',tel:'013-987 6543'}]}
  return o};
const CONTOH=()=>[
 ...ATUR_BAHASA,
 [DOA_TUNANG,'May Allah bless this engagement, ease every step of the way, and bring them together in marriage at the best of times. Ameen.'],[DOA_TUNANG_UMUM,'May every step of this engagement be an easy one, and may it lead them to their wedding day with love.'],
 [DEMO.pakaian.ket,'We would love our guests to dress in this soft palette.'],['Zaitun','Olive'],['Anggur','Wine'],['Mawar','Rose'],['Krim','Cream'],
 ['Pukul berapa sebaiknya saya tiba?','What time should I arrive?'],[DEMO.faq[0].j,'Lunch starts at 11:00 AM. The couple will arrive at about 12:30 PM.'],
 [DEMO.faq[1].s,'Is parking available?'],[DEMO.faq[1].j,'Yes, inside the hall grounds. Space is limited, so please share rides if you can.'],
 [DEMO.faq[2].s,'Can I bring my children?'],[DEMO.faq[2].j,'Of course. Please include them in your number of guests when you reply.'],
 [DEMO.doa,'May this union be blessed with love, patience and joy, and may the couple grow together in faith and kindness for all their days.'],[DOA_UMUM,DOA_UMUM_EN]];
export const tukarBahasa=(d,en)=>{const m=new Map(CONTOH().map(([a,b])=>en?[a,b]:[b,a]));const g=(o,k)=>{if(o&&m.has(o[k]))o[k]=m.get(o[k])};
  (d.aturcara||[]).forEach(a=>{g(a,'acara')});g(d.pakaian,'ket');((d.pakaian||{}).warna||[]).forEach(w=>g(w,'nama'));(d.faq||[]).forEach(q=>{g(q,'s');g(q,'j')});g(d,'doa');
  if(Array.isArray(d.geng))[false,true].forEach(b=>{if(JSON.stringify(d.geng)===JSON.stringify(gengAsal(!en,b)))d.geng=gengAsal(en,b)});
  d.bahasa=en?'en':'ms';return d};

// One full-name field ("Irfan bin Zulkifli"). Designs that print a small "BIN …" line split it here.
// Old cards that saved the bin part separately are left as they are.
const BIN_RE=/\s+((?:bin|binti|bte|bt\.?|b\.|a\/l|a\/p|s\/o|d\/o)\s+.+)$/i;
export const pecahNama=p=>{p=p||{};if(p.bin)return p;const m=BIN_RE.exec(String(p.penuh||'').trim());
  return m?{...p,penuh:String(p.penuh).trim().slice(0,m.index),bin:m[1]}:p};
// Muslim (default) or non-Muslim wedding: changes the greeting and the religious wording in every design
export const bukanMuslim=d=>!!d&&d.agama==='bukan';
export const DOA_UMUM='Semoga ikatan ini dipenuhi kasih sayang, kesabaran dan kebahagiaan, dan semoga kedua mempelai sentiasa saling melengkapi sepanjang hayat.';
export const UMUM_T={
  ms:{kick:'Majlis Perkahwinan',salam1:'Salam sejahtera…',salam3:'Salam sejahtera!',jawab:'Selamat datang!',bantuS:'Sentuh pintu tiga kali untuk mengetuk',
    doa:'Ucapan & Harapan',penutup:'Kehadiran dan restu anda amat kami hargai.',bism:'Salam sejahtera',jemputanW:'Jemputan Majlis Perkahwinan',
    cDoa:'Atas restu dan kasih yang mengiringi kami',okNo:n=>`${n}, terima kasih kerana memaklumkan. Restu anda amat dihargai.`},
  en:{salam1:'Hello…',salam3:'Hello there!',jawab:'Welcome!',bantuS:'Tap the door three times to knock',
    doa:'Our Wishes',penutup:'Your presence and good wishes mean the world to us.',bism:'',
    cDoa:'For the love and good wishes that carry us',okNo:n=>`${n}, thank you for letting us know. Your good wishes mean a lot.`}};

// Group Chat: the friends and cousins who chip in. The couple can rename them or change what they say;
// lines left as they came follow the card's language and wedding type.
const GENG={ms:[['Amir (sepupu)','Pukul berapa nak makan? Aku datang nak rasa nasik minyak korang je 😂'],['Kak Ngah','Aku datang awal, nak tolong rasa lauk 😌'],['Wan (kawan sekolah)','Waze kata 45 minit je. Mak aku suruh bertolak lepas Subuh 😭'],['Maya','OK. Jangan tukar-tukar tau, aku dah beli baju ni 💅'],['Makcik Ros','Alhamdulillah, tak sabar nak jumpa semua 🤗']],
 en:[['Amir (cousin)','What time do we eat? I am only here for the nasi minyak 😂'],['Kak Ngah','I will come early to help taste the food 😌'],['Wan (school friend)','Waze says 45 minutes. My mum wants to leave at dawn 😭'],['Maya','OK. Do not change it, I have already bought my outfit 💅'],['Makcik Ros','Alhamdulillah, I cannot wait to see everyone 🤗']],
 msU:[['Kelvin (sepupu)','Pukul berapa nak makan? Aku datang sebab nak makan je ni 😂'],['Sarah','Aku datang awal, nak tolong rasa lauk 😌'],['Daniel (kawan sekolah)','Waze kata 45 minit je. Mak aku suruh bertolak pukul 6 pagi 😭'],['Maya','OK. Jangan tukar-tukar tau, aku dah beli baju ni 💅'],['Auntie Linda','Tak sabar nak jumpa semua 🤗']],
 enU:[['Kelvin (cousin)','What time do we eat? I am only here for the food 😂'],['Sarah','I will come early to help taste the food 😌'],['Daniel (school friend)','Waze says 45 minutes. My mum wants to leave at dawn 😭'],['Maya','OK. Do not change it, I have already bought my outfit 💅'],['Auntie Linda','I cannot wait to see everyone 🤗']]};
export const gengAsal=(en,umum)=>GENG[(en?'en':'ms')+(umum?'U':'')].map(([nama,ayat])=>({nama,ayat}));
export const gengKad=(D,en,umum)=>{const mau=GENG[(en?'en':'ms')+(umum?'U':'')];if(!Array.isArray(D.geng))return gengAsal(en,umum);
  const tukar=(v,j)=>{for(const s of Object.values(GENG)){const i=s.findIndex(r=>r[j]===v);if(i>=0)return mau[i][j]}return v};
  return D.geng.filter(x=>x&&String(x.ayat||'').trim()).slice(0,8).map(x=>({nama:tukar(String(x.nama||'').trim(),0),ayat:tukar(String(x.ayat).trim(),1)}))};
