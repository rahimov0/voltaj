// Araç içi: ön panel, çalışan göstergeler, dönen direksiyon, onu tutan eller; dışarıdan görünen sürücü.
// Ağlar burada kurulur, indirilecek dosyası yoktur. Araca göre ölçü ve biçim aşağıdaki iki çizelgededir.
// Eksenler araçla aynı: x sol, y yukarı, z ileri. Köşe 32 bayt: konum 3×f32, yön 4×i8, renk 4×u8, özellik 4×u8 (malzeme, takım, güneş payı, parlaklık), doku 2×f32
import {CARS} from './sim.js';import {MOTOR,VITES} from './motor.js';
// araç sırasıyla: ön panelin yarı eni, ön camın dibi (y, z), camın kenarlara doğru geri çekilmesi. Ölçüler araç ağlarından alındı
export const OLCU=[[.85,.91,.76,.17],[.87,.995,.68,.13],[.92,1.13,.90,.21],[.80,.878,.745,.2],[.82,.962,.857,.19],[.84,.979,.836,.23],[.90,1.177,.82,.1],[.88,.745,1.15,.55],[.84,.968,.97,.2],[.86,1.004,.911,.23],[.75,.93,.76,.15],[.94,1.112,1.05,.12],[.90,1.387,.82,.1],null,[.75,1.18,.76,.15],[.92,1.333,.9,.21],[.87,1.655,.68,.13],[.745,1.008,.765,.14],[.745,1.008,.765,.14],[.83,1.046,.935,.15],[.79,1.262,.60,0],[.88,1.322,2.085,.12],[.76,.985,.71,.1],[.93,.742,1.21,.54],[.81,.86,.795,.31],[.86,.886,.748,.17]];
const S=o=>({ust:[.165,.168,.178],alt:[.135,.138,.147],ser:[.42,.44,.47],serM:2,dik:[.75,.10,.08],dir:'spor',gos:'spor',ek:1,kol:[.215,.225,.25],eld:[.15,.153,.165],vurgu:[.80,.13,.10],...o});
export const BICIM={
 kor:S({}),boz:S({dik:[.85,.42,.08],vurgu:[.9,.45,.08],gos:'ikili'}),kale:S({dir:'genis',gos:'ikili',ser:[.26,.17,.10],serM:8,dik:[.55,.45,.33],ust:[.13,.11,.095],alt:[.20,.155,.115],vurgu:[.75,.62,.42]}),
 sim:S({ser:[.12,.12,.13],serM:3,dik:[.85,.72,.12],vurgu:[.92,.75,.1]}),cita:S({serM:3,ser:[.12,.12,.13],dik:[.82,.09,.09]}),tul:S({dik:[.18,.42,.85],vurgu:[.22,.5,.95]}),
 bal:S({dir:'genis',gos:'ikili',ser:[.5,.52,.55],alt:[.12,.12,.13]}),met:S({dir:'yaris',gos:'yaris',serM:3,ser:[.11,.11,.12],ek:0,dik:[.95,.45,.05],vurgu:[.98,.5,.05]}),
 vol:S({dir:'ev',gos:'ev',ek:2,ust:[.30,.31,.33],alt:[.62,.62,.61],ser:[.55,.40,.26],serM:8,dik:[.5,.5,.52],vurgu:[.35,.8,.95]}),
 vez:S({gos:'ikili',ser:[.30,.16,.08],serM:8,ust:[.10,.085,.075],alt:[.36,.24,.16],dik:[.6,.45,.3],vurgu:[.8,.66,.45]}),fin:S({ser:'boya',serM:10,gos:'ikili',dik:[.75,.75,.78]}),
 sal:S({dir:'genis',gos:'ikili',ser:[.34,.17,.07],serM:8,ust:[.13,.10,.08],alt:[.66,.57,.45],dik:[.7,.6,.45],vurgu:[.85,.72,.5]}),
 dag:S({dir:'genis',gos:'ikili',ser:[.3,.31,.33],serM:0}),har:S({dir:'ince',gos:'traktor'}),cek:S({dir:'ince',gos:'ikili',ser:'boya',serM:10,ek:0}),yay:S({dir:'genis',gos:'ikili',ser:[.33,.34,.35],serM:0,ust:[.13,.13,.12],alt:[.24,.225,.20]}),
 dev:S({dir:'genis',gos:'ikili',dik:[.85,.12,.1],ser:'boya',serM:10}),
 alt:S({dir:'sovyet',gos:'klasik',ek:3,ser:[.36,.20,.09],serM:8,ust:[.09,.088,.085],alt:[.115,.11,.105],kol:[.23,.15,.10],eld:0}),yed:S({dir:'sovyet',gos:'klasik',ek:3,ser:[.6,.61,.62],ust:[.10,.095,.09],alt:[.20,.12,.085],kol:[.12,.16,.24],eld:0}),
 bar:S({dir:'sovyet',gos:'klasik',ek:3,ser:[.33,.17,.08],serM:8,ust:[.085,.083,.08],alt:[.30,.24,.17],kol:[.16,.16,.17],eld:0}),koz:S({dir:'ince',gos:'klasik',ek:0,ser:'boya',serM:10,ust:'boya',ustM:10,alt:'boya',altM:10,kol:[.20,.23,.15],eld:0}),
 mar:S({dir:'sovyet',gos:'klasik',ek:3,ser:[.22,.22,.23],serM:0,ust:[.15,.15,.155],alt:[.22,.22,.225],kol:[.30,.32,.36],eld:0}),knt:S({gos:'klasik',ek:0,ser:[.55,.56,.58],kol:[.14,.18,.36]}),
 xez:S({serM:3,ser:[.11,.11,.12],dik:[.92,.70,.08],vurgu:[.95,.72,.1],ust:[.11,.108,.105],alt:[.42,.16,.07]}),alv:S({dir:'spor',gos:'spor',serM:3,ser:[.11,.11,.12],dik:[.95,.3,.05],vurgu:[.98,.33,.05],ek:0}),qar:S({ser:[.42,.44,.47],alt:[.34,.085,.075],dik:[.85,.2,.15],vurgu:[.9,.2,.12]})};
