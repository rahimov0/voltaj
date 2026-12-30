// Tekerlek kurucu: lastik, jant, havalı disk ve kaliper. Birim ölçü: lastiğin dış yarıçapı 1, dış yüz +x. ayrinti.mjs kullanır.
import {Ag,bi,cr,ek} from './ag.mjs';
export const R={lastik:[.013,.013,.0135,.90,0],taban:[.017,.017,.0175,.95,0],oluk:[.004,.004,.004,.95,0],yanak:[.022,.022,.023,.72,0],yazi:[.085,.085,.088,.75,0],fici:[.045,.047,.052,.42,.85],koyu:[.018,.0185,.02,.30,.75],kara:[.008,.008,.009,.35,.6],parlak:[.50,.52,.55,.20,1],gumus:[.50,.52,.55,.30,.82],fume:[.12,.125,.135,.26,1],disk:[.33,.33,.34,.38,.62],diskic:[.035,.035,.037,.55,.7],yarik:[.03,.03,.032,.6,.5],krom:[.62,.65,.70,.08,1],krem:[.74,.70,.56,.40,0],bijon:[.30,.31,.33,.25,1]};
const S=Math.sin,C=Math.cos,P2=Math.PI*2,lp=(a,b,t)=>a+(b-a)*t;
// (yarıçap, açı): dışarıdan bakınca 0 yukarı, saat yönünde
const ks=(x,r,a)=>[x,r*C(a),-r*S(a)];
// dönel yüzey. P: [x, r, malzeme, keskin]: malzeme bu noktadan sonraki şeridin, keskin=1 ise burada kenar kırılır
export const torna=(g,P,n,a0=0,a1=P2)=>{const N=[];for(let j=0;j<P.length-1;j++){const dx=P[j+1][0]-P[j][0],dr=P[j+1][1]-P[j][1],l=Math.hypot(dx,dr)||1;N.push([-dr/l,dx/l])}
 const ort=(a,b)=>{const x=a[0]+b[0],y=a[1]+b[1],l=Math.hypot(x,y)||1;return[x/l,y/l]};
 for(let j=0;j<P.length-1;j++){const p=P[j],q=P[j+1],u=j&&!p[3]?ort(N[j-1],N[j]):N[j],v=j<P.length-2&&!q[3]?ort(N[j],N[j+1]):N[j],b=g.V.length;for(let i=0;i<=n;i++){const a=lp(a0,a1,i/n);g.ko([p[0],p[1]*C(a),p[1]*S(a)],[u[0],u[1]*C(a),u[1]*S(a)],p[2]);g.ko([q[0],q[1]*C(a),q[1]*S(a)],[v[0],v[1]*C(a),v[1]*S(a)],p[2])}for(let i=0;i<n;i++){const o=b+i*2;g.I.push(o,o+2,o+1,o+1,o+2,o+3)}}return g};
const yuz=(g,a,b,c,d,m,n)=>g.dort(a,b,c,d,m,n);
// kol: orta çizgi K=[{r,a,w,x,d}] (yarıçap, açı, yarı genişlik, yüz yüksekliği, derinlik). Üst yüz, pah ve yanlar
const kol=(g,K,ust,yan,pah=.45)=>{for(let i=0;i<K.length-1;i++){const k=[K[i],K[i+1]],nok=(q,s,x)=>ks(x,Math.hypot(q.r,s),q.a+Math.atan2(s,q.r)),e=k.map(q=>({L:nok(q,-q.w,q.x-(q.p??.018)),l:nok(q,-q.w*(1-pah),q.x),r:nok(q,q.w*(1-pah),q.x),R:nok(q,q.w,q.x-(q.p??.018)),dL:nok(q,-q.w*1.08,q.x-q.d),dR:nok(q,q.w*1.08,q.x-q.d)}));
  const[a,b]=e,t=bi(ek(b.l,a.l,-1)),y=bi(cr(t,[1,0,0]));/* y: kolun yanı */const sag=((a.R[1]-a.L[1])*y[1]+(a.R[2]-a.L[2])*y[2])>0?1:-1,ys=y.map(v=>v*sag),n0=bi(cr(ys,t)),nu=n0[0]>0?n0:n0.map(v=>-v);
  yuz(g,a.l,a.r,b.r,b.l,ust,nu);yuz(g,a.r,a.R,b.R,b.r,ust,bi(ek(nu,ys,1)));yuz(g,a.L,a.l,b.l,b.L,ust,bi(ek(nu,ys,-1)));if(q0(k)){yuz(g,a.R,a.dR,b.dR,b.R,yan,bi(ek(ys,[1,0,0],.15)));yuz(g,a.L,a.dL,b.dL,b.L,yan,bi(ek(ys.map(v=>-v),[1,0,0],.15)))}}return g};
