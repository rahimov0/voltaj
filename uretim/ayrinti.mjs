// 7.31: araçların geometrik ayrıntısı. detay.mjs'ten sonra çalışır: node uretim/ayrinti.mjs 0,1,7  (araç numaraları; boşsa hepsi)
// Tekerleği (lastik, jant, disk) baştan kurar, dönmeyen kaliperi (kl) ekler, tekerin içine giren gövde parçalarını keser, far, stop ve iç mekânı ayrıntılandırır.
// İşlenen araç meta'da ayr:1 taşır ve bir daha işlenmez. Yeniden üretmek için önce araclar.bin ve araclar0.bin'in önceki hâli geri alınır (README).
import {K,ac,coz,ek,cr,bi,Ag,paketle,yaz} from './ag.mjs';import {teker,kaliper,yazi,R} from './tekerlek.mjs';import {ARAC} from './ayrinti-araclar.mjs';import {far,stop,ic,parcalar,zye,cikar} from './lamba.mjs';
const F1=ac(K+'/araclar.bin',99),F0=ac(K+'/araclar0.bin',99),PRO=process.argv[2]?process.argv[2].split(',').map(Number):Object.keys(ARAC).map(Number),yeni={0:[],1:[]};
const topla=(F,m,g,l)=>{const L=F.H.L,o=new Ag();for(const h of L.filter(h=>h.m===m&&h.g===g&&h.l===l)){F.H.L=[h];o.kat(coz(F,m,g,l),h.d||0)}F.H.L=L;return o};
// tekerin kapladığı silindire giren parçayı keser: her düzlemin dışında kalan alınır, hepsinin içinde kalan atılır
const kesTeker=(g,W,h,pay)=>{const D=[];for(const[,x,r,z]of W){const s=Math.sign(x),e=Math.abs(x)-h*r*.55,k=16;D.push({x,z,r:r*pay,y:r,s,e,P:[v=>v[0]*s-e,...[...Array(k)].map((_,i)=>{const a=(i+.5)/k*Math.PI*2,c=Math.cos(a),q=Math.sin(a);return v=>r*pay-((v[1]-r)*c+(v[2]-z)*q)})]})}
 const o=new Ag();o.V=g.V;let at=0;const bol=(T,f)=>{const d=T.map(f),I=[],O=[];for(let i=0;i<T.length;i++){const j=(i+1)%T.length;(d[i]>=0?I:O).push(T[i]);if(d[i]>=0!==d[j]>=0){const u=d[i]/(d[i]-d[j]),v=T[i].map((x,k)=>x+(T[j][k]-x)*u);I.push(v);O.push(v)}}return[I,O]};
 for(let i=0;i<g.I.length;i+=3){const ix=g.I.slice(i,i+3),T=ix.map(k=>g.V[k]);let P=[T],dok=0;for(const d of D){if(T.every(v=>v[0]*d.s<d.e)||T.every(v=>v[2]>d.z+d.r)||T.every(v=>v[2]<d.z-d.r)||T.every(v=>v[1]>d.y+d.r))continue;const Y=[];for(const p of P){let k=p;const dis=[];for(const f of d.P){const[I,O]=bol(k,f);if(O.length>2)dis.push(O);k=I;if(k.length<3)break}if(k.length<3)Y.push(p);else{Y.push(...dis);dok=1}}P=Y}
  if(!dok){o.I.push(...ix);continue}at++;for(const p of P){const b=o.V.length;o.V.push(...p);for(let k=1;k<p.length-1;k++)o.I.push(b,b+k,b+k+1)}}return[o,at]};
for(const m of PRO){const A=ARAC[m],M=F0.H.meta[m];if(!A)continue;if(M.ayr){console.log(m,'zaten işlenmiş');continue}const h0=A.teker,W=M.w,san=[];
 for(const l of[0,1,2]){const F=l?F1:F0,ekl=(g,a)=>{F.H.L=F.H.L.filter(h=>!(h.m===m&&h.g===g&&h.l===l));if(a.I.length)yeni[l?1:0].push({m,g,l,...paketle(a)});san.push(g+l+':'+a.I.length/3)};
  let det=topla(F,m,'det',l),dg=0,icK=null;
  if(h0){ekl('w0',teker(l,h0.disli?{...h0,eski:topla(F,m,'w0',l)}:h0));if(!l&&A.kal)ekl('kl',kaliper(h0,A.kal,A.kalYazi));const[d,n]=kesTeker(det,W,h0.h,1.0);det=d;dg=n;san.push('kesilen'+l+':'+n)}
  if(A.kes){const[d,n]=kesTeker(det,W,A.kes,1.0),[p,k]=kesTeker(topla(F,m,'paint',l),W,A.kes,1.0);if(n){det=d;dg=1}if(k)ekl('paint',p);if(l<2){const[q,e]=kesTeker(topla(F,m,'int',l),W,A.kes,1.0);if(e)icK=q}san.push('kesilen'+l+':'+n+'+'+k)}
  // eldeki tekerleği duran araçlarda yalnız yanağa yazı eklenir: [iç yarıçap, boy]
  if(!l&&A.yazi){const w=topla(F,m,'w0',0),V=w.V.filter(v=>v[0]>0&&v[9]>.7),X=r=>Math.max(...V.filter(v=>Math.abs(Math.hypot(v[1],v[2])-r)<.05).map(v=>v[0]));for(const a of[0,Math.PI])yazi(w,'VOLTAJ',a,A.yazi[0],A.yazi[1],r=>X(r)+(A.yazi[2]||0),R.yazi);ekl('w0',w)}
  // arkadaki yedek teker de yenisiyle değişir
  if(l<2&&A.yedek){const[x,y,z,r]=A.yedek,C=parcalar(det).filter(c=>c.lo[2]<z+.25&&c.hi[2]<z+.35&&c.lo[0]>x-r*1.1&&c.hi[0]<x+r*1.1&&c.lo[1]>y-r*1.1&&c.hi[1]<y+r*1.1);cikar(det,C);const t=teker(l+1,{...h0});for(const v of t.V)for(let k=0;k<3;k++)v[k]*=r;det.kat(zye(t,[x,y,z],-1));dg++;san.push('yedek:'+C.length)}
  if(A.sil){const C=parcalar(det).filter(c=>A.sil(c));cikar(det,C);dg+=C.length;san.push('silinen:'+C.length)}
  if(l<2){const G={det,hl:topla(F,m,'hl',l),tl:topla(F,m,'tl',l),glass:topla(F,m,'glass',l),paint:topla(F,m,'paint',l),int:icK||topla(F,m,'int',l),sw:topla(F,m,'sw',l)};const x=[A.far&&far(G,A.far,l),A.stop&&stop(G,A.stop,l),!l&&A.ic&&ic(G,A.ic,M),icK&&'int'].flat().filter(Boolean);det=G.det;for(const g of new Set(x))if(g!=='det')ekl(g,G[g]);dg+=x.length}
  if(dg)ekl('det',det)}
 F0.H.meta[m].ayr=F1.H.meta[m].ayr=1;console.log(m,M.id,san.join(' '))}
yaz(F1,yeni[1],[]);yaz(F0,yeni[0],[]);
