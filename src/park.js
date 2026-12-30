// Kaldırım kenarında duran araçlar. Yeri haritadan gelir (H.park ve yan sokaklar için H.ypark: [x,y,z,yön, gölgesi oyunda mı çizilsin]), modeli ve rengi haritanın gündelik araçlarından seçilir.
import{project}from'./track.js';import{gunluk}from'./sim.js';
const hs=(i,k)=>{const x=Math.sin(i*91.7+k*233.3)*43758.5453;return x-Math.floor(x)};
const RENK=[[.92,.92,.91],[.90,.90,.88],[.70,.72,.75],[.50,.52,.55],[.15,.16,.18],[.16,.27,.46],[.52,.11,.11],[.80,.74,.60],[.27,.36,.30],[.36,.50,.62]];
// zeminin eğimine (x ve z yönünde bir metrede kaç metre) yatıran dönüş, 4×4 dizeyin üst 3×3'üne yazılır
export function egik(o,gx,gz){const l=1/Math.hypot(gx,1,gz),x=-gx*l,y=l,z=-gz*l,k=1/(1+y);o[0]=1-x*x*k;o[1]=-x;o[2]=-x*z*k;o[4]=x;o[5]=y;o[6]=z;o[8]=-x*z*k;o[9]=-z;o[10]=1-z*z*k}
const EG=new Float32Array(16);
// aracı dört tekerinin bastığı düzleme yatırır
function yatir(W,q){egik(EG,q.gx||0,q.gz||0);for(let i=0;i<80;i+=4){const son=i%16===12,x=W[i]-(son?q.x:0),y=W[i+1]-(son?q.y:0),z=W[i+2]-(son?q.z:0);W[i]=EG[0]*x+EG[4]*y+EG[8]*z+(son?q.x:0);W[i+1]=EG[1]*x+EG[5]*y+EG[9]*z+(son?q.y:0);W[i+2]=EG[2]*x+EG[6]*y+EG[10]*z+(son?q.z:0)}}
export function dizey(q,U){const W=q.W=q.W||new Float32Array(80),s=Math.sin(q.h),c=Math.cos(q.h),yaz=(o,yon,x,y,z,r,t=0)=>{const a=Math.sin(yon),b=Math.cos(yon),u=Math.sin(t)*r,v=Math.cos(t)*r;W[o]=b*r;W[o+2]=-a*r;W[o+4]=a*u;W[o+5]=v;W[o+6]=b*u;W[o+8]=a*v;W[o+9]=-u;W[o+10]=b*v;W[o+12]=q.x+x*c+z*s;W[o+13]=q.y+y;W[o+14]=q.z+z*c-x*s;W[o+15]=1};yaz(0,q.h,0,0,0,1);
  const w=U.meta[q.car].w,F=w.find(k=>k[0]==='Wheel_FL'),R=w.find(k=>k[0]==='Wheel_RL'),/* duran araç tekerini biraz çevrik bırakır; gidenin tekeri düz durur ve yolu kadar döner */d=q.yol===undefined?(hs(q.x,4)-.5)*.5:0;for(let k=0;k<4;k++){const T=k<2?F:R,sd=k%2?1:-1;yaz((k+1)*16,q.h+(k<2?d:0)+(sd>0?0:Math.PI),sd*Math.abs(T[1]),T[2],T[3],T[2],q.yol===undefined?0:sd*(q.yol/T[2]%6.2832))}if(q.gx||q.gz)yatir(W,q)}
