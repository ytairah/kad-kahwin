// Site language: English by default, Malay on request. Every bilingual page marks text with data-lang="en" / "ms";
// CSS hides the other language. The choice is remembered. ?lang=ms or ?lang=en in a link also sets it.
(function(){
  var KEY='tr-lang', q=new URLSearchParams(location.search).get('lang');
  var L=(q==='ms'||q==='en')?q:(localStorage.getItem(KEY)||'en');
  try{localStorage.setItem(KEY,L)}catch(e){}
  document.documentElement.lang=L;
  window.trLang=function(){return document.documentElement.lang==='ms'?'ms':'en'};
  window.setLang=function(l){document.documentElement.lang=l;try{localStorage.setItem(KEY,l)}catch(e){}
    document.querySelectorAll('[data-setlang]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.setlang===l))});
    document.dispatchEvent(new CustomEvent('langchange',{detail:l}))};
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('[data-setlang]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.setlang===L));b.addEventListener('click',function(){setLang(b.dataset.setlang)})})});
})();
