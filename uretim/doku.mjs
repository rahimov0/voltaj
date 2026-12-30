// 7.32 denemesi: dokulu parça gelince çizilmeyecek üçgenler (ızgara çubukları ve düz levhalar, çizilmiş ekranlar) public/v/d/N.bin başlığına yazılır.
// Sıra: python3 -I uretim/doku.py <glb klasörü> public/v/d, sonra node uretim/doku.mjs. Araç dosyası (araclar0.bin) değişirse yeniden çalıştırılır.
import fs from 'fs';import {K,ac,coz} from './ag.mjs';
const F=ac(K+'/araclar0.bin',99),y=(a,b)=>Math.abs(a-b)<.012,PAR={0:{det:v=>v[2]>2.25&&(y(v[9],.26)&&v[10]>.98&&y(v[6],.083)&&v[1]>.33||y(v[9],.55)&&y(v[10],.2))||v[2]>2.03&&y(v[9],.45)&&y(v[10],.3),int:v=>v[2]>.3&&y(v[9],.6)&&v[10]<.01}};
for(const m in PAR){const f=K+'/d/'+m+'.bin',b=fs.readFileSync(f),n=b.readUInt32LE(0),H=JSON.parse(b.subarray(4,4+n));H.sil={};
 for(const g in PAR[m]){const o=coz(F,+m,g,0),R=[];for(let i=0;i<o.I.length;i+=3)if([0,1,2].every(k=>PAR[m][g](o.V[o.I[i+k]]))){const s=R[R.length-1];s&&s[0]+s[1]===i?s[1]+=3:R.push([i,3])}H.sil[g]=[o.I.length,R.flat()];console.log(m,g,'silinen üçgen',R.reduce((a,x)=>a+x[1]/3,0),'aralık',R.length)}
 const h=JSON.stringify(H),t=Buffer.from(h+' '.repeat((4-Buffer.byteLength(h)%4)%4)),q=Buffer.alloc(4);q.writeUInt32LE(t.length);fs.writeFileSync(f,Buffer.concat([q,t,b.subarray(4+n)]))}