const q0=k=>k[0].d>0;
// küçük silindir, ekseni x: bijon, göbek
const pul=(g,c,r,x0,x1,m,n,kap=m)=>{const T=new Ag();torna(T,[[x0,r,m],[x1-.25*r,r,m],[x1,r*.78,kap,1],[x1,.0001,kap]],n);T.tasi(p=>[p[0],p[1]+c[1],p[2]+c[2]]);return g.kat(T)};
// yanak yazısı: çizgilerden harf
const HARF={V:[[[0,1],[.5,0],[1,1]]],O:[[[.15,0],[0,.2],[0,.8],[.15,1],[.85,1],[1,.8],[1,.2],[.85,0],[.15,0]]],L:[[[0,1],[0,0],[1,0]]],T:[[[0,1],[1,1]],[[.5,1],[.5,0]]],A:[[[0,0],[.5,1],[1,0]],[[.22,.32],[.78,.32]]],J:[[[.9,1],[.9,.2],[.7,0],[.2,0],[0,.22]]]};
export const yazi=(g,t,a0,r0,h,X,m)=>{const w=h*.86,ar=h*.42,top=t.length*w+(t.length-1)*ar,rm=r0+h/2,kal=h*.10;[...t].forEach((c,i)=>{const u0=-top/2+i*(w+ar),P=([u,v])=>[u0+u*w,v*h];for(const L of HARF[c])for(let k=0;k<L.length-1;k++){const a=P(L[k]),b=P(L[k+1]),d=bi([b[0]-a[0],b[1]-a[1],0]),nn=[-d[1]*kal,d[0]*kal],uz=[d[0]*kal*.8,d[1]*kal*.8],q=(p,s,e)=>{const u=p[0]+nn[0]*s+uz[0]*e,r=r0+p[1]+nn[1]*s+uz[1]*e;return ks(X(r)+.012,r,a0+u/rm)};yuz(g,q(a,-1,-1),q(b,-1,1),q(b,1,1),q(a,1,-1),m,[1,0,0])}})};
// jant kolları: her biçim [açı kayması, genişlik] izlerinin yinelenmesi
const BICIM={
 // on ince kol (Kor GT)
 on:{n:10,k:[[[0,.020],[0,.026],[0,.034]]],d:.085},
 // beş kalın kol, ortası oluklu
 bes:{n:5,k:[[[0,.062],[0,.052],[0,.074]]],d:.11,oluk:1},
 // beş çift kol
 cift:{n:5,k:[[[-.16,.022],[-.13,.024],[-.115,.032]],[[.16,.022],[.13,.024],[.115,.032]]],d:.09},
 // beş Y kol
 y:{n:5,k:[[[0,.050],[-.10,.028],[-.20,.034]],[[0,.050],[.10,.028],[.20,.034]]],d:.095},
 // on V kol: iki yana açılır
 v:{n:7,k:[[[-.05,.026],[-.10,.021],[-.155,.029]],[[.05,.026],[.10,.021],[.155,.029]]],d:.09},
 // on iki çok kol
 cok:{n:14,k:[[[0,.020],[0,.017],[0,.026]]],d:.08},
 // altı kalın kol (arazi)
 alti:{n:6,k:[[[0,.075],[0,.060],[0,.085]]],d:.12,oluk:1},
 // eğik süper araç kolu
 egik:{n:9,k:[[[-.16,.030],[-.03,.025],[.09,.036]]],d:.10},
 // türbin kanadı (elektrikli)
 turbin:{n:9,k:[[[-.10,.040],[.10,.072],[.26,.105]]],d:.05}};
