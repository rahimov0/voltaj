// Bütün araçlara son ayrıntılar: iki renkli arka tampon, tampon altından görünen lastik, ince LED stoplar, yuvarlak egzoz, ızgara çubukları, yan kanallar ve gövde gölgesi (AO).
// Kullanım: araclar.bin ve araclar0.bin bu işlemden geçmemiş olmalı. Sıra README "Araçları yeniden üretmek" bölümünde. node uretim/detay.mjs, ardından hafif.mjs uzak yk oz ve kucuk.mjs
import {K,ac,coz,ek,cr,bi,nk,M,Ag,paketle,yaz} from './ag.mjs';
const F1=ac(K+'/araclar.bin',99),F0=ac(K+'/araclar0.bin',99);if(F0.H.meta[0].detay)throw Error('bu dosyalar zaten ayrıntılı: önce sade hâlini geri getir (README)');
const SIY=[.016,.0165,.018,.50,.15],ICI=[.004,.004,.0045,.9,0],KROM=[.55,.57,.6,.14,1],KOYU=[.085,.087,.092,.26,1],STOP=[.13,.005,.004,.14,0],LED=[1,.02,.01,.3,0],TAB=[.008,.008,.009,.95,0];
const lp=(a,b,t)=>a+(b-a)*t,oku=(T,x)=>{x=Math.abs(x);if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0])return lp(T[i-1][1],T[i][1],(x-T[i-1][0])/(T[i][0]-T[i-1][0]));return T[T.length-1][1]};
// alt: gövde renginin bittiği çizgi [x,y]; tk: tampon altının arkada yükseldiği kot (orta, kenar); st: stop çizgileri (x>0, aynası da çizilir); eg: egzoz [x,y,rx,ry,koyu]; yk: yan kanal [x0,x1,y0,y1,dilim]; iz: ön ızgara [x,y0,y1,adım]
const kor={alt:[[0,.425],[.62,.425],[.72,.53],[1,.57]],tk:[.25,.32],st:[[[.36,.836],[.40,.778],[.64,.767],[.85,.778],[.862,.80],[.855,.834],[.62,.838]]],eg:[[.462,.325,.075,.048,0]],iz:[.44,.325,.597,.036]};
const D={0:kor,
 1:{alt:[[0,.415],[.66,.415],[.74,.35],[1,.34]],tk:[.25,.31],st:[[.165,.31],[.355,.50],[.545,.69]].map(([a,b])=>[[a+.018,.803],[b-.018,.803],[b-.018,.862],[a+.018,.862],[a+.018,.803]]),eg:[[.40,.325,.05,.05,0],[.53,.325,.05,.05,0]],yk:[.76,.83,.42,.60,4]},
 2:{alt:[[0,.50],[.8,.50],[1,.52]],st:[[[.83,.815],[.83,1.06]],[[.875,.815],[.885,1.06]]],eg:[[.56,.43,.07,.045,0]],iz:[.40,.50,.80,.05]},
 3:{alt:[[0,.415],[.5,.415],[.62,.345],[1,.33]],tk:[.25,.31],st:[[[-.86,.749],[.86,.749]],...[.60,.68,.76].map(x=>[[x,.728],[x+.05,.728]])],bir:1,eg:[[.066,.325,.038,.038,1],[.165,.325,.038,.038,1]],yk:[.75,.825,.41,.62,4]},
 4:{alt:[[0,.425],[.62,.425],[.74,.49],[1,.52]],tk:[.255,.31],st:[[[.56,.905],[.84,.908],[.845,.82],[.64,.812],[.575,.82]]],eg:[[.435,.325,.052,.052,0]],yk:[.77,.85,.34,.48,3]},
 5:{alt:[[0,.455],[.68,.455],[.77,.37],[1,.35]],tk:[.265,.32],st:[[[.42,.853],[.62,.845],[.84,.862],[.843,.92],[.70,.922]],[[.41,.915],[.60,.915]]],eg:[[.40,.365,.05,.05,1],[.518,.365,.05,.05,1]],yk:[.745,.825,.44,.64,4]},
 7:{alt:[[0,.575],[.70,.575],[.82,.47],[1,.45]],tk:[.262,.33],st:[[[.45,.739],[.765,.737],[.782,.722],[.765,.708],[.45,.704]]],eg:[[.10,.495,.058,.058,1]],yk:[.86,.93,.52,.72,4]},
 8:{alt:[[0,.43],[.68,.43],[.78,.36],[1,.34]],tk:[.27,.31],st:[[[-.87,.878],[.87,.878]],[[.62,.855],[.86,.857]]],bir:1,eg:[],yk:[.755,.825,.40,.58,3]},
 9:{alt:[[0,.415],[.68,.415],[.77,.35],[1,.34]],tk:[.30,.32],st:[[[.45,.945],[.84,.945],[.846,.88],[.64,.872],[.44,.88]],[[.60,.91],[.80,.912]]],eg:[[.51,.352,.068,.045,0]],kc:[.42,.70]},
 11:{st:[[[.735,.72],[.785,.72]],[[.735,.795],[.785,.795]],[[.735,.87],[.785,.87]]],eg:[[.56,.302,.066,.036,0]]},
 23:{alt:[[0,.60],[.76,.60],[.88,.49],[1.1,.47]],tk:[.262,.34],st:[[[.46,.75],[.79,.748],[.808,.732],[.79,.712],[.46,.708]],[[.46,.73],[.62,.73]]],eg:[[.115,.505,.062,.052,1]],yk:[.90,.98,.52,.74,5]},
 24:{alt:[[0,.41],[.5,.41],[.60,.50],[1.1,.54]],tk:[.25,.32],st:[[[-.88,.749],[.88,.749]],...[.62,.70,.78].map(x=>[[x,.728],[x+.05,.728]])],bir:1,eg:[[.068,.325,.040,.040,1],[.17,.325,.040,.040,1]],yk:[.81,.90,.36,.62,5]}};
