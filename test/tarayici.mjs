// Gerçek tarayıcı denemesi: npm run build && npm run test:tarayici
// Playwright oyunun paketi değildir. Kurulu değilse: npm i --no-save playwright && npx playwright install chromium
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {execSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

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

async function sayfa(yol,o,once){
  const c=await b.newContext(o),p=await c.newPage(),hata=[];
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
const dene=async(ad,f)=>{try{await f();console.log('✓ '+ad)}catch(e){kotu++;console.log('✗ '+ad+'\n  '+(e.stack||e))}};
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
  // grafik seçimi: seçilen seviye motora ulaşır ve saklanır
  const G=[];for(let i=0;i<4;i++){await bas(p,'m-gfx');G.push(await p.evaluate(()=>[document.getElementById('m-gfx').textContent.replace('Grafik: ',''),K.W.kd]))}
  assert.deepEqual(Object.fromEntries(G),{'yüksek':2,orta:1,'düşük':0,otomatik:1});
  assert.deepEqual(hata,[]);await c.close();
});

await dene('telefonda her boyda, dik ve yatay: hiçbir şey taşmaz, tuşlar birbirini kapatmaz, yarış dik de oynanır',async()=>{
  for(const [w,h] of [[320,568],[390,664],[430,932],[640,300],[667,331],[844,340]]){
    const {c,p,hata}=await sayfa('kol.html?'+ARACI,{...TEL,viewport:{width:w,height:h}}),boy=w+'x'+h;
    const tasma=async n=>assert.deepEqual(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth?[]:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&!e.closest('#pistler,#oyun')).slice(-3).map(e=>e.id||e.className||e.textContent.slice(0,20))),[],boy+' '+n+' yana taşıyor');
    await tasma('giriş');await p.fill('#ad','Uzun İsimli');await p.tap('#kur');await p.waitForSelector('#go',{state:'visible'});
    for(const n of ['garaj','davet','yaris']){await p.tap(`[data-sek=${n}]`);await tasma(n)}
    // başlat düğmesi hiçbir ayarın üstünü örtmez: en alttaki ayara kaydırınca dokunulabilir
    assert.ok(await p.evaluate(()=>{const e=document.querySelector('[data-k="tur,1"]');e.scrollIntoView({block:'end'});scrollBy(0,200);const r=e.getBoundingClientRect(),q=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return e===q}),boy+' tur ayarına dokunulamıyor');
    if(w===390||w===667){
      await p.waitForFunction(()=>K.oda.ben.hz!==undefined,0,{timeout:90000});await p.tap('#go');
      await p.waitForFunction(()=>K.oda.mode==='yaris'&&K.oda.sim.t>1,0,{timeout:90000});
      const ortulu=await p.evaluate(()=>['ates','arka','fren','nitro','kam','geri','ayar','durd'].filter(i=>{const e=document.getElementById(i),r=e.getBoundingClientRect(),q=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return!(e===q||e.contains(q))||r.left<0||r.right>innerWidth||r.bottom>innerHeight||r.width<44}));
      assert.deepEqual(ortulu,[],boy+' örtülü ya da küçük tuş');
    }
    assert.deepEqual(hata,[]);await c.close();
  }
});

await dene('eğim: dinleyici açılır, kapanınca kalkar, düz ayarı çalışır',async()=>{
  const {c,p,hata}=await sayfa('kol.html?'+ARACI,TEL,egimHazir);
  for(let i=0;i<3;i++){await bas(p,'m-egim');await p.evaluate(()=>salla(1,1));assert.equal(await p.evaluate(()=>DN),1);await bas(p,'m-egim');assert.equal(await p.evaluate(()=>DN),0)}
  await bas(p,'m-egim');
  const v=()=>p.evaluate(()=>{for(let i=0;i<40;i++)salla(3,3);return K.st.st});
  assert.ok(Math.abs(await v())>.2,'eğim direksiyonu çevirmedi');
  await bas(p,'m-duz');assert.ok(Math.abs(await v())<.05,'düz ayarı çalışmadı');
  assert.deepEqual(hata,[]);await c.close();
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
  const {c,p,hata}=await sayfa('index.html?tv&gfx=hafif&pist=5&'+ARACI,{viewport:{width:640,height:360}},()=>{localStorage['voltaj.kb']='{"car":12,"col":1}'});
  await p.waitForFunction(()=>window.V&&!document.getElementById('yuk'),0,{timeout:90000});
  await p.click('#klv');await p.click('#basla');await p.waitForFunction(()=>V.sim&&V.sim.t>.5&&V.aud.B,0,{timeout:90000});
  assert.equal(await p.evaluate(()=>V.sim.cars.find(c=>c.human).car),12);
  for(let i=0;i<26;i++){
    const n=await p.evaluate(i=>{V.sim.cars.find(c=>c.human).car=i;window.CZ=0;const w=V.world;if(!w.say0){w.say0=1;const d=w.draw;w.draw=function(...a){window.CZ++;return d.apply(this,a)}}return V.sim.t},i);
    await p.waitForFunction(n=>window.CZ>2&&V.sim.t>n,n,{timeout:20000});
  }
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
