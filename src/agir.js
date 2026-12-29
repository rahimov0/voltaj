// Ağır araçlar: otobüs, metrobüs, kamyon ve taksi tabelası. Dosyası yoktur, açılışta kurulur. Ağ düzeni arabalarınkiyle aynıdır, aynı boyayla çizilir:
// köşe başına 16 bayt [x y z parça][yön, madde][renk, parlaklık]. Parça 0 gövde, 1-4 teker (yarıçap 1). Madde 0 düz renk, 1 boya, 2 cam, 3 far, 4 stop
const K=3000,SIYAH=[.045,.047,.052],KOYU=[.10,.105,.115],GRI=[.52,.53,.55],CAM=[.05,.065,.08];
class Ag{constructor(){this.P=[];this.I=[]}
 d(a,n,r,m=0,g=.35,w=0){const v=x=>Math.max(-32767,Math.min(32767,Math.round(x*K)));this.P.push([v(a[0]),v(a[1]),v(a[2]),w,n,m,r,g]);return this.P.length-1}
 // dörtgen: köşeler dışarıdan bakınca saatin tersine
 q(a,b,c,d,r,m,g,w,N){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);const i=[a,b,c,d].map((p,j)=>this.d(p,N?N[j]:n,r,m,g,w));this.I.push(i[0],i[1],i[2],i[0],i[2],i[3])}
 kutu(x0,x1,y0,y1,z0,z1,r,m,g){const p=(a,b,c)=>[a?x1:x0,b?y1:y0,c?z1:z0];for(const f of[[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]])this.q(...f.map(q=>p(...q)),r,m,g)}
 // kasa: yandan görünen sıralar (yy) boyunca, uçları yuvarlatılmış gövde. renk(sıra, orta z, yan) maddeyi söyler, null boş bırakır
 kasa(yy,ZZ,renk,ucuk=0){const kes=(z,j)=>{const[y,x]=yy[j],q=ZZ.find(q=>q[0]===z),i=q[1];return[Math.max(.05,x-i),y,z+(z>0&&y>1?-(y-1)*ucuk*(i>0?1:0):0)]},Z=ZZ.map(q=>q[0]);
  const yn=(a,z,j)=>{const i=Z.indexOf(z),p=ZZ[Math.max(0,i-1)],q=ZZ[Math.min(ZZ.length-1,i+1)],dz=q[0]-p[0]||1,k=(q[1]-p[1])/dz,A=yy[Math.max(0,j-1)],B=yy[Math.min(yy.length-1,j+1)],t=[B[1]-A[1],B[0]-A[0]],n=[t[1],-t[0],k*t[1]],l=Math.hypot(...n)||1;return[a*n[0]/l,n[1]/l,n[2]/l]};
  for(const a of[1,-1])for(let i=0;i+1<Z.length;i++)for(let j=0;j+1<yy.length;j++){const r=renk(j,(Z[i]+Z[i+1])/2,a);if(!r)continue;const p=(z,j)=>{const e=kes(z,j);return[a*e[0],e[1],e[2]]},A=p(Z[i],j),B=p(Z[i+1],j),C=p(Z[i+1],j+1),D=p(Z[i],j+1),nn=[yn(a,Z[i],j),yn(a,Z[i+1],j),yn(a,Z[i+1],j+1),yn(a,Z[i],j+1)];
   // yön: +x yanında arkadan öne giderken dışarıdan sola bakılır
   if(a>0)this.q(B,A,D,C,r[0],r[1],r[2],0,[nn[1],nn[0],nn[3],nn[2]]);else this.q(A,B,C,D,r[0],r[1],r[2],0,nn)}
  const T=yy.length-1;for(let i=0;i+1<Z.length;i++){const r=renk(T,(Z[i]+Z[i+1])/2,0);if(!r)continue;const a=kes(Z[i],T),b=kes(Z[i+1],T);this.q([-b[0],b[1],b[2]],[b[0],b[1],b[2]],[a[0],a[1],a[2]],[-a[0],a[1],a[2]],r[0],r[1],r[2])}
  return kes}
 // ön ya da arka yüz: kasanın son halkasını kapatan, sıra sıra boyanan yüzey
 yuz(yy,z,ins,yon,renk,ucuk=0){for(let j=0;j+1<yy.length;j++){const e=k=>{const[y,x]=yy[k];return[Math.max(.05,x-ins),y,z+(yon>0&&y>1?-(y-1)*ucuk:0)]},a=e(j),b=e(j+1),S=[-1,-.72,-.4,.4,.72,1];for(let i=0;i<5;i++){const r=renk(j,i);if(!r)continue;const p=(q,s)=>[q[0]*s,q[1],q[2]];if(yon>0)this.q(p(a,S[i]),p(a,S[i+1]),p(b,S[i+1]),p(b,S[i]),r[0],r[1],r[2]);else this.q(p(a,S[i+1]),p(a,S[i]),p(b,S[i]),p(b,S[i+1]),r[0],r[1],r[2])}}}
 // teker: dışı +x. w 0 ise gövdeye bağlı durur
 teker(w,o){const n=16,p=o?(x,r,a)=>[o[0]+o[3]*x*o[1],o[1]+r*o[1]*Math.sin(a),o[2]+r*o[1]*Math.cos(a)]:(x,r,a)=>[x,r*Math.sin(a),r*Math.cos(a)],L=[[-.5,.93],[-.44,1],[-.06,1],[0,.93],[.01,.64],[-.10,.58],[-.12,.30],[.0,.24],[.02,0]],R=[SIYAH,SIYAH,SIYAH,[.06,.062,.068],GRI,[.38,.39,.41],GRI,[.30,.31,.33]];
  for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832;for(let j=0;j+1<L.length;j++){const A=L[j],B=L[j+1],k=j===5&&i%2?[.10,.10,.11]:R[j],Q=[p(A[0],A[1],a),p(A[0],A[1],b),p(B[0],B[1],b),p(B[0],B[1],a)];o&&o[3]<0?this.q(Q[0],Q[1],Q[2],Q[3],k,0,.4,w):this.q(Q[3],Q[2],Q[1],Q[0],k,0,.4,w)}}}
 davlumbaz(x,z,r){const n=12;for(const a of[1,-1])for(let i=0;i<n;i++){const u=i/n*3.1416,v=(i+1)/n*3.1416,f=t=>[a*(x+.008),.30+r*1.16*Math.sin(t)+.12,z+r*1.16*Math.cos(t)],o=[a*(x+.008),.34,z];a>0?this.q(o,f(v),f(u),o,SIYAH,0,0):this.q(o,f(u),f(v),o,SIYAH,0,0)}}
 bit(w,en,boy,yuk){const n=this.P.length,b=new ArrayBuffer(n*16),s=new Int16Array(b),t=new Int8Array(b),c=new Uint8Array(b);this.P.forEach(([x,y,z,p,N,m,r,g],i)=>{s.set([x,y,z,p],i*8);t.set([...N.map(v=>Math.round(Math.max(-1,Math.min(1,v))*127)),m],i*16+8);c.set([...r.map(v=>Math.round(v*255)),Math.round((1-g)*255)],i*16+12)});return{v:new Uint8Array(b),i:new Uint16Array(this.I),top:this.I.length,w,en,boy,yuk}}}
