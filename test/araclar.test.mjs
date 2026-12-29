// Araç dosyası: her gövde tekerleklerinin üstünde durur, direksiyon tavanın altında kalır, arazi araçlarının eklenen parçaları yerindedir
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {MeshoptDecoder as D} from 'three/examples/jsm/libs/meshopt_decoder.module.js';import {CARS} from '../src/sim.js';
await D.ready;const U=x=>new Uint8Array(x.buffer);
const oku=f=>{const b=fs.readFileSync(new URL('../public/v/'+f,import.meta.url)),n=b.readUInt32LE(0),H=JSON.parse(b.subarray(8,8+n)),o=8+n+(4-(8+n)%4)%4;return{H,kutu:(m,g,l)=>{const k=[[9,9,9],[-9,-9,-9]];for(const h of H.L)if(h.m===m&&h.g===g&&h.l===l){const P=new Int16Array(h.v*4);D.decodeVertexBuffer(U(P),h.v,8,b.subarray(o+h.p[0],o+h.p[0]+h.p[1]));for(let i=0;i<h.v;i++)for(let q=0;q<3;q++){const x=P[i*4+q]/1e4+(q===1&&h.d||0);k[0][q]=Math.min(k[0][q],x);k[1][q]=Math.max(k[1][q],x)}}return k}}};
const F=[oku('araclar0.bin'),oku('araclar.bin')];
test('her aracın gövdesi tekerlekleriyle uyumlu yükseklikte',()=>{assert.equal(F[0].H.meta.length,CARS.length);for(let l=0;l<3;l++)for(let m=0;m<CARS.length;m++){const f=F[l?1:0],M=f.H.meta[m],b=f.kutu(m,'paint',l),r=Math.max(...M.w.map(w=>w[2])),ad=CARS[m].name+' '+l;assert.ok(b[0][1]>r*.28,ad+' gövdesi yere yakın: '+b[0][1].toFixed(2));assert.ok(M.sw.t[1]<Math.max(b[1][1],f.kutu(m,'glass',l)[1][1]),ad+' direksiyonu tavandan çıkıyor')}});
test('arazi araçlarının tepe lambası, kafesi ve yükü yerinde',()=>{for(const[id,h]of[['dag',2.4],['cek',2.05],['yay',2.2],['dev',2.05]])for(let l=0;l<3;l++){const m=CARS.findIndex(c=>c.id===id),b=F[l?1:0].kutu(m,'det',l);assert.ok(b[1][1]>h,CARS[m].name+' '+l+': '+b[1][1].toFixed(2))}});

// Kenan 2026-12-29: nitro alevi her arabada gerçek egzozdan çıksın
test('her aracın egzoz ucu ölçülmüştür ve aracın içindedir',()=>{const s=fs.readFileSync(new URL('../src/cars.js',import.meta.url),'utf8'),E=Function('return '+s.match(/const EGZ=(\{.*?\});\n/)[1])();
 for(const c of CARS){assert.ok(E[c.id]&&E[c.id].length,c.id);for(const[x,y,z,r]of E[c.id])assert.ok(x>0&&x<1&&y>.1&&y<2.8&&z<1.2&&z>-3&&r>.01&&r<.1,c.id)}});
