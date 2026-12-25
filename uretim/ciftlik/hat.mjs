// Çiftlik pistinin hattını ve üstündekileri kur.py okuyabilsin diye JSON olarak yazar: node uretim/ciftlik/hat.mjs > /tmp/ciftlik.json
import {TRACKS,setTrack,px,py,pz,tx,tz,W,K,N,DS,L} from '../../src/track.js';
const i=TRACKS.findIndex(t=>t.id==='ciftlik'),T=setTrack(i),a=x=>Array.from(x,v=>+v.toFixed(5));
console.log(JSON.stringify({N,DS,L,x:a(px),y:a(py),z:a(pz),tx:a(tx),tz:a(tz),w:a(W),k:a(K),ramps:T.ramps,solids:T.solids,hazards:T.hazards}));
