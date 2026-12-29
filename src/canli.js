// Yaşayan sokak: kaldırımda yürüyen, bekleyen, el sallayan, telefonla çeken, arabadan kaçan insanlar. Yalnız görüntüdür, yarış hesabına girmez; her telefon kendininkini yürütür.
// Harita dosyasından gelen kayıt (H.insan): [x,y,z,bakış, geri, ileri, arka boşluk, nokta aralığı, dy...]
// Yan sokaktakiler (H.yin, yalnız serbest gezintide): [şerit, şerit boyunca yer, yan, aralığın başı, sonu]; yolları H.yan şeridinin açık kenarıdır
//   geri/ileri: yol boyunca boş kaldırım uzunluğu (m). Yürüyüş çizgisi yolun eğrisini izler, yüksekliği dy listesinden okunur
import{at,project,wrap,W,idx,L,T as TR}from'./track.js';
const PI=Math.PI,cl=(v,a,b)=>v<a?a:v>b?b:v,ang=a=>{a=(a+PI)%(2*PI);return a<0?a+PI:a-PI},hs=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
export const KUME=16; // bir çizimde en çok kişi
// kemikler: 0 gövde, 1 uyluk, 2 baldır, 3 üst kol, 4 ön kol, 5 baş, 6 etek, 7 uzun saç. renk yeri: 0 üst, 1 alt, 2 ten, 3 saç, 4 ayakkabı
function govde(az){const V=[],I=[];// az: uzaktan bakılan sade hâli
 const halka=(R,kem,yan,ren,cx=0,cz=0,n=8)=>{if(az){if(n===5&&kem===5)return;n=n>8?6:4;if(R.length>3)R=R.filter((_,i)=>i%2===0||i===R.length-1)}// R: [y, genişlik/2, derinlik/2, dx, dz]
  const b=V.length/12;R.forEach((r,j)=>{const a=R[Math.max(0,j-1)],c=R[Math.min(R.length-1,j+1)],eg=(a[1]-c[1])/Math.max(.02,Math.abs(c[0]-a[0]))*(c[0]>a[0]?1:-1);for(let i=0;i<n;i++){const t=(i+.5)/n*2*PI,s=Math.sin(t),k=Math.cos(t);let nx=s/Math.max(.02,r[1]),nz=k/Math.max(.02,r[2]);const l=Math.hypot(nx,nz);nx/=l;nz/=l;const e=cl(eg,-3,3),q=Math.hypot(1,e);V.push(cx+(r[3]||0)+s*r[1],r[0],cz+(r[4]||0)+k*r[2],nx/q,e/q,nz/q,kem,yan,ren,0,0,0)}});
  for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const p=b+j*n+i,q=b+j*n+(i+1)%n,d=R[j+1][0]>R[j][0];d?I.push(p,q,q+n,p,q+n,p+n):I.push(p,q+n,q,p,p+n,q+n)}
  for(const[j,u]of[[0,-1],[R.length-1,1]]){const r=R[j],o=V.length/12,yu=R[R.length-1][0]>R[0][0]?u:-u;V.push(cx+(r[3]||0),r[0]+yu*.004,cz+(r[4]||0),0,yu,0,kem,yan,ren,0,0,0);for(let i=0;i<n;i++){const p=b+j*n+i,q=b+j*n+(i+1)%n;yu>0?I.push(o,p,q):I.push(o,q,p)}}};
 halka([[.86,.155,.105],[.96,.15,.10],[1.10,.155,.105],[1.26,.185,.12],[1.38,.195,.115],[1.44,.13,.085],[1.475,.06,.06]],0,0,0,0,0,10);
 halka([[1.44,.052,.055],[1.55,.05,.055,0,.012]],5,0,2,0,0,7);
 halka([[1.52,.045,.055,0,.025],[1.57,.072,.085,0,.012],[1.645,.083,.10,0,.006],[1.715,.078,.096],[1.755,.045,.06]],5,0,2,0,0,9);
 // saç: başın arkasını ve üstünü örten kabuk
 halka([[1.585,.05,.035,0,-.078],[1.65,.084,.075,0,-.032],[1.705,.09,.098,0,-.012],[1.755,.072,.085,0,-.01],[1.79,.03,.04,0,-.01]],5,0,3,0,0,9);
 halka([[1.38,.085,.03,0,-.10],[1.50,.095,.045,0,-.088],[1.62,.092,.06,0,-.055],[1.68,.085,.07,0,-.035]],7,0,3,0,0,8);
 halka([[.42,.235,.215],[.62,.215,.19],[.84,.185,.145],[.99,.15,.11]],6,0,0,0,0,10);
 for(const q of[-1,1]){const x=q*.092;
  halka([[.50,.055,.062],[.66,.066,.075],[.80,.078,.088],[.91,.078,.09]],1,q,1,x,0,7);
  halka([[.07,.036,.042],[.20,.042,.050],[.36,.052,.060,0,-.004],[.50,.055,.062]],2,q,1,x,0,7);
  halka([[0,.044,.115,0,.042],[.045,.046,.115,0,.042],[.085,.040,.062,0,.004]],2,q,4,x,0,7);
  halka([[1.14,.040,.044],[1.28,.047,.052],[1.37,.056,.060,-q*.012],[1.42,.050,.054,-q*.026],[1.45,.026,.030,-q*.045]],3,q,0,q*.222,0,7);
  halka([[.93,.028,.032],[1.04,.034,.037],[1.14,.040,.044]],4,q,2,q*.222,0,7);
  halka([[.84,.018,.030,0,.012],[.88,.026,.040,0,.010],[.93,.026,.032]],4,q,2,q*.222,0,6);
  // göz, kaş, kulak
  halka([[1.640,.010,.008],[1.652,.015,.010],[1.662,.010,.008]],5,q,4,q*.032,.094,5);halka([[1.674,.022,.008],[1.683,.019,.008]],5,q,3,q*.034,.092,4);halka([[1.618,.008,.016],[1.66,.012,.020]],5,q,2,q*.084,.004,5)}
 halka([[1.600,.015,.014],[1.612,.017,.020],[1.655,.009,.010]],5,0,2,0,.102,5);
 const n=V.length/12,fl=new Float32Array(n*KUME*6),kb=new Int8Array(n*KUME*4),ix=new Uint16Array(I.length*KUME);
 for(let k=0;k<KUME;k++){for(let i=0;i<n;i++){const a=i*12,b=(k*n+i);for(let j=0;j<6;j++)fl[b*6+j]=V[a+j];kb[b*4]=V[a+6];kb[b*4+1]=V[a+7];kb[b*4+2]=V[a+8];kb[b*4+3]=k}for(let i=0;i<I.length;i++)ix[k*I.length+i]=I[i]+k*n}
 return{fl,kb,ix,n:I.length,v:n}}
