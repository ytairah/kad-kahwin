// Visitor count for the shop, the demos and the account pages (Vercel Web Analytics). A couple's own card is never counted.
// A demo is reported as /demo/<design>, and the account steps as /akaun/isi and /akaun/bayar. Everything else after the
// path (guest names, card links, language) is removed before sending. Open any page with ?saya=1 once to leave your own
// phone or computer out of the count; ?saya=0 puts it back.
(function(){
  try{
    var P=location.pathname.replace(/\.html$/,'').replace(/(.)\/$/,'$1'),q=new URLSearchParams(location.search),K='tr-abai';
    if(q.get('saya')==='1')localStorage.setItem(K,'1');if(q.get('saya')==='0')localStorage.removeItem(K);
    var kedai=['/','/index','/akaun','/soalan-lazim','/terma','/hubungi'].indexOf(P)>=0,demo=P==='/contoh';
    if(window.trKira||self!==top||localStorage.getItem(K)||!/(^|\.)titikrintik\.com$/.test(location.hostname)||!(kedai||demo))return;
    window.trKira=1;
    var nama=demo?'/demo/'+(q.get('tpl')||'klasik').replace(/[^a-z0-9-]/gi,''):P==='/index'?'/':P;
    window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
    window.va('beforeSend',function(e){var m=/\/akaun\/(isi|bayar)$/.exec(String(e.url).split(/[?#]/)[0]);e.url=location.origin+(m?m[0]:nama);return e});
    // a demo swaps in its own design (document.write) a moment after loading, so wait for that; try again if it was cut off
    var mula=function(){if(window.vai||!document.head)return;var s=document.createElement('script');s.src='/_vercel/insights/script.js';document.head.appendChild(s)};
    if(demo){setTimeout(mula,2500);setTimeout(mula,9000)}else mula();
    if(P==='/akaun'){var ada={},cek=function(){if(!window.vai)return;var h=location.hash,l=/^#baru/.test(h)?'isi':/^#bayar/.test(h)?'bayar':'';
      if(l&&!ada[l]){ada[l]=1;window.va('pageview',{path:'/akaun/'+l,route:'/akaun/'+l})}};setInterval(cek,1500);cek()}
  }catch(e){}
})();