export const teker=(l,o)=>{const g=new Ag(),{h,j}=o,n=[40,24,12][l],u=o.ust||R.parlak,y=o.yan||R.koyu,dis=o.dudak||u,ic=j-.05,q=h/.39;
 // lastik ve jant kasnağı tek profilde: içeriden dışarıya
 const YP=[[h*.93,.95],[h*.985,.905],[h,.87],[h*.985,j+.045],[h*.95,j+.018]],X=r=>{for(let i=0;i<YP.length-1;i++)if(r<=YP[i][1]&&r>=YP[i+1][1])return lp(YP[i][0],YP[i+1][0],(YP[i][1]-r)/(YP[i][1]-YP[i+1][1]));return h*.95};
 const L=R.lastik,T=R.taban,O=R.oluk,P=l===2?[[-h*.86,.975,T],[h*.80,.99,L],[h,.87,L],[h*.94,j,dis,1],[h*.80,ic,R.fici],[-h*.4,ic-.03,R.fici]]
  :l===1?[[-h*.97,.88,L],[-h*.90,.965,T],[-h*.74,.996,T],[h*.74,.996,T],[h*.90,.965,L],[h,.86,L],[h*.95,j+.018,dis,1],[h*.90,j-.015,dis],[h*.80,ic,R.fici],[-h*.7,ic-.03,R.fici]]
  :[[-h*.95,j+.02,L],[-h,.86,L],[-h*.93,.95,T],[-h*.80,.990,T],[-h*.52,.999,O,1],[-h*.44,.999,T,1],[-h*.06,1,O,1],[h*.06,1,T,1],[h*.44,.999,O,1],[h*.52,.999,T,1],[h*.80,.990,T],[h*.93,.95,L],[h*.985,.905,L],[h,.87,o.serit||L],[h*.985,j+.045,R.yanak,1],[h*.95,j+.018,dis,1],[h*.925,j,dis],[h*.90,j-.022,dis,1],[h*.80,ic,R.fici],[h*.1,ic-.02,R.fici],[-h*.75,ic-.035,R.fici]];
 if(o.eski&&l<2){torna(g,[[h*.93,.80,L],[h*.985,.76,L],[h*.985,j+.05,L],...P.slice(l?6:15)],n);for(let i=0;i<o.eski.I.length;i+=3){const T=[0,1,2].map(k=>o.eski.V[o.eski.I[i+k]]);if(T.every(v=>v[9]>.8&&v[10]<.1&&v[6]<.03&&Math.hypot(v[1],v[2])>j-.01)&&!T.every(v=>v[0]>0&&Math.hypot(v[1],v[2])<.80))g.I.push(...T.map(v=>{g.V.push(v);return g.V.length-1}))}}else torna(g,P,n);
 if(l===0&&!o.eski){// omuz blokları: taban çizgilerinin arasında enine kısa oluklar
  for(let i=0;i<n;i++)for(const s of[1,-1]){const a=(i+(s>0?0:.5))/n*P2,w=.008,p=(x,r,da)=>ks(x*s,r,a+da);yuz(g,p(h*.60,1.0015,-w),p(h*.60,1.0015,w),p(h*.86,.9785,w+.02),p(h*.86,.9785,-w+.02),O,bi([.2*s,C(a),-S(a)]))}
  if(!o.serit&&!o.yazisiz)for(const a of[0,Math.PI])yazi(g,'VOLTAJ',a,j+(1-j)*.245,(1-j)*.33,X,R.yazi)}
 // disk
 if(!o.kapak&&!o.disksiz){const dr=ic-.10,xd=h*.12;if(l===0){torna(g,[[-xd*.3,dr,R.diskic,1],[xd,dr,R.disk,1],[xd,dr*.60,R.diskic,1],[xd+.05*q,dr*.56,R.diskic,1],[xd+.05*q,.16,R.diskic]],28);
   for(let i=0;i<12;i++){const a=i/12*P2,p=(r,b,w)=>ks(xd+.002,r,a+b+w/r);yuz(g,p(dr*.68,0,-.007),p(dr*.68,0,.007),p(dr*.94,.13,.007),p(dr*.94,.13,-.007),R.yarik,[1,0,0])}}
  else if(l===1)torna(g,[[xd,dr,R.disk],[xd,dr*.58,R.diskic,1],[xd,.14,R.diskic]],16);else torna(g,[[0,ic,R.diskic],[0,.001,R.diskic]],8)}
 // kollar
 const xg=h*(o.cukur??.58),xk=h*.84,rg=o.gobek||.165;
 if(o.kapak)o.kapak(g,l,{h,j,ic,n,u,y,torna,ks,yuz,pul,R});
 else{const B=BICIM[o.bicim],rk=ic+.004;for(let i=0;i<B.n;i++)for(const iz of B.k){const f=(t)=>{const k=t*2,a=Math.min(1,k|0),e=k-a,p=iz[a],w=iz[Math.min(2,a+1)];return{r:lp(rg*.92,rk,t),a:i/B.n*P2+lp(p[0],w[0],e),w:lp(p[1],w[1],e)*(o.kalin||1),x:lp(xg,xk,Math.pow(t,1.5)),d:l===2?0:B.d*q*lp(1.25,1,t)}},st=l===0?[0,.3,.65,1]:l===1?[0,.5,1]:[0,1];
   if(l===0)kol(g,st.map(f),u,y,B.oluk?.25:.45);else if(l===1){const K=st.map(f);for(let k=0;k<K.length-1;k++){const a=K[k],b=K[k+1],p=(e,s,x)=>ks(x,Math.hypot(e.r,s),e.a+Math.atan2(s,e.r));yuz(g,p(a,-a.w,a.x),p(a,a.w,a.x),p(b,b.w,b.x),p(b,-b.w,b.x),u);if(k)for(const s of[1,-1])yuz(g,p(a,a.w*s,a.x),p(a,a.w*s,a.x-a.d),p(b,b.w*s,b.x-b.d),p(b,b.w*s,b.x),y,bi([.1,S(-a.a)*s,-C(a.a)*s]))}}
   else{const a=f(0),b=f(1),p=(e,s)=>ks(e.x,Math.hypot(e.r,s),e.a+Math.atan2(s,e.r));if(B.n*B.k.length<=10||!(i&1))yuz(g,p(a,-a.w*1.2),p(a,a.w*1.2),p(b,b.w*1.2),p(b,-b.w*1.2),u)}
   // kalın kolun ortasındaki oluk
   if(B.oluk&&l===0){const K=[.12,.5,.93].map(f);for(let k=0;k<2;k++){const p=(e,s)=>ks(e.x+.0035,Math.hypot(e.r,s),e.a+Math.atan2(s,e.r)),a=K[k],b=K[k+1];yuz(g,p(a,-a.w*.30),p(a,a.w*.30),p(b,b.w*.30),p(b,-b.w*.30),y)}}}
  // göbek, bijonlar, kapak
  if(l===2)torna(g,[[xg+.01,rg*1.15,y],[xg+.02,.001,y]],6);else{torna(g,[[xg-.10*q,rg*1.02,y],[xg-.01,rg,u,1],[xg+.006,rg*.90,u,1],[xg+.004,rg*.52,y,1],[xg-.02,rg*.48,y,1]],l?12:20);const b=l?0:5;for(let i=0;i<b;i++){const a=(i+.5)/b*P2,c=ks(0,rg*.70,a);pul(g,c,rg*.115,xg-.004,xg+.022,R.bijon,6)}
   torna(g,[[xg-.02,rg*.46,y],[xg+.026,rg*.44,o.arma||R.kara,1],[xg+.034,rg*.36,o.arma||R.kara],[xg+.036,.001,o.arma||R.kara]],l?8:14)}}
 return g};
