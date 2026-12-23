import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {A} from './assets.js';
// Gövde: "Car Concept" (Eric Chadwick / DGG, CC BY 4.0) temel ağından her araç için ayrı oranlarla üretilir.
const box=(w,h,d,x,y,z,rx=0,ry=0,rz=0)=>{const g=new T.BoxGeometry(w,h,d);if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g};
const cyl=(r,l,x,y,z,ax='x',n=14)=>{const g=new T.CylinderGeometry(r,r,l,n);if(ax==='x')g.rotateZ(Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);g.translate(x,y,z);return g};
const wing=(w,c,x,y,z,a=.12,th=.035)=>{const s=new T.Shape();for(let i=0;i<=18;i++){const u=i/18*Math.PI*2,k=(1+Math.cos(u))/2;const px=k*c,py=Math.sin(u)*th*(1.1-k*.75)*(1+k*.2)+Math.sin(k*Math.PI)*th*.9;i?s.lineTo(px,py):s.moveTo(px,py)}const g=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false,curveSegments:1});g.rotateY(-Math.PI/2);g.translate(w/2,0,-c/2);g.rotateX(a);g.translate(x,y,z);return g};
const sm=(a,b,v)=>{v=(v-a)/(b-a);v=v<0?0:v>1?1:v;return v*v*(3-2*v)};
const FA=1.49,RA=-1.31,R0=.385;
// sx: en, roof: kabin yüksekliği, hood: kaput kabarması, nose/tail: çıkıntı, lf/lr: dingil kayması, ride: yerden yükseklik, wr: teker, cab: kabin kayması
const V={
 kor:{sx:.9,roof:1.12,hood:.0,nose:.92,tail:1,lf:0,lr:0,ride:0,wr:.36,cab:0,sp:'kuyruk'},
 boz:{sx:.93,roof:1.3,hood:.1,nose:.95,tail:1.12,lf:.3,lr:-.06,ride:.03,wr:.37,cab:-.2,sp:'dudak'},
 kale:{sx:.92,roof:1.72,hood:.21,nose:.72,tail:.86,lf:.02,lr:-.04,ride:.16,wr:.415,cab:-.04,sp:'raf'},
 sim:{sx:.95,roof:.96,hood:-.03,nose:1.02,tail:1.04,lf:.04,lr:0,ride:-.02,wr:.36,cab:.04,sp:'kanat'},
 cita:{sx:.86,roof:1.5,hood:.06,nose:.74,tail:.72,lf:-.2,lr:.12,ride:.03,wr:.345,cab:-.12,sp:'cati'},
 tul:{sx:.89,roof:1.18,hood:.05,nose:1.14,tail:.98,lf:.42,lr:.0,ride:0,wr:.365,cab:-.3,sp:'yok'},
 bal:{sx:1.0,roof:1.7,hood:.27,nose:.72,tail:1.05,lf:.12,lr:-.16,ride:.2,wr:.455,cab:.06,sp:'zirh'},
 met:{sx:.93,roof:.86,hood:-.08,nose:1.12,tail:1.16,lf:.16,lr:-.04,ride:-.03,wr:.35,cab:.12,sp:'lmp'}};
function warp(v){const kr=v.wr/R0;return(x,y,z)=>{for(const a of[FA,RA]){const dy=y-R0,dz=z-a,r=Math.hypot(dy,dz);if(r<.85&&Math.abs(x)>.5){const f=(1-sm(.46,.85,r))*sm(.5,.72,Math.abs(x));const e=(kr-1)*.42*f/(r||1);y+=dy*e;z+=dz*e}}
  if(y>.8)z+=v.cab*Math.min(1,(y-.8)/.3)*sm(1.75,1.1,z)*sm(-1.75,-1.1,z);
  if(y>.84)y=.84+(y-.84)*(1+(v.roof-1)*sm(1.95,1.2,z)*sm(-1.9,-1.0,z));
  y+=v.hood*sm(.5,.74,y)*sm(.75,1.4,z)*(1-.45*sm(1.75,2.4,z));
  let q=z;if(z>FA)q=FA+(z-FA)*v.nose;if(z<RA)q=RA+(z-RA)*v.tail;q+=v.lf*sm(.35,1.15,z)+v.lr*sm(-.3,-.95,z);
  return[x*v.sx,y+v.ride*sm(.02,.22,y),q]}}