const KR=[.80,.81,.83],SY=[.045,.047,.052],TEN=[.86,.66,.53];
const nrm=v=>{const l=Math.hypot(...v)||1;return[v[0]/l,v[1]/l,v[2]/l]},eks=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],top=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],car=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],lp=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
// m: {c renk, m malzeme, g parlaklık, p güneş payı (sayı ya da konum→sayı)}
class Ag{constructor(){this.V=[];this.I=[];this.t=0}
 k(p,n,m,u=0,v=0){const g=m.p===undefined?.35:typeof m.p==='function'?m.p(p):m.p;this.V.push([p[0],p[1],p[2],n[0],n[1],n[2],...m.c,m.m||0,this.t,cl(g,0,1),m.g===undefined?.3:m.g,u,v]);return this.V.length-1}
 // P[j][i] noktalarından yumuşak yüzey. yon: yönlerin bakacağı yer (noktadan uzağa ya da o yöne)
 yuzey(P,m,{kap=0,yon,kes=0}={}){const J=P.length,I=P[0].length,b=this.V.length,ic=(j,i)=>P[j][kap?(i+I)%I:cl(i,0,I-1)];
  if(kes){// sert kenar: her dörtgen kendi yönünü taşır
   for(let j=0;j<J-1;j++)for(let i=0;i<I-(kap?0:1);i++){const a=ic(j,i),c=ic(j,i+1),d=ic(j+1,i),e=ic(j+1,i+1);this.dort(a,c,e,d,m,yon)}return this}
  for(let j=0;j<J;j++)for(let i=0;i<I;i++){let n=car(eks(ic(j,i+1),ic(j,i-1)),eks(P[Math.min(J-1,j+1)][i],P[Math.max(0,j-1)][i]));if(Math.hypot(...n)<1e-9)n=car(eks(ic(j===0?1:J-2,i+1),ic(j===0?1:J-2,i-1)),eks(P[Math.min(J-1,j+1)][i],P[Math.max(0,j-1)][i]));n=nrm(n);if(yon){const y=typeof yon==='function'?yon(P[j][i]):yon;if(n[0]*y[0]+n[1]*y[1]+n[2]*y[2]<0)n=[-n[0],-n[1],-n[2]]}this.k(P[j][i],n,m,i/(I-1),j/(J-1))}
  for(let j=0;j<J-1;j++)for(let i=0;i<I-(kap?0:1);i++){const a=b+j*I+i,c=b+j*I+(i+1)%I;this.I.push(a,c,a+I,c,c+I,a+I)}return this}
 dort(a,b,c,d,m,yon,uv=[0,1,1,1,1,0,0,0]){let n=nrm(car(eks(b,a),eks(d,a)));if(yon){const y=typeof yon==='function'?yon(a):yon;if(n[0]*y[0]+n[1]*y[1]+n[2]*y[2]<0)n=[-n[0],-n[1],-n[2]]}const q=[a,b,c,d].map((p,i)=>this.k(p,n,m,uv[i*2],uv[i*2+1]));this.I.push(q[0],q[1],q[2],q[0],q[2],q[3]);return this}
 // yol boyunca boru: Y noktalar, r yarıçap (sayı ya da t→[a,b]), n çevre
 boru(Y,r,m,n=8,{kap=0,uc=1,yuk=[0,1,0]}={}){const L=Y.length,P=[];let e=null;for(let j=0;j<L;j++){const t=nrm(eks(Y[kap?(j+1)%L:Math.min(L-1,j+1)],Y[kap?(j-1+L)%L:Math.max(0,j-1)]));if(!e){e=car(t,yuk);if(Math.hypot(...e)<.05)e=car(t,[1,0,0]);e=nrm(e)}else{const k=e[0]*t[0]+e[1]*t[1]+e[2]*t[2];e=nrm(top(e,t,-k))}const f=car(t,e),q=typeof r==='function'?r(j/(kap?L:L-1)):Array.isArray(r)?r:[r,r];P.push([...Array(n)].map((_,i)=>{const a=i/n*Math.PI*2;return top(top(Y[j],e,Math.cos(a)*q[0]),f,Math.sin(a)*q[1])}))}
  if(kap)P.push(P[0]);const b=this.V.length;this.yuzey(P,m,{kap:1});// yönler borunun dışına
  for(let j=0;j<P.length;j++)for(let i=0;i<n;i++){const v=this.V[b+j*n+i],c=Y[j%L],d=eks(v,c);if(v[3]*d[0]+v[4]*d[1]+v[5]*d[2]<0){v[3]*=-1;v[4]*=-1;v[5]*=-1}}
  if(!kap&&uc)for(const j of[0,L-1]){const c=this.k(Y[j],nrm(eks(Y[j],Y[j?j-1:1])),m),o=b+j*n;for(let i=0;i<n;i++)this.I.push(c,o+i,o+(i+1)%n)}return this}
 kure(c,r,m,n=10,h=7,f){const P=[];for(let j=0;j<=h;j++){const a=(j/h-.5)*Math.PI;P.push([...Array(n)].map((_,i)=>{const b=i/n*Math.PI*2;let q=[Math.cos(a)*Math.cos(b),Math.sin(a),Math.cos(a)*Math.sin(b)];if(f)q=f(q);return[c[0]+q[0]*r[0],c[1]+q[1]*r[1],c[2]+q[2]*r[2]]}))}return this.yuzey(P,m,{kap:1,yon:p=>eks(p,c)})}
 // köşesi kırık kutu
 kutu(a,b,m,k=.004){const c=[0,1,2].map(i=>(a[i]+b[i])/2),h=[0,1,2].map(i=>Math.abs(b[i]-a[i])/2);k=Math.min(k,...h.map(q=>q*.9));for(let e=0;e<3;e++)for(const s of[-1,1]){const u=(e+1)%3,w=(e+2)%3,p=(x,y,z=h[e])=>{const q=[];q[e]=c[e]+s*z;q[u]=c[u]+x;q[w]=c[w]+y;return q},n=[0,0,0];n[e]=s;const A=h[u]-k,B=h[w]-k;this.dort(p(-A,-B),p(A,-B),p(A,B),p(-A,B),m,n);for(const y of[-1,1]){const n2=[0,0,0];n2[e]=s;n2[u]=y;if(e<u||1)this.dort(p(y*A,-B),p(y*A,B),p(y*h[u],B,h[e]-k),p(y*h[u],-B,h[e]-k),m,n2)}}return this}
 // yuvarlak kadran, düğme: z yönünde kısa silindir (n yönüne bakar)
 disk(c,r,d,m,n=16,e=[1,0,0],f=[0,1,0]){const g=car(f,e),k=nrm(g),o=this.V.length,P=[0,1].map(j=>[...Array(n)].map((_,i)=>{const a=i/n*Math.PI*2;return top(top(top(c,e,Math.cos(a)*r),f,Math.sin(a)*r),k,j*d)}));this.yuzey(P,m,{kap:1,yon:p=>eks(p,top(c,k,((p[0]-c[0])*k[0]+(p[1]-c[1])*k[1]+(p[2]-c[2])*k[2])))});const q=this.k(top(c,k,d),k,m,.5,.5),b=this.V.length;P[1].forEach((p,i)=>this.k(p,k,m,.5+.5*Math.cos(i/n*6.2832),.5-.5*Math.sin(i/n*6.2832)));for(let i=0;i<n;i++)this.I.push(q,b+i,b+(i+1)%n);return this}
 paket(){const n=this.V.length,a=new ArrayBuffer(n*32),f=new Float32Array(a),s=new Int8Array(a),u=new Uint8Array(a);this.V.forEach((q,i)=>{const o=i*32;f[i*8]=q[0];f[i*8+1]=q[1];f[i*8+2]=q[2];for(let k=0;k<3;k++){s[o+12+k]=q[3+k]*127;u[o+16+k]=cl(q[6+k],0,1)*255}u[o+20]=q[9];u[o+21]=q[10];u[o+22]=q[11]*255;u[o+23]=q[12]*255;f[i*8+6]=q[13];f[i*8+7]=q[14]});return{v:f,i:new Uint16Array(this.I),n:this.I.length,k:n}}}
