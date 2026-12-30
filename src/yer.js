// Asfalt pistlerde yolun üstüne serilen gerçek yer parçaları: su birikintisi, bozuk asfalt, kum, kasis, köprü derzi, trafik konisi.
// Şekli pist verisinden (track.js) çalışırken kurulur; iki çizim motoru da aynı köşeleri kullanır.
import {T as TR,W,at,idx} from './track.js';
const B=1024,H2=B/2;let atlas=null;
// atlas: üstte bozuk asfalt şeridi (yatayda tekrarlar), ortada su, kum, kasis, derz, en altta bozuk toprak şeridi
export function yerAtlas(){if(atlas)return atlas;const c=document.createElement('canvas');c.width=c.height=B;const g=c.getContext('2d');let a=11;const R=()=>(a=a*16807%2147483647)/2147483647,rr=(x,y)=>x+R()*(y-x);
 // bozuk asfalt: yamalar, çatlaklar, çukurlar. Kenarları saydam
 for(let i=0;i<16;i++){const x=rr(0,B),y=rr(40,H2-110),w=rr(70,200),h=rr(50,130);const s=rr(.16,.30),e=[...Array(16)].map(()=>rr(-5,5)),P=[[0,0],[.25,0],[.5,0],[.75,0],[1,0],[1,.33],[1,.66],[1,1],[.75,1],[.5,1],[.25,1],[0,1],[0,.66],[0,.33]];/* eski kesik yaması: kenarı düz değil, zift dikişli */for(const o of[-B,0,B]){g.beginPath();P.forEach(([u,v],i)=>g.lineTo(x+o+u*w+e[i],y+v*h+e[(i*7+3)%16]));g.closePath();g.fillStyle=`rgba(34,34,36,${s})`;g.fill();g.strokeStyle='rgba(20,20,21,.34)';g.lineWidth=2.4;g.stroke()}}
 const yama=(x,y,r,f,k)=>{g.beginPath();for(let i=0;i<=22;i++){const t=i/22*6.2832,q=r*(.75+.25*Math.sin(t*3+k)+.12*Math.sin(t*7+k*2));g.lineTo(x+Math.cos(t)*q*1.25,y+Math.sin(t)*q)}g.fillStyle=f;g.fill()};
 for(let i=0;i<34;i++){const x=rr(0,B),y=rr(50,H2-50),r=rr(12,40),k=R()*9;for(const o of[-B,0,B]){for(let j=0;j<5;j++)yama(x+o,y,r*(1.34-j*.08),'rgba(30,29,28,.10)',k);/* kenarı yumuşak çukur */yama(x+o+1,y+1,r*.96,'rgba(24,23,22,.5)',k);yama(x+o+r*.16,y+r*.18,r*.6,'rgba(74,69,62,.42)',k+1)}}
 g.lineCap='round';for(let i=0;i<70;i++){let x=rr(0,B),y=rr(20,H2-20),d=rr(0,6.3);const P=[[x,y]];for(let j=0;j<12;j++){d+=rr(-.7,.7);x+=Math.cos(d)*14;y=Math.max(8,Math.min(H2-8,y+Math.sin(d)*14));P.push([x,y])}for(const o of[-B,0,B]){g.beginPath();P.forEach((p,j)=>j?g.lineTo(p[0]+o,p[1]):g.moveTo(p[0]+o,p[1]));g.strokeStyle='rgba(26,26,27,.55)';g.lineWidth=rr(1,2.8);g.stroke()}}
 for(let i=0;i<900;i++){const v=rr(56,126)|0;g.fillStyle=`rgba(${v},${v-3},${v-9},.55)`;g.fillRect(rr(0,B),rr(20,H2-20),rr(2,6),rr(2,5))}
 {const m=g.createLinearGradient(0,0,0,H2);m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(.12,'rgba(0,0,0,0)');m.addColorStop(.88,'rgba(0,0,0,0)');m.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=m;g.fillRect(0,0,B,H2);g.globalCompositeOperation='source-over'}
 // bozuk toprak: tekerlek izi, çukur ve taş; en alttaki çeyrek şerit, yatayda tekrarlar
 {const Y=H2+256,h=256;for(const[y0,w]of[[.3,20],[.36,9],[.66,20],[.72,9]])for(let q=0;q<3;q++){g.beginPath();for(let x=-20;x<=B+20;x+=16)g.lineTo(x,Y+h*y0+7*Math.sin(x/B*6.2832*(2+q)+q*2+y0*9));g.strokeStyle=`rgba(${74-q*8},${50-q*6},${28-q*3},.2)`;g.lineWidth=w-q*4;g.stroke()}
  for(let i=0;i<30;i++){const x=rr(0,B),y=Y+rr(40,h-40),r=rr(7,22),k=R()*9;for(const o of[-B,0,B]){yama(x+o,y,r*1.3,'rgba(226,200,160,.3)',k);yama(x+o+1,y+1,r,'rgba(82,57,34,.42)',k);yama(x+o+r*.2,y+r*.2,r*.6,'rgba(120,88,56,.4)',k+1)}}
  for(let i=0;i<420;i++){const v=rr(110,205)|0,x=rr(4,B-8),y=Y+rr(22,h-22),q=rr(1.5,5);g.fillStyle='rgba(50,34,20,.4)';g.fillRect(x+1,y+1.5,q,q*.8);g.fillStyle=`rgba(${v},${v*.86|0},${v*.68|0},.9)`;g.fillRect(x,y,q,q*.7)}
  g.globalCompositeOperation='destination-out';for(const[a,b]of[[Y,Y+34],[Y+h,Y+h-34]]){const m=g.createLinearGradient(0,a,0,b);m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=m;g.fillRect(0,Math.min(a,b),B,34)}g.globalCompositeOperation='source-over'}
 // yuvarlak lekeler: 0 su, 1 kum
 const leke=(x0,f)=>{const n=256,d=g.createImageData(n,n),ds=[];for(let i=0;i<7;i++)ds.push([rr(-.42,.42),rr(-.42,.42),rr(.3,.52)]);ds.push([0,0,.6]);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=(x+.5)/128-1,v=(y+.5)/128-1;let q=0;for(const e of ds){const l=((u-e[0])**2+(v-e[1])**2)/e[2]**2;q+=Math.exp(-l*2.2)}const w=Math.max(0,1-Math.hypot(u,v)**6);f(d.data,(y*n+x)*4,q*w,u,v)}g.putImageData(d,x0,H2)};
 const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 leke(0,(d,i,q)=>{const s=sm(.42,.5,q),w=sm(.24,.44,q);d[i]=20+10*(1-s);d[i+1]=25+8*(1-s);d[i+2]=32+4*(1-s);d[i+3]=255*Math.max(w*.62,s*.93)});
 leke(256,(d,i,q,u,v)=>{const n=R(),z=Math.sin(u*22+Math.sin(v*5)*2.4)*.5+.5,s=sm(.2,.75,q+n*.18+z*.08);d[i]=176+z*26+n*16;d[i+1]=150+z*24+n*14;d[i+2]=106+z*20+n*12;d[i+3]=255*s*.95});
 // yağ: koyu kahve leke, kenarında ince gökkuşağı
 {const c2=document.createElement('canvas');c2.width=c2.height=256;const im=g.getImageData(0,H2,256,256);leke(0,(d,i,q,u,v)=>{const s=sm(.4,.54,q),w=sm(.22,.42,q),h=q*9+Math.sin(u*5+v*3)*1.2,k=(1-s)*w*.8+.1*s;d[i]=18+k*70*(.5+.5*Math.sin(h));d[i+1]=15+k*60*(.5+.5*Math.sin(h+2.1));d[i+2]=14+k*84*(.5+.5*Math.sin(h+4.2));d[i+3]=255*Math.max(w*.5,s*.84)});c2.getContext('2d').drawImage(c,0,H2,256,256,0,0,256,256);g.putImageData(im,0,H2);g.clearRect(512,H2+128,128,128);g.drawImage(c2,512,H2+128,128,128)}
 // kasis: sarı siyah kauçuk
 g.fillStyle='#1b1b1c';g.fillRect(512,H2,256,128);g.fillStyle='#e0ab17';for(let i=0;i<4;i++)g.fillRect(512+i*64,H2,32,128);for(let i=0;i<500;i++){g.fillStyle=R()<.5?'rgba(0,0,0,.22)':'rgba(255,255,255,.1)';g.fillRect(512+R()*256,H2+R()*128,rr(2,9),2)}
 // derz: çelik tarak
 g.fillStyle='#57595b';g.fillRect(768,H2,256,128);g.fillStyle='#121314';for(let i=0;i<32;i++)g.fillRect(768+i*8,H2+(i&1?34:52),5,42);g.fillStyle='#8b8d8e';g.fillRect(768,H2,256,9);g.fillRect(768,H2+119,256,9);for(let i=0;i<200;i++){g.fillStyle='rgba(95,58,32,.3)';g.fillRect(768+R()*256,H2+R()*128,rr(2,12),2)}
 return atlas=c}
