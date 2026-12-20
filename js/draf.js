// A draft card (preview before payment): RSVP, wishes and gift reservations only work once the card is live.
// Each of those sections gets a small note, and any form sent from the card shows a clear message instead.
export function drafMode(en){
  if(document.getElementById('trdrafst'))return;
  const msg=en?'Preview: this works once the card is paid and live.':'Pratonton: bahagian ini berfungsi selepas kad dibayar dan aktif.';
  const st=document.createElement('style');st.id='trdrafst';
  st.textContent='.trdraf{display:block;width:max-content;max-width:100%;margin:10px auto 14px;padding:6px 12px;border:1px dashed currentColor;border-radius:99px;font-size:12px;line-height:1.35;opacity:.75;text-align:center}'+
    '#trdraft{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:999;max-width:88vw;padding:12px 16px;border-radius:12px;background:#1d1716;color:#f6efe2;font:500 14px/1.4 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35);text-align:center;transition:opacity .3s}';
  document.head.append(st);
  const secs=[...document.querySelectorAll('[data-k="rsvp"],[data-k="ucapan"],[data-k="hadiah"],section#rsvp,section#ucapan')];
  secs.forEach(s=>{if(s.querySelector('.trdraf'))return;const h=s.querySelector('h2');const p=document.createElement('span');p.className='trdraf';p.textContent=msg;
    const at=h&&(h.closest('.hd,.th')||h);if(at&&s.contains(at))at.after(p);else s.prepend(p)});
  let t=0;const toast=()=>{let d=document.getElementById('trdraft');if(!d){d=document.createElement('div');d.id='trdraft';d.setAttribute('role','status');document.body.append(d)}
    d.textContent=msg;d.style.opacity='1';clearTimeout(t);t=setTimeout(()=>d.style.opacity='0',3200)};
  // capture: runs before the card's own handlers, so nothing is sent
  document.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();toast()},true);
}