const boya=(c,m)=>c==='boya'?{c:[1,1,1],m:10}:{c,m};
// ——— direksiyon: kendi düzleminde (z ileri). Döndürme z ekseninde
function direksiyon(a,B,tur){const yr=tur==='yaris',sv=tur==='sovyet'||tur==='ince',R=tur==='sovyet'?.198:tur==='ince'?.195:tur==='genis'?.186:yr?.155:.176,r=sv?.0112:tur==='genis'?.0165:.0168,n=48;
 const f=tur==='spor'?.80:tur==='ev'?.86:yr?.70:2,yol=[...Array(n)].map((_,i)=>{const t=i/n*Math.PI*2;let x=Math.cos(t)*R*(yr?1.05:1),y=Math.sin(t)*R;const s=y<0?-1:1,d=Math.abs(y)-f*R;if((s<0||yr||tur==='ev'&&0)&&d>0)y=s*(f*R+d*.12);return[x,y,0]});
 const deri={c:sv?[.05,.048,.046]:[.075,.076,.082],m:sv?0:1,g:sv?.62:.34,p:.55};const acik=p=>!yr||p[1]<.082||Math.abs(p[0])>.118,jt=yr?[...yol.slice(12),...yol.slice(0,12)].filter(acik):yol;/* yarış direksiyonunun üstü açıktır, gösterge kapanmaz */a.boru(jt,sv?r:t=>[r,r*1.12],deri,sv?8:10,{kap:yr?0:1,yuk:[0,0,1]});
 // tutma yerlerinde kalınlaşma ve dikiş
 if(!sv){for(const q of[-1,1]){const g=[];for(let i=-5;i<=5;i++){const t=(q>0?0:Math.PI)+i*.075;g.push([Math.cos(t)*R*(yr?1.05:1),Math.sin(t)*R,0])}a.boru(g,t=>{const k=Math.sin(Math.PI*cl(t,.02,.98))**.4;return[r+.0032*k,(r+.0032*k)*1.12]},{...deri,m:7,g:.12},10,{yuk:[0,0,1]})}
  const ic=jt.map(p=>{const l=Math.hypot(p[0],p[1]);return[p[0]*(1-(r+.0005)/l),p[1]*(1-(r+.0005)/l),-.004]});a.boru(ic,.0013,{c:B.dik,m:0,g:.2,p:.6},4,{kap:yr?0:1,yuk:[0,0,1]});
  if(tur==='spor'){const ub=[];for(let i=-2;i<=2;i++){const t=Math.PI/2+i*.035;ub.push([Math.cos(t)*R,Math.min(Math.sin(t)*R,yr?f*R+.012:9),0])}a.boru(ub,[r+.0012,r*1.12+.0012],{c:B.vurgu,m:0,g:.4,p:.6},10,{yuk:[0,0,1]})}}
 const z0=sv?.045:.022;// göbek jantın gerisinde durur
 const kol=(t,w0,w1,m,ince=.009)=>{const c=Math.cos(t),s=Math.sin(t),P=[];let Rk=R-r*.4;if(s<-.5&&f<1)Rk=f*R+.004;if(yr)Rk=Math.min(Rk,Math.abs(s)>.5?f*R:R*1.03);for(let j=0;j<=5;j++){const k=j/5,q=lp(.045,Rk,k),w=lp(w0,w1,k*k*(3-2*k)),z=lp(z0,0,k*k);const e=[-s*w,c*w],K=[];for(let i=0;i<8;i++){const b=i/8*6.2832,u=Math.sign(Math.cos(b))*Math.abs(Math.cos(b))**.5,v=Math.sign(Math.sin(b))*Math.abs(Math.sin(b))**.5;K.push([c*q+e[0]*u,s*q+e[1]*u,z+v*ince])}P.push(K)}a.yuzey(P,m,{kap:1,yon:p=>{const q=p[0]*c+p[1]*s;return[p[0]-c*q,p[1]-s*q,(p[2]-lp(z0,0,((q-.045)/(Rk-.045))**2))*2]}})};
 if(tur==='sovyet'){for(const t of[.12,Math.PI-.12])kol(t,.022,.013,{c:[.055,.053,.05],m:0,g:.55,p:.5},.008);kol(-Math.PI/2,.018,.012,{c:[.055,.053,.05],m:0,g:.55,p:.5},.008);
  a.kure([0,0,z0-.004],[.062,.050,.022],{c:[.06,.058,.055],m:0,g:.5,p:.5},18,8);const h=[];for(let i=0;i<=16;i++){const t=Math.PI*(1.12+.76*i/16);h.push([Math.cos(t)*.118,Math.sin(t)*.118,z0-.012])}a.boru(h,.0035,{c:KR,m:2,g:.95,p:.6},6,{yuk:[0,0,1]});a.disk([0,0,z0-.022],.018,.005,{c:KR,m:2,g:.9,p:.6},18,[-1,0,0])}
 else if(tur==='ince'){for(const t of[-Math.PI/2,Math.PI*.17,Math.PI*.83])kol(t,.011,.008,{c:[.30,.31,.32],m:2,g:.7,p:.5},.005);a.kure([0,0,z0-.002],[.044,.044,.020],{c:[.06,.06,.06],m:0,g:.5,p:.5},16,8);a.disk([0,0,z0-.021],.014,.004,{c:KR,m:2,g:.9,p:.6},14,[-1,0,0])}
 else{const met={c:[.33,.34,.36],m:2,g:.72,p:.5},kr={c:[.10,.10,.108],m:B.serM===3?3:0,g:.5,p:.5};
  for(const t of tur==='ev'?[.0,Math.PI]:[.10,Math.PI-.10])kol(t,.036,.020,tur==='genis'?{c:[.09,.092,.098],m:0,g:.4,p:.5}:kr,.010);if(tur==='ev')kol(-Math.PI/2,.022,.030,{...met,c:[.5,.51,.53]},.008);else for(const t of[-Math.PI/2-.26,-Math.PI/2+.26])kol(t,.015,.011,met,.007);
  // göbek: köşesi yumuşak yastık, ortasında şimşek
  const e=(q,k)=>Math.sign(q)*Math.abs(q)**k;a.kure([0,-.004,z0],[tur==='genis'?.074:.064,tur==='genis'?.060:.056,.030],{c:[.08,.082,.088],m:1,g:.3,p:.5},24,10,q=>{const l=Math.hypot(q[0],q[1])||1,cx=q[0]/l,cy=q[1]/l;return[e(cx,.62)*l,e(cy,.62)*l,q[2]*(1-.25*l)]});
  a.disk([0,-.002,z0-.0265],.0175,.0035,{c:[.05,.05,.055],m:0,g:.7,p:.6},22,[-1,0,0]);{const h=[];for(let i=0;i<=24;i++)h.push([Math.cos(i/24*6.2832)*.0175,-.002+Math.sin(i/24*6.2832)*.0175,z0-.030]);a.boru(h,.0014,{c:KR,m:2,g:.95,p:.7},5,{yuk:[0,0,1]})}
  {const z=z0-.0312,Y=[[.004,.012],[-.0055,-.001],[-.0005,-.001],[-.004,-.0125],[.0062,.0018],[.0008,.0018]].map(q=>[-q[0],q[1]-.002,z]),m={c:B.vurgu,m:0,g:.6,p:.9},n_=[0,0,-1],k=Y.map(p=>a.k(p,n_,m));a.I.push(k[0],k[1],k[5],k[1],k[2],k[5],k[2],k[3],k[4],k[2],k[4],k[5])}
  // kollardaki düğmeler
  for(const q of[-1,1]){a.kutu([q*.083,-.004,z0-.026],[q*.118,.018,z0-.010],{c:[.055,.056,.06],m:0,g:.6,p:.5},.005);for(let i=0;i<3;i++)a.kutu([q*(.0865+i*.0103),.002,z0-.0285],[q*(.0945+i*.0103),.012,z0-.024],{c:i===1?[.62,.63,.65]:[.30,.31,.33],m:0,g:.4,p:.6},.0015);if(yr){a.disk([q*.092,.034,z0-.014],.0085,.007,{c:q>0?[.15,.6,.2]:[.85,.12,.08],m:0,g:.5,p:.7},12,[-1,0,0]);a.disk([q*.110,-.026,z0-.014],.010,.008,{c:[.9,.65,.08],m:0,g:.5,p:.7},12,[-1,0,0])}
   // vites kulakçıkları
   if(tur!=='genis')a.kutu([q*.085,.018,z0+.030],[q*.135,.066,z0+.036],{c:tur==='spor'||yr?[.12,.12,.13]:[.4,.41,.43],m:B.serM===3?3:2,g:.75,p:.4},.003)}}
 return R}
// ——— el: jantın (R uzaklıkta, tutma yönü t) çevresine kapanmış. q: 1 sol, -1 sağ
function el(a,R,r,q,B,yr){const m=B.eld?{c:B.eld,m:1,g:.28,p:.6}:{c:TEN,m:6,g:.22,p:.6},Rx=R*(yr?1.05:1),r1=r+.0085;
 // yerel: u jant boyunca (yukarı), d dışarı, z ileri
 const P=(u,d,z)=>{const t=(q>0?0:Math.PI)+q*u/R+.06*q;return[Math.cos(t)*(Rx+d),Math.sin(t)*(Rx+d),z]};
 const f=[[.034,.0080,.88],[.0125,.0092,1.0],[-.0095,.0090,.98],[-.030,.0078,.85]];
 for(const[u,w,k]of f){const Y=[];for(let i=0;i<=9;i++){const s=lp(-.35,3.75*k,i/9),l=r1+.0025*(i<2?1:0)+(i>7?-.001:0);Y.push(P(u-.002*i*(u>0?.4:-.2),Math.cos(s)*l+(s<0?.004:0),Math.sin(s)*l))}a.boru(Y,t=>[w*(1-.22*t),w*(1-.22*t)],m,7,{yuk:[0,1,0]});a.kure(Y[0],[w*1.12,w*1.12,w*1.12],m,7,5);if(B.eld)a.kure(P(u,r1+.010,.008),[w*.8,w*.95,w*.55],{c:B.vurgu,m:0,g:.35,p:.6},6,4)}
 // avuç ve elin sırtı
 a.kure(P(.000,r1+.012,-.010),[.019,.044,.024],m,12,8);a.kure(P(-.016,r1+.017,-.026),[.018,.033,.021],m,12,8);
 // başparmak: jantın önünden kolun üstüne
 a.boru([P(-.010,r1+.010,-.026),P(.008,r1-.002,-r1-.004),P(.026,-.008,-r1-.004),P(.043,-.016,-r1+.000)],t=>[lp(.0125,.0082,t),lp(.0125,.0085,t)],m,8);a.kure(P(.043,-.016,-r1),[.0084,.0095,.0084],m,8,5);
 // bilek
 const b=P(-.034,r1+.026,-.052);a.boru([P(-.014,r1+.016,-.024),P(-.026,r1+.022,-.040),b],t=>[lp(.024,.0235,t),lp(.021,.021,t)],m,10,{uc:0});if(B.eld)a.boru([P(-.027,r1+.0225,-.041),P(-.032,r1+.025,-.048)],.0243,{c:B.vurgu,m:0,g:.3,p:.6},12);return b}
