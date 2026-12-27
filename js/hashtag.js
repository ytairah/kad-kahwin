// Remember what is playing, so the card's music can step aside while a voice is recorded or heard.
const asal=HTMLMediaElement.prototype.play,hidup=new Set();let diam=null;
HTMLMediaElement.prototype.play=function(){if(!this.dataset.suara)hidup.add(this);return asal.apply(this,arguments)};
export const muzik={diam(){if(diam)return;diam=[...hidup].filter(a=>!a.paused);diam.forEach(a=>a.pause())},sambung(){const d=diam||[];diam=null;d.forEach(a=>a.play().catch(()=>{}))}};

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

// "Share your photos" button under the names (and hashtag) when the couple has the guest gallery
export function galeriBtn(c,slug,en){
  if(document.getElementById('wf'))import('/js/suara-kad.js').then(m=>m.suaraKad(c,slug,en)).catch(e=>console.error(e));
  const at=document.getElementById('trhash')||document.getElementById('cpl');
  // live with the gallery → its page; a draft whose owner chose the gallery → the sample, so they see where it goes
  const live=c&&c.galeri&&c.status==='aktif',mahu=c&&c.status!=='aktif'&&c.d&&c.d.mahuGaleri;
  if(!(live||mahu)||!at||document.getElementById('trgal'))return;
  const p=document.createElement('p');p.id='trgal';p.style.cssText='margin:16px 0 0;text-align:center';
  const a=document.createElement('a');a.href=live?'/g/'+encodeURIComponent(slug):'/g/contoh?lang='+(en?'en':'ms');if(!live)a.target='_blank';
  a.textContent=en?'📷 Share your photos':'📷 Kongsi gambar majlis';
  a.style.cssText='display:inline-block;font:inherit;font-weight:600;color:inherit;text-decoration:none;border:1px solid currentColor;border-radius:99px;padding:9px 18px';
  p.append(a);at.after(p);
}
