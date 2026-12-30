// Yaşayan sokak: trafik kendi şeridinde akar, insanlar kaldırımda kalır ve hızlı araçtan kaçar.
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {Sim,tohum,gunluk,CARS} from '../src/sim.js';import * as X from '../src/track.js';import {Canli,govdeAl,KUME} from '../src/canli.js';
const ang=a=>Math.atan2(Math.sin(a),Math.cos(a));
const suruyor=(S,c,v)=>{const y=c.tz0||1,a=ang(Math.atan2((c.tx||0)*y,(c.tz||1)*y)-c.h);c.in.st=Math.max(-1,Math.min(1,-a*2.2+(-y-c.d)*y*.06));c.in.g=c.v<v?1:0};
for(const no of [0,3,4,6,7,8,9,10])test('trafik kendi şeridinde akar, yol boşalmaz: '+X.TRACKS[no].name,()=>{
  tohum(7);const S=new Sim([{id:'a',name:'A',car:4,col:0}],{bots:0,track:no,gez:true,trafik:8}),c=S.cars[0],N=S.cars.filter(o=>o.npc);assert.equal(N.length,8);
  let n=0,sol=0,duran=0,uzak=0;for(let i=0;i<70*60;i++){suruyor(S,c,17);S.step(1/60);S.ev=[];if(i<300)continue;for(const o of N){n++;assert.ok(Number.isFinite(o.x+o.y+o.z+o.v+o.h));if(no!==3&&!X.TRACKS[no].tekyon&&o.d*o.yN<0)sol++;/* İstanbul ve Dubai'de bütün şeritler gidiştir */if(o.v<.5)duran++;if(Math.hypot(o.x-c.x,o.z-c.z)>420)uzak++}}
  tohum();assert.ok(sol/n<.2,'sol şeritte: '+sol/n);assert.ok(duran/n<.3,'duran: '+duran/n);assert.ok(uzak/n<.05,'uzakta kalan: '+uzak/n);
  if(no===3||X.TRACKS[no].tekyon)assert.ok(N.every(o=>o.yN===1),'tek yönlü yolda karşıdan gelen var')});
test('öndeki duran araca çarpmadan durur, korna çalar',()=>{tohum(3);const S=new Sim([{id:'a',name:'A',car:4,col:0}],{bots:0,track:8,gez:true,trafik:1}),[c,o]=S.cars;
  S.koy(c,1200,1);S.koy(o,1140,1);o.yN=1;o.hN=14;o.vN=o.v=12;let k=0,en=99,car=0;for(let i=0;i<9*60;i++){c.in.g=c.in.st=0;S.step(1/60);for(const e of S.ev)if(e.t==='korna'&&e.c===o.n)k++;else if(e.t==='scrape'&&e.o>=0)car++;S.ev=[];en=Math.min(en,Math.hypot(o.x-c.x,o.z-c.z))}tohum();assert.ok(en>2.25,'yaklaştığı en az mesafe '+en);assert.ok(!car,'çarptı');assert.ok(o.s>1150);assert.ok(k>0||o.s>1206,'ne geçti ne korna çaldı')});
test('her haritanın gündelik araçları gerçekten var',()=>{for(const t of X.TRACKS)for(const i of gunluk(t.id))assert.ok(CARS[i],t.id)});
const oku=k=>{const b=fs.readFileSync('public/v/h/'+k+'.bin');return JSON.parse(b.toString('utf8',4,4+b.readUInt32LE(0)))};
for(const[no,dosya]of[[7,'p7'],[8,'p8']])test('insanlar kaldırımda yürür, yola inmez, hızlı araçtan kaçar: '+X.TRACKS[no].name,()=>{
  X.setTrack(no);const H=oku(dosya);assert.ok(H.insan.length>200);assert.ok(H.park.length>40);
  for(const p of H.park){const o=X.project(p[0],p[2],-1,{});assert.ok(Math.abs(o.d)>X.W[X.idx(o.s)]+.8,'park etmiş araç yolda: '+o.s)}
  const K=new Canli(H.insan),orta=H.insan[H.insan.length>>1],cp=[[orta[0],orta[2]]];let yurudu=0;const ilk=new Map();
  for(let i=0;i<60*30;i++){K.adim(1/30,cp,[],48,95);for(const p of K.L){assert.ok(Number.isFinite(p.x+p.y+p.z+p.h+p.f+p.a+p.kr+p.er));const w=X.W[X.idx(p.s)];assert.ok(Math.abs(p.d)>w+.05,'yola indi '+p.s.toFixed(0)+' '+(Math.abs(p.d)-w).toFixed(2));if(!ilk.has(p.i))ilk.set(p.i,p.s);if(Math.abs(p.s-ilk.get(p.i))>4)yurudu++}}
  assert.ok(yurudu>500,'kimse yürümüyor');
  // kişinin üstüne doğru hızlı araç
  const p=K.L.find(p=>(p.r[6]||0)>=.8&&Math.abs(p.d)-X.W[X.idx(p.s)]<2.4);assert.ok(p);const e=X.at(p.s,p.d),d0=Math.abs(p.d),h=e.h,car={x:e.x-Math.sin(h)*24,z:e.z-Math.cos(h)*24,h,v:22,s:0,d:0};let kacti=0;
  for(let i=0;i<36;i++){car.x+=Math.sin(h)*22/30;car.z+=Math.cos(h)*22/30;K.adim(1/30,[[p.x,p.z]],[car],48,95);if(p.kac>0)kacti=1}assert.ok(kacti,'araçtan kaçmadı');assert.ok(Math.abs(p.d)>=d0-.05,'yola doğru kaçtı')});
