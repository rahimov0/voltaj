// Serbest gezintide girilebilen yan sokaklar. Veri pist dosyasında (H.yan, uretim/yan.mjs): [toprak mı, x,y,z,yarı genişlik,yana eğim, ...] 4 m arayla.
// Sürülebilir yer, bu şeritlerin ve ana yolun birleşimidir: bir noktanın açıklığı, en yakın şeridin yarı genişliği eksi ortasına uzaklığıdır.
let A=null;const G=16,an=(i,j)=>(i+4096)*8192+j+4096;
export function yanKur(id,L){if(!L||!L.length){if(A&&A.id===id)A=null;return}if(A&&A.id===id&&A.L===L)return;const g=new Map(),S=[],sat=[0];
 L.forEach((q,k)=>{const n=(q.length-1)/5;for(let i=0;i<n-1;i++){const a=1+i*5,b=a+5,s={k,i,t:q[0],x:q[a],y:q[a+1],z:q[a+2],r:q[a+3],e:q[a+4],X:q[b],Y:q[b+1],Z:q[b+2],R:q[b+3],E:q[b+4]},no=S.length;s.b=i===0;s.f=i===n-2;s.l=Math.hypot(s.X-s.x,s.Z-s.z)||1;S.push(s);const m=Math.max(s.r,s.R)+4;
  for(let u=Math.floor((Math.min(s.x,s.X)-m)/G);u<=Math.floor((Math.max(s.x,s.X)+m)/G);u++)for(let v=Math.floor((Math.min(s.z,s.Z)-m)/G);v<=Math.floor((Math.max(s.z,s.Z)+m)/G);v++){const c=an(u,v);(g.get(c)||g.set(c,[]).get(c)).push(no)}}sat.push(sat[k]+Math.ceil(n/6))});
 A={id,L,S,g,sat}}
export const yanAg=id=>A&&A.id===id?A:null;
// görüş tablosunda yan sokakların satırı: her 6 nokta (24 m) bir satır, ana yolun satırlarından sonra gelir
export const yanSatir=L=>{const o=[0];L.forEach((q,k)=>o.push(o[k]+Math.ceil((q.length-1)/5/6)));return o};
// (x,z) noktasında, y yüksekliğine yakın en açık şerit. o.c açıklık (eksi: dışarıda), nx,nz orta çizgideki en yakın nokta, y zemin, tx,tz yön, sl yokuş, e yana eğim, t toprak, uc: şeridin ucunda mı (-1 başı, 1 sonu)
export function yanBul(x,z,y,o={}){if(!A)return null;const L=A.g.get(an(Math.floor(x/G),Math.floor(z/G)));if(!L)return null;let en=-1e9,ty=0,tw=0;for(const no of L){const s=A.S[no],dx=(s.X-s.x)/s.l,dz=(s.Z-s.z)/s.l,ux=x-s.x,uz=z-s.z,u=Math.max(0,Math.min(s.l,ux*dx+uz*dz)),f=u/s.l,nx=s.x+dx*u,nz=s.z+dz*u,d=Math.hypot(x-nx,z-nz),r=s.r+(s.R-s.r)*f,c=r-d;if(c<-4)continue;const e=s.e+(s.E-s.e)*f,yy=s.y+(s.Y-s.y)*f+e*Math.max(-r-1.2,Math.min(r+1.2,-ux*dz+uz*dx));if(Math.abs(yy-y)>2.6)continue;
  if(c>-.4){const w=c+.4;ty+=yy*w;tw+=w}if(c>en){en=c;o.c=c;o.nx=nx;o.nz=nz;o.y0=yy;o.tx=dx;o.tz=dz;o.sl=(s.Y-s.y)/s.l;o.e=e;o.t=s.t;o.k=s.k;o.uc=s.b&&u<=0?-1:s.f&&u>=s.l?1:0;o.i=s.i+(f>.5?1:0);o.r=r}}
 if(en<-1e8)return null;o.y=tw>.01?ty/tw:o.y0;return o}
