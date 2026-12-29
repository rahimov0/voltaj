// Uygulamanın açılış filmini oyunun en yüksek görüntü ayarıyla kare kare çizer.
// Önce kökte npm run build, dist/ klasörünü 8100 portunda yayınla. node cek.mjs <çekim> <çıktı klasörü> [kare]   (sonra birlestir.sh)
import {createRequire} from 'module';import fs from 'fs';const {chromium}=createRequire(process.env.PW||'/opt/node22/lib/node_modules/')('playwright');
const VUR=60/140,FPS=30; // müzik 140 vuruş: kesmeler vuruşa denk gelir, düşüş 16. vuruşta
// araç: [no, renk, ileri(m), sağ(m), nitro]; kam: u (0..1) → aracın önüne göre [ileri, sağ, yükseklik], bak: [ileri, sağ, yükseklik]
// 0, 1, 2 numaralı pistler en yüksek ayarla çizilir (yakın çekimler), ötekiler yalnız hafif motorda vardır (geniş çekimler)
export const CEKIM={
 a:{pist:0,s:1500,v:46,bas:0,vur:4,oto:[[23,0,0,-1.2,1]],nit:2,kam:u=>[-4.6-u*u*4.5,-2.6+u*1.2,.6+u*.4],bak:u=>[1.5,-1.2,.72],fov:44},
 b:{pist:7,s:4200,v:56,bas:4,vur:4,oto:[[24,1,0,-1.9,1],[23,0,4,1.9,0],[7,2,9,.6,0]],kam:u=>[-14+u*4,2.5-u*2,4.6-u*1.8],bak:u=>[14,0,.6],fov:52},
 c:{pist:1,s:1500,v:58,bas:8,vur:2,oto:[[24,2,0,0,0],[23,1,7,3.4,1]],kam:u=>[2.9-u*1.5,-2.7,.5],bak:u=>[.7,0,.55],fov:48},
 d:{pist:3,s:2960,v:60,bas:10,vur:2,oto:[[23,0,0,-3.4,1],[4,4,5,3,0],[7,2,9,.8,0],[24,5,16,-3,0],[3,1,24,3.4,1]],kam:u=>[-13+u*4,-1.5+u*2,5.6-u*2.6],bak:u=>[12,0,.4],fov:50},
 e:{pist:8,s:1300,v:58,bas:12,vur:1,oto:[[23,5,0,-.8,1],[24,1,8,2.6,0]],kam:u=>[-9+u*1.5,1.4-u*.8,2],bak:u=>[14,.4,1.8],fov:54},
 f:{pist:2,s:1000,v:66,bas:13,vur:1,oto:[[7,2,0,.4,1]],kam:u=>[-1.6+u*2.4,-3.4,.8],bak:u=>[.3,0,.6],fov:52},
 g:{pist:1,s:1500,v:50,bas:14,vur:1,oto:[[23,0,0,.6,0],[24,4,-9,-2.4,1]],kam:u=>[-5.4,2.8-u*1.2,.75],bak:u=>[.5,0,.7],fov:50,yaw:-.4,drift:1},
 h:{pist:0,s:900,v:62,bas:15,vur:1,oto:[[23,0,0,0,1],[24,1,-7,-3,1],[7,2,-8,3,1]],kam:u=>[11-u*8.4,0,.62],bak:u=>[-2,0,.66],fov:54}};
const [ad,yer,tek]=process.argv.slice(2),C=CEKIM[ad],f0=Math.round(C.bas*VUR*FPS),f1=Math.round((C.bas+C.vur)*VUR*FPS),n=f1-f0;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:360}});p.on('pageerror',e=>console.log('HATA',e.stack.slice(0,400)));
await p.goto('http://localhost:8100/?gfx=yuksek&dur&pist='+C.pist+'&mq=ws://localhost:8101');await p.waitForFunction(()=>window.V&&!document.getElementById('yuk'),0,{timeout:90000});
await p.evaluate(C=>{const w=V.world,S=V.sim;w.resize(1280,720,1);S.t=20;S.pads=[];S.cars.forEach((k,i)=>{const o=C.oto[i];if(!o){k.y-=900;k.ghost=9;return}Object.assign(k,{car:o[0],col:o[1],kap:0,rim:0,neon:0,nit:C.nit??1,name:''})});
 w.setCars(S.cars);window.adim=(t,dt,ciz,kam,bak)=>{const s=C.s+C.v*t;C.oto.forEach((o,i)=>{const k=S.cars[i],q=V.at(s+o[2],o[3]),z=Math.sin(t*31+i*9);Object.assign(k,{s:s+o[2],d:o[3],x:q.x,y:q.y+z*.006,z:q.z,ry:q.y,h:q.h+(i?0:C.yaw||0),yaw:i?0:C.yaw||0,v:C.v,vl:C.drift&&!i?9:0,drift:C.drift&&!i?1:0,air:false,dead:0,ghost:0,pitch:o[4]?-.012:0,roll:z*.004,bo:!!o[4],nitro:o[4]?1:0,boost:100,sk:C.drift&&!i?1:0,st:-(i?0:C.yaw||0)})});S.t+=dt;w.S=S;w.update(S,dt);if(!ciz)return;
  const P=a=>{const q=V.at(s+a[0],a[1]);return[q.x,q.y+a[2],q.z]},cam=V.views[0].cam,k=P(kam),l=P(bak);cam.position.set(...k);cam.fov=C.fov;cam.near=.08;cam.lookAt(...l);cam.updateProjectionMatrix();w.draw([{cam,rect:[0,0,1,1]}]);return document.getElementById('c').toDataURL('image/jpeg',.94)};
 for(let i=20;i>0;i--)adim(-i/30,1/30)},JSON.parse(JSON.stringify(C)));
for(let i=0;i<n;i++){const u=i/(n-1),ciz=!tek||i===Math.min(n-1,+tek),r=await p.evaluate(([t,dt,c,k,l])=>adim(t,dt,c,k,l),[i/FPS,1/FPS,ciz,C.kam(u),C.bak(u)]);
 if(r)fs.writeFileSync(`${yer}/${tek?'tek-'+ad:String(f0+i).padStart(4,'0')}.jpg`,Buffer.from(r.split(',')[1],'base64'))}
await b.close();console.log(ad,n);