// ön kol: bilekten (0) dirseğe (y=-1 yönünde .27 m) uzanır
function kol(a,B){const m={c:B.kol,m:6,g:.16,p:.5},Y=[];for(let i=0;i<=8;i++)Y.push([0,-.27*i/8,0]);a.boru(Y,t=>{const k=.0285+.020*Math.sin(Math.min(1,t*1.15)*1.5)+.0016*Math.sin(t*34)*(1-t*.6);return[k,k*.93]},m,14,{yuk:[0,0,1]});a.boru([[0,.004,0],[0,-.016,0]],.0312,{c:B.kol.map(x=>x*.62),m:6,g:.16,p:.5},14,{yuk:[0,0,1]});if(B.eld){const S=[];for(let i=1;i<=8;i++){const t=i/8,k=.0285+.020*Math.sin(Math.min(1,t*1.15)*1.5)+.0016*Math.sin(t*34)*(1-t*.6)+.0008;S.push([-.30,-.1,.1,.30].map(e=>[Math.sin(e)*k,-.27*t,-Math.cos(e)*k*.93]))}a.yuzey(S,{c:B.vurgu,m:6,g:.16,p:.6},{yon:[0,0,-1]})}return a}
// takımlar: 0 araç, 1 direksiyon ve eller, 2 sol ön kol, 3 sağ ön kol
export const GRUP=4;
const YER=[];
export function kokpitAl(i,sw){const c=YER[i];if(c)return c;const id=CARS[i].id,B=BICIM[id],a=new Ag(),[sx,sy,sz]=sw.t,O=OLCU[i],gz=B.gos;
 const gun=p=>O?cl(.10+.95*(p[2]-(sz+.18))/Math.max(.15,O[2]-sz-.18),.06,1)*(p[1]>O[1]-.10?1:.35):.6;
 // gösterge yüzeyi: göze doğru yatık
 const kd=(cx,cy,cz,w,h,yat,m)=>{const e=[1,0,0],f=[0,Math.cos(yat),Math.sin(yat)],q=(x,y)=>top(top([cx,cy,cz],e,x),f,y);a.dort(q(w/2,h/2),q(-w/2,h/2),q(-w/2,-h/2),q(w/2,-h/2),{c:[1,1,1],m,g:.2,p:.4},[0,0,-1],[0,1,1,1,1,0,0,0])};
 if(O){const[W,y0,z0,kz]=O,zl=Math.min(sz+.30,z0-.09),zw=x=>z0+.012-kz*x*x,n=30,ust={...boya(B.ust,B.ustM||1),g:.22,p:gun},alt={...boya(B.alt,B.altM||1),g:.24,p:p=>.22*gun(p)+.05},ser={...boya(B.ser,B.serM),g:B.serM===2?.72:.6,p:.28};
  const X=[...Array(n+1)].map((_,k)=>lp(-W,W,k/n)),gr=x=>.05*(Math.abs(x)/W)**2.5,dl=.012*0;
  const pr=T=>T.map(([dz,dy,u])=>X.map(x=>{const zL=zl-gr(x);return u===undefined?[x,y0+dy,zL+dz]:[x,y0+dy,lp(zL,zw(x),u)]}));
  a.yuzey(pr([[0,-.012,1],[0,-.002,.82],[0,.003,.55],[0,-.001,.28],[.016,-.009],[.004,-.020],[.000,-.034],[.006,-.047],[.022,-.056]]),ust,{yon:p=>[0,1,-.9+(p[2]-zl)*3]});
  // dikiş, şerit, alt gövde
  a.boru(X.map(x=>[x,y0-.0065,zl-gr(x)+.0135]),.0011,{c:B.dik,m:0,g:.2,p:.6},4);
  a.yuzey(pr([[.022,-.056],[.020,-.060],[.021,-.092],[.024,-.096]]),ser,{yon:[0,0,-1]});if(B.serM!==2)for(const y of[-.0575,-.0955])a.boru(X.map(x=>[x,y0+y,zl-gr(x)+.0205]),.0016,{c:KR,m:2,g:.9,p:.4},5);
  a.yuzey(pr([[.024,-.096],[.030,-.102],[.012,-.115],[.004,-.150],[.012,-.200],[.050,-.260],[.12,-.36],[.16,-.52]]),alt,{yon:[0,0,-1]});
  // kapı içinin ön ucu: panel ile kapı arasında boşluk kalmaz
  for(const q of[-1,1]){const X_=q*(W-.006),zb=sz-.17,U=[zw(W)+.01,lp(zw(W),zb,.4),zb].map((z,j)=>[[X_,y0-.03-j*.004,z],[X_-q*.012,y0-.045-j*.004,z],[X_-q*.012,y0-.15,z],[X_-q*.004,y0-.17,z],[X_-q*.004,sy-.62,z]]);a.yuzey(U,{...alt,p:.2},{yon:[-q,.05,0],kes:1})}
  // hava ızgaraları
  const iz=(x,y,w,h)=>{const z=zl-gr(x)+.0;a.kutu([x-w/2,y-h/2,z-.004],[x+w/2,y+h/2,z+.03],{c:SY,m:0,g:.5,p:.2},.006);for(let k=0;k<3;k++){const yy=y+(k-1)*h*.27;a.kutu([x-w/2+.006,yy-.0022,z-.0075],[x+w/2-.006,yy+.0022,z+.002],{c:[.13,.133,.14],m:0,g:.55,p:.4},.001)}for(const s of[-1,1])a.kutu([x-w/2,y+s*h/2-.0016,z-.0066],[x+w/2,y+s*h/2+.0016,z-.002],{c:KR,m:2,g:.9,p:.4},.001);a.kutu([x-.004,y-.006,z-.012],[x+.004,y+.006,z-.004],{c:KR,m:2,g:.8,p:.4},.001)};
  const yu=(x,y,r)=>{const z=zl-gr(x)+.012;const h=[];for(let i=0;i<20;i++)h.push([x+Math.cos(i/20*6.2832)*r,y+Math.sin(i/20*6.2832)*r,z-.012]);a.boru(h,.0045,{c:KR,m:2,g:.92,p:.4},7,{kap:1,yuk:[0,0,1]});a.disk([x,y,z],r,.008,{c:[.02,.02,.022],m:0,g:.3,p:.1},20,[-1,0,0]);for(let i=0;i<3;i++){const t=i*Math.PI/3;a.kutu([x-r*.9*Math.abs(Math.cos(t))-.001,y-.0016+(i-1)*r*.5,z-.0125],[x+r*.9*Math.abs(Math.cos(t))+.001,y+.0016+(i-1)*r*.5,z-.0085],{c:[.12,.122,.128],m:0,g:.5,p:.4},.001)}a.disk([x,y,z-.010],r*.22,.006,{c:KR,m:2,g:.9,p:.4},12,[-1,0,0])};
  const mx=sx-.40>0?0:Math.max(-W+.3,sx-.41),yv=y0-.146,sv=B.ek===3;const yuv=/ikili/.test(gz)&&!sv;
  if(!sv&&id!=='koz')for(const x of[sx+.255<W-.05?sx+.255:W-.09,-W+.13])yuv?yu(x,yv+.01,.034):iz(x,yv+.012,.12,.05);
  // orta ekran: harita
  if(B.ek===1||B.ek===2){const w=B.ek===2?.36:.235,h=B.ek===2?.205:.135,cy=y0+(B.ek===2?-.055:-.035),cz=zl-.030,y1=.20;a.kutu([mx-w/2-.007,cy-h/2-.007,cz+.002],[mx+w/2+.007,cy+h/2+.007,cz+.016],{c:[.02,.021,.024],m:0,g:.8,p:.3},.006);kd(mx,cy,cz-.0002,w,h,0,5);if(B.ek===1){if(yuv){yu(mx-.05,yv-.055,.030);yu(mx+.05,yv-.055,.030)}else{iz(mx-.062,yv-.036,.105,.042);iz(mx+.062,yv-.036,.105,.042)}
    for(let k=0;k<6;k++)a.kutu([mx-.1+k*.034,yv-.102,zl+.028],[mx-.074+k*.034,yv-.088,zl+.05],{c:k===3?[.7,.08,.06]:[.12,.122,.13],m:0,g:.5,p:.3},.002);for(const q of[-1,1])a.disk([mx+q*.075,yv-.130,zl+.055],.018,.024,{c:[.36,.37,.39],m:2,g:.8,p:.35},18,[-1,0,0])}}
  else if(sv){// radyo, ızgara, sürgülü kalorifer
   const z=zl+.012;a.kutu([mx-.095,yv-.030,z-.020],[mx+.095,yv+.022,z+.02],{c:[.05,.05,.052],m:0,g:.5,p:.3},.004);kd(mx,yv+.004,z-.0206,.115,.026,0,5);for(const q of[-1,1])a.disk([mx+q*.075,yv-.004,z-.020],.0115,.012,{c:KR,m:2,g:.85,p:.4},14,[-1,0,0]);for(let k=0;k<5;k++)a.kutu([mx-.046+k*.019,yv-.022,z-.026],[mx-.031+k*.019,yv-.014,z-.018],{c:[.75,.74,.70],m:0,g:.5,p:.4},.0015);
   for(let k=0;k<7;k++)a.kutu([mx-.09,yv-.050-k*.0075,z-.006],[mx+.09,yv-.047-k*.0075,z+.01],{c:[.13,.13,.135],m:0,g:.4,p:.25},.001);
   // torpido gözü
   a.kutu([-W+.10,yv-.075,zl-.006],[-W+.44,yv+.022,zl+.02],{...boya(B.alt,B.altM||1),g:.26,p:.16},.008);a.kutu([-W+.255,yv-.002,zl-.012],[-W+.285,yv+.010,zl],{c:KR,m:2,g:.9,p:.3},.002);if(id==='mar'||id==='alt')a.kure([mx-.16,y0+.012,zl+.05],[.020,.014,.020],{c:[.72,.55,.2],m:2,g:.7,p:.8},10,6)}
  else{for(let k=0;k<5;k++){const x=mx-.09+k*.045;a.disk([x,yv,zl+.006],.007,.010,{c:KR,m:2,g:.85,p:.35},10,[-1,0,0]);a.boru([[x,yv,zl-.004],[x,yv+(k%2?.012:-.012),zl-.022]],t=>[.0028+.0012*t,.0028+.0012*t],{c:k===2?[.8,.1,.07]:KR,m:k===2?0:2,g:.85,p:.4},6)}iz(mx-.05,yv-.05,.09,.036);iz(mx+.05,yv-.05,.09,.036)}
  if(!sv&&!/koz|cek/.test(id)){const x=sx-.222;a.disk([x,yv+.03-.02,zl+.004],.0165,.012,{c:KR,m:2,g:.85,p:.35},20,[-1,0,0]);a.disk([x,yv+.03-.02,zl-.006],.013,.005,{c:[.72,.06,.05],m:0,g:.6,p:.5},18,[-1,0,0])}
  // yolcu önündeki tutamak
  if(B.dir==='genis'&&id!=='sal')a.boru([[-W+.20,yv+.005,zl+.01],[-W+.215,yv+.005,zl-.032],[-W+.44,yv+.005,zl-.036],[-W+.455,yv+.005,zl+.01]],.010,{c:[.12,.12,.125],m:1,g:.35,p:.3},8);
  // orta konsol
  {const w=.105,P=[[zl+.05,y0-.25],[zl-.06,y0-.33],[zl-.22,sy-.27],[zl-.60,sy-.30]].map(([z,y])=>[[mx+w,y-.35,z],[mx+w,y-.012,z],[mx+w-.012,y,z],[mx-w+.012,y,z],[mx-w,y-.012,z],[mx-w,y-.35,z]]);a.yuzey(P,{...alt,p:.12},{yon:p=>[(p[0]-mx)*2,.4,-.1],kes:1});a.boru([[mx,sy-.29,zl-.33],[mx-.004,sy-.20,zl-.335]],.007,{c:KR,m:2,g:.9,p:.3},8);a.kure([mx-.004,sy-.185,zl-.336],[.021,.024,.021],{c:sv?[.05,.05,.05]:[.10,.10,.11],m:sv?0:1,g:.5,p:.4},12,8)}
 }
 // gösterge yuvası
 const gy=sy+.034,gz0=sz+(O?Math.min(.245,O[2]-.10-sz):.24),tr=gz==='traktor',genis=gz==='ev'?.27:.30,yuk=.138;
 {const h=tr?.085:genis/2+.022,yb=gy-yuk/2-.012,yt=(O?Math.max(.158,Math.min(.170,O[1]+.02-sy)):.16)+sy-yb,K=(s,z)=>[...Array(17)].map((_,k)=>{const t=k/16*Math.PI,c=Math.cos(t),q=Math.sin(t);return[sx+Math.sign(c)*Math.abs(c)**.45*h*s,yb+q**.45*yt*(s>1?1:.97),z]}),ust=O?{...boya(id==='koz'?[.07,.07,.07]:B.ust,1),g:.2,p:p=>.55*gun(p)+.05}:{c:[.09,.09,.09],m:0,g:.3,p:.5};
  if(gz==='ev')a.kutu([sx-genis/2-.006,gy-yuk/2-.006,gz0+.003],[sx+genis/2+.006,gy+yuk/2+.006,gz0+.018],{c:[.02,.021,.024],m:0,g:.8,p:.3},.006);
  else{const zb=O?Math.max(gz0+.05,Math.min(gz0+.17,O[2]-.03)):gz0+.12;a.yuzey([K(1.02,zb),K(1.045,lp(gz0-.07,zb,.5)),K(1.04,gz0-.066),K(1.02,gz0-.075),K(.985,gz0-.074)],ust,{yon:p=>[(p[0]-sx),p[1]-yb-.02,-.02]});a.yuzey([K(.985,gz0-.074),K(.97,gz0+.012)],{c:[.035,.035,.038],m:0,g:.1,p:.05},{yon:p=>[sx-p[0],yb+.05-p[1],-.02]});
   a.dort([sx+h,yb,gz0-.07],[sx-h,yb,gz0-.07],[sx-h,yb,gz0+.02],[sx+h,yb,gz0+.02],{c:[.05,.05,.053],m:0,g:.2,p:.1},[0,1,0]);a.dort([sx+h,yb,gz0-.07],[sx-h,yb,gz0-.07],[sx-h*.8,yb-.10,gz0+.02],[sx+h*.8,yb-.10,gz0+.02],{c:[.06,.06,.064],m:0,g:.2,p:.1},[0,0,-1]);
   a.dort([sx+h*1.02,yb-.01,gz0+.013],[sx-h*1.02,yb-.01,gz0+.013],[sx-h*1.02,yb+yt,gz0+.013],[sx+h*1.02,yb+yt,gz0+.013],{c:[.012,.012,.014],m:0,g:.1,p:.05},[0,0,-1])}
  if(tr)kd(sx,gy,gz0,.15,.138,.1,4);else kd(sx,gy,gz0,genis,yuk,gz==='ev'?0:.10,4)}
 // direksiyon mili ve kolları
 const q=sw.r,tl=2*Math.atan2(q[0],q[3]),ek=[0,-Math.sin(tl),Math.cos(tl)],yk=[0,Math.cos(tl),Math.sin(tl)],D=(x,y,z)=>[sx+x,sy+yk[1]*y+ek[1]*z,sz+yk[2]*y+ek[2]*z];
 const kr=B.dir==='ince'?.018:.036;a.boru([D(0,-.006,.034),D(0,-.012,.10),D(0,-.02,.30)],t=>[kr*(1+.15*t),kr*(1+.35*t)],{c:[.055,.056,.06],m:0,g:.35,p:.2},12);
 if(B.dir!=='ince')for(const s of[-1,1])a.boru([D(s*.035,0,.075),D(s*.11,.012,.072),D(s*.165,.03,.062)],t=>[lp(.0065,.0085,t),lp(.0050,.0065,t)],{c:[.07,.071,.075],m:0,g:.5,p:.3},8);
 a.t=1;const R=direksiyon(a,B,B.dir),rr=/sovyet|ince/.test(B.dir)?.0112:.0168;const bl=el(a,R,rr,1,B,B.dir==='yaris'),br=el(a,R,rr,-1,B,B.dir==='yaris');a.t=2;kol(a,B);a.t=3;kol(a,B);
 return YER[i]={...a.paket(),R,bl,br,tl,sw:sw.t,B,gz,id}}
