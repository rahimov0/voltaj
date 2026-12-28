// Serbest gezinti: yarışsız dolaşma. Kenan 2026-12-28: "surekli yaris zorunda degilse sagasola geriye donebilecegimiz ... keyfe gore"
import test from 'node:test';import assert from 'node:assert/strict';
import {Sim,Remote,pack,tohum} from '../src/sim.js';import {TRACKS,T} from '../src/track.js';
const kur=pi=>new Sim([{id:'a',name:'A',car:1,col:0}],{bots:0,track:pi,gez:true,sinif:3});
// yolu gittiği yönde ortalayan basit sürücü
const izle=c=>{if(!c.tx)return 0;const y=c.tz0||1,a=Math.atan2(c.tx*y,c.tz*y)-c.h,e=(y*2.5-c.d)*y;return Math.max(-1,Math.min(1,-Math.atan2(Math.sin(a),Math.cos(a))*2.2+e*.06))};
const sur=(S,c,sn,g=1)=>{const E=[];for(let i=0;i<sn*60;i++){Object.assign(c.in,{g,b:0,st:izle(c)});S.step(1/60);E.push(...S.ev.map(e=>e.t));S.ev=[]}return E};
for(let pi=0;pi<TRACKS.length;pi++)test('gezinti: iki yöne de gidilir, yarış bitmez, hasar ve güç yok: '+TRACKS[pi].name,()=>{tohum(5);const S=kur(pi),c=S.cars[0];assert.equal(S.pads.length,0);
 S.step(0);assert.ok(isFinite(c.x+c.v),'ilk boş kare sayıları bozdu');const E=sur(S,c,14),s1=c.s;assert.ok(s1>250,'ilerlemedi '+s1);S.use(c);assert.equal(c.tz0===-1||Math.cos(Math.atan2(c.tx,c.tz)-c.h)<0,true,'dönmedi');E.push(...sur(S,c,9));
 assert.ok(c.s<s1-80||c.s>s1+3000,'ters yönde gitmedi '+s1+' '+c.s);tohum();assert.ok(!S.over&&!c.done&&c.hp===c.spec.hp);for(const t of['fin','boom','hit','pick','lap'])assert.ok(!E.includes(t),t)});
test('gezinti: yolun sonunda durur ama dönüp geri gidebilir, haritadan seçilen yere konur, korna çalar',()=>{const pi=TRACKS.findIndex(t=>t.id==='susa'),S=kur(pi),c=S.cars[0];S.step(1/60);S.koy(c,T.bitis+150);const E=sur(S,c,9);assert.ok(E.includes('yolsonu'));assert.ok(c.s<=T.bitis+231);S.t+=2;S.use(c);const s=c.s;sur(S,c,6);assert.ok(c.s<s-30,'geri gidemedi');
 S.koy(c,3000);assert.ok(Math.abs(c.s-3000)<1);S.t+=2;S.ev=[];assert.ok(S.use(c,true));assert.equal(S.ev[0].t,'korna');
 const R=new Remote(S.cars.map(c=>({car:c.car,col:c.col})),pi,1);R.push(pack(S),1000);assert.equal(R.pads.length,0);assert.ok(R.sample(1000))});
