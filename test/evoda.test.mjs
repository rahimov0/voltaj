import test from 'node:test';import assert from 'node:assert/strict';
const depo=()=>{const m=new Map();return{getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}};
globalThis.self=globalThis;
const {evOda}=await import('../src/evoda.js');
test('oda kodu: kapanıp açılınca sürer, ikinci sekmede ayrılır, 12 saat sonra yenilenir',()=>{
  let t=1e12;const simdi=()=>t;globalThis.localStorage=depo();globalThis.sessionStorage=depo();
  const a=evOda('tv',null,simdi);a.depo.yaz('anahtar');assert.match(a.oda,/^[A-Z2-9]{6}$/);
  globalThis.sessionStorage=depo();const b=evOda('tv',null,simdi);assert.notEqual(b.oda,a.oda,'açık odanın kodu ikinci sekmeye verildi');b.birak();
  t+=1000;globalThis.sessionStorage=depo();const c=evOda('tv',null,simdi);assert.equal(c.oda,b.oda,'kapanan sekmenin odası sürmedi');c.depo.yaz('k2');c.birak();
  globalThis.sessionStorage=depo();const d=evOda('tv',null,simdi);assert.equal(d.depo.oku(),'k2','anahtar kayboldu');d.birak();
  t+=13*36e5;globalThis.sessionStorage=depo();const e=evOda('tv',null,simdi);assert.notEqual(e.oda,d.oda);e.birak();a.birak();
  assert.notEqual(evOda('tel',null,simdi).birak(),0);
});
