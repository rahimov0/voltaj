// Kapadokya pistinin oyundaki hattını ve üstündekileri kur.py okuyabilsin diye JSON olarak yazar: node uretim/kapadokya/veri.mjs > /tmp/kapadokya.json
import {TRACKS,setTrack,px,py,pz,tx,tz,W,K,N,DS,L,engebe} from '../../src/track.js';
const i=TRACKS.findIndex(t=>t.id==='kapadokya'),T=setTrack(i),a=x=>Array.from(x,v=>+v.toFixed(5));
console.log(JSON.stringify({N,DS,L,bitis:T.bitis,yer:T.yer,x:a(px),y:a(py),z:a(pz),tx:a(tx),tz:a(tz),w:a(W),k:a(K),ucurum:T.ucurum||[],ramps:T.ramps,solids:T.solids,hazards:T.hazards,kasis:T.kasis,kabart:T.kabart,engebe:T.engebe.map(([a,b,h])=>[a,b,h])}));