// Park etmiş araçların altındaki zemin, haritanın üçgenlerinden okunur: her araç için [yükseklik, x eğimi, z eğimi] (bulunamazsa haritadaki yükseklik, düz).
// L: [[x,y,z,yön],...]. Harita açılırken adım adım çalışır; H.b, H.o, H.B hazır olmalı.
const TX=[.8,-.8,.8,-.8],TZ=[1.35,1.35,-1.35,-1.35],KU=6;
export function*oturt(H,L){const o=new Float32Array(L.length*3),g=new Map(),kb=(i,j)=>(i+8192)*16384+j+8192,Y=new Float32Array(L.length*4).fill(NaN),PX=new Float32Array(L.length*4),PZ=new Float32Array(L.length*4);
 L.forEach((q,i)=>{o[i*3]=q[1];const s=Math.sin(q[3]),c=Math.cos(q[3]);for(let k=0;k<4;k++){const n=i*4+k,x=PX[n]=q[0]+TX[k]*c+TZ[k]*s,z=PZ[n]=q[2]+TZ[k]*c-TX[k]*s,a=kb(Math.floor(x/KU),Math.floor(z/KU));(g.get(a)||g.set(a,[]).get(a)).push(n)}});
 let say=0;for(const q of H.parc){const X=H.tex[q.t];if(q.u||q.d||q.a&&X.a)continue;const bb=q.bb;if(bb){let v=0;const i1=Math.floor(bb[3]/KU),j0=Math.floor(bb[2]/KU),j1=Math.floor(bb[5]/KU);for(let i=Math.floor(bb[0]/KU);i<=i1&&!v;i++)for(let j=j0;j<=j1;j++)if(g.has(kb(i,j))){v=1;break}if(!v)continue}
  const b=H.bl[q.b],[O,S]=H.B[q.z|0],V=new Int16Array(H.b,H.o+b.v[0],b.v[1]>>1),I=new Uint16Array(H.b,H.o+b.i[0]+q.o*2,q.n),sx=S[0]/32767,sy=S[1]/32767,sz=S[2]/32767;
  for(let i=0;i<q.n;i+=3){if(++say%3000===0)yield;const a=I[i]*8,c=I[i+1]*8,d=I[i+2]*8,ax=V[a]*sx+O[0],az=V[a+2]*sz+O[2],cx=V[c]*sx+O[0],cz=V[c+2]*sz+O[2],dx=V[d]*sx+O[0],dz=V[d+2]*sz+O[2],D=(cx-ax)*(dz-az)-(cz-az)*(dx-ax);if(D<1e-6&&D>-1e-6)continue;
   const u1=Math.floor(Math.max(ax,cx,dx)/KU),v0=Math.floor(Math.min(az,cz,dz)/KU),v1=Math.floor(Math.max(az,cz,dz)/KU);let ay,cy,dy,dik=-1;
   for(let u=Math.floor(Math.min(ax,cx,dx)/KU);u<=u1;u++)for(let v=v0;v<=v1;v++){const G=g.get(kb(u,v));if(!G)continue;if(dik<0){ay=V[a+1]*sy+O[1];cy=V[c+1]*sy+O[1];dy=V[d+1]*sy+O[1];const nx=(cy-ay)*(dz-az)-(cz-az)*(dy-ay),nz=(cx-ax)*(dy-ay)-(cy-ay)*(dx-ax);dik=nx*nx+nz*nz>D*D*.7?1:0}if(dik)break;
    for(const n of G){const x=PX[n]-ax,z=PZ[n]-az,s=(x*(dz-az)-z*(dx-ax))/D,t=((cx-ax)*z-(cz-az)*x)/D;if(s<-.001||t<-.001||s+t>1.001)continue;const y=ay+s*(cy-ay)+t*(dy-ay);if(Math.abs(y-L[n>>2][1])<.75&&!(Y[n]>=y))Y[n]=y}}}}
 for(let i=0;i<L.length;i++){const y=[0,1,2,3].map(k=>Y[i*4+k]);if(y.some(v=>v!==v))continue;// ön-arka ve sol-sağ eğim; dört noktaya en iyi oturan düzlem
  const f=(y[0]+y[1]-y[2]-y[3])/5.4,r=(y[0]-y[1]+y[2]-y[3])/3.2,s=Math.sin(L[i][3]),c=Math.cos(L[i][3]);if(Math.abs(f)>.45||Math.abs(r)>.45)continue;o[i*3]=(y[0]+y[1]+y[2]+y[3])/4;o[i*3+1]=f*s+r*c;o[i*3+2]=f*c-r*s}
 return o}
// akan trafik ve kaldırım kenarı (İstanbul): her kayda gündelik bir model ve renk verir
export function gunlukSec(id,a,b){const G=SEC[id]=SEC[id]||gunluk(id);return[G[hs(a,b+1)*G.length|0],RENK[hs(a,b+2)*RENK.length|0]]}const SEC={};
export class Park{
 constructor(P,id,O){const G=gunluk(id);this.P=P.map(([x,y,z,h,gol],i)=>({x,y:O?O[i*3]:y,z,h,gol,gx:O?O[i*3+1]:0,gz:O?O[i*3+2]:0,car:G[hs(i,1)*G.length|0],renk:RENK[hs(i,2)*RENK.length|0],flas:hs(i,3)<.09,W:null,m:0,g:1}));this.L=[];this.k=''}
 // gövde ve dört tekerin dünyadaki yeri: araç durduğu için bir kez hesaplanır
 kur(q,U,golge){dizey(q,U);const o=project(q.x,q.z,-1,{});q.g=golge({s:o.s,d:o.d})}
 yakin(x,z,fx,fz,uz,say,U,golge){const L=[];for(const q of this.P){const dx=q.x-x,dz=q.z-z,m=dx*dx+dz*dz;if(m>uz*uz||dx*fx+dz*fz<-4)continue;q.m=m;if(!q.W)this.kur(q,U,golge);L.push(q)}if(L.length>say){L.sort((a,b)=>a.m-b.m);L.length=say}return this.yk=L}
}
