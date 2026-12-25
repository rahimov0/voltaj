// Haritaya özel araçlar: baştan kurulan eski Sovyet ve Anadolu araçları, eldeki gövdelerden biçimi değiştirilen süper arabalar.
// Ölçüler gerçek araçların yayınlanmış ölçülerinden (metre); marka ve logo yoktur.
// Kullanım: npm i --no-save meshoptimizer && node uretim/yeni.mjs   (arazi.mjs'den sonra; yeniden çalıştırılabilir). Ardından: node uretim/hafif.mjs uzak yk oz
import {K,ac,coz,ek,cr,bi,nk,M,Ag,paketle,yaz} from './ag.mjs';
const ILK=17,F1=ac(K+'/araclar.bin',ILK),F0=ac(K+'/araclar0.bin',ILK);
const S=M.beyaz,KR=[.62,.63,.65,.12,1],SI=[.012,.012,.013,.55,.1],LA=[.02,.02,.021,.8,0],KU=[.028,.029,.032,.85,0],AMB=[.85,.30,.02,.3,0],KIR=[.55,.015,.012,.18,0],BEY=[.80,.80,.78,.25,0],BEZ=[.11,.115,.075,.95,0],GUM=[.60,.61,.63,.32,.55];
const sk=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)},lp=(a,b,t)=>a+(b-a)*t;
// tablo okuma: [[z,değer]…] z artan; düz: doğrusal, yoksa yumuşak (monoton kübik)
const oku=(T,z,duz)=>{if(typeof T==='number')return T;const n=T.length;if(z<=T[0][0])return T[0][1];if(z>=T[n-1][0])return T[n-1][1];let i=0;while(T[i+1][0]<z)i++;const[x0,y0]=T[i],[x1,y1]=T[i+1],h=x1-x0,t=(z-x0)/h,d=(y1-y0)/h;if(duz)return y0+(y1-y0)*t;const eg=j=>{if(j<=0||j>=n-1)return j<=0?(T[1][1]-T[0][1])/(T[1][0]-T[0][0]):(T[n-1][1]-T[n-2][1])/(T[n-1][0]-T[n-2][0]);const a=(T[j][1]-T[j-1][1])/(T[j][0]-T[j-1][0]),b=(T[j+1][1]-T[j][1])/(T[j+1][0]-T[j][0]);return a*b<=0?0:2*a*b/(a+b)},m0=eg(i),m1=eg(i+1);return y0+h*(t*d+t*(1-t)*((m0-d)*(1-t)-(m1-d)*t))};
// ——— sac: üçgenler toplanır, yönler kırılma açısına göre yumuşatılır; yüzler gövdenin dışına (ya da ters verilirse içine) bakar
class Sac{constructor(or){this.T=[];this.or=or||(p=>[0,.62,Math.max(-1.3,Math.min(1.3,p[2]))])}
 uc(a,b,c,m,ters){const n=cr(ek(b,a,-1),ek(c,a,-1)),l=Math.hypot(...n);if(l<1e-9)return;const o=[0,1,2].map(i=>(a[i]+b[i]+c[i])/3),d=nk(n,ek(o,this.or(o),-1));this.T.push((d<0)!==!!ters?[a,c,b,m]:[a,b,c,m])}
 iz(G,m,o={}){for(let j=0;j<G.length-1;j++)for(let i=0;i<G[j].length-1;i++){const a=G[j][i],b=G[j][i+1],c=G[j+1][i+1],d=G[j+1][i];if(!a||!b||!c||!d)continue;const f=k=>{const q=(...t)=>this.uc(...t.map(p=>[p[0]*k,p[1],p[2]]),m,o.ters);Math.hypot(...ek(a,c,-1))<Math.hypot(...ek(b,d,-1))?(q(a,b,c),q(a,c,d)):(q(a,b,d),q(b,c,d))};f(1);if(!o.tek)f(-1)}return this}
 bitir(g,aci=30,w=p=>p){const C=Math.cos(aci*Math.PI/180),mp=new Map(),k=p=>p.map(x=>Math.round(x*2e3)).join(),F=this.T.map(t=>{const p=t.slice(0,3).map(w),n=cr(ek(p[1],p[0],-1),ek(p[2],p[0],-1));return{p,n,u:bi(n),m:t[3]}});F.forEach(f=>f.p.forEach(p=>{const q=k(p);(mp.get(q)||mp.set(q,[]).get(q)).push(f)}));for(const f of F){g.I.push(...f.p.map(p=>{let n=[0,0,0];for(const e of mp.get(k(p)))if(nk(e.u,f.u)>C)n=ek(n,e.n);return g.ko(p,bi(n),f.m)}))}return g}}
const bos=()=>({paint:new Ag(),det:new Ag(),int:new Ag(),glass:new Ag(),hl:new Ag(),tl:new Ag()});
// ——— küçük parçalar
const kr=(l,a,b,c)=>[a,b,c][l];
// yuvarlak far: çelik halka, bombeli cam
const yfar=(o,x,y,z,r,l,yn=1,cer=KR)=>{const n=kr(l,28,14,8);o.det.boru([x,y,z-.05*yn],[x,y,z+.012*yn],r*1.04,cer,n,r);if(l<2)o.det.boru([x,y,z+.0121*yn],[x,y,z+.0125*yn],r*.93,KU,n);o.hl.kure([x,y,z+.006*yn],[r*.86,r*.86,.030],M.isik,n,kr(l,8,6,4))};
// dört köşe lamba: çerçeve ve cam
const kfar=(g,ag,x0,x1,y0,y1,z,yn,m,l,cer=KR,c=.008)=>{if(l<2&&cer)ag.det.kutu(x0-c,x1+c,y0-c,y1+c,z-.03,z+.006*yn,cer,.006);g.kutu(x0,x1,y0,y1,Math.min(z,z+.014*yn),Math.max(z,z+.014*yn),m,.006)};
const YAZI={0:'0e11131519110e',1:'040c040404040e',2:'0e11010204081f',3:'1f02040201110e',4:'02060a121f0202',5:'1f101e0101110e',6:'0608101e11110e',7:'1f010204080808',8:'0e11110e11110e',9:'0e11110f01020c',A:'0e11111f111111',B:'1e11111e11111e',C:'0e11101010110e',D:'1c12111111121c',E:'1f10101e10101f',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191513111111',O:'0e11111111110e',R:'1e11111e141211',T:'1f040404040404',U:'1111111111110e',X:'11110a040a1111',V:'11111111110a04',Z:'1f01020408101f','-':'0000000e000000'};
const plaka=(o,y,z,yn,t,l,w=.26,x=0)=>{const g=o.det,h=.056;g.kutu(x-w-.006,x+w+.006,y-h-.006,y+h+.006,Math.min(z-.008*yn,z),Math.max(z-.008*yn,z),SI,.003);const f=z+.0015*yn,q=(a,b,c,d,m,e=0)=>g.dort([a,b,f+e*yn],[c,b,f+e*yn],[c,d,f+e*yn],[a,d,f+e*yn],m,[0,0,yn]);q(x-w,y-h,x+w,y+h,BEY);if(l>1)return;const s=yn>0?1:-1,e=[...t].length*6-1,b=(w*1.72)/e;let u=x-s*(w*.80);q(x-s*w,y-h,x-s*w*.87,y+h,[.02,.12,.45,.4,0],.001);for(const c of t){const F=YAZI[c];if(F)for(let r=0;r<7;r++){const k=parseInt(F.substr(r*2,2),16);for(let i=0;i<5;){if(!(k>>(4-i)&1)){i++;continue}let j=i;while(j<5&&k>>(4-j)&1)j++;q(u+s*i*b,y+h*.62-(r+1)*h*1.24/7,u+s*j*b,y+h*.62-r*h*1.24/7,[.02,.02,.022,.6,0],.0012);i=j}}u+=s*6*b}};
// bükülmüş tampon: önden bakınca düz, uçları geriye döner
const tampon=(g,o)=>{const{w,z,y0,y1,d,m,l,yn,geri=.30,r=.10}=o,n=kr(l,5,3,1),P=[[0,z]];P.push([w-r,z]);for(let i=1;i<=n;i++){const a=i/n*Math.PI/2;P.push([w-r+Math.sin(a)*r,z-yn*(r-Math.cos(a)*r)])}P.push([w,z-yn*(r+geri)]);const sc=new Sac(p=>[p[0]*.86,(y0+y1)/2,p[2]-yn*.045]),ic=(p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],t=[b[0]-a[0],b[1]-a[1]],q=Math.hypot(...t),s=yn>0?1:-1;return[p[0]+(t[1]/q)*d*s*1,p[1]-(t[0]/q)*d*s*1]},p=.012,H=P.map((q,i)=>{const e=ic(q,i),k=[lp(q[0],e[0],.22),lp(q[1],e[1],.22)];return[[e[0],y0,e[1]],[k[0],y0,k[1]],[q[0],y0+p,q[1]],[q[0],(y0+y1)/2,q[1]],[q[0],y1-p,q[1]],[k[0],y1,k[1]],[e[0],y1,e[1]]]});sc.iz(H,m);const s=H[H.length-1];sc.iz([[s[0],s[1],s[2],s[3]],[s[6],s[5],s[4],s[3]]],m);sc.bitir(g,35)};
// jantlar. birim yarıçap, dış yüz +x
function jant(tip,en,jr,l){const t=new Ag(),n=kr(l,40,22,12),w=en/2,L=M.lastik,L2=LA,b=tip==='volga'?[.74,.73,.70,.75,0]:L;
 const P=[[-w*.80,jr,L],[-w*.98,jr+(1-jr)*.35,L],[-w,jr+(1-jr)*.62,L],[-w*.86,.975,L2],[-w*.62,1,L2]];if(l<1)for(const q of[-.36,0,.36])P.push([w*(q-.05),1,L],[w*(q-.045),.972,L],[w*(q+.045),.972,L],[w*(q+.05),1,L2]);P.push([w*.62,1,L2],[w*.86,.975,L2],[w,jr+(1-jr)*.62,b],[w*.98,jr+(1-jr)*.35,L],[w*.80,jr,L]);t.donelx([0,0,0],P.map(([x,r,m])=>[x,r,m]),n);
 const c=tip==='volga'?KR:tip==='uaz'?[.30,.33,.24,.55,.2]:tip==='gazel'?[.50,.51,.53,.4,.6]:GUM;
 // çelik jant: kenar, çukur, göbek
 t.donelx([0,0,0],[[w*.80,jr,c],[w*.90,jr*.975,c],[w*.84,jr*.93,c],[w*.45,jr*.88,c],[w*.34,jr*.74,c],[w*.52,jr*.55,c],[w*.60,jr*.40,c],[w*.62,jr*.30,c],[w*.62,.004,c]],n);t.donelx([0,0,0],[[-w*.2,.004,M.demir],[-w*.2,jr,M.demir],[-w*.8,jr,M.demir]],kr(l,20,12,8));
 if(tip==='volga'){t.donelx([0,0,0],[[w*.80,jr*.84,KR],[w*.92,jr*.70,KR],[w*1.0,jr*.40,KR],[w*1.04,jr*.18,KR],[w*1.05,.004,KR]],n);if(l<2)t.donelx([0,0,0],[[w*1.02,jr*.26,[.35,.02,.015,.3,.3]],[w*1.052,jr*.12,[.35,.02,.015,.3,.3]],[w*1.055,.004,[.35,.02,.015,.3,.3]]],n)}
 else{const k=tip==='gazel'?8:tip==='uaz'?10:12,s=tip==='gazel'?.105:.075;if(l<2)for(let i=0;i<k;i++){const a=i/k*Math.PI*2,r=jr*(tip==='uaz'?.68:.70);t.boru([w*.30,Math.cos(a)*r,Math.sin(a)*r],[w*.425,Math.cos(a)*r,Math.sin(a)*r],jr*s,SI,l?6:10,jr*s*.96)}
  if(tip==='uaz'||tip==='gazel'){t.donelx([0,0,0],[[w*.6,jr*.26,c],[w*1.02,jr*.22,c],[w*1.08,jr*.10,M.demir],[w*1.08,.004,M.demir]],n);if(l<2)for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.3;t.boru([w*.55,Math.cos(a)*jr*.36,Math.sin(a)*jr*.36],[w*.74,Math.cos(a)*jr*.36,Math.sin(a)*jr*.36],jr*.045,KR,6)}}
  else t.donelx([0,0,0],[[w*.60,jr*.42,KR],[w*.74,jr*.38,KR],[w*.84,jr*.22,KR],[w*.86,.004,KR]],n)}
 if(tip==='uaz'){const d=kr(l,20,14,10);for(let i=0;i<d;i++)for(const s of[-1,1]){const a=(i+(s>0?.5:0))/d*Math.PI*2,e=.55*Math.PI/d,T=(x,u,r)=>[s*x,Math.cos(a+u)*r,Math.sin(a+u)*r],A=[T(w*.1,-e,1.0),T(w*.98,-e*1.3,.955),T(w*.98,e*.7,.955),T(w*.1,e,1.0)],B=[T(w*.1,-e*.8,1.035),T(w*.94,-e*1.1,.99),T(w*.94,e*.5,.99),T(w*.1,e*.8,1.035)],c0=T(w*.5,0,.9);const f=(...q)=>{const m=[0,1,2].map(j=>(q[0][j]+q[1][j]+q[2][j]+q[3][j])/4);let nn=bi(cr(ek(q[1],q[0],-1),ek(q[3],q[0],-1)));if(nk(nn,ek(m,c0,-1))<0)nn=nn.map(x=>-x);t.dort(...q,L2,nn)};f(...B);if(l<2)for(let j=0;j<4;j++)f(A[j],A[(j+1)%4],B[(j+1)%4],B[j])}}
 return t}
