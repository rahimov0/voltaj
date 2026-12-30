// Gerçek tarayıcı denemesi: npm run build && npm run test:tarayici
// Playwright oyunun paketi değildir. Kurulu değilse: npm i --no-save playwright && npx playwright install chromium
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {execSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {agAraci} from './agaraci.mjs';

const yukle=()=>{try{return createRequire(import.meta.url)('playwright')}catch{return createRequire(execSync('npm root -g').toString().trim()+'/')('playwright')}};
const {chromium}=yukle(),DIST=fileURLToPath(new URL('../dist/',import.meta.url));
const TUR={html:'text/html',js:'text/javascript',jpg:'image/jpeg',png:'image/png'};
const s=http.createServer((q,r)=>{
  const f=path.join(DIST,path.normalize(decodeURIComponent(q.url.split('?')[0])));
  if(!f.startsWith(DIST)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':TUR[f.split('.').pop()]||'application/octet-stream'});fs.createReadStream(f).pipe(r);
});
await new Promise(r=>s.listen(0,r));
const U=`http://localhost:${s.address().port}/`;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
// Ağa çıkılmaz: aracı adresi bilerek kapalı bir kapıdır, tek kişilik oyun yine çalışmalıdır
const ARACI='mq=ws://localhost:9';

async function sayfa(yol,o,once,ag){
  const c=await b.newContext(o);if(ag)await ag.bagla(c);const p=await c.newPage(),hata=[];
  await c.addInitScript(()=>{Element.prototype.requestFullscreen=undefined;Element.prototype.webkitRequestFullscreen=undefined});
  if(once)await c.addInitScript(once);
  p.on('pageerror',e=>hata.push(e.message));
  p.on('response',r=>{if(r.url().startsWith(U)&&r.status()>=400&&!r.url().endsWith('favicon.ico'))hata.push(r.status()+' '+r.url())});
  await p.route(/googleapis|gstatic/,r=>r.abort());
  await p.goto(U+yol);
  return {c,p,hata};
}
const TEL={viewport:{width:844,height:390},isMobile:true,hasTouch:true};
let kotu=0;
// SADECE=lobide node test/tarayici.mjs: yalnız adında bu geçen denemeler
const dene=async(ad,f)=>{if(process.env.SADECE&&!ad.includes(process.env.SADECE))return;try{await f();console.log('✓ '+ad)}catch(e){kotu++;console.log('✗ '+ad+'\n  '+(e.stack||e))}};
const egimHazir=()=>{
  DeviceMotionEvent.requestPermission=async()=>'granted';
  window.DN=0;const a=window.addEventListener,k=window.removeEventListener,L=new Set();
  window.addEventListener=function(t,f,...r){if(t==='devicemotion'){L.add(f);DN=L.size}return a.call(this,t,f,...r)};
  window.removeEventListener=function(t,f,...r){if(t==='devicemotion'){L.delete(f);DN=L.size}return k.call(this,t,f,...r)};
  window.salla=(x,y)=>{const e=new Event('devicemotion');Object.defineProperty(e,'accelerationIncludingGravity',{value:{x,y,z:0}});window.dispatchEvent(e)};
};
const bas=(p,id)=>p.evaluate(i=>document.getElementById(i).click(),id),not=p=>p.textContent('#m-not');

await dene('telefonda tek başına yarış başlar ve ilerler, eksik dosya ve hata yok',async()=>{
  const {c,p,hata}=await sayfa('kol.html?'+ARACI,TEL);
  await p.fill('#ad','Deneme');await p.tap('#kur');
  await p.waitForFunction(()=>K.oda&&K.oda.ben.hz!==undefined,0,{timeout:90000});
  await p.tap('#go');await p.waitForFunction(()=>K.oda.mode==='yaris'&&K.W&&K.oda.sim.t>4,0,{timeout:90000});
  assert.ok(await p.evaluate(()=>K.oda.sim.cars[0].v>5),'araba ilerlemedi');
  // çözünürlük değişince çizilmiş kare silinmez: tuvalin boyu ancak bir sonraki çizimde değişir (yoksa ekrana siyah kare çıkıyordu)
  {const g=()=>p.evaluate(()=>document.getElementById('c').width),e=await p.evaluate(()=>{const c=document.getElementById('c'),w=c.width;K.W.qs*=.8;dispatchEvent(new Event('resize'));return[w,c.width]});assert.equal(e[0],e[1],'tuval çizim dışında boy değiştirdi');await p.waitForFunction(w=>document.getElementById('c').width<w,e[0]);assert.ok(await g()<e[0])}
  // grafik seçimi: seçilen seviye motora ulaşır ve saklanır
  const G=[];for(let i=0;i<4;i++){await bas(p,'m-gfx');G.push(await p.evaluate(()=>[document.getElementById('m-gfx').textContent.replace('Grafik: ',''),K.W.kd]))}
  assert.deepEqual(Object.fromEntries(G),{'yüksek':2,orta:1,'düşük':0,otomatik:2});
  assert.deepEqual(hata,[]);await c.close();
});

await dene('telefonda her boyda, dik ve yatay: hiçbir şey taşmaz, tuşlar birbirini kapatmaz, yarış dik de oynanır',async()=>{
  for(const [w,h] of [[320,568],[390,664],[430,932],[640,300],[667,331],[844,340]]){
    const {c,p,hata}=await sayfa('kol.html?'+ARACI,{...TEL,viewport:{width:w,height:h}}),boy=w+'x'+h;
    const tasma=async n=>assert.deepEqual(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth?[]:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&!e.closest('#oyun')).slice(-3).map(e=>e.id||e.className||e.textContent.slice(0,20))),[],boy+' '+n+' yana taşıyor');
    await tasma('giriş');await p.fill('#ad','Uzun İsimli');await p.tap('#kur');await p.waitForSelector('#go',{state:'visible'});
    for(const n of ['garaj','davet','yaris']){await p.tap(`[data-sek=${n}]`);await tasma(n)}
    // yarış ayarları kapalı gelir, tek dokunuşla açılır. Başlat düğmesi hiçbir ayarın ve haritanın üstünü örtmez
    assert.equal(await p.isVisible('#ayr'),false);await p.tap('#oz');await tasma('ayarlar');
    for(const s of ['[data-k="tur,1"]','#pistler button:last-child'])assert.ok(await p.evaluate(s=>{const e=document.querySelector(s);e.scrollIntoView({block:'end'});scrollBy(0,200);const r=e.getBoundingClientRect(),q=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return e===q||e.contains(q)},s),boy+' '+s+' dokunulamıyor');
    if(w===390||w===667){
      await p.waitForFunction(()=>K.oda.ben.hz!==undefined,0,{timeout:90000});await p.tap('#go');
      await p.waitForFunction(()=>K.oda.mode==='yaris'&&K.oda.sim.t>1,0,{timeout:90000});
      const ortulu=await p.evaluate(()=>['ates','arka','fren','elf','nitro','kam','geri','durd'].filter(i=>{const e=document.getElementById(i),r=e.getBoundingClientRect(),q=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return!(e===q||e.contains(q))||r.left<0||r.right>innerWidth||r.bottom>innerHeight||r.width<44}));
      assert.deepEqual(ortulu,[],boy+' örtülü ya da küçük tuş');
    }
    assert.deepEqual(hata,[]);await c.close();
  }
});