const cache={};
export function buildCar(id){if(cache[id])return cache[id];const v=V[id],w=warp(v),out={wr:v.wr,wb:[FA+v.lf,RA+v.lr],tr:[],lod:[]};
 const conv=(o,cols)=>{const n=o.p.length/3,P=new Float32Array(n*3),Q=new Float32Array(n*3),e=.004;for(let i=0;i<n;i++){const x=o.p[i*3],y=o.p[i*3+1],z=o.p[i*3+2],c=w(x,y,z),a=w(x+e,y,z),b=w(x,y+e,z),d=w(x,y,z+e);P.set(c,i*3);
   // normal: eğilme matrisinin tersine göre (kofaktör)
   const J=[a[0]-c[0],a[1]-c[1],a[2]-c[2],b[0]-c[0],b[1]-c[1],b[2]-c[2],d[0]-c[0],d[1]-c[1],d[2]-c[2]],X=o.n[i*3],Y=o.n[i*3+1],Z=o.n[i*3+2];
   let nx=(J[4]*J[8]-J[5]*J[7])*X+(J[7]*J[2]-J[8]*J[1])*Y+(J[1]*J[5]-J[2]*J[4])*Z,ny=(J[5]*J[6]-J[3]*J[8])*X+(J[8]*J[0]-J[6]*J[2])*Y+(J[2]*J[3]-J[0]*J[5])*Z,nz=(J[3]*J[7]-J[4]*J[6])*X+(J[6]*J[1]-J[7]*J[0])*Y+(J[0]*J[4]-J[1]*J[3])*Z;const l=Math.hypot(nx,ny,nz)||1;Q[i*3]=nx/l;Q[i*3+1]=ny/l;Q[i*3+2]=nz/l}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Q,3));if(cols)g.setAttribute('color',new T.BufferAttribute(o.c,3));g.setIndex(new T.BufferAttribute(o.i,1));return g};
 const tint=(g,c)=>{g=g.index?g:g;const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set(c,i*3);g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');return g};
 const K=[.02,.02,.023],ex=[],pt=[],top=w(0,1.14,-.1),rear=w(0,.95,-1.7),hood=w(0,.78,1.7),zb=w(0,.5,-1.93)[2],zf=w(0,.4,2.4)[2],W=1.1*v.sx,by=v.ride;
 if(v.sp==='kuyruk')pt.push(wing(1.5,.3,0,rear[1]+.1,zb+.12,-.2,.03));
 if(v.sp==='dudak'){pt.push(wing(1.75,.24,0,rear[1]+.07,zb+.1,-.1,.04));pt.push(box(.5,.08,.5,0,hood[1]+.02,hood[2]+.12,.07));ex.push(box(.42,.05,.03,0,hood[1]+.02,hood[2]+.375))}
 if(v.sp==='kanat'){ex.push(wing(1.86,.36,0,rear[1]+.34,zb+.1,-.14,.035));for(const q of[1,-1])ex.push(box(.03,.34,.18,q*.52,rear[1]+.16,zb+.16,.2),box(.02,.2,.42,q*.94,rear[1]+.33,zb+.1))}
 if(v.sp==='cati')pt.push(wing(1.25,.34,0,w(0,1.12,-.7)[1]+.03,w(0,1.12,-.7)[2]-.12,-.12,.03));
 if(v.sp==='raf'||v.sp==='zirh'){const y=top[1]+.07,z=top[2];for(const q of[1,-1])ex.push(cyl(.022,1.5,q*.56,y,z,'z'));for(let i=-2;i<=2;i++)ex.push(cyl(.018,1.12,0,y,z+i*.32));ex.push(box(1.1,.1,.1,0,y+.05,z+.78));ex.push(cyl(.04,1.7,0,.62+by,zf+.06),cyl(.04,1.5,0,.36+by,zf+.05));for(const q of[.5,-.5])ex.push(cyl(.035,.5,q,.5+by,zf+.06,'y'));ex.push(box(1.9,.06,.3,0,.2+by,zf-.12))}
 if(v.sp==='zirh')for(const q of[1,-1]){ex.push(box(.05,.34,1.3,q*(W+.01),.48+by,.1),box(.12,.05,1.5,q*(W+.04),.2+by,.1))}
 if(v.sp==='lmp'){ex.push(wing(1.98,.42,0,rear[1]+.3,zb+.02,-.1,.04));for(const q of[1,-1])ex.push(box(.025,.5,.55,q*1.0,rear[1]+.12,zb+.04));pt.push(box(.03,.4,1.25,0,rear[1]+.16,zb+.72,.05));ex.push(box(1.9,.03,.34,0,.1,zf-.1))}
 ex.push(box(1.0*v.sx,.13,.05,0,.56+by*.9,zb+.0),box(.44,.11,.02,0,.55+by*.9,zb-.03));for(const q of[.46,-.46])ex.push(cyl(.05,.14,q,.3+by,zb-.01,'z'));
 const M=a=>mergeGeometries(a.map(g=>{g=g.index?g.toNonIndexed():g;g.deleteAttribute('uv');return g}));
 const tb=[1,-1].map(q=>box(.34*v.sx,.045,.03,q*.72*v.sx,.6+by*.9,w(.72,.6,-1.88)[2]-.02,0,q*.16));
 for(const l of[0,1,2]){const C=A.car,o={};for(const k of['paint','trim','glass','dark','hl','tl']){const c=C[k][l]||C[k][1];o[k]=conv(c,k==='dark'||k==='trim')}
  o.tl=mergeGeometries([o.tl.toNonIndexed(),...tb.map(g=>{g=g.toNonIndexed();g.deleteAttribute('uv');return g})]);
  if(l===0){const a=[o.dark,...['wip','sig','chrome'].map(k=>conv(C[k][0],1))];if(ex.length)a.push(tint(M(ex),K));o.dark=mergeGeometries(a.map(g=>g.toNonIndexed()))}else if(ex.length&&l<2)o.dark=mergeGeometries([o.dark.toNonIndexed(),tint(M(ex),K)]);
  if(pt.length)o.paint=mergeGeometries([o.paint.toNonIndexed(),(()=>{const g=M(pt);g.deleteAttribute('uv');return g})()]);out.lod[l]=o}
 for(const a of[FA,RA]){let m=0;for(const o of[A.car.paint[0],A.car.trim[0]])for(let i=0;i<o.p.length;i+=3)if(Math.abs(o.p[i+2]-a)<.5&&o.p[i+1]>.5&&o.p[i+1]<.85)m=Math.max(m,o.p[i]);out.tr.push(m*v.sx-.3*v.wr*.95-.02)}
 out.hood=[0,Math.max(w(0,.8,1.5)[1],.8)+.3,w(0,.8,1.42)[2]];out.eye=[0,w(0,1.02,.42)[1]-.02,w(0,1.0,.42)[2]];out.front=[0,.62+by,zf+.12];out.top=top[1];out.back=[zb,rear[1]-.06];out.fr=[zf,.62+by+v.hood*.6];return cache[id]=out}