// uretim/yasam.mjs'in kaldırım bulduğu haritalar
for(const[no,dosya,az]of[[0,'p0',400],[1,'p1',200],[2,'p2',100],[3,'p3',900],[4,'p4',200],[5,'p5',700],[6,'p6',150]])test('insanlar yolda durmaz, uçurumun kenarında yürümez: '+X.TRACKS[no].name,()=>{
  X.setTrack(no);const H=oku(dosya);assert.ok(H.insan.length>az,'kişi '+H.insan.length);const K=new Canli(H.insan),sec=[.1,.5,.9].map(u=>H.insan[Math.floor(H.insan.length*u)]);
  for(const orta of sec){for(let i=0;i<20*30;i++){K.adim(1/30,[[orta[0],orta[2]]],[],48,95);for(const p of K.L){assert.ok(Number.isFinite(p.x+p.y+p.z+p.h));const w=X.W[X.idx(p.s)];if(Math.abs(p.d)<=w+.05)assert.fail('yolda '+p.s.toFixed(0)+' '+(Math.abs(p.d)-w).toFixed(2))}}
   for(const p of K.L){const e=X.edgeDist(p.x,p.z);assert.ok(e>0,'başka yolun üstünde '+e)}}
  for(const r of H.insan){const o=X.project(r[0],r[2],-1,{});assert.ok(!X.ucurum(o.s,o.d<0?-1:1)||r[4]+r[5]===0,'uçurum kenarında yürüyor '+o.s)}});
test('insan gövdesi tek çizime sığar',()=>{for(const[az,sinir]of[[0,1400],[1,540]]){const g=govdeAl(az);assert.ok(g.v*KUME<65536);assert.ok(g.n/3<sinir,'üçgen '+g.n/3);let en=0;for(const i of g.ix)en=Math.max(en,i);assert.equal(en,g.v*KUME-1)}});
for(const[no,dosya,az]of[[7,'p7',800],[8,'p8',1500]])test('yan sokaklarda insan ve park etmiş araç vardır, yalnız gezintide: '+X.TRACKS[no].name,()=>{
  X.setTrack(no);const H=oku(dosya);assert.ok(H.yin.length>az,'kişi '+H.yin.length);assert.ok(H.ypark.length>80,'araç '+H.ypark.length);
  const K=new Canli(H.insan,H.yin,H.yan);assert.equal(K.nK,H.insan.length);const r=K.K[K.nK+(H.yin.length>>1)],cp=[[r[0],r[2]]];
  K.adim(.1,cp,[],48,60);assert.ok(K.L.every(p=>!p.y_),'yarışta yan sokakta insan var');K.gezi=1;K.sr=0;let yurudu=0;const ilk=new Map();
  for(let i=0;i<40*30;i++){K.adim(1/30,cp,[],48,60);for(const p of K.L){if(!p.y_)continue;assert.ok(Number.isFinite(p.x+p.y+p.z+p.h));assert.ok(p.s>=p.s0-p.r[4]-1&&p.s<=p.s0+p.r[5]+1,'sokağın ucunu geçti');const q=ilk.get(p.i);if(!q)ilk.set(p.i,[p.x,p.z]);else if(Math.hypot(p.x-q[0],p.z-q[1])>6)yurudu=1}}
  assert.ok(ilk.size>4,'sokak boş');assert.ok(yurudu,'kimse yürümüyor');
  // park etmiş araç sürülen şeridin içinde kalmaz: gövdesiyle şerit arasında aracın yarı genişliği kadar yer var
  let en=9;for(const a of H.ypark){let b=9;for(const q of H.yan)for(let i=1;i<q.length;i+=5){const d=Math.hypot(q[i]-a[0],q[i+2]-a[2]);if(d<9)b=Math.min(b,d-q[i+3])}en=Math.min(en,b)}assert.ok(en>1.5,'şeride çok yakın araç '+en)});
