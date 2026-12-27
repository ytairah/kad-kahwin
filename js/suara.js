// Voice wishes: record a short clip, and draw each voice as its own flower
// (petal length = how loud that moment was).
export const HAD=20,KELOPAK=16;
const AC=window.AudioContext||window.webkitAudioContext;
export const boleh=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder&&AC);
const jenis=()=>['audio/mp4;codecs=mp4a.40.2','audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg'].find(t=>MediaRecorder.isTypeSupported(t))||'';
export const fail=t=>/mp4|aac/.test(t)?'m4a':/ogg/.test(t)?'ogg':'webm';
export const masa=s=>`0:${String(Math.max(1,Math.round(s))).padStart(2,'0')}`;

// squeeze any number of loudness samples into the petals, 0..1
export function puncak(a,n=KELOPAK){
  if(!a.length)return Array(n).fill(0);
  const o=[];for(let i=0;i<n;i++){const p=a.slice(Math.floor(i*a.length/n),Math.max(Math.floor(i*a.length/n)+1,Math.floor((i+1)*a.length/n)));o.push(Math.max(0,...p))}
  const lo=Math.min(...o),hi=Math.max(...o),r=hi-lo;return o.map(v=>+(r<.004?.45:(v-lo)/r).toFixed(2));
}

const WARNA=[['#e88aa0','#f9cdd6','#c95f7b'],['#fbf1df','#ffffff','#dcc9a6'],['#f0b65e','#fbdf9f','#cf8d35'],['#b893cf','#e0cbec','#9470b0'],['#ef8f74','#fbcbb9','#cc6a50']];
const kel=(l,w)=>`M0 -9C${-w} ${-9-l*.35} ${-w*.95} ${-9-l*.92} 0 ${-9-l}C${w*.95} ${-9-l*.92} ${w} ${-9-l*.35} 0 -9Z`;
// t: 0..1 how much has been played (petals not played yet are pale), or null
export function bunga(p,{warna=0,saiz=96}={}){
  const [a,b,c]=WARNA[warna%WARNA.length],n=p.length,s=[];
  for(const g of [1,0])for(let i=g;i<n;i+=2){const l=18+p[i]*20,r=i*360/n;
    s.push(`<g class="k" data-i="${i}" transform="rotate(${r})"><path d="${kel(l,9.2)}" fill="${a}" stroke="${c}" stroke-width=".7"/><path d="M-1.8 ${-13}Q-3.4 ${-9-l*.6} -1.2 ${-9-l*.86}M1.8 ${-13}Q3 ${-9-l*.5} 1.6 ${-9-l*.74}" fill="none" stroke="${b}" stroke-width="1.7" stroke-linecap="round"/></g>`)}
  return `<svg viewBox="-50 -50 100 100" width="${saiz}" height="${saiz}" aria-hidden="true">${s.join('')}<circle r="10.5" fill="#f3c04b" stroke="#c98a22" stroke-width=".8"/>${[...Array(9)].map((_,i)=>`<circle cx="${(7*Math.cos(i*.698)).toFixed(1)}" cy="${(7*Math.sin(i*.698)).toFixed(1)}" r="1.5" fill="#b9771c"/>`).join('')}</svg>`;
}
export function gerakBunga(svg,p){svg.querySelectorAll('.k').forEach(g=>{const i=+g.dataset.i,s=.55+.75*(p[i]||0);g.setAttribute('transform',`rotate(${i*360/p.length}) scale(${(.85+.15*s).toFixed(3)} ${s.toFixed(3)})`)})}

// start recording. onTick({baki,kuat}) runs ~20x a second. Returns {henti(), batal()}; henti() resolves to the clip.
export async function rakam({had=HAD,onTick=()=>{},onTamat=()=>{}}={}){
  const ac=new AC();ac.resume&&ac.resume().catch(()=>{});
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){ac.close();throw e}
  const t=jenis(),mr=new MediaRecorder(st,{...(t?{mimeType:t}:{}),audioBitsPerSecond:32000}),ch=[],lv=[];
  mr.ondataavailable=e=>e.data.size&&ch.push(e.data);
  const an=ac.createAnalyser();an.fftSize=1024;ac.createMediaStreamSource(st).connect(an);
  const bf=new Uint8Array(1024);let t0=0,siap=null,buang=false;
  const kemas=()=>{clearInterval(iv);document.removeEventListener('visibilitychange',sorok);st.getTracks().forEach(x=>x.stop());ac.close().catch(()=>{})};
  const hasil=new Promise((ok,no)=>{siap=ok;mr.onerror=e=>{kemas();no(e.error||e)}});
  mr.onstop=()=>{const s=Math.min(had,(performance.now()-t0)/1000);kemas();if(buang)return siap(null);const b=new Blob(ch,{type:(mr.mimeType||t||'audio/webm').split(';')[0]});siap({blob:b,saat:s,puncak:puncak(lv),jenis:b.type})};
  const henti=()=>{if(mr.state!=='inactive')mr.stop();return hasil};
  const sorok=()=>{if(document.hidden)onTamat(henti())};
  mr.start();t0=performance.now();document.addEventListener('visibilitychange',sorok);
  const iv=setInterval(()=>{an.getByteTimeDomainData(bf);let q=0;for(const v of bf)q+=(v-128)**2;const k=Math.sqrt(q/bf.length)/128;lv.push(k);const s=(performance.now()-t0)/1000;onTick({baki:Math.max(0,had-s),kuat:Math.min(1,k*5),saat:s});if(s>=had){clearInterval(iv);onTamat(henti())}},50);
  return {henti,batal(){buang=true;henti()}};
}

// one player for the whole page: starting one voice stops the other
let au=null,kini=null;
// call this inside the tap itself: Safari only lets a page play sound it was touched for, and the clip still has to load
export function sedia(){if(au)return;au=new Audio();au.dataset.suara=1;au.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';au.play().catch(()=>{})}
export function main(url,saat,{onTick=()=>{},onHabis=()=>{},onGagal=()=>{}}={}){
  const sama=kini&&kini.url===url;berhenti();if(sama)return false;
  sedia();au.src=url;const k=kini={url,onHabis,raf:0};
  const f=()=>{if(kini!==k)return;onTick(Math.min(1,au.currentTime/saat));k.raf=requestAnimationFrame(f)};
  const g=()=>{if(kini===k){berhenti();onGagal()}};au.onended=()=>kini===k&&berhenti();au.onerror=g;au.play().then(f,g);return true;
}
export function berhenti(){if(!kini)return;const k=kini;kini=null;cancelAnimationFrame(k.raf);au.pause();k.onHabis()}