export function wheelGeos(){const pr=[[.72,.31],[.93,.31],[.985,.25],[1,.18],[1,-.18],[.985,-.25],[.93,-.31],[.72,-.31],[.66,-.2],[.66,.2],[.72,.31]].map(([r,x])=>new T.Vector2(r,x)),tire=new T.LatheGeometry(pr,30);tire.rotateZ(Math.PI/2);tire.computeVertexNormals();
 const M=a=>mergeGeometries(a.map(x=>{const y=x.index?x.toNonIndexed():x;y.deleteAttribute('uv');return y}));const raw=o=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(o.p.slice(),3));g.setAttribute('normal',new T.BufferAttribute(o.n.slice(),3));g.setIndex(new T.BufferAttribute(o.i,1));return g};
 const rims=[0,1,2,3].map(k=>{const lip=[];for(const q of[1,-1]){if(k===0){for(const n of['rim','rim2']){const g=raw(A.car[n][0]);g.scale(.88,.88,.88);if(q<0)g.rotateY(Math.PI);lip.push(g)}continue}
  const t=new T.TorusGeometry(.68,.035,8,30);t.rotateY(Math.PI/2);t.translate(q*.29,0,0);lip.push(t);const spoke=(w,l,a,x=.27,tp=.6)=>{const b=new T.BoxGeometry(.07,l,w,1,1,1),p=b.attributes.position;for(let i=0;i<p.count;i++){if(p.getY(i)>0){p.setZ(i,p.getZ(i)*tp);p.setX(i,p.getX(i)+.02)}}b.computeVertexNormals();b.translate(q*x,l/2+.06,0);b.rotateX(a);lip.push(b)};
  if(k===1)for(let i=0;i<10;i++)for(const e of[-.07,.07])spoke(.05,.62,i*Math.PI/5+e);if(k===2){const d=new T.CylinderGeometry(.66,.6,.06,30);d.rotateZ(q*-Math.PI/2);d.translate(q*.26,0,0);lip.push(d);for(let i=0;i<9;i++){const c=new T.BoxGeometry(.05,.2,.045);c.translate(q*.29,.46,0);c.rotateX(i*Math.PI*2/9);lip.push(c)}}if(k===3)for(let i=0;i<5;i++)spoke(.34,.62,i*Math.PI*.4,.26,.4);
  const h=new T.CylinderGeometry(.12,.15,.09,14);h.rotateZ(q*-Math.PI/2);h.translate(q*.29,0,0);lip.push(h)}
  const dk=new T.CylinderGeometry(.5,.5,.1,24);dk.rotateZ(Math.PI/2);lip.push(dk);return M(lip)});return{tire,rims}}
