// ../dist (npm run build) klasörünü uygulamanın içine girecek www/ klasörüne çevirir.
//  - Küçük kopyası (.binz) olan .bin dosyaları atılır: oyun önce küçük kopyayı açar, uygulamada ikisi birden yer kaplamasın.
//  - TV sayfası (index.html, tv.js) girmez, uygulama doğrudan kol.html ile açılır.
//  - kabuk.js sayfanın ilk betiği olur (titreşim, davet linki).
//  - uyg/ uygulamanın kendi arayüzüdür: stil başlığın sonuna, betik oyun kodundan sonraya eklenir.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const K=path.dirname(fileURLToPath(import.meta.url)),D=path.join(K,'../dist'),W=path.join(K,'www');
if(!fs.existsSync(path.join(D,'kol.html')))throw Error('dist yok: önce üst klasörde npm ci && npm run build');
fs.rmSync(W,{recursive:true,force:true});fs.cpSync(D,W,{recursive:true});
let atilan=0,boy=0;
const gez=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,e.name);if(e.isDirectory())gez(f);else if(f.endsWith('.bin')&&fs.existsSync(f+'z')){atilan++;fs.rmSync(f)}else boy+=fs.statSync(f).size}};
fs.rmSync(path.join(W,'tv.js'),{force:true});gez(W);
fs.writeFileSync(path.join(W,'index.html'),'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>VOLTAJ</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>html{background:#0e1012}</style><script>location.replace("kol.html"+location.hash)</script></head><body></body></html>');
const ek=['kabuk.js'];
for(const f of ek)fs.copyFileSync(path.join(K,f),path.join(W,f));
fs.cpSync(path.join(K,'uyg'),path.join(W,'uyg'),{recursive:true});fs.renameSync(path.join(W,'uyg/uyg.css'),path.join(W,'uyg.css'));fs.renameSync(path.join(W,'uyg/uyg.js'),path.join(W,'uyg.js'));
const h=path.join(W,'kol.html'),t=fs.readFileSync(h,'utf8'),i=t.indexOf('<script');
if(i<0||!/src="kol\.js/.test(t))throw Error('kol.html beklenen gibi değil');
const s=(t.slice(0,i)+ek.map(f=>`<script src="${f}"></script>`).join('')+t.slice(i)).replace('</head>',()=>'<link rel="stylesheet" href="uyg.css"></head>').replace(/<body[^>]*>/,m=>m+'<script src="uyg/film.js"></script>').replace('</body>',()=>'<script src="uyg.js"></script></body>');
if(!s.includes('uyg.css')||!s.includes('uyg/film.js')||!s.includes('uyg.js"'))throw Error('uygulama arayüzü eklenemedi');
fs.writeFileSync(h,s);
console.log(`www hazır: ${Math.round(boy/1048576)} MB, ${atilan} büyük kopya atıldı`);
