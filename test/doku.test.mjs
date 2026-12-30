// asıl modelin dokuları (v/d): araç dosyası değişirse silinecek üçgen listesi eskir, garaj sessizce dokusuz kalır. Bu sınama onu yakalar
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {K,ac,coz} from '../uretim/ag.mjs';
test('dokulu araçların üçgen listesi araç dosyasıyla uyuşur ve dokuları vardır',()=>{const F=ac(K+'/araclar0.bin',99),kod=fs.readFileSync(new URL('../src/assets.js',import.meta.url),'utf8'),L=JSON.parse(kod.match(/DOKULU=(\[[^\]]*\])/)[1]);assert.ok(L.length);
 for(const m of L){const b=fs.readFileSync(`${K}/d/${m}.bin`),n=b.readUInt32LE(0),H=JSON.parse(b.subarray(4,4+n));let boy=4+n;for(const[g,v,x]of H.g){boy+=v*32+x*4;assert.ok(fs.existsSync(K+'/d/'+(g==='ekran'?H.e:g+'.png')),m+' '+g)}assert.equal(b.length,boy);
  for(const g in H.sil){const[u,R]=H.sil[g];assert.equal(coz(F,m,g,0).I.length,u,m+' '+g);for(let i=0;i<R.length;i+=2)assert.ok(R[i]%3===0&&R[i+1]%3===0&&R[i]+R[i+1]<=u)}}});
