import test from 'node:test';import assert from 'node:assert/strict';
import {CARS} from '../src/sim.js';import {Gorunum,RENK} from '../src/gorunum.js';
const bellek=(o={})=>({o,get:k=>o[k]??null,set(k,v){o[k]=v}});
test('bir araçtaki değişiklik öteki araçlara geçmez ve saklanır',()=>{const m=bellek(),g=new Gorunum(m),ilk=CARS.map((c,i)=>g.al(i));g.yaz(3,{col:7,kap:1});g.yaz(3,{rim:2});
 for(const G of[g,new Gorunum(m)])CARS.forEach((c,i)=>assert.deepEqual(G.al(i),i===3?{...ilk[3],col:7,kap:1,rim:2}:ilk[i],c.name))});
test('eski tek görünüm yalnız seçili araca kalır, ötekiler ilk hâlindedir',()=>{const g=new Gorunum(bellek({gorunum:JSON.stringify({car:5,col:9,kap:1,rim:1,neon:2,nit:3,plk:'A'})}));assert.deepEqual(g.al(5),{col:9,rim:1,neon:2,kap:1,nit:3});assert.deepEqual(g.al(4),{col:RENK[4],rim:0,neon:0,kap:0,nit:0})});
test('bozuk kayıt oyunu durdurmaz',()=>{for(const s of['','[]','5','{"','{"'+CARS[0].id+'":null}','{"'+CARS[0].id+'":{"col":99,"rim":"x"}}']){const a=new Gorunum(bellek({araclar:s,gorunum:s})).al(0);assert.ok(a.col>=0&&a.col<11&&a.rim===0,s)}});
