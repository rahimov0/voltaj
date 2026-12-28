// Pist dosyasına yaşayan insanları ekler (H.insan, src/canli.js). Kaldırımı dosyadaki üçgenlerden bulur: yolun iki yanında üstünde durulabilen, gövde
// yüksekliği boş yerleri çıkarır, insanları oraya dizer, her birinin yol boyunca ne kadar yürüyebileceğini yazar.
//   node uretim/yasam.mjs 0 1 2 3 4 5 6      (Şuşa ve Kapadokya'nınkini kendi kurucuları yazar)
// Çizilen parçalara dokunmaz, görüş tablosu geçerli kalır. Dosyada H.tohum varsa (kurucunun koyduğu [x,y,z,bakış]) o kişiler de katılır.
import fs from 'node:fs';import {TRACKS,setTrack,at,W,idx,project,edgeDist} from '../src/track.js';
// kald: kaldırım sayılan dokular (yoksa her düz zemin), Y: [başı, sonu, 100 metrede kişi, yalnız bu yan]; yol: kaldırımın yola göre en az ve en çok yüksekliği
const AYAR={
 0:{Y:[[0,1880,15],[2075,2400,15]],yol:[-.12,.3]},
 1:{Y:[[-90,120,16],[120,2824,7]],yol:[-1.6,.5]},
 2:{Y:[[-90,120,12],[120,2127,4]],yol:[-.3,.3]},
 3:{kald:/^kald/,Y:[[0,2200,14],[2200,14200,7],[14200,19060,16]],yol:[-.1,.5]},
 4:{Y:[],yol:[-.6,.6]},
 5:{kald:/^(zemin|parke)/,Y:[[0,5963,9]],yol:[-.1,.6]},
 6:{Y:[],yol:[-.8,.8]}};