// kaliper: tepede durur (açı 0), oyun onu dingile göre çevirir. Kendi düzlemine göre bakışıktır, sağda ve solda aynı ağ kullanılır
export const kaliper=(o,renk,yz=R.gumus)=>{const g=new Ag(),{h,j}=o,q=h/.39,ic=j-.05,dr=ic-.10,xd=h*.12,x0=-h*.30,x1=Math.min(xd+.115*q,h*(o.cukur??.58)-.09*q),r0=dr*.66,r1=ic-.045,A=.47,n=6,k=.03*q;
 // dış yüz pahlı, tepe kavisli, uçlar kapalı
 for(let i=0;i<n;i++){const a=lp(-A,A,i/n),b=lp(-A,A,(i+1)/n),uc=t=>1-.16*Math.pow(Math.abs(t)/A,3),p=(x,r,t)=>ks(x,r,t),ra=r0+(r1-r0)*0,Q=[[x0,r1,0],[x1-k,r1,0],[x1,r1-k*1.1,1],[x1,r0+k,1],[x1-k,r0,0]];const rr=(r,t)=>r>(r0+r1)/2?r*lp(1,uc(t),.5):r;
  for(let e=0;e<Q.length-1;e++){const[X0,Ra]=Q[e],[X1,Rb]=Q[e+1],dx=X1-X0,dR=Rb-Ra,l=Math.hypot(dx,dR),m=(a+b)/2,N=[-dR/l,dx/l*C(m),-dx/l*S(m)];yuz(g,p(X0,rr(Ra,a),a),p(X0,rr(Ra,b),b),p(X1,rr(Rb,b),b),p(X1,rr(Rb,a),a),renk,N)}}
 for(const s of[1,-1]){const t=A*s,N=[0,-S(t)*s,-C(t)*s],p=(x,r)=>ks(x,r,t);yuz(g,p(x0,r1*.92),p(x1-k*.5,r1*.92),p(x1-k*.5,r0),p(x0,r0),renk,N)}
 // köprü cıvataları ve üç açık çizgiden yazı
 for(const a of[-.33,.33]){pul(g,ks(0,lp(r0,r1,.5),a),.022*q,x1-.01,x1+.012,R.bijon,6)}
 for(let i=0;i<6;i++){const a=lp(-.17,.17,(i+.5)/6),w=.019,p=(r,s)=>ks(x1+.002,r,a+s*w);yuz(g,p(lp(r0,r1,.40),-1),p(lp(r0,r1,.40),1),p(lp(r0,r1,.64),1),p(lp(r0,r1,.64),-1),yz,[1,0,0])}
 return g};
