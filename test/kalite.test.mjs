import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
// Otomatik kalite (src/kol.js cozunurluk) sahte telefonlarda: kare süresi verilir, hangi kalitede durduğuna bakılır
const t=fs.readFileSync(new URL('../src/kol.js',import.meta.url),'utf8'),i=t.indexOf('let qY=0'),kod=t.slice(i,t.indexOf('\nasync function startView',i));
const kos=(f,tavan=16.7,oy=1,sn=60)=>{const W={qs:1,kd:2,kademe(k){this.kd=k}};let n=0;const c=new Function('W','tavan','say','let qA=0,qB=0,qR=0,qK=0;const enIyi=()=>1,basamak=()=>2,gfx=()=>"oto",layout=()=>say();'+kod+';return cozunurluk')(W,tavan,()=>n++);for(let s=0;s<sn;s++){const r=f(W,s);Array.isArray(r)?c(...r):c(r,oy)}return{...W,n,ms:f(W,60)}},v=x=>Math.ceil(x/16.67-.02)*16.67;
test('hızlı telefonda kalite hiç inmez',()=>{const r=kos(()=>16.7);assert.deepEqual([r.qs,r.kd,r.n],[1,2,0])});
test('telefon her şeyi 30 karede tutuyorsa (düşük güç modu) kalite düşük kalmaz',()=>{let r=kos(()=>33.4,33.3);assert.deepEqual([r.qs,r.kd,r.n],[1,2,0]);r=kos((W,s)=>s<5?16.7:33.4);assert.deepEqual([r.qs,r.kd],[1,2]);assert.ok(r.n<=5)});
test('gerçekten yavaş telefonda 60 kareye inilir ve ekran gidip gelmez',()=>{for(const f of[W=>v(20*W.qs**2*(1+W.kd*.05)+2),W=>v(43*W.qs**2*(1+W.kd*.1)+2),W=>v(12+W.kd*6+2*W.qs**2)]){const r=kos(f);assert.ok(r.ms<17,r.ms);assert.ok(r.n<=6,r.n+' boy değişimi')}});

test('yarışın ortasındaki kısa ya da uzun takılma kaliteyi düşük bırakmaz',()=>{for(const u of[1,3,10]){const r=kos((W,s)=>s>20&&s<=20+u?[30,14,16]:16.7,16.7,1,90);assert.deepEqual([r.qs,r.kd],[1,2],u+' ölçüm')}});
test('kaliteyi düşürmek hızlandırmıyorsa görüntü boşuna kötü kalmaz',()=>{const r=kos((W,s)=>s<20?16.7:[25+W.kd*.4,16,18]);assert.deepEqual([r.qs,r.kd],[1,2])});
test('ısınınca 30 kareye sabitlenen telefonda ayrıntı hiç en aza inmez',()=>{let az=2;const r=kos((W,s)=>{az=Math.min(az,W.kd);return s<20?16.7:[33.4,1,6]});assert.deepEqual([r.qs,r.kd,az],[1,2,2])});
