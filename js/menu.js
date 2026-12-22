// The guest menu, the same on every design. It is there from the first screen, before anything is opened:
// Location (Waze, Google Maps) and Contact (call, WhatsApp) open inside the panel itself; the rest jumps into the card.
//   menuKad(D,{en, ke, z, warna:{b,t,k,d}, kiri, bawah, alias, css})
//   ke(el,k) opens the card if it is still closed, then goes to that part
import {esc,waNum} from '/js/lib.js';
const tunggu=ms=>new Promise(r=>setTimeout(r,ms));
export const hingga=async(f,ms=9000)=>{for(const t=Date.now();!f()&&Date.now()-t<ms;)await tunggu(60)};
const IK={lokasi:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 hubungi:'<path d="M5 4h3.5l1.7 4.3-2.2 1.6a12 12 0 0 0 6.1 6.1l1.6-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4z"/>'};
const svg=(d,z=22)=>`<svg viewBox="0 0 24 24" width="${z}" height="${z}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const KATA={ms:{menu:'Menu',tutup:'Tutup menu',lokasi:'Lokasi',hubungi:'Hubungi',tarikh:'Tarikh',aturcara:'Atur cara',pakaian:'Kod pakaian',rsvp:'RSVP',ucapan:'Ucapan',salam:'Salam kaut',hadiah:'Senarai hadiah',soalan:'Soalan lazim',telefon:'Telefon'},
 en:{menu:'Menu',tutup:'Close menu',lokasi:'Location',hubungi:'Contact',tarikh:'Date',aturcara:'Programme',pakaian:'Dress code',rsvp:'RSVP',ucapan:'Wishes',salam:'Money gift',hadiah:'Gift list',soalan:'Questions',telefon:'Call'}};
const CSS=`#trm{font-size:16px;line-height:1.4;letter-spacing:normal;text-transform:none;text-align:left;text-shadow:none}
#trm *{box-sizing:border-box;margin:0;letter-spacing:inherit;text-transform:none}#trm button{font:inherit;color:inherit;cursor:pointer}#trm [hidden]{display:none!important}
#trmB{position:fixed;left:var(--mx);bottom:calc(var(--my) + env(safe-area-inset-bottom));z-index:var(--mz);display:flex;align-items:center;gap:8px;height:44px;padding:0 16px 0 13px;border:0;border-radius:22px;background:var(--mb);color:var(--mt)!important;box-shadow:0 0 0 1px rgba(255,255,255,.28),0 4px 14px -4px rgba(0,0,0,.45);transition:bottom .4s}
#trmP{position:fixed;inset:0;z-index:calc(var(--mz) + 45);display:grid;place-items:end center;background:rgba(15,12,14,.55);opacity:0;transition:opacity .22s}#trmP.on{opacity:1}
#trmP>div{position:relative;width:100%;max-width:480px;max-height:88vh;max-height:88svh;overflow:auto;overscroll-behavior:contain;padding:20px 20px calc(22px + env(safe-area-inset-bottom));background:var(--mk);color:var(--md);border-radius:18px 18px 0 0;transform:translateY(24px);transition:transform .28s cubic-bezier(.2,.9,.3,1)}#trmP.on>div{transform:none}
#trm .trm-th{display:flex;align-items:center;gap:4px;min-height:44px;margin-bottom:12px;padding-right:46px;font-size:21px}#trm .trm-th button{width:44px;height:44px;margin-left:-12px;border:0;background:none;display:grid;place-items:center}
#trm .trm-tx{position:absolute;right:12px;top:20px;width:44px;height:44px;border:0;background:none;display:grid;place-items:center}
#trm .trm-tdua{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}#trm .trm-tdua button{display:grid;justify-items:center;gap:6px;padding:16px 8px 14px;border:0;border-radius:12px;background:var(--mb);color:var(--mt);font-size:18px}
#trm ul{list-style:none;padding:0;margin-top:14px;display:grid;grid-template-columns:1fr 1fr;column-gap:20px}#trm li button{width:100%;min-height:48px;padding:8px 0;border:0;border-bottom:1px solid color-mix(in srgb,currentColor 22%,transparent);background:none;text-align:left;font-size:17px}
#trm .trm-tb{display:flex;gap:10px;margin-top:14px}#trm .trm-tb a{flex:1;min-height:50px;display:grid;place-items:center;padding:8px 6px;border:1.5px solid var(--mb);border-radius:12px;color:inherit;text-decoration:none;text-align:center;font-size:17px;line-height:1.2}#trm .trm-tb a.trm-ti{background:var(--mb);color:var(--mt)}
#trm .trm-tn{font-size:20px;line-height:1.3;overflow-wrap:anywhere}#trm .trm-to+.trm-to{margin-top:18px;padding-top:18px;border-top:1px solid color-mix(in srgb,currentColor 22%,transparent)}#trm small{display:block;font-size:15px;opacity:.8}
#trm button:focus-visible,#trm a:focus-visible{outline:2px solid currentColor;outline-offset:2px}
body:has(#gSheet:not([hidden])) #trmB{visibility:hidden}@media(prefers-reduced-motion:reduce){#trm *{transition:none!important}}`;

export function menuKad(D,o){
 if(document.getElementById('trm'))return;
 const T=KATA[o.en?'en':'ms'],w=o.warna,P=D.tempat||{},orang=(D.hubungi||[]).filter(c=>c&&c.nama);
 const cari=k=>{const a=(o.alias||{})[k]||k,e=typeof a==='function'?a():document.querySelector(`[data-k="${a}"]`)||document.getElementById(a);return e&&!e.hidden&&getComputedStyle(e).display!=='none'?e:null};
 const isi={tarikh:D.tarikh,aturcara:(D.aturcara||[]).some(a=>a.acara),pakaian:D.pakaian&&D.pakaian.on,rsvp:1,ucapan:1,salam:D.salam&&D.salam.on,hadiah:D.hadiah&&D.hadiah.on&&(D.hadiah.item||[]).some(x=>x.nama),soalan:(D.faq||[]).length};
 const st=document.createElement('style');st.textContent=CSS+(o.css||'');
 const m=document.createElement('div');m.id='trm';m.style.cssText=`--mb:${w.b};--mt:${w.t};--mk:${w.k};--md:${w.d};--mx:${o.kiri||'12px'};--mz:${o.z||60}`;m.style.setProperty('--my',o.bawah||'12px');
 m.innerHTML=`<button id="trmB" type="button" aria-haspopup="dialog" aria-expanded="false">${svg('<path d="M4 7h16M4 12h16M4 17h16"/>',20)}<span>${T.menu}</span></button><div id="trmP" hidden><div role="dialog" aria-modal="true" aria-label="${T.menu}"><div id="trmI"></div><button class="trm-tx" type="button" data-x aria-label="${T.tutup}">${svg('<path d="M6 6l12 12M18 6L6 18"/>')}</button></div></div>`;
 document.head.append(st);document.body.append(m);
 const B=m.querySelector('#trmB'),L=m.querySelector('#trmP'),I=m.querySelector('#trmI');
 const kepala=t=>`<div class="trm-th"><button type="button" data-v="" aria-label="${T.menu}">${svg('<path d="M15 5l-7 7 7 7"/>')}</button><span>${t}</span></div>`;
 const VIEW={
  '':()=>`<div class="trm-th"><span>${T.menu}</span></div><div class="trm-tdua">${P.nama||P.alamat?`<button type="button" data-v="lokasi">${svg(IK.lokasi,28)}${T.lokasi}</button>`:''}${orang.length?`<button type="button" data-v="hubungi">${svg(IK.hubungi,28)}${T.hubungi}</button>`:''}</div><ul>${Object.keys(isi).filter(k=>isi[k]&&(o.ada?o.ada(k):cari(k))).map(k=>`<li><button type="button" data-ke="${k}">${T[k]}</button></li>`).join('')}</ul>`,
  lokasi:()=>{const q=encodeURIComponent([P.nama,...String(P.alamat||'').split('\n')].filter(Boolean).join(', ')),g=/^https:\/\//.test(P.peta||'')?P.peta:'https://www.google.com/maps/search/?api=1&query='+q;
   return kepala(T.lokasi)+`<p class="trm-tn">${esc(P.nama||'')}</p>${P.kawasan?`<p>${esc(P.kawasan)}</p>`:''}<p>${esc(P.alamat||'').replace(/\n/g,'<br>')}</p><div class="trm-tb"><a class="trm-ti" href="https://waze.com/ul?q=${q}&amp;navigate=yes" target="_blank" rel="noopener">Waze</a><a class="trm-ti" href="${esc(g)}" target="_blank" rel="noopener">Google Maps</a></div>`},
  hubungi:()=>kepala(T.hubungi)+orang.map(c=>{const t=waNum(c.tel);return `<div class="trm-to"><p class="trm-tn">${esc(c.nama)}</p><small>${esc([c.peranan,c.tel].filter(Boolean).join(' · '))}</small>${t?`<div class="trm-tb"><a class="trm-ti" href="tel:+${t}">${T.telefon}</a><a href="https://wa.me/${t}" target="_blank" rel="noopener">WhatsApp</a></div>`:''}</div>`}).join('')};
 const tunjuk=v=>{I.innerHTML=VIEW[v]();L.firstElementChild.scrollTop=0;const f=I.querySelector('button,a');f&&f.focus({preventScroll:true})};
 let tk=0,asal='';
 const buka=()=>{clearTimeout(tk);if(L.hidden)asal=document.body.style.overflow;L.hidden=false;document.body.style.overflow='hidden';B.setAttribute('aria-expanded',true);tunjuk('');requestAnimationFrame(()=>L.classList.add('on'))};
 const tutup=()=>{if(L.hidden)return;L.classList.remove('on');document.body.style.overflow=asal;B.setAttribute('aria-expanded',false);B.focus({preventScroll:true});clearTimeout(tk);tk=setTimeout(()=>L.hidden=true,230)};
 m.addEventListener('click',async e=>{
  const b=e.target.closest('button');
  if(e.target===L||b&&'x'in b.dataset)return tutup();
  if(!b)return;if(b===B)return buka();
  if('v'in b.dataset)return tunjuk(b.dataset.v);
  if(b.dataset.ke){const k=b.dataset.ke;tutup();try{await o.ke(cari(k),k)}catch(err){console.warn(err)}}});
 // taps, swipes and keys in the menu are not meant for the card underneath
 for(const t of['click','pointerdown','pointerup','touchstart','touchmove','touchend','wheel'])m.addEventListener(t,e=>e.stopPropagation(),{passive:true});
 m.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')tutup();
  if(e.key==='Tab'&&!L.hidden){const f=[...L.querySelectorAll('button,a')],a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&a===f.at(-1)){e.preventDefault();f[0].focus()}}});
}