D[25]={...kor,alt:[[0,.42],[.64,.42],[.76,.33],[1.1,.32]],st:[[[.37,.836],[.42,.778],[.66,.767],[.87,.778],[.885,.80],[.875,.834],[.64,.838]],[[.46,.806],[.80,.806]]],eg:[[.476,.325,.080,.050,1]],yk:[.80,.87,.38,.60,4],iz:[.45,.325,.585,.030]};
// ışın: z boyunca, gövdenin dış yüzü
const isinZ=G=>{const T=[];for(const g of G)if(g)for(let i=0;i<g.I.length;i+=3){const t=[0,1,2].map(k=>g.V[g.I[i+k]]);T.push([Math.min(t[0][0],t[1][0],t[2][0]),Math.max(t[0][0],t[1][0],t[2][0]),Math.min(t[0][1],t[1][1],t[2][1]),Math.max(t[0][1],t[1][1],t[2][1]),...t])}
 return(x,y,yn)=>{let en=null;for(const[a,b,c,d,p,q,r]of T){if(x<a||x>b||y<c||y>d)continue;const A=(q[0]-p[0])*(r[1]-p[1])-(r[0]-p[0])*(q[1]-p[1]);if(Math.abs(A)<1e-12)continue;const u=((x-p[0])*(r[1]-p[1])-(r[0]-p[0])*(y-p[1]))/A,v=((q[0]-p[0])*(y-p[1])-(x-p[0])*(q[1]-p[1]))/A;if(u<-1e-6||v<-1e-6||u+v>1+1e-6)continue;const z=p[2]+u*(q[2]-p[2])+v*(r[2]-p[2]);if(z*yn<=0)continue;if(en===null||z*yn>en*yn)en=z}return en}};