let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R();
const EN=17,AR=.4,D0=.3,HU=.4;// yan hücre sayısı, aralığı, kenardan uzaklığı; dünya ızgarası
for(const no of process.argv.slice(2).map(Number)){const t0=Date.now(),A=AYAR[no],ad='public/v/h/p'+no+'.bin',b=fs.readFileSync(ad),n=b.readUInt32LE(0),H=JSON.parse(b.subarray(4,4+n)),bas=4+n+(4-(4+n)%4)%4;sd=11+no*97;
 setTrack(no);const X=await import('../src/track.js'),T=X.T,Lt=X.N*X.DS,acik=!!T.bitis,s0=acik?-200:0,nS=Math.round(acik?T.bitis+400:Lt),sar=s=>acik?s:((s%Lt)+Lt)%Lt;
 // koridor hücreleri: (s,yan,sıra) → dünya ızgarası
 const nC=nS*2*EN,ref=new Float32Array(nC),cx=new Float32Array(nC),cz=new Float32Array(nC),iz=new Map(),kaba=new Set(),o={},an=(x,z)=>x*131072+z;
 const kimlik=new Int32Array(nC);let kn=0;const kY=[];
 for(let i=0;i<nS;i++)for(let q=0;q<2;q++)for(let k=0;k<EN;k++){const c=(i*2+q)*EN+k,s=s0+i;at(s,(q?1:-1)*(W[idx(s)]+D0+k*AR),o);cx[c]=o.x;cz[c]=o.z;const y=at(s,0).y;ref[c]=y;const a=an(Math.floor(o.x/HU)+60000,Math.floor(o.z/HU)+60000);let id=iz.get(a);if(id===undefined){id=kn++;iz.set(a,id);kY.push(y)}kimlik[c]=id;kaba.add(an(Math.floor(o.x/8)+3000,Math.floor(o.z/8)+3000))}
 // her hücrede yola göre -1..+3,8 m arası 0,15 m'lik 32 basamak: dolu ve üstünde durulur
 const dolu=new Uint32Array(kn),duz=new Uint32Array(kn),TB=-1,TK=.15,bas_=y=>Math.floor((y-TB)/TK);
 const koy=(x,y,z,f)=>{const id=iz.get(an(Math.floor(x/HU)+60000,Math.floor(z/HU)+60000));if(id===undefined)return;const h=bas_(y-kY[id]);if(h<0||h>31)return;(f?duz:dolu)[id]|=1<<h};
 const kova=(x0,x1,z0,z1)=>{for(let i=Math.floor(x0/8);i<=Math.floor(x1/8);i++)for(let j=Math.floor(z0/8);j<=Math.floor(z1/8);j++)if(kaba.has(an(i+3000,j+3000)))return true;return false};
 const ucgen=(a,b_,c,f,y)=>{const x0=Math.min(a[0],b_[0],c[0]),x1=Math.max(a[0],b_[0],c[0]),z0=Math.min(a[2],b_[2],c[2]),z1=Math.max(a[2],b_[2],c[2]);if((x1-x0)<400&&(z1-z0)<400&&!kova(x0,x1,z0,z1))return;
  const u=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2,ab=u(a,b_),bc=u(b_,c),ca=u(c,a),m=Math.max(ab,bc,ca),or=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2];
  if(m>.09){if(ab===m){const k=or(a,b_);ucgen(a,k,c,f);ucgen(k,b_,c,f)}else if(bc===m){const k=or(b_,c);ucgen(a,b_,k,f);ucgen(a,k,c,f)}else{const k=or(c,a);ucgen(a,b_,k,f);ucgen(k,b_,c,f)}return}
  koy((a[0]+b_[0]+c[0])/3,(a[1]+b_[1]+c[1])/3,(a[2]+b_[2]+c[2])/3,f)};
 const Bo=(H.bolge||[[H.lo.map((l,i)=>(l+H.hi[i])/2),H.lo.map((l,i)=>(H.hi[i]-l)/2)]]);
 for(const q of H.parc){if(q.u)continue;const bb=q.bb,tx=H.tex[q.t],ka=!A.kald||A.kald.test(tx.ad);if(!(bb[3]-bb[0]>400||bb[5]-bb[2]>400||kova(bb[0],bb[3],bb[2],bb[5])))continue;const bl=H.bl[q.b],[O,S]=Bo[q.z||0],V=new DataView(b.buffer,b.byteOffset+bas+bl.v[0]),I=new DataView(b.buffer,b.byteOffset+bas+bl.i[0]);
  const P=i=>{const k=I.getUint16((q.o+i)*2,true)*16;return[V.getInt16(k,true)/32767*S[0]+O[0],V.getInt16(k+2,true)/32767*S[1]+O[1],V.getInt16(k+4,true)/32767*S[2]+O[2]]};
  for(let i=0;i<q.n;i+=3){const a=P(i),c=P(i+1),d=P(i+2),ux=c[0]-a[0],uy=c[1]-a[1],uz=c[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz);if(!l)continue;
   const f=Math.abs(ny)/l>.85;if(f)ucgen(a,c,d,ka?1:0);if(!q.d&&!f)ucgen(a,c,d,0);else if(!f&&!q.d)ucgen(a,c,d,0)}}
 // gerçek yükseklikler kaba basamaktan değil, basamağın ortasından; ince ayar için yeniden örneklemek yerine kaldırımın en sık yüksekliği alınır
 const engel=[];for(const p of(H.trafik?H.trafik.park:[]))engel.push([p[2],p[4],p[5],1.15,2.5]);for(const p of H.park||[])engel.push([p[0],p[2],p[3],1.1,2.4]);
 for(const[x,z,h,w,l]of engel)for(let a=-l;a<=l;a+=.3)for(let c=-w;c<=w;c+=.3){const id=iz.get(an(Math.floor((x+Math.cos(h)*c+Math.sin(h)*a)/HU)+60000,Math.floor((z-Math.sin(h)*c+Math.cos(h)*a)/HU)+60000));if(id!==undefined)dolu[id]|=0xffffffff}
 // hücrede durulacak yükseklik ya da NaN
 const y0=bas_(A.yol[0]),y1=bas_(A.yol[1]),yer=c=>{const id=kimlik[c],d=duz[id],e=dolu[id]|d;for(let h=Math.min(31,y1);h>=Math.max(0,y0);h--)if(d>>>h&1){let bos=1;for(let k=h+2;k<=h+12&&k<32;k++)if(e>>>k&1){bos=0;break}return bos?h:-1}return -1};
 const Y=new Int8Array(nC);for(let c=0;c<nC;c++)Y[c]=yer(c);
 // kişinin sığdığı hücre: iki yanı da boş
 const sig=(i,q,k)=>{i=acik?i:((i%nS)+nS)%nS;if(i<0||i>=nS||k<0||k>=EN)return -1;const c=(i*2+q)*EN+k,h=Y[c];if(h<0)return -1;for(const j of[-1,1])if(k+j>=0&&k+j<EN){const g=Y[c+j];if(g<0||Math.abs(g-h)>1)return -1}return h};
 let bosluk=0;for(let i=0;i<nS;i+=5)for(let q=0;q<2;q++){for(let k=1;k<EN;k++)if(sig(i,q,k)>=0){bosluk++;break}}
 // ince yükseklik: hücredeki düz üçgenin gerçek yüksekliği
 const cikti=[],kaydet=(s,q,k,bak,h)=>{};
 const adim=2,MAX=14,GEZ=[];const yaz=(i,q,k,h,bak)=>{const s=s0+i,d=(q?1:-1)*(W[idx(s)]+D0+k*AR);at(s,d,o);if(edgeDist(o.x,o.z)<.55||X.ucurum(s,q?1:-1))return 0;const L=[];for(const e of[-1,1]){let m=0,g=h;while(m<MAX&&(acik||1)){const j=i+e*adim*(m+1);if(Math.abs(W[idx(s0+j)]-W[idx(s)])>.02+.5*(k-1))break;const kk=k+Math.round((W[idx(s)]-W[idx(s0+j)])/AR),a=sig(j,q,kk),c=sig(i+e*(adim*m+1),q,kk);if(a<0||c<0||Math.abs(a-g)>1||Math.abs(c-g)>1)break;g=a;m++}L.push(m)}
  if(L[0]+L[1]<2&&bak===undefined)return 0;let g=0;while(k+g+1<EN&&g*AR<2.2&&sig(i,q,k+g+1)>=0)g++;GEZ.push({s:sar(s),q,k,d,h,L,bos:+(g*AR).toFixed(1),bak});return 1};
 for(const[a,c,yog,yan]of A.Y)for(let q=0;q<2;q++){if(yan!==undefined&&yan!==q)continue;for(let s=a+rr(0,4);s<c;s+=100/yog*(R()<.35?.12:rr(.6,2))){let i=Math.round(s-s0);if(!acik)i=((i%nS)+nS)%nS;if(i<0||i>=nS)continue;const U=[];for(let k=1;k<EN;k++){const h=sig(i,q,k);if(h>=0)U.push([k,h])}if(!U.length)continue;const u=U[Math.floor(Math.min(.999,R()*R()*1.3)*Math.min(U.length,9))];if(u)yaz(i,q,u[0],u[1])}}
 // dosyaya: yükseklik için aynı yerde üçgenin kendisi yeniden okunur
 const ince=new Map();for(const g of GEZ)for(let m=-g.L[0];m<=g.L[1];m++){at(g.s+m*adim,g.d+(g.q?1:-1)*0,o);const kx=Math.floor(o.x/HU)+60000,kz=Math.floor(o.z/HU)+60000;ince.set(an(kx,kz),NaN)}
 const koyI=(x,y,z)=>{const a=an(Math.floor(x/HU)+60000,Math.floor(z/HU)+60000);if(!ince.has(a))return;const id=iz.get(a);if(id===undefined)return;const e=y-kY[id];if(e<A.yol[0]-.05||e>A.yol[1]+.12)return;const v=ince.get(a);if(!(v>=y))ince.set(a,y)};
 const kes=(a,b_,c)=>{const u=(p,q)=>(p[0]-q[0])**2+(p[2]-q[2])**2,ab=u(a,b_),bc=u(b_,c),ca=u(c,a),m=Math.max(ab,bc,ca),or=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2],x0=Math.min(a[0],b_[0],c[0]),x1=Math.max(a[0],b_[0],c[0]),z0=Math.min(a[2],b_[2],c[2]),z1=Math.max(a[2],b_[2],c[2]);if(x1-x0<400&&z1-z0<400&&!kova(x0,x1,z0,z1))return;if(m>.06){if(ab===m){const k=or(a,b_);kes(a,k,c);kes(k,b_,c)}else if(bc===m){const k=or(b_,c);kes(a,b_,k);kes(a,k,c)}else{const k=or(c,a);kes(a,b_,k);kes(k,b_,c)}return}koyI((a[0]+b_[0]+c[0])/3,(a[1]+b_[1]+c[1])/3,(a[2]+b_[2]+c[2])/3)};
 if(GEZ.length)for(const q of H.parc){if(q.u)continue;const bb=q.bb,ka=!A.kald||A.kald.test(H.tex[q.t].ad);if(!ka||!(bb[3]-bb[0]>400||bb[5]-bb[2]>400||kova(bb[0],bb[3],bb[2],bb[5])))continue;const bl=H.bl[q.b],[O,S]=Bo[q.z||0],V=new DataView(b.buffer,b.byteOffset+bas+bl.v[0]),I=new DataView(b.buffer,b.byteOffset+bas+bl.i[0]),P=i=>{const k=I.getUint16((q.o+i)*2,true)*16;return[V.getInt16(k,true)/32767*S[0]+O[0],V.getInt16(k+2,true)/32767*S[1]+O[1],V.getInt16(k+4,true)/32767*S[2]+O[2]]};
  for(let i=0;i<q.n;i+=3){const a=P(i),c=P(i+1),d=P(i+2),ux=c[0]-a[0],uy=c[1]-a[1],uz=c[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz);if(l&&Math.abs(ny)/l>.85)kes(a,c,d)}}
 const yuk=(s,d)=>{at(s,d,o);const v=ince.get(an(Math.floor(o.x/HU)+60000,Math.floor(o.z/HU)+60000));return v};
 for(const g of GEZ){const y=yuk(g.s,g.d);if(!(y>-1e6))continue;at(g.s,g.d,o);const x=o.x,z=o.z,D=[];let son=y-o.y;const orta=son,sira=[];for(let m=-g.L[0];m<=g.L[1];m++){const v=yuk(g.s+m*adim,g.d);at(g.s+m*adim,g.d,o);sira.push(v>-1e6?v-o.y:NaN)}for(let m=g.L[0];m>=0;m--){if(sira[m]===sira[m])son=sira[m];else sira[m]=son}son=orta;for(let m=g.L[0];m<sira.length;m++){if(sira[m]===sira[m])son=sira[m];else sira[m]=son}
  at(g.s,g.d,o);cikti.push([+x.toFixed(2),+y.toFixed(2),+z.toFixed(2),+((((o.h===undefined?0:o.h)+(g.q?1.57:-1.57)+rr(-.5,.5))%6.2832+6.2832)%6.2832).toFixed(2),g.L[0]*adim,g.L[1]*adim,g.bos,adim,...sira.map(v=>+v.toFixed(2))])}
 for(const t of H.tohum||[])cikti.push([...t.slice(0,4),0,0,0,2]);
 H.insan=cikti;const j=Buffer.from(JSON.stringify(H)),u=Buffer.alloc(4);u.writeUInt32LE(j.length);fs.writeFileSync(ad,Buffer.concat([u,j,Buffer.alloc((4-(4+j.length)%4)%4),b.subarray(bas)]));
 console.log(ad,T.name,'kişi',cikti.length,'yürüyebilen',cikti.filter(a=>a[4]+a[5]>9).length,'kaldırımlı kesit payı',(bosluk/(Math.ceil(nS/5)*2)).toFixed(2),((Date.now()-t0)/1000).toFixed(0)+' sn')}