/* ——— kapalı gövde
 k: W yarı genişlik (z'ye göre), kes [y,çarpan] yan kesit, YB omuz, YT kaput/bagaj ortası, SY marşpiyel, on/ar uçlar, tek [[z,y,r]…], ra çamurluk yarıçapı,
 kab: kabin (cam ayak ve tepe çizgileri), cam: yan camlar [[ön alt,ön üst,arka alt,arka üst]…], kapi: kapı çizgileri */
function govde(o,k,l){
 const st=[],ad=kr(l,.07,.16,.42),{kab}=k,zc0=kab.z0,zc1=kab.z3;for(let z=k.ar;z<=k.on+1e-6;z+=(k.on-k.ar)/Math.ceil((k.on-k.ar)/ad))st.push(z);
 const nA=kr(l,14,9,5);for(const[zw,,]of k.tek)for(let i=0;i<=nA;i++){const c=k.ra*Math.cos(i/nA*Math.PI);st.push(zw+c*(i===0||i===nA?1.0005:1))}st.push(zc0,zc1);
 const pah=kr(l,[0,.012,.03,.055],[0,.025,.055],[0,.04])[Symbol.iterator]?kr(l,[0,.012,.03,.055],[0,.025,.055],[0,.04]):[];for(const p of pah)st.push(k.on-p,k.ar+p);
 st.sort((a,b)=>a-b);const Z=st.filter((z,i)=>z>=k.ar-1e-6&&z<=k.on+1e-6&&(i===0||z-st[i-1]>.0004)).filter((z,i,A)=>i===0||z-A[i-1]>.0004);
 const R=.055,ic=z=>{const f=u=>u>=R?0:R-Math.sqrt(R*R-(R-u)*(R-u));return f(k.on-z)+f(z-k.ar)};
 const xs=(y,z)=>oku(k.W,z)*oku(k.kes,y+(k.kay||0)*0,k.kesduz)-ic(z)*.9;
 const yb=z=>{let y=oku(k.SY,z);for(const[zw,yw]of k.tek){const d=Math.abs(z-zw);if(d<k.ra)y=Math.max(y,yw+Math.sqrt(k.ra*k.ra-d*d))}return Math.max(y,oku(k.SY,z)+ic(z))};
 const YB=z=>oku(k.YB,z)-ic(z)*.6,YT=z=>oku(k.YT,z)-ic(z)*.55,re=k.re||.035;
 const FY=[...k.kes.map(q=>q[0])];if(l<2)for(let y=k.kes[0][0];y<k.kes[k.kes.length-1][0]+.2;y+=kr(l,.07,.13))FY.push(y);FY.sort((a,b)=>a-b);
 const yan=z=>{const b=yb(z),t=YB(z)-re;return[b,...FY.map(y=>Math.min(t,Math.max(b,y))),t].map(y=>[xs(y,z),y,z])};
 const ust=z=>{const t=YB(z),n=kr(l,4,2,1),x0=xs(t-re,z),P=[];for(let i=1;i<=n;i++){const a=i/n*Math.PI/2;P.push([x0-re+re*Math.cos(a),t-re+re*Math.sin(a),z])}const m=kr(l,8,4,2),xe=x0-re,yt=YT(z);for(let i=1;i<=m;i++){const u=i/m;P.push([xe*(1-u),t+(yt-t)*(k.ustf?k.ustf(u,z):sk(0,.75,u)),z])}return P};
 const sc=new Sac(k.or);const Y=Z.map(yan);sc.iz(Y,S);
 const U=Z.map(z=>[yan(z).pop(),...ust(z)]);for(let j=0;j<Z.length-1;j++){const zm=(Z[j]+Z[j+1])/2;if(zm>zc1&&zm<zc0){// kabin içi açık: yalnız dar omuz kalır
   const q=z=>{const a=yan(z).pop(),b=ust(z)[kr(l,3,1,0)];return[a,...(l<2?ust(z).slice(0,kr(l,4,2,1)):[b]),[kab.xb*oku(k.W,z)/oku(k.W,0)-.03,b[1]+.004,z]]};sc.iz([q(Z[j]),q(Z[j+1])],S)}else sc.iz([U[j],U[j+1]],S)}
 // ön ve arka kapak
 for(const z of[Z[0],Z[Z.length-1]]){const y=yan(z),nx=kr(l,6,4,2),G=y.map(p=>[...Array(nx+1)].map((_,i)=>[p[0]*(1-i/nx),p[1],z])),u=[y[y.length-1],...ust(z)],yk=y[y.length-1][1];sc.iz(G,S);sc.iz([u,u.map(p=>[p[0],yk,z])],S)}
 sc.bitir(o.paint,k.aci||26);
 // çamurluk ağzı ve içi
 for(const[zw,yw]of k.tek){const r=k.ra,n=kr(l,22,12,6),lip=new Sac(p=>[0,yw,zw]),ice=new Sac(p=>[0,yw,zw]),a0=Math.asin(Math.max(-1,Math.min(1,(oku(k.SY,zw)-yw)/r))),A=[...Array(n+1)].map((_,i)=>lp(a0,Math.PI-a0,i/n)),p=(a,q,dx)=>{const y=yw+Math.sin(a)*q,z=zw+Math.cos(a)*q;return[xs(y,z)+dx,y,z]};
  if(l<2){const d=k.lip||.012;lip.iz(A.map(a=>[p(a,r-.001,-.03),p(a,r-.004,d*.7),p(a,r+.006,d),p(a,r+.022,d*.8),p(a,r+.034,0)]),S);lip.bitir(o.paint,40)}
  ice.iz(A.map(a=>[p(a,r,-.004),[.42,yw+Math.sin(a)*r,zw+Math.cos(a)*r]]),LA,{ters:1});ice.bitir(o.det,60);
  if(l<2){const G=[A.map(a=>[.42,yw+Math.sin(a)*r,zw+Math.cos(a)*r]),A.map(a=>[.42,oku(k.SY,zw),zw+Math.cos(a)*r])];const s=new Sac(p=>[0,p[1],p[2]]);s.iz(G,LA);s.bitir(o.det,60)}}
 // alt
 {const x=oku(k.W,0)*.86;o.det.kutu(-x*.8,x*.8,k.SY+.02,k.SY+.10,k.ar+.12,k.on-.12,LA,.01);if(l<2){o.det.boru([.42,k.SY+.02,k.ar-.01],[.42,k.SY+.02,k.ar+1.2],.026,M.demir,8)}}
 // ——— kabin
 const xB=kab.xb,xR=kab.xr,yG=kab.yg,yT=kab.y,bg=kab.bg||.02,cat=(x,s)=>yG+(yT-yG)*Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/xR,kab.us||2.4)),.75)*(1-(kab.cz||.22)*Math.pow(Math.abs(s*2-1),3)),bow=kab.bow||.07,bw=(x,z,yn)=>z+yn*bow*(1-(x/xR)**2)*.8;
 const uB=z=>YB(z)-.004,sid=(z,t)=>[lp(xB*oku(k.W,z)/oku(k.W,0),xR,t)+bg*4*t*(1-t),lp(uB(z),yG,t),z],L0=[kab.z0-.02,kab.z1],L3=[kab.z3+.02,kab.z2],zt=(q,t)=>lp(q[0],q[1],t);
 const sy=new Sac(p=>[0,p[1],p[2]]),C=k.cam,T0=kab.t0||.05,T1=kab.t1||.90,nt=kr(l,5,3,1),nz=kr(l,3,2,1),yama=(a,b,t0,t1,m,nz_=nz,nt_=nt)=>sy.iz([...Array(nt_+1)].map((_,j)=>{const t=lp(t0,t1,j/nt_);return[...Array(nz_+1)].map((_,i)=>sid(lp(zt(a,t),zt(b,t),i/nz_),t))}),m);
 const PM=kab.m||S;yama(L0,L3,0,T0,PM,kr(l,12,6,3),1);yama(L0,L3,T1,1,PM,kr(l,12,6,3),1);let on=L0;for(const c of C){const a=[c[0],c[1]],b=[c[2],c[3]];yama(on,a,T0,T1,on===L0||!kab.dm?PM:kab.dm);on=b}yama(on,L3,T0,T1,PM);
 // çatı
 {const m=kr(l,12,6,3),n=kr(l,14,7,3),G=[...Array(n+1)].map((_,j)=>{const s=j/n;return[...Array(m+1)].map((_,i)=>{const x=xR*Math.cos(i/m*Math.PI/2);return[i===m?0:x,i===0?yG:cat(x,s),lp(bw(x,kab.z1,1),bw(x,kab.z2,-1),s)]})});sy.iz(G,kab.cm||PM);if(!l){const t=new Sac(p=>[0,p[1]+2,p[2]]);t.iz(G.map(q=>q.map(p=>[p[0]*.985,p[1]-.016,p[2]])),[.55,.52,.45,.9,0]);t.bitir(o.int,40)}}
 sy.bitir(kab.m?o.det:o.paint,28);
 // yağmur oluğu
 if(l<2&&!kab.oluksuz){const m=kr(l,10,5);for(const q of[-1,1]){let e=null;for(let i=0;i<=m;i++){const z=lp(kab.z1+.01,kab.z2-.01,i/m),p=[q*(xR+.006),yG-.002,z];if(e)o.det.boru(e,p,.008,kab.ol||KR,4,.008,i===1||i===m?1:0);e=p}}}
 // ön ve arka cam: çerçeve fitili ve cam
 const ekran=(zb,ztp,yb_,yn,s)=>{const n=kr(l,10,6,3),m=kr(l,5,3,1),xb=xB*oku(k.W,zb)/oku(k.W,0)-.012,p=(u,t)=>{const x=lp(u*xb,u*xR,t),yb2=lp(yb_,uB(zb)+.004,Math.abs(u)**3);return[x,lp(yb2,cat(u*xR,s),t),lp(zb+yn*(bow*1.25)*(1-u*u),bw(u*xR,ztp,yn),t)+yn*.012*4*t*(1-t)]};
  const cer=new Sac(q=>[0,q[1]-.3,(zb+ztp)/2-yn*.6]),cm=new Sac(q=>[0,q[1]-.3,(zb+ztp)/2-yn*.6]),ku=kab.ku||.945,ta=kab.ta||.055,tu=kab.tu||.93,g=(u0,u1,t0,t1,a,b,m_,h)=>h.iz([...Array(b+1)].map((_,j)=>[...Array(a+1)].map((_,i)=>p(lp(u0,u1,i/a),lp(t0,t1,j/b)))),m_);
  g(1,ku,0,1,1,m,PM,sy2);g(ku,0,0,ta,n,1,PM,sy2);g(ku,0,tu,1,n,1,PM,sy2);
  // fitil
  if(l<2){const f=.012,fm=kab.fm||SI,q=(u0,u1,t0,t1,a,b)=>cer.iz([...Array(b+1)].map((_,j)=>[...Array(a+1)].map((_,i)=>{const v=p(lp(u0,u1,i/a),lp(t0,t1,j/b));return[v[0],v[1]+.003,v[2]+yn*.004]})),fm);q(ku+f*.6,ku-f*1.6,ta-.012,tu+.012,1,m);q(ku,0,ta-.014,ta+.022,n,1);q(ku,0,tu-.022,tu+.012,n,1);cer.bitir(o.det,40)}
  cm.iz([...Array(m+1)].map((_,j)=>[...Array(n+1)].map((_,i)=>{const v=p(lp(ku-.01,0,i/n),lp(ta+.008,tu-.008,j/m));return[v[0],v[1],v[2]-yn*.004]})),CAM);cm.bitir(o.glass,40);return p};
 const CAM=[.018,.026,.03,.05,l<2?.42:.8];const sy2=new Sac(p=>[0,p[1]-.3,(kab.z1+kab.z2)/2]);const pO=ekran(kab.z0,kab.z1,kab.ya,1,0),pA=ekran(kab.z3,kab.z2,kab.yc,-1,1);sy2.bitir(kab.m?o.det:o.paint,34);
 // yan camlar ve çerçeveleri
 for(const c of C){const a=[c[0],c[1]],b=[c[2],c[3]],g=new Sac(p=>[0,p[1],p[2]]),f=new Sac(p=>[0,p[1],p[2]]),e=.012,w=kab.cw||.020,G=(z0,z1,t0,t1,dx,m,h,n1=nt,n2=nz)=>h.iz([...Array(n1+1)].map((_,j)=>{const t=lp(t0,t1,j/n1);return[...Array(n2+1)].map((_,i)=>{const p=sid(lp(z0(t),z1(t),i/n2),t);return[p[0]+dx,p[1],p[2]]})}),m);
  const A=t=>zt(a,t),B=t=>zt(b,t);G(t=>A(t)+.004,t=>B(t)-.004,T0-.005,T1+.005,-.012,CAM,g);g.bitir(o.glass,40);
  if(l<2&&!c[4]){const m=kab.cf||KR,h=w/(yG-uB((c[0]+c[2])/2));G(t=>A(t)+.004,t=>A(t)-w,T0,T1,.004,m,f,nt,1);G(t=>B(t)+w,t=>B(t)-.004,T0,T1,.004,m,f,nt,1);G(A,B,T0,T0+h,.0045,m,f,1,nz);G(A,B,T1-h,T1,.0045,m,f,1,nz);f.bitir(o.det,40);
   if(c[5]!==undefined){const v=c[5];for(const q of[-1,1])o.det.boru([q*(sid(v,T0)[0]+.004),sid(v,T0)[1],v],[q*(sid(v-.03,T1)[0]+.004),sid(v-.03,T1)[1],v-.03],.008,m,5)}}}
 // kapı aralıkları, kollar
 const SP=(y,z,d=0)=>[xs(y,z)+d,y,z];
 if(l<2){const cz=new Sac(p=>[0,p[1],p[2]]);const bant=(P,w,dir,m)=>cz.iz(P.map(p=>[[p[0]+.0012,p[1]-dir[1]*w,p[2]-dir[2]*w],[p[0]+.0012,p[1]+dir[1]*w,p[2]+dir[2]*w]]),m);
  for(const d of k.kapi||[]){const P=[];const f=typeof d==='number'?()=>d:t=>oku(d,t,1),b=k.SY+.05;for(let i=0;i<=kr(l,14,7);i++){const y=lp(b,uB(f(1))-re*.5,i/kr(l,14,7)),z=f(y);if(yb(z)>y-.004)continue;P.push(SP(y,z))}bant(P,.0032,[0,0,1],SI)}
  if(k.kapi&&k.kapi.length>1){const zs=k.kapi.flatMap(d=>typeof d==='number'?[d]:[d[0][1]]),a=Math.min(...zs),b=Math.max(...zs),P=[];for(let i=0;i<=kr(l,20,10);i++){const z=lp(a,b,i/kr(l,20,10));if(yb(z)<k.SY+.05)P.push(SP(k.SY+.05,z))}bant(P,.003,[0,1,0],SI)}
  // kaput ve bagaj kapağı aralığı
  for(const[z0,z1]of[[k.on-.05,kab.z0+(k.kpt||.05)],[kab.z3-.05,k.ar+.06]]){if(k.tekhacim&&z1<0)continue;const n=kr(l,14,7),u=k.kpx||.90,P=[];for(let i=0;i<=n;i++){const z=lp(z0,z1,i/n),q=ust(z),x=q[kr(l,3,1)][0]*u;let y=q[q.length-1][1];for(let j=0;j<q.length-1;j++)if(q[j][0]>=x&&q[j+1][0]<=x){const t=(q[j][0]-x)/(q[j][0]-q[j+1][0]+1e-9);y=lp(q[j][1],q[j+1][1],t);break}P.push([x,y+.0015,z])}cz.iz(P.map(p=>[[p[0]-.0035,p[1],p[2]],[p[0]+.0035,p[1],p[2]]]),SI)}
  cz.or=p=>[0,Math.min(p[1]-.0,.55),p[2]];cz.T=cz.T.map(t=>{const n=cr(ek(t[1],t[0],-1),ek(t[2],t[0],-1)),m=Math.abs(n[1])>Math.abs(n[0])?n[1]:n[0]*Math.sign(t[0][0]);return m<0?[t[0],t[2],t[1],t[3]]:t});cz.bitir(o.det,60);
  for(const[y,z]of k.kol||[])for(const q of[-1,1]){const x=xs(y,z);o.det.kutu(Math.min(q*(x-.002),q*(x+.026)),Math.max(q*(x-.002),q*(x+.026)),y-.011,y+.011,z-.075,z+.075,k.kolm||KR,.007)}}
 // iç mekân: tekne, koltuklar, göğüs
 if(l<2){const h=l?o.det:o.int,ink=k.icr||KU,y0=k.SY+.12,x=z=>xs(uB(z)-.1,z)-.045,G=[],a=kab.z0+.02,b=Math.max(kab.z3-.02,k.ar+.07),n=kr(l,6,2),c=new Sac(p=>[0,1.0,p[2]]);for(let i=0;i<=n;i++){const z=lp(a,b,i/n);G.push([[0,y0,z],[x(z),y0,z],[x(z),uB(z),z]])}c.iz(G,ink,{ters:1});for(const z of[a,b])c.iz([[[0,y0,z],[x(z),y0,z]],[[0,uB(z)+.01,z],[x(z),uB(z)+.01,z]]],ink,{ters:1});c.bitir(h,20);
  const kl=k.koltuk||[.30,.17,.10,.8,0],yk=y0+.02,kz=(cx,z,w,yu)=>{h.kutu(cx-w,cx+w,yk+.08,yk+.24,z-.24,z+.26,kl,.05);h.kutu(cx-w,cx+w,yk+.20,yk+yu,z-.34,z-.22,kl,.05,p=>[p[0],p[1],p[2]-(p[1]-yk)*.16])};
  for(const z of k.sira||[-.12])for(const q of[-1,1])kz(q*.36,z,.25,.74);if(k.arka!==undefined)kz(0,k.arka,.62,.70);
  const zg=kab.z0-(k.gog||.16);h.kutu(-x(zg)+.02,x(zg)-.02,uB(zg)-.22,uB(zg)+.035,zg-.17,zg+.14,k.gogr||SI,.04);if(!l){h.kutu(.16,.56,uB(zg)-.02,uB(zg)+.075,zg-.17,zg-.04,SI,.03);for(const q of[.27,.44])h.boru([q,uB(zg)+.01,zg-.175],[q,uB(zg)+.01,zg-.180],.05,BEY,14)}}
 return{xs,YB,YT,uB,SP,sid,pO,pA,yb,cat}}