// yüzeye yapışan şerit: P çizgisi (x,y), w genişlik
const serit=(g,Y,P,w,m,yn,pay=.006,ad=.03)=>{const S=[];for(let i=0;i<P.length-1;i++){const L=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]),n=Math.max(1,Math.ceil(L/ad));for(let k=i?1:0;k<=n;k++)S.push([lp(P[i][0],P[i+1][0],k/n),lp(P[i][1],P[i+1][1],k/n)])}
 const kap=Math.hypot(S[0][0]-S[S.length-1][0],S[0][1]-S[S.length-1][1])<1e-6,yon=S.map((p,i)=>{const a=i?S[i-1]:kap?S[S.length-2]:p,b=i<S.length-1?S[i+1]:kap?S[1]:p,u=bi([p[0]-a[0],p[1]-a[1],0]),v=bi([b[0]-p[0],b[1]-p[1],0]),n0=[-u[1]||0,u[0]||0],n1=[-v[1]||0,v[0]||0];const o=[n0[0]+n1[0],n0[1]+n1[1]],l=Math.hypot(...o)||1,c=Math.max(.5,(n0[0]*n1[0]+n0[1]*n1[1]+1)/2)**.5;return[o[0]/l/c,o[1]/l/c]});
 const K_=S.map((p,i)=>[-1,1].map(s=>{const x=p[0]+yon[i][0]*w/2*s,y=p[1]+yon[i][1]*w/2*s,z=Y(x,y,yn);return z===null?null:[x,y,z+pay*yn]}));for(let i=0;i<K_.length-1;i++){const[a,b]=K_[i],[d,c]=K_[i+1];if(a&&b&&c&&d&&Math.abs(a[2]-d[2])<.09&&Math.abs(a[2]-b[2])<.07)g.dort(a,d,c,b,m,[0,0,yn])}};
const ayna=P=>P.map(([x,y])=>[-x,y]);
// yuvarlak ya da oval egzoz ucu: dudak, dış yüz, siyah iç
const egzoz=(g,Y,x,y,rx,ry,m,n)=>{let z0=9;for(let i=0;i<12;i++){const a=i/12*6.2832,z=Y(x+rx*.8*Math.cos(a),y+ry*.8*Math.sin(a),-1);if(z!==null)z0=Math.min(z0,z)}if(z0>8)return;const z1=z0-.018,H=(r,z)=>[...Array(n+1)].map((_,i)=>{const a=i/n*Math.PI*2;return[x+rx*r*Math.cos(a),y+ry*r*Math.sin(a),z]}),A=H(1,z0+.10),B=H(1,z1),C=H(.80,z1-.004),E=H(.76,z1+.05),d=(P,Q,mm,nn)=>{for(let i=0;i<n;i++){const o=g.V.length,ko=(p,k)=>g.ko(p,nn(k/n*Math.PI*2),mm);const a=ko(P[i],i),b=ko(P[i+1],i+1),c=ko(Q[i+1],i+1),e=ko(Q[i],i),v=k=>g.V[k],q=nk(cr(ek(v(b),v(a),-1),ek(v(c),v(a),-1)),v(a).slice(3,6))>=0;q?g.I.push(a,b,c,a,c,e):g.I.push(a,c,b,a,e,c)}};
 d(A,B,m,a=>bi([Math.cos(a)/rx,Math.sin(a)/ry,0]));d(B,C,m,a=>bi([Math.cos(a)*.35,Math.sin(a)*.35,-1]));d(C,E,ICI,a=>[-Math.cos(a),-Math.sin(a),0]);const o=g.ko([x,y,z1+.05],[0,0,-1],ICI),e=E.map(p=>g.ko(p,[0,0,-1],ICI));for(let i=0;i<n;i++)g.I.push(o,e[i+1],e[i]);};
