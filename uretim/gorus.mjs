// Gerçek yol pistlerinde (public/v/h/p3..p7.bin) yolun her yerinden hangi parçaların göründüğünü önceden hesaplar ve dosyaya yazar.
// Oyun görünmeyen parçayı hiç çizmez: dağın arkası, sokağın öbür yanı telefonu yormaz. node uretim/gorus.mjs 7   (dosya yeniden kurulunca tekrar çalıştır)
import {createRequire} from 'module';import fs from 'fs';const {chromium}=createRequire(process.env.PW||'/tmp/')('playwright');
import {TRACKS,setTrack,at,W,idx} from '../src/track.js';import {yanSatir} from '../src/yan.js';
const ADIM=24,ARA=8;
for(const no of process.argv.slice(2)){const ad='public/v/h/p'+no+'.bin',b=fs.readFileSync(ad),n=b.readUInt32LE(0),H=JSON.parse(b.subarray(4,4+n)),bas=4+n+(4-(4+n)%4)%4;
 let bitis=0,bas0=0,L0=0;const ti=TRACKS.findIndex(t=>t.dosya==='p'+no);setTrack(ti);const X=await import('../src/track.js'),T=X.T,Lt=X.N*X.DS,son=T.bitis?T.bitis+230:Lt,ilk=T.bitis?-60:0;// zemin uzakta da çizilir (oyun p.g parçalarını uzak sınırıyla eler): yoksa karşıdaki dağın yola yakın dilimi kaybolur
 for(const q of H.parc){delete q.g;if(!q.u&&!q.d&&!q.k&&/^(cim|orman|yamac|kayalik|cayir|avlu|kar|kaya|zemin|kum|toprak|tas$|asf$)/.test(H.tex[q.t].ad))q.g=1}
 const nS=Math.ceil(Lt/ADIM),nB=Math.ceil(H.parc.length/8),yS=yanSatir(H.yan||[]),nT=nS+yS.at(-1),pv=new Uint8Array(nT*nB),P=[];
 // kamera yolun ortasında, iki kenarında ve sıçrama ya da düşüşte olabileceği yükseklikte
 for(let s=ilk,k=0;s<son;s+=ARA,k++)for(const[d,h]of k&1?[[0,2.4],[-1,2.2],[1,2.2],[0,11]]:[[-.5,1.7],[.5,1.7],[-1,3.4],[1,3.4]]){const q=at((s+Lt)%Lt,d*(W[idx((s+Lt)%Lt)]-.5));P.push([Math.floor(((s+Lt)%Lt)/ADIM)%nS,q.x,q.y+h,q.z])}
 // yan sokaklar (src/yan.js): 24 metrelik satırlar ana yolunkilerin arkasına eklenir
 (H.yan||[]).forEach((q,k)=>{const n=(q.length-1)/5;for(let i=0;i<n;i+=3){const a=1+i*5,r=nS+yS[k]+Math.floor(i/6);P.push([r,q[a],q[a+1]+(i%2?2.6:2),q[a+2]]);if(i===0||i+3>=n)P.push([r,q[a],q[a+1]+3.4,q[a+2]])}});H.yanli=H.yan&&H.yan.length?1:0;
 const br=await chromium.launch(),t0=Date.now();let sira=0;
 await Promise.all([0,1,2].map(async is=>{const p=await(is?await chromium.launch():br).newPage();// üç tarayıcı işi paylaşır
 p.on('pageerror',e=>console.log('HATA',e.message));p.on('console',m=>console.log(m.text()));await p.route('**/*',r=>r.request().url().endsWith('.bin')?r.fulfill({body:b,contentType:'application/octet-stream'}):r.fulfill({body:'<canvas></canvas>',contentType:'text/html'}));await p.goto('http://localhost/');
 await p.evaluate(async([H,bas])=>{const buf=await(await fetch('/a.bin')).arrayBuffer(),c=document.querySelector('canvas'),Z=400;c.width=c.height=Z;const g=c.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(o));return o},pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,`#version 300 es
in vec3 p;in vec2 u;out vec2 v;uniform mat4 V;uniform vec3 O,S;uniform float K;void main(){v=u/K;gl_Position=V*vec4(p/32767.*S+O,1.);}`));g.attachShader(pr,sh(g.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform vec4 C;uniform sampler2D t;uniform float A;void main(){if(A>0.&&texture(t,v).r<.35)discard;o=C;}`));g.bindAttribLocation(pr,0,'p');g.bindAttribLocation(pr,1,'u');g.linkProgram(pr);g.useProgram(pr);const u=k=>g.getUniformLocation(pr,k),U={V:u('V'),O:u('O'),S:u('S'),C:u('C'),A:u('A'),K:u('K')};
  const BL=H.bl.map(b=>{const a=g.createBuffer(),i=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,a);g.bufferData(g.ARRAY_BUFFER,new Uint8Array(buf,bas+b.v[0],b.v[1]),g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,i);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint8Array(buf,bas+b.i[0],b.i[1]),g.STATIC_DRAW);return[a,i]});
  const TX=await Promise.all(H.tex.map(async t=>{if(!t.a)return null;const im=await createImageBitmap(new Blob([new Uint8Array(buf,bas+t.a[0],t.a[1])],{type:'image/jpeg'}),{imageOrientation:'flipY'}),x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D);return x}));
  g.enable(g.DEPTH_TEST);g.viewport(0,0,Z,Z);g.clearColor(0,0,0,0);g.uniform1f(U.K,H.uvK||1024);const uzak=H.uzak||1500,px=new Uint8Array(Z*Z*4),gr=new Uint32Array(px.buffer);
  const YON=[[1,0,0,0,1,0],[-1,0,0,0,1,0],[0,0,1,0,1,0],[0,0,-1,0,1,0],[0,-1,0,0,0,1],[0,1,0,0,0,1]];
  window.bakis=(L)=>L.map(([r,x,y,z])=>{const gorulen=new Set();for(const[fx,fy,fz,ux,uy,uz]of YON){const sx=fy*uz-fz*uy,sy=fz*ux-fx*uz,sz=fx*uy-fy*ux,n=.25,f=uzak*1.5,a=(f+n)/(n-f),b=2*f*n/(n-f),d=fx*x+fy*y+fz*z,m=[sx,ux,-a*0-fx*0,fx,sy,uy,0,fy,sz,uz,0,fz,-(sx*x+sy*y+sz*z),-(ux*x+uy*y+uz*z),0,-d];
    // satır 3 (derinlik): z' = -a*w + b , w = öne uzaklık
    m[2]=-a*fx;m[6]=-a*fy;m[10]=-a*fz;m[14]=a*d+b;g.uniformMatrix4fv(U.V,false,m);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
    const D=[[fx+sx,fy+sy,fz+sz],[fx-sx,fy-sy,fz-sz],[fx+ux,fy+uy,fz+uz],[fx-ux,fy-uy,fz-uz]];let zB=-1,bB=-1,ts=-2;
    // önce dolu parçalar, sonra yapraklılar: ağacın arkasındaki dağ görünür sayılır, yaprakların arasında gökyüzü deliği açılmaz
    for(const yap of[0,1]){for(let i=0;i<H.parc.length;i++){const q=H.parc[i],b=q.bb;if(q.d||(q.a&&TX[q.t]?1:0)!==yap)continue;const dx=Math.max(b[0]-x,0,x-b[3]),dz=Math.max(b[2]-z,0,z-b[5]),dd=Math.hypot(dx,dz);if(dd>(q.u||q.g?uzak:q.k?240:2400))continue;let ic=1;for(const e of D)if(e[0]*((e[0]>0?b[3]:b[0])-x)+e[1]*((e[1]>0?b[4]:b[1])-y)+e[2]*((e[2]>0?b[5]:b[2])-z)<0){ic=0;break}if(!ic)continue;
     if(q.b!==bB){bB=q.b;g.bindBuffer(g.ARRAY_BUFFER,BL[bB][0]);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,BL[bB][1]);g.vertexAttribPointer(0,3,g.SHORT,false,16,0);g.vertexAttribPointer(1,2,g.SHORT,false,16,8);g.enableVertexAttribArray(0);g.enableVertexAttribArray(1)}
     if(q.z!==zB){zB=q.z;g.uniform3fv(U.O,H.bolge[zB][0]);g.uniform3fv(U.S,H.bolge[zB][1])}const T=TX[q.t]&&q.a?q.t:-1;if(T!==ts){ts=T;g.uniform1f(U.A,T<0?0:1);if(T>=0)g.bindTexture(g.TEXTURE_2D,TX[T])}
     g.uniform4f(U.C,((i+1)&255)/255,((i+1)>>8)/255,0,1);g.drawElements(g.TRIANGLES,q.n,g.UNSIGNED_SHORT,q.o*2)}
    g.readPixels(0,0,Z,Z,g.RGBA,g.UNSIGNED_BYTE,px);let o=0;for(let i=0;i<gr.length;i++)if(gr[i]!==o){o=gr[i];const k=o&65535;if(k)gorulen.add(k-1)}}}return[r,[...gorulen]]});},[H,bas]);
 for(let i;(i=sira)<P.length;){sira+=40;const R=await p.evaluate(L=>bakis(L),P.slice(i,i+40));for(const[r,g]of R)for(const e of[-1,0,1]){let q=(r+e+nS)%nS;if(r>=nS){q=r+e;const k=yS.findIndex((v,j)=>r-nS<yS[j+1]);if(q<nS+yS[k]||q>=nS+yS[k+1])continue}for(const k of g)pv[q*nB+(k>>3)]|=1<<(k&7)}if(i===0)console.log('ilk 40 nokta',((Date.now()-t0)/1000).toFixed(1),'sn, toplam',P.length)}
 await p.context().browser().close()}));
 // yola serilen parçalar ve yakın küçük eşya her zaman açık (oyun onları uzaklığına göre eler); yarışın geçmediği satırlar da açık
 let say=0,top=0;for(let r=0;r<nT;r++){let bos=1;for(let j=0;j<nB;j++)if(pv[r*nB+j]){bos=0;break}H.parc.forEach((q,k)=>{if(bos||q.d||q.k)pv[r*nB+(k>>3)]|=1<<(k&7);else{top+=q.n/3;if(pv[r*nB+(k>>3)]&(1<<(k&7)))say+=q.n/3}})}
 // eski görüş tablosu varsa atılır, yenisi sona eklenir
 let veri=b.subarray(bas);if(H.pvs)veri=veri.subarray(0,H.pvs[0]);H.pvs=[veri.length,pv.length];H.nS=nS;H.nB=nB;H.adim=ADIM;const j=Buffer.from(JSON.stringify(H)),u=Buffer.alloc(4);u.writeUInt32LE(j.length);const ek=Buffer.alloc((4-(4+j.length)%4)%4);fs.writeFileSync(ad,Buffer.concat([u,j,ek,veri,Buffer.from(pv),Buffer.alloc((4-pv.length%4)%4)]));
 console.log(ad,'görünen üçgen payı',(say/top).toFixed(3),'tablo',(pv.length/1e3).toFixed(0),'KB',((Date.now()-t0)/1000).toFixed(0),'sn')}