const B=[1,1,1],boya=(k=1)=>[[k,k,k],1,.7],duz=(r,g=.3)=>[r,0,g],cam=()=>[CAM,2,1];
// otobüs: boy, teker yerleri, körük (metrobüs)
function otobus(L,dingil,koruk,serit){const A=new Ag(),H=L/2,X=1.27,yy=[[.30,X-.06],[.42,X],[.92,X],[1.05,X],[2.35,X-.02],[2.52,X-.03],[2.86,X-.07],[3.0,X-.22],[3.06,X-.5]],Z=[[-H,.20],[-H+.10,.06],[-H+.3,0]];
 const ac=[-H+.3];let z=-H+.3;const kap=q=>koruk?[4.6,-3.1,-7.2].some(k=>Math.abs(q-k)<.62):[H-1.5,-.4].some(k=>Math.abs(q-k)<.62);
 while(z<H-.75){const k=koruk&&z>koruk[0]-.05&&z<koruk[1]-.05;const w=k?.13:1.34;z=Math.min(H-.4,z+(k?w:.09));if(!k){Z.push([z,0]);z=Math.min(H-.4,z+w-.09)}Z.push([z,k&&Math.round((z-koruk[0])/.13)%2?.10:0]);if(koruk&&z<koruk[0]&&z+1.43>koruk[0]){z=koruk[0];Z.push([z,0])}}
 Z.push([H-.3,0],[H-.10,.07],[H,.24]);const U=Z.filter((q,i)=>!i||q[0]-Z[i-1][0]>.004);const dar=new Set();U.forEach((q,i)=>{if(i&&q[0]-U[i-1][0]<.095)dar.add(((q[0]+U[i-1][0])/2).toFixed(3))});
 const inKo=q=>koruk&&q>koruk[0]&&q<koruk[1],R=(j,q,a)=>{if(inKo(q))return duz(j>6?KOYU:[.13,.135,.145],0);if(j===0)return duz(KOYU,.2);const kp=a<0&&kap(q),on=q>H-.4;if(j===3||(kp&&(j===2||j===1)))return dar.has(q.toFixed(3))&&!on?duz(SIYAH,.5):cam();if(j===4)return duz(SIYAH,.6);if(j===2)return serit?[serit,0,.6]:boya(.9);if(j===8)return boya(.93);return boya()};
 A.kasa(yy,U,R,.05);
 A.yuz(yy,H,.24,1,(j,i)=>j===0?duz(KOYU,.2):j===1?(i===2?duz([.16,.165,.18],.4):boya()):j===2?boya(.95):j===3?cam():j===4?duz(SIYAH,.6):j===5?(i===2||i===1||i===3?duz([.02,.02,.022],.8):boya()):boya(),.05);
 A.yuz(yy,-H,.20,-1,(j,i)=>j===0?duz(KOYU,.2):j===1?duz([.13,.135,.145],.2):j===2?boya(.9):j===3?(i>0&&i<4?cam():boya()):boya());
 // güzergâh tabelası: noktalı ışık yazı, plaka, silecekler, aynalar, çatı üstü klima
 const yz=H-(2.69-1)*.05+.012;let x=-.62;for(const w of[.10,.05,.10,0,.13,.09,.05,.12,.09,.13])x+=w?(A.kutu(-x-w,-x,2.60,2.76,yz-.02,yz,[1,.62,.12],0,0),w+.035):.09;
 A.kutu(-.26,.26,.44,.55,H-.01,H+.015,[.93,.93,.92],0,.2);A.kutu(-.26,.26,.60,.71,-H-.015,-H+.01,[.93,.93,.92],0,.2);for(const a of[1,-1]){A.kutu(Math.min(a*.74,a*1.0),Math.max(a*.74,a*1.0),.64,.79,H-.02,H+.012,B,3,.5);A.kutu(Math.min(a*.9,a*1.04),Math.max(a*.9,a*1.04),.98,1.34,-H-.012,-H+.02,B,4,.5);A.kutu(a*.5-.34,a*.5+.34,1.09,1.115,H+.005,H+.03,SIYAH,0,.2);A.kutu(Math.min(a*1.24,a*1.52),Math.max(a*1.24,a*1.52),2.42,2.47,H-.12,H-.05,SIYAH,0,.3);A.kutu(Math.min(a*1.38,a*1.56),Math.max(a*1.38,a*1.56),1.95,2.45,H-.16,H-.04,SIYAH,0,.5)}
 for(const c of koruk?[5.4,-5.6]:[1.2]){A.kutu(-.85,.85,3.02,3.27,c-1.25,c+1.25,[.86,.87,.88],0,.3);A.kutu(-.62,.62,3.27,3.285,c-1,c+1,KOYU,0,.1)}
 A.kutu(-1.1,1.1,.16,.36,-H+.6,H-.6,[.03,.03,.034],0,0);const r=.49,D=[dingil[0],dingil[dingil.length-1]];for(const z of dingil){A.davlumbaz(X,z,r)}if(dingil[2]!==undefined)for(const a of[1,-1])A.teker(0,[a*(X+.03),r,dingil[1],a]);for(let k=1;k<5;k++)A.teker(k);return A.bit([['Wheel_FL',X+.03,r,D[0]],['Wheel_RL',X+.03,r,D[1]]],1.45,H+.25,3.1)}
