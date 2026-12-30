// Dubai pistinin oyundaki hattını ve üstündekileri kur.py okuyabilsin diye JSON olarak yazar: node uretim/dubai/veri.mjs > /tmp/dubai.json
import {TRACKS,setTrack,px,py,pz,tx,tz,W,K,N,DS,L} from '../../src/track.js';
import {DUBAI} from '../../src/dubai.js';
const i=TRACKS.findIndex(t=>t.id==='dubai'),T=setTrack(i),a=x=>Array.from(x,v=>+v.toFixed(5));
console.log(JSON.stringify({N,DS,L,bitis:T.bitis,kot:DUBAI.kot,kopru:DUBAI.kopru,yer:T.yer,x:a(px),y:a(py),z:a(pz),tx:a(tx),tz:a(tz),w:a(W),k:a(K),ucurum:T.ucurum||[],ramps:T.ramps,solids:T.solids,hazards:T.hazards,kasis:T.kasis,kabart:T.kabart,engebe:T.engebe.map(([a,b,h])=>[a,b,h])}));
