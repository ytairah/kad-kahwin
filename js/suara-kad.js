// Voice wishes inside a card: a record button under the wishes form, and the voices the couple chose to show.
// A new voice is private to the couple until they switch it on in their account.
import {rakam,boleh,main,berhenti,sedia,masa,KELOPAK} from '/js/suara.js';
import {BENTUK,lukis,gerak,maju,alas,bersih,GAYA} from '/js/suara-bentuk.js';
import {firestore,esc,jenisTpl} from '/js/lib.js';
import {muzik} from '/js/hashtag.js';
const MIC='<svg class="mc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="8.5" y="2.500" width="7" height="12" rx="3.500"/><path d="M5 11.500a7 7 0 0 0 14 0M12 18.500V22"/></svg>';
const PL='<i class="pl"><svg class="a" viewBox="0 0 12 12"><path d="M3 1l8 5-8 5z"/></svg><svg class="b" viewBox="0 0 12 12"><path d="M2 1h3v10H2zM7 1h3v10H7z"/></svg></i>';
const KATA={ms:{rakam:'Rakam ucapan suara',tajuk:'Cakaplah',mik:'Benarkan mikrofon…',siap:'Siap',baki:n=>n+' saat lagi',pendek:'Pendek sangat, cuba lagi',ini:'Ini suara anda',nama:'Nama',hantar:'Hantar kepada pengantin',semula:'Rakam semula',tNama:'Tulis nama anda dulu',sedang:'Menghantar…',tk:n=>'Terima kasih, '+n,sampai:'Suara anda dah sampai kepada pengantin. Kalau mereka tunjuk, ia akan muncul dalam kad.',demo:'Dalam kad sebenar, pengantin dengar dulu dan pilih suara mana yang ditunjuk. Suara contoh ini tidak disimpan.',ok:'Ok',xmik:'Tak dapat guna mikrofon',app:'Aplikasi ini menyekat mikrofon. Salin pautan dan buka dalam Chrome atau Safari.',izin:'Benarkan mikrofon untuk laman ini dalam tetapan pelayar, kemudian cuba lagi.',tiada:'Tiada mikrofon dijumpai pada peranti ini.',guna:'Tutup aplikasi lain yang sedang guna mikrofon, kemudian cuba lagi.',cuba:'Cuba lagi',salin:'Salin pautan',disalin:'Dah disalin',tutup:'Tutup',gagal:'Tak dapat dihantar. Semak internet dan cuba lagi.',dengar:'Dengar suara',xmain:'Suara ini tak dapat dimainkan pada telefon ini.',priv:'Pengantin akan dengar dulu sebelum ia ditunjuk dalam kad.'},
 en:{rakam:'Record a voice wish',tajuk:'Go ahead, speak',mik:'Please allow the microphone…',siap:'Done',baki:n=>n+' seconds left',pendek:'That was too short, try again',ini:'Here is your voice',nama:'Name',hantar:'Send to the couple',semula:'Record again',tNama:'Write your name first',sedang:'Sending…',tk:n=>'Thank you, '+n,sampai:'The couple has your voice now. If they choose to show it, it will appear in the card.',demo:'In a real card, the couple listens first and picks which voices to show. This sample voice is not saved.',ok:'Ok',xmik:"Can't use the microphone",app:'This app blocks the microphone. Copy the link and open it in Chrome or Safari.',izin:"Allow the microphone for this site in your browser's settings, then try again.",tiada:'No microphone was found on this device.',guna:'Close any other app that is using the microphone, then try again.',cuba:'Try again',salin:'Copy link',disalin:'Copied',tutup:'Close',gagal:"Couldn't send it. Check your internet and try again.",dengar:'Listen to',xmain:"This voice can't be played on this phone.",priv:'The couple will listen before it shows in the card.'}};
