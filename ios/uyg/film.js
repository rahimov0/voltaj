// Uygulamanın açılış filmi ve kendi müziği. Oyun kodu arkada yüklenirken çalışır, sayfanın ilk öğesidir.
// Müzik: 6,857 sn'lik gerilim, sonra vuruş. Film tam vuruşta biter, giriş ekranı parlayarak gelir. Menülerde vuruştan sonrası döner, yarışta susar.
// Dokununca film atlanır. Ayarlardaki müzik düğmesi MUZ.degis'i çağırır (uyg.js).
(function(){
  var VUR=6.857,SON=68.571,d=document,H=d.documentElement,B=d.body,AC=window.AudioContext||window.webkitAudioContext;
  // ses düzeyi: 0 kapalı, 1 kısık, 2 orta, 3 yüksek
  var KAT=[0,.5,1,1.45],oku=function(){try{var m=localStorage.getItem('voltaj.muzik');return m===null||!KAT.hasOwnProperty(+m)?2:+m}catch(e){return 2}};
  var kisik=function(){try{return localStorage.getItem('voltaj.telses')==='0'}catch(e){return false}}; // ayarlardaki ses düğmesi müziği de susturur
  d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#m-ses'))setTimeout(function(){M.ayarla(.2)},0)});
  var az=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  // açılış filmi müzik ayarından bağımsızdır: müzik kapalıyken de film ve vuruş duyulur, sonra susar. Yalnız ayarlardaki ses düğmesi onu da susturur
  var M=window.MUZ={x:null,buf:null,s:null,duzey:oku(),film:false,acilis:true,
    // nerede ne kadar duyulur: film tam, giriş yüksek, menü geride, yarışta yok
    ses:function(){if(d.hidden||kisik())return 0;if(this.film||this.acilis&&!this.duzey&&B.classList.contains('giris'))return Math.min(1,.9*Math.max(1,KAT[this.duzey]));if(!this.duzey)return 0;var c=B.classList,v=c.contains('yaris')?0:c.contains('giris')?.7:c.contains('son')?.3:.38;return Math.min(1,v*KAT[this.duzey])},
    // müziğin şu an olması gereken yeri: film sürerken filmin saniyesi, sonra vuruş
    yer:function(){return this.film?v.currentTime:VUR},
    ayarla:function(sn){var x=this.x,g=this.g,t=this,h;if(!x)return;h=this.ses();clearTimeout(this.z);
      if(h)uyandir();if(h&&!this.s)return this.bak();if(!this.s)return;
      var n=x.currentTime,q=g.gain.value;g.gain.cancelScheduledValues(0);g.gain.setValueAtTime(q,n);g.gain.linearRampToValueAtTime(h,n+(sn||.6));this.son=n+(sn||.6);
      if(!h)this.z=setTimeout(function(){if(!t.ses())t.dur()},(sn||.6)*1000+120)},
    dur:function(){if(this.s){try{this.s.stop()}catch(e){}this.s.disconnect();this.s=null}this.g.gain.cancelScheduledValues(0);this.g.gain.value=0},
    cal:function(yer){var x=this.x;if(!x||!this.buf||x.state!=='running')return;if(this.s)try{this.s.stop();this.s.disconnect()}catch(e){}
      var s=this.s=x.createBufferSource();s.buffer=this.buf;s.loop=true;s.loopStart=VUR;s.loopEnd=SON;s.connect(this.g);s.start(0,yer);this.t0=x.currentTime-yer;this.ayarla(this.film?.03:.5)},
    // bekçi: müzik duyulması gereken yerde ses gerçekten çalışıyor mu. Telefon sesi geç açarsa ya da müzik geç hazır olursa filmin tam o anından başlar
    bak:function(){var x=this.x,h=this.ses();if(!x||d.hidden)return;if(x.state!=='running'){if(h||x.oyunda)uyandir();return}
      if(!h||!this.buf)return;if(!this.s)return this.cal(this.yer());
      if(this.film&&Math.abs(x.currentTime-this.t0-v.currentTime)>.18&&!v.paused)return this.cal(v.currentTime);
      if(x.currentTime>this.son+.4&&Math.abs(this.g.gain.value-h)>.04)this.ayarla(.3)},
    degis:function(){this.duzey=(this.duzey+3)%4;try{localStorage.setItem('voltaj.muzik',this.duzey)}catch(e){}this.ayarla(.25)}};
  var uyandir=function(){var x=M.x;if(x&&x.state!=='running'&&x.state!=='closed')try{var p=x.resume();p&&p.then&&p.then(function(){M.bak()},function(){})}catch(e){}};
  var sesHazir=new Promise(function(ok){
    if(!AC)return ok();
    try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
    try{var x=M.x=new AC(),g=M.g=x.createGain();g.gain.value=0;g.connect(x.destination);x.addEventListener('statechange',function(){M.bak()});
      // Oyun da aynı ses bağlamını kullanır: iPhone'da iki bağlam birbirinin sesini kesebiliyor. Bu yüzden bağlam yarışta durdurulmaz, yalnız müzik susar
      var ORTAK=function(){x.oyunda=true;return x};window.AudioContext=ORTAK;if(window.webkitAudioContext)window.webkitAudioContext=ORTAK;
      fetch('uyg/ses/tema.m4a').then(function(r){return r.arrayBuffer()}).then(function(b){return new Promise(function(e,h){x.decodeAudioData(b,e,h)})}).then(function(b){M.buf=b;ok()}).catch(function(){ok()});
    }catch(e){M.x=null;ok()}});
  // telefon görüşmesi ya da başka bir uygulama sesi kestiyse ilk dokunuşta sürer
  ['touchend','click'].forEach(function(n){d.addEventListener(n,function(){uyandir()},{capture:true,passive:true})});
  d.addEventListener('visibilitychange',function(){if(d.hidden){M.ayarla(.1);setTimeout(function(){if(d.hidden&&M.x)M.x.suspend().catch(function(){})},250)}else{uyandir();M.ayarla(.4)}});
  setInterval(function(){M.bak()},300);
  var sb='';new MutationObserver(function(){var c=B.className;if(c!==sb){sb=c;if(c.indexOf('giris')!==0)M.acilis=false;if(!M.film)M.ayarla(B.classList.contains('yaris')?1.2:.8)}}).observe(B,{attributes:true,attributeFilter:['class']});

  var F=d.createElement('div'),v=d.createElement('video'),gec=d.createElement('button'),bitti=false,basladi=false;
  F.id='uy-film';v.muted=v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.disablePictureInPicture=true;v.setAttribute('aria-hidden','true');
  gec.type='button';gec.textContent='GEÇ';F.append(v,gec);H.classList.add('film');B.insertBefore(F,B.firstChild);
  var bitir=function(){
    if(bitti)return;bitti=true;M.film=false;if(!basladi)M.acilis=false;
    // vuruş: müzik hangi noktadaysa vuruşa alınır. Film kendiliğinden bittiyse zaten oradadır
    var vur=function(){
      if(!H.classList.contains('uyg')&&vur.n++<60)return void setTimeout(vur,100); // arayüz hazır değilse son kare durur
      if(!M.s||vur.n>1||F.atla||az)M.cal(VUR);else M.ayarla(1.5); // müzik henüz hazır değilse bekçi başlatır
      H.classList.remove('film');H.classList.add('vurus');setTimeout(function(){M.acilis=false;M.ayarla(1.8)},3200);v.pause();F.classList.add('bit');setTimeout(function(){v.removeAttribute('src');v.load();F.remove()},700);setTimeout(function(){H.classList.remove('vurus')},2400)};
    vur.n=0;vur()};
  F.addEventListener('click',function(e){e.stopPropagation();F.atla=1;bitir()});
  if(az||location.hash.length>1){bitir();return}
  v.addEventListener('ended',bitir);v.addEventListener('error',bitir);
  v.addEventListener('playing',function(){if(basladi||bitti)return;basladi=true;M.film=true;F.classList.add('oynar');M.bak();setTimeout(bitir,9500)});
  // müzik açılsın diye en çok 2,2 sn beklenir, sonra film başlar; müzik yetişince filmin o anından girer
  var acik=new Promise(function(ok){var n=0,f=function(){if(!M.x||!M.ses()||M.x.state==='running'||n++>18)return ok();uyandir();setTimeout(f,100)};sesHazir.then(f)});
  var hazir=new Promise(function(ok){v.addEventListener('canplaythrough',ok,{once:true});setTimeout(ok,1500)});
  Promise.all([hazir,Promise.race([acik,new Promise(function(ok){setTimeout(ok,2200)})])]).then(function(){if(bitti)return;var p=v.play();p&&p.catch(bitir)});
  setTimeout(function(){if(!basladi)bitir()},6000);
  v.src='uyg/film.mp4';
})();
