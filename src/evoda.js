// Bu cihazın açtığı oda (TV ya da kuran telefon). Kod ve anahtar 12 saat saklanır: sayfa yenilense, sekme ya da TV kapanıp açılsa da
// aynı oda sürer, bağlı telefonlar kendiliğinden döner. Aynı anda ikinci sekme açılırsa o yeni bir kod alır.
const AB='ABCDEFGHJKLMNPRSTUVYZ23456789',OMUR=432e5,CANLI=5e3;
const oku=(d,k)=>{try{return JSON.parse(d().getItem(k)||'null')}catch(e){return null}},yaz=(d,k,v)=>{try{d().setItem(k,JSON.stringify(v))}catch(e){}};
const S=()=>sessionStorage,L=()=>localStorage;
export const yeniKod=()=>{const a=new Uint32Array(6);self.crypto?crypto.getRandomValues(a):a.forEach((_,i)=>a[i]=Math.random()*1e9);return[...a].map(x=>AB[x%AB.length]).join('')};
// kayip: aynı oda başka sekmede açıldıysa çağrılır
export function evOda(ad,kayip,simdi=()=>Date.now()){const K='voltaj.evoda.'+ad,ben=yeniKod(),gecer=e=>e&&typeof e.oda==='string'&&/^[A-Z2-9]{6}$/.test(e.oda);
 let e=oku(S,K);const l=oku(L,K),baskasi=x=>gecer(x)&&x.sekme!==ben&&!x.kapali&&simdi()-x.can<CANLI;
 if(!gecer(e))e=gecer(l)&&simdi()-l.can<OMUR&&!baskasi(l)?{oda:l.oda,kim:l.kim}:{oda:yeniKod(),kim:''};
 let bitti=false;const sakla=kapali=>{if(bitti)return;yaz(S,K,{oda:e.oda,kim:e.kim});yaz(L,K,{...e,can:simdi(),sekme:ben,kapali:kapali?1:0})};
 const kapat=()=>sakla(1),vur=()=>{if(bitti)return;const x=oku(L,K);if(gecer(x)&&x.oda===e.oda&&baskasi(x)){birak();try{S().removeItem(K)}catch(_){}kayip&&kayip();return}sakla()};
 const birak=()=>{bitti=true;clearInterval(iv);if(typeof removeEventListener==='function')removeEventListener('pagehide',kapat)};
 const iv=setInterval(vur,2000);if(typeof addEventListener==='function')addEventListener('pagehide',kapat);sakla();
 return{oda:e.oda,depo:{oku:()=>e.kim,yaz:v=>{e.kim=v;sakla()}},birak(){kapat();birak()}}}