// ayna, silecek, yan çıta
const ayna=(o,B,z,y,l,m=KR,b=[.05,.062])=>{for(const q of[-1,1]){const x=B.xs(B.YB(z)-.04,z);if(l<2)o.det.boru([q*(x-.03),y-.04,z],[q*(x+.09),y,z+.01],.009,m,5);o.det.kutu(Math.min(q*(x+.04),q*(x+.04+b[0]*2.6)),Math.max(q*(x+.04),q*(x+.04+b[0]*2.6)),y-b[1],y+b[1],z-.015,z+.045,m,.018)}};
const silecek=(o,B,l,yn=1,X=[-.30,.22])=>{if(l)return;for(const x of X){const a=B.pO(x/.7,.05),b=B.pO((x+.40)/.7,.30);o.det.boru([a[0],a[1]+.008,a[2]+.02],[b[0],b[1]+.012,b[2]+.022],.005,SI,4);const c=B.pO((x+.18)/.7,.22),d=B.pO((x+.60)/.7,.36);o.det.boru([c[0],c[1]+.012,c[2]+.02],[d[0],d[1]+.012,d[2]+.02],.006,SI,4)}};
const cita=(o,B,y,z0,z1,h,l,m=KR,d=.006,k)=>{const n=kr(l,26,12,5);for(const q of[-1,1]){let e=null;for(let i=0;i<=n;i++){const z=lp(z0,z1,i/n),Y=typeof y==='function'?y(z):y;if(k&&B.yb(z)>Y-h){e=null;continue}const x=B.xs(Y,z),p=[[q*x,Y-h,z],[q*(x+d),Y-h*.6,z],[q*(x+d),Y+h*.6,z],[q*x,Y+h,z]];if(e)for(let j=0;j<3;j++)o.det.dort(e[j],p[j],p[j+1],e[j+1],m,[q,[-.8,0,.8][j],0]);e=p}}};
const izgara=(o,x0,x1,y0,y1,z,n,l,yat=1,m=KR,t=.005,der=.02)=>{o.det.kutu(x0,x1,y0,y1,z-.03,z,SI,.002);if(l>1)return;for(let i=0;i<n;i++)if(yat){const y=lp(y0,y1,(i+.5)/n);o.det.kutu(x0,x1,y-t,y+t,z-.005,z+der,m,.002)}else{const x=lp(x0,x1,(i+.5)/n);o.det.kutu(x-t,x+t,y0,y1,z-.005,z+der,m,.002)}};

