// Araçlar zemine oturur: rampada duran ya da yan duran araç eğime yatar, tekeri rampaya gömülmez, ucunda asılı kalmaz; yokuşta park eden araç dört tekerinin üstünde durur
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {Sim} from '../src/sim.js';import * as X from '../src/track.js';import {oturt,egik} from '../src/park.js';
const mk=(tr,gez)=>{const s=new Sim([{id:'a',name:'a',car:0,col:0,rim:0,neon:0}],{bots:0,track:tr,gez,laps:1});s.t=5;return s};
const koy=(s,r,u,e,h,v=0)=>{const c=s.cars[0],S=X.wrap(r.s+r.l*u),d=r.d+r.w*e,p=X.at(S,d);Object.assign(c,{x:p.x,z:p.z,s:S,d,i:X.idx(S),ry:p.y,h:p.h+h,v,vl:0,vy:0,yaw:0,air:false,dead:0,ghost:0,lap:0,tx:p.tx,tz:p.tz});c.y=X.ground(S,d,p.y);return c};
// dört tekerin yere değdiği nokta ile altındaki yüzey arasındaki fark: eksi gömülü, artı havada
const teker=c=>{const cp=Math.cos(c.pitch),sp=Math.sin(c.pitch),cr=Math.cos(c.yat),sr=Math.sin(c.yat),ch=Math.cos(c.h),sh=Math.sin(c.h);return[[.8,1.35],[-.8,1.35],[.8,-1.35],[-.8,-1.35]].map(([x,z])=>{const a=x*cr,b=x*sr,y=b*cp-z*sp,k=b*sp+z*cp,q=X.project(c.x+a*ch+k*sh,c.z-a*sh+k*ch,c.i,{});return c.y+y-X.ground(q.s,q.d,q.y)})};
const RAMPALI=X.TRACKS.map((t,i)=>i).filter(i=>X.TRACKS[i].ramps.length);

test('rampada duran araç hangi yöne bakarsa baksın dört tekeri yüzeydedir',()=>{for(const tr of RAMPALI)for(const gez of[true,false]){mk(tr,gez);for(const r of X.T.ramps.filter(r=>!r.alt))for(const u of[.3,.6])for(const h of[0,.8,1.6,2.4,3.1]){const s=mk(tr,gez),c=koy(s,r,u,0,h);for(let k=0;k<40;k++){c.in.b=0;c.stuck=c.tersT=0;c.v=c.vl=0;s.step(1/60)}
  for(const q of teker(c))assert.ok(Math.abs(q)<.13,`${X.T.id} rampa ${r.s} yön ${h}: teker ${q.toFixed(2)} m`)}}});

test('rampanın ucunda duran araç asılı kalmaz, yere iner ve rampanın içine girmez',()=>{for(const tr of RAMPALI){mk(tr,true);for(const r of X.T.ramps.filter(r=>!r.alt))for(const h of[0,.75]){const s=mk(tr,true),c=koy(s,r,.96,0,h);for(let k=0;k<150;k++){c.in.b=0;c.stuck=0;s.step(1/60)}
  const u=X.wrap(c.s-r.s);assert.ok(!c.air&&c.y-c.ry<.1&&u>r.l,`${X.T.id} ${r.s}: u ${u.toFixed(1)} y ${(c.y-c.ry).toFixed(2)}`);for(const q of teker(c))assert.ok(q>-.15,`${X.T.id} ${r.s} yön ${h}: ${q.toFixed(2)}`)}}});

test('yol kenarından gelen araç rampanın içinden geçmez',()=>{for(const tr of RAMPALI){mk(tr,false);for(const r of X.T.ramps.filter(r=>!r.alt))for(const y of[1,-1])for(const v of[12,45]){const s=mk(tr,false),c=s.cars[0],S=X.wrap(r.s-25),w=X.W[X.idx(S)],d=Math.max(1.2-w,Math.min(w-1.2,r.d+y*(r.w+.5))),p=X.at(S,d);Object.assign(c,{x:p.x,z:p.z,y:p.y,ry:p.y,s:S,d,i:X.idx(S),h:p.h,v,vl:0,vy:0,air:false,ghost:0,lap:0,tx:p.tx,tz:p.tz});
  for(let k=0;k<60*50/v;k++){c.in.g=c.v<v?1:0;c.in.st=0;s.step(1/60);if(c.dead||c.ghost>0)break;const u=X.wrap(c.s-r.s);if(u>r.l)continue;const e=Math.abs(c.d-r.d),t=X.rampaY(r,u);if(e<=r.w+.6&&t>.45&&!c.air)assert.ok(c.y>c.ry+t-.3,`${X.T.id} rampa ${r.s} yan ${y} hız ${v}: ${u.toFixed(1)} m'de ${t.toFixed(2)} m gömülü`)}}}});

test('park eden araç haritanın zeminine oturur, eğim dönüşü doğrudur',()=>{const o=new Float32Array(16);egik(o,.2,-.1);// yatırılan düzlemde her yön eğime uyar
  for(const[x,z]of[[1,0],[0,1]]){const X_=o[0]*x+o[8]*z,Y=o[1]*x+o[9]*z,Z=o[2]*x+o[10]*z;assert.ok(Math.abs(Y-(.2*X_-.1*Z))<1e-6)}
  for(const no of[7,9]){const b=fs.readFileSync(new URL('../public/v/h/p'+no+'.bin',import.meta.url)),n=b.readUInt32LE(0),H=JSON.parse(b.subarray(4,4+n));H.b=new Uint8Array(b).buffer;H.o=4+n+(4-(4+n)%4)%4;H.B=H.bolge.map(([o,s])=>[o,s.map(x=>x*65535/65534)]);const L=[...H.park,...(H.ypark||[])],it=oturt(H,L);let r;do r=it.next();while(!r.done);
   let egri=0;L.forEach((q,i)=>{assert.ok(Math.abs(r.value[i*3]-q[1])<.6);if(Math.hypot(r.value[i*3+1],r.value[i*3+2])>.03)egri++});assert.ok(egri>L.length*.2,`p${no}: ${egri}/${L.length} araç eğime yattı`)}});
