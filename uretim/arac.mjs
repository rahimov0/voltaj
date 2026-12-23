// 12 aracı oyun biçimine çevirir: malzemeler 5 çizim grubuna toplanır, 3 detay seviyesi üretilir, sayılar sıkıştırılır.
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {MeshoptSimplifier as S,MeshoptEncoder as E} from 'meshoptimizer';import fs from 'fs';import {execFileSync} from 'child_process';
await S.ready;await E.ready;const SRC=process.argv[2],OUT=process.argv[3];
const IDS=['grand-tourer','muscle-coupe','luxury-suv','rear-engine-sports-coupe','hot-hatchback','sport-sedan','boxy-off-roader','mid-engine-supercar','electric-fastback','executive-sedan','retro-city-car','luxury-limousine'];
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);
const DROP=/^(Damper|Spring|Pad|Bolt|Speaker|Pedal|Belt|Belt_Red|Carpet_Edge|Disc_Hat|Wiper_Arm)$/;
// doku ortalamaları (doğrusal)
const texMean=new Map();const mean=async t=>{const k=t.getName()+t.getByteLength?.();if(texMean.has(t))return texMean.get(t);const f='/tmp/_t.'+(t.getMimeType().includes('png')?'png':'jpg');fs.writeFileSync(f,t.getImage());const r=JSON.parse(execFileSync('python3',['-c',`
from PIL import Image;import numpy as np,json,sys
a=np.asarray(Image.open('${f}').convert('RGBA')).astype(float)/255;w=a[...,3:]+1e-6;c=np.where(a[...,:3]<=.04045,a[...,:3]/12.92,((a[...,:3]+.055)/1.055)**2.4);print(json.dumps(list((c*w).sum((0,1))/w.sum((0,1)))))`]).toString());texMean.set(t,r);return r};
const H=[],B=[];let off=0;const add=b0=>{const b=Buffer.from(b0.buffer,b0.byteOffset,b0.byteLength),pad=(4-b.length%4)%4;B.push(b,Buffer.alloc(pad));const o=off;off+=b.length+pad;return o};
const weld=o=>{const M=new Map(),r=[],P=[],N=[],C=[];const n=o.P.length/3;for(let i=0;i<n;i++){let k='';for(let j=0;j<3;j++)k+=Math.round(o.P[i*3+j]*3000)+',';for(let j=0;j<3;j++)k+=Math.round(o.N[i*3+j]*8)+',';for(let j=0;j<5;j++)k+=Math.round(o.C[i*5+j]*60)+',';let j=M.get(k);if(j===undefined){j=P.length/3;M.set(k,j);for(let q=0;q<3;q++){P.push(o.P[i*3+q]);N.push(o.N[i*3+q])}for(let q=0;q<5;q++)C.push(o.C[i*5+q])}r[i]=j}return{P:new Float32Array(P),N:new Float32Array(N),C:new Float32Array(C),I:new Uint32Array(o.I.map(i=>r[i]))}};
// seviye 2 (uzak) bu dosyada üretilmez: ardından uzak.mjs çalıştırılır
const T={paint:[10500,5200,0],det:[11000,4000,0],int:[4500,0,0],glass:[1100,600,0],hl:[300,170,0],tl:[300,200,0],sw:[600,0,0],w0:[2000,520,150]},EM=[.006,.03,.12],META=[];
let sum=[0,0,0];
for(const[ci,id]of IDS.entries()){const d=await io.read(`${SRC}/${id}.glb`),G={};const cnt={};for(const n of d.getRoot().listNodes())if(n.getName()==='Body')for(const p of n.getMesh().listPrimitives()){const m=p.getMaterial().getName();if(/^Paint_/.test(m))cnt[m]=(cnt[m]||0)+p.getIndices().getCount()}
 const MP=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0],meta={id,w:[],sw:null};const pts={hl:[],tl:[],ex:[]};let bb=[[9,9,9],[-9,-9,-9]],top=-9;
 for(const n of d.getRoot().listNodes()){const nm=n.getName(),mesh=n.getMesh();if(!mesh)continue;const w=n.getWorldMatrix(),t=n.getTranslation();if(/^Wheel_/.test(nm)){meta.w.push([nm,...t]);if(!/L$/.test(nm))continue}if(nm==='Steering_Wheel')meta.sw={t,r:n.getRotation()};
  const loc=/^Wheel_|Steering/.test(nm);
  for(const p of mesh.listPrimitives()){const mt=p.getMaterial(),m=mt.getName();if(DROP.test(m)&&!(loc&&m==='Disc_Hat'))continue;let c=mt.getBaseColorFactor(),r=mt.getRoughnessFactor(),me=mt.getMetallicFactor(),al=c[3];const bt=mt.getBaseColorTexture();if(bt&&!/^Mesh_/.test(m)){const q=await mean(bt);c=[c[0]*q[0],c[1]*q[1],c[2]*q[2]]}
   if(/^Mesh_/.test(m)){c=/Chrome/.test(m)?[.22,.23,.24]:[.012,.012,.014];me=/Chrome/.test(m)?.8:.3;r=.45}
   let g=m===MP?'paint':/^(Glass|Lens_Red|Lens$|Lens_Smoke|Lens_Dim|Glass_Dark)/.test(m)?'glass':/^(LED|Bulb)$/.test(m)?'hl':/^LED_Red$/.test(m)?'tl':/^(Seat|Trim|Skin|Carpet|Headliner|Screen|Dash|Wood|Tartan)/.test(m)?'int':'det';
   if(nm==='Steering_Wheel')g='sw';if(nm==='Wheel_FL')g='w0';if(nm==='Wheel_RL')continue;if(m==='Lens_Red'){c=[.34,.006,.008];al=.5;r=.06}
   if(/^Screens$/.test(m)){c=[.12,.16,.2]}
   const a=p.getAttribute('POSITION'),b=p.getAttribute('NORMAL'),v=[],o=G[g]=G[g]||{P:[],N:[],C:[],I:[]},base=o.P.length/3,rad=meta.w.length?t[1]:1;
   for(let i=0;i<a.getCount();i++){a.getElement(i,v);let q=loc?[...v]:[0,1,2].map(k=>w[k]*v[0]+w[4+k]*v[1]+w[8+k]*v[2]+w[12+k]);b.getElement(i,v);let nn=loc?[...v]:[0,1,2].map(k=>w[k]*v[0]+w[4+k]*v[1]+w[8+k]*v[2]);const l=Math.hypot(...nn)||1;
    if(g==='w0'||g==='w1')q=q.map(x=>x/t[1]);else if(!loc)for(let k=0;k<3;k++){bb[0][k]=Math.min(bb[0][k],q[k]);bb[1][k]=Math.max(bb[1][k],q[k])}
    if(pts[g]&&q[0]>.1&&q[1]<1.2)pts[g].push(q);if(m==='Exhaust'&&q[2]<-1.2)pts.ex.push(q);if(g==='glass'&&/^Glass$/.test(m))top=Math.max(top,q[1]);
    o.P.push(...q);o.N.push(...nn.map(x=>x/l));o.C.push(c[0],c[1],c[2],r,g==='glass'?al:me)}
   for(const i of p.getIndices().getArray())o.I.push(i+base)}}
 const cen=a=>{if(!a.length)return null;const s=[0,0,0];for(const q of a)for(let k=0;k<3;k++)s[k]+=q[k]/a.length;return s.map(x=>+x.toFixed(3))};
 meta.hl=cen(pts.hl);meta.tl=cen(pts.tl);{const z=Math.min(...pts.ex.map(q=>q[2])),e=pts.ex.filter(q=>q[2]<z+.05&&q[0]>=0);const c=cen(e);meta.ex=c&&[c[0],c[1],+z.toFixed(3)]}meta.bb=bb.map(a=>a.map(x=>+x.toFixed(3)));
 // kaput üstü: cam önünde orta hatta boya yüksekliği
 {const P=[...G.paint.P,...G.det.P];let hy=0;const z0=meta.w.find(q=>q[0]==='Wheel_FL')[3]-.1;for(let i=0;i<P.length;i+=3)if(Math.abs(P[i])<.35&&Math.abs(P[i+2]-z0)<.25&&P[i+1]<1.35)hy=Math.max(hy,P[i+1]);meta.hy=+hy.toFixed(3)}
 META.push(meta);
 for(const g in T){if(!G[g]){console.log('yok',id,g);continue}const o=weld(G[g]);[0,1,2].forEach(l=>{const t=T[g][l];if(!t)return;const n0=o.I.length/3;let idx=o.I;
   if(n0>t){const wa=[.25,.25,.25,.5,.5,.5,.1,.1];const at=new Float32Array(o.P.length/3*8);for(let i=0;i<at.length/8;i++){for(let k=0;k<3;k++)at[i*8+k]=o.N[i*3+k];for(let k=0;k<5;k++)at[i*8+3+k]=Math.sqrt(o.C[i*5+k])}
    const sc=/^w/.test(g)?3:1;let[a,e]=S.simplifyWithAttributes(o.I,o.P,3,at,8,wa,null,t*3,EM[l]*sc,l>0?['Prune']:[]);idx=a;if(idx.length/3>t*1.25){// kaba sadeleştirme yerine hatayı büyüt
      for(let q=2;idx.length/3>t*1.25&&q<40;q*=2)idx=S.simplifyWithAttributes(o.I,o.P,3,at,8,wa.map(x=>x/q),null,t*3,EM[l]*q,['Prune','Permissive'])[0]}}
   const mp=new Map(),P=[],N=[],C=[],I=[];for(const i of idx){let j=mp.get(i);if(j===undefined){j=mp.size;mp.set(i,j);for(let q=0;q<3;q++)P.push(Math.round(o.P[i*3+q]*10000));for(let q=0;q<3;q++)N.push(Math.round(o.N[i*3+q]*127));N.push(Math.round(o.C[i*5+3]*127));for(let q=0;q<3;q++)C.push(Math.round(Math.sqrt(Math.min(1,o.C[i*5+q]))*255));C.push(Math.round(o.C[i*5+4]*255))}I.push(j)}
   {const[rm,uq]=E.reorderMesh(Uint32Array.from(I),true,true);const P2=new Int16Array(uq*4),N2=new Int8Array(uq*4),C2=new Uint8Array(uq*4);for(let i=0;i<mp.size;i++){const j=rm[i];if(j>=uq)continue;for(let k=0;k<3;k++)P2[j*4+k]=P[i*3+k];for(let k=0;k<4;k++){N2[j*4+k]=N[i*4+k];C2[j*4+k]=C[i*4+k]}}const I2=Uint32Array.from(I,i=>rm[i]);
    const tri=E.reorderMesh?I2:I2;H.push({m:ci,g,l,v:uq,i:I.length,P:E.encodeVertexBuffer(new Uint8Array(P2.buffer),uq,8),N:E.encodeVertexBuffer(new Uint8Array(N2.buffer),uq,4),C:E.encodeVertexBuffer(new Uint8Array(C2.buffer),uq,4),X:E.encodeIndexBuffer(new Uint8Array((uq>65535?I2:Uint16Array.from(I2)).buffer),I.length,uq>65535?4:2)});sum[l]+=I.length/3*(g[0]==='w'?4:1);return}
   if(mp.size>65535)throw Error('çok köşe');sum[l]+=I.length/3*(g[0]==='w'?4:1);H.push({m:ci,g,l,v:mp.size,i:I.length,P:Int16Array.from(P),N:Int8Array.from(N),C:Uint8Array.from(C),X:Uint16Array.from(I)})})}
 console.log(id,H.filter(h=>h.m===ci).map(h=>h.g+h.l+':'+h.i/3).join(' '))}
const write=(f,hs)=>{off=0;B.length=0;const L=hs.map(h=>({m:h.m,g:h.g,l:h.l,v:h.v,i:h.i,p:[add(h.P),h.P.length],n:[add(h.N),h.N.length],c:[add(h.C),h.C.length],x:[add(h.X),h.X.length]}));const h=Buffer.from(JSON.stringify({meta:META,L}));const head=Buffer.alloc(8);head.writeUInt32LE(h.length,0);const pad=Buffer.alloc((4-(8+h.length)%4)%4);fs.writeFileSync(f,Buffer.concat([head,h,pad,...B]));console.log(f,fs.statSync(f).size)};
write(OUT+'/araclar.bin',H.filter(h=>h.l>0));write(OUT+'/araclar0.bin',H.filter(h=>h.l===0));console.log('ortalama üçgen',sum.map(x=>Math.round(x/12)));console.log(JSON.stringify(META[0]));console.log(META.map(m=>[m.id,m.bb,m.hl,m.tl,m.ex,m.hy].join(' ')).join('\n'));