function kamyon(){const A=new Ag(),X=1.18,k=[[.42,X-.05],[.60,X],[1.25,X],[1.5,X],[2.32,X-.09],[2.55,X-.16],[2.68,X-.4]],Z=[[1.95,.04],[2.1,0],[2.30,0],[3.55,0],[3.72,0],[4.02,.05],[4.15,.20]];
 A.kasa(k,Z,(j,z)=>j===0?duz(KOYU,.2):j===3&&z>2.3&&z<4.1?(Math.abs(z-3.63)<.1?duz(SIYAH,.5):cam()):boya(),.16);A.yuz(k,4.15,.20,1,(j,i)=>j===0?duz(KOYU,.2):j===1?duz([.12,.125,.135],.3):j===3?cam():boya(j===2?.95:1),.16);A.yuz(k,1.95,.04,-1,()=>boya(.8));
 // yük kasası: köşe demirleri, oluklu yanlar, arka kapılar
 const y0=1.05,y1=3.35,x=1.22,z0=-4.25,z1=1.78,n=16;for(const a of[1,-1])for(let i=0;i<n;i++){const u=z0+(z1-z0)*i/n,v=z0+(z1-z0)*(i+1)/n,o=i%2?.0:.022,r=i===0||i===n-1?duz([.55,.56,.58],.4):duz(i%2?[.86,.86,.84]:[.92,.92,.90],.35),q=(z,y)=>[a*(x+o),y,z];const s=[[y0,1.55,r],[1.55,1.95,[[.10,.27,.52],0,.35]],[1.95,y1,r]];for(const[ya,yb,R]of s)a>0?A.q(q(v,ya),q(u,ya),q(u,yb),q(v,yb),R[0],R[1],R[2]):A.q(q(u,ya),q(v,ya),q(v,yb),q(u,yb),R[0],R[1],R[2])}
 A.q([-x,y1,z1],[x,y1,z1],[x,y1,z0],[-x,y1,z0],[.88,.88,.87],0,.2);A.q([-x,y0,z1],[x,y0,z1],[x,y1,z1],[-x,y1,z1],[.80,.80,.79],0,.2);A.q([x,y0,z0],[-x,y0,z0],[-x,y1,z0],[x,y1,z0],[.84,.84,.83],0,.3);for(const q of[-1.2,-.02,1.16])A.kutu(q,q+.05,y0+.05,y1-.05,z0-.03,z0,GRI,0,.5);for(const q of[-.5,.42])A.kutu(q,q+.04,y0+.1,y1-.1,z0-.05,z0,[.35,.36,.38],0,.5);
 A.kutu(-.5,.5,.55,1.05,z0+.05,2.2,[.06,.062,.068],0,.1);A.kutu(-1.12,1.12,.52,.64,z0-.02,z0+.08,[.20,.205,.22],0,.2);for(const a of[1,-1]){A.kutu(Math.min(a*.78,a*1.1),Math.max(a*.78,a*1.1),.68,.84,z0-.05,z0-.02,B,4,.5);A.kutu(Math.min(a*.62,a*1.12),Math.max(a*.62,a*1.12),.50,.98,-.3,1.0,a>0?[.62,.63,.65]:[.16,.165,.175],0,.5);A.kutu(Math.min(a*1.14,a*1.42),Math.max(a*1.14,a*1.42),1.72,2.25,3.72,3.86,SIYAH,0,.5);A.kutu(Math.min(a*.55,a*1.16),Math.max(a*.55,a*1.16),1.0,1.04,-3.3,-1.9,SIYAH,0,.2)}
 for(const a of[1,-1])A.kutu(Math.min(a*.66,a*.93),Math.max(a*.66,a*.93),.74,.92,4.13,4.165,B,3,.5);A.kutu(-.26,.26,.50,.61,4.15,4.17,[.93,.93,.92],0,.2);A.kutu(-.26,.26,.66,.77,z0-.05,z0-.02,[.93,.93,.92],0,.2);const r=.48;A.davlumbaz(X,2.95,r);for(let k=1;k<5;k++)A.teker(k);return A.bit([['Wheel_FL',X+.02,r,2.95],['Wheel_RL',X+.02,r,-2.6]],1.4,4.45,3.4)}