// direksiyon açısı t iken takım dizeyleri (araç dizeyi A ile çarpılmış, 4×16)
const _d=new Float32Array(16),carp=(o,k,A,b)=>{for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[k+c*4+r]=A[r]*b[c*4]+A[4+r]*b[c*4+1]+A[8+r]*b[c*4+2]+A[12+r]*b[c*4+3]};
export function kokpitDizey(K,A,t,o,sars=0){const c=Math.cos(t),s=Math.sin(t),cy=Math.cos(K.tl),sy=Math.sin(K.tl),[x,y,z]=K.sw;o.set(A,0);const X=[c,s*cy,s*sy],Y=[-s,c*cy,c*sy],Z=[0,-sy,cy];_d.set([...X,0,...Y,0,...Z,0,x,y+sars,z,1]);carp(o,16,A,_d);
 for(let k=0;k<2;k++){const b=k?K.br:K.bl,q=k?-1:1,w=[0,1,2].map(i=>X[i]*b[0]+Y[i]*b[1]+Z[i]*b[2]+K.sw[i]+(i===1?sars:0)),H=[x+q*(.285+.03*Math.abs(s)),y-.225+.10*(w[1]-y),z-.36],u=nrm(eks(w,H)),e=nrm(car(u,[0,0,1])),f=car(e,u);_d.set([...e,0,...u,0,...f,0,...w,1]);carp(o,32+k*16,A,_d)}return o}
