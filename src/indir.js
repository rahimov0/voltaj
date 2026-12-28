// Büyük dosyaları indirir. Telefon ağı duraklarsa baştan başlamaz, kaldığı yerden sürdürür; inen dosya telefonda saklanır, bir daha inmez.
const DUR=8000,DENE=7,bekle=ms=>new Promise(r=>setTimeout(r,ms)),iptalHata=()=>Object.assign(Error('iptal'),{iptal:1});
const surumHata=u=>Object.assign(Error('sürüm '+u),{surum:1});
const KASA='voltaj-1',sure=(p,ms)=>Promise.race([p,bekle(ms).then(()=>null)]);
let kasa=null;const kasaAl=()=>kasa=kasa||(typeof caches==='undefined'?Promise.resolve(null):sure(caches.open(KASA),1500).catch(()=>null));
// saklanan dosyanın eski sürümü silinir. Yer yoksa saklanmaz, oyun yine çalışır
const sakla=async(u,b)=>{try{const k=await kasaAl();if(!k)return;const yol=u.split('?')[0];for(const r of await k.keys()){const x=new URL(r.url);if(x.pathname.endsWith('/'+yol)&&!r.url.endsWith(u))await k.delete(r)}await k.put(u,new Response(b))}catch(e){}};
const bul=async u=>{try{const k=await kasaAl();if(!k)return null;const r=await sure(k.match(u),1500);return r?await r.arrayBuffer():null}catch(e){return null}};
const onalti=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
// içerik beklenen dosya mı? Sayfa açıkken yeni sürüm yayınlanırsa sunucu başka dosya verir
const dogru=async(b,o)=>{if(o.boy&&b.byteLength!==o.boy)return false;if(!o.ozet||typeof crypto==='undefined'||!crypto.subtle)return true;try{return onalti(await crypto.subtle.digest('SHA-256',b)).startsWith(o.ozet)}catch(e){return true}};
// eski tarayıcılar için: kaldığı yerden sürdüremez ama durağan bağlantıyı yine bırakır
const xhr=(u,o)=>new Promise((ok,no)=>{const x=new XMLHttpRequest();let z=0;const kur=()=>{clearTimeout(z);z=setTimeout(()=>{x.abort();no(Error('durdu'))},DUR*2)};x.open('GET',u);x.responseType='arraybuffer';x.onprogress=e=>{kur();const n=o.boy||(e.lengthComputable?e.total:0);n&&o.f(Math.min(1,e.loaded/n))};x.onload=()=>{clearTimeout(z);x.status===200||x.status===0&&x.response?ok(x.response):no(Error(u+' '+x.status))};x.onerror=()=>{clearTimeout(z);no(Error(u))};kur();x.send()});
async function akis(u,o,P){// P: şimdiye kadar inen parçalar
 const c=new AbortController();o.is.birak=()=>c.abort();let z=0;const kur=()=>{clearTimeout(z);z=setTimeout(()=>c.abort(),DUR)};kur();
 try{const r=await fetch(u,{signal:c.signal,headers:P.n?{Range:'bytes='+P.n+'-'}:{}});if(r.status===404||r.status===410)throw surumHata(u);if(!r.ok)throw Error(u+' '+r.status);if(P.n&&r.status!==206){P.l=[];P.n=0}const boy=o.boy||P.n+(+r.headers.get('content-length')||0),k=r.body.getReader();
  for(;;){const{done,value}=await k.read();if(done)break;kur();P.l.push(value);P.n+=value.length;boy&&o.f(Math.min(1,P.n/boy))}if(o.boy&&P.n<o.boy)throw Error('eksik')}finally{clearTimeout(z)}}
const birlestir=P=>{const b=new Uint8Array(P.n);let o=0;for(const x of P.l){b.set(x,o);o+=x.length}return b.buffer};
const AKIS=typeof AbortController!=='undefined'&&typeof ReadableStream!=='undefined'&&typeof Response!=='undefined'&&'body' in Response.prototype;
// o: {f: ilerleme 0..1, boy, ozet, sakla}. Dönen iş durdurulabilir: is.iptal()
export function indir(u,o={}){const is={iptal(){is.son=1;is.birak&&is.birak()}};o={f(){},...o,is};
 is.soz=(async()=>{const e=o.sakla?await bul(u):null;if(e&&await dogru(e,o)){o.f(1);return e}let P={l:[],n:0},hata,a=u,yanlis=0;
  for(let i=0;i<DENE;i++){if(is.son)throw iptalHata();if(i)await bekle(Math.min(4000,300*2**i));if(is.son)throw iptalHata();const once=P.n;
   try{const b=AKIS?(await akis(a,o,P),birlestir(P)):await xhr(a,o);if(await dogru(b,o)){if(o.sakla)sakla(u,b);return b}P={l:[],n:0};hata=surumHata(u);if(yanlis++)throw hata;a=u+(u.includes('?')?'&':'?')+'y='+Date.now()}
   catch(x){if(is.son)throw iptalHata();if(x.surum)throw x;hata=x;if(P.n>once)i=0}}
  throw hata})();is.soz.then(()=>{is.bitti=1},()=>{is.bitti=1});return is}