const G_=[];export const govdeAl=(az=0)=>G_[az]||(G_[az]=govde(az));
// gölgelendirici: her kişinin beş dörtlüsü. A yer ve yön, B adım/açıklık/sağ kol/sol kol, C üst renk ve boy, D alt renk ve sağ dirsek, E ten, saç, sol dirsek, etek (+2 uzun saç)
export const INSAN_V='attribute vec3 p,n;attribute vec4 k;uniform mat4 uV;uniform vec4 A[16],B[16],C[16],D[16],E[16];uniform vec3 uU,uG,uA,uB;uniform mediump vec4 uF;varying vec3 vC;varying float vF;'+
 'void dn(inout vec3 q,inout vec3 m,float y,float z,float a){float s=sin(a),c=cos(a);q.yz-=vec2(y,z);q.yz=vec2(q.y*c+q.z*s,q.z*c-q.y*s)+vec2(y,z);m.yz=vec2(m.y*c+m.z*s,m.z*c-m.y*s);}'+
 'void main(){int i=int(k.w+.5);vec4 a=A[i],b=B[i],c=C[i],o=D[i],e=E[i];float t=k.x,q=k.y;vec3 v=p,m=n;float f=b.x+q*1.5708,et=mod(e.w,2.);'+
 'if(t>5.5&&t<6.5){v.z*=1.+b.y*1.5*max(0.,.95-v.y);v=mix(vec3(0.,1.,0.),v,et);}else if(t>6.5)v=mix(vec3(0.,1.6,0.),v,step(1.5,e.w));'+
 'else if(t>.5&&t<2.5){if(t>1.5)dn(v,m,.5,0.,-b.y*(.35+.95*max(0.,-cos(f+.35))));dn(v,m,.9,0.,-b.y*sin(f)*(1.-et*.45));}'+
 'else if(t>2.5&&t<4.5){float u=q>0.?b.z:b.w,w=q>0.?o.w:e.z;if(t>3.5){v.x-=q*clamp(w-.5,0.,1.)*1.3*(1.14-v.y);dn(v,m,1.14,0.,w+b.y*.5);}dn(v,m,1.4,0.,b.y*.8*sin(f)+u);v.x+=q*(.06*(1.4-p.y)+.05*clamp(u-1.6,0.,1.));}'+
 'else if(t>4.5){v.x+=sin(b.x*.5)*.004;}'+
 'v.y+=abs(cos(b.x))*b.y*.035;v*=c.w;float s=sin(a.w),z=cos(a.w);vec3 w=vec3(v.x*z+v.z*s,v.y,v.z*z-v.x*s)+a.xyz,N=vec3(m.x*z+m.z*s,m.y,m.z*z-m.x*s);'+
 'vec3 r=k.z<.5?c.rgb:k.z<1.5?mix(o.rgb,vec3(e.x)*vec3(1.,.74,.6),et):k.z<2.5?vec3(e.x)*vec3(1.,.74,.6):k.z<3.5?vec3(e.y)*vec3(1.,.82,.68):vec3(.07,.065,.06);'+
 'r*=r;float g=max(0.,dot(N,uU));vec3 l=uG*g+mix(uB,uA,N.y*.5+.5);l*=.72+.28*smoothstep(0.,1.1,v.y);vC=sqrt(max(vec3(0.),r*l));gl_Position=uV*vec4(w,1.);';
