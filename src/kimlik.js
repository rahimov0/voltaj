// Kimlik ve şifreleme. Üç katman:
// 1. Oda anahtarı (koddan türetilir): tanışma mesajlarını aracıdan gizler. Kodu bilen herkeste vardır, kimlik kanıtlamaz.
// 2. Kimlik: her cihazın P-256 anahtar çifti. Kimlik numarası açık anahtarın özetidir, başkası taklit edemez.
// 3. Oturum anahtarı: iki tarafın anahtarından (ECDH) ve iki taze sayıdan (HKDF) türetilir. Oyun mesajlarını yalnız o iki cihaz okuyabilir ve yazabilir.
const TE=new TextEncoder(),TD=new TextDecoder();
const K=()=>self.crypto&&crypto.subtle;
export const rastgele=n=>crypto.getRandomValues(new Uint8Array(n));
export const yaz=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s)};
export const cozB=(s,n)=>{if(typeof s!=='string'||s.length>200)return null;try{const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));return n&&u.length!==n?null:u}catch(e){return null}};
export const onalti=u=>[...u].map(x=>(x<16?'0':'')+x.toString(16)).join('');
const bol=(...a)=>{const o=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let i=0;for(const x of a){o.set(x,i);i+=x.length}return o};
// açık anahtarın 80 bitlik özeti, 16 harf: hem oyuncu numarası hem QR'daki TV kimliği
const AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const parmak=async ham=>{const h=new Uint8Array(await crypto.subtle.digest('SHA-256',ham));let o='';for(let i=0;i<16;i++){const b=i*5,v=h[b>>3]<<8|h[(b>>3)+1];o+=AB[v>>(11-(b&7))&31]}return o};
const EC={name:'ECDH',namedCurve:'P-256'};
// Açık anahtar 65 bayttır: 4, x, y. Eski TV tarayıcıları (Chromium 53) EC anahtarını yalnız JWK biçiminde alıp verir
const b64u=u=>yaz(u).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,''),u64b=s=>{const u=cozB(s.replace(/-/g,'+').replace(/_/g,'/')+'=',32);if(!u)throw Error('anahtar');return u};
const acikAl=async ham=>{if(ham.length!==65||ham[0]!==4)throw Error('anahtar');return crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:b64u(ham.slice(1,33)),y:b64u(ham.slice(33)),ext:true},EC,false,[])};
// depo: {oku(),yaz(metin)}. Kayıtlı anahtar bozuksa yenisi üretilir
export async function kimlikAl(depo){if(!K())throw Error('https');let g=null,ham=null;const s=depo&&depo.oku();
 if(s)try{const[j,h]=JSON.parse(s);g=await crypto.subtle.importKey('jwk',j,EC,false,['deriveBits']);ham=cozB(h,65);if(!ham)g=null}catch(e){g=null}
 if(!g){const c=await crypto.subtle.generateKey(EC,true,['deriveBits']);const j=await crypto.subtle.exportKey('jwk',c.privateKey);ham=bol([4],u64b(j.x),u64b(j.y));g=await crypto.subtle.importKey('jwk',j,EC,false,['deriveBits']);depo&&depo.yaz(JSON.stringify([j,yaz(ham)]))}
 return{id:await parmak(ham),ham,gizli:g}}
const kilit=async(k,o,ek)=>{const iv=rastgele(12);return bol(iv,new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:TE.encode(ek)},k,TE.encode(JSON.stringify(o)))))};
const ac=async(k,m,ek)=>{if(m.length<29)return null;try{const o=JSON.parse(TD.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:m.slice(0,12),additionalData:TE.encode(ek)},k,m.slice(12))));return o&&typeof o==='object'?o:null}catch(e){return null}};
const aes=u=>crypto.subtle.importKey('raw',u,'AES-GCM',false,['encrypt','decrypt']);
// oda zarfı: aracı ne kodu ne isimleri görür. Konu adı da koddan türediği için tahmin edilemez
export class Zarf{constructor(oda){this.hazir=!K()?Promise.reject(Error('https')):(async()=>{const b=await crypto.subtle.importKey('raw',TE.encode(oda),'PBKDF2',false,['deriveBits']),u=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:TE.encode('voltaj-v3'),iterations:60000,hash:'SHA-256'},b,384));this.konu='voltaj/v3/'+onalti(u.slice(0,16));this.k=await aes(u.slice(16))})();this.hazir.catch(()=>{})}
 kapat(o,kime){return kilit(this.k,o,'oda>'+kime)}
 ac(m,kime){return ac(this.k,m,'oda>'+kime)}}
// oturum: her yönün anahtarı ayrı, sıra numarası yalnız artar. İşlemler sıraya konur, çözme sırası karışmaz
export class Oturum{
 static async kur(ben,karsiHam,ev,np,nh,sid){const s=await crypto.subtle.deriveBits({name:'ECDH',public:await acikAl(karsiHam)},ben.gizli,256),h=await crypto.subtle.importKey('raw',s,'HKDF',false,['deriveBits']),[A,B]=ev?[ben.ham,karsiHam]:[karsiHam,ben.ham];
  const u=new Uint8Array(await crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt:bol(np,nh),info:bol(TE.encode('voltaj-v3 oturum'),A,B)},h,512)),e=await aes(u.slice(0,32)),t=await aes(u.slice(32));return new Oturum(sid,ev?e:t,ev?t:e,ev)}
 constructor(sid,gonder,al,ev){this.sid=sid;this.g=gonder;this.a=al;this.y=ev?['ev','tel']:['tel','ev'];this.n=0;this.son=0;this.gq=this.aq=Promise.resolve();this.bek=0}
 kapat(o,f){const n=++this.n;this.gq=this.gq.then(async()=>f(await kilit(this.g,[n,o],this.y[0]+this.sid))).catch(()=>{})}
 // eski, tekrar gönderilmiş ya da bozulmuş mesaj sessizce atılır
 ac(m,f){if(this.bek>200)return;this.bek++;this.aq=this.aq.then(async()=>{const q=await ac(this.a,m,this.y[1]+this.sid);this.bek--;if(!Array.isArray(q)||!(q[0]>this.son)||!q[1]||typeof q[1]!=='object')return;this.son=q[0];f(q[1])}).catch(()=>{})}}
