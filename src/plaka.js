// Plakalar. Modeldeki piksel harfler uzaktan bir noktadan küçük kalıp bozuluyordu: onlar silinir, yerine küçültülmüş kopyası (mipmap) olan resim yapıştırılır.
// Böylece yazı her uzaklıkta okunur ve oyuncu kendi plakasını yazabilir. Yerler modelden ölçülür: uretim/plaka.mjs
import * as T from 'three';import {PYER} from './plakayer.js';
// aracın kendi plakası, CARS sırasıyla
export const PYAZI=['34 KOR 101','34 BOZ 304','34 KAL 431','34 SIM 140','34 CIT 401','34 TUL 310','34 BAL 103','34 MET 413','34 VOL 410','34 VEZ 114','34 FIN 340','34 SAL 134','34 DAG 012','34 HAR 013','34 CEK 014','34 YAY 015','34 DEV 016','10-VT-006','10-VT-007','10-VT-024','10-VT-469','10-VT-332','34 KNT 131','10-XZ-001','10-AL-024','10-QR-012'];
export const P_EN=10;// en çok harf
// oyuncunun yazdığı: büyük harf, rakam, boşluk, tire. Ağdan geleni de bu süzer. yaz: yazarken sondaki boşluk durur
export const plakaTemiz=(s,yaz)=>{const t=(typeof s==='string'?s.slice(0,60):'').replace(/i/g,'İ').toUpperCase().replace(/[^A-Z0-9ÇĞİÖŞÜƏ -]/g,'').replace(/ +/g,' ').replace(/^ /,'').slice(0,P_EN);return yaz?t:t.trim()};
export const plakaYazi=(car,s)=>plakaTemiz(s)||PYAZI[car]||'';
// resmi (x,y) köşesine w×h çizer; pay: kenarda bırakılan taşma, komşu plakanın rengi karışmasın
export function plakaCiz(g,x,y,w,h,t,pay=0){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#e6e6e2';g.fillRect(x,y,w,h);x+=pay;y+=pay;w-=pay*2;h-=pay*2;const m=w*.075;g.fillStyle='#1e42be';g.fillRect(x-pay,y-pay,m+pay,h+pay*2);
 g.fillStyle=g.strokeStyle='#0c0c0f';g.font='700 '+h*.86+'px "Arial Narrow","Roboto Condensed","Helvetica Neue",Arial,sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';g.lineWidth=h*.035;const en=w-m,k=Math.min(1.12,en*.93/Math.max(1,g.measureText(t).width));g.translate(x+m+en/2,y+h*.5+h*.86*.358);g.scale(k,1);g.fillText(t,0,0);g.strokeText(t,0,0);g.restore()}
// iki yüzün köşeleri: [konum, doku yeri]. Önden bakınca yazı soldan sağa akar
const PAY=.004;
export const plakaKose=i=>(PYER[i]||[]).map(([s,x0,x1,y0,y1,za,zu])=>{const a=s>0?x0:x1,b=s>0?x1:x0;return{s,k:[[a,y0,za+s*PAY,0,0],[b,y0,za+s*PAY,1,0],[b,y1,zu+s*PAY,1,1],[a,y1,zu+s*PAY,0,1]]}});
// modeldeki eski harfler: levhanın hemen üstündeki koyu üçgenler bir noktaya toplanır, çizilmez. al(v)→[x,y,z], koyu(v)
export function harfSil(i,I,n,al,koyu){const L=PYER[i]||[];let k=0;if(!L.length)return 0;for(let q=0;q<n;q+=3){if(!koyu(I[q]))continue;for(const[s,x0,x1,y0,y1,za,zu]of L){let ic=1;for(let j=0;j<3&&ic;j++){const[x,y,z]=al(I[q+j]);ic=x>x0-.003&&x<x1+.003&&y>y0-.003&&y<y1+.003&&Math.abs(z-za-(zu-za)*(y-y0)/(y1-y0))<.012}if(ic){I[q+1]=I[q+2]=I[q];k++;break}}}return k}
// ——— tam motor ve garaj (three)
const GEO=[];
export function plakaGeo(i){if(GEO[i]!==undefined)return GEO[i];const L=plakaKose(i);if(!L.length)return GEO[i]=null;const p=[],n=[],u=[],x=[];for(const{s,k}of L){const b=p.length/3;for(const q of k){p.push(q[0],q[1],q[2]);n.push(0,0,s);u.push(q[3],q[4])}x.push(b,b+1,b+2,b,b+2,b+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(x);return GEO[i]=g}
const DOKU=new Map();
export function plakaDoku(t){let d=DOKU.get(t);if(d)DOKU.delete(t);else{const c=document.createElement('canvas');c.width=512;c.height=128;plakaCiz(c.getContext('2d'),0,0,512,128,t);d=new T.CanvasTexture(c);d.colorSpace=T.SRGBColorSpace;d.anisotropy=8}DOKU.set(t,d);/* yazarken her harfte yenisi yapılır: eskiler bırakılır */if(DOKU.size>40){const[k,e]=DOKU.entries().next().value;DOKU.delete(k);e.dispose()}return d}
// ——— hafif motor: bütün plakalar tek resimde, 4×16 göz
export const GOZ=[4,16,256,64];
export class PlakaResim{constructor(){const c=this.c=document.createElement('canvas');c.width=c.height=1024;this.g=c.getContext('2d');this.y=new Map();this.yeni=0;this.no=0}
 // yazının gözü: [u, v, en, boy]. Yer kalmazsa en eski gözün üstüne yazılır
 yer(t){let i=this.y.get(t);if(i===undefined){i=this.no++%64;for(const[k,v]of this.y)if(v===i)this.y.delete(k);this.y.set(t,i);plakaCiz(this.g,i%4*256,(i>>2)*64,256,64,t,3);this.yeni=1}return[(i%4*256+3)/1024,((i>>2)*64+61)/1024,250/1024,-58/1024]}}