// ——— gövde gölgesi: her yönden derinlik haritası çizilir, köşe ne kadar gökyüzü görüyorsa o kadar aydınlık
const YON=[...Array(56)].map((_,i)=>{const y=1-2*(i+.5)/56,r=Math.sqrt(1-y*y),a=i*2.39996;return[r*Math.cos(a),y,r*Math.sin(a)]});
function golge(G,wh,R=190){const T=[];for(const g of G)for(let i=0;i<g.I.length;i+=3)T.push(g.V[g.I[i]],g.V[g.I[i+1]],g.V[g.I[i+2]]);for(const w of wh)T.push(...w);
 return YON.map(d=>{const u=bi(cr(Math.abs(d[1])>.9?[1,0,0]:[0,1,0],d)),v=cr(d,u),S=R/6.4,Z=new Float32Array(R*R).fill(-99),c=[0,.7,0],pr=p=>{const q=[p[0]-c[0],p[1]-c[1],p[2]-c[2]];return[nk(q,u)*S+R/2,nk(q,v)*S+R/2,nk(q,d)]};for(let i=0;i<T.length;i+=3){const a=pr(T[i]),b=pr(T[i+1]),e=pr(T[i+2]),A=(b[0]-a[0])*(e[1]-a[1])-(e[0]-a[0])*(b[1]-a[1]);if(Math.abs(A)<1e-7)continue;const x0=Math.max(0,Math.ceil(Math.min(a[0],b[0],e[0])-.5)),x1=Math.min(R-1,Math.floor(Math.max(a[0],b[0],e[0])-.5)),y0=Math.max(0,Math.ceil(Math.min(a[1],b[1],e[1])-.5)),y1=Math.min(R-1,Math.floor(Math.max(a[1],b[1],e[1])-.5));for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const X=x+.5-a[0],Y=y+.5-a[1],p=(X*(e[1]-a[1])-(e[0]-a[0])*Y)/A,q=((b[0]-a[0])*Y-X*(b[1]-a[1]))/A;if(p<0||q<0||p+q>1)continue;const z=a[2]+p*(b[2]-a[2])+q*(e[2]-a[2]);if(z>Z[y*R+x])Z[y*R+x]=z}}
  return(p)=>{const q=pr(p),x=Math.floor(q[0]),y=Math.floor(q[1]);return x<0||y<0||x>=R||y>=R||Z[y*R+x]<q[2]+.035}})}
