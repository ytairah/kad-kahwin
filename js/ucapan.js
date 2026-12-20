// Guest wishes shown one at a time in a small floating card, like a shop's "someone just bought" notice.
// Each wish stays for about 3 seconds, then the next one slides in.
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CSS=`.trw{position:fixed;z-index:60;left:12px;max-width:min(330px,calc(100vw - 24px));display:flex;gap:10px;align-items:flex-start;padding:11px 30px 11px 11px;border-radius:14px;
background:var(--trw-bg,rgba(255,255,255,.96));color:var(--trw-fg,#2a2320);box-shadow:0 10px 28px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.05);
font:inherit;font-size:13px;line-height:1.35;opacity:0;transform:translateY(14px) scale(.97);transition:opacity .35s,transform .35s;pointer-events:none;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.trw.on{opacity:1;transform:none;pointer-events:auto}
.trw .av{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px;background:var(--trw-acc,#6a1729);color:#fff}
.trw .tx{min-width:0}
.trw b{display:block;font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.trw p{margin:2px 0 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.trw small{display:block;margin-top:3px;font-size:11px;opacity:.6}
.trw .x{position:absolute;top:4px;right:6px;width:22px;height:22px;border:0;background:none;color:inherit;opacity:.5;font-size:16px;line-height:1;cursor:pointer;padding:0}
.trwh{min-height:96px;display:flex;justify-content:center;align-items:flex-start;margin:6px 0 4px}
.trw.inl{padding-right:12px;position:relative;left:auto;top:auto;bottom:auto;width:100%;max-width:360px;text-align:left}
@media (prefers-reduced-motion:reduce){.trw{transition:opacity .2s;transform:none}}`;

// host: an element in the wishes section; the card sits there and only turns while that section is on screen
export function ucapanBergilir({host=null,ready=()=>true,top=null,bottom=24,lead='',tutup='Tutup',acc,bg,fg}={}){
  const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  const el=document.createElement('div');el.className='trw';el.setAttribute('role','status');el.setAttribute('aria-live','polite');
  let seen=!host;
  if(host){el.classList.add('inl');host.classList.add('trwh');new IntersectionObserver(es=>{seen=es.some(e=>e.isIntersecting);if(seen&&!el.classList.contains('on'))show()},{threshold:.2}).observe(host)}
  else if(top!=null)el.style.top=`calc(${top}px + env(safe-area-inset-top))`;else el.style.bottom=`calc(${bottom}px + env(safe-area-inset-bottom))`;
  if(acc)el.style.setProperty('--trw-acc',acc);if(bg)el.style.setProperty('--trw-bg',bg);if(fg)el.style.setProperty('--trw-fg',fg);
  (host||document.body).appendChild(el);
  let list=[],i=0,off=false;
  const show=()=>{
    if(off||document.hidden||!list.length||!ready()||!seen){el.classList.remove('on');return}
    const w=list[i%list.length];i++;
    const was=el.classList.contains('on');el.classList.remove('on');
    setTimeout(()=>{el.innerHTML=`<span class="av" aria-hidden="true">${esc((w.name||'?').trim()[0]||'?').toUpperCase()}</span><span class="tx"><b>${esc(w.name)}</b><p>${esc(w.msg)}</p>${w.time||lead?`<small>${esc(lead)}${lead&&w.time?' · ':''}${esc(w.time||'')}</small>`:''}</span>${host?'':`<button class="x" type="button" aria-label="${esc(tutup)}">×</button>`}`;
      const x=el.querySelector('.x');if(x)x.onclick=()=>{off=true;el.classList.remove('on')};
      el.classList.add('on')},was?380:0)};
  setInterval(show,3000);
  return {
    // list: newest first [{name,msg,time}]
    set(l){const fresh=list.length>0&&l.length>list.length;list=l;if(fresh){i=0;show()}},
    get count(){return list.length}
  };
}
