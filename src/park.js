// Kaldırım kenarında duran araçlar. Yeri haritadan gelir (H.park ve yan sokaklar için H.ypark: [x,y,z,yön, gölgesi oyunda mı çizilsin]), modeli ve rengi haritanın gündelik araçlarından seçilir.
import{project}from'./track.js';import{gunluk}from'./sim.js';
const hs=(i,k)=>{const x=Math.sin(i*91.7+k*233.3)*43758.5453;return x-Math.floor(x)};
const RENK=[[.92,.92,.91],[.90,.90,.88],[.70,.72,.75],[.50,.52,.55],[.15,.16,.18],[.16,.27,.46],[.52,.11,.11],[.80,.74,.60],[.27,.36,.30],[.36,.50,.62]];
export function dizey(q,U){const W=q.W=q.W||new Float32Array(80),s=Math.sin(q.h),c=Math.cos(q.h),yaz=(o,yon,x,y,z,r,t=0)=>{const a=Math.sin(yon),b=Math.cos(yon),u=Math.sin(t)*r,v=Math.cos(t)*r;W[o]=b*r;W[o+2]=-a*r;W[o+4]=a*u;W[o+5]=v;W[o+6]=b*u;W[o+8]=a*v;W[o+9]=-u;W[o+10]=b*v;W[o+12]=q.x+x*c+z*s;W[o+13]=q.y+y;W[o+14]=q.z+z*c-x*s;W[o+15]=1};yaz(0,q.h,0,0,0,1);
  const w=U.meta[q.car].w,F=w.find(k=>k[0]==='Wheel_FL'),R=w.find(k=>k[0]==='Wheel_RL'),/* duran araç tekerini biraz çevrik bırakır; gidenin tekeri düz durur ve yolu kadar döner */d=q.yol===undefined?(hs(q.x,4)-.5)*.5:0;for(let k=0;k<4;k++){const T=k<2?F:R,sd=k%2?1:-1;yaz((k+1)*16,q.h+(k<2?d:0)+(sd>0?0:Math.PI),sd*Math.abs(T[1]),T[2],T[3],T[2],q.yol===undefined?0:sd*(q.yol/T[2]%6.2832))}}
// akan trafik ve kaldırım kenarı (İstanbul): her kayda gündelik bir model ve renk verir
export function gunlukSec(id,a,b){const G=SEC[id]=SEC[id]||gunluk(id);return[G[hs(a,b+1)*G.length|0],RENK[hs(a,b+2)*RENK.length|0]]}const SEC={};
export class Park{
 constructor(P,id){const G=gunluk(id);this.P=P.map(([x,y,z,h,gol],i)=>({x,y,z,h,gol,car:G[hs(i,1)*G.length|0],renk:RENK[hs(i,2)*RENK.length|0],flas:hs(i,3)<.09,W:null,m:0,g:1}));this.L=[];this.k=''}
 // gövde ve dört tekerin dünyadaki yeri: araç durduğu için bir kez hesaplanır
 kur(q,U,golge){dizey(q,U);const o=project(q.x,q.z,-1,{});q.g=golge({s:o.s,d:o.d})}
 yakin(x,z,fx,fz,uz,say,U,golge){const L=[];for(const q of this.P){const dx=q.x-x,dz=q.z-z,m=dx*dx+dz*dz;if(m>uz*uz||dx*fx+dz*fz<-4)continue;q.m=m;if(!q.W)this.kur(q,U,golge);L.push(q)}if(L.length>say){L.sort((a,b)=>a.m-b.m);L.length=say}return this.yk=L}
}
