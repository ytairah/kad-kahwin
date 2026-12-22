// Writes text as if an unseen pen were moving: ink spreads along the strokes of the letters.
// tulis(canvas, text, {font, saiz, min, lebar, warna, masa}) -> {main(), habis(), henti()}
export function tulis(cv,teks,{font,saiz=90,min=44,jarak=.92,tebal=0,lebar,warna='#2d4468',masa=2600}){
  const d=Math.min(devicePixelRatio||1,2),c=cv.getContext('2d',{willReadFrequently:true}),W=lebar||cv.parentElement.clientWidth;
  const f=z=>c.font=`${z}px "${font}",Bellefair,Georgia,serif`;
  const kira=(baris,z)=>{f(z);return baris.map(t=>{const m=c.measureText(t);return{t,l:m.actualBoundingBoxLeft,r:m.actualBoundingBoxRight,a:m.actualBoundingBoxAscent,b:m.actualBoundingBoxDescent}})};
  const lebarnya=k=>Math.max(...k.map(x=>x.l+x.r));
  const muat=baris=>{let z=saiz,k=kira(baris,z);while(lebarnya(k)>W-10&&z>18){z-=2;k=kira(baris,z)}return{z,k}};
  let h=muat([teks]);
  // A long name goes on two lines rather than becoming tiny
  if(h.z<min&&/\s/.test(teks)){const p=teks.split(/\s+/);let best=null;for(let i=1;i<p.length;i++){const q=muat([p.slice(0,i).join(' '),p.slice(i).join(' ')]);if(!best||q.z>best.z)best=q}h=best}
  const rapat=h.z*jarak;let y=6+h.k[0].a;const ys=h.k.map((x,i)=>i?y+=rapat:y),H=Math.ceil(y+h.k.at(-1).b+6);
  const w=cv.width=Math.round(W*d),hh=cv.height=Math.round(H*d);cv.style.width=W+'px';cv.style.height=H+'px';
  c.setTransform(d,0,0,d,0,0);f(h.z);c.fillStyle=c.strokeStyle=warna;c.lineWidth=tebal;c.lineJoin='round';
  const urut=[],tamat=[];let t0=0; // pixel order and the moment each one is inked
  let penuh;
  h.k.forEach((x,i)=>{
    c.clearRect(0,0,W,H);const X0=(W-x.l-x.r)/2+x.l;c.fillText(x.t,X0,ys[i]);if(tebal)c.strokeText(x.t,X0,ys[i]);
    const im=c.getImageData(0,0,w,hh);if(!penuh)penuh=im;else for(let q=0;q<im.data.length;q+=4)if(im.data[q+3]>penuh.data[q+3])penuh.data.set(im.data.subarray(q,q+4),q);
    const A=im.data,lihat=new Uint8Array(w*hh),kump=[];
    for(let X=0;X<w;X++)for(let Y=0;Y<hh;Y++){const s=Y*w+X;if(lihat[s]||A[s*4+3]<8)continue;
      let depan=[s],n=0;const p=[],m=[];lihat[s]=1;
      while(depan.length){const lagi=[];for(const q of depan){p.push(q);m.push(n);const qx=q%w;
        for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b||a&&b&&n%2)continue;const nx=qx+a,r=q+a+b*w;if(nx<0||nx>=w||r<0||r>=lihat.length||lihat[r]||A[r*4+3]<8)continue;lihat[r]=1;lagi.push(r)}}
        depan=lagi;n++}
      kump.push({p,m,n})}
    const besar=Math.max(1,...kump.map(k=>k.n)),kecil=k=>k.n<besar*.2; // dots and crosses last, as a hand does
    for(const k of [...kump.filter(k=>!kecil(k)),...kump.filter(kecil)]){for(let q=0;q<k.p.length;q++){urut.push(k.p[q]);tamat.push(t0+k.m[q])}t0+=k.n+(kecil(k)?10:4)}
  });
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,hh);
  let raf=0,ke=0;
  const kosong=()=>{ke=0;c.clearRect(0,0,w,hh)};
  const habis=()=>{cancelAnimationFrame(raf);c.putImageData(penuh,0,0)};
  const main=()=>new Promise(ok=>{cancelAnimationFrame(raf);kosong();
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){habis();return ok()}
    const im=c.createImageData(w,hh),src=new Uint32Array(penuh.data.buffer),dst=new Uint32Array(im.data.buffer);let mula=0;
    const lukis=t=>{mula||=t;const u=Math.min(1,(t-mula)/masa),e=(u-Math.sin(2*Math.PI*u)/(2*Math.PI)*.45)*t0;
      while(ke<urut.length&&tamat[ke]<=e){dst[urut[ke]]=src[urut[ke]];ke++}
      c.putImageData(im,0,0);if(u<1)raf=requestAnimationFrame(lukis);else{habis();ok()}};raf=requestAnimationFrame(lukis)});
  return{main,habis,henti:()=>cancelAnimationFrame(raf),tinggi:H}
}
