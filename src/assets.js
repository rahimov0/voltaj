import * as T from 'three';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';import {gunzipSync} from 'three/examples/jsm/libs/fflate.module.js';import {indir} from './indir.js';import {paketMi,paketAc,paketAcar} from './paket.js';
// Dış dosyalar: araç ağı, dokular, ses bankası. Her biri bir kez yüklenir.
const base='v/',once={};
/* global VOLTAJ_SURUM */
// yap.mjs derlerken yazar: {dosya:[özet, küçük kopyanın boyu, küçük kopyanın özeti, aslının boyu]}
const SUR=typeof VOLTAJ_SURUM==='undefined'?{}:VOLTAJ_SURUM;
export const adres=n=>base+n+(SUR[n]?'?s='+SUR[n][0]:'');
const bin=n=>once[n]=once[n]||al(n,()=>{}).catch(e=>{delete once[n];throw e});
export const A={tex:{},car:null};
// Araç dosyası: modellerin 5 çizim grubu × 3 detay seviyesi, meshopt ile sıkıştırılmış. hi: en ayrıntılı seviye de yüklensin
const ekli=(a,b)=>{const o={},n=a.p.length/3;for(const k of['p','n','c','r']){o[k]=new a[k].constructor(a[k].length+b[k].length);o[k].set(a[k]);o[k].set(b[k],a[k].length)}o.i=new(n+b.p.length/3>65535?Uint32Array:Uint16Array)(a.i.length+b.i.length);o.i.set(a.i);b.i.forEach((x,k)=>{o.i[a.i.length+k]=x+n});return o};
const parse=b=>MeshoptDecoder.ready.then(()=>{const n=new DataView(b).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,8,n))),o=8+n+(4-(8+n)%4)%4,D=MeshoptDecoder,src=x=>new Uint8Array(b,o+x[0],x[1]);A.car=A.car||{meta:H.meta,m:H.meta.map(()=>({paint:[],w0:[]}))};
 for(const h of H.L){const P=new Int16Array(h.v*4),N=new Int8Array(h.v*4),C=new Uint8Array(h.v*4),I=h.v>65535?new Uint32Array(h.i):new Uint16Array(h.i),U=x=>new Uint8Array(x.buffer);D.decodeVertexBuffer(U(P),h.v,8,src(h.p));D.decodeVertexBuffer(U(N),h.v,4,src(h.n));D.decodeVertexBuffer(C,h.v,4,src(h.c));D.decodeIndexBuffer(U(I),h.i,h.v>65535?4:2,src(h.x));
  const p=new Float32Array(h.v*3),q=new Float32Array(h.v*3),c=new Float32Array(h.v*4),r=new Uint8Array(h.v*4);for(let i=0;i<h.v;i++){for(let k=0;k<3;k++){p[i*3+k]=P[i*4+k]/10000;q[i*3+k]=N[i*4+k]/127;c[i*4+k]=(C[i*4+k]/255)**2}c[i*4+3]=C[i*4+3]/255;r[i*4]=N[i*4+3]*2;r[i*4+1]=C[i*4+3]}
  if(h.d)for(let i=1;i<p.length;i+=3)p[i]+=h.d;
  // d: gövde bu kadar yükseltilir, e: eldekinin üstüne parça eklenir (arazi araçları, uretim/arazi.mjs)
  const M=A.car.m[h.m],K=M[h.g]=M[h.g]||[],y={p,n:q,c,r,i:I};K[h.l]=h.e?ekli(K[h.l],y):y}return A.car});
export const loadCar=(hi=true)=>{const a=once.car_=once.car_||bin('araclar.bin').then(parse);return hi?once.car0=once.car0||a.then(()=>bin('araclar0.bin')).then(parse):a};
// garaj: yalnız bakılan araç (ve seçilen jantın aracı) iner. TV'de hepsi zaten yüklüdür
export const loadTek=(i,hi)=>{const l=hi?0:1;if(A.car&&A.car.m[i].paint[l])return Promise.resolve();const n=(hi?'a0/':'a/')+i;return bin(n+'.bin').then(b=>once['+'+n]=once['+'+n]||parse(b))};
// garajda asıl modelin dokuları (v/d, uretim/doku.py): kabartma kareleri bütün dokulu araçlarda ortaktır, ızgara ağı ve ekran araca özeldir. İnmezse araç dokusuz çizilir
export const DOKULU=[0];
const resim=n=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error(n));i.src=adres(n)});
const kabart=()=>once.kab=once.kab||resim('d/kabartma.jpg').then(i=>{const c=document.createElement('canvas'),h=i.height/256;c.width=256;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const t=new T.DataArrayTexture(new Uint8Array(g.getImageData(0,0,256,i.height).data.buffer),256,256,h);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}).catch(e=>{delete once.kab;throw e});
const dres=(n,c)=>once['d'+n]=once['d'+n]||resim('d/'+n).then(i=>{const t=new T.Texture(i);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=c?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=8;t.needsUpdate=true;return t}).catch(e=>{delete once['d'+n];throw e});
export const loadDoku=i=>{A.dok=A.dok||{};if(!DOKULU.includes(i)||A.dok[i])return Promise.resolve();return bin('d/'+i+'.bin').then(async b=>{const n=new DataView(b).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));let o=4+n;const al=(D,k)=>{const x=new D(b,o,k);o+=k*4;return x},P={};for(const k of['altigen','elmas','ekran'])P[k]=0;
  for(const k in H)if(k in P){const[v,x]=H[k];P[k]={p:al(Float32Array,v*3),n:al(Float32Array,v*3),u:al(Float32Array,v*2),i:al(Uint32Array,x)}}
  const[kab,al6,elm,ekr]=await Promise.all([kabart(),P.altigen&&dres('altigen.png'),P.elmas&&dres('elmas.png'),P.ekran&&dres('ekran'+H.e+'.jpg',1)]);A.dok[i]={P,sil:H.sil,kab,altigen:al6,elmas:elm,ekran:ekr}})};
