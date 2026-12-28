import {MeshoptDecoder as D} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
// Pist dosyasının indirilen hâli (uretim/paket.mjs yazar): köşe ve üçgen listeleri küçültülmüş. Açılınca public/v/h içindeki dosyanın düzeni geri gelir.
export const paketMi=b=>b.byteLength>8&&new DataView(b).getUint32(0,true)===0x314b5056;// "VPK1"
export const paketAcar=()=>D.supported;
// parça: [yer, boy, paketteki yer, paketteki boy, tür (0 düz, 1 köşe, 2 üçgen), adet, adım]
export const paketAc=b=>D.ready.then(()=>{const n=new DataView(b).getUint32(4,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,8,n))),o=8+n,C=new Uint8Array(H.boy);for(const[y,l,p,q,t,k,s]of H.P){const x=new Uint8Array(b,o+p,q),h=C.subarray(y,y+l);if(t===1)D.decodeVertexBuffer(h,k,s,x);else if(t===2)D.decodeIndexBuffer(h,k,s,x);else h.set(x)}return C.buffer});