// köşe: x y z u v parlaklık su. 28 bayt
export function yerKur(){const P=[],I=[],su=[],K=P=>P.length/7;
 const ag=(s0,s1,ns,d0,d1,nd,h,uv,k,isl,L)=>{const b=K(P);for(let i=0;i<=ns;i++)for(let j=0;j<=nd;j++){const s=s0+(s1-s0)*i/ns,d=d0+(d1-d0)*j/nd,p=at(s,d),q=uv(i/ns,j/nd,s,d);P.push(p.x,p.y+h(i/ns,d),p.z,q[0],1-q[1],k,isl)}for(let i=0;i<ns;i++)for(let j=0;j<nd;j++){const o=b+i*(nd+1)+j;L.push(o,o+1,o+nd+1,o+1,o+nd+2,o+nd+1)}};
 const pc=(u,v,x,y,w,h)=>[(x+3+u*(w-6))/B,(y+3+v*(h-6))/B],n0=(s,a,b)=>{const w=W[idx(s)];return[Math.max(a===undefined?-w:a,-w),Math.min(b===undefined?w:b,w)]};
 if(!TR.toprak&&!TR.kar){for(const[a,b,,x,y]of TR.engebe||[]){const[l,r]=n0(a,x,y),m=Math.ceil((b-a)/2),tz=TR.id!=='dubai'&&TR.id!=='misir'&&(TR.tozlu||[]).some(([p,q])=>a>p-40&&b<q+40);ag(a-1,b+1,m,l,r,4,()=>.03,tz?(u,v,s)=>[(s-a)/26+a*.13,(H2+256+(v*.96+.02)*256)/B]:(u,v,s)=>[(s-a)/22+a*.13,((v*.98+.01)*H2)/B],1,0,I)}
  for(const o of TR.hazards)if(o.k==='su'||o.k==='kum'||o.k==='yag'){const r=o.r*1.12,x=o.k==='su'?0:256,yg=o.k==='yag';ag(o.s-r,o.s+r,4,o.d-r,o.d+r,4,()=>.045,(u,v)=>yg?pc(u,v,512,H2+128,128,128):pc(u,v,x,H2,256,256),1,o.k==='su'?1:yg?.4:0,o.k==='su'?su:I)}
  for(const[s,h,z]of TR.kasis||[]){const[l,r]=n0(s),e=z?.45:.55;ag(s-e,s+e,6,l,r,6,u=>.02+h*Math.sin(u*Math.PI),(u,v,q,d)=>[((z?768:512)+4+v*248)/B,(H2+4+u*120)/B],1,0,I)}}
 return{P:new Float32Array(P),I:new Uint16Array(I),S:new Uint16Array(su)}}