// ——— sürücü: dışarıdan camdan görünür. Direksiyon merkezine göre kurulur, bütün araçlarda aynıdır
// takımlar: 0 gövde ve kollar, 1 direksiyon, 2 kasklı baş, 3 kasksız baş (serbest gezinti)
let SUR=null;export function surucuAl(){if(SUR)return SUR;const a=new Ag(),tul={c:[.215,.225,.25],m:6,g:.15,p:.6},ser={c:[1,1,1],m:10,g:.3,p:.7},ey=.33,ez=-.69;
 // gövde: omuzdan bele
 {const H=[[-.24,.150,.115,.05],[-.10,.158,.118,.02],[.02,.178,.120,0],[.10,.190,.112,-.01],[.150,.165,.090,-.015],[.180,.085,.066,-.012],[.215,.056,.058,-.006]];a.yuzey(H.map(([y,w,d,dz])=>[...Array(16)].map((_,i)=>{const t=i/16*6.2832,e=q=>Math.sign(q)*Math.abs(q)**.8;return[e(Math.cos(t))*w,y,ez-.02+dz+e(Math.sin(t))*d]})),tul,{kap:1,yon:p=>[p[0],0,p[2]-ez+.02]});
  for(const q of[-1,1]){a.boru([[q*.09,.165,ez-.02],[q*.082,.13,ez+.095],[q*.07,.0,ez+.118],[q*.05,-.16,ez+.12]],t=>[.020,.004],{c:[.62,.07,.06],m:0,g:.2,p:.6},6,{yuk:[0,0,1]});
   a.boru([[q*.17,.118,ez-.015],[q*.222,.075,ez+.01],[q*.262,-.03,ez+.09],[q*.268,-.135,ez+.20],[q*.245,-.095,ez+.33],[q*.215,-.03,ez+.47],[q*.19,-.005,-.045]],t=>[lp(.058,.030,Math.min(1,t*1.05)),lp(.058,.030,Math.min(1,t*1.05))],tul,10,{yuk:[0,0,1]});a.boru([[q*.250,.02,ez+.045],[q*.254,.005,ez+.055]],.056,ser,10,{yuk:[0,0,1]});a.kure([q*.182,.004,-.018],[.026,.040,.032],{c:[.07,.072,.08],m:1,g:.3,p:.6},10,7)}}
 a.t=1;{const n=28,Y=[...Array(n)].map((_,i)=>[Math.cos(i/n*6.2832)*.178,Math.sin(i/n*6.2832)*.178,0]);a.boru(Y,.0155,{c:[.06,.06,.065],m:1,g:.3,p:.5},7,{kap:1,yuk:[0,0,1]});for(const t of[.08,Math.PI-.08,-Math.PI/2])a.boru([[0,0,.02],[Math.cos(t)*.17,Math.sin(t)*.17,0]],t=>[.020,.008],{c:[.16,.16,.17],m:2,g:.6,p:.5},6,{yuk:[0,0,1]});a.kure([0,0,.018],[.056,.050,.022],{c:[.08,.08,.085],m:1,g:.3,p:.5},12,7)}
 // baş takımları boyundan döner: sıfır noktası boyun
 a.t=2;{const f=q=>{const[x,y,z]=q;return[x*(y<-.2?1-.14*(-.2-y):1),y<-.55?-.55-(-y-.55)*.35:y,z*(1+(y<0&&z>0?.13*-y+.10*z*-y:0))]};a.kure([0,.128,.010],[.126,.140,.148],{c:[.90,.91,.92],m:0,g:.85,p:.8},24,16,f);
  // vizör: önde koyu cam
  const V=[];for(let j=0;j<=5;j++){const b=lp(-.18,.30,j/5);V.push([...Array(17)].map((_,i)=>{const t=lp(-1.28,1.28,i/16),q=f([Math.cos(b)*Math.sin(t),Math.sin(b),Math.cos(b)*Math.cos(t)]);return[q[0]*.1285,.128+q[1]*.1425,.010+q[2]*.1515]}))}a.yuzey(V,{c:[.03,.035,.05],m:9,g:1,p:.8},{yon:p=>eks(p,[0,.128,0])});a.boru([V[0],V[5]].flatMap((r,k)=>k?[...r].reverse():r),.0035,{c:[.05,.05,.055],m:0,g:.4,p:.7},5,{kap:1});
  // tepe çizgisi ve çene
  {const G=[];for(let j=0;j<=14;j++){const b=lp(.45,Math.PI+.25,j/14);G.push([-1,-.33,.33,1].map(k=>{const q=f([k*.24,Math.sin(b)*.985,Math.cos(b)*.985]);return[q[0]*.127,.128+q[1]*.1425,.010+q[2]*.1505]}))}a.yuzey(G,{c:[1,1,1],m:10,g:.7,p:.8},{yon:p=>eks(p,[0,.128,0])})}
  a.boru([[-.052,.052,.140],[0,.050,.152],[.052,.052,.140]],t=>[.010,.006],{c:[.06,.06,.065],m:0,g:.4,p:.6},6);a.boru([[0,.02,0],[0,-.05,-.005]],.058,{c:[.07,.07,.075],m:6,g:.1,p:.4},10)}
 a.t=3;{const t={c:TEN,m:6,g:.2,p:.8},s={c:[.10,.075,.06],m:6,g:.25,p:.8};a.boru([[0,.055,.008],[0,-.06,-.012]],t=>[.050+.010*t,.052+.012*t],t,12);a.kure([0,.135,.018],[.074,.108,.092],t,18,14,([x,y,z])=>[x*(y<0?1+.22*y:1),y,z*(y<0?1+.06*y:1)+(z>.8&&Math.abs(y+.12)<.12?.10*(1-Math.abs(x)*3>0?1-Math.abs(x)*3:0):0)]);
  a.kure([0,.158,.004],[.083,.104,.098],s,18,12,([x,y,z])=>{const on=z>.15&&y<.52;return on?[x*.86,Math.max(y,-.2),Math.min(z,.12)]:[x,Math.max(y,-.62),z]});for(const q of[-1,1]){a.kure([q*.076,.128,.008],[.010,.024,.016],t,8,6);a.kure([q*.029,.143,.103],[.024,.018,.010],{c:[.025,.025,.03],m:9,g:1,p:.9},10,7);a.boru([[q*.05,.148,.098],[q*.080,.146,.010]],.0028,{c:[.05,.05,.05],m:0,g:.5,p:.7},5)}a.boru([[-.010,.147,.110],[.010,.147,.110]],.003,{c:[.05,.05,.05],m:0,g:.5,p:.7},5);a.kure([0,.092,.092],[.020,.0045,.008],{c:[.68,.42,.36],m:6,g:.2,p:.8},8,5)}
 return SUR={...a.paket(),ey,ez}}
// t: baş dönüşü (rad), yat: baş yatması. tavan: başın değmeyeceği yükseklik. kask: 1 yarış, 0 serbest gezinti
export function surucuDizey(sw,A,dir,t,yat,tavan,kask,o){const[x,y,z]=sw.t,tl=2*Math.atan2(sw.r[0],sw.r[3]);const in_=Math.min(0,tavan-.02-(y+.215+.268)),yk=Math.max(.80,1+in_*1.2),k=yk;_d.set([k,0,0,0,0,k,0,0,0,0,1,0,x,y+(in_<0?in_*.45:0),z,1]);carp(o,0,A,_d);
 const c=Math.cos(dir),s=Math.sin(dir),cy=Math.cos(tl),sy=Math.sin(tl);_d.set([c,s*cy,s*sy,0,-s,c*cy,c*sy,0,0,-sy,cy,0,x,y,z,1]);carp(o,16,A,_d);
 const a=Math.cos(t),b=Math.sin(t),e=Math.cos(yat),f=Math.sin(yat),h=[x,Math.min(y+.215*k,tavan-.262*k),z-.696];for(let q=0;q<2;q++){const v=(q?!kask:kask)?k*.95:0;_d.set([a*e*v,f*v,-b*e*v,0,-a*f*v,e*v,b*f*v,0,b*v,0,a*v,0,...h,1]);carp(o,32+q*16,A,_d)}return o}
