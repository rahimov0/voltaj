// Lobideki pist resimleri (public/v/o). Önce npm run build, sonra dist/ klasörünü 8100 portunda yayınla. node uretim/onizleme.mjs istanbul 3 2960 4.6 2 -.02 .6
// sıra: ad, pist no, yolun metresi, kamera yüksekliği, sağa kayma, bakış açısı, aşağı bakış
import {createRequire} from 'module';import fs from 'fs';const {chromium}=createRequire(process.env.PW||import.meta.url)('playwright');
const [id,pist,s0,h,d,yan,asa]=process.argv.slice(2);const s=+s0;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:360}});p.on('pageerror',e=>console.log('HATA',e.stack.slice(0,500)));await p.route(/googleapis|gstatic/,r=>r.abort());
await p.goto('http://localhost:8100/?gfx=hafif&dur&pist='+pist+'&mq=ws://localhost:8101');await p.waitForFunction(()=>window.V&&!document.getElementById('yuk'),0,{timeout:60000});
const r=await p.evaluate(async a=>{const w=V.world,c=document.getElementById('c'),cam=V.views[0].cam,S=V.sim;w.resize(1440,810,1);
 // araçları kameranın önüne diz
 [9,15,24,33,46,60].forEach((g,i)=>{const k=S.cars[i],q=V.at(a.s+g,[-3.4,2.6,-1,4.4,-4,1.5][i]);Object.assign(k,{x:q.x,y:q.y,z:q.z,ry:q.y,h:q.h+[.02,-.03,.02,0,0,0][i],s:a.s+g,v:52,vl:0,air:false,dead:0,ghost:0,pitch:0,roll:0,bo:i===1})});for(let i=6;i<S.cars.length;i++)S.cars[i].y-=500;
 w.S=S;for(let i=0;i<4;i++)w.update(S,.016);const P=V.at(a.s,a.d),A=V.at(a.s,0);cam.position.set(P.x,P.y+a.h,P.z);cam.fov=52;const t=Math.atan2(A.tx,A.tz)+a.yan;cam.lookAt(P.x+Math.sin(t)*20,P.y+a.h-a.asa,P.z+Math.cos(t)*20);w.draw([{cam,rect:[0,0,1,1]}]);const K=document.createElement('canvas');K.width=720;K.height=360;const g=K.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,45,1440,720,0,0,720,360);return K.toDataURL('image/jpeg',.82)},{s,h:+h,d:+d,yan:+yan,asa:+asa});
fs.writeFileSync('public/v/o/'+id+'.jpg',Buffer.from(r.split(',')[1],'base64'));await b.close();
