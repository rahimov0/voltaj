// Yalnız benzetimci denemesinde (hazirla.mjs --dene): oyuna girer, yarışı başlatır, gördüğünü [DENE] satırlarıyla yazar.
(function(){
  var yaz=function(){console.log('[DENE] '+[].slice.call(arguments).map(function(x){return typeof x==='string'?x:JSON.stringify(x)}).join(' '))},B=function(ms){return new Promise(function(r){setTimeout(r,ms)})},$=function(i){return document.getElementById(i)};
  addEventListener('error',function(e){yaz('HATA',e.message||'dosya: '+(e.target&&(e.target.src||e.target.href)))},true);
  addEventListener('unhandledrejection',function(e){yaz('HATA söz',String(e.reason&&e.reason.message||e.reason))});
  var gorunur=function(i){var e=$(i);return!!e&&e.getClientRects().length>0},bekle=async function(ad,f,s){for(var t=0;t<s*4;t++){if(f()){yaz('tamam',ad,t/4+' sn');return true}await B(250)}yaz('HATA olmadı:',ad,document.body.className);return false};
  addEventListener('load',async function(){
    yaz('adres',location.href,'site',window.VOLTAJ_SITE);
    yaz('ortam',{guvenli:isSecureContext,sifre:!!(window.crypto&&crypto.subtle),kasa:typeof caches,paylas:!!navigator.share,titresim:String(navigator.vibrate).indexOf('native')<0,uyku:!!navigator.wakeLock,hareket:typeof DeviceMotionEvent,rtc:typeof RTCPeerConnection,ekran:innerWidth+'x'+innerHeight+'@'+devicePixelRatio});
    if(!await bekle('giriş',function(){return gorunur('kur')},20))return yaz('BİTTİ');
    $('ad').value='Deneme';$('kur').click();
    if(!await bekle('lobi',function(){return gorunur('go')},40))return yaz('BİTTİ');
    yaz('lobi',document.body.className);await B(4000);$('go').click();
    await bekle('yarış',function(){return document.body.classList.contains('yaris')||/(^| )yaris/.test(document.body.className)},120);
    var n=0,t0=performance.now();(function k(){n++;requestAnimationFrame(k)})();await B(12000);
    yaz('kare',Math.round(n/(performance.now()-t0)*1000)+' /sn',document.body.className);
    yaz('BİTTİ')});
})();