// trafik konisi: x y z, normal, renk
export function koni(){const P=[],I=[],hk=(y0,r0,y1,r1,c)=>{const b=P.length/9,n=14;for(let i=0;i<=n;i++){const a=i/n*6.2832,x=Math.cos(a),z=Math.sin(a),e=(r0-r1)/Math.max(.05,y1-y0);P.push(x*r0,y0,z*r0,x,e,z,...c,x*r1,y1,z*r1,x,e,z,...c)}for(let i=0;i<n;i++){const o=b+i*2;I.push(o,o+1,o+2,o+1,o+3,o+2)}},T=[.95,.22,.04],Bz=[.9,.9,.88],S=[.06,.06,.065];
 const b=P.length/9;for(const[x,z]of[[-.27,-.27],[.27,-.27],[.27,.27],[-.27,.27]])P.push(x,.05,z,0,1,0,...S);I.push(b,b+2,b+1,b,b+3,b+2);hk(0,.38,.05,.38,S);hk(.05,.21,.27,.155,T);hk(.27,.155,.43,.115,Bz);hk(.43,.115,.54,.088,T);hk(.54,.088,.63,.066,Bz);hk(.63,.066,.78,.03,T);const t=P.length/9;hk(.779,.03,.78,.001,T);return{P:new Float32Array(P),I:new Uint16Array(I)}}
