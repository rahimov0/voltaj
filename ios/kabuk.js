// iPhone uygulamasının kabuğu: web sayfasının telefonda yapamadığını uygulamaya bağlar. Oyun kodundan önce çalışır.
(function(){
  // davet linki ve QR uygulamanın iç adresini değil siteyi göstersin
  window.VOLTAJ_SITE='https://rahimov0.github.io/voltaj/';
  // Uygulama zaten tam ekrandır. Sayfa ayrıca tam ekran isterse iOS onu başka bir pencereye taşır ve dokunuşlar kaybolur
  var E=Element.prototype;['requestFullscreen','webkitRequestFullscreen','webkitRequestFullScreen'].forEach(function(k){try{Object.defineProperty(E,k,{value:undefined,configurable:true})}catch(e){}});
  // klavye kapanınca sayfa kaymış kalmasın: kayarsa düğmeler göründükleri yerde basılmaz
  var duz=function(){scrollTo(0,0);document.documentElement.scrollTop=document.body.scrollTop=0},ucKez=function(){duz();setTimeout(duz,120);setTimeout(duz,420)};
  document.addEventListener('focusout',ucKez);
  if(window.visualViewport)visualViewport.addEventListener('resize',function(){if(!/INPUT/.test((document.activeElement||{}).tagName))ucKez()});
  // klavyedeki bitti tuşu ve boşluğa dokunmak klavyeyi kapatır. Klavye dokunuş BİTTİKTEN sonra kapanır: dokunurken kapanırsa sayfa kayar, düğme parmağın altından kaçar
  document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.tagName==='INPUT')e.target.blur()});
  document.addEventListener('click',function(e){var a=document.activeElement;if(a&&a.tagName==='INPUT'&&e.target.tagName!=='INPUT'&&e.target.tagName!=='LABEL')a.blur()});
  // yarışta direksiyon alanına uzun basınca iOS'un yazı büyüteci açılmasın (düğmelerinki kol.js'te)
  document.addEventListener('touchstart',function(e){if(e.cancelable&&document.body.classList.contains('yaris')&&!e.target.closest('button,a,input,#durp'))e.preventDefault()},{passive:false,capture:true});
  // uygulama TV ekranı olmaz
  var s=document.createElement('style');s.textContent='#tva,#b-tv{display:none!important}';document.head.appendChild(s);
  // Safari'de olmayan titreşim: oyunun navigator.vibrate çağrıları telefonun titreşim motoruna gider
  var C=window.Capacitor,son=0;
  if(!C||!C.nativePromise)return;
  // Puan, rekor ve ayarların uygulamadaki kopyası: iOS yer açmak için sayfanın kaydını silerse açılışta geri gelir
  var ON='voltaj.',sonY='',topla=function(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i),v;if(k.indexOf(ON)===0&&(v=localStorage.getItem(k))!==null&&v.length<20000)o[k]=v}return o};
  var yedekle=function(){try{var o=topla(),t=JSON.stringify(o);if(t===sonY||!o[ON+'ad']&&!o[ON+'xp'])return;sonY=t;C.nativePromise('Preferences','set',{key:'yedek',value:t}).catch(function(){sonY=''})}catch(e){}};
  try{if(!localStorage.getItem(ON+'ad')&&!localStorage.getItem(ON+'xp')&&!sessionStorage.getItem('geri'))C.nativePromise('Preferences','get',{key:'yedek'}).then(function(r){
    if(!r||!r.value||localStorage.getItem(ON+'ad'))return;var o=JSON.parse(r.value),k;for(k in o)if(k.indexOf(ON)===0)localStorage.setItem(k,o[k]);sessionStorage.setItem('geri','1');location.reload()}).catch(function(){})}catch(e){}
  document.addEventListener('visibilitychange',function(){if(document.hidden)yedekle()});setInterval(function(){if(!document.body.classList.contains('yaris'))yedekle()},15000);
  var vur=function(ms){C.nativePromise('Haptics','impact',{style:ms<20?'LIGHT':ms<45?'MEDIUM':'HEAVY'}).catch(function(){})};
  var titre=function(p){
    var l=[].concat(p),t=0,simdi=Date.now();
    if(!l[0]||simdi-son<30)return true;son=simdi;
    for(var i=0;i<l.length&&i<8;i++){if(i%2===0&&l[i]>0)(function(ms,b){b?setTimeout(function(){vur(ms)},b):vur(ms)})(l[i],t);t+=l[i]}
    return true};
  try{Object.defineProperty(navigator,'vibrate',{value:titre,configurable:true})}catch(e){}
})();