// Boya: metalik pul, vernik, kaplama deseni, hasar izi ve göçük
export function paintMat(q,col,kap){const u={uK:{value:kap||0},uD:{value:0},uC:{value:new T.Color()},uH:{value:0},uT:{value:0}};const c=new T.Color(col),l=c.r*.3+c.g*.6+c.b*.1;u.uC.value.set(l>.3?'#14161b':'#dfe2e6');
 const o={color:c};const m=q==='yuksek'?new T.MeshPhysicalMaterial({...o,roughness:.42,metalness:.55,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1}):q==='orta'?new T.MeshStandardMaterial({...o,roughness:.24,metalness:.45,envMapIntensity:1.05}):new T.MeshLambertMaterial(o);const std=q!=='dusuk';m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader='varying vec3 vP;uniform float uD;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=vec3(position);vP=position;float dn=sin(position.x*7.+position.z*5.3)*sin(position.y*9.+position.z*3.1);transformed-=normal*max(0.,dn)*uD*.13;');
  s.fragmentShader='varying vec3 vP;uniform float uK,uD,uH,uT;uniform vec3 uC;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float k=0.;float ax=abs(vP.x);if(uK>.5&&uK<1.5)k=step(.1,ax)*step(ax,.3);else if(uK<2.5&&uK>1.5)k=step(vP.y,.6);else if(uK<3.5&&uK>2.5)k=step(.0,sin((vP.z*1.+vP.y*1.6)*3.4))*step(vP.z,.6)*step(-1.7,vP.z);else if(uK<4.5&&uK>3.5){vec2 h=vec2(vP.z,vP.y+vP.x*.8)*7.;h.x+=.5*mod(floor(h.y),2.);vec2 f=abs(fract(h)-.5);k=step(max(f.x,f.y),.36)*smoothstep(.9,-1.2,vP.z);}else if(uK>4.5)k=step(.52,nn(vec2(vP.z*2.2+vP.x,vP.y*9.+vP.z*4.)))*step(vP.z,1.1);
  diffuseColor.rgb=mix(diffuseColor.rgb,uC,k);float sc=nn(vP.zy*5.+vP.x*3.)*.6+nn(vP.zy*17.)*.4;float dmg=smoothstep(1.-uD*.85,1.12-uD*.7,sc)*step(.02,uD);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.028,.026),dmg);`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.85,dmg);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(.35,.6,.8)*uH*(smoothstep(.16,0.,abs(vP.z-3.+uT*6.))*1.5+.05);')};m.customProgramCacheKey=()=>'boya3'+q;m.u=u;return m}
export function carMats(q){const S=o=>q==='dusuk'?new T.MeshLambertMaterial({color:o.color,vertexColors:!!o.vertexColors}):new T.MeshStandardMaterial(o),hi=q==='yuksek';
 return{trim:S({color:'#0b0c0e',roughness:.32,metalness:.35}),dark:S({color:'#ffffff',vertexColors:true,roughness:.68,metalness:.15}),glass:hi?new T.MeshStandardMaterial({color:'#0a0e11',roughness:.03,metalness:.0,transparent:true,opacity:.62,envMapIntensity:1.5,side:T.DoubleSide}):S({color:'#0b1014',roughness:.05,metalness:.6}),rim:S({color:'#8b9097',roughness:.28,metalness:.9}),tire:S({color:'#141414',roughness:.93,metalness:0}),hl:new T.MeshBasicMaterial({color:'#dfe9f2'}),}}
