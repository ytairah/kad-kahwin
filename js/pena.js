// The pen-hand word in each heading writes itself once, quickly, when it comes into view.
// The rest of the heading is readable at once. The real text stays in the page: it is only see-through while a canvas inks
// the same letters on top, then the canvas goes. Without this script, or with reduced motion, the word is simply there.
(function(){
  if(!window.IntersectionObserver||!document.fonts||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var R=document.documentElement,PILIH='.pena,h1 em',S=document.createElement('style');
  S.textContent='.pj .pena:not(.dt),.pj h1 em:not(.dt){-webkit-text-fill-color:transparent}.pjc{position:absolute;pointer-events:none}';
  document.head.append(S);R.classList.add('pj');
  var buka=function(){R.classList.remove('pj')};
  // ink order: outwards from the left end of each shape, along the strokes; dots last
  function urutan(A,w,h){
    var n=w*h,lihat=new Uint8Array(n),kump=[],x,y;
    for(x=0;x<w;x++)for(y=0;y<h;y++){var s=y*w+x;if(lihat[s]||A[s*4+3]<8)continue;
      var depan=[s],k=0,p=[],m=[];lihat[s]=1;
      while(depan.length){var lagi=[];for(var i=0;i<depan.length;i++){var q=depan[i],qx=q%w;p.push(q);m.push(k);
        for(var a=-1;a<2;a++)for(var b=-1;b<2;b++){if(!a&&!b||a&&b&&k%2)continue;var nx=qx+a,r=q+a+b*w;if(nx<0||nx>=w||r<0||r>=n||lihat[r]||A[r*4+3]<8)continue;lihat[r]=1;lagi.push(r)}}
        depan=lagi;k++}
      kump.push({p:p,m:m,n:k})}
    var besar=Math.max.apply(0,[1].concat(kump.map(function(k){return k.n}))),kecil=function(k){return k.n<besar*.2},P=[],T=[],t=0;
    kump.filter(function(k){return!kecil(k)}).concat(kump.filter(kecil)).forEach(function(k){for(var i=0;i<k.p.length;i++){P.push(k.p[i]);T.push(t+k.m[i])}t+=k.n+2});
    return{P:P,T:T,t:t}}
  function tulis(e){
    var H=e.closest('h1,h2'),cs=getComputedStyle(e),z=parseFloat(cs.fontSize),nod=e.firstChild,d=Math.min(devicePixelRatio||1,2),kerja=[],re=/\S+/g,m,W=innerWidth;
    if(!nod||nod.nodeType!==3){e.classList.add('dt');return}
    if(getComputedStyle(H).position==='static')H.style.position='relative';
    var hr=H.getBoundingClientRect(),luas=z*.9;
    while(m=re.exec(nod.data)){ // word by word, so a phrase that wraps still sits on its own lines
      var r=document.createRange();r.setStart(nod,m.index);r.setEnd(nod,m.index+m[0].length);var b=r.getBoundingClientRect();
      var cv=document.createElement('canvas'),c=cv.getContext('2d',{willReadFrequently:true}),w=Math.ceil(b.width+luas*2),h=Math.ceil(b.height+luas);
      cv.className='pjc';cv.setAttribute('aria-hidden','true');cv.width=w*d;cv.height=h*d;cv.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(b.left-hr.left-luas)+'px;top:'+(b.top-hr.top-luas/2)+'px';
      c.scale(d,d);c.font=cs.fontWeight+' '+z+'px '+cs.fontFamily;c.fillStyle=cs.color;
      var tm=c.measureText(m[0]),A=tm.fontBoundingBoxAscent,D=tm.fontBoundingBoxDescent;
      c.fillText(m[0],luas,luas/2+(b.height-A-D)/2+A);
      var im=c.getImageData(0,0,cv.width,cv.height),u=urutan(im.data,cv.width,cv.height);c.clearRect(0,0,w,h);H.append(cv);
      kerja.push({cv:cv,c:c,im:im,u:u,ke:0,ms:Math.min(850,220+m[0].length*75)})}
    var jum=kerja.reduce(function(n,k){return n+k.ms},0);if(jum>950)kerja.forEach(function(k){k.ms*=950/jum}); // never more than a second in all
    var mula=0,tamat=function(){e.classList.add('dt');kerja.forEach(function(k){k.cv.remove()});removeEventListener('resize',tamat);kerja=[]};
    addEventListener('resize',tamat);
    requestAnimationFrame(function lukis(t){if(!kerja.length)return;mula=mula||t;var lalu=t-mula,siap=true;
      kerja.forEach(function(k){if(k.siap)return;if(lalu<0){siap=false;return}
        var g=Math.min(1,lalu/k.ms),had=g*k.u.t;lalu-=k.ms;
        if(!k.out){k.out=k.c.createImageData(k.cv.width,k.cv.height);k.a=new Uint32Array(k.im.data.buffer);k.b=new Uint32Array(k.out.data.buffer)}
        while(k.ke<k.u.P.length&&k.u.T[k.ke]<=had){k.b[k.u.P[k.ke]]=k.a[k.u.P[k.ke]];k.ke++}
        k.c.putImageData(k.out,0,0);if(g<1)siap=false});
      if(siap)tamat();else requestAnimationFrame(lukis)})}
  function mula(){
    var had=setTimeout(buka,2500); // a slow font must never keep words hidden
    document.fonts.load('40px Sacramento').then(function(){clearTimeout(had);if(!R.classList.contains('pj'))return;
      var O=new IntersectionObserver(function(a){a.forEach(function(x){if(!x.isIntersecting)return;var e=x.target;O.unobserve(e);
        // the first heading fades in after the rain: begin once it can be seen
        var an=e.closest('h1,h2').getAnimations?e.closest('h1,h2').getAnimations()[0]:0,t=an&&an.effect?an.effect.getTiming().delay-(an.currentTime||0)+350:0;
        setTimeout(function(){try{tulis(e)}catch(_){buka()}},Math.max(0,t))})},{rootMargin:'0px 0px -10% 0px'});
      document.querySelectorAll(PILIH).forEach(function(e){O.observe(e)})},buka)}
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',mula):mula();
})();
