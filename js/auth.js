// Sign-in box shared by the account and admin pages: Google, or email and password.
import {authLib,esc} from './lib.js';

const G_ICON='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>';

const ERR={'auth/invalid-credential':'E-mel atau kata laluan tidak betul.','auth/wrong-password':'Kata laluan tidak betul.','auth/user-not-found':'Akaun dengan e-mel ini tidak dijumpai.','auth/email-already-in-use':'E-mel ini sudah didaftarkan. Sila log masuk.','auth/weak-password':'Kata laluan perlu sekurang-kurangnya 6 aksara.','auth/invalid-email':'Format e-mel tidak betul.','auth/popup-closed-by-user':'Tetingkap log masuk ditutup.','auth/operation-not-allowed':'Kaedah log masuk ini belum dihidupkan di Firebase.','auth/unauthorized-domain':'Domain ini belum dibenarkan dalam tetapan Firebase Authentication.','auth/too-many-requests':'Terlalu banyak cubaan. Sila cuba sebentar lagi.'};
const msgOf=e=>ERR[e&&e.code]||('Ralat: '+((e&&e.code)||'tidak diketahui'));

// Renders the sign-in box into `el`; calls onUser(user, A) on every sign-in state change.
export async function withAuth(el,onUser,{title='Log masuk',lead=''}={}){
  const A=await authLib();
  el.innerHTML=`<div class="auth box">
    <h1 style="font-size:34px">${esc(title)}</h1>${lead?`<p class="muted">${lead}</p>`:''}
    <button class="btn gbtn" id="aG" type="button" style="margin-top:12px">${G_ICON}Teruskan dengan Google</button>
    <div class="or">atau guna e-mel</div>
    <form id="aF" novalidate style="display:grid;gap:12px">
      <label>E-mel<input id="aE" type="email" autocomplete="email" required></label>
      <label>Kata laluan<input id="aP" type="password" autocomplete="current-password" minlength="6" required></label>
      <button class="btn fill" id="aS" type="submit">Log masuk</button>
    </form>
    <p class="small" style="margin:14px 0 0"><a href="#" id="aT">Belum ada akaun? Daftar</a> · <a href="#" id="aR">Lupa kata laluan?</a></p>
    <div id="aM"></div></div>`;
  const $=id=>el.querySelector('#'+id);let signup=false;
  const say=(t,k='bad')=>{$('aM').innerHTML=t?`<div class="msg ${k}">${esc(t)}</div>`:''};
  $('aT').onclick=e=>{e.preventDefault();signup=!signup;$('aS').textContent=signup?'Daftar akaun':'Log masuk';$('aT').textContent=signup?'Sudah ada akaun? Log masuk':'Belum ada akaun? Daftar';$('aP').autocomplete=signup?'new-password':'current-password';say('')};
  $('aG').onclick=async()=>{say('');try{await A.signInWithPopup(A.auth,new A.GoogleAuthProvider())}catch(e){say(msgOf(e))}};
  $('aF').onsubmit=async e=>{e.preventDefault();say('');const em=$('aE').value.trim(),pw=$('aP').value;if(!em||!pw)return say('Sila isi e-mel dan kata laluan.');
    $('aS').disabled=true;try{signup?await A.createUserWithEmailAndPassword(A.auth,em,pw):await A.signInWithEmailAndPassword(A.auth,em,pw)}catch(err){say(msgOf(err))}$('aS').disabled=false};
  $('aR').onclick=async e=>{e.preventDefault();const em=$('aE').value.trim();if(!em)return say('Isi e-mel dahulu, kemudian tekan "Lupa kata laluan".','info');
    try{await A.sendPasswordResetEmail(A.auth,em);say('Pautan untuk tetapkan semula kata laluan telah dihantar ke e-mel anda.','ok')}catch(err){say(msgOf(err))}};
  A.onAuthStateChanged(A.auth,u=>onUser(u,A));
  return A;
}
