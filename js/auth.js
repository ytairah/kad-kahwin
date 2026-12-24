// Sign-in box shared by the account and admin pages: Google, or email and password.
import {authLib,esc} from './lib.js';

const G_ICON='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>';

// The sign-in box follows the site's language (English unless the visitor picked BM)
export const LG=(()=>{try{const q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='ms')return q;return localStorage.getItem('tr-lang')==='ms'?'ms':'en'}catch(e){return 'en'}})();
const W={
 ms:{g:'Teruskan dengan Google',or:'atau guna e-mel',em:'E-mel',pw:'Kata laluan',in:'Log masuk',up:'Daftar akaun',toUp:'Belum ada akaun? Daftar',toIn:'Sudah ada akaun? Log masuk',lupa:'Lupa kata laluan?',isi:'Sila isi e-mel dan kata laluan.',isiE:'Isi e-mel dahulu, kemudian tekan "Lupa kata laluan".',hantar:'Pautan untuk tetapkan semula kata laluan telah dihantar ke e-mel anda.',ralat:'Ralat: ',tahu:'tidak diketahui',
  err:{'auth/invalid-credential':'E-mel atau kata laluan tidak betul.','auth/wrong-password':'Kata laluan tidak betul.','auth/user-not-found':'Akaun dengan e-mel ini tidak dijumpai.','auth/email-already-in-use':'E-mel ini sudah didaftarkan. Sila log masuk.','auth/weak-password':'Kata laluan perlu sekurang-kurangnya 6 aksara.','auth/invalid-email':'Format e-mel tidak betul.','auth/popup-closed-by-user':'Tetingkap log masuk ditutup.','auth/operation-not-allowed':'Kaedah log masuk ini belum dihidupkan di Firebase.','auth/unauthorized-domain':'Domain ini belum dibenarkan dalam tetapan Firebase Authentication.','auth/too-many-requests':'Terlalu banyak cubaan. Sila cuba sebentar lagi.'}},
 en:{g:'Continue with Google',or:'or use email',em:'Email',pw:'Password',in:'Sign in',up:'Create account',toUp:'No account yet? Sign up',toIn:'Already have an account? Sign in',lupa:'Forgot password?',isi:'Please fill in your email and password.',isiE:'Fill in your email first, then tap "Forgot password".',hantar:'A link to reset your password has been sent to your email.',ralat:'Error: ',tahu:'unknown',
  err:{'auth/invalid-credential':'Incorrect email or password.','auth/wrong-password':'Incorrect password.','auth/user-not-found':'No account was found with this email.','auth/email-already-in-use':'This email is already registered. Please sign in.','auth/weak-password':'Your password needs at least 6 characters.','auth/invalid-email':'That email address doesn\'t look right.','auth/popup-closed-by-user':'The sign-in window was closed.','auth/operation-not-allowed':'This sign-in method is not turned on in Firebase.','auth/unauthorized-domain':'This domain is not allowed in Firebase Authentication settings.','auth/too-many-requests':'Too many attempts. Please try again shortly.'}}}[LG];
// Opened inside another app (TikTok, Instagram, Facebook…): Google refuses to sign in there, so email comes first
const UA=navigator.userAgent,DALAM=/BytedanceWebview|musical_ly|trill_|TikTok|Instagram|Barcelona|Threads|FBAN|FBAV|FB_IAB|\bLine\//i.test(UA)||(/Android/.test(UA)&&/; wv\)/.test(UA));
const TX=LG==='en'?{d:'You opened this inside another app, where Google sign-in is not allowed. Use your email below, or open this page in your browser.',c:'Open in Chrome',s:'Copy link',ok:'Copied. Paste it in Safari or Chrome.',six:'At least 6 characters',pop:'The Google window could not open. Please use your email below, or open this page in Chrome or Safari.'}
 :{d:'Anda buka page ini dari dalam app lain, dan log masuk Google tidak dibenarkan di situ. Guna e-mel di bawah, atau buka page ini di browser.',c:'Buka di Chrome',s:'Salin link',ok:'Disalin. Tampal di Safari atau Chrome.',six:'Sekurang-kurangnya 6 aksara',pop:'Tetingkap Google tidak dapat dibuka. Sila guna e-mel di bawah, atau buka page ini di Chrome atau Safari.'};