const UST=[[.86,.22,.18],[.22,.42,.72],[.93,.92,.88],[.90,.62,.24],[.26,.50,.38],[.50,.28,.48],[.24,.25,.30],[.84,.78,.64],[.60,.68,.76],[.42,.20,.18],[.76,.80,.70]],ALT=[[.18,.21,.30],[.15,.15,.17],[.45,.40,.33],[.26,.33,.47],[.33,.30,.28],[.60,.56,.48]],SAC=[.12,.16,.24,.34,.60],MAKS=48;
// şerit boyunca s metredeki nokta: orta, yan yön (n), yükseklik, açıklık, eğim, bakış
function serit(y,s,o){const S=y.S,q=y.q;let i=Math.max(0,Math.min(S.length-2,y.i||0));while(i>0&&S[i]>s)i--;while(i<S.length-2&&S[i+1]<s)i++;y.i=i;const a=1+i*5,b=a+5,l=S[i+1]-S[i]||1,u=cl((s-S[i])/l,0,1);o.tx=(q[b]-q[a])/l;o.tz=(q[b+2]-q[a+2])/l;o.nx=-o.tz;o.nz=o.tx;o.x=q[a]+(q[b]-q[a])*u;o.y=q[a+1]+(q[b+1]-q[a+1])*u;o.z=q[a+2]+(q[b+2]-q[a+2])*u;o.r=q[a+3]+(q[b+3]-q[a+3])*u;o.e=q[a+4]+(q[b+4]-q[a+4])*u;o.h=Math.atan2(o.tx,o.tz);return o}
export class Canli{
 constructor(K,yin,yan){this.K=K||[];this.nK=this.K.length;if(yin&&yan&&yin.length){const S=yan.map(q=>{const o=[0];for(let i=6;i<q.length;i+=5)o.push(o.at(-1)+Math.hypot(q[i]-q[i-5],q[i+2]-q[i-3]));return o}),o={};this.K=this.K.concat(yin.map(([k,s,q,a,b])=>{const y={q:yan[k],S:S[k],s,yn:q,k};serit(y,s,o);return Object.assign([o.x+o.nx*q*(o.r+.75),o.y,o.z+o.nz*q*(o.r+.75),o.h-q*PI/2,s-a,b-s,.7,2],{y})}))}this.g=new Map();this.t=0;this.L=[];this.sr=0;this.olay=[];this.yogun=0;
  this.X=new Float32Array(this.K.length*2);this.K.forEach((r,i)=>{this.X[i*2]=r[0];this.X[i*2+1]=r[2]})}
 // kaydı kişiye çevirir: huyu, rengi, boyu numarasından gelir, her gelişte aynı kişi olur
 kisi(i){const r=this.K[i],o=r.y?{s:r.y.s,d:r.y.yn*2}:project(r[0],r[2],-1,{}),h=hs(i,1),uz=r[4]+r[5],kad=hs(i,2)<.48,ya=hs(i,3);
  // yürüyenler uzun kaldırımda; kalanlar yola bakar, telefonla çeker, el sallar, sohbet eder
  const yur=uz>9&&h<.62,hal=yur?'yuru':this.gezi?h<.68?'cek':'dur':h<.70?'cek':h<.80?'salla':h<.90?'alkis':'dur';
  const p={i,r,yk:r.y?r.y.k:-1,y_:r.y?{q:r.y.q,S:r.y.S}:null,s:o.s,s0:o.s,d:o.d,d0:o.d,q:o.d<0?-1:1,x:r[0],y:r[1],z:r[2],h:r[3],hd:r[3],hal,yon:hs(i,4)<.5?1:-1,hiz:(ya<.2?.95:1.25)+hs(i,5)*.4,v:0,f:hs(i,6)*6.28,a:0,ka:0,kr:0,kl:0,er:.25,el:.25,bek:hs(i,7)*4,kac:0,say:hs(i,8)*9,
   C:[...UST[hs(i,9)*UST.length|0],(kad?.955:1.015)+hs(i,10)*.07],D:[...ALT[hs(i,11)*ALT.length|0]],ten:.90+hs(i,12)*.09,sac:ya<.18?.62:SAC[hs(i,13)*4|0],et:(kad&&hs(i,14)<.5?1:0)+(kad?2:0)};
  // gezintide yarış seyircisi yoktur: duranlar yanındakiyle konuşur, yola değil birbirine bakar
  if(this.gezi&&!yur){let m=16,j=-1;for(let k=0;k<this.K.length;k++)if(k!==i){const u=this.X[k*2]-r[0],v=this.X[k*2+1]-r[2],e=u*u+v*v;if(e<m){m=e;j=k}}p.soh=j<0?r[3]+(hs(i,23)-.5)*2.4:Math.atan2(this.X[j*2]-r[0],this.X[j*2+1]-r[2])}
  if(yur){const g=hs(i,15);p.s=p.s0-r[4]+uz*g}return p}
 yer(p){const r=p.r;if(p.y_){const o=serit(p.y_,p.s,this.o=this.o||{}),e=p.q*(o.r+.75)+p.d-p.d0;p.x=o.x+o.nx*e;p.z=o.z+o.nz*e;const hy=o.y+o.e*e;p.y=p.y1===undefined?hy:p.y1+(hy-p.y1)*.35;p.y1=p.y;return o}if(r.length>8){const u=(p.s-p.s0+r[4])/r[7],n=r.length-8,i=cl(Math.floor(u),0,n-1),j=Math.min(n-1,i+1),k=cl(u-i,0,1);p.dy=(r[8+i]*(1-k)+r[8+j]*k)}else p.dy=r[1]-at(p.s0,p.d0).y;const o=at(p.s,p.d,this.o=this.o||{});p.x=o.x;p.z=o.z;const hy=o.y+(Math.abs(p.d)>W[idx(p.s)]+.35?p.dy:Math.min(p.dy,.03));p.y=p.y1===undefined?hy:p.y1+(hy-p.y1)*.35;p.y1=p.y;return o}
 // cp: bakılan yerler [[x,z,bakış x,bakış z]..] (yer kalmazsa önce görüş alanındakiler seçilir), arabalar: {x,z,h,v,s,d}, say: aynı anda en çok kişi
 adim(dt,cp,ar,say=MAKS,uz=95){dt=Math.min(.1,dt);this.t+=dt;const X=this.X,n=this.gezi?this.K.length:this.nK;if(!n)return;// yan sokaklar yarışta kapalıdır, oradakiler de yoktur
  // kimler sahnede: 0,2 saniyede bir yakındakiler seçilir
  if((this.sr-=dt)<=0){this.sr=.2;const Y=[];for(let i=0;i<n;i++){let d=1e9;for(const c of cp){const u=X[i*2]-c[0],v=X[i*2+1]-c[1];let e=u*u+v*v;if(e<uz*uz&&c.length>2){const o=u*c[2]+v*c[3],b=Math.abs(u*c[3]-v*c[2]);if(o<b*.95)e=e*.2+uz*uz*.8}if(e<d)d=e}if(d<uz*uz)Y.push([d,i])}if(Y.length>say){Y.sort((a,b)=>a[0]-b[0]);Y.length=say}const S=new Set(Y.map(y=>y[1]));for(const k of this.g.keys())if(!S.has(k))this.g.delete(k);for(const k of S)if(!this.g.has(k))this.g.set(k,this.kisi(k));this.L=[...this.g.values()];if(this.olay.length>8)this.olay.length=0;this.yogun=Math.min(1,Y.filter(y=>y[0]<900).length/9)}
  for(const p of this.L){let teh=null,ge=9,yk=1e9;
   for(const c of ar){const dx=c.x-p.x,dz=c.z-p.z,m=dx*dx+dz*dz;if(m<yk)yk=m;if(m>3600||Math.abs(c.v)<4)continue;const vx=Math.sin(c.h)*c.v,vz=Math.cos(c.h)*c.v,v2=c.v*c.v,t=-(dx*vx+dz*vz)/v2;if(t<-.15||t>1.5)continue;const mx=dx+vx*t,mz=dz+vz*t,u=Math.hypot(mx,mz);if(u<2.6+Math.abs(c.v)*.02&&t<ge){ge=t;teh=c}}
   if(teh&&!(p.kac>0)){if(ge<.75)this.olay.push({t:'kac',x:p.x,y:p.y,z:p.z});p.kac=1.1+hs(p.i,16)*.8;p.kx=1}else if(p.kor>0&&!(p.kac>0)){p.kor=0;if(this.gezi)p.sel=2.4+hs(p.i,24);else{p.kac=.6;p.kx=.5}}
   const w=p.y_?0:W[idx(p.s)],bos=Math.min(2.2,p.r[6]||0);let hv=0,hd=p.hd,kr=0,kl=0,er=.25,el=.25;
   if(p.kac>0){p.kac-=dt;// yoldan uzağa kaçar, kolları kalkar
    const hedef=p.q*(Math.abs(p.d0)+bos*p.kx),f=hedef-p.d,o=this.yer(p),ad=cl(f,-1,1)*Math.min(Math.abs(f)/dt,4.6);p.d+=ad*dt;hv=Math.abs(ad);if(hv>.6)hd=Math.atan2(-o.tz*ad,o.tx*ad);else if(teh)hd=Math.atan2(teh.x-p.x,teh.z-p.z);kr=kl=hv>.6?.9:1.5;er=el=1.5;if(p.kac<=0)p.bek=1.2+hs(p.i,17)*2}
   else if(p.hal==='yuru'){const o=this.yer(p);if(p.sel>0)p.bek=Math.max(p.bek,.2);if(p.bek>0){p.bek-=dt;hd=p.hdb===undefined?p.hd:p.hdb;if(!this.gezi&&yk<900&&Math.sqrt(yk)<22){const c=ar.reduce((a,c)=>{const m=(c.x-p.x)**2+(c.z-p.z)**2;return m<a[0]?[m,c]:a},[1e9,null])[1];hd=Math.atan2(c.x-p.x,c.z-p.z)}}
    else{const a=p.s0-p.r[4]+.5,b=p.s0+p.r[5]-.5;p.s+=p.yon*p.hiz*dt;if(p.s>b&&p.yon>0||p.s<a&&p.yon<0){p.yon*=-1;p.bek=.6+hs(p.i+this.t,18)*3}hv=p.hiz;const g=cl(p.d0-p.d,-.6*dt,.6*dt);p.d+=g;hd=o.h+(p.yon<0?PI:0);p.hdb=hd;
     // karşıdan gelene yol verir
     for(const e of this.L)if(e!==p&&e.yk===p.yk&&Math.abs(e.s-p.s)<1.6&&Math.abs(e.d-p.d)<.55)p.d+=(p.d>=e.d?1:-1)*p.q*p.q*.5*dt*(Math.abs(p.d)>w+.7||p.q*(p.d>=e.d?1:-1)>0?1:0);
     if((p.say-=dt)<0){p.say=7+hs(p.i+this.t,19)*16;if(hs(p.i,this.t)<.35)p.bek=1.5+hs(p.i,20+this.t)*3}}
    if(p.bek>0&&hs(p.i,21)<.4){kr=.75;er=1.75}}// beklerken telefona bakar
   else{this.yer(p);p.d+=cl(p.d0-p.d,-.9*dt,.9*dt);hv=Math.abs(p.d0-p.d)>.05?.9:0;hd=p.soh===undefined?p.r[3]:p.soh;if(yk<(this.gezi?60:1600)){let c=null,m=1e9;for(const a of ar){const e=(a.x-p.x)**2+(a.z-p.z)**2;if(e<m){m=e;c=a}}hd=Math.atan2(c.x-p.x,c.z-p.z)}
    const yak=yk<2500,T=this.t+hs(p.i,22)*9;if(p.hal==='cek'){kr=kl=1.15;er=el=.75}else if(p.hal==='salla'){if(yak||hs(p.i,Math.floor(T/5))<.3){kr=2.7+.12*Math.sin(T*7);er=.25+.38*Math.sin(T*8.5)}}else if(p.hal==='alkis'){if(yak){kr=kl=.95;er=el=1.05+.22*Math.sin(T*15)}}else{kr=.1+.35*Math.max(0,Math.sin(T*.9));er=.5+.6*Math.max(0,Math.sin(T*.9+.4))}}
   // korna selamına el sallayarak karşılık verir
   if(p.sel>0&&!(p.kac>0)){p.sel-=dt;let c=null,m=1e9;for(const a of ar){const e=(a.x-p.x)**2+(a.z-p.z)**2;if(e<m){m=e;c=a}}if(c)hd=Math.atan2(c.x-p.x,c.z-p.z);const T=this.t+hs(p.i,22)*9;kr=2.7+.12*Math.sin(T*7);er=.25+.38*Math.sin(T*8.5);if(hv>0)hv=0}
   const e=1-Math.exp(-dt*9);p.hd=hd;p.h+=ang(hd-p.h)*(1-Math.exp(-dt*(p.kac>0?16:7)));p.v+=(hv-p.v)*e;p.a+=((p.v>.1?Math.min(.95,.30+p.v*.17):0)-p.a)*e;p.f+=dt*(p.v>.1?2.2+p.v*3.1:0);p.kr+=(kr-p.kr)*e;p.kl+=(kl-p.kl)*e;p.er+=(er-p.er)*e;p.el+=(el-p.el)*e}}
 // korna çalınca yarışta yakındakiler kaldırımın içine çekilir, gezintide dönüp el sallar
 korna(x,z){const u=this.gezi?26:18;for(const p of this.L)if((p.x-x)**2+(p.z-z)**2<u*u)p.kor=1}
 // görünenleri KUME'lik takımlara doldurur: her takım için cb(kişi sayısı, A,B,C,D,E)
 doldur(gor,cb){const D_=this.D_=this.D_||[0,1,2,3,4].map(()=>new Float32Array(KUME*4)),[A,B,C,D,E]=D_;let k=0;for(const p of this.L){if(!gor(p))continue;const o=k*4;A[o]=p.x;A[o+1]=p.y;A[o+2]=p.z;A[o+3]=p.h;B[o]=p.f;B[o+1]=p.a;B[o+2]=p.kr;B[o+3]=p.kl;C.set(p.C,o);D[o]=p.D[0];D[o+1]=p.D[1];D[o+2]=p.D[2];D[o+3]=p.er;E[o]=p.ten;E[o+1]=p.sac;E[o+2]=p.el;E[o+3]=p.et;if(++k===KUME){cb(k,A,B,C,D,E);k=0}}if(k)cb(k,A,B,C,D,E)}
}