await dene('lobide ayar değişince ve garajda araç seçince sayfa yerinde kalır, ayarlar yalnız oyun durunca açılır',async()=>{
  const {c,p,hata}=await sayfa('kol.html?'+ARACI,{...TEL,viewport:{width:375,height:553}});
  await p.fill('#ad','A');await p.tap('#kur');await p.waitForSelector('#go',{state:'visible'});await p.tap('[data-sek=garaj]');
  const n=await p.evaluate(()=>document.querySelectorAll('.gc').length),son=await p.evaluate(()=>{scrollTo(0,220);return scrollY});assert.ok(son>100,'liste kaymıyor');
  for(let i=0;i<n;i++){await p.evaluate(i=>document.querySelectorAll('.gc')[i].click(),i);await p.waitForTimeout(40);assert.equal(await p.evaluate(()=>scrollY),son,i+'. araçta sayfa kaydı')}
  await p.waitForFunction(()=>K.oda.ben.hz!==undefined,0,{timeout:90000});await p.tap('#go');await p.waitForFunction(()=>K.oda.mode==='yaris'&&K.oda.sim.t>0,0,{timeout:90000});
  assert.equal(await p.isVisible('#kart'),false);await p.tap('#durd');await p.waitForSelector('#kart',{state:'visible'});
  const t=()=>p.evaluate(()=>K.oda.sim.t),t0=await t();await p.tap('#m-hassas');await p.waitForTimeout(300);assert.equal(await t(),t0,'ayar yapılırken yarış sürdü');
  await p.tap('#durp [data-durdur]');await p.waitForFunction(x=>K.oda.sim.t>x,t0);assert.equal(await p.isVisible('#kart'),false);
  assert.deepEqual(hata,[]);await c.close();
});

