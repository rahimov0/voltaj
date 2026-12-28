// yap.mjs kullanır: pist dosyasını indirilecek küçük hâline çevirir (src/paket.js açar). Kapadokya'da 19 MB yerine 9 MB iner.
import {MeshoptEncoder as E} from 'meshoptimizer';await E.ready;
export function paketle(b){const l=b.readUInt32LE(0),H=JSON.parse(b.subarray(4,4+l)),o=4+l+(4-(4+l)%4)%4,I=[];
 for(const x of H.bl)I.push([o+x.v[0],x.v[1],1,x.n,x.v[1]/x.n],[o+x.i[0],x.i[1],2,x.i[1]/2,2]);I.sort((a,b)=>a[0]-b[0]);
 const P=[],C=[];let y=0,p=0;const ekle=(a,n,c,t,k,s)=>{if(!n)return;P.push([a,n,p,c.length,t,k,s]);C.push(c);p+=c.length};
 for(const[a,n,t,k,s]of I){if(a<y)throw Error('parçalar üst üste');ekle(y,a-y,b.subarray(y,a),0,0,0);const d=new Uint8Array(b.subarray(a,a+n));ekle(a,n,Buffer.from(t===1?E.encodeVertexBuffer(d,k,s):E.encodeIndexBuffer(d,k,s)),t,k,s);y=a+n}
 ekle(y,b.length-y,b.subarray(y),0,0,0);const J=Buffer.from(JSON.stringify({boy:b.length,P})),h=Buffer.alloc(8);h.write('VPK1');h.writeUInt32LE(J.length,4);return Buffer.concat([h,J,...C])}
// araç dosyası araç araç ayrılır: garajda yalnız bakılan araç iner
export function aracAyir(b){const n=b.readUInt32LE(0),H=JSON.parse(b.subarray(8,8+n)),o=8+n+(4-(8+n)%4)%4,S=H.meta.map(()=>({L:[],C:[],p:0}));
 for(const h of H.L){const s=S[h.m],y={...h};for(const k of['p','n','c','x']){const d=b.subarray(o+h[k][0],o+h[k][0]+h[k][1]);y[k]=[s.p,d.length];s.C.push(d);s.p+=d.length;const q=(4-d.length%4)%4;if(q){s.C.push(Buffer.alloc(q));s.p+=q}}s.L.push(y)}
 return S.map(s=>{const J=Buffer.from(JSON.stringify({meta:H.meta,L:s.L})),h=Buffer.alloc(8);h.writeUInt32LE(J.length,0);return Buffer.concat([h,J,Buffer.alloc((4-(8+J.length)%4)%4),...s.C])})}