// kapaklı jantlar
export const RETRO=(g,l,{h,j,torna,ks,yuz,R})=>{const n=[36,20,10][l],r0=j-.045;torna(g,[[h*.80,r0,R.krem],[h*.52,r0-.05,R.krem],[h*.46,r0-.13,R.krem],[h*.50,.40,R.krem]],n);torna(g,[[h*.44,.44,R.krom],[h*.62,.43,R.krom],[h*.66,.40,R.krom,1],[h*.60,.37,R.krom],[h*.78,.27,R.krom],[h*.90,.14,R.krom],[h*.93,.0005,R.krom]],n);if(l<2)for(let i=0;i<12;i++){const a=i/12*Math.PI*2,x=h*.475+.006,p=(r,b)=>ks(x+(r-.5)*-.10,r,a+b);yuz(g,p(.475,-.075),p(.475,.075),p(.545,.075),p(.545,-.075),R.kara,[1,0,0])}};
export const LIMUZIN=(g,l,{h,j,torna,ks,yuz,R})=>{const n=[40,24,12][l],r0=j-.045;torna(g,[[h*.84,r0,R.gumus],[h*.74,r0-.03,R.gumus,1],[h*.66,r0-.05,R.fume],[h*.70,.20,R.fume,1],[h*.86,.19,R.krom],[h*.90,.15,R.krom,1],[h*.88,.13,R.kara],[h*.89,.0005,R.kara]],n);const k=l===2?8:24;for(let i=0;i<k;i++){const a=i/k*Math.PI*2,w0=l===2?.03:.012,w1=l===2?.07:.040,x0=h*.70,x1=h*.68,y=h*.075,p=(x,r,s)=>ks(x,Math.hypot(r,s),a+Math.atan2(s,r)),A=.24,B=r0-.075;yuz(g,p(x0+y,A,-w0),p(x0+y,A,w0),p(x1+y,B,w1),p(x1+y,B,-w1),R.parlak,[1,0,0]);if(l<2)for(const s of[1,-1])yuz(g,p(x0+y,A,s*w0),p(x0,A,s*w0*1.4),p(x1,B,s*w1*1.25),p(x1+y,B,s*w1),R.gumus,bi([.35,-Math.sin(a)*s,-Math.cos(a)*s]));if(!l)yuz(g,p(x1+y,B,-w1),p(x1+y,B,w1),p(x1,B+.02,w1),p(x1,B+.02,-w1),R.gumus,bi([.6,Math.cos(a),-Math.sin(a)]))}};
