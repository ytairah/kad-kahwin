// The occasion a Classic card is for: tunang, nikah, kahwin (default) or tandang.
// It sets the heading, the invitation line, the sample programme and the prayer. Lines the couple wrote themselves stay.
const SEMUA=['tunang','nikah','kahwin','tandang'];
// which occasions suit each design; a design not listed here (the interactive ones) is a wedding card
const IKUT_TPL={klasik:SEMUA,melur:SEMUA,batik:SEMUA,songket:SEMUA,garden:SEMUA,glasshouse:SEMUA,courtyard:SEMUA,kereta:['nikah','kahwin','tandang'],cincin:['tunang','nikah']};
export const majlisTpl=(tpl,umum)=>(IKUT_TPL[tpl||'klasik']||['kahwin']).filter(m=>!umum||m==='tunang'||m==='kahwin');
export const jenisMajlis=d=>{const l=majlisTpl(d&&d.tpl,d&&d.agama==='bukan'),m=d&&d.majlis;return l.includes(m)?m:l.includes('kahwin')?'kahwin':'tunang'};
export const MAJLIS_N={tunang:'Pertunangan',nikah:'Pernikahan',kahwin:'Perkahwinan',tandang:'Bertandang'};

const ajak=x=>p=>`Dengan penuh kesyukuran, kami menjemput Dato' | Datin | Tuan | Puan | Encik | Cik seisi keluarga ke ${x} ${p==='lelaki'?'putera':'puteri'} kami`;
const ask=x=>p=>`together with their families, request the honour of your presence at ${x} of their ${p==='lelaki'?'son':'daughter'}`;
const KELUARGA='Tempahan hanya boleh dibatalkan dalam masa 15 minit. Selepas itu, hubungi keluarga kami.';
// m, e: the occasion in a sentence ("anda dijemput ke …", "we invite you to …")
export const MAJLIS_T={
  tunang:{ms:{kick:'Majlis Pertunangan',m:'majlis pertunangan',inv:ajak('majlis pertunangan'),hdNota:KELUARGA},en:{kick:'The Engagement of',m:'the engagement',inv:ask('the engagement')}},
  nikah:{ms:{kick:'Majlis Akad Nikah',m:'majlis akad nikah',inv:ajak('majlis akad nikah')},en:{kick:'The Nikah of',m:'the nikah',inv:ask('the nikah')}},
  kahwin:{ms:{m:'majlis perkahwinan'},en:{m:'the wedding'}},
  tandang:{ms:{kick:'Majlis Bertandang',m:'majlis bertandang sempena perkahwinan',inv:ajak('majlis bertandang sempena perkahwinan')},en:{kick:'The Wedding Reception of',m:'the wedding reception',inv:ask('a reception to celebrate the wedding')}}
};
// a card's own words T (one language) with this occasion's words laid over them
export const kataMajlis=(T,d,L)=>{const j=jenisMajlis(d);
  if(j==='kahwin'||(d.tpl==='cincin'&&j==='tunang'))return T;
  const {m,...k}=MAJLIS_T[j][L],o={...T,...k};
  if(j==='tunang'&&T.tarikh==='Hari bahagia')o.tarikh='Tarikh majlis';
  if(T.ajak){o.ajak=L==='en'?`You are invited to\nour ${m.replace('the ','')}`:`Anda dijemput ke\n${m} kami`;if(L==='ms')o.dengan='dengan pasangannya'}
  return o};

// The sample programmes, [time, Malay, English, icon]. A shorter event draws the times closer; the farewell stays at the end time.
const ATUR={
  tunang:{dari:'11:00',hingga:'14:00',l:[['11:00','Ketibaan tetamu','Guests arrive','people'],['11:30','Ketibaan rombongan lelaki',"The groom-to-be's family arrives",'people'],['12:00','Adat menyarung cincin','The ring ceremony','ring'],['12:20','Bacaan doa','Prayers','pray'],['12:30','Jamuan makan','Lunch','food']]},
  nikah:{dari:'09:30',hingga:'12:30',l:[['09:30','Ketibaan tetamu','Guests arrive','people'],['10:00','Majlis akad nikah','The nikah ceremony','ring'],['10:30','Bacaan doa','Prayers','pray'],['10:45','Sesi bergambar','Photo session','cam'],['11:00','Jamuan makan','Lunch','food']]},
  kahwin:{dari:'11:00',hingga:'16:00',l:[['11:00','Ketibaan Tetamu','Guests Arrive','people'],['12:30','Ketibaan Pengantin','Arrival of the Couple','ring'],['13:00','Majlis Bersanding','Bersanding Ceremony','crown'],['14:00','Sesi Bergambar','Photo Session','cam'],['16:00','Majlis Bersurai','Farewell','heart']]},
  tandang:{dari:'11:00',hingga:'16:00',l:[['11:00','Ketibaan Tetamu','Guests Arrive','people'],['11:30','Jamuan Makan','Lunch Is Served','food'],['12:30','Ketibaan Pengantin','Arrival of the Couple','ring'],['13:30','Sesi Bergambar','Photo Session','cam'],['16:00','Majlis Bersurai','Farewell','heart']]}
};
const NIKAH=['Majlis Akad Nikah','Nikah Ceremony'];
const minit=t=>{const m=/^(\d{1,2}):(\d{2})/.exec(t||'');return m?+m[1]*60+ +m[2]:null};
const jam=n=>{n=Math.max(0,Math.min(1439,n));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')};
export const masaMajlis=j=>({mula:ATUR[j].dari,tamat:ATUR[j].hingga});
// sama: the nikah is on the same day, before the reception
export const aturMajlis=(j,mula,tamat,sama,L='ms')=>{const A=ATUR[j],a=minit(A.dari),asal=minit(A.hingga)-a,m=minit(mula)??a,t=minit(tamat),k=t>m?Math.min(1,(t-m)/asal):1;
  const l=A.l.map(([w,ms,en,ikon])=>{const d=(minit(w)-a)*k;return {masa:w===A.hingga&&t>m?jam(t):jam(m+(k===1?d:Math.round(d/5)*5)),acara:L==='en'?en:ms,ikon}});
  return sama&&j==='kahwin'?[{masa:jam(m-90),acara:NIKAH[L==='en'?1:0],ikon:'ring'},...l]:l};
// every sample line in both languages
export const ATUR_BAHASA=[NIKAH,...Object.values(ATUR).flatMap(x=>x.l.map(r=>[r[1],r[2]]))];