await dene('garajda asıl modelin dokuları orta ve yüksekte iner, düşükte hiç inmez',async()=>{
  for(const q of ['dusuk','orta','yuksek']){const {c,p,hata}=await sayfa('kol.html?gfx='+q+'&'+ARACI,TEL),I=[];p.on('request',r=>/\/v\/d\//.test(r.url())&&I.push(r.url()));
    await p.evaluate(q=>{localStorage.setItem('voltaj.telgfx',q);localStorage.setItem('voltaj.telayar',JSON.stringify({serbest:1}))},q);await p.reload();await p.fill('#ad','A');await p.click('#kur');await p.waitForSelector('#go',{state:'visible'});await p.click('[data-sek=garaj]');await p.evaluate(()=>K.gar.pick(0));
    await p.waitForFunction(()=>K.gar.cizdi&&K.gar.see===0&&K.gar.sr.g&&K.gar.sr.g.children.some(x=>x.name==='kl'),0,{timeout:45000});
    const var_=()=>p.evaluate(()=>{let n=0;K.gar.sr.g.traverse(x=>{if(x.name==='elmas'||x.name==='altigen'||x.name==='ekran')n++});return n});
    if(q==='dusuk'){await p.waitForTimeout(1500);assert.equal(I.length,0,'düşükte doku indi');assert.equal(await var_(),0)}else{await p.waitForFunction(()=>{let n=0;K.gar.sr.g.traverse(x=>{if(x.name==='elmas')n++});return n},0,{timeout:60000});assert.equal(await var_(),3)}
    if(process.env.RESIM)await p.screenshot({path:process.env.RESIM+'/doku-'+q+'.jpg',type:'jpeg',quality:88});assert.deepEqual(hata,[]);await c.close()}});
await dene('garajda araç elle çevrilir: parmak ve fareyle döner, bırakınca durur, iki parmak ve tekerlek yakınlaştırır',async()=>{
  for(const [ad,o] of [['telefon-dik',{...TEL,viewport:{width:390,height:760}}],['telefon-yatay',TEL],['bilgisayar',{viewport:{width:1280,height:720}}]]){
    const pc=ad==='bilgisayar',{c,p,hata}=await sayfa('kol.html?'+(pc?'pc&':'')+ARACI,o);
    await p.fill('#ad','A');await p.click('#kur');await p.waitForSelector('#go',{state:'visible'});await p.click('[data-sek=garaj]');
    await p.waitForFunction(()=>K.gar.cizdi&&K.gar.sr.g,0,{timeout:90000});
    const al=()=>p.evaluate(()=>{const s=K.gar.sr;return {a:s.a,e:s.e,z:s.z,y:scrollY,don:s.don}}),r=await p.locator('.gcv').boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2,g=Math.min(120,r.width/3);
    const cek=(t='.jpg')=>process.env.RESIM&&p.screenshot({path:process.env.RESIM+'/garaj-'+ad+t,quality:85,type:'jpeg'});
    const k0=await al();await p.waitForTimeout(400);assert.ok((await al()).a>k0.a,'dokunmadan önce dönmüyor');await cek('-1.jpg');
    const m=pc?null:await c.newCDPSession(p),dok=(t,...n)=>m.send('Input.dispatchTouchEvent',{type:t,touchPoints:n.map(([x,y],id)=>({x,y,id}))});
    const bas=()=>pc?p.mouse.move(x-g,y).then(()=>p.mouse.down()):dok('touchStart',[x-g,y]),git=(X,Y)=>pc?p.mouse.move(X,Y):dok('touchMove',[X,Y]),birak=()=>pc?p.mouse.up():dok('touchEnd');
    await bas();const a=await al();for(let i=1;i<=6;i++)await git(x-g+g*i/3,y+i*5);const b1=await al();
    assert.ok(b1.a<a.a-.5,ad+': sağa sürükleyince dönmedi '+JSON.stringify([a,b1]));assert.ok(b1.e>a.e+.05,ad+': aşağı sürükleyince üstten görünmedi');
    await p.waitForTimeout(250);await birak();const b2=await al();await p.waitForTimeout(500);const b3=await al();assert.equal(b3.a,b2.a,ad+': bırakınca durmadı');assert.equal(b3.y,k0.y,'sayfa kaydı');assert.equal(await p.locator('.gip').count(),0);
    if(pc){await p.mouse.wheel(0,-400)}else{await dok('touchStart',[x-20,y],[x+20,y]);await dok('touchMove',[x-60,y],[x+60,y]);await dok('touchEnd')}
    await p.waitForTimeout(100);assert.ok((await al()).z<.95,ad+': yakınlaşmadı');await cek('-2.jpg');
    await p.click('.gp.r');await p.waitForTimeout(200);assert.equal((await al()).a,b3.a,'araç değişince açı bozuldu');
    assert.deepEqual(hata,[]);await c.close();
  }
});
await dene('garajda renk değişince shader yeniden derlenmez, eski aracın geometrisi bırakılır, duran araç boşuna çizilmez',async()=>{
  const {c,p,hata}=await sayfa('kol.html?'+ARACI,TEL);
  await p.fill('#ad','A');await p.tap('#kur');await p.waitForSelector('#go',{state:'visible'});await p.tap('[data-sek=garaj]');
  await p.waitForFunction(()=>K.gar.cizdi&&K.gar.sr.g,0,{timeout:90000});
  const r=await p.evaluate(()=>{const s=K.gar.sr,o=JSON.parse(s.k.replace(/(true|false)+$/,'')),i=s.r.info,ciz=x=>{s.set({...o,...x});s.don=s.va=0;s.draw(0)},P=()=>i.programs.map(x=>x.id).join();
    ciz({col:1});const p0=P(),g0=i.memory.geometries;for(let n=2;n<8;n++)ciz({col:n,kap:n%6});const p1=P(),g1=i.memory.geometries;s.sonT=performance.now();const f=i.render.frame;for(let n=0;n<5;n++)s.draw(0);return{p0,p1,g0,g1,bos:i.render.frame-f}});
  assert.equal(r.p1,r.p0,'shader yeniden derlendi');assert.equal(r.g1,r.g0,'geometri birikti');assert.equal(r.bos,0,'duran araç yeniden çizildi');
  for(let i=0;i<4;i++){await p.click('.gp.r');await p.waitForTimeout(1500)}
  // tek araç, yansısı, iki tekeri ve zemin en çok 20 kadar parçadır
  {const n=await p.evaluate(()=>K.gar.sr.r.info.memory.geometries);assert.ok(n<=22,'gezilen araçların geometrisi birikti: '+n)}
  assert.deepEqual(hata,[]);await c.close();
});
await dene('plaka garajda yazılır, araçta ve yarışta görünür, saklanır',async()=>{
  const {c,p,hata}=await sayfa('kol.html?'+ARACI,TEL);
  await p.fill('#ad','Deneme');await p.tap('#kur');await p.waitForFunction(()=>K.oda&&K.oda.ben.hz!==undefined,0,{timeout:90000});
  await p.evaluate(()=>{document.getElementById('a-ar').click();[...document.querySelectorAll('.gsg button')][1].click()});
  await p.click('.gpl');await p.keyboard.type('kenan 34!');assert.equal(await p.inputValue('.gpl'),'KENAN 34');await p.keyboard.press('Enter');
  assert.deepEqual(await p.evaluate(()=>[K.oda.ben.plk,JSON.parse(localStorage.getItem('voltaj.gorunum')).plk]),['KENAN 34','KENAN 34']);
  await bas(p,'go');await p.waitForFunction(()=>K.oda.mode==='yaris'&&K.W&&K.oda.sim.t>1,0,{timeout:90000});
  assert.deepEqual(await p.evaluate(()=>[K.W.cars.filter(x=>x.plk==='KENAN 34').length,K.W.cars.every(x=>x.plk),!!K.W.plkYok,K.W.plB.length>0]),[1,true,false,true]);
  assert.deepEqual(hata,[]);await c.close();
});

await dene('her aracın görünümü kendine kalır: araç ve harita değişince, yenilenince; kendi oyununda tek çıkış düğmesi lobiye döner',async()=>{
  const {c,p,hata}=await sayfa('kol.html?'+ARACI,TEL,()=>{localStorage['voltaj.xp']=localStorage['voltaj.xp']||'999999'}),hazir=()=>p.waitForFunction(()=>K.oda&&K.oda.ben.hz!==undefined&&K.net.joined,0,{timeout:90000});
  await p.fill('#ad','Deneme');await p.tap('#kur');await hazir();
  const boya=()=>p.evaluate(()=>{const b=o=>[o.car,o.col,o.kap,o.neon];return[b(K.oda.ben),b(K.P)]}),bas2=(k,i)=>p.evaluate(([k,i])=>[...document.querySelectorAll('.gsw button')].find(b=>b._k===k&&b._i===i).click(),[k,i]),sec=n=>p.evaluate(n=>K.gar.list.children[n].click(),n);
  await p.click('[data-sek=garaj]');await sec(0);const ilk1=(await sec(1),(await boya())[0]);await sec(0);
  await bas2('col',8);await bas2('neon',3);await p.evaluate(()=>document.querySelector('.gop button:last-child').click());
  const A=await boya();assert.deepEqual(A[0].slice(1),[8,1,3]);assert.deepEqual(A[0],A[1]);
  await sec(1);let B_=await boya();assert.deepEqual(B_,[ilk1,ilk1],'değişiklik öteki araca geçti');await bas2('col',5);B_=(await boya())[0];await sec(0);assert.deepEqual((await boya())[0],A[0]);
  // kilitli araca bakarken yapılan değişiklik seçili aracı bozmaz
  await p.evaluate(()=>{localStorage['voltaj.xp']='1';K.gar.draw()});const kl=await p.evaluate(()=>{const b=[...K.gar.list.children].find(b=>b.classList.contains('kl'));if(b)b.click();return!!b});{await bas2('col',4);assert.deepEqual((await boya())[0],A[0])}assert.ok(kl);await p.evaluate(()=>{localStorage['voltaj.xp']='999999';K.gar.draw()});
  // harita başka araç verirse o aracın kendi görünümü gelir, geri dönünce eskisi
  const pist=n=>p.evaluate(n=>document.getElementById('pistler').children[n].click(),n),n0=await p.evaluate(()=>K.oda.cfg.pist);let baska=0;
  for(let i=0;i<11;i++){await pist(i);const[o,q]=await boya();assert.deepEqual(o,q,'oda ile garaj ayrı düştü');const k=await p.evaluate(()=>{const x=K.gar.boya.al(K.oda.ben.car);return[x.col,x.kap,x.neon]});assert.deepEqual(o.slice(1),k);baska+=o[0]!==A[0][0]}
  assert.ok(baska>0);await pist(n0);assert.deepEqual((await boya())[0],A[0]);
  await p.reload();await hazir();assert.deepEqual((await boya())[0],A[0]);
  await bas(p,'go');await p.waitForFunction(()=>K.oda.mode==='yaris'&&K.W&&K.oda.sim.t>1,0,{timeout:90000});
  const gor=k=>p.evaluate(k=>[...document.querySelectorAll(k)].filter(b=>b.offsetWidth).map(b=>b.textContent),k);
  await bas(p,'durd');await p.waitForSelector('#durp [data-bitir]',{state:'visible'});if(process.env.RESIM)await p.screenshot({path:process.env.RESIM+'/dur.png'});assert.deepEqual(await gor('#durp .ik button'),['Fotoğraf','Yeniden başla','Oyundan çık']);
  await p.evaluate(()=>document.querySelector('[data-durdur="0"]').click());
  await p.evaluate(()=>{const s=K.oda.sim;s.t=100;for(const c of s.cars)s.finis(c)});await p.waitForFunction(()=>document.body.classList.contains('son'),0,{timeout:60000});
  if(process.env.RESIM)await p.screenshot({path:process.env.RESIM+'/son.png',fullPage:true});const D=await gor('#son-b button');assert.ok(D.includes('Oyundan çık')&&!D.includes('Oyundan ayrıl')&&!D.includes('Lobiye dön'),D.join());
  await bas(p,'k-lobi');await p.waitForFunction(()=>document.body.classList.contains('lobi')&&K.oda.mode==='lobi');
  assert.deepEqual(hata,[]);await c.close();
});
await dene('arkadaş odasında iki oyuncunun rengi ayrı kalır, konuşma döngüye girmez, arkadaşta Oyundan ayrıl durur',async()=>{
  const ag=agAraci(),M='mq='+encodeURIComponent(ag.adres)+'&nortc',W={timeout:40000},ad=i=>`localStorage['voltaj.ad']='${i}'`;
  const a=await sayfa('kol.html?'+M,TEL,ad('Ali'),ag);await a.p.tap('#kur');await a.p.waitForFunction(()=>K.oda&&K.oda.net.fp,0,W);
  const c=await sayfa('kol.html?'+M+'#'+await a.p.evaluate(()=>K.oda.room+'.0.'+K.oda.net.fp),TEL,ad('Can'),ag);await a.p.waitForFunction(()=>K.oda.canli().length===2,0,W);
  await a.p.evaluate(()=>{window.HI=0;const o=K.oda,e=o.al.bind(o);o.al=(p,m)=>{if(m.t==='hi')HI++;return e(p,m)}});
  for(let i=0;i<11;i++){await a.p.evaluate(i=>document.getElementById('pistler').children[i].click(),i);await a.p.waitForTimeout(150)}await a.p.waitForTimeout(1500);
  const r=await a.p.evaluate(()=>[HI,...K.oda.pl.map(p=>[p.car,p.col])]),q=await c.p.evaluate(()=>[K.P.car,K.P.col]);assert.ok(r[0]<=22,'çok mesaj: '+r[0]);assert.notEqual(r[1][1],r[2][1]);assert.deepEqual(q,r[2]);
  assert.equal(await c.p.evaluate(()=>getComputedStyle(document.querySelector('#son [data-ayril]')).display!=='none'),true);assert.deepEqual([...a.hata,...c.hata],[]);await a.c.close();await c.c.close();
});
await dene('davet linki ve TV adresi: sitede sayfanın kendisi, uygulama kabuğunda verilen site adresi',async()=>{
  const ag=agAraci(),M='mq='+encodeURIComponent(ag.adres)+'&nortc',ad="localStorage['voltaj.ad']='Ali';navigator.share=async o=>{window.PAY=o.url};";
  for(const [once,link,tv] of [[ad,U+'kol.html',U.replace(/^http:\/\/|\/$/g,'')],[ad+"window.VOLTAJ_SITE='https://ornek.test/oyun/'",'https://ornek.test/oyun/kol.html','ornek.test/oyun']]){
    const {c,p,hata}=await sayfa('kol.html?'+M,TEL,once,ag);await p.tap('#kur');await p.waitForFunction(()=>window.K&&K.oda&&K.oda.net.fp,0,{timeout:40000});
    await p.waitForFunction(()=>{document.getElementById('dv-g').click();return /#\w{6}\.0\../.test(window.PAY||'')},0,{timeout:20000});
    assert.equal((await p.evaluate(()=>PAY)).split('?')[0],link);assert.equal(await p.textContent('#tv-adr'),tv);assert.deepEqual(hata,[]);await c.close();
  }
});
await dene('modlar arasında link açmadan geçilir: telefon, TV, arkadaş; yenilenen ve kapanıp açılan ekran aynı odada sürer',async()=>{
  const ag=agAraci(),M='mq='+encodeURIComponent(ag.adres)+'&nortc',ad=i=>`localStorage['voltaj.ad']='${i}'`,W={timeout:40000};
  const mod=(q,m)=>q.p.waitForFunction(m=>document.body.classList.contains('lobi')&&document.getElementById('s-davet').dataset.suren===m,m,W);
  const git=async(q,m,kod)=>{await q.p.evaluate(m=>{document.querySelector('[data-sek=davet]').click();document.querySelector(`[data-m=${m}]`).click()},m);if(kod){await q.p.fill('#b-kod',kod);await q.p.tap('#b-bag')}else await q.p.tap('#b-kendi')};
  const tvAc=async p=>{await p.waitForFunction(()=>window.V&&document.getElementById('kod').textContent.length===6,0,{timeout:90000});return p.textContent('#kod')},tvSayi=(p,n)=>p.waitForFunction(n=>V.players.filter(q=>q.on).length===n,n,W);
  const tv=await sayfa('index.html?tv&gfx=hafif&'+M,{viewport:{width:640,height:360}},null,ag),kod=await tvAc(tv.p);
  const a=await sayfa('kol.html?'+M,TEL,ad('Ali'),ag);await a.p.tap('#kur');await mod(a,'kendi');await a.p.waitForFunction(()=>K.oda.net.fp,0,W);const oda=await a.p.evaluate(()=>K.oda.room+'.0.'+K.oda.net.fp);
  // linki açan arkadaş doğrudan odaya girer; iki taraf da yenilense oda sürer
  const c=await sayfa('kol.html?'+M+'#'+oda,TEL,ad('Can'),ag);await mod(c,'ark');await c.p.reload();await mod(c,'ark');
  await a.p.reload();await mod(a,'kendi');assert.equal(await a.p.evaluate(()=>K.oda.room),oda.slice(0,6));await a.p.waitForFunction(()=>K.oda.canli().length===2,0,W);
  // yanlış kod içinde bulunulan oyunu bozmaz; kuran TV'ye geçince arkadaşı da gelir
  await git(a,'tv','ZZZZZZ');assert.ok(await a.p.evaluate(()=>!!K.oda&&K.oda.canli().length===2));await a.p.tap('#b-bag');
  await git(a,'tv',kod);await mod(a,'tv');await mod(c,'tv');await tvSayi(tv.p,2);
  await git(c,'kendi');await mod(c,'kendi');await tvSayi(tv.p,1);
  // TV kapanıp açılır: kod aynıdır, telefon kendiliğinden döner
  await tv.p.close();const t2=await tv.c.newPage();await t2.goto(U+'index.html?tv&gfx=hafif&'+M);assert.equal(await tvAc(t2),kod);await tvSayi(t2,1);
  // telefona dönüş, arkadaşa kodla geçiş, kuran çıkınca açıkta kalmama
  await git(a,'kendi');await mod(a,'kendi');await git(c,'ark',await a.p.evaluate(()=>K.oda.room));await mod(c,'ark');
  await a.p.evaluate(()=>{const e=document.querySelector('#s-davet [data-ayril]');e.click();e.click()});await a.p.waitForSelector('#sonb',{state:'visible'});await mod(c,'kendi');
  await a.p.tap('#sonb');await mod(a,'tv');
  assert.deepEqual([...a.hata,...c.hata,...tv.hata],[]);for(const q of [a,c,tv])await q.c.close();
});

await dene('son oyuna dön düğmesi yalnız o oyun hâlâ açıksa görünür',async()=>{
  const ag=agAraci(),M='mq='+encodeURIComponent(ag.adres)+'&nortc',ad=i=>`localStorage['voltaj.ad']='${i}'`,W={timeout:40000},gor=p=>p.evaluate(()=>getComputedStyle(document.getElementById('sonb')).display!=='none');
  const a=await sayfa('kol.html?'+M,TEL,ad('Ali'),ag);await a.p.tap('#kur');await a.p.waitForFunction(()=>K.oda&&K.oda.net&&K.oda.net.fp,0,W);const oda=await a.p.evaluate(()=>K.oda.room+'.0.'+K.oda.net.fp);
  const c=await sayfa('kol.html?'+M+'#'+oda,TEL,ad('Can'),ag);await c.p.waitForFunction(()=>document.body.classList.contains('lobi'),0,W);
  await c.p.evaluate(()=>{const e=document.querySelector('#s-davet [data-ayril]');e.click();e.click()});await c.p.waitForSelector('#sonb',{state:'visible'});
  // uygulama sonradan yeniden açıldı: arkadaşın oyunu sürüyorsa düğme gelir, soruyu soran oyuna katılmış sayılmaz
  const eskit=dk=>c.p.evaluate(dk=>{const s=JSON.parse(localStorage['voltaj.son']);s.t=Date.now()-dk*6e4;localStorage['voltaj.son']=JSON.stringify(s)},dk),yenile=()=>c.p.goto(U+'kol.html?'+M);
  await eskit(5);await yenile();await c.p.waitForSelector('#sonb',{state:'visible'});assert.equal(await a.p.evaluate(()=>K.oda.canli().length),1);
  // yarım saatten eskiyse oyun açık olsa da gelmez
  await eskit(31);await yenile();await c.p.waitForTimeout(2500);assert.equal(await gor(c.p),false);
  // arkadaş oyunu kapattı
  await eskit(5);await a.p.close();await yenile();await c.p.waitForTimeout(9000);assert.equal(await gor(c.p),false);
  assert.deepEqual([...a.hata,...c.hata],[]);for(const q of [a,c])await q.c.close();
});

await dene('eğim: dinleyici açılır, kapanınca kalkar, düz ayarı çalışır',async()=>{
  const {c,p,hata}=await sayfa('kol.html?'+ARACI,TEL,egimHazir);
  for(let i=0;i<3;i++){await bas(p,'m-egim');await p.evaluate(()=>salla(1,1));assert.equal(await p.evaluate(()=>DN),1);await bas(p,i%2?'y-tus':'y-kay');assert.equal(await p.evaluate(()=>DN),0)}
  await bas(p,'m-egim');
  const v=()=>p.evaluate(()=>{for(let i=0;i<40;i++)salla(3,3);return K.st.st});
  assert.ok(Math.abs(await v())>.2,'eğim direksiyonu çevirmedi');
  await bas(p,'m-duz');assert.ok(Math.abs(await v())<.05,'düz ayarı çalışmadı');
  assert.deepEqual(hata,[]);await c.close();
});

await dene('sabit sağ sol tuşları: seçim saklanır, basınca o yana döner, parmak kayınca öteki tuşa geçer, bırakınca ortalanır; her boyda ekrana sığar',async()=>{
  for(const [w,h] of [[844,390],[667,331],[390,844],[320,568]]){
    const {c,p,hata}=await sayfa('kol.html?'+ARACI,{...TEL,viewport:{width:w,height:h}},()=>{localStorage['voltaj.telgfx']='dusuk'});const boy=w+'x'+h;
    await bas(p,'y-tus');assert.equal(await p.evaluate(()=>localStorage['voltaj.yon']),'tus');await p.reload();assert.equal(await p.evaluate(()=>document.getElementById('dir').classList.contains('tusla')),true,'seçim saklanmadı');
    await bas(p,'kur');await p.waitForFunction(()=>K.oda&&K.oda.ben.hz!==undefined,0,{timeout:90000});await bas(p,'go');await p.waitForFunction(()=>K.oda.mode==='yaris'&&K.oda.sim.t>1,0,{timeout:90000});
    const R=await p.evaluate(()=>['sol','sag','fren','elf','nitro','arka','ates'].map(i=>{const r=document.getElementById(i).getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]}));
    for(const r of R)assert.ok(r[0]>=0&&r[2]<=w&&r[3]<=h&&r[2]-r[0]>=44,boy+' sığmıyor '+r);for(const a of R.slice(0,2))for(const b of R)if(a!==b)assert.ok(a[2]<=b[0]||b[2]<=a[0]||a[3]<=b[1]||b[3]<=a[1],boy+' tuşlar üst üste');
    const o=r=>[(r[0]+r[2])/2,(r[1]+r[3])/2],st=()=>p.evaluate(()=>K.st.st);await p.mouse.move(...o(R[0]));await p.mouse.down();await p.waitForFunction(()=>K.st.st===-1);await p.mouse.move(...o(R[1]));await p.waitForFunction(()=>K.st.st===1);await p.mouse.up();await p.waitForTimeout(80);assert.equal(await st(),0);
    if(process.env.RESIM){await p.screenshot({path:process.env.RESIM+w+'_tus.png'});await bas(p,'durd');await p.waitForTimeout(300);await p.screenshot({path:process.env.RESIM+w+'_ayar.png'})}
    assert.deepEqual(hata,[]);await c.close();
  }
});

await dene('eğim: izin verilmezse ya da algılayıcı yoksa dokunmatiğe döner ve nedenini yazar',async()=>{
  const a=await sayfa('kol.html?'+ARACI,TEL,()=>{DeviceMotionEvent.requestPermission=async()=>'denied'});
  await bas(a.p,'m-egim');await a.p.waitForTimeout(100);
  assert.match(await not(a.p),/izni verilmedi/);assert.equal(await a.p.evaluate(()=>K.P.tilt),false);await a.c.close();
  const d=await sayfa('kol.html?'+ARACI,TEL,egimHazir);
  await d.p.evaluate(()=>window.addEventListener('devicemotion',e=>e.isTrusted&&e.stopImmediatePropagation(),true));
  await bas(d.p,'m-egim');await d.p.waitForTimeout(1900);
  assert.match(await not(d.p),/cevap vermedi/);await d.c.close();
});

await dene('bilgisayarda her araçla, ses açıkken yarış çizilir',async()=>{
  const {c,p,hata}=await sayfa('index.html?tv&gfx=hafif&pist=4&'+ARACI,{viewport:{width:640,height:360}},()=>{localStorage['voltaj.kb']='{"car":12,"col":1}'});
  await p.waitForFunction(()=>window.V&&!document.getElementById('yuk'),0,{timeout:90000});
  await p.click('#klv');await p.click('#basla');await p.waitForFunction(()=>V.sim&&V.sim.t>.5&&V.aud.B,0,{timeout:90000});
  assert.equal(await p.evaluate(()=>V.sim.cars.find(c=>c.human).car),12);
  for(let i=0;i<26;i++){
    const n=await p.evaluate(i=>{V.sim.cars.find(c=>c.human).car=i;window.CZ=0;const w=V.world;if(!w.say0){w.say0=1;const d=w.draw;w.draw=function(...a){window.CZ++;return d.apply(this,a)}}return V.sim.t},i);
    await p.waitForFunction(n=>window.CZ>2&&V.sim.t>n,n,{timeout:20000});
  }
  assert.deepEqual(hata,[]);await c.close();
});

// Kenan 2026-12-29: "serbest mod sadece telefon icinmi ?webde degilmi", "bilgisayarda oynanacak gibi ... guncellemeleri oraya da yap"
await dene('bilgisayarda oyun sayfası açılır: klavyeyle yarış ve serbest gezinti, oyun kolu, durdurma',async()=>{
  const {c,p,hata}=await sayfa('index.html?'+ARACI,{viewport:{width:1280,height:720}},()=>{localStorage['voltaj.kb']='{"car":12,"col":3}';localStorage['voltaj.telgfx']='dusuk';window.KL=null;navigator.getGamepads=()=>[window.KL]});
  await p.waitForURL(/kol\.html/);assert.ok(await p.evaluate(()=>document.body.classList.contains('pc')));
  const bekle=(f,a)=>p.waitForFunction(f,a,{timeout:90000}),tasma=()=>p.evaluate(()=>[document.documentElement.scrollWidth<=innerWidth,[...document.querySelectorAll('button,a,input')].filter(e=>e.offsetParent&&e.getBoundingClientRect().right>innerWidth+1).map(e=>e.id)]);
  assert.deepEqual(await tasma(),[true,[]]);await p.fill('#ad','Deneme');await p.press('#ad','Enter');await bekle(()=>window.K&&K.oda&&K.oda.ben.hz!==undefined);
  // ok tuşları pisti değiştirir
  const pist=()=>p.evaluate(()=>K.oda.cfg.pist),a=await pist();await p.keyboard.press('ArrowRight');await bekle(a=>K.oda.cfg.pist===a+1,a);await p.keyboard.press('ArrowLeft');await bekle(a=>K.oda.cfg.pist===a,a);
  for(const s of['garaj','davet','yaris']){await p.click('[data-sek='+s+']');assert.deepEqual(await tasma(),[true,[]],s)}
  await p.click('[data-tur="1"]');await bekle(()=>K.oda.cfg.gez);await p.click('#pistler button:nth-child(5)');await bekle(()=>K.oda.cfg.pist===4&&K.oda.ben.hz===4);await p.click('#go');await bekle(()=>K.oda.mode==='yaris'&&K.W&&K.oda.sim.gez&&K.oda.sim.t>2.3);
  assert.equal(await p.locator('#gaz').isVisible(),false);assert.equal(await p.locator('#tusy').isVisible(),true);
  const ben=()=>p.evaluate(()=>{const c=K.oda.sim.cars.find(c=>c.human);return{v:c.v,h:c.h}});
  await new Promise(r=>setTimeout(r,500));assert.ok((await ben()).v<1,'gaza basılmadan yürüdü');
  await p.keyboard.down('ArrowUp');await bekle(()=>K.oda.sim.cars.find(c=>c.human).v>8);await p.keyboard.down('d');await bekle(()=>K.oda.sim.cars.find(c=>c.human).in.st>.5);await p.keyboard.up('d');await p.keyboard.up('ArrowUp');
  await bekle(()=>{const i=K.oda.sim.cars.find(c=>c.human).in;return!i.g&&!i.st});
  const h=(await ben()).h;await p.keyboard.press('t');await bekle(h=>Math.cos(K.oda.sim.cars.find(c=>c.human).h-h)<-.5,h);
  await p.keyboard.press('Escape');await bekle(()=>K.oda.dur);await p.keyboard.press('Escape');await bekle(()=>!K.oda.dur);
  // oyun kolu: RT gaz, sol çubuk direksiyon, Start durdurur
  const kol=(x,b)=>p.evaluate(([x,b])=>{KL={connected:true,axes:[x,0,0,0],buttons:Array.from({length:17},(_,i)=>({pressed:b.includes(i),value:b.includes(i)?1:0}))};dispatchEvent(new Event('gamepadconnected'))},[x,b]);
  await kol(-1,[7]);await bekle(()=>{const i=K.oda.sim.cars.find(c=>c.human).in;return i.g&&i.st<-.9});await kol(0,[]);await bekle(()=>{const i=K.oda.sim.cars.find(c=>c.human).in;return!i.g&&!i.st});await kol(0,[9]);await bekle(()=>K.oda.dur);await kol(0,[]);
  await p.click('[data-bitir]');await p.click('[data-bitir]');await bekle(()=>K.oda.mode==='lobi');await p.click('[data-tur="2"]');await bekle(()=>K.oda.cfg.trf&&!K.oda.cfg.gez&&document.querySelector('[data-tur="2"].on[aria-pressed=true]')&&document.getElementById('tr-a').offsetHeight>0);await p.click('#go');await bekle(()=>K.oda.mode==='yaris'&&K.oda.sim.trf&&K.oda.sim.t>1&&K.W.cars.filter(c=>c.g.visible).length>8&&document.getElementById('d-n').textContent==='/'+K.oda.sim.ny);
  await p.keyboard.press('Escape');await bekle(()=>document.body.classList.contains('durdu'));await p.click('[data-bitir]');await p.click('[data-bitir]');await bekle(()=>K.oda.mode==='lobi');await p.click('[data-tur="0"]');await bekle(()=>!K.oda.cfg.trf&&document.getElementById('tr-a').offsetHeight===0);await kol(0,[9]);await bekle(()=>K.oda.mode==='yaris'&&K.oda.sim.t>-3);await kol(0,[]);
  // Kenan 2026-12-29: Space drift, Enter ateş. 2026-12-30: Space fren değil el frenidir
  await bekle(()=>K.oda.sim.t>.3);await p.keyboard.down(' ');await p.keyboard.down('ArrowRight');await bekle(()=>{const i=K.oda.sim.cars.find(c=>c.human).in;return i.e&&!i.b&&i.st>.5});await p.keyboard.up(' ');await p.keyboard.up('ArrowRight');await bekle(()=>!K.oda.sim.cars.find(c=>c.human).in.e);
  await p.evaluate(()=>{K.oda.sim.cars.find(c=>c.human).slots=[{t:'kalkan',n:1}]});await p.keyboard.press('Enter');await bekle(()=>K.oda.sim.cars.find(c=>c.human).shield>0);assert.equal(await p.evaluate(()=>K.oda.sim.cars.find(c=>c.human).slots.length),0);assert.equal(await p.evaluate(()=>K.oda.dur),false);
  assert.deepEqual(hata,[]);await c.close();
});

await dene('yarış ne olduğunu söyler: ipucu, olay yazıları, geri tuşu, geri sayımla devam, yeniden başla, rekor ve sıradaki araç; ekran belleği gidince sahne yeniden kurulur',async()=>{
  const {c,p,hata}=await sayfa('kol.html?'+ARACI,TEL,()=>{localStorage['voltaj.telgfx']='dusuk'});const bekle=(f,a)=>p.waitForFunction(f,a,{timeout:60000}),yaz=i=>p.locator(i).textContent();
  await p.click('#kur');await bekle(()=>K.oda&&K.oda.ben.hz!==undefined);assert.equal(await p.evaluate(()=>K.oda.cfg.diff),'kolay','ilk kez oynayan kolayda başlar');await p.click('#go');await bekle(()=>K.oda.mode==='yaris'&&K.W&&K.oda.sim.t>1.4);await bekle(()=>document.getElementById('ipucu').className==='on');assert.match(await yaz('#ipucu'),/parmağını/);
  await p.evaluate(()=>{const s=K.oda.sim,c=s.cars.find(c=>c.human);s.ev.push({t:'near',c:c.n,n:40},{t:'hit',c:c.n,o:0,x:c.x,y:c.y,z:c.z,p:1})});await bekle(()=>/Yakın geçiş/.test(document.getElementById('akis').textContent)&&/seni vurdu/.test(document.getElementById('akis').textContent));
  await p.evaluate(()=>history.back());await bekle(()=>K.oda.dur);assert.equal(await p.locator('#dur-ad').textContent(),'','tek kişiyken durduranın adı yazılmaz');const t=await p.evaluate(()=>K.oda.sim.t);await p.click('.du [data-durdur="0"]');await bekle(()=>/^[123]$/.test(document.getElementById('soz').textContent));assert.ok(await p.evaluate(t=>K.oda.sim.t-t,t)<.2,'devam edince sayılmadan aktı');await bekle(t=>K.oda.sim.t>t+.2,t);
  await p.evaluate(()=>{window.W0=K.W;K.W.gl.getExtension('WEBGL_lose_context').loseContext()});await bekle(()=>K.oda.dur&&K.W&&K.W!==W0);
  await p.click('#d-yeni');await p.click('#d-yeni');await bekle(()=>K.oda.no===2&&K.oda.mode==='yaris'&&!K.oda.dur);
  await p.evaluate(()=>{const s=K.oda.sim;s.t=100;for(const c of s.cars)s.finis(c)});await bekle(()=>document.body.classList.contains('son'));assert.match(await yaz('#r-re'),/İlk süren kaydedildi: 1:40/);assert.match(await yaz('#r-ha'),/Sıradaki araç: /);assert.ok(await p.evaluate(()=>/^\{"0\.1\.3":\[100/.test(localStorage['voltaj.rekor'])));
  assert.deepEqual(hata,[]);await c.close();
});

await dene('TV sayfası açılır, kare kod çizilir, hata yok',async()=>{
  const {c,p,hata}=await sayfa('index.html?tv&gfx=hafif&'+ARACI,{viewport:{width:1280,height:720}});
  await p.waitForFunction(()=>window.V&&document.getElementById('kod').textContent.trim().length===6,0,{timeout:30000});
  assert.ok(await p.evaluate(()=>document.getElementById('qr').width>50));
  assert.deepEqual(hata,[]);await c.close();
});

await b.close();s.closeAllConnections();s.close();
process.exit(kotu?1:0);
