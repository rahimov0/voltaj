import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {MOTOR,patla} from '../src/motor.js';import {CARS} from '../src/sim.js';import {Audio3} from '../src/audio.js';
const D=1/60,sur=(id,P,rs=()=>.6)=>{const s={},c={in:{g:0,b:0},v:0,drift:0,dead:0,nitro:0},o=[];let t=0;for(const[n,g,v,ek]of P)for(let i=0;i<n;i++){Object.assign(c,{v,nitro:0,air:false,dead:0},ek);c.in.g=g;t+=D;const L=patla(s,c,MOTOR[id],D,1,rs);if(L)o.push([t,L])}return o};
test('gaz kesilince egzoz bir kez, kısa bir dizi hâlinde patlar',()=>{
  const o=sur('xez',[[90,1,24],[120,0,23]]).filter(([t])=>t>1.45);assert.equal(o.length,1);const L=o[0][1];assert.ok(L.length>=1&&L.length<=7,L.length);
  for(let i=1;i<L.length;i++)assert.ok(L[i].t-L[i-1].t>=.05&&L[i].t-L[i-1].t<.2);assert.ok(L.at(-1).t<1.2);for(const p of L)assert.ok(p.k>0&&p.k<=1)});
test('kısa kısa basmak, düşük hız, havada ya da patlamış araç patlatmaz',()=>{
  assert.equal(sur('xez',[[15,1,24],[15,0,24],[15,1,24],[15,0,24],[15,1,24],[15,0,24]]).length,0);
  assert.equal(sur('xez',[[90,1,6],[30,0,6]]).length,0);assert.equal(sur('xez',[[90,1,24,{dead:1}],[30,0,24,{dead:1}]]).length,0)});
test('art arda gaz kesmeler sürekli patırtıya dönmez',()=>{const P=[];for(let i=0;i<10;i++)P.push([34,1,24],[6,0,24]);assert.ok(sur('kor',P).filter(([,L])=>L[0].t===.05).length<=7)});
test('fren dokunuşu en çok iki kez patlatır ve 3 saniye yinelenmez: telefonda gaz kendiliğinden basılıdır',()=>{const F={in:{g:0,b:1}},P=[];for(let i=0;i<6;i++)P.push([40,1,24,{in:{g:0,b:0}}],[18,0,24,F]);for(const r of[0,.5,.99]){const o=sur('kor',P,()=>r);assert.ok(o.length>=1&&o.length<=3,o.length);for(const[,L]of o)assert.ok(L.length<=2)}});
test('elektrikli ve dizel araçta patlama yoktur, patlayan her aracın egzozu vardır',()=>{for(const id of['vol','dag','har','yay'])assert.equal(sur(id,[[90,1,24],[60,0,24]]).length,0,id);
  const src=fs.readFileSync(new URL('../src/cars.js',import.meta.url),'utf8');for(const c of CARS)if(MOTOR[c.id].pat)assert.ok(new RegExp('\\b'+c.id+':\\[\\[').test(src),c.id+' egzoz ucu')});
test('gerçek kayıtlı takımlarda gaz kesilmiş döngü de vardır',()=>{for(const s of new Set(Object.values(MOTOR).map(m=>m.s))){const b=fs.readFileSync(new URL('../public/v/m/'+s+'.bin',import.meta.url)),n=b.readUInt32LE(0),H=JSON.parse(b.subarray(8,8+n)),K=H.filter(h=>h.k[0]==='K');if(s[0]==='g')assert.ok(K.length>=3,s);for(const h of K)assert.ok(h.n>22050*2,s+h.k)}});
test('ses ve ateş aynı listeyi kullanır',()=>{assert.equal(typeof Audio3.prototype.patir,'function');const a=fs.readFileSync(new URL('../src/audio.js',import.meta.url),'utf8'),r=fs.readFileSync(new URL('../src/render.js',import.meta.url),'utf8');assert.ok(/c\.pt/.test(a)&&/c\.pt=L/.test(r))});
