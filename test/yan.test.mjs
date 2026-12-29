// Serbest gezintide yan sokaklar: ana yoldan girilir, sokağın içinde kalınır, ana yola dönülür; yarışta kapalıdır.
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {Sim,tohum} from '../src/sim.js';import * as X from '../src/track.js';import {yanKur,yanBul,yanAg} from '../src/yan.js';
const ang=a=>Math.atan2(Math.sin(a),Math.cos(a)),oku=k=>{const b=fs.readFileSync('public/v/h/'+k+'.bin');return JSON.parse(b.toString('utf8',4,4+b.readUInt32LE(0)))};
for(const[no,dosya,enAz]of[[7,'p7',8000],[8,'p8',12000]]){const H=oku(dosya);
 test('yan sokaklara girilir, içinde kalınır, geri dönülür: '+X.TRACKS[no].name,()=>{X.setTrack(no);yanKur(X.T.id,H.yan);
  const uz=H.yan.reduce((a,q)=>a+((q.length-1)/5-1)*4,0);assert.ok(uz>enAz,'sokak uzunluğu '+uz);
  let giren=0,donen=0,dene=0,enY=0,taş=0;for(const q of H.yan){const n=(q.length-1)/5,N=[];for(let i=0;i<n;i++)N.push(q.slice(1+i*5,6+i*5));if(n<14)continue;
   for(const D of[N,[...N].reverse()]){const o=X.project(D[0][0],D[0][2],-1,{}),w=X.W[X.idx(o.s)];if(Math.abs(o.d)-(w-1.15)>D[0][3]*.8||Math.abs(o.y-D[0][1])>.5||dene>=24)continue;dene++;
    tohum(3);const S=new Sim([{id:'a',name:'A',car:4,col:0}],{bots:0,track:no,gez:true,trafik:0}),c=S.cars[0];S.koy(c,o.s,1,0);const p=X.at(o.s,0);c.x=p.x;c.z=p.z;c.h=Math.atan2(D[2][0]-c.x,D[2][2]-c.z);let i=1,yon=1,gir=0,don=0;
    for(let t=0;t<60*60;t++){const h=i<0?[p.x,p.y,p.z]:D[Math.min(D.length-1,i)];if(Math.hypot(h[0]-c.x,h[2]-c.z)<4.5){i+=yon;if(i>=Math.min(D.length-1,22)&&yon>0){yon=-1;S.don(c);i-=2}}if(don)break;
     const a=ang(Math.atan2(h[0]-c.x,h[2]-c.z)-c.h);c.in.st=Math.max(-1,Math.min(1,-a*2.4));c.in.g=c.v<8?1:0;c.in.b=c.v>11?1:0;S.step(1/60);for(const e of S.ev)if(e.t==='uc'||e.t==='fall')taş++;S.ev=[];assert.ok(Number.isFinite(c.x+c.y+c.z+c.h+c.v));
     if(c.yb){gir++;const Y=yanBul(c.x,c.z,c.y,{});assert.ok(Y&&Y.c>-.35,'sokağın dışında '+(Y&&Y.c));const m=X.project(c.x,c.z,-1,{}),mc=X.W[X.idx(m.s)]+1-Math.abs(m.d);if(mc<0&&!c.air)enY=Math.max(enY,Math.abs(c.y-Y.y))}else if(gir>30&&yon<0)don=1}
    if(gir>60)giren++;if(don)donen++}}
  tohum();assert.ok(dene>10,'denenen '+dene);assert.ok(giren/dene>.85,'giren '+giren+'/'+dene);assert.ok(donen/giren>.8,'dönen '+donen+'/'+giren);assert.ok(enY<.6,'zeminden ayrı '+enY);assert.equal(taş,0);console.log(X.T.name,'denenen',dene,'giren',giren,'dönen',donen,'yükseklik farkı',enY.toFixed(2))});
 test('yarışta yan sokak kapalıdır: '+X.TRACKS[no].name,()=>{X.setTrack(no);yanKur(X.T.id,H.yan);tohum(5);const S=new Sim([{id:'a',name:'A',car:4,col:0}],{bots:3,track:no});for(let i=0;i<30*60;i++){S.cars[0].in.g=1;S.cars[0].in.st=Math.sin(i/70);S.step(1/60);S.ev=[];assert.ok(!S.cars.some(c=>c.yb))}tohum()})}
test('başka haritada yan sokak verisi kullanılmaz',()=>{X.setTrack(0);assert.equal(yanAg(X.T.id),null)});

test('çıkmaz sokağın ucunda araç aynı sokakta geri döner',()=>{const H=oku('p7');X.setTrack(7);yanKur(X.T.id,H.yan);let n=0,ok=0;for(const q of H.yan){const m=(q.length-1)/5;if(m<8)continue;const a=1+(m-1)*5,b=1+(m-5)*5,dx=q[a]-q[a-5],dz=q[a+2]-q[a-3],l=Math.hypot(dx,dz),acik=[-1.3,-.9,-.5,0,.5,.9,1.3].some(w=>{const h=Math.atan2(dx,dz)+w,Y=yanBul(q[a]+Math.sin(h)*(q[a+3]+1.2),q[a+2]+Math.cos(h)*(q[a+3]+1.2),q[a+1],{});return Y&&Y.c>=0}),p=X.project(q[a],q[a+2],-1,{});if(acik||Math.abs(p.d)<X.W[X.idx(p.s)]+25||++n>30)continue;
  const S=new Sim([{id:'a',name:'A',car:4,col:0}],{bots:0,track:7,gez:true,trafik:0}),c=S.cars[0];S.step(1/60);Object.assign(c,{x:q[b],y:q[b+1],z:q[b+2],ry:q[b+1],h:Math.atan2(q[b+5]-q[b],q[b+7]-q[b+2]),v:4,yb:1,vy:0,air:false});let hd=m-4;for(let i=0;i<60*12;i++){while(hd<m&&Math.hypot(q[1+hd*5]-c.x,q[3+hd*5]-c.z)<3)hd++;const t=hd<m?[q[1+hd*5],q[3+hd*5]]:[q[a]+dx/l*8,q[a+2]+dz/l*8];c.in.g=c.v<5?1:0;c.in.b=c.v>6?1:0;c.in.st=Math.max(-1,Math.min(1,-ang(Math.atan2(t[0]-c.x,t[1]-c.z)-c.h)*3));S.step(1/60);if(S.ev.some(e=>e.t==='yolsonu'&&e.y===0)){for(let k=0;k<30;k++)S.step(1/60);if(c.yb&&c.v>3&&Math.sin(c.h)*dx+Math.cos(c.h)*dz<0)ok++;break}S.ev=[]}}
 n=Math.min(n,30);console.log('çıkmaz sokak',n,'geri dönen',ok);assert.ok(n>10&&ok/n>.8,ok+'/'+n)});