const CSS=`*{box-sizing:border-box;margin:0}[hidden]{display:none!important}button,input{font:inherit;letter-spacing:inherit;color:inherit}svg{display:block}
.bt{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:50px;padding:11px 16px;border:1.500px solid currentColor;border-radius:var(--sj);background:none;color:var(--sg);cursor:pointer;line-height:1.3;font-size:var(--sz)}.bt.isi{background:var(--sa);color:var(--st);border-color:transparent}.bt:disabled{opacity:.6}.mc{width:21px;height:21px;flex:none}
:focus-visible{outline:3px solid #5b7fc4;outline-offset:3px}
.sr{border:0;background:none;padding:0;cursor:pointer;width:100%;text-align:center;line-height:1.25;display:block}.sr>span{display:block;position:relative;border-radius:14px;overflow:hidden;margin-bottom:6px}.sr b{display:block;font-weight:inherit;overflow-wrap:anywhere;font-size:var(--sz)}.sr small{font-size:15px;font-variant-numeric:lining-nums;opacity:.85}
.pl{position:absolute;right:7px;bottom:7px;width:30px;height:30px;border-radius:50%;background:#fffdf8;color:#2b2226;display:grid;place-items:center;box-shadow:0 1px 5px #0004}.pl svg{width:12px;height:12px;fill:currentColor}.pl .b{display:none}.main .pl .a{display:none}.main .pl .b{display:block}
.k{transition:opacity .15s}`+GAYA;
const app=/Instagram|FBAN|FBAV|musical_ly|TikTok|BytedanceWebview|Threads|Barcelona|Line\//i.test(navigator.userAgent);
const terang=c=>{const m=(c.match(/[\d.]+/g)||[0,0,0]).map(Number);return(.299*m[0]+.587*m[1]+.114*m[2])/255};

