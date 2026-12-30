// Serbest gezinti: yarışsız dolaşma. Kenan 2026-12-28: "surekli yaris zorunda degilse sagasola geriye donebilecegimiz ... keyfe gore"
import test from 'node:test';import assert from 'node:assert/strict';
import {Sim,Remote,pack,tohum} from '../src/sim.js';import {TRACKS,T,L} from '../src/track.js';
const kur=pi=>new Sim([{id:'a',name:'A',car:TRACKS[pi].kar?2:1,col:0}],{bots:0,track:pi,gez:true,sinif:3});// karda dört çeker araç
// yolu gittiği yönde ortalayan basit sürücü
const izle=c=>{if(!c.tx)return 0;const y=c.tz0||1,a=Math.atan2(c.tx*y,c.tz*y)-c.h,e=(y*2.5-c.d)*y;return Math.max(-1,Math.min(1,-Math.atan2(Math.sin(a),Math.cos(a))*2.2+e*.06))};
const sur=(S,c,sn,g=1)=>{const E=[];for(let i=0;i<sn*60;i++){Object.assign(c.in,{g,b:0,st:izle(c)});S.step(1/60);E.push(...S.ev.map(e=>e.t));S.ev=[]}return E};
for(let pi=0;pi<TRACKS.length;pi++)test('gezinti: iki yöne de gidilir, yarış bitmez, hasar ve güç yok: '+TRACKS[pi].name,()=>{tohum(5);const S=kur(pi),c=S.cars[0];assert.equal(S.pads.length,0);
 S.step(0);assert.ok(isFinite(c.x+c.v),'ilk boş kare sayıları bozdu');const E=sur(S,c,14),s1=c.s;assert.ok(s1>(TRACKS[pi].kar?200:250),'ilerlemedi '+s1);S.use(c);assert.equal(c.tz0===-1||Math.cos(Math.atan2(c.tx,c.tz)-c.h)<0,true,'dönmedi');E.push(...sur(S,c,9));
 assert.ok(c.s<s1-80||c.s>s1+3000,'ters yönde gitmedi '+s1+' '+c.s);tohum();assert.ok(!S.over&&!c.done&&c.hp===c.spec.hp);for(const t of['fin','boom','hit','pick','lap'])assert.ok(!E.includes(t),t)});
test('gezinti: yolun ucu kapanmaz, öbür uçtan sürülür; haritadan seçilen yere konur, korna çalar',()=>{const pi=TRACKS.findIndex(t=>t.id==='susa'),S=kur(pi),c=S.cars[0];S.step(1/60);S.koy(c,T.bitis+100);let E=sur(S,c,9);assert.ok(E.includes('yolsonu'));assert.ok(c.s<T.bitis/2||c.s>L-111,'başa geçmedi '+c.s);assert.ok(c.v>10,'durdu');
 E=sur(S,c,6);assert.ok(c.s>30&&c.s<1000);S.koy(c,60,-1);E=sur(S,c,10);assert.ok(E.includes('yolsonu'));assert.ok(c.s>T.bitis-900&&c.s<T.bitis+190&&c.tz0===-1,'sona geçmedi '+c.s);
 S.koy(c,3000);assert.ok(Math.abs(c.s-3000)<1);S.t+=2;S.ev=[];assert.ok(S.use(c,true));assert.equal(S.ev[0].t,'korna');
 const R=new Remote(S.cars.map(c=>({car:c.car,col:c.col})),pi,1);R.push(pack(S),1000);assert.equal(R.pads.length,0);assert.ok(R.sample(1000))});

// Kenan 2026-12-29: "yol bi yerde kapali yani gidilmiyor daha fazla, donuste ayni"
for(const ad of['neon','ciftlik','susa','kapadokya','dubai','misir'])test('gezinti: ana yol baştan sona iki yönde de hiç durmadan sürülür: '+ad,()=>{tohum(3);const S=kur(TRACKS.findIndex(t=>t.id===ad)),c=S.cars[0],uz=T.bitis||L;S.step(1/60);
 for(const y of[1,-1]){S.koy(c,T.bitis?y>0?30:uz-10:50,y);S.ev=[];let yol=0,dur=0;for(let i=0;i<60*900&&yol<uz-60;i++){Object.assign(c.in,{g:c.v<24?1:0,b:c.v>30?1:0,st:izle(c)});const s=c.s;S.step(1/60);const d=(c.s-s)*y;if(Math.abs(d)<100)yol+=d;for(const e of S.ev)assert.ok(e.t!=='spawn',ad+' '+y+' yönünde '+Math.round(c.s)+' metrede takıldı');S.ev=[];dur=c.v<2?dur+1:0;assert.ok(dur<70,ad+' '+y+' yönünde '+Math.round(c.s)+' metrede durdu')}assert.ok(yol>=uz-60,'bitmedi')}tohum()});