// ——— araçlar
const jiguli=k=>({W:[[-2.14,.73],[-1.9,.775],[-1.2,.803],[0,.807],[1.0,.80],[1.55,.785],[1.83,.755]],kes:[[.24,.930],[.34,.965],[.46,.985],[.58,1.0],[.625,1.004],[.645,.992],[.78,.990],[.90,.962]],YB:[[-2.15,.905],[-1.4,.925],[0,.918],[.9,.905],[1.83,.852]],YT:[[-2.15,.945],[-1.4,.985],[.6,.985],[1.2,.950],[1.83,.868]],SY:.235,on:1.83,ar:-2.14,tek:[[1.225,.30],[-1.20,.30]],ra:.362,
 kab:{z0:.62,z1:.115,z2:-.985,z3:-1.40,ya:.985,yc:.985,xb:.765,xr:.560,yg:1.345,y:1.44,bow:.07,bg:.022},cam:[[.47,.075,-.40,-.40,0,.27],[-.475,-.475,-1.06,-.93]],kapi:[[[.2,.62],[.6,.62],[.95,.56]],-.437,[[.2,-.80],[.52,-.80],[.70,-1.02],[.95,-1.06]]],kol:[[.80,-.28],[.80,-.92]],arka:-.98,sira:[-.14],...k});