export async function suaraKad(c,slug,en){
  const wf=document.getElementById('wf'),d=c&&c.d;if(!wf||!d||document.getElementById('trsuara'))return;
  const k=document.body.dataset.tpl||(d.tpl&&BENTUK[d.tpl]?d.tpl:'klasik'),T=k==='cincin'&&!en?Object.fromEntries(Object.entries(KATA.ms).map(([a,v])=>[a,typeof v==='string'?v.replace(/pengantin/g,'pasangan').replace(/Pengantin/g,'Pasangan'):v])):KATA[en?'en':'ms'],tema=+d.tema||0,demo=slug==='contoh'&&c.status==='aktif',aktif=c.status==='aktif';
  if(!BENTUK[k]||!(c.suara||jenisTpl(k)==='interaktif'||demo||(!aktif&&d.mahuSuara)))return;
  let F=null,S=[];
  if(aktif&&!demo){try{F=await firestore();const q=await F.getDocs(F.query(F.collection(F.db,'weddings',slug,'suara'),F.where('tunjuk','==',true)));
    S=q.docs.map(x=>{const v=x.data();return{id:x.id,nama:String(v.name||''),saat:Math.min(20,Math.max(1,+v.saat||1)),puncak:bersih(v.puncak),jenis:String(v.jenis||''),at:v.at&&v.at.toMillis?v.at.toMillis():0}}).sort((a,b)=>b.at-a.at)}catch(e){return}} // not switched on for this database yet

  const hantar=wf.querySelector('button[type=submit],button:not([type])')||wf.querySelector('button'),gb=getComputedStyle(hantar),gw=getComputedStyle(wf),sec=wf.closest('[data-k],section'),h2=sec&&sec.querySelector('h2'),gh=h2&&getComputedStyle(h2);
  const aksen=gb.backgroundColor,ikon=!hantar.textContent.trim(),gelap=terang(gw.color)>.55,skrip=gh&&/Pinyon|Mea Culpa/.test(gh.fontFamily),piksel=gh&&/Press Start/.test(gh.fontFamily);
  const vars=el=>{for(const [n,v] of [['--sa',aksen],['--st',gb.color],['--sg',gelap?gw.color:terang(aksen)>.6?gw.color:aksen],['--sj',Math.min(26,parseFloat(gb.borderRadius)||0)+(ikon?22:0)+'px'],['--sz',Math.max(17,parseFloat(gw.fontSize)||17)+'px']])el.style.setProperty(n,v)};
  const kad=(s,x)=>`<button class="sr" type="button" data-s="${esc(s.id)}" aria-label="${esc(T.dengar)}${s.nama?' '+esc(s.nama):''}, ${masa(s.saat)}"><span style="${alas(k)}">${lukis(k,s.puncak,{warna:s.warna||0,tema})}${PL}</span>${x?'':`<b>${esc(s.nama)}</b>`}<small>${masa(s.saat)}</small></button>`;

  // ---- in the card
  const rumah=document.createElement('div');rumah.id='trsuara';rumah.style.cssText='display:block;margin:12px 0 0;text-align:center';vars(rumah);
  const R=rumah.attachShadow({mode:'open'});R.innerHTML=`<style>${CSS}#g{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,150px));justify-content:center;gap:16px 14px;margin:20px 0 8px}#g:empty{display:none}#m:empty{display:none}#m{margin:8px 0}</style>${ikon?'':`<button class="bt" id="b" type="button">${MIC}<span>${T.rakam}</span></button>`}<div id="g"></div><p id="m" role="status"></p>`;
  const wh=document.getElementById('wh');let bk=R.getElementById('b');
  if(ikon){ // chat-style cards: a mic beside the send button
    bk=document.createElement('button');bk.type='button';bk.id='trmik';bk.setAttribute('aria-label',T.rakam);bk.innerHTML=MIC;const g=getComputedStyle(hantar);
    bk.style.cssText=`width:${hantar.offsetWidth||44}px;height:${hantar.offsetHeight||44}px;padding:0;border:1.500px solid ${aksen};border-radius:50%;background:none;color:${terang(aksen)>.6?gw.color:aksen};display:grid;place-items:center;align-self:end;cursor:pointer`;
    bk.firstChild.style.cssText='width:22px;height:22px;fill:none';const gt=g&&getComputedStyle(wf).gridTemplateColumns.split(' ').pop();wf.style.gridTemplateColumns=`minmax(0,1fr) ${gt} ${gt}`;hantar.before(bk);(wh||wf).before(rumah)}
  else wf.after(rumah);
  const ukur=()=>{if(k==='jalan'||k==='bonceng')dispatchEvent(new Event('resize'))};
  const lukisS=()=>{berhenti();R.getElementById('g').innerHTML=S.map(s=>kad(s)).join('');R.querySelectorAll('.sr').forEach(e=>maju(e,null));ukur()};
  const nota=t=>{R.getElementById('m').textContent=t;ukur()};
  const dengar=async(el,s,no)=>{if(!el.classList.contains('main'))berhenti();sedia();
    if(!s.url){el.disabled=true;try{const x=await F.getDoc(F.doc(F.db,'weddings',slug,'suara',s.id,'fail','a'));s.url=URL.createObjectURL(new Blob([x.data().data.toUint8Array()],{type:/^audio\/(mp4|webm|ogg)$/.test(s.jenis)?s.jenis:'audio/mp4'}))}catch(e){no(T.xmain);return}finally{el.disabled=false}}
    no('');muzik.diam();
    if(main(s.url,s.saat,{onTick:t=>maju(el,t),onHabis(){el.classList.remove('main');maju(el,null);if(!buka)muzik.sambung()},onGagal:()=>no(T.xmain)}))el.classList.add('main')};
  R.addEventListener('click',e=>{const b=e.target.closest('.sr');if(b)dengar(b,S.find(s=>s.id===b.dataset.s),nota)});

  // ---- the sheet
  const luar=document.createElement('div');luar.id='trsuaraS';luar.style.cssText=`font-family:${gw.fontFamily.replace(/"/g,"'")};color:${gw.color};font-size:17px;line-height:1.45;letter-spacing:normal;text-transform:none`;vars(luar);
  const kertas=gelap?`color-mix(in srgb,${aksen} 14%,#17151b)`:'#fffdf8';
  const X=luar.attachShadow({mode:'open'});X.innerHTML=`<style>${CSS}
dialog{position:fixed;inset:auto 0 0;margin:0 auto;width:min(100vw,480px);max-width:none;max-height:92dvh;overflow:auto;border:0;border-radius:24px 24px 0 0;background:${kertas};color:inherit;padding:24px 22px calc(26px + env(safe-area-inset-bottom));text-align:center;overscroll-behavior:contain}dialog::backdrop{background:#120d10a6}
@media(prefers-reduced-motion:no-preference){dialog[open]{animation:n .28s ease-out}@keyframes n{from{translate:0 40px;opacity:0}}}
h2{outline:0;font:${gh?`${gh.fontWeight} ${piksel?17:skrip?36:28}px/1.25 ${gh.fontFamily.replace(/"/g,"'")}`:'600 25px/1.25 inherit'};color:var(--sg);padding:0 40px;text-wrap:balance}
#x{position:absolute;right:8px;top:8px;width:46px;height:46px;border:0;background:none;cursor:pointer;display:grid;place-items:center}#x svg{width:18px}
.lk{width:min(270px,74vw,36dvh);margin:14px auto;border-radius:16px;overflow:hidden}.lk .sr>span{border-radius:16px}.baki{font-size:20px;margin-bottom:14px}
label{display:block;margin:4px 0 12px}input{display:block;width:100%;min-height:50px;margin-top:5px;padding:10px 16px;border:1.500px solid color-mix(in srgb,currentColor 45%,transparent);border-radius:var(--sj);background:${gelap?'#ffffff14':'#fff'};text-align:center;font-size:17px}
.lnk{border:0;background:none;text-decoration:underline;text-underline-offset:4px;min-height:46px;padding:0 14px;cursor:pointer;margin-top:4px}.err{color:${gelap?'#ffb4b4':'#a3171f'};margin:8px 0}.err:empty{display:none}.p{margin:12px 0 20px;text-wrap:pretty}.dua{display:grid;gap:10px}.kc{text-wrap:balance;font-size:15px;opacity:.85;margin-bottom:12px}</style>
<dialog aria-label="${T.rakam}"><button id="x" type="button" aria-label="${T.tutup}"><svg viewBox="0 0 18 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 2l14 14M16 2L2 16"/></svg></button>
<div id="l1"><h2 id="t1" tabindex="-1" autofocus></h2><div class="lk" id="v1" style="${alas(k)}"></div><p class="baki" id="bk" role="timer"></p><button class="bt isi" id="hn" type="button">${T.siap}</button></div>
<form id="l2" novalidate hidden><h2>${T.ini}</h2><div class="lk" id="v2"></div><label>${T.nama}<input id="nm" maxlength="60" autocomplete="name" enterkeyhint="send"></label><p class="kc">${T.priv}</p><p class="err" id="er" role="alert"></p><button class="bt isi" id="hh" type="submit">${T.hantar}</button><button class="lnk" id="sm" type="button">${T.semula}</button></form>
<div id="l3" hidden><h2 id="tk"></h2><p class="p">${demo?T.demo:T.sampai}</p><button class="bt isi" id="ok" type="button">${T.ok}</button></div>
<div id="l4" hidden><h2>${T.xmik}</h2><p class="p" id="sb"></p><div class="dua"><button class="bt isi" id="cb" type="button">${T.cuba}</button><button class="bt" id="sl" type="button">${T.salin}</button></div></div></dialog>`;
  document.body.append(luar);
  // the card underneath must not react to taps, scrolls or keys meant for the sheet
  for(const e of ['pointerdown','pointerup','pointermove','click','touchstart','touchmove','touchend','wheel','keydown','keyup','submit'])luar.addEventListener(e,x=>x.stopPropagation(),{passive:true});
  const $=i=>X.getElementById(i),D=X.querySelector('dialog'),lapis=n=>{for(let i=1;i<5;i++)$('l'+i).hidden=i!==n};
  let buka=false,rk=null,klip=null,mula=0,no=0;
  const buang=()=>{if(klip&&!klip.simpan)URL.revokeObjectURL(klip.url);klip=null};
  const gagal=e=>{lapis(4);$('sb').textContent=app||!boleh()?T.app:e&&/NotAllowed|Security/.test(e.name)?T.izin:e&&/NotFound/.test(e.name)?T.tiada:T.guna};
  const siap=async j=>{rk=null;const g=mula,h=await j.catch(()=>null);if(!h||g!==mula||!buka)return;if(h.saat<1||!h.blob.size)return rakamS(T.pendek);
    klip={...h,id:'saya',nama:'',warna:no%5,url:URL.createObjectURL(h.blob)};lapis(2);$('er').textContent='';$('v2').innerHTML=kad(klip,1);maju($('v2'),null)};
  async function rakamS(t){const g=++mula;berhenti();buang();lapis(1);$('t1').textContent=t||T.tajuk;$('bk').textContent=T.mik;$('hn').disabled=true;
    const p=Array(KELOPAK).fill(0),o={warna:no%5,tema};$('v1').innerHTML=lukis(k,p,o);maju($('v1'),null);const v=$('v1').firstChild;if(!boleh())return gagal();
    let i=0;try{const r=await rakam({onTick({baki,kuat}){i++;for(let j=0;j<KELOPAK;j++)p[j]=Math.max(p[j]*.9,kuat*(.55+.45*Math.sin(i*.35+j*2.1)));if(i%2)gerak(v,k,p,o);$('bk').textContent=T.baki(Math.ceil(baki))},onTamat:siap});
      if(g!==mula){r.batal();return}rk=r;$('hn').disabled=false}catch(e){if(g===mula)gagal(e)}}
  const tutup=()=>{if(!buka)return;buka=false;mula++;if(rk){rk.batal();rk=null}berhenti();buang();if(D.open)D.close();muzik.sambung();bk.focus({preventScroll:true})};
  bk.addEventListener('click',()=>{
    if(!aktif){document.dispatchEvent(new Event('submit',{cancelable:true}));return} // a draft: the card's own "works once it is live" note
    buka=true;muzik.diam();D.showModal();rakamS()});
  $('x').onclick=$('ok').onclick=tutup;D.addEventListener('close',tutup);
  $('hn').onclick=()=>rk&&siap(rk.henti());$('sm').onclick=$('cb').onclick=()=>rakamS();
  $('v2').onclick=e=>{const b=e.target.closest('.sr');if(b&&klip)dengar(b,klip,t=>$('er').textContent=t)};
  $('sl').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('sl').textContent=T.disalin}catch(e){$('sl').textContent=location.href}};
  $('l2').onsubmit=async e=>{e.preventDefault();const n=$('nm').value.trim().slice(0,60),h=klip;if(!h)return;if(!n){$('er').textContent=T.tNama;$('nm').focus();return}
    berhenti();const b=$('hh');b.disabled=true;$('sm').disabled=true;b.textContent=T.sedang;
    try{if(!demo){const data=F.Bytes.fromUint8Array(new Uint8Array(await h.blob.arrayBuffer())),r=F.doc(F.collection(F.db,'weddings',slug,'suara')),w=F.writeBatch(F.db);
        w.set(r,{name:n,saat:+h.saat.toFixed(1),puncak:h.puncak,jenis:h.jenis,tunjuk:false,at:F.serverTimestamp()});w.set(F.doc(r,'fail','a'),{data});
        await Promise.race([w.commit(),new Promise((_,x)=>setTimeout(()=>x(new Error('lama')),25000))])}
      else{h.simpan=true;S.unshift({...h,id:'d'+no,nama:n});lukisS()}
      no++;$('tk').textContent=T.tk(n);lapis(3)}
    catch(x){console.error(x);$('er').textContent=T.gagal}
    b.disabled=false;$('sm').disabled=false;b.textContent=T.hantar};
  if(S.length)lukisS();else ukur();
}
