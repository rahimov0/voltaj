import * as T from 'three';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
// Dış dosyalar: araç ağı, dokular, ses bankası. Her biri bir kez yüklenir.
const base='v/',once={};
/* global VOLTAJ_SURUM */
// yap.mjs derlerken yazar: {dosya:[özet, sıkıştırılmış kopya var mı]}
const SUR=typeof VOLTAJ_SURUM==='undefined'?{}:VOLTAJ_SURUM;
export const adres=n=>base+n+(SUR[n]?'?s='+SUR[n][0]:'');
const bin=n=>once[n]=once[n]||al(n,()=>{}).catch(e=>{delete once[n];throw e});
export const A={tex:{},car:null};
// Araç dosyası: modellerin 5 çizim grubu × 3 detay seviyesi, meshopt ile sıkıştırılmış. hi: en ayrıntılı seviye de yüklensin
const ekli=(a,b)=>{const o={},n=a.p.length/3;for(const k of['p','n','c','r']){o[k]=new a[k].constructor(a[k].length+b[k].length);o[k].set(a[k]);o[k].set(b[k],a[k].length)}o.i=new(n+b.p.length/3>65535?Uint32Array:Uint16Array)(a.i.length+b.i.length);o.i.set(a.i);b.i.forEach((x,k)=>{o.i[a.i.length+k]=x+n});return o};
const parse=b=>MeshoptDecoder.ready.then(()=>{const n=new DataView(b).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,8,n))),o=8+n+(4-(8+n)%4)%4,D=MeshoptDecoder,src=x=>new Uint8Array(b,o+x[0],x[1]);A.car=A.car||{meta:H.meta,m:H.meta.map(()=>({}))};
 for(const h of H.L){const P=new Int16Array(h.v*4),N=new Int8Array(h.v*4),C=new Uint8Array(h.v*4),I=h.v>65535?new Uint32Array(h.i):new Uint16Array(h.i),U=x=>new Uint8Array(x.buffer);D.decodeVertexBuffer(U(P),h.v,8,src(h.p));D.decodeVertexBuffer(U(N),h.v,4,src(h.n));D.decodeVertexBuffer(C,h.v,4,src(h.c));D.decodeIndexBuffer(U(I),h.i,h.v>65535?4:2,src(h.x));
  const p=new Float32Array(h.v*3),q=new Float32Array(h.v*3),c=new Float32Array(h.v*4),r=new Uint8Array(h.v*4);for(let i=0;i<h.v;i++){for(let k=0;k<3;k++){p[i*3+k]=P[i*4+k]/10000;q[i*3+k]=N[i*4+k]/127;c[i*4+k]=(C[i*4+k]/255)**2}c[i*4+3]=C[i*4+3]/255;r[i*4]=N[i*4+3]*2;r[i*4+1]=C[i*4+3]}
  if(h.d)for(let i=1;i<p.length;i+=3)p[i]+=h.d;
  // d: gövde bu kadar yükseltilir, e: eldekinin üstüne parça eklenir (arazi araçları, uretim/arazi.mjs)
  const M=A.car.m[h.m],K=M[h.g]=M[h.g]||[],y={p,n:q,c,r,i:I};K[h.l]=h.e?ekli(K[h.l],y):y}return A.car});
export const loadCar=(hi=true)=>{const a=once.car_=once.car_||bin('araclar.bin').then(parse);return hi?once.car0=once.car0||a.then(()=>bin('araclar0.bin')).then(parse):a};
export const loadSound=()=>bin('ses.bin');
export const loadMotor=id=>bin('m/'+id+'.bin');
const COL=['asfalt','beton','c0','c1','c2','c3','c4','c5','dukkan','cim','kaya'],DET=['asfalt_n','c0_n','c1_n','c2_n','c3_n','c4_n','c5_n','c0_o','c1_o','c2_o','c3_o','c4_o','c5_o','dukkan_o','dukkan_n','kaya_n'];
export function loadWorld(q,onp){const L=[...COL.map(n=>[n,'jpg',1]),['yaprak','png',1],['palmiye','png',1],['patlama','jpg',0],...(q==='dusuk'?[]:DET.filter(n=>q==='yuksek'||!/_n$/.test(n)).map(n=>[n,'jpg',0]))].filter(x=>!A.tex[x[0]]);let k=0;const ld=new T.TextureLoader();
 return Promise.all([loadCar(q!=='dusuk'),...L.map(([n,e,c])=>new Promise((ok,no)=>ld.load(adres(n+'.'+e),t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=c?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=q==='dusuk'?2:q==='orta'?4:8;A.tex[n]=t;onp&&onp(++k/L.length);ok()},undefined,()=>no(Error(n)))))])}

// hafif motorun dosyaları (public/v/h): ilerlemesi görünsün diye parça parça okunur
export const ilerleme={f:null};
const iste=(u,f)=>new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('GET',u);x.responseType='arraybuffer';x.onprogress=e=>{e.lengthComputable&&f(e.loaded/e.total)};x.onload=()=>x.status===200||x.status===0&&x.response?ok(x.response):no(Error(u+' '+x.status));x.onerror=()=>no(Error(u));x.send()});
// açabilen tarayıcı sıkıştırılmış kopyayı indirir (yaklaşık yarısı kadar), olmazsa aslını
function al(n,f){const s=SUR[n];if(s&&s[1]&&typeof DecompressionStream!=='undefined')return iste(base+n+'z?s='+s[0],f).then(b=>new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()).catch(()=>iste(adres(n),f));return iste(adres(n),f)}
// pistler büyüktür: bellekte yalnız son ikisi tutulur, eskisi gerekirse tarayıcının önbelleğinden gelir
const sonPist=[];
export const binH=n=>{if(/^p\d/.test(n)){const i=sonPist.indexOf(n);if(i>=0)sonPist.splice(i,1);sonPist.push(n);if(sonPist.length>2)delete once['h/'+sonPist.shift()]}return once['h/'+n]=once['h/'+n]||al('h/'+n+'.bin',u=>ilerleme.f&&ilerleme.f(n,u)).catch(e=>{delete once['h/'+n];throw e})};
