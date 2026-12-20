// Live preview inside the account page: the card runs in an iframe at /kad?pv=1 and shows the
// details the customer is typing (passed through localStorage, never saved anywhere), skips its
// opening animation and jumps to the part of the card that matches the form section in use.
export const PV=new URLSearchParams(location.search).has('pv');
const KEY='tr-pv';

export function pvCard(){try{const c=JSON.parse(localStorage.getItem(KEY)||'null');return c&&c.d?c:null}catch(e){return null}}

function setup(){
  if(!PV||document.getElementById('pvst'))return;
  // nothing in the preview plays or sends: no music, no RSVP or wishes
  HTMLMediaElement.prototype.play=function(){return Promise.reject(new Error('preview'))};
  document.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation()},true);
  const st=document.createElement('style');st.id='pvst';
  st.textContent='#mus,#lang,#skip,#draft,#menuB{display:none!important}html{scrollbar-width:none}::-webkit-scrollbar{display:none}';
  (document.head||document.documentElement).appendChild(st);
}
setup();

// go(k) scrolls the card to its part named k; called once the card is open, then for every message
export function pvReady(go){
  if(!PV)return;setup();
  const g=document.getElementById('gmap');if(g&&g.dataset.src&&!g.src)g.src=g.dataset.src;
  const run=k=>{try{go(k||'muka')}catch(e){}};
  addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.pvGo)run(e.data.pvGo)});
  run(new URLSearchParams(location.search).get('k'));
  setTimeout(()=>parent.postMessage({pvReady:new URLSearchParams(location.search).get('n')},location.origin),120);
}

// the part of the card for key k: a section marked data-k, else one with that id
export function pvFind(k,alias={}){
  const a=alias[k]||k;
  if(typeof a==='function')return a();
  const el=document.querySelector(`[data-k="${a}"]`)||document.getElementById(a);
  return el&&!el.hidden?el:null;
}

// scroll the page (or a scrolling box) to el; the first jump is instant, later ones glide
let first=true;
export function pvScroll(el,box,off=8){
  const behavior=first?'auto':'smooth';first=false;
  if(box)box.scrollTo({top:el?el.offsetTop:0,behavior});
  else scrollTo({top:el?Math.max(0,el.getBoundingClientRect().top+scrollY-off):0,behavior});
  if(el){el.classList.add('in');el.querySelectorAll('.rv,.wr').forEach(x=>x.classList.add('in'))}
}
export function pvGo(k,alias,off){if(k==='muka')return pvScroll(null);const el=pvFind(k,alias);if(el)pvScroll(el,null,off)}
