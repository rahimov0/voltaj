// Bağlantı: el sıkışma ve yedek kanal MQTT aracısından (uçtan uca şifreli), oyun verisi doğrudan WebRTC'den.
// Şifreleme ve kimlik kimlik.js içindedir. Kendi altyapın için public/ayar.js içindeki adresleri değiştirmen yeterli (sunucu/README.md).
import {Zarf,Oturum,parmak,rastgele,yaz,cozB,onalti} from './kimlik.js';
const qs=new URLSearchParams(location.search),CF=window.VOLTAJ_AYAR||{};
export const MQ=qs.get('mq');
const URLS=MQ?[MQ]:CF.mqtt||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const TE=new TextEncoder();
const str=s=>{const b=TE.encode(s);return[b.length>>8,b.length&255,...b]};
const pkt=(h,b)=>{let l=b.length;const e=[];do{let d=l&127;l>>=7;if(l)d|=128;e.push(d)}while(l);const o=new Uint8Array(1+e.length+b.length);o[0]=h;o.set(e,1);o.set(b,1+e.length);return o};
// EN_BUYUK: bir oyuncudan gelebilecek en büyük mesaj · AKTIF: aynı anda bağlı cihaz sınırı (10 oyuncu, 3 TV ve kısa süreli davetler)
export const SINIR={buyuk:2e4,paket:7e4,aktif:24,bekleyen:16,hiz:140,tanisma:40,unut:9e4};
class Mqtt{constructor(url,topics,on,up,kim){this.url=url;this.topics=topics;this.on=on;this.up=up;this.kim=kim;this.ok=false;this.dead=false;this.dn=0;this.open()}
 async open(){if(this.dead)return;let k=null;try{k=this.kim?await this.kim():null}catch(e){return this.sonra()}if(this.dead)return;let w;try{w=this.w=new WebSocket(this.url,'mqtt')}catch(e){return this.sonra()}w.binaryType='arraybuffer';this.buf=new Uint8Array(0);this.son=Date.now();
  w.onopen=()=>w.send(pkt(0x10,[...str('MQTT'),4,2|(k?0xc0:0),0,40,...str('vj'+onalti(rastgele(8))),...(k?[...str(k.user),...str(k.pass)]:[])]));
  w.onmessage=e=>{if(this.w!==w)return;this.son=Date.now();const n=new Uint8Array(e.data);if(this.buf.length+n.length>1e6)return w.close();const b=new Uint8Array(this.buf.length+n.length);b.set(this.buf);b.set(n,this.buf.length);this.buf=b;this.read()};
  w.onclose=()=>{if(this.w!==w)return;this.ok=false;clearInterval(this.pi);this.up&&this.up(false);this.sonra()}}
 // aracı kapalıysa giderek seyrekleşen denemeler: 1,5 sn'den 30 sn'ye, herkes aynı anda yüklenmesin diye biraz rastgele
 sonra(){if(this.dead)return;clearTimeout(this.dT);this.dT=setTimeout(()=>this.open(),Math.min(3e4,1500*1.7**this.dn++)*(.8+Math.random()*.4))}
 read(){for(;;){const b=this.buf;if(b.length<2)return;let i=1,l=0,m=0,d;do{if(i>=b.length)return;if(i>4)return this.w.close();d=b[i++];l|=(d&127)<<m;m+=7}while(d&128);if(b.length<i+l)return;const T=b[0]>>4,p=b.slice(i,i+l);this.buf=b.slice(i+l);
   if(T===2){if(p[1]!==0){this.w.close();return}const q=[0,1];for(const t of this.topics)q.push(...str(t),0);this.w.send(pkt(0x82,q));clearInterval(this.pi);this.pi=setInterval(()=>{if(Date.now()-this.son>6e4)return this.w.close();try{this.w.send(pkt(0xc0,[]))}catch(e){}},25000)}
   else if(T===9){if(p.slice(2).some(x=>x&128)){this.w.close();return}this.ok=true;this.dn=0;this.up&&this.up(true)}
   else if(T===3){const n=(p[0]<<8)|p[1];if(p.length-2-n<=SINIR.paket)this.on(p.slice(2+n),this)}}}
 pub(t,b){if(!this.ok||this.w.readyState!==1)return;const a=str(t),m=new Uint8Array(a.length+b.length);m.set(a);m.set(b,a.length);this.w.send(pkt(0x30,m))}
 // telefon uykudan döndü: eski soket çoğu zaman ölüdür, sırasını beklemeden yenisi açılır
 uyan(){if(this.dead||this.w&&this.w.readyState===0&&Date.now()-this.son<5e3)return;clearTimeout(this.dT);clearInterval(this.pi);const w=this.w;this.w=null;this.ok=false;this.dn=0;try{w&&w.close()}catch(e){}this.open()}
 close(){this.dead=true;clearTimeout(this.dT);clearInterval(this.pi);try{this.w.close()}catch(e){}}}
