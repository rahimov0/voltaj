// Erzurum pistinin oyundaki hattını ve üstündekileri kur.py okuyabilsin diye JSON olarak yazar: node uretim/erzurum/veri.mjs > /tmp/erzurum.json
import {TRACKS,setTrack,px,py,pz,tx,tz,W,K,N,DS,L,engebe} from '../../src/track.js';
const i=TRACKS.findIndex(t=>t.id==='erzurum'),T=setTrack(i),a=x=>Array.from(x,v=>+v.toFixed(5));
console.log(JSON.stringify({N,DS,L,bitis:T.bitis,x:a(px),y:a(py),z:a(pz),tx:a(tx),tz:a(tz),w:a(W),k:a(K),ucurum:T.ucurum||[],ramps:T.ramps,solids:T.solids,hazards:T.hazards,buz:T.buz,kabart:T.kabart,engebe:T.engebe.map(([a,b])=>({a,b,h:Array.from({length:b-a+1},(_,i)=>Array.from({length:21},(_,j)=>+engebe(a+i,j-10).toFixed(4)))}))}));
