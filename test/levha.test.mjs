// Viraj okları yolun döndüğü yanı gösterir (2026-12-29'da beş haritada terstiler)
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import * as X from '../src/track.js';
for(const p of[3,4,5,6,7,8,9,10]){const no=X.TRACKS.findIndex((t,i)=>(t.dosya||'p'+i)==='p'+p);test('viraj okları doğru yanı gösterir: '+X.TRACKS[no].name,()=>{X.setTrack(no);const b=fs.readFileSync(new URL('../public/v/h/p'+p+'.bin',import.meta.url)),n=b.readUInt32LE(0),H=JSON.parse(b.subarray(4,4+n)),bas=4+n+(4-(4+n)%4)%4;let dog=0;const ters=[];
 for(const q of H.parc){if(H.tex[q.t].ad!=='ok')continue;const l=H.bl[q.b],[O,S]=H.bolge[q.z||0],P=i=>{const k=bas+l.v[0]+b.readUInt16LE(bas+l.i[0]+(q.o+i)*2)*16;return[b.readInt16LE(k)/32767*S[0]+O[0],b.readInt16LE(k+4)/32767*S[2]+O[2],b.readInt16LE(k+8)]};
  for(let i=0;i<q.n;i+=6){const V=[0,1,2,3,4,5].map(j=>P(i+j)).sort((a,c)=>a[2]-c[2]),a=V[0],c=V[5],o=X.project(a[0],a[1],-1,{});let k=0;for(let u=0;u<=20;u+=4)k+=X.K[X.idx(o.s+u)];(o.tx*(c[1]-a[1])-o.tz*(c[0]-a[0]))*k>0?dog++:ters.push(Math.round(o.s))}}
 assert.ok(dog>20,'ok sayısı '+dog);assert.ok(ters.length<=dog*.03,'ters duran oklar: '+ters)})}