// Kendi sunucunda: CF.jeton adresinden bu odaya özel, kısa ömürlü MQTT ve TURN izni alınır
let ICE={iceServers:CF.ice||[{urls:'stun:stun.l.google.com:19302'}]};
const izin=(konu,rol,id)=>{if(MQ||!CF.jeton)return URLS.map(url=>({url}));let j=null,bit=0;const al=()=>{if(j&&Date.now()<bit)return j;bit=Date.now()+3e5;j=fetch(CF.jeton+'?konu='+encodeURIComponent(konu)+'&rol='+rol+'&id='+encodeURIComponent(id||'')).then(r=>{if(!r.ok)throw Error('jeton '+r.status);return r.json()}).then(o=>{if(Array.isArray(o.ice))ICE={iceServers:o.ice};return o});j.catch(()=>{j=null});return j};return URLS.map(url=>({url,kim:al}))};
const RTC=typeof RTCPeerConnection!=='undefined'&&!qs.has('nortc');
const gathered=pc=>new Promise(r=>{if(pc.iceGatheringState==='complete')return r();const t=setTimeout(r,1800);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}})});
const cerceve=(tur,sid,m)=>{const s=sid?TE.encode(sid):[],o=new Uint8Array(1+s.length+m.length);o[0]=tur;o.set(s,1);o.set(m,1+s.length);return o},SID=u=>String.fromCharCode(...u.slice(1,17));
const coz=d=>{if(typeof d!=='string'||d.length>SINIR.buyuk*4)return null;try{const o=JSON.parse(d);return o&&typeof o==='object'&&typeof o.t==='string'?o:null}catch(e){return null}};
// Oda sahibi. c: oyuncu kaydı (id açık anahtarın özeti). Kayıtlar iki ayrı yerde: c bağlananlar, bek yarım kalmış tanışmalar
export class Host{constructor(room,h,kim){this.h=h;this.c=new Map();this.bek=new Map();this.sid=new Map();this.m=[];this.tn=0;this.box=new Zarf(room);
  this.hazir=Promise.all([this.box.hazir,kim]).then(([,k])=>{if(this.off)return;this.k=k;this.fp=k.id;this.T=this.box.konu;this.m=izin(this.T,'ev').map(q=>new Mqtt(q.url,[this.T+'/h'],(b,m)=>this.gelen(b,m),()=>h.status(this.m.filter(x=>x.ok).length),q.kim))});this.hazir.catch(()=>h.status(-1));
  this.iv=setInterval(()=>this.temizle(),700)}
 uyan(){for(const m of this.m)m.uyan()}
 stop(){this.off=true;clearInterval(this.iv);for(const m of this.m)m.close();for(const c of this.c.values())if(c.pc)c.pc.close();this.c.clear();this.bek.clear();this.sid.clear()}
 aktif(){let n=0;for(const c of this.c.values())if(c.on)n++;return n}
 temizle(n=Date.now()){this.tn=0;for(const c of this.c.values()){c.q=0;if(c.on&&n-c.last>4500){c.on=false;this.h.leave(c)}
   // susan cihaz bir süre beklenir (telefon uykuda olabilir), sonra kaydı ve bağlantısı silinir. Dönerse yeniden tanışır, aynı oyuncu olarak girer
   if(!c.on&&n-c.last>(c.known?SINIR.unut:3000))this.unut(c)}
  for(const[k,b]of this.bek)if(n-b.t>15e3){this.bek.delete(k);if(b.s)this.sid.delete(b.s.sid)}}
 unut(c){if(c.pc)c.pc.close();c.pc=c.r=c.f=null;this.sid.delete(c.s.sid);this.c.delete(c.id)}
 gelen(b,m){if(this.off||b.length>SINIR.buyuk||b.length<30)return;
  if(b[0]===2){const g=this.sid.get(SID(b));if(!g)return;const c=g.c;if(c&&++c.q>SINIR.hiz)return;g.s.ac(b.slice(17),o=>this.oturumdan(g,o,m))}
  else if(b[0]===1&&++this.tn<=SINIR.tanisma)this.box.ac(b.slice(1),'h').then(o=>o&&o.t==='m1'&&this.tanis(o,m)).catch(()=>{})}
 // tanışma: karşının açık anahtarı ve taze sayısı gelir, bizimki gider. Oyuncu ancak ortak anahtarla mesaj yazabilince kabul edilir
 async tanis(o,m){const pk=cozB(o.pk,65),np=cozB(o.np,16);if(!pk||!np||pk[0]!==4||this.off)return;const id=await parmak(pk),k=id+o.np;let b=this.bek.get(k);
  if(!b){if(this.bek.size>=SINIR.bekleyen){const e=this.bek.keys().next().value,x=this.bek.get(e);this.bek.delete(e);if(x.s)this.sid.delete(x.s.sid)}b={id,t:Date.now(),s:null};this.bek.set(k,b);const nh=rastgele(16),sid=onalti(rastgele(8));let s;try{s=await Oturum.kur(this.k,pk,true,np,nh,sid)}catch(e){this.bek.delete(k);return}if(this.off||this.bek.get(k)!==b)return;b.s=s;b.k=k;b.m2={t:'m2',pk:yaz(this.k.ham),np:o.np,nh:yaz(nh),sid};this.sid.set(sid,{s,bek:b})}
  if(b.m2)this.box.kapat(b.m2,id).then(x=>m.pub(this.T+'/p/'+id,cerceve(1,'',x))).catch(()=>{})}
 oturumdan(g,o,m){if(this.off||typeof o.t!=='string')return;
  if(g.bek){if(o.t!=='hi')return;const id=g.bek.id;let c=this.c.get(id);if(!c){if(this.aktif()>=SINIR.aktif)return;c={id,on:false,q:0,last:0};this.c.set(id,c)}
   // aynı kimlik ikinci sekmede açıldıysa eski sekme bırakılır
   else{if(c.w!==o._w){this.send(c,{t:'baska',w:o._w});if(c.r)this.relay(c,{t:'baska',w:o._w});if(c.pc){const pc=c.pc;setTimeout(()=>pc.close(),300);c.pc=c.r=c.f=null}}
   // aynı sekme yeniden tanışıyorsa bağlantısı kopmuştur: eski doğrudan kanala yazılanlar boşa gider
   else if(c.pc){const pc=c.pc;c.pc=c.r=c.f=null;pc.close()}this.sid.delete(c.s.sid)}
   c.s=g.s;c.w=o._w;g.c=c;this.bek.delete(g.bek.k);g.bek=null}
  const c=g.c;if(c.s!==g.s)return;c.m=m;if(o.t==='offer')return this.answer(c,o.sdp);this.msg(c,o)}
 msg(c,o){c.last=Date.now();if(o.t==='p'){this.send(c,{t:'q',k:o.p});if(c.on||!c.known)return;c.on=true;this.h.back(c);return}if(o.t==='hi'){c.on=true;c.known=true}this.h.msg(c,o)}
 async answer(c,sdp){if(!RTC||typeof sdp!=='string')return;try{if(c.pc)c.pc.close();const pc=c.pc=new RTCPeerConnection(ICE);pc.ondatachannel=e=>{const d=e.channel;if(d.label!=='r'&&d.label!=='f'||c.pc!==pc)return;c[d.label]=d;d.onmessage=q=>{if(c.pc!==pc||++c.q>SINIR.hiz||String(q.data).length>SINIR.buyuk)return;const o=coz(q.data);if(o)this.msg(c,o)};d.onclose=()=>{if(c[d.label]===d)c[d.label]=null}};await pc.setRemoteDescription({type:'offer',sdp});await pc.setLocalDescription(await pc.createAnswer());await gathered(pc);if(c.pc===pc)this.relay(c,{t:'ans',sdp:pc.localDescription.sdp})}catch(e){}}
 relay(c,o){const s=c.s;s.kapat(o,b=>c.m&&c.m.pub(this.T+'/p/'+c.id,cerceve(2,s.sid,b)))}
 direct(c){return!!(c.r&&c.r.readyState==='open')}
 send(c,o,fast){const d=fast?c.f:c.r;if(d&&d.readyState==='open'){if(fast&&d.bufferedAmount>60000)return;try{d.send(JSON.stringify(o))}catch(e){}}else if(!fast)this.relay(c,o)}}
