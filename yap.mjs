// npm run build: public/ içindeki sabit dosyaları ve src/ kodunu dist/ klasörüne hazırlar.
// Her dosyanın adresine içeriğinin özeti eklenir (?s=…): dosya değişince tarayıcı yenisini alır, değişmeyince önbellektekini kullanır. Elle sürüm yazılmaz.
import {build} from 'esbuild';import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';import {gzipSync} from 'node:zlib';import {fileURLToPath} from 'node:url';import {paketle,aracAyir} from './uretim/paket.mjs';
const KOK=path.dirname(fileURLToPath(import.meta.url)),P=(...a)=>path.join(KOK,...a),C=P('dist'),ozet=b=>createHash('sha256').update(b).digest('hex').slice(0,10);
fs.rmSync(C,{recursive:true,force:true});fs.cpSync(P('public'),C,{recursive:true});
for(const k of['a','a0']){const K=P('dist/v',k);fs.mkdirSync(K);aracAyir(fs.readFileSync(P('dist/v','araclar'+k.slice(1)+'.bin'))).forEach((b,i)=>fs.writeFileSync(path.join(K,i+'.bin'),b))}
// v/ içindeki her dosya: [özet, küçük kopyanın boyu, küçük kopyanın özeti, aslının boyu]. Barındırma .bin dosyalarını sıkıştırmadığı için kopyayı (.binz) biz koyarız; pistler ayrıca paketlenir (uretim/paket.mjs)
const S={};const gez=(d,o='')=>{for(const e of fs.readdirSync(d,{withFileTypes:true}))if(e.isDirectory())gez(path.join(d,e.name),o+e.name+'/');else{const b=fs.readFileSync(path.join(d,e.name)),x=S[o+e.name]=[ozet(b)];if(e.name.endsWith('.bin')){const g=gzipSync(/^h\/p\d/.test(o+e.name)?paketle(b):b,{level:9}),z=g.length<b.length*.85;if(z)fs.writeFileSync(path.join(d,e.name+'z'),g);x.push(z?g.length:0,z?ozet(g):'',b.length)}}};gez(path.join(C,'v'));
const ortak={bundle:true,minify:true,outdir:C,logLevel:'warning',define:{VOLTAJ_SURUM:JSON.stringify(S)}};
await build({...ortak,entryPoints:[P('src/tv.js')],target:'chrome51'});await build({...ortak,entryPoints:[P('src/kol.js')],target:['chrome68','safari15']});
for(const h of['index.html','kol.html']){const f=path.join(C,h);let n=0;const t=fs.readFileSync(f,'utf8').replace(/(src=")(tv|kol|ayar)\.js"/g,(_,a,b)=>{n++;return`${a}${b}.js?s=${ozet(fs.readFileSync(path.join(C,b+'.js')))}"`});if(n!==2)throw Error(h+': betik adresi bulunamadı');fs.writeFileSync(f,t)}
const kb=f=>Math.round(fs.statSync(path.join(C,f)).size/1024)+' KB';console.log('dist hazır: tv.js '+kb('tv.js')+', kol.js '+kb('kol.js')+', '+Object.keys(S).length+' oyun dosyası');
