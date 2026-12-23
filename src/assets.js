import * as T from 'three';
// Dış dosyalar: araç ağı, dokular, ses bankası. Her biri bir kez yüklenir.
const base='v/',once={};
const bin=n=>once[n]=once[n]||fetch(base+n).then(r=>{if(!r.ok)throw Error(n+' '+r.status);return r.arrayBuffer()});
export const A={tex:{},car:null};
export function loadCar(){return once.car_=once.car_||bin('arac.bin').then(b=>{const n=new DataView(b).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,8,n))),o=8+n+(4-(8+n)%4)%4;A.car={};for(const h of H){const P=new Int16Array(b,o+h.p,h.v*3),p=new Float32Array(h.v*3);for(let i=0;i<p.length;i++)p[i]=P[i]/10000;const Q=new Int8Array(b,o+h.n,h.v*4),q=new Float32Array(h.v*3);for(let i=0;i<h.v;i++)for(let k=0;k<3;k++)q[i*3+k]=Q[i*4+k]/127;const C=new Uint8Array(b,o+h.c,h.v*4),c=new Float32Array(h.v*3);for(let i=0;i<h.v;i++)for(let k=0;k<3;k++)c[i*3+k]=(C[i*4+k]/255)**2;(A.car[h.g]=A.car[h.g]||[])[h.l]={p,n:q,c,i:new Uint16Array(b.slice(o+h.x,o+h.x+h.i*2))}}return A.car})}
export const loadSound=()=>bin('ses.bin');
const COL=['asfalt','beton','c0','c1','c2','c3','c4','c5','dukkan','cim','kaya'],DET=['asfalt_n','c0_n','c1_n','c2_n','c3_n','c4_n','c5_n','c0_o','c1_o','c2_o','c3_o','c4_o','c5_o','dukkan_o','dukkan_n','kaya_n'];
export function loadWorld(q,onp){const L=[...COL.map(n=>[n,'jpg',1]),['yaprak','png',1],['palmiye','png',1],...(q==='dusuk'?[]:DET.map(n=>[n,'jpg',0]))].filter(x=>!A.tex[x[0]]);let k=0;const ld=new T.TextureLoader();
 return Promise.all([loadCar(),...L.map(([n,e,c])=>new Promise((ok,no)=>ld.load(base+n+'.'+e,t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=c?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=q==='dusuk'?2:8;A.tex[n]=t;onp&&onp(++k/L.length);ok()},undefined,()=>no(Error(n)))))])}
