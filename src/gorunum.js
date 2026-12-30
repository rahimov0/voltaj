// Her aracın kendi görünümü (renk, kaplama, jant, neon, nitro). Bu cihazda `voltaj.araclar` içinde araç kimliğiyle saklanır.
// Plaka oyuncunundur, bütün araçlarında aynıdır; o `voltaj.gorunum` içinde kalır
import {CARS} from './sim.js';import {plakaTemiz} from './plaka.js';
export const clean=o=>({car:Math.max(0,Math.min(CARS.length-1,o.car|0)),col:Math.max(0,Math.min(10,o.col|0)),rim:Math.max(0,Math.min(3,o.rim|0)),neon:Math.max(0,Math.min(6,o.neon|0)),kap:Math.max(0,Math.min(5,o.kap|0)),nit:Math.max(0,Math.min(3,o.nit|0)),plk:plakaTemiz(o.plk)});
// aracın ilk rengi: listedeki küçük resmiyle aynı (uretim/kucuk.mjs de bunu kullanır)
export const RENK=[0,5,4,4,3,1,10,2,4,10,2,4,3,3,5,9,1,4,0,10,3,4,2,0,1];
const AL=['col','rim','neon','kap','nit'],nesne=s=>{try{const o=JSON.parse(s||'null');return o&&typeof o==='object'&&!Array.isArray(o)?o:null}catch(e){return null}};
export class Gorunum{
 // eskiden görünüm tekti ve her araca uygulanırdı: o görünüm yalnız o an seçili olan araca kalır
 constructor(mem){this.mem=mem;this.o=nesne(mem.get('araclar'));if(!this.o){this.o={};for(const k of['kb','gorunum']){const e=nesne(mem.get(k));if(e)this.yaz(clean(e).car,e)}}}
 al(i){const e=this.o[CARS[i].id],c=clean({col:RENK[i]??0,...e});return Object.fromEntries(AL.map(k=>[k,c[k]]))}
 // yalnız verilen alanlar değişir
 yaz(i,d){const e=this.o[CARS[i].id]={...this.o[CARS[i].id]};for(const k of AL)if(d[k]!==undefined)e[k]=d[k]|0;this.mem.set('araclar',JSON.stringify(this.o))}}