for(const k of ['auth/popup-blocked','auth/operation-not-supported-in-this-environment','auth/web-storage-unsupported'])W.err[k]=TX.pop;
// this page's address for another browser: the part after # is kept as ?baru=1, because an Android intent link needs the #
const alamat=()=>{const q=new URLSearchParams(location.search);q.set('lang',LG);if(location.hash==='#baru')q.set('baru','1');return location.host+location.pathname+'?'+q};
const msgOf=e=>W.err[e&&e.code]||(W.ralat+((e&&e.code)||W.tahu));

// Renders the sign-in box into `el`; calls onUser(user, A) on every sign-in state change.
export async function withAuth(el,onUser,{title,lead='',atas=''}={}){
  const A=await authLib();A.auth.languageCode=LG;title=title||W.in;
  const lang=`<div class="alang" role="group" aria-label="Language / Bahasa">${['en','ms'].map(l=>`<button type="button" data-l="${l}" aria-pressed="${l===LG}">${l==='en'?'EN':'BM'}</button>`).join('')}</div>`;
  el.innerHTML=`<div class="auth box">${lang}
    <h1 style="font-size:34px">${esc(title)}</h1>${lead?`<p class="muted">${lead}</p>`:''}${atas}
    ${DALAM?`<div class="msg info" id="aD">${TX.d}<div class="row" style="margin-top:10px">${/Android/.test(UA)?`<a class="btn sm" href="intent://${esc(alamat())}#Intent;scheme=https;package=com.android.chrome;end">${TX.c}</a>`:''}<button class="btn sm" id="aC" type="button">${TX.s}</button></div></div>`
      :`<button class="btn gbtn" id="aG" type="button" style="margin-top:12px">${G_ICON}${W.g}</button>`}
    <div class="or">${W.or}</div>
    <form id="aF" novalidate style="display:grid;gap:12px">
      <label>${W.em}<input id="aE" type="email" autocomplete="email" required></label>
      <label>${W.pw}<input id="aP" type="password" autocomplete="current-password" minlength="6" required></label>
      <button class="btn fill" id="aS" type="submit">${W.in}</button>
    </form>
    <p class="small" style="margin:14px 0 0"><a href="#" id="aT">${W.toUp}</a> · <a href="#" id="aR">${W.lupa}</a></p>
    <div id="aM"></div></div>`;
  const $=id=>el.querySelector('#'+id);let signup=false;
  const say=(t,k='bad')=>{$('aM').innerHTML=t?`<div class="msg ${k}">${esc(t)}</div>`:''};
  const mod=v=>{signup=v;$('aP').placeholder=signup?TX.six:'';$('aS').textContent=signup?W.up:W.in;$('aT').textContent=signup?W.toIn:W.toUp;$('aP').autocomplete=signup?'new-password':'current-password'};
  $('aT').onclick=e=>{e.preventDefault();mod(!signup);say('')};
  if(location.hash==='#baru')mod(true); // someone who just picked a design is most likely new
  if($('aC'))$('aC').onclick=async()=>{const u='https://'+alamat();try{await navigator.clipboard.writeText(u);$('aC').textContent=TX.ok}catch(e){prompt(TX.s,u)}};
  if($('aG'))$('aG').onclick=async()=>{say('');try{await A.signInWithPopup(A.auth,new A.GoogleAuthProvider())}catch(e){say(msgOf(e))}};
  $('aF').onsubmit=async e=>{e.preventDefault();say('');const em=$('aE').value.trim(),pw=$('aP').value;if(!em||!pw)return say(W.isi);
    $('aS').disabled=true;try{signup?await A.createUserWithEmailAndPassword(A.auth,em,pw):await A.signInWithEmailAndPassword(A.auth,em,pw)}catch(err){if(err&&err.code==='auth/email-already-in-use')mod(false);say(msgOf(err))}$('aS').disabled=false};
  $('aR').onclick=async e=>{e.preventDefault();const em=$('aE').value.trim();if(!em)return say(W.isiE,'info');
    try{await A.sendPasswordResetEmail(A.auth,em);say(W.hantar,'ok')}catch(err){say(msgOf(err))}};
  el.querySelectorAll('.alang [data-l]').forEach(b=>b.onclick=()=>{try{localStorage.setItem('tr-lang',b.dataset.l)}catch(e){}location.reload()});
  A.onAuthStateChanged(A.auth,u=>onUser(u,A));
  return A;
}
