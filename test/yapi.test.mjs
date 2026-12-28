import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {paketle} from '../uretim/paket.mjs';
import {execFileSync} from 'node:child_process';

const KOK=new URL('../',import.meta.url),oku=(f,k)=>fs.readFileSync(new URL(f,KOK),k),var_=f=>fs.existsSync(new URL(f,KOK));
const ozet=b=>createHash('sha256').update(b).digest('hex').slice(0,10);
execFileSync(process.execPath,['yap.mjs'],{cwd:KOK,stdio:'pipe'});

test('package.json ile package-lock.json aynı paketi anlatır',()=>{
  const p=JSON.parse(oku('package.json')),k=JSON.parse(oku('package-lock.json'));
  assert.equal(k.name,p.name);assert.equal(k.version,p.version);assert.deepEqual(k.packages[''].dependencies,p.dependencies);
});

test('sayfaların çağırdığı her dosya dist içinde ve sürüm özeti doğru',()=>{
  for(const s of ['index.html','kol.html']){
    const L=[...oku('dist/'+s,'utf8').matchAll(/<(?:script|img|link)[^>]*(?:src|href)="(?!https?:|data:)([^"]+)"/g)].map(m=>m[1]);
    assert.ok(L.length>=2);
    for(const u of L){const [f,q]=u.split('?s=');assert.ok(var_('dist/'+f),s+' eksik dosya istiyor: '+f);if(q)assert.equal(ozet(oku('dist/'+f)),q,f)}
  }
});

test('oyun dosyalarının özeti koda gömülü, sıkıştırılmış kopyalar aslıyla aynı',()=>{
  const tv=oku('dist/tv.js','utf8'),kol=oku('dist/kol.js','utf8');let z=0;
  for(const f of fs.readdirSync(new URL('dist/v/',KOK),{recursive:true}).map(x=>x.replaceAll('\\','/'))){
    const y='dist/v/'+f;if(fs.statSync(new URL(y,KOK)).isDirectory())continue;
    if(f.endsWith('.binz')){z++;const a=oku(y.slice(0,-1));assert.ok(gunzipSync(oku(y)).equals(/\/h\/p\d/.test(y)?paketle(a):a),f);continue}
    const h=ozet(oku(y));assert.ok(tv.includes(h)&&kol.includes(h),f+' özeti kodda yok');
  }
  assert.ok(z>0);
});

test('yayınlanan dosyalarda anahtar ya da parola yok',()=>{
  const a=oku('dist/ayar.js','utf8').replace(/\/\/ .*$/gm,'');
  assert.ok(!/credential|password|secret|username/i.test(a));
  for(const f of ['sunucu/.env','.env'])assert.ok(!execFileSync('git',['ls-files',f],{cwd:KOK}).length,f+' depoya eklenmiş');
});
