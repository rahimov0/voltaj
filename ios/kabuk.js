// iPhone uygulamasının kabuğu: web sayfasının telefonda yapamadığını uygulamaya bağlar. Oyun kodundan önce çalışır.
(function(){
  // davet linki ve QR uygulamanın iç adresini değil siteyi göstersin
  window.VOLTAJ_SITE='https://rahimov0.github.io/voltaj/';
  // uygulama TV ekranı olmaz
  var s=document.createElement('style');s.textContent='#tva,#b-tv{display:none!important}';document.head.appendChild(s);
  // Safari'de olmayan titreşim: oyunun navigator.vibrate çağrıları telefonun titreşim motoruna gider
  var C=window.Capacitor,son=0;
  if(!C||!C.nativePromise)return;
  var vur=function(ms){C.nativePromise('Haptics','impact',{style:ms<20?'LIGHT':ms<45?'MEDIUM':'HEAVY'}).catch(function(){})};
  var titre=function(p){
    var l=[].concat(p),t=0,simdi=Date.now();
    if(!l[0]||simdi-son<30)return true;son=simdi;
    for(var i=0;i<l.length&&i<8;i++){if(i%2===0&&l[i]>0)(function(ms,b){b?setTimeout(function(){vur(ms)},b):vur(ms)})(l[i],t);t+=l[i]}
    return true};
  try{Object.defineProperty(navigator,'vibrate',{value:titre,configurable:true})}catch(e){}
})();