const ARA=[
 {id:'altili',ad:'10-06-VT',w:[[.690,.30,1.225],[.675,.30,-1.20]],j:['vaz',.60,.575],yap(o,l){const B=govde(o,jiguli({}),l),d=o.det;
   izgara(o,-.375,.375,.655,.800,1.838,9,l,1,KR,.0035,.016);d.kutu(-.39,.39,.80,.815,1.83,1.862,KR,.004);d.kutu(-.39,.39,.640,.655,1.83,1.862,KR,.004);
   for(const q of[-1,1]){d.kutu(Math.min(q*.385,q*.735),Math.max(q*.385,q*.735),.635,.822,1.805,1.846,KR,.012);if(l<2)d.kutu(Math.min(q*.395,q*.725),Math.max(q*.395,q*.725),.645,.812,1.84,1.850,SI,.006);yfar(o,q*.478,.728,1.852,.080,l);yfar(o,q*.642,.728,1.852,.080,l);o.det.kutu(Math.min(q*.50,q*.68),Math.max(q*.50,q*.68),.520,.575,1.825,1.842,AMB,.006)}
   tampon(d,{w:.815,z:1.955,y0:.40,y1:.505,d:.05,m:KR,l,yn:1,geri:.28});tampon(d,{w:.822,z:1.966,y0:.435,y1:.470,d:.012,m:SI,l,yn:1,geri:.29});for(const q of[-1,1])if(l<2)d.kutu(q*.30-.022,q*.30+.022,.385,.545,1.93,1.985,KR,.012);
   tampon(d,{w:.795,z:-2.262,y0:.41,y1:.515,d:.05,m:KR,l,yn:-1,geri:.26});tampon(d,{w:.802,z:-2.273,y0:.445,y1:.480,d:.012,m:SI,l,yn:-1,geri:.27});for(const q of[-1,1])if(l<2)d.kutu(q*.34-.022,q*.34+.022,.395,.555,-2.292,-2.235,KR,.012);
   for(const q of[-1,1]){const x=(a,b)=>[Math.min(q*a,q*b),Math.max(q*a,q*b)];d.kutu(...x(.36,.705),.625,.795,-2.162,-2.13,KR,.012);o.tl.kutu(...x(.375,.505),.640,.780,-2.178,-2.15,KIR,.008);d.kutu(...x(.512,.590),.640,.780,-2.178,-2.15,BEY,.008);d.kutu(...x(.597,.692),.640,.780,-2.178,-2.15,AMB,.008);
    // arka ayak havalandırma ızgarası
    if(l<2){const a=B.sid(-1.12,.34),b=B.sid(-1.24,.34);for(let i=0;i<5;i++){const p=B.sid(-1.135-i*.024,.22),r=B.sid(-1.10-i*.024,.50);d.boru([q*(p[0]+.004),p[1],p[2]],[q*(r[0]+.004),r[1],r[2]],.006,SI,4)}}}
   plaka(o,.70,-2.156,-1,'10-VT-006',l,.25);plaka(o,.455,1.985,1,'10-VT-006',l,.24);
   cita(o,B,.605,-2.05,1.76,.010,l,KR,.008,1);cita(o,B,.262,-.80,.82,.016,l,KR,.006,1);ayna(o,B,.44,1.02,l);silecek(o,B,l);if(l<2)d.kutu(-.42,.42,1.000,1.006,.72,.77,SI,0);if(!l){d.kutu(-.06,.06,.832,.852,1.845,1.856,KR,.004);d.boru([.62,1.36,.09],[.66,2.0,-.18],.003,KR,4)}},
  meta:{sw:{t:[.36,.875,.17],r:[.2756,0,0,.9613]},hl:[.56,.728,1.86],tl:[.44,.71,-2.17],ex:[.46,.25,-2.22],hy:1.0,bb:[[-.96,.12,-2.29],[.96,1.45,1.985]]}},
 {id:'yeddi',w:[[.690,.30,1.225],[.675,.30,-1.20]],j:['vaz',.60,.575],yap(o,l){const B=govde(o,jiguli({ustf:(u,z)=>z>.6?sk(0,.75,u)*.72+(u>.62?.28*sk(.62,.72,u):0):sk(0,.75,u)}),l),d=o.det;
   // yüksek krom ızgara
   d.kutu(-.255,.255,.585,.900,1.80,1.868,KR,.016);izgara(o,-.232,.232,.602,.872,1.870,17,l,0,KR,.0042,.013);if(l<2)d.kutu(-.232,.232,.733,.740,1.87,1.888,KR,.002);
   for(const q of[-1,1]){const x=(a,b)=>[Math.min(q*a,q*b),Math.max(q*a,q*b)];d.kutu(...x(.262,.752),.620,.822,1.79,1.842,SI,.012);kfar(o.hl,o,...x(.285,.585),.645,.800,1.842,1,M.isik,l);d.kutu(...x(.598,.742),.645,.800,1.80,1.852,AMB,.014);if(!l)for(let i=1;i<6;i++){const v=.285+.05*i;o.det.kutu(...x(v-.0012,v+.0012),.647,.798,1.856,1.858,[.5,.5,.5,.3,.2],0)}}
   const PL=[.032,.033,.036,.6,0];tampon(d,{w:.822,z:1.960,y0:.375,y1:.510,d:.07,m:PL,l,yn:1,geri:.30});tampon(d,{w:.827,z:1.967,y0:.492,y1:.512,d:.02,m:KR,l,yn:1,geri:.30});tampon(d,{w:.802,z:-2.262,y0:.390,y1:.525,d:.07,m:PL,l,yn:-1,geri:.30});tampon(d,{w:.807,z:-2.269,y0:.507,y1:.527,d:.02,m:KR,l,yn:-1,geri:.30});
   for(const q of[-1,1]){const x=(a,b)=>[Math.min(q*a,q*b),Math.max(q*a,q*b)];d.kutu(...x(.325,.725),.600,.835,-2.160,-2.13,SI,.012);o.tl.kutu(...x(.535,.712),.615,.718,-2.178,-2.15,KIR,.010);o.tl.kutu(...x(.340,.440),.615,.820,-2.178,-2.15,KIR,.010);d.kutu(...x(.535,.712),.726,.820,-2.178,-2.15,AMB,.010);d.kutu(...x(.448,.527),.615,.820,-2.178,-2.15,BEY,.010);if(l<2){o.det.kutu(...x(.45,.70),.405,.44,1.955,1.972,SI,.003)}
    if(l<2)for(let i=0;i<4;i++){const p=B.sid(-1.135-i*.028,.26),r=B.sid(-1.105-i*.028,.46);d.boru([q*(p[0]+.004),p[1],p[2]],[q*(r[0]+.004),r[1],r[2]],.006,SI,4)}}
   plaka(o,.72,-2.156,-1,'10-VT-007',l,.25);plaka(o,.44,1.972,1,'10-VT-007',l,.24);
   cita(o,B,.575,-2.06,1.77,.022,l,PL,.009,1);cita(o,B,.575,-2.06,1.77,.004,l,KR,.012,1);ayna(o,B,.44,1.02,l,PL,[.052,.068]);silecek(o,B,l);if(l<2)d.kutu(-.42,.42,1.000,1.006,.72,.77,SI,0)},
  meta:{sw:{t:[.36,.875,.17],r:[.2756,0,0,.9613]},hl:[.44,.72,1.86],tl:[.60,.70,-2.17],ex:[.46,.25,-2.22],hy:1.0,bb:[[-.96,.12,-2.29],[.96,1.45,1.985]]}},
 {id:'barja',w:[[.745,.335,1.47],[.72,.335,-1.33]],j:['volga',.56,.60],yap(o,l){const B=govde(o,{W:[[-2.33,.81],[-2.0,.862],[-1.3,.893],[0,.90],[1.1,.893],[1.8,.875],[2.12,.84]],kes:[[.25,.93],[.36,.965],[.50,.99],[.62,1.0],[.74,1.0],[.80,1.004],[.83,.985],[.95,.965]],YB:[[-2.33,.965],[-1.6,.955],[0,.945],[1.0,.940],[2.12,.905]],YT:[[-2.33,.945],[-1.6,1.005],[.7,1.022],[1.4,1.0],[2.12,.915]],SY:.245,on:2.12,ar:-2.33,tek:[[1.47,.335],[-1.33,.335]],ra:.395,re:.03,
    kab:{z0:.76,z1:.235,z2:-1.09,z3:-1.52,ya:1.022,yc:1.012,xb:.852,xr:.630,yg:1.395,y:1.49,bow:.09,bg:.025},cam:[[.60,.20,-.37,-.37,0,.38],[-.45,-.45,-1.17,-1.02,0,-1.0]],kapi:[[[.2,.76],[.6,.76],[1,.70]],-.41,[[.2,-.86],[.60,-.90],[.78,-1.10],[1,-1.15]]],kol:[[.86,-.24],[.86,-1.0]],arka:-1.08,sira:[-.12],koltuk:[.36,.07,.05,.7,0]},l),d=o.det;
   // balina dişi ızgara: ince dik çubuklar, iki uçta tek yuvarlak far
   d.kutu(-.80,.80,.595,.800,2.095,2.135,KR,.014);izgara(o,-.52,.52,.615,.780,2.138,31,l,0,KR,.0058,.016);if(l>1)d.kutu(-.52,.52,.615,.780,2.13,2.15,[.3,.3,.31,.3,.8],0);
   for(const q of[-1,1]){const x=(a,b)=>[Math.min(q*a,q*b),Math.max(q*a,q*b)];yfar(o,q*.665,.700,2.138,.100,l);d.kutu(...x(.50,.72),.505,.555,2.115,2.140,q?BEY:BEY,.008);d.kutu(...x(.735,.80),.505,.555,2.10,2.135,AMB,.008);
    // ön tamponun altındaki krom dişler
    d.kutu(q*.38-.03,q*.38+.03,.335,.515,2.215,2.285,KR,.022);d.kutu(q*.36-.028,q*.36+.028,.36,.56,-2.475,-2.405,KR,.022);
    // dik arka lambalar ve çamurluk yüzgeci
    d.kutu(...x(.645,.775),.575,.905,-2.352,-2.31,KR,.016);o.tl.kutu(...x(.660,.760),.700,.890,-2.372,-2.34,KIR,.014);d.kutu(...x(.660,.760),.650,.695,-2.370,-2.34,AMB,.008);d.kutu(...x(.660,.760),.590,.645,-2.370,-2.34,BEY,.008);
    // arka ayakta krom havalandırma
    if(l<2)for(let i=0;i<4;i++){const p=B.sid(-1.27-i*.026,.20),r=B.sid(-1.24-i*.026,.42);d.boru([q*(p[0]+.005),p[1],p[2]],[q*(r[0]+.005),r[1],r[2]],.008,KR,5)}}
   tampon(d,{w:.905,z:2.235,y0:.405,y1:.500,d:.06,m:KR,l,yn:1,geri:.34,r:.14});tampon(d,{w:.885,z:-2.440,y0:.425,y1:.520,d:.06,m:KR,l,yn:-1,geri:.34,r:.14});
   plaka(o,.45,2.262,1,'10-VT-024',l,.25);plaka(o,.70,-2.346,-1,'10-VT-024',l,.25);d.kutu(-.42,.42,.835,.860,-2.352,-2.33,KR,.006);
   cita(o,B,.790,-2.24,2.02,.009,l,KR,.009);cita(o,B,.275,-.88,.98,.020,l,KR,.007,1);ayna(o,B,.56,1.07,l);silecek(o,B,l,1,[-.36,.18]);
   // kaput ortasında ince krom çizgi
   if(l<2){let e=null;for(let i=0;i<=10;i++){const z=lp(.95,2.09,i/10),p=[0,B.YT(z)+.004,z];if(e)d.boru(e,p,.008,KR,5,.008,0);e=p}d.kure([0,B.YT(2.06)+.02,2.06],[.012,.018,.06],KR,8,6);d.kutu(-.46,.46,1.034,1.042,.86,.92,SI,0)}},
  meta:{sw:{t:[.38,.91,.27],r:[.2756,0,0,.9613]},hl:[.665,.70,2.16],tl:[.71,.79,-2.36],ex:[.52,.26,-2.40],hy:1.03,bb:[[-1.03,.12,-2.48],[1.03,1.5,2.29]]}},
 {id:'kanat',w:[[.700,.30,1.24],[.690,.30,-1.25]],j:['vaz',.62,.575],yap(o,l){const B=govde(o,{W:[[-2.17,.775],[-1.9,.805],[-1.2,.823],[0,.825],[1.0,.820],[1.6,.808],[1.90,.785]],kes:[[.24,.94],[.36,.975],[.50,.992],[.62,1.0],[.72,1.0],[.74,.990],[.90,.968]],kesduz:0,YB:[[-2.17,.915],[-1.4,.918],[0,.905],[.9,.893],[1.90,.835]],YT:[[-2.17,.950],[-1.4,.965],[.6,.960],[1.2,.925],[1.90,.848]],SY:.235,on:1.90,ar:-2.17,tek:[[1.24,.30],[-1.25,.30]],ra:.360,re:.022,
    kab:{z0:.68,z1:.12,z2:-1.03,z3:-1.44,ya:.962,yc:.965,xb:.785,xr:.585,yg:1.325,y:1.41,bow:.055,bg:.018,cf:SI,ol:SI},cam:[[.50,.08,-.40,-.40,0,.30],[-.48,-.48,-1.02,-.90],[-1.09,-.98,-1.20,-1.03]],kapi:[[[.2,.66],[.6,.66],[.95,.60]],-.44,[[.2,-.82],[.52,-.84],[.70,-1.04],[.95,-1.05]]],kol:[[.79,-.28],[.79,-.92]],kolm:SI,arka:-1.0,sira:[-.12],koltuk:[.10,.10,.11,.85,0]},l),d=o.det,PL=[.032,.033,.036,.6,0];
   d.kutu(-.775,.775,.605,.810,1.875,1.912,SI,.012);izgara(o,-.40,.40,.625,.790,1.914,7,l,1,[.08,.08,.085,.5,.2],.006,.012);d.kutu(-.775,.775,.812,.824,1.88,1.922,KR,.004);
   for(const q of[-1,1]){const x=(a,b)=>[Math.min(q*a,q*b),Math.max(q*a,q*b)];kfar(o.hl,o,...x(.420,.575),.632,.782,1.914,1,M.isik,l);kfar(o.hl,o,...x(.592,.757),.632,.782,1.914,1,M.isik,l);d.kutu(...x(.46,.70),.515,.565,1.895,1.915,AMB,.008);
    d.kutu(...x(.375,.760),.590,.800,-2.190,-2.15,SI,.012);o.tl.kutu(...x(.560,.745),.605,.690,-2.208,-2.18,KIR,.010);d.kutu(...x(.560,.745),.698,.785,-2.208,-2.18,AMB,.010);o.tl.kutu(...x(.470,.552),.605,.785,-2.208,-2.18,KIR,.010);d.kutu(...x(.390,.462),.605,.785,-2.208,-2.18,BEY,.010)}
   tampon(d,{w:.845,z:2.020,y0:.36,y1:.505,d:.08,m:PL,l,yn:1,geri:.32});tampon(d,{w:.830,z:-2.295,y0:.375,y1:.520,d:.08,m:PL,l,yn:-1,geri:.32});plaka(o,.435,2.036,1,'34 KNT 131',l,.25);plaka(o,.70,-2.176,-1,'34 KNT 131',l,.23);
   cita(o,B,.560,-2.09,1.84,.024,l,PL,.010,1);ayna(o,B,.48,1.0,l,PL,[.055,.066]);silecek(o,B,l);if(l<2)d.kutu(-.42,.42,.976,.982,.77,.83,SI,0)},
  meta:{sw:{t:[.36,.86,.20],r:[.2756,0,0,.9613]},hl:[.59,.71,1.92],tl:[.65,.69,-2.20],ex:[.46,.25,-2.24],hy:.975,bb:[[-.98,.12,-2.31],[.98,1.42,2.04]]}},
 {id:'gazel',w:[[.840,.35,1.72],[.795,.35,-1.18]],j:['gazel',.58,.585],yap(o,l){const B=govde(o,{W:[[-2.66,.945],[-2.3,.965],[-1.2,.975],[0,.975],[1.4,.965],[2.1,.915],[2.62,.82]],kes:[[.34,.955],[.44,.985],[.60,1.0],[.90,1.0],[1.20,.985]],YB:[[-2.66,1.24],[1.30,1.24],[1.80,1.215],[2.25,1.10],[2.62,.945]],YT:[[-2.66,1.25],[1.30,1.25],[1.95,1.245],[2.30,1.135],[2.62,.965]],SY:.34,on:2.62,ar:-2.66,tek:[[1.72,.35],[-1.18,.35]],ra:.43,re:.05,lip:.02,tekhacim:1,kpt:.02,or:p=>[0,.8,Math.max(-2.2,Math.min(1.9,p[2]))],
    kab:{z0:1.92,z1:1.07,z2:-2.56,z3:-2.66,ya:1.25,yc:1.25,xb:.960,xr:.830,yg:2.045,y:2.20,bow:.10,bg:.035,us:3.2,cz:.10,t0:.03,t1:.84,tu:.82,ta:.05,cf:SI,cw:.016,ol:SI,ku:.93},cam:[[1.62,1.08,.62,.62,0,1.32],[.46,.46,-.44,-.44],[-.54,-.54,-1.44,-1.44],[-1.54,-1.54,-2.46,-2.46]],kapi:[[[.3,1.24],[.72,1.24],[.86,1.36],[1.3,1.40]],.54,-.50],kol:[[1.04,.74],[1.04,.40]],kolm:SI,arka:-2.05,sira:[.62,-.20,-1.05],gog:.34,koltuk:[.10,.13,.20,.9,0]},l),d=o.det,PL=[.040,.041,.045,.65,0];
   d.kutu(-.40,.40,.760,.905,2.625,2.665,SI,.02);if(l<2)for(let i=0;i<4;i++)d.kutu(-.38,.38,.775+i*.033,.787+i*.033,2.66,2.678,PL,.004);d.kutu(-.07,.07,.808,.860,2.67,2.690,KR,.02);
   for(const q of[-1,1]){const x=(a,b)=>[Math.min(q*a,q*b),Math.max(q*a,q*b)],f=p=>[p[0],p[1],p[2]-Math.max(0,Math.abs(p[0])-.44)*.10-Math.max(0,p[1]-.80)*.18];d.kutu(...x(.420,.815),.735,.930,2.56,2.672,SI,.02,f);o.hl.kutu(...x(.440,.690),.752,.912,2.60,2.688,M.isik,.02,f);d.kutu(...x(.700,.803),.752,.912,2.58,2.686,AMB,.02,f);
    // arka: dik lambalar, çift kapı
    d.kutu(...x(.800,.925),.72,1.12,-2.685,-2.65,SI,.012);o.tl.kutu(...x(.812,.913),.89,1.105,-2.703,-2.67,KIR,.010);d.kutu(...x(.812,.913),.81,.885,-2.703,-2.67,AMB,.008);d.kutu(...x(.812,.913),.735,.805,-2.703,-2.67,BEY,.008);
    if(l<2){d.kutu(...x(.60,.70),.44,.50,2.70,2.762,BEY,.02);d.kutu(q*.02-.004,q*.02+.004,.52,2.0,-2.668,-2.655,SI,0)}
    // yan ayna: büyük, dik
    const xa=.985;d.boru([q*(xa-.04),1.30,1.50],[q*(xa+.10),1.36,1.54],.014,PL,5);d.kutu(...x(xa+.05,xa+.20),1.28,1.62,1.50,1.57,PL,.03)}
   tampon(d,{w:.90,z:2.750,y0:.36,y1:.700,d:.14,m:PL,l,yn:1,geri:.30,r:.20});tampon(d,{w:.94,z:-2.755,y0:.42,y1:.560,d:.10,m:PL,l,yn:-1,geri:.16,r:.10});plaka(o,.58,2.768,1,'10-VT-332',l,.25);plaka(o,.84,-2.672,-1,'10-VT-332',l,.25,-.32);
   cita(o,B,.70,-2.60,1.25,.040,l,PL,.012,1);silecek(o,B,l,1,[-.42,.12]);
   // sürgü rayı, tavan kapağı, hat levhası
   if(l<2){cita(o,B,1.13,-1.75,-.50,.012,l,SI,.006);d.kutu(-.34,.34,2.19,2.245,-.75,-.10,[.72,.72,.70,.6,0],.03)}{const p=B.pO(-.45,.12),r=B.pO(.02,.12);d.kutu(-.40,.02,p[1]+.02,p[1]+.17,p[2]-.03,p[2]-.02,[.85,.72,.10,.6,0],.004);if(!l){let u=-.375;const z=p[2]-.018;for(const c of'65 BAKU'){const F=YAZI[c];if(F)for(let R=0;R<7;R++){const kk=parseInt(F.substr(R*2,2),16);for(let i=0;i<5;i++)if(kk>>(4-i)&1){const b=.0085,x=u+i*b,y=p[1]+.145-R*.0145;d.dort([x,y-.0145,z],[x+b,y-.0145,z],[x+b,y,z],[x,y,z],SI,[0,0,1])}}u+=.056}}}},
  meta:{sw:{t:[.40,1.24,1.36],r:[.45,0,0,.893]},hl:[.57,.83,2.66],tl:[.86,1.0,-2.70],ex:[.55,.34,-2.6],hy:1.27,bb:[[-1.2,.15,-2.76],[1.2,2.25,2.78]]}},
 {id:'kozlik',w:[[.735,.395,1.19],[.735,.395,-1.19]],j:['uaz',.52,.50],yap(o,l){const d=o.det,p=o.paint,n=kr(l,6,3,2),YE=S;
   // şasi ve akslar
   for(const q of[-1,1])d.kutu(q*.38-.04,q*.38+.04,.50,.60,-1.95,1.98,M.demir,.01);for(const z of[1.19,-1.19]){d.boru([-.66,.395,z],[.66,.395,z],.045,M.demir,kr(l,10,6,5));d.kure([.08,.395,z],[.15,.14,.16],M.demir,kr(l,12,8,5),kr(l,8,5,4));if(l<2)for(const q of[-1,1])for(let i=0;i<3;i++)d.kutu(q*.42-.03,q*.42+.03,.42+i*.012,.430+i*.012,z-.45+i*.08,z+.45-i*.08,M.demir,.002)}
   // ana gövde: düz saclar. Yanlar kapı alt çizgisiyle, arkada düz kapak
   const yanP=(x0,x1,y0,y1,z0,z1,b=.02)=>{for(const q of[-1,1])p.kutu(Math.min(q*x0,q*x1),Math.max(q*x0,q*x1),y0,y1,z0,z1,YE,b)};
   const ra=.47;// tekerlek ağızları yuvarlak kesimli yan sac
   {const Z=[],s=new Sac(q=>[0,.9,Math.max(-1.6,Math.min(1.6,q[2]))]),X=.835,ye=1.17;for(let z=-1.93;z<=.62;z+=kr(l,.085,.17,.42))Z.push(z);Z.push(.62);for(let i=0;i<=kr(l,14,9,5);i++)Z.push(-1.19+ra*Math.cos(i/kr(l,14,9,5)*Math.PI));Z.sort((a,b)=>a-b);const yb=z=>{const q=Math.abs(z+1.19);return q<ra?.42+Math.sqrt(ra*ra-q*q):.52};s.iz(Z.map(z=>[[X-.02,yb(z),z],[X,Math.max(yb(z),.60),z],[X,Math.max(yb(z),1.05),z],[X-.012,ye-.02,z],[X-.035,ye,z],[X-.10,ye,z]]),YE);s.iz([[[X-.02,.52,-1.93],[X,.60,-1.93],[X,1.05,-1.93],[X-.012,ye-.02,-1.93],[X-.035,ye,-1.93]],[[0,.52,-1.93],[0,.60,-1.93],[0,1.05,-1.93],[0,ye-.02,-1.93],[0,ye,-1.93]]],YE);s.bitir(p,30);
    const w=new Sac(q=>[0,.42,-1.19]),A=[...Array(kr(l,18,10,6)+1)].map((_,i,a)=>lp(.21,Math.PI-.21,i/(a.length-1)));w.iz(A.map(a=>[[X-.01,.42+Math.sin(a)*ra,-1.19+Math.cos(a)*ra],[.50,.42+Math.sin(a)*ra,-1.19+Math.cos(a)*ra]]),LA,{ters:1});w.bitir(d,60);if(l<2){const e=new Sac(q=>[0,.42,-1.19]);e.iz(A.map(a=>[[X-.004,.42+Math.sin(a)*ra,-1.19+Math.cos(a)*ra],[X+.022,.42+Math.sin(a)*(ra+.008),-1.19+Math.cos(a)*(ra+.008)],[X+.002,.42+Math.sin(a)*(ra+.036),-1.19+Math.cos(a)*(ra+.036)]]),YE);e.bitir(p,40)}}
   // ön çamurluklar: ayrı, üstü düz, önü aşağı kıvrılan sac
   {const s=new Sac(q=>[Math.sign(q[0])*.62,.78,1.2]),c=new Sac(q=>[Math.sign(q[0])*.62,.42,1.19]),X=.855,N=kr(l,16,9,5),Y=z=>oku([[.60,1.115],[1.2,1.105],[1.62,1.075],[1.80,1.00],[1.90,.86],[1.935,.66]],z),Zs=[...Array(kr(l,18,10,5)+1)].map((_,i,a)=>lp(.60,1.935,i/(a.length-1)));for(let i=0;i<=N;i++)Zs.push(1.19+ra*Math.cos(i/N*Math.PI));Zs.sort((a,b)=>a-b);const yb=z=>{const q=Math.abs(z-1.19);return q<ra?.42+Math.sqrt(ra*ra-q*q):z>1.19?.62:.52};s.iz(Zs.map(z=>{const y=Y(z),b=Math.min(y-.02,yb(z));return[[X-.004,b,z],[X,lp(b,y,.5),z],[X,y-.045,z],[X-.018,y-.012,z],[X-.05,y,z],[.50,y+.004,z]]}),YE);s.bitir(p,32);const A=[...Array(N+1)].map((_,i)=>lp(.21,Math.PI-.21,i/N));c.iz(A.map(a=>[[X-.004,.42+Math.sin(a)*ra,1.19+Math.cos(a)*ra],[.50,.42+Math.sin(a)*ra,1.19+Math.cos(a)*ra]]),LA,{ters:1});c.bitir(d,60);d.kutu(-.50,.50,.56,.98,.62,1.80,LA,.01)}
   // kaput: ortası yüksek, önü yuvarlatılmış; altında dik yuvalı ön sac
   p.kesit([{z:.60,w:.585,y0:1.00,y1:1.255,r:.12},{z:1.1,w:.565,y0:.98,y1:1.235,r:.12},{z:1.55,w:.545,y0:.98,y1:1.205,r:.12},{z:1.78,w:.53,y0:.98,y1:1.165,r:.12},{z:1.835,w:.50,y0:.98,y1:1.10,r:.10}],YE,n);p.kutu(-.80,.80,.615,1.03,1.78,1.87,YE,.035,q=>[q[0],q[1],q[2]-Math.max(0,Math.abs(q[0])-.55)*.25]);
   if(l<2){for(let i=0;i<10;i++){const x=(i-4.5)*.072;d.kutu(x-.018,x+.018,.70,.95,1.862,1.876,SI,.008)}for(const q of[-1,1])d.kutu(q*.60-.03,q*.60+.03,1.06,1.12,1.30,1.36,M.demir,.01)}else d.kutu(-.36,.36,.70,.95,1.86,1.875,SI,0);
   for(const q of[-1,1]){yfar(o,q*.555,.835,1.868,.092,l);d.boru([q*.72,1.035,1.70],[q*.72,1.035,1.80],.042,AMB,kr(l,12,8,5));o.tl.boru([q*.72,1.02,-1.945],[q*.72,1.02,-1.975],.05,KIR,kr(l,14,9,6));d.boru([q*.72,.90,-1.935],[q*.72,.90,-1.965],.042,AMB,kr(l,12,8,5))}
   // tamponlar, çeki kancası
   d.kutu(-.86,.86,.50,.625,1.96,2.035,[.05,.052,.05,.6,.3],.02);for(const q of[-1,1]){d.kutu(q*.42-.03,q*.42+.03,.60,.70,1.95,2.06,M.demir,.015);d.kutu(Math.min(q*.55,q*.86),Math.max(q*.55,q*.86),.50,.61,-2.02,-1.95,[.05,.052,.05,.6,.3],.02)}
   // kapılar: aralık, menteşe, kol
   if(l<2)for(const q of[-1,1]){const x=q*.8362,c=(z,y0,y1)=>d.dort([x,y0,z-.004],[x,y0,z+.004],[x,y1,z+.004],[x,y1,z-.004],SI,[q,0,0]);c(.555,.56,1.15);c(-.115,.56,1.15);c(-.80,.93,1.15);d.dort([x,.556,-.72],[x,.556,.555],[x,.564,.555],[x,.564,-.72],SI,[q,0,0]);for(const z of[.60,-.075])for(const y of[.70,1.04])d.kutu(Math.min(q*.83,q*.852),Math.max(q*.83,q*.852),y-.03,y+.03,z-.028,z+.03,YE,.008);for(const z of[-.02,-.70])d.kutu(Math.min(q*.835,q*.862),Math.max(q*.835,q*.862),1.075,1.10,z-.06,z+.06,SI,.008);d.boru([q*.84,1.20,.60],[q*1.0,1.30,.62],.012,SI,5);d.kutu(Math.min(q*.94,q*1.08),Math.max(q*.94,q*1.08),1.24,1.42,.60,.635,SI,.02);d.kutu(Math.min(q*.72,q*.90),Math.max(q*.72,q*.90),.47,.50,-.72,.55,M.demir,.01)}
   // ön cam çerçevesi, yan ve arka kapı çerçeveleri, branda
   const yc=1.19,yt=1.86,zA=z=>.60-(z-yc)*.17,cer=(P,r=.026,m=YE)=>p.yol(P,r,m,kr(l,8,5,4));p.kutu(-.80,.80,1.13,1.21,.555,.66,YE,.02);cer([[-.765,yc,.60],[-.725,yt,zA(yt)],[.725,yt,zA(yt)],[.765,yc,.60]],.032);p.boru([0,yc,.60],[0,yt,zA(yt)],.018,YE,kr(l,7,5,4));
   const CAM=[.018,.026,.03,.05,l<2?.42:.8];for(const q of[-1,1]){o.glass.dort([q*.02,yc+.02,.60],[q*.745,yc+.02,.60],[q*.70,yt-.03,zA(yt)],[q*.02,yt-.03,zA(yt)],CAM,[0,.17,1]);const F=(z0,z1,z2,z3,y1,k)=>{const a=[q*.805,yc-.01,z0],b=[q*.805,yc-.01,z1],c=[q*.725,y1,z2],e=[q*.725,y1,z3];o.glass.dort(a,b,c,e,CAM,[q,.12,0]);if(l<2)for(const[u,v]of[[a,b],[b,c],[c,e],[e,a]])d.boru(u,v,.017,k||BEZ,5)};F(.52,-.10,-.10,.45,1.82);F(-.14,-.78,-.78,-.14,1.82);F(-.90,-1.70,-1.66,-.90,1.76)}
   // branda tavan ve arkası
   {const s=new Sac(q=>[0,1.4,Math.max(-1.5,Math.min(.2,q[2]))]),Z=[.52,.42,.0,-.12,-.5,-.82,-1.2,-1.6,-1.80,-1.86],Yt=z=>oku([[-1.86,1.90],[-1.80,1.955],[-1.2,1.985],[-.3,2.005],[.42,1.965],[.52,1.90]],z)-(l<2?.012*Math.abs(Math.sin(z*7.5)):0),m=kr(l,8,5,3),kes=z=>[[.742,1.83,z],[.735,1.87,z],...[...Array(m+1)].map((_,i)=>{const a=i/m*Math.PI/2;return[.62*Math.cos(a)**.6*1.13,Yt(z)-.075+.075*Math.sin(a)**.7,z]}).map((q,i)=>i===m?[0,Yt(z),z]:q)];s.iz(Z.map(kes),BEZ);s.iz([kes(.52),kes(.52).map(q=>[q[0],1.83,q[2]])],BEZ);
    // arka branda ve köşeler
    const AR=(x,y)=>[x,y,-1.86-(1.9-y)*.07];s.iz([[AR(.735,1.87),AR(.735,1.72),AR(.80,1.17)],[AR(.46,1.89),AR(.46,1.72),AR(.52,1.17)]],BEZ);s.iz([[AR(.46,1.89),AR(.46,1.72)],[AR(0,1.90),AR(0,1.72)]],BEZ);s.iz([[AR(.50,1.38),AR(.52,1.17)],[AR(0,1.38),AR(0,1.17)]],BEZ);s.iz([[[.742,1.83,-1.86],[.805,1.17,-1.92]],[[.735,1.83,-1.68],[.815,1.17,-1.72]]],BEZ);s.iz([[[.742,1.84,.52],[.742,1.80,.52]],[[.742,1.84,-1.86],[.742,1.76,-1.86]]],BEZ);s.bitir(d,38);o.glass.dort(AR(-.47,1.40),AR(.47,1.40),AR(.44,1.70),AR(-.44,1.70),CAM,[0,.05,-1])}
   // stepne arkada, plaka
   {const t=jant('uaz',.52,.50,Math.max(1,l));const q=.345,b=d.V.length;for(const v of t.V)d.V.push([v[2]*q+.22,v[1]*q+.93,-1.975-v[0]*q*.9-.09,v[5],v[4],-v[3],...v.slice(6)]);for(let i=0;i<t.I.length;i+=3)d.I.push(b+t.I[i],b+t.I[i+1],b+t.I[i+2])}
   plaka(o,.72,-1.945,-1,'10-VT-469',l,.20,-.42);plaka(o,.555,2.052,1,'10-VT-469',l,.24);
   // iç: taban, koltuklar, göğüs
   const h=l?d:o.int;if(l<2){h.kutu(-.80,.80,.55,.62,-1.88,.60,KU,.01);h.kutu(-.78,.78,1.02,1.17,.36,.56,YE,.03);for(const q of[-1,1]){h.kutu(q*.38-.24,q*.38+.24,.74,.86,-.30,.16,[.07,.075,.05,.9,0],.04);h.kutu(q*.38-.24,q*.38+.24,.86,1.36,-.42,-.30,[.07,.075,.05,.9,0],.04);h.kutu(Math.min(q*.76,q*.80),Math.max(q*.76,q*.80),.6,1.15,-1.86,.55,KU,.004)}h.kutu(-.62,.62,.74,.86,-1.12,-.66,[.07,.075,.05,.9,0],.04);h.kutu(-.62,.62,.86,1.32,-1.24,-1.12,[.07,.075,.05,.9,0],.04)}
   for(let i=0;i<2&&!l;i++)d.boru([-.30+i*.42,1.24,.625],[-.05+i*.42,1.42,.60],.006,SI,4)},
  meta:{sw:{t:[.38,1.13,.20],r:[.35,0,0,.9368]},hl:[.555,.835,1.88],tl:[.72,1.02,-1.97],ex:[.40,.40,-1.95],hy:1.27,bb:[[-1.02,.25,-2.12],[1.02,2.02,2.05]]}}];