const aoYaz=(g,H,taban)=>{const C=new Map();for(const v of g.V){const n=[v[3],v[4],v[5]],k=[v[0],v[1],v[2],...n].map(x=>Math.round(x*80)).join();let a=C.get(k);if(a===undefined){let s=0,t=0;const p=[v[0]+n[0]*.03,v[1]+n[1]*.03,v[2]+n[2]*.03];YON.forEach((d,i)=>{const w=nk(d,n);if(w<=.02)return;t+=w;if(H[i](p))s+=w*(d[1]<-.08?.42:1)});a=Math.max(taban,Math.min(1,(t?s/t:1)*1.28));C.set(k,a)}v.push(a)}};
const PRO=process.argv[2]?.split(',').map(Number),yeni={0:[],1:[]};
for(let m=0;m<F0.H.meta.length;m++){if(PRO&&!PRO.includes(m))continue;const A=D[m]||{},W=F0.H.meta[m].w,zr=Math.min(...W.map(q=>q[3])),san=[];
 for(const l of[0,1,2]){const F=l?F1:F0,o={};for(const g of['paint','det','int','hl','tl','glass'])o[g]=coz(F,m,g,l)||new Ag();const zen=Math.min(...o.paint.V.map(v=>v[2])),n=[22,14,8][l];
  if(A.tk){const z0=zr-.37,yc=v=>v[2]>z0?-1:lp(.14,lp(A.tk[0],A.tk[1],Math.min(1,Math.max(0,(Math.abs(v[0])-.45)/.2))),Math.min(1,(z0-v[2])/(z0-zen-.10)));o.paint=o.paint.kes(v=>v[1]-yc(v));o.det=o.det.kes(v=>v[1]-yc(v));
   // kesilen yere siyah taban
   const X=[-.70,-.60,-.45,.45,.60,.70],Z=[z0,lp(z0,zen,.4),zen+.30,zen+.16];for(let j=0;j<3;j++)for(let i=0;i<5;i++){const p=(x,z)=>[x,yc([x,0,z-1e-4])+.012,z];o.det.dort(p(X[i],Z[j]),p(X[i+1],Z[j]),p(X[i+1],Z[j+1]),p(X[i],Z[j+1]),TAB,[0,-1,0])}}
  if(A.alt){const f=v=>v[2]>zr-.30?1:v[1]-oku(A.alt,v[0]),b=o.paint.kes(v=>-f(v));o.paint=o.paint.kes(f);for(const v of b.V)v.splice(6,5,...SIY);o.det.kat(b)}
  const Y=isinZ([o.paint,o.det,o.tl,o.glass,o.hl]);
  if(l<2&&A.st){// stop: koyu kırmızı gövde, üstünde ince ışık çizgileri
   const e=new Ag();for(const v of o.tl.V)v.splice(6,5,...STOP);for(const P of A.st){serit(e,Y,P,m===2||m===11?.024:.0145,LED,-1);if(!(A.bir&&P[0][0]<0))serit(e,Y,ayna(P),m===2||m===11?.024:.0145,LED,-1)}o.det.kat(o.tl);o.tl=e}
  if(l<2&&A.yk){const[x0,x1,y0,y1,k]=A.yk;for(const s of[-1,1]){const P=(x,y)=>[s*x,y];const q=l?5:8;for(let i=0;i<q;i++){const x=lp(x0,x1,(i+.5)/q);serit(o.det,Y,[P(x,y0),P(x-.012,y1)],(x1-x0)/q+.0005,ICI,-1,.007,l?.03:.015)}for(let i=0;i<=k;i++){const y=lp(y0,y1,i/k);serit(o.det,Y,[P(x0,y+.012),P(x1,y)],.010,SIY,-1,.014,.015)}}}
  if(A.eg)for(const[x,y,rx,ry,k]of A.eg)for(const s of[-1,1])egzoz(o.det,Y,s*x,y,rx,ry,k?KOYU:KROM,n);
  if(A.iz&&l<2){const[x,y0,y1,ad]=A.iz;for(const v of o.det.V)if(v[2]>1.6&&Math.abs(v[0])<x+.02&&v[1]>y0-.02&&v[1]<y1+.02&&v[6]>.05&&v[6]<.5)v.splice(6,5,.010,.0105,.012,.55,.2);const n=Math.round(x*2/ad),G=isinZ([o.paint,o.det]);for(let i=0;i<=n;i++){const X=lp(-x+.03,x-.03,i/n),k=Math.max(0,Math.abs(X)-x*.72)*.9;serit(o.det,G,[[X,y0+.012+k*.5],[X,y1-.008-k]],.010,KOYU,1,.012,.08)}}
  if(A.kc)serit(o.det,Y,[[-A.kc[1],A.kc[0]],[A.kc[1],A.kc[0]]],.014,KROM,-1,.008);
  // gölge: tekerler silindir olarak örter
  const wh=W.map(([,x,y,z])=>{const T=[],k=14;for(let i=0;i<k;i++){const p=(a,X)=>[X,y+y*Math.cos(a),z+y*Math.sin(a)],a=i/k*6.2832,b=(i+1)/k*6.2832,X0=x-.11,X1=x+.11;T.push(p(a,X0),p(b,X0),p(b,X1),p(a,X0),p(b,X1),p(a,X1),[X1,y,z],p(a,X1),p(b,X1),[X0,y,z],p(a,X0),p(b,X0))}return T}),H=golge([o.paint,o.det,o.int],wh);
  for(const g of['paint','det','int']){aoYaz(o[g],H,g==='int'?.16:.14);for(const v of o[g].V){const a=v.pop();if(g==='paint'){v[6]=v[7]=v[8]=a*a}else for(let k=6;k<9;k++)v[k]*=lp(1,a,g==='int'?.9:.8)}}
  for(const g in o){if(!o[g].I.length)continue;F.H.L=F.H.L.filter(h=>!(h.m===m&&h.g===g&&h.l===l));yeni[l?1:0].push({m,g,l,...paketle(o[g])});san.push(g+l+':'+o[g].I.length/3)}}
 console.log(m,F0.H.meta[m].id,san.join(' '))}
if(!PRO)for(const F of[F0,F1])F.H.meta[0].detay=1;
if(process.env.KURU){F0.f=process.env.KURU+'/araclar0.bin';F1.f=process.env.KURU+'/araclar.bin'}yaz(F1,yeni[1],[]);yaz(F0,yeni[0],[]);