// ——— gösterge ve ekran resimleri
const TAU=Math.PI*2,yazi=(g,t,x,y,b,r='#e9edf2',h='center',f='"Barlow Condensed",sans-serif',k=600)=>{g.font=k+' '+b+'px '+f;g.textAlign=h;g.textBaseline='middle';g.fillStyle=r;g.fillText(t,x,y)};
const rgb=(c,k=1)=>'rgb('+c.map(x=>Math.round(cl(x*k,0,1)*255)).join()+')';
// yuvarlak kadran. o: {x,y,r,a0,a1,mx,ad,ara,kir,yz,ig}
function kadran(g,o){const{x,y,r,a0=2.36,a1=7.07,mx,ad,kir,bol=1,v,ig='#ff4a2a',zem='#0b0d10',ci='#e9edf2',yk=.15}=o;g.fillStyle=zem;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.lineWidth=r*.035;g.strokeStyle=o.cer||'#59606a';g.stroke();const n=ad.length-1;if(kir!==undefined){g.strokeStyle='#e0301e';g.lineWidth=r*.09;g.beginPath();g.arc(x,y,r*.88,lp(a0,a1,kir),a1);g.stroke()}
 for(let i=0;i<=n*4;i++){const t=lp(a0,a1,i/(n*4)),b=i%4===0,q=r*(b?.76:.85);g.strokeStyle=ci;g.globalAlpha=b?1:.6;g.lineWidth=r*(b?.032:.014);g.beginPath();g.moveTo(x+Math.cos(t)*q,y+Math.sin(t)*q);g.lineTo(x+Math.cos(t)*r*.93,y+Math.sin(t)*r*.93);g.stroke()}g.globalAlpha=1;ad.forEach((s,i)=>{const t=lp(a0,a1,i/n);if(s!=='')yazi(g,s,x+Math.cos(t)*r*.59,y+Math.sin(t)*r*.59,r*(o.yb||.21),ci)});if(o.yz)yazi(g,o.yz,x,y+r*(o.yy||.36),r*.13,'#9aa3ad');
 if(v!==undefined){const t=lp(a0,a1,cl(v,-.01,1.02)),c=Math.cos(t),s=Math.sin(t);g.strokeStyle=ig;g.lineWidth=r*.045;g.lineCap='round';g.beginPath();g.moveTo(x-c*r*yk,y-s*r*yk);g.lineTo(x+c*r*.82,y+s*r*.82);g.stroke();g.lineCap='butt';g.fillStyle='#1c2026';g.beginPath();g.arc(x,y,r*.12,0,TAU);g.fill();g.lineWidth=r*.02;g.strokeStyle='#4a515a';g.stroke()}}
// d: {hiz km/sa, dev 0..1, vit, nit 0..1, can 0..1, sinir (kadranın sonu km/sa), saat, gece}
export function gosterge(g,K,d){const B=K.B,v=rgb(B.vurgu,1.1),m=MOTOR[K.id]||{red:7000},W=640,H=300,vs=d.hiz<1&&d.gaz<.05?'N':d.hiz<-1?'R':String(d.vit);g.fillStyle='#07080a';g.fillRect(0,0,W,H);const kr=Math.ceil(m.red/1000)+(m.red%1000>600?1:0),dv=d.dev*m.red/(kr*1000),as=n=>[...Array(n+1)].map((_,i)=>String(i)),hz=Math.round(Math.abs(d.hiz)),sn=Math.max(160,Math.ceil(d.sinir/40)*40),ha=[...Array(9)].map((_,i)=>String(Math.round(sn/8*i)));
 const cub=(x,y,w,h,k,r,ad)=>{g.fillStyle='#1b1f25';g.fillRect(x,y,w,h);g.fillStyle=r;g.fillRect(x,y,w*cl(k,0,1),h);if(ad)yazi(g,ad,x,y-13,17,'#8d96a1','left')};
 if(K.gz==='spor'){const l=g.createRadialGradient(320,150,40,320,150,330);l.addColorStop(0,'#171b21');l.addColorStop(1,'#050608');g.fillStyle=l;g.fillRect(0,0,W,H);kadran(g,{x:320,y:156,r:140,mx:kr,ad:as(kr),kir:m.red/(kr*1000)-.01,v:dv,ig:v,cer:v,yb:.17,yk:-.52});g.fillStyle='#0b0d10';g.beginPath();g.arc(320,156,74,0,TAU);g.fill();yazi(g,hz,320,146,78,'#fff');yazi(g,'km/sa',320,192,18,'#8d96a1');
  yazi(g,'VİTES',92,84,20,'#8d96a1');yazi(g,vs,92,138,88,d.dev>.95?'#ff3a24':'#fff');cub(24,218,136,13,d.can,d.can<.35?'#e0301e':'#79c98a','MOTOR');yazi(g,'NİTRO',548,100,22,'#8d96a1');for(let i=0;i<8;i++){g.fillStyle=i/8<d.nit-.01?'#4db4ee':'#1b1f25';g.fillRect(490+i*15,118,11,34)}yazi(g,d.saat,600,206,20,'#cfd6de');cub(480,218,136,13,.72,'#cfd6de','YAKIT')}
 else if(K.gz==='yaris'){const n=16,k=cl((d.dev-.35)/.6,0,1)*n;for(let i=0;i<n;i++){g.fillStyle=i<k?(d.dev>.96?'#3a7bff':i<7?'#2fd35a':i<12?'#f2c21a':'#f0321e'):'#191c21';g.beginPath();g.arc(40+i*37.3,30,14,0,TAU);g.fill()}yazi(g,vs,320,170,200,d.dev>.95?'#ff3a24':'#fff');yazi(g,hz,120,128,92,'#fff');yazi(g,'km/sa',120,180,24,'#8d96a1');yazi(g,Math.round(d.dev*m.red/50)*50,520,128,64,'#f2c21a');yazi(g,'dev/dk',520,172,24,'#8d96a1');cub(40,240,160,18,d.can,d.can<.35?'#e0301e':'#79c98a','GÖVDE');cub(440,240,160,18,d.nit,'#4db4ee','NİTRO')}
 else if(K.gz==='ev'){g.fillStyle='#0a0e13';g.fillRect(0,0,W,H);yazi(g,hz,320,128,140,'#fff');yazi(g,'km/sa',320,206,26,'#8d96a1');g.lineWidth=14;g.strokeStyle='#1a222b';g.beginPath();g.arc(320,150,232,-.52,.52);g.stroke();g.beginPath();g.arc(320,150,232,Math.PI-.52,Math.PI+.52);g.stroke();g.strokeStyle=v;g.beginPath();g.arc(320,150,232,.52-1.04*cl(d.gaz||0,0,1),.52);g.stroke();g.strokeStyle='#4fd08a';g.beginPath();g.arc(320,150,232,Math.PI-.52,Math.PI-.52+1.04*d.can);g.stroke();yazi(g,'P  R  N',290,268,24,'#5b6672','right');yazi(g,'D',320,268,30,'#fff');yazi(g,'GÜÇ',590,52,20,'#8d96a1');yazi(g,'PİL',50,52,20,'#8d96a1');yazi(g,d.saat,350,268,24,'#cfd6de','left')}
 else if(K.gz==='traktor'){g.fillStyle='#101214';g.fillRect(0,0,W,H);g.save();g.scale(2.13,1);g.scale(1/1,1);kadran(g,{x:150,y:150,r:128,mx:30,ad:['0','5','10','15','20','25','30'],kir:.83,v:d.dev*m.red/3000,ig:'#ff6a2a',cer:'#b9bec4',yz:'x100',yy:-.34});g.fillStyle='#0b0d10';g.fillRect(118,208,64,30);yazi(g,hz,150,224,28,'#f0e6c8');g.restore()}
 else if(K.gz==='klasik'){const l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,'#15140f');l.addColorStop(1,'#0a0a09');g.fillStyle=l;g.fillRect(0,0,W,H);const ci='#efe9d6',ig='#ff5a24',c='#b9bcbf';kadran(g,{x:186,y:154,r:128,ad:ha,v:hz/sn,yb:.18,ig,ci,cer:c,yz:'km/sa',zem:'#0d0d0c'});kadran(g,{x:466,y:154,r:128,ad:as(kr),kir:m.red/(kr*1000),v:dv,ig,ci,cer:c,yz:'x1000',zem:'#0d0d0c'});kadran(g,{x:326,y:72,r:44,a0:3.6,a1:5.8,ad:['0','½','1'],v:.66,ig,ci,cer:c,zem:'#0d0d0c',yb:.3});kadran(g,{x:326,y:238,r:44,a0:3.6,a1:5.8,ad:['50','','120'],kir:.85,v:.35+.55*(1-d.can),ig,ci,cer:c,zem:'#0d0d0c',yb:.3});g.fillStyle=d.can<.35?'#ff2a18':'#3a100c';g.beginPath();g.arc(300,155,9,0,TAU);g.fill();g.fillStyle=d.nit>.98?'#4db4ee':'#10242f';g.beginPath();g.arc(326,155,9,0,TAU);g.fill();g.fillStyle='#163a1c';g.beginPath();g.arc(352,155,9,0,TAU);g.fill()}
 else{const c='#c8ccd1';kadran(g,{x:148,y:156,r:134,ad:as(kr),kir:m.red/(kr*1000),v:dv,ig:v,cer:c,yz:'x1000'});kadran(g,{x:492,y:156,r:134,ad:ha,v:hz/sn,ig:v,cer:c,yz:'km/sa',yb:.17});yazi(g,vs,320,84,72,d.dev>.95?'#ff3a24':'#fff');yazi(g,hz,320,152,46,'#e9edf2');cub(280,206,80,10,d.nit,'#4db4ee');yazi(g,'NİTRO',320,190,15,'#8d96a1');cub(280,250,80,10,d.can,d.can<.35?'#e0301e':'#79c98a');yazi(g,'MOTOR',320,234,15,'#8d96a1');yazi(g,d.saat,320,282,19,'#aab2bc')}}