// ——— süper arabalar: eldeki gövdenin biçimi değişir. Tekerlek çevresi bozulmaz: boylamasına esneme tekerleklerin arasında ve uçlardadır
const bicim=c=>p=>{let[x,y,z]=p;const[f,r]=c.tz,R=.47,e=(a,b,d)=>sk(a,b,z)*d;let zz=z+e(r+R,f-R,c.orta||0)-(c.orta||0)/2+Math.max(0,z-f-R)*(c.on||0)-Math.max(0,r-R-z)*(c.ar||0);
 const ust=Math.max(0,y-.70);let yy=y-ust*(c.bas||0);yy-=Math.max(0,z-f-.1)*Math.max(0,y-.35)*(c.burun||0);yy+=Math.max(0,r-.1-z)*Math.max(0,y-.45)*(c.kuyruk||0);
 const kz=1+(c.en||0)+(c.kalca||0)*Math.exp(-(((z-r)/.55)**2))*sk(.25,.6,Math.abs(x))+(c.omuz||0)*Math.exp(-(((z-f)/.5)**2))*sk(.25,.6,Math.abs(x)),bel=1-(c.bel||0)*Math.exp(-(((z-(f+r)/2)/.5)**2))*sk(.35,.75,Math.abs(x))*sk(.95,.6,y);
 return[x*kz*bel,yy,zz]};