// Oyuncu (ya da ikinci TV). ev: beklenen oda sahibi kimliği; QR'dan gelir, elle kod yazıldıysa ilk cevap verene bağlanılır ve o hatırlanır
export class Phone{constructor(room,kim,h,ev=''){this.ev=ev;this.h=h;this.last=0;this.ping=0;this.m=[];this.w=onalti(rastgele(5));this.box=new Zarf(room);
  Promise.all([this.box.hazir,kim]).then(([,k])=>{if(this.off)return;this.kim=k;this.id=k.id;this.T=this.box.konu;this.m=izin(this.T,'tel',k.id).map(q=>new Mqtt(q.url,[this.T+'/p/'+k.id],(b,m)=>this.gelen(b,m),ok=>{if(ok)this.tanis()},q.kim))}).catch(()=>h.fail());
  this.iv=setInterval(()=>{if(this.off)return;if(this.np)this.tanis();if(!this.joined)return;this.k=(this.k||0)+1;this.kt=performance.now();this.send({t:'p',p:this.k});if(Date.now()-this.last>4000){if(!this.np)this.np=rastgele(16);if(this.pc){const pc=this.pc;this.pc=this.r=this.f=null;this.busy=false;pc.close();h.direct(false)}h.lost()}},1000)}
 uyan(){this.tries=0;for(const m of this.m)m.uyan()}
 stop(){this.off=true;clearInterval(this.iv);if(this.pc)this.pc.close();for(const m of this.m)m.close()}
 tanis(){if(this.s&&!this.np)return;const np=this.np=this.np||rastgele(16);this.box.kapat({t:'m1',pk:yaz(this.kim.ham),np:yaz(np)},'h').then(b=>{for(const m of this.m)m.pub(this.T+'/h',cerceve(1,'',b))}).catch(()=>{})}
 gelen(b,m){if(this.off||b.length<30)return;if(b[0]===2){const s=this.s;if(s&&SID(b)===s.sid)s.ac(b.slice(17),o=>{this.use=m;this.on(o)})}else if(b[0]===1&&this.np)this.box.ac(b.slice(1),this.id).then(o=>o&&o.t==='m2'&&this.kabul(o,m)).catch(()=>{})}
 async kabul(o,m){const np=this.np,pk=cozB(o.pk,65),nh=cozB(o.nh,16);if(!np||this.kur||o.np!==yaz(np)||!pk||!nh||!/^[0-9a-f]{16}$/.test(o.sid))return;this.kur=1;try{const f=await parmak(pk);if(this.ev&&f!==this.ev){this.h.sahte&&this.h.sahte();return}const s=await Oturum.kur(this.kim,pk,false,np,nh,o.sid);if(this.off||this.np!==np)return;this.ev=f;this.s=s;this.np=null;this.use=m;this.h.up();if(this.joined){this.tries=0;this.rtc()}}finally{this.kur=0}}
 on(o){if(this.off)return;this.last=Date.now();if(o.t==='q'){if(o.k===this.k)this.ping=performance.now()-this.kt;return}if(o.t==='baska'){if(o.w!==this.w){this.stop();this.h.other()}return}if(o.t==='ans'){this.pc&&this.pc.signalingState==='have-local-offer'&&this.pc.setRemoteDescription({type:'answer',sdp:o.sdp}).catch(()=>{});return}this.h.msg(o)}
 get direct(){return!!(this.r&&this.r.readyState==='open')}
 async rtc(){if(!RTC||this.direct||this.busy||this.off||!this.s)return;this.busy=true;try{if(this.pc)this.pc.close();const pc=this.pc=new RTCPeerConnection(ICE);const f=pc.createDataChannel('f',{ordered:false,maxRetransmits:0}),r=pc.createDataChannel('r');f.onmessage=r.onmessage=e=>{const o=coz(e.data);if(o)this.on(o)};r.onopen=()=>{this.r=r;this.f=f;this.tries=0;this.h.direct(true)};r.onclose=()=>{if(this.r===r){this.r=this.f=null;this.h.direct(false);setTimeout(()=>this.rtc(),1200)}};await pc.setLocalDescription(await pc.createOffer());await gathered(pc);if(this.pc===pc)this.relay({t:'offer',sdp:pc.localDescription.sdp})}catch(e){}setTimeout(()=>{this.busy=false;if(!this.direct&&(this.tries=(this.tries||0)+1)<4)this.rtc()},7000)}
 relay(o){const s=this.s;if(s)s.kapat(o,b=>{const c=cerceve(2,s.sid,b);if(this.use&&this.use.ok)this.use.pub(this.T+'/h',c);else for(const m of this.m)m.pub(this.T+'/h',c)})}
 send(o,fast){if(o.t==='hi')o=Object.assign({_w:this.w},o);const d=fast?(this.f||this.r):this.r;if(d&&d.readyState==='open')d.send(JSON.stringify(o));else this.relay(o)}}