// orta ekran: aracın yönüne dönen yol haritası (yol: [x,z,x,z…] yakındaki pist, yan: yan sokaklar). Eski araçlarda radyo
export function ekran(g,K,d){const W=384,H=224;if(K.B.ek===3){g.fillStyle='#d8b45a';g.fillRect(0,0,W,H);g.fillStyle='#2a1c08';for(let i=0;i<=20;i++)g.fillRect(16+i*17.6,i%5?92:70,4,i%5?40:62);yazi(g,'88     92     96     100    104    108',192,40,44,'#2a1c08');yazi(g,'VOLTAJ FM',192,186,50,'#5a2a08');g.fillStyle='#c8200e';g.fillRect(238,56,8,96);return}
 const ev=K.B.ek===2;g.fillStyle=ev?'#bfc6cd':'#12161b';g.fillRect(0,0,W,H);const k=.55,cx=ev?250:192,cy=150,c=Math.cos(d.h),s=Math.sin(d.h),p=(x,z)=>{const X=x-d.x,Z=z-d.z;return[cx-(X*c-Z*s)*k,cy-(X*s+Z*c)*k]};const ciz=(Y,r,w)=>{g.strokeStyle=r;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.beginPath();for(let i=0;i<Y.length;i+=2){const q=p(Y[i],Y[i+1]);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke()};for(const y of d.yan||[])ciz(y,ev?'#a4acb5':'#2b333c',6);ciz(d.yol,ev?'#8c96a1':'#3a444f',22);ciz(d.yol,ev?'#eef1f4':'#8a97a5',15);ciz(d.ilk,rgb(K.B.vurgu,1.1),8);
 g.fillStyle=ev?'#1668c9':'#ffffff';g.beginPath();g.moveTo(cx,cy-15);g.lineTo(cx+11,cy+11);g.lineTo(cx,cy+5);g.lineTo(cx-11,cy+11);g.fill();for(const q of d.rak||[]){const a=p(q[0],q[1]);g.fillStyle='#ff5a3a';g.beginPath();g.arc(a[0],a[1],6,0,TAU);g.fill()}
 if(ev){g.fillStyle='#d3d8dd';g.fillRect(0,0,118,H);yazi(g,d.saat,59,34,34,'#20262d');yazi(g,'21°',59,84,40,'#20262d');yazi(g,'Menzil',59,140,20,'#6d7680');yazi(g,Math.round(120+260*d.can)+' km',59,168,28,'#20262d')}else{g.fillStyle='rgba(6,8,10,.82)';g.fillRect(0,0,W,38);yazi(g,d.ad,12,20,24,'#e9edf2','left');yazi(g,d.saat,W-12,20,24,'#e9edf2','right')}}
// gölgelendirici. Malzeme: 0 plastik, 1 deri, 2 metal, 3 karbon, 4 gösterge, 5 ekran, 6 kumaş ve ten, 7 süet, 8 ahşap, 9 koyu cam, 10 araç boyası
export const KOKPIT_V='attribute vec3 p;attribute vec4 n,c,k;attribute vec2 u;uniform mat4 uV,uW[4];uniform vec3 uE;varying vec3 vN,vW,vC,vQ;varying vec4 vK;varying vec2 vU;void main(){mat4 m=uW[int(k.y+.5)];vec4 w=m*vec4(p,1.);gl_Position=uV*w;vN=(m*vec4(n.xyz,0.)).xyz;vW=w.xyz-uE;vC=c.rgb;vQ=p;vK=vec4(k.x,0.,k.z/255.,k.w/255.);vU=u;}';
export const KOKPIT_F=`precision highp float;uniform sampler2D t,s,e;uniform vec3 uU,uG,uA,uB,uP,uF;uniform float uI,uL,uS;varying vec3 vN,vW,vC,vQ;varying vec4 vK;varying vec2 vU;
float h(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,17.7)))*43758.5);}
float nz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){float M=vK.x;if(M>3.5&&M<5.5){vec3 c=M<4.5?texture2D(e,vU).rgb:texture2D(s,vU).rgb;vec3 r=reflect(normalize(vW),normalize(vN));gl_FragColor=vec4(c*(.94+.1*uI)+uA*.02,1.);return;}
 vec3 N=normalize(vN),v=normalize(vW),c=vC;float g=vK.w,u=length(vW);
 if(M>9.5)c=uP*vC;
 else if(M>.5&&M<1.5){float a=nz(vQ*620.),b=nz(vQ*210.),k=clamp(1.3-u*.75,0.,1.);c*=1.+(a*.34+b*.22-.28)*k;N=normalize(N+(vec3(a,b,nz(vQ*620.+9.))-.5)*.22*k);}
 else if(M>2.5&&M<3.5){vec2 q=(abs(N.z)>.5?vQ.xy:vQ.xz)*170.;vec2 i=floor(q);float w=mod(i.x+i.y,4.)<1.5?1.:0.;c=mix(vec3(.045),vec3(.17),w*(.6+.4*fract(q.x)));}
 else if(M>1.5&&M<2.5)c*=.94+.10*nz(vec3(vQ.x*30.,vQ.y*900.,vQ.z*900.));
 else if(M>5.5&&M<6.5)c*=.90+.18*nz(vQ*160.);
 else if(M>6.5&&M<7.5)c*=.80+.36*nz(vQ*900.);
 else if(M>7.5&&M<8.5){float a=nz(vec3(vQ.x*5.,vQ.y*70.,vQ.z*30.)),b=nz(vec3(vQ.x*18.,vQ.y*420.,3.));c*=.62+.55*smoothstep(.2,.8,fract(a*3.+b*.5))+.18*b;}
 // ışık: camdan giren güneş, gökten ve içeriden dönen ışık
 vec3 I=uG*max(dot(N,uU),0.)*vK.z*uI+mix(uB*.55+uA*.12,uA,clamp(N.y*.42+.42,0.,1.))*(uS+(1.-uS)*(.35+.65*vK.z))+(uA*.10+vec3(.010,.011,.013))*uL;
 vec3 o=c*min(vec3(1.7),pow(max(I,vec3(0.)),vec3(.4545)));
 vec3 r=reflect(v,N);float f=1.-max(dot(-v,N),0.);f*=f;f*=f;vec3 E=texture2D(t,r.xz/(1.+abs(r.y))*.5+.5).rgb;E=mix(vec3(dot(E,vec3(.33)))*.30,E,smoothstep(-.25,.35,r.y))*(.45+.55*uI);
 float q=M>1.5&&M<2.5?.30+.55*g:M>8.5&&M<9.5?.12+.8*f:M>9.5?.10+.55*f:g*(.035+.42*f);q*=mix(.45,1.,vK.z);o=o*(1.-q*.75)+E*q*(M>1.5&&M<2.5?c*1.15:vec3(1.));o+=uG*uI*vK.z*pow(max(dot(r,uU),0.),mix(8.,180.,g*g))*g*(M>1.5&&M<2.5?.7:.28);gl_FragColor=vec4(o,1.);}`;
