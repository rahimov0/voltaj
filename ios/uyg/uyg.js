// iPhone uygulamasının kendi arayüzü. Web sayfasındaki çalışan düğmeler (kimlikleriyle) alınıp yeni ekranlara yerleştirilir;
// oyun kodu değişmez, düğmelerin işini yine kol.js yapar. Görünüş uyg.css içindedir ve yalnız html.uyg altında geçerlidir.
// Ekranlar: giriş, ana, harita, garaj, arkadas. Ayarlar ve durdurma #durp, sonuç #son, yükleme #yuke yalnız yeniden giydirilir.
(function(){
  var d=document,H=d.documentElement,B=d.body,kim={},$=function(i){return kim[i]||(kim[i]=d.getElementById(i))},q=function(s,k){return(k||d).querySelector(s)};
  if(!window.K||!K.gar||!$('kur'))return; // oyun açılmadıysa sade sayfa olduğu gibi kalsın
  // parçalar taşınırken sayfada olmayabilir: önceden bulunur
  'ad kur sonb hata no adim turb go bekle yukl pistler po-b ayr s-davet bilgi-m ayarb po-ad po-im po-uz po-sn oz-y'.split(' ').forEach($);
  var yap=function(ad,sinif,ic){var e=d.createElement(ad);if(sinif)e.className=sinif;if(ic)e.innerHTML=ic;return e};
  var dugme=function(sinif,ic,f){var b=yap('button',sinif,ic);b.type='button';b.addEventListener('click',f);return b};
  var svg=function(y){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+y+'</svg>'};
  var S={garaj:svg('<path d="M3 20V9l9-5 9 5v11"/><path d="M7 20v-7h10v7M7 16.5h10"/>'),ark:svg('<circle cx="9" cy="8" r="3.2"/><path d="M3 19c.4-3.6 2.8-5.4 6-5.4s5.6 1.8 6 5.4"/><circle cx="17" cy="9.5" r="2.4"/><path d="M17.5 14.2c2 .2 3.3 1.7 3.5 4"/>'),geri:svg('<path d="M14.5 5 8 12l6.5 7"/>'),yildirim:'<svg class="yld" viewBox="0 0 60 100" aria-hidden="true"><path d="M40 0 4 56h22L16 100 58 38H34z"/></svg>'};
  var ayar={oku:function(k){try{return localStorage.getItem('voltaj.'+k)}catch(e){return null}},yaz:function(k,v){try{localStorage.setItem('voltaj.'+k,v)}catch(e){}}};

  // ——— giriş: tam ekran resim, tek dokunuş. Ad yalnız ilk açılışta ya da istenince sorulur
  var giris=yap('div','','<div class="g-im"></div><div class="g-logo"><b>VOLTA<i>J</i>'+S.yildirim+'</b><span>ARABA YARIŞI</span></div>');giris.id='uy-giris';
  var adVar=function(){return!!(ayar.oku('ad')||'').trim()};
  var basla=dugme('g-bas','<span>BAŞLAMAK İÇİN DOKUN</span>',function(){adVar()?$('kur').click():adAc(true)});
  basla.id='uy-bas';
  var kart=yap('div','kart','<h2>Yarışçı adın</h2><p>Rakiplerin seni bu adla görecek.</p>');kart.id='uy-ad';
  $('ad').setAttribute('aria-label','Yarışçı adın');$('ad').setAttribute('enterkeyhint','done');$('ad').setAttribute('autocorrect','off');$('ad').setAttribute('spellcheck','false');
  var tamam=dugme('ana','KAYDET',function(){var a=$('ad').value.trim()||'Oyuncu';$('ad').value=a;K.P.name=a;ayar.yaz('ad',a);H.classList.remove('ad-acik');K.gar.on(K.P);yaz()});tamam.id='uy-adt';
  kart.append($('ad'),$('kur'),tamam);var ortu=yap('div');ortu.id='uy-ortu';ortu.append(kart);
  ortu.addEventListener('click',function(e){if(e.target===ortu)H.classList.remove('ad-acik')});
  // klavye açılınca kart yukarıda kalır, yazarken düğme görünür
  // klavyedeki bitti tuşu da oyuna başlatır
  $('ad').addEventListener('keydown',function(e){if(e.key==='Enter')(H.classList.contains('ad-ilk')?$('kur'):tamam).click()});
  var adAc=function(ilk){H.classList.toggle('ad-ilk',!!ilk);H.classList.add('ad-acik');$('ad').value=K.P.name||'';if(!$('ad').value)$('ad').focus()};
  $('kur').addEventListener('click',function(){H.classList.remove('ad-acik')});
  var alt=yap('div','g-alt');alt.append($('hata'),$('sonb'));giris.append(basla,alt);

  // ——— lobi
  var uy=yap('div');uy.id='uy';
  var sahne=yap('div');sahne.id='uy-sahne';var gv=q('#garaj .gv');sahne.append(gv);
  var manz=yap('div');manz.id='uy-manz';
  var ust=yap('div');ust.id='uy-ust';
  var geri=dugme('u-geri',S.geri,function(){ekran('ana')});geri.setAttribute('aria-label','Geri');geri.id='uy-geri';
  var bas=yap('h2');
  var kunye=dugme('u-ad','',function(){adAc(false)});kunye.setAttribute('aria-label','Adını değiştir');var kad=yap('span'),kpu=yap('small'),kyz=yap('span','u-yz');kyz.append(kad,kpu);kunye.append($('no'),kyz);
  ust.append(geri,bas,kunye);
  // sol kenar: başparmağın altındaki dikey menü
  var ray=yap('nav');ray.id='uy-ray';
  var ab=$('ayarb');ab.append(yap('span','','Ayarlar'));
  ray.append(dugme('',S.garaj+'<span>Garaj</span>',function(){ekran('garaj')}),dugme('',S.ark+'<span>Arkadaşlar</span>',function(){ekran('arkadas')}),ab);
  // sağ: ne oynanacağı, hangi harita, başlat
  var sag=yap('div');sag.id='uy-sag';
  var hk=dugme('u-hk','<img alt=""><span class="u-hy"><small>HARİTA</small><b></b><i></i></span><em>DEĞİŞTİR</em>',function(){if(B.classList.contains('kaptan'))ekran('harita')});
  hk.id='uy-hk';sag.append($('turb'),hk);
  var git=yap('div');git.id='uy-git';git.append($('yukl'),$('bekle'),$('go'));
  // harita ekranı: yana kayan büyük kartlar, altında yarış ayarları
  var har=yap('div');har.id='uy-harita';var ays=yap('div');ays.id='uy-ayar';
  while($('ayr').firstChild&&$('ayr').firstChild!==$('pistler'))ays.append($('ayr').firstChild);
  har.append($('pistler'),$('po-b'),ays);
  // garaj paneli
  var gp=yap('div');gp.id='uy-garaj';var gst=q('#garaj .gst');gp.append($('garaj'));sahne.append(gst);
  var ark=yap('div');ark.id='uy-ark';ark.append($('s-davet'));
  uy.append(sahne,manz,ust,ray,sag,har,gp,ark,git,$('bilgi-m'));
  B.insertBefore(uy,$('oyun'));B.insertBefore(giris,uy);B.insertBefore(ortu,$('kopma'));
  q('[data-m=kendi] .yt').textContent='Bu telefonda';q('[data-m=ark]').textContent='Arkadaşa katıl';q('#md-ark p').textContent='Arkadaşın oyununda Arkadaşlar (sitede Bağlan) sayfasını açsın. Oradaki kodu yaz.';
  // haklar ve teşekkür yazısı ayarların altında durur
  var emk=q('details.emk');if(emk){emk.append(' · Yazı tipi: Kanit, Cadson Demak, SIL OFL 1.1');$('kart').append(emk)}
  // müzik düğmesi (film.js)
  if(window.MUZ){var mz=dugme('','<small>Müzik</small><b></b>',function(){MUZ.degis();mzy()}),mzy=function(){q('b',mz).textContent=['kapalı','kısık','orta','yüksek'][MUZ.duzey]};mzy();$('m-ses').after(mz)}
  // plaka yazılırken panel başa döner ve araba arkasını gösterir
  if(K.gar.pl)K.gar.pl.addEventListener('focus',function(){$('garaj').scrollTop=0;var g=q('.gs');if(g)g.scrollTop=0;var s=K.gar.sr;if(s){s.don=0;s.va=0;s.a=Math.PI+.35}});
  K.gar.yerel=true; // araç dosyaları uygulamanın içinde: garajda en ayrıntılı hâli beklenir
  // büyük kartlara büyük resim
  [].forEach.call($('pistler').children,function(b){var u=b.style.backgroundImage;b.style.backgroundImage=u.replace('/k/','/')+','+u;b.append(yap('i'))});
  // yükleme ekranında ipucu
  var ip=yap('p');ip.id='uy-ip';$('yuke').lastElementChild.insertBefore(ip,$('yu-x'));
  var IP=['Nitroyu düz yola sakla, virajda boşa gider.','Virajda frene basılı tut, araba yan kayar.','Arkandan füze geliyorsa mayın bırak.','Rakibin hemen arkasında gidersen hızlanırsın.','Yarış bitirdikçe puan toplarsın, yeni araçlar açılır.'],ipn=Math.floor(Math.random()*IP.length);

  // ——— ekran değiştirme
  var AD={harita:'Harita ve yarış',garaj:'Garaj',arkadas:'Arkadaşlar'};
  function ekran(n){
    var e=uy.dataset.e;uy.dataset.e=n;bas.textContent=AD[n]||'';
    if(n!=='garaj'&&K.gar.see!==K.P.car){K.gar.see=K.P.car;K.gar.draw()}
    if(n==='arkadas'&&e!==n)q('[data-sek=davet]').onclick();
    // araç ana ekranda ve garajda canlı döner, öteki ekranlarda çizilmez
    B.dataset.s=n==='arkadas'?'davet':'garaj';
    if(K.gar.sr)K.gar.sr.z=n==='garaj'?1.12:1.25;if(lobide()&&(n==='ana'||n==='garaj'))K.gar.start();else K.gar.stop();
    if(n==='harita')setTimeout(ortala,0);if(n==='garaj')setTimeout(function(){var o=q('#garaj .gc.on');o&&o.scrollIntoView({block:'center'})},0);
    kaydir();
  }
  var lobide=function(){return B.classList.contains('lobi')};
  function ortala(){var o=q('#pistler .on'),p=$('pistler');if(o)p.scrollLeft=o.offsetLeft-p.clientWidth/2+o.offsetWidth/2}

  // ——— araç sahnesi: arkadaki ışık aracın renginden gelir, araç panelin olmadığı yere kayar
  var renk='';
  function hsl(c){var m=/(\d+)\D+(\d+)\D+(\d+)/.exec(c);if(!m)return[215,40];var r=m[1]/255,g=m[2]/255,b=m[3]/255,x=Math.max(r,g,b),n=Math.min(r,g,b),t=x-n,h=!t?215:x===r?(g-b)/t*60:x===g?(b-r)/t*60+120:(r-g)/t*60+240,l=(x+n)/2;return[(h+360)%360,t<.08?18:Math.min(78,100*t/(1-Math.abs(2*l-1)))]}
  function boya(){
    var o=q('.gsw .on',K.gar.sws[0]),c=o?getComputedStyle(o).backgroundColor:'';var sr=K.gar.sr;
    if(c===renk&&(!sr||sr.uy))return;renk=c;var a=hsl(c),k=function(s,l){return'hsl('+a[0]+','+a[1]*s+'%,'+l+'%)'};
    H.style.setProperty('--ren',k(1,52));H.style.setProperty('--ren-k',k(.8,15));
    if(!sr)return;sr.uy=1;var t=sr.s.background,v=t.image;t.dispose();v.width=1400;v.height=640;var g=v.getContext('2d'),w=1400,h=640,l=g.createLinearGradient(0,0,0,h);
    l.addColorStop(0,k(.7,7));l.addColorStop(.56,k(.85,25));l.addColorStop(.6,k(.7,11));l.addColorStop(1,k(.6,5));g.fillStyle=l;g.fillRect(0,0,w,h);
    // arkadaki eğik ışık panelleri
    var sek=function(x,e,al){var y=h*.575;g.beginPath();g.moveTo(x+e*.35+150,0);g.lineTo(x+e*1.35+150,0);g.lineTo(x+e,y);g.lineTo(x,y);g.closePath();var m=g.createLinearGradient(0,0,0,y);m.addColorStop(0,'hsla('+a[0]+','+a[1]+'%,60%,0)');m.addColorStop(1,'hsla('+a[0]+','+a[1]+'%,62%,'+al+')');g.fillStyle=m;g.fill()};
    [[60,120,.16],[230,40,.3],[330,190,.2],[590,60,.34],[700,230,.24],[990,50,.32],[1090,150,.16]].forEach(function(s){sek(s[0],s[1],s[2])});
    t.needsUpdate=true;sr.yer.material.color.set(k(.35,24));
  }
  function kaydir(){
    var sr=K.gar.sr;if(!sr)return;var w=sahne.clientWidth,h=sahne.clientHeight;if(!w||!h)return;
    var g=uy.dataset.e==='garaj',dx=g?w*.19:w*.118,dy=g?h*.02:h*.03;sr.cam.setViewOffset(w,h,Math.round(dx),Math.round(dy),w,h);
  }
  addEventListener('resize',function(){setTimeout(kaydir,60)});

  // ——— yazılar oyunun kendi alanlarından okunur
  var son='';
  function yaz(){
    var im=$('po-im').getAttribute('src')||'',gez=B.classList.contains('gezi');
    kad.textContent=$('adim').textContent||K.P.name;kpu.textContent=K.gar.xp().toLocaleString('tr')+' puan';
    if(im&&im!==son){son=im;q('img',hk).src=im;manz.style.backgroundImage='url("'+im+'")'}
    q('b',hk).textContent=$('po-ad').textContent;q('i',hk).textContent=$('oz-y').textContent||$('po-sn').textContent;
    hk.disabled=!B.classList.contains('kaptan');
    [].forEach.call($('pistler').children,function(b){var y=b.classList.contains('on')?(gez?'Serbest gezinti':$('po-uz').textContent):'';if(b.lastChild.textContent!==y)b.lastChild.textContent=y});
    // kullanılan araba ile yalnız bakılan (kilitli) araba karışmasın
    [].forEach.call(K.gar.list.children,function(b){b.classList.toggle('sec',b._i===K.P.car)});
    boya();if(K.gar.sr&&!K.gar.sr.uk){K.gar.sr.uk=1;K.gar.sr.z=uy.dataset.e==='garaj'?1.12:1.25;kaydir()}
  }
  var bek=0,iste=function(){if(!bek)bek=requestAnimationFrame(function(){bek=0;yaz()})};
  [$('ustb'),$('pisto'),$('kaptan'),$('turb'),$('pistler'),$('garaj'),$('lobi')].forEach(function(e){new MutationObserver(iste).observe(e,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','src','style']})});
  var srB=setInterval(function(){if(K.gar.sr){yaz();clearInterval(srB)}},150);
  // lobiye her gelişte ana ekran açılır
  var once='';
  new MutationObserver(function(){var n=B.className.split(' ')[0];if(B.classList.contains('yukler')&&!ip.dataset.a){ip.dataset.a=1;ip.textContent=IP[ipn++%IP.length]}if(!B.classList.contains('yukler'))delete ip.dataset.a;
    if(n===once){iste();return}once=n;H.classList.remove('ad-acik');if(n==='lobi')ekran('ana');else if(n!=='giris'){K.gar.stop();var sr=K.gar.sr;if(sr&&n==='yaris'){sr.w=0;sr.r.setSize(2,2,false)}} /* yarışta garajın tam ekran çizim belleği boşalır, dönünce kendiliğinden kurulur */ if(n==='giris')$('ad').value=K.P.name||'';iste()}).observe(B,{attributes:true,attributeFilter:['class']});
  // harita kartına dokununca ortaya gelsin
  $('pistler').addEventListener('click',function(e){var b=e.target.closest('button');if(b)b.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})});

  H.classList.add('uyg');once=B.className.split(' ')[0];uy.dataset.e='ana';if(once==='lobi')ekran('ana');yaz();
  setTimeout(function(){H.classList.add('hazir')},60);
})();