const bicimle=(g,F)=>{const h=2e-3;for(const v of g.V){const p=[v[0],v[1],v[2]],q=F(p),J=[0,1,2].map(i=>{const a=p.slice(),b=p.slice();a[i]+=h;b[i]-=h;const u=F(a),w=F(b);return[0,1,2].map(k=>(u[k]-w[k])/(2*h))}),n=[v[3],v[4],v[5]],c0=cr(J[1],J[2]),c1=cr(J[2],J[0]),c2=cr(J[0],J[1]),m=bi([0,1,2].map(k=>c0[k]*n[0]+c1[k]*n[1]+c2[k]*n[2]));v[0]=q[0];v[1]=q[1];v[2]=q[2];v[3]=m[0];v[4]=m[1];v[5]=m[2]}return g};
// üçgenleri kutuya göre at (kanat, plaka gibi parçaları kaldırmak için): parça tümüyle kutudaysa silinir
const at=(g,kutu)=>{const f=g.V.map((_,i)=>i),bul=i=>{while(f[i]!==i)i=f[i]=f[f[i]];return i},kk=new Map();g.V.forEach((v,i)=>{const k=v.slice(0,3).map(x=>Math.round(x*1e4)).join();if(kk.has(k))f[bul(i)]=bul(kk.get(k));else kk.set(k,i)});for(let i=0;i<g.I.length;i+=3){f[bul(g.I[i+1])]=bul(g.I[i]);f[bul(g.I[i+2])]=bul(g.I[i])}const B=new Map();for(const i of g.I){const r=bul(i),v=g.V[i];let b=B.get(r);if(!b)B.set(r,b=[[9,9,9],[-9,-9,-9]]);for(let k=0;k<3;k++){b[0][k]=Math.min(b[0][k],v[k]);b[1][k]=Math.max(b[1][k],v[k])}}const sil=b=>kutu.some(([a,c])=>[0,1,2].every(k=>b[0][k]>=a[k]&&b[1][k]<=c[k])),J=[];for(let i=0;i<g.I.length;i+=3)if(!sil(B.get(bul(g.I[i]))))J.push(g.I[i],g.I[i+1],g.I[i+2]);g.I=J;return g};
const KARB=[.022,.023,.025,.38,.25];
// uçak kanadı kesitli rüzgârlık
const kanat=(g,w,y,z,k,h,l,m=KARB,eg=.10)=>{const n=kr(l,8,5,3),K0=[[.5,0],[.30,.10],[-.1,.12],[-.5,.03],[-.5,-.01],[-.1,-.02],[.30,-.05],[.5,0]],s=new Sac(p=>[p[0],y+(z-p[2])*eg*0+.004,p[2]*0+z]),P=u=>K0.map(([a,b])=>{const zz=a*k;return[u*w,y+b*k*h-zz*eg*1.2-(1-u*u)*0,z+zz]});s.iz([...Array(n+1)].map((_,i)=>P(i/n)),m);s.bitir(g,50)};
// ışın: gövdenin dış yüzünü bulur. eksen e, öbür iki koordinat a,b; en uçtaki kesişim (yn: +1 en büyük, -1 en küçük)
const isin=G=>(e,a,b,yn=1)=>{const[u,v]=[[1,2],[0,2],[0,1]][e];let en=null;for(const g of G)for(let i=0;i<g.I.length;i+=3){const p=g.V[g.I[i]],q=g.V[g.I[i+1]],r=g.V[g.I[i+2]];if(Math.min(p[u],q[u],r[u])>a||Math.max(p[u],q[u],r[u])<a||Math.min(p[v],q[v],r[v])>b||Math.max(p[v],q[v],r[v])<b)continue;const D=(q[u]-p[u])*(r[v]-p[v])-(r[u]-p[u])*(q[v]-p[v]);if(Math.abs(D)<1e-12)continue;const s=((a-p[u])*(r[v]-p[v])-(r[u]-p[u])*(b-p[v]))/D,t=((q[u]-p[u])*(b-p[v])-(a-p[u])*(q[v]-p[v]))/D;if(s<-1e-6||t<-1e-6||s+t>1+1e-6)continue;const w=p[e]+s*(q[e]-p[e])+t*(r[e]-p[e]);if(en===null||w*yn>en*yn)en=w}return en};
// yan etek bıçağı: gövdenin alt kenarını izler
const etek=(d,Y,z0,z1,l,cik=.035)=>{const n=kr(l,14,7,3),G=[];for(let i=0;i<=n;i++){const z=lp(z0,z1,i/n);let y=.10;while(y<.5&&(Y(0,y,z)??0)<.62)y+=.01;const x=Y(0,y+.02,z)??.9,uc=Math.sin(i/n*Math.PI)**.35;G.push([[x-.10,y-.012,z],[x+cik*uc,y-.012,z],[x+cik*uc,y+.006,z],[x-.02,y+.030,z]])}const s=new Sac(p=>[p[0]-.03*Math.sign(p[0]),p[1]*0+.16,p[2]]);s.or=p=>[Math.sign(p[0])*.86,G[0][0][1]+.012,p[2]];s.iz(G,KARB);s.bitir(d,30)};
// ön dudak: burnun alt kenarını izler
const dudak=(d,Y,w,l,cik=.05)=>{const n=kr(l,14,8,4),G=[];for(let i=0;i<=n;i++){const x=i/n*w;let y=.10;while(y<.45&&(Y(2,x,y)??0)<1.2)y+=.01;const z=Y(2,x,y+.02)??1.8;G.push([[x,y-.014,z-.22],[x,y-.014,z+cik],[x,y+.004,z+cik],[x,y+.026,z-.03]])}const s=new Sac(p=>[p[0],G[0][0][1]+.010,p[2]-.06]);s.iz(G,KARB);s.bitir(d,30)};
// düz levha (z-y düzleminde çokgen şerit)
const levha=(d,x,A,B,t=.008)=>{for(let i=0;i<A.length-1;i++)for(const q of[-1,1]){d.dort([x+q*t,...A[i]],[x+q*t,...A[i+1]],[x+q*t,...B[i+1]],[x+q*t,...B[i]],KARB,[q,0,0])}for(const L of[A,B])for(let i=0;i<L.length-1;i++){const dy=L[i+1][0]-L[i][0],dz=L[i+1][1]-L[i][1],h=Math.hypot(dy,dz)||1,o=L===A?1:-1;d.dort([x-t,...L[i]],[x+t,...L[i]],[x+t,...L[i+1]],[x-t,...L[i+1]],KARB,[0,dz/h*o,-dy/h*o])}};
const SUP=[
 {id:'xezer',s:7,c:{tz:[1.30,-1.34],orta:.12,on:.12,ar:.10,bas:.07,burun:.10,en:.03,kalca:.045,omuz:.02,bel:.05,kuyruk:.05},at:[[[-1.2,.93,-2.6],[1.2,1.4,-1.55]],[[-.4,.4,-2.6],[.4,.75,-2.0]]],yap(o,l,F,Y){const d=o.det;
   // alçak sırt yüzgeci
   {const Z=[-.95,-1.2,-1.45,-1.7,-1.9],h=[.004,.03,.05,.06,.03],A=[],B=[];Z.forEach((z,i)=>{const y=Y(1,.0,z)??.9;A.push([y+h[i],z]);B.push([y-.02,z])});levha(d,0,A,B,.007)}
   // yüzer kuyruk kanadı
   {const z=-2.14,y=(Y(1,.45,-2.0)??.9)+.135;kanat(d,.86,y,z,.27,.40,l,KARB,.20);for(const q of[-1,1]){levha(d,q*.865,[[y+.045,z+.12],[y+.075,z-.16]],[[y-.05,z+.10],[y-.045,z-.13]],.006);const g=(Y(1,.46,z+.16)??y-.13)-.03;levha(d,q*.46,[[y+.01,z+.05],[y+.01,z-.05]],[[g,z+.21],[g,z+.09]],.009)}}
   dudak(d,Y,.90,l,.045);etek(d,Y,-.74,.74,l);
   for(const q of[-1,1]){const y=.56,z=Y(2,.115,y,-1)??-2.2;d.boru([q*.115,y,z+.10],[q*.115,y,z-.055],.055,KR,kr(l,18,10,6),.060);d.boru([q*.115,y,z-.056],[q*.115,y,z-.057],.046,SI,kr(l,18,10,6));
    if(l<2)for(const h of[.36,.47]){const zz=1.80-(h-.36)*.6,x=Y(0,h,zz)??.9;d.kutu(Math.min(q*(x-.05),q*(x+.055)),Math.max(q*(x-.05),q*(x+.055)),h-.005,h+.005,zz-.12,zz+.06,KARB,.002,p=>[p[0],p[1]-(p[2]-zz)*.32,p[2]])}}
   {const z=Y(2,0,.36,-1)??-2.2;plaka(o,.36,z-.012,-1,'10-XZ-001',l,.22)}},ex:[.115,.56,-2.38]},
 {id:'alov',s:3,c:{tz:[1.24,-1.22],orta:.10,on:.10,ar:.04,bas:.10,burun:.06,en:.02,kalca:.075,omuz:.05,bel:.03,kuyruk:.02},yap(o,l,F,Y){const d=o.det;
   // kuğu boynu büyük kanat
   const yk=1.235,zk=-1.98;kanat(d,.88,yk,zk,.32,.34,l,KARB,.12);kanat(d,.88,yk+.050,zk-.185,.12,.34,l,KARB,.42);for(const q of[-1,1]){levha(d,q*.885,[[yk+.075,zk+.17],[yk+.115,zk-.26]],[[yk-.115,zk+.13],[yk-.10,zk-.24]],.007);
    const n=kr(l,8,5,2),A=[],B=[],z0=-1.42,y0=(Y(1,.42,z0)??.95)-.03;for(let i=0;i<=n;i++){const t=i/n,z=lp(z0,zk+.03,t**1.15),y=lp(y0,yk+.045,t)+Math.sin(t*Math.PI)*.055,g=lp(.10,.035,t);A.push([y,z]);B.push([y-g*.35,z-g])}levha(d,q*.42,A,B,.008);d.kutu(q*.42-.012,q*.42+.012,yk+.005,yk+.05,zk-.06,zk+.05,KARB,.003);
    if(l<2)for(const h of[.36,.47]){const zz=1.76-(h-.36)*.7,x=Y(0,h,zz)??.9;d.kutu(Math.min(q*(x-.06),q*(x+.07)),Math.max(q*(x-.06),q*(x+.07)),h-.006,h+.006,zz-.13,zz+.07,KARB,.002,p=>[p[0],p[1]-(p[2]-zz)*.35,p[2]])}
    if(l<2)for(let i=0;i<6;i++){const z=1.02+i*.052,y=Y(1,.72,z);if(y)d.kutu(q*.72-.075,q*.72+.075,y-.012,y+.010,z-.006,z+.013,KARB,.002)}}
   dudak(d,Y,.92,l,.075);etek(d,Y,-.68,.70,l,.05);
   if(l<2){const z=.02,y=Y(1,0,z)??1.2,z1=-.78,y1=Y(1,0,z1)??1.1;o.paint.kutu(-.16,.16,y-.05,y+.075,z1,z,S,.045,p=>{const t=(z-p[2])/(z-z1),g=lp(y,y1,t);return[p[0]*(1-.35*t),p[1]>y?g+(p[1]-y)*(1-t*.95):g-.04,p[2]]});d.kutu(-.125,.125,y+.008,y+.056,z-.004,z+.004,SI,.012)}},ex:null},
 {id:'qartal',s:0,c:{tz:[1.46,-1.34],orta:-.04,on:.24,ar:-.02,bas:.13,burun:.10,en:.03,kalca:.05,omuz:.04,bel:.04,kuyruk:.05},yap(o,l,F,Y){const d=o.det;
   // uzun burunlu: kaput solungaçları, ördek kuyruğu, yan solungaçlar
   if(l<2)for(const q of[-1,1])for(let i=0;i<6;i++){const z=1.02+i*.085,y=Y(1,.34,z);if(y)d.kutu(q*.34-.10,q*.34+.10,y-.010,y+.011,z-.010,z+.017,KARB,.002,p=>[p[0],p[1]+((Y(1,Math.abs(p[0]),z)??y)-y),p[2]])}
   {const n=kr(l,14,8,4),G=[];for(let i=0;i<=n;i++){const x=i/n*.78;let z=-2.35,y=null;while(z<-1.7&&(y=Y(1,x,z))===null||y<.78)z+=.01;const u=i/n,h=.055*(1-u**4*.7);G.push([[x,(Y(1,x,z+.20)??y)-.004,z+.20],[x,y+h*.55,z+.07],[x,y+h,z-.045],[x,y+h-.018,z-.052],[x,y-.03,z+.02]])}const s=new Sac(p=>[p[0]*.9,p[1]-.10,p[2]+.10]);s.iz(G,S);s.bitir(o.paint,35)}
   dudak(d,Y,.88,l,.04);etek(d,Y,-.80,.86,l)},ex:null}];