function tabela(){const A=new Ag();A.kutu(-.34,.34,0,.17,-.11,.11,[1,.93,.62],0,.4);A.kutu(-.22,.22,.045,.125,-.114,.114,[.08,.08,.09],0,.2);return A.bit([['Wheel_FL',0,.01,0],['Wheel_RL',0,.01,0]],0,0,.2)}
let H=null;
// boya renkleri (sRGB): otobüs, metrobüs, kamyon
export const AGR=[[.72,.10,.12],[.84,.86,.88],[.88,.88,.86]];
// oyun motorunun beklediği ölçüler: G, cars.js buildCar'ın verdiğiyle aynı alanlar
export const agirG=(k,G)=>{const m=agirAl().m[k-1],a=m.w[0],b=m.w[1],z=m.boy,bus=k<3;return{...G,ag:k,wb:[a[3],b[3]],tr:[a[1],b[1]],wr:a[2],wrr:b[2],top:m.yuk,zf:z-.2,zb:-z+.2,len:2*z-.4,wd:1.2,gen:4.5,hood:[0,1.2,z-1],hl:bus?[.87,.72,z-.22]:[.8,.83,z-.27],tl:bus?[.97,1.16]:[.94,.76],front:[0,.55,z],back:[-z+.2,1],fr:[z-.25,.8]}};
// sıra: 0 otobüs, 1 metrobüs, 2 kamyon, 3 taksi tabelası
export const agirAl=()=>H||(H=(()=>{const m=[otobus(12,[3.65,-3.25],null,[.93,.93,.92]),otobus(18.2,[6.4,.5,-5.7],[-1.75,-.45],[.78,.10,.14]),kamyon(),tabela()];return{k:K,m,meta:m}})());