// yarışın kendisi önce gelir: sesler, harita indikten sonra iner (en çok 20 saniye bekler)
const haritaSonra=async()=>{for(let i=0;i<80&&Object.keys(is).some(k=>/^h\/p\d/.test(k)&&!is[k].bitti);i++)await new Promise(r=>setTimeout(r,250))};
export const loadSound=()=>haritaSonra().then(()=>bin('ses.bin'));
export const loadMotor=id=>bin('m/'+id+'.bin');
const COL=['asfalt','beton','c0','c1','c2','c3','c4','c5','dukkan','cim','kaya'],DET=['asfalt_n','c0_n','c1_n','c2_n','c3_n','c4_n','c5_n','c0_o','c1_o','c2_o','c3_o','c4_o','c5_o','dukkan_o','dukkan_n','kaya_n'];
export function loadWorld(q,onp){const L=[...COL.map(n=>[n,'jpg',1]),['yaprak','png',1],['palmiye','png',1],['patlama','jpg',0],...(q==='dusuk'?[]:DET.filter(n=>q==='yuksek'||!/_n$/.test(n)).map(n=>[n,'jpg',0]))].filter(x=>!A.tex[x[0]]);let k=0;const ld=new T.TextureLoader();
 return Promise.all([loadCar(q!=='dusuk'),...L.map(([n,e,c])=>new Promise((ok,no)=>ld.load(adres(n+'.'+e),t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=c?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=q==='dusuk'?2:q==='orta'?4:8;A.tex[n]=t;onp&&onp(++k/L.length);ok()},undefined,()=>no(Error(n)))))])}

// hafif motorun dosyaları (public/v/h): ilerlemesi görünsün diye parça parça okunur
export const ilerleme={f:null};
const gzAc=b=>typeof DecompressionStream==='undefined'?Promise.resolve(gunzipSync(new Uint8Array(b))).then(x=>x.buffer.slice(x.byteOffset,x.byteOffset+x.length)):new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
// önce küçük kopya, o açılamazsa aslı. is[ad]: sürmekte olan iniş, başka pist seçilince bırakılır
const is={};
async function al(n,f){const s=SUR[n]||[],buyuk=s[3]>3e5,ge=(u,o)=>{const x=is[n]=indir(u,{f,sakla:buyuk,...o});return x.soz};
 if(s[1]&&(!/^h\/p\d/.test(n)||paketAcar())){const z=await ge(base+n+'z?s='+s[2],{boy:s[1],ozet:s[2]});try{const b=await gzAc(z);return paketMi(b)?await paketAc(b):b}catch(e){console.warn('küçük kopya açılamadı',n,e)}}
 return ge(adres(n),{boy:s[3],ozet:s[0]})}
// pistler büyüktür: bellekte yalnız sonuncusu tutulur, öteki gerekirse telefonda saklanan kopyadan gelir
const sonPist=[];
export const binH=n=>{if(/^p\d/.test(n)){const i=sonPist.indexOf(n);if(i>=0)sonPist.splice(i,1);sonPist.push(n);if(sonPist.length>1)delete once['h/'+sonPist.shift()]}return once['h/'+n]=once['h/'+n]||al('h/'+n+'.bin',u=>ilerleme.f&&ilerleme.f(n,u)).catch(e=>{delete once['h/'+n];throw e})};
// seçilen pistten başkasının inişi durur: yoksa yenisi onun bitmesini bekler
export const yalnizPist=n=>{for(const k in is)if(/^h\/p\d/.test(k)&&k!=='h/'+n+'.bin'){is[k].iptal();delete is[k]}};
export const boyu=n=>(SUR['h/'+n+'.bin']||[])[1]||0;