const META=[],yeni={0:[],1:[],2:[]},SIRA=['altili','yeddi','barja','kozlik','gazel','kanat','xezer','alov','qartal'],r3=q=>q&&q.map(x=>+x.toFixed(3));
SIRA.forEach((id,k)=>{const m=ILK+k,a=ARA.find(q=>q.id===id),s=SUP.find(q=>q.id===id);
 if(a){const[f,r]=a.w,x=a.j[1]/2*f[1];META.push({id,w:[['Wheel_FL',...f],['Wheel_FR',-f[0],f[1],f[2]],['Wheel_RL',...r],['Wheel_RR',-r[0],r[1],r[2]]],...a.meta});
  for(const l of[0,1,2]){const F=l?F1:F0,o=bos(),san=[];a.yap(o,l);for(const g of['paint','det','int','glass','hl','tl'])if(o[g].I.length){yeni[l].push({m,g,l,...paketle(o[g])});san.push(g+o[g].I.length/3)}const h=F.H.L.find(h=>h.m===10&&h.g==='sw'&&h.l===l);if(h)yeni[l].push({m,g:'sw',l,ref:h,d:0});const t=jant(...a.j,l);yeni[l].push({m,g:'w0',l,...paketle(t)});san.push('w0'+t.I.length/3);console.log(id,l,san.join(' '))}return}
 const b=F1.H.meta[s.s],F=bicim(s.c),mm=q=>q&&r3(F(q));const lo=[9,9,9],hi=[-9,-9,-9];
 for(const l of[0,1,2]){const D=l?F1:F0,o=bos(),san=[],g0=['paint','det'].map(g=>{const x=coz(D,s.s,g,l)||new Ag();if(s.at&&g==='det')at(x,s.at);return bicimle(x,F)}),es=new Map(),yr=isin([g0[0]]),yh=isin(g0),Y=(e,a,b,yn=1)=>{const k=[e,a,b,yn].join();if(!es.has(k))es.set(k,(e===2&&yn<0?yh:yr)(e,e?Math.abs(a):a,b,yn));return es.get(k)};s.yap(o,l,F,Y);for(const g of['paint','det','int','glass','hl','tl']){let x=coz(D,s.s,g,l);if(!x&&!o[g].I.length)continue;x=x||new Ag();if(s.at&&g==='det')at(x,s.at);bicimle(x,F);x.kat(o[g]);if(!l)for(const i of x.I)for(let q=0;q<3;q++){lo[q]=Math.min(lo[q],x.V[i][q]);hi[q]=Math.max(hi[q],x.V[i][q])}yeni[l].push({m,g,l,...paketle(x)});san.push(g+x.I.length/3)}
  for(const g of['sw','w0']){const h=D.H.L.find(h=>h.m===s.s&&h.g===g&&h.l===l);if(h)yeni[l].push({m,g,l,ref:h,d:0})}console.log(id,l,san.join(' '))}
 META.push({id,w:b.w.map(([n,x,y,z])=>{const p=F([x,y,z]);return[n,+p[0].toFixed(3),y,+p[2].toFixed(3)]}),sw:{t:mm(b.sw.t),r:b.sw.r},hl:mm(b.hl),tl:mm(b.tl),ex:s.ex||mm(b.ex),bb:[r3(lo),r3(hi)],hy:+F([0,b.hy,b.w[0][3]-.35])[1].toFixed(3)})});
yaz(F1,[...yeni[1],...yeni[2]],META);yaz(F0,yeni[0],META);
