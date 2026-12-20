// The wedding hashtag, shown under the couple's names on every design; tap to copy.
export const cleanTag=v=>{const s=String(v||'').replace(/[^\p{L}\p{N}_]/gu,'').slice(0,40);return s?'#'+s:''};
export function hashtag(D,en){
  const tag=cleanTag(D&&D.hashtag),at=document.getElementById('cpl');
  if(!tag||!at||document.getElementById('trhash'))return;
  const p=document.createElement('p');p.id='trhash';p.style.cssText='margin:22px 0 0;text-align:center';
  const b=document.createElement('button');b.type='button';b.textContent=tag;
  b.setAttribute('aria-label',(en?'Copy hashtag ':'Salin hashtag ')+tag);
  b.style.cssText='font:inherit;font-weight:600;letter-spacing:.03em;color:inherit;background:transparent;border:1px dashed currentColor;border-radius:99px;padding:8px 18px;cursor:pointer;max-width:100%;overflow-wrap:anywhere';
  const s=document.createElement('small');s.textContent=en?'Tap to copy and use it in your posts':'Tekan untuk salin dan guna dalam posting anda';s.style.cssText='display:block;margin-top:6px;font-size:11px;opacity:.65';
  b.onclick=async()=>{try{await navigator.clipboard.writeText(tag);b.textContent=en?'Copied ✓':'Disalin ✓'}catch(e){b.textContent=tag}setTimeout(()=>b.textContent=tag,1800)};
  p.append(b,s);at.after(p);
}
