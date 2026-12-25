import test from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {izin,sunucu} from '../sunucu/jeton.mjs';

const C={mqttGizli:'m'.repeat(32),turnGizli:'t'.repeat(32),siteler:['https://oyun.test'],turn:['turn:x:3478'],stun:'stun:x:3478',sure:3600,sinir:3};
const K='voltaj/v3/'+'ab'.repeat(16),ID='ABCDEFGH23456789';

test('izin yalnız istenen odayı açar, imzalı ve sürelidir',()=>{
  const o=izin({konu:K,rol:'tel',id:ID},C,1e12),[a,b,s]=o.pass.split('.'),p=JSON.parse(Buffer.from(b,'base64url'));
  assert.equal(createHmac('sha256',C.mqttGizli).update(a+'.'+b).digest('base64url'),s);
  assert.equal(p.exp,1e9+3600);
  assert.deepEqual(p.acl.map(x=>x.action+' '+x.topic),['subscribe '+K+'/p/'+ID,'publish '+K+'/h']);
  const t=o.ice[1];
  assert.equal(createHmac('sha1',C.turnGizli).update(t.username).digest('base64'),t.credential);
});

test('joker konu, yanlış rol ya da kimlik izin alamaz',()=>{
  for(const q of [{konu:'#',rol:'ev'},{konu:K+'/#',rol:'ev'},{konu:K,rol:'tel',id:'+'},{konu:K,rol:'yonetici'},{}])assert.equal(izin(q,C),null);
});

test('yabancı site izin alamaz, çok sık isteyen durdurulur',async()=>{
  const s=sunucu(C);await new Promise(r=>s.listen(0,r));
  const u=`http://localhost:${s.address().port}/jeton?konu=${encodeURIComponent(K)}&rol=ev`;
  const g=async o=>(await fetch(u,{headers:{origin:o}})).status;
  assert.equal(await g('https://kotu.test'),403);
  const son=[];for(let i=0;i<4;i++)son.push(await g(C.siteler[0]));
  assert.deepEqual(son,[200,200,200,429]);
  s.closeAllConnections();s.close();
});
