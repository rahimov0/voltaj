// Bağlantı: el sıkışma MQTT aracısından (uçtan uca şifreli), oyun verisi doğrudan WebRTC'den.
// Anahtar ve konu adı oda kodundan türetilir; aracı ne kodu ne içeriği görür.
// Kendi altyapın için public/ayar.js içindeki adresleri değiştirmen yeterli.
const qs=new URLSearchParams(location.search),CF=window.VOLTAJ_AYAR||{};
export const MQ=qs.get('mq');
const URLS=MQ?[MQ]:CF.mqtt||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const TE=new TextEncoder(),TD=new TextDecoder();
const str=s=>{const b=TE.encode(s);return[b.length>>8,b.length&255,...b]};
const pkt=(h,b)=>{let l=b.length;const e=[];do{let d=l&127;l>>=7;if(l)d|=128;e.push(d)}while(l);const o=new Uint8Array(1+e.length+b.length);o[0]=h;o.set(e,1);o.set(b,1+e.length);return o};
const SUB=self.crypto&&crypto.subtle;
class Box{constructor(room){this.q=Promise.resolve();this.last=0;this.ready=!SUB?Promise.reject(Error('https')):(async()=>{const b=await crypto.subtle.importKey('raw',TE.encode(room),'PBKDF2',false,['deriveBits']),u=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:TE.encode('voltaj-v2'),iterations:60000,hash:'SHA-256'},b,384));this.topic='voltaj/v2/'+[...u.slice(0,16)].map(x=>x.toString(16).padStart(2,'0')).join('');this.k=await crypto.subtle.importKey('raw',u.slice(16),'AES-GCM',false,['encrypt','decrypt'])})();this.ready.catch(()=>{})}
 // sıra numarası tekrar saldırısını, "to" alanı yön karıştırmayı engeller
 seal(o,to,f){o=Object.assign({},o,{_n:this.last=Math.max(this.last+1,Date.now())});this.q=this.q.then(async()=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:TE.encode(to)},this.k,TE.encode(JSON.stringify(o)))),m=new Uint8Array(12+c.length);m.set(iv);m.set(c,12);f(m)}).catch(()=>{})}
 async open(m,to){if(m.length<29||m.length>60000)return null;try{return JSON.parse(TD.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:m.slice(0,12),additionalData:TE.encode(to)},this.k,m.slice(12))))}catch(e){return null}}}
class Mqtt{constructor(url,topics,on,up){this.url=url;this.topics=topics;this.on=on;this.up=up;this.ok=false;this.dead=false;this.open()}
 open(){if(this.dead)return;let w;try{w=this.w=new WebSocket(this.url,'mqtt')}catch(e){return}w.binaryType='arraybuffer';this.buf=new Uint8Array(0);
  w.onopen=()=>w.send(pkt(0x10,[...str('MQTT'),4,2,0,40,...str('vj'+Math.random().toString(36).slice(2,12))]));
  w.onmessage=e=>{const n=new Uint8Array(e.data),b=new Uint8Array(this.buf.length+n.length);b.set(this.buf);b.set(n,this.buf.length);this.buf=b;this.read()};
  w.onclose=()=>{this.ok=false;clearInterval(this.pi);this.up&&this.up(false);if(!this.dead)setTimeout(()=>this.open(),2500)}}
 read(){for(;;){const b=this.buf;if(b.length<2)return;let i=1,l=0,m=0,d;do{if(i>=b.length)return;d=b[i++];l|=(d&127)<<m;m+=7}while(d&128);if(b.length<i+l)return;const T=b[0]>>4,p=b.slice(i,i+l);this.buf=b.slice(i+l);
   if(T===2){if(p[1]!==0)continue;const q=[0,1];for(const t of this.topics)q.push(...str(t),0);this.w.send(pkt(0x82,q));this.pi=setInterval(()=>{try{this.w.send(pkt(0xc0,[]))}catch(e){}},25000)}
   else if(T===9){this.ok=true;this.up&&this.up(true)}
   else if(T===3){const n=(p[0]<<8)|p[1];this.on(p.slice(2+n),this)}}}
 pub(t,b){if(!this.ok||this.w.readyState!==1)return;const a=str(t),m=new Uint8Array(a.length+b.length);m.set(a);m.set(b,a.length);this.w.send(pkt(0x30,m))}
 close(){this.dead=true;try{this.w.close()}catch(e){}}}
const ICE={iceServers:CF.ice||[{urls:'stun:stun.l.google.com:19302'}]};
const RTC=typeof RTCPeerConnection!=='undefined'&&!qs.has('nortc');
const gathered=pc=>new Promise(r=>{if(pc.iceGatheringState==='complete')return r();const t=setTimeout(r,1800);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}})});
export class Host{constructor(room,h){this.h=h;this.c=new Map();this.m=[];this.box=new Box(room);
  this.box.ready.then(()=>{if(this.off)return;this.T=this.box.topic;this.m=URLS.map(u=>new Mqtt(u,[this.T+'/h'],(b,m)=>this.box.open(b,'h').then(o=>o&&this.recv(o,m)),()=>h.status(this.m.filter(x=>x.ok).length)))},()=>h.status(-1));
  this.iv=setInterval(()=>{const n=Date.now();for(const c of this.c.values()){c.q=0;if(c.on&&n-c.last>4500){c.on=false;h.leave(c)}}},700)}
 stop(){this.off=true;clearInterval(this.iv);for(const m of this.m)m.close();for(const c of this.c.values())if(c.pc)c.pc.close()}
 recv(o,m){if(this.off||typeof o._i!=='string'||o._i.length>24||typeof o._k!=='string')return;let c=this.c.get(o._i);if(!c){if(o.t!=='hi'||this.c.size>60)return;c={id:o._i,key:o._k,on:false,n:0,q:0};this.c.set(o._i,c)}
  if(c.key!==o._k||!(o._n>c.n))return;c.n=o._n;c.m=m;if(o.t==='offer')return this.answer(c,o.sdp);this.msg(c,o)}
 msg(c,o){if(++c.q>140)return;c.last=Date.now();
  // aynı telefon ikinci sekmede açılırsa eski sekme bırakılır
  if(o.t==='hi'){if(c.w&&o._w!==c.w){this.relay(c,{t:'baska',w:o._w});if(c.r){try{c.r.send(JSON.stringify({t:'baska',w:o._w}))}catch(e){}}if(c.pc){c.pc.close();c.pc=c.r=c.f=null}}c.w=o._w}else if(o._w&&c.w!==o._w)return;
  if(o.t==='p'){this.send(c,{t:'q',k:o.p});if(c.on||!c.known)return;c.on=true;this.h.back(c);return}if(o.t==='hi'){c.on=true;c.known=true}this.h.msg(c,o)}
 async answer(c,sdp){if(!RTC||typeof sdp!=='string')return;try{if(c.pc)c.pc.close();const pc=c.pc=new RTCPeerConnection(ICE);pc.ondatachannel=e=>{const d=e.channel;if(d.label!=='r'&&d.label!=='f')return;c[d.label]=d;d.onmessage=q=>{try{this.msg(c,JSON.parse(q.data))}catch(e){}};d.onclose=()=>{if(c[d.label]===d)c[d.label]=null}};await pc.setRemoteDescription({type:'offer',sdp});await pc.setLocalDescription(await pc.createAnswer());await gathered(pc);this.relay(c,{t:'ans',sdp:pc.localDescription.sdp})}catch(e){}}
 relay(c,o){this.box.seal(o,c.id,b=>c.m&&c.m.pub(this.T+'/p/'+c.id,b))}
 direct(c){return!!(c.r&&c.r.readyState==='open')}
 send(c,o,fast){const d=fast?c.f:c.r;if(d&&d.readyState==='open'){if(fast&&d.bufferedAmount>60000)return;try{d.send(JSON.stringify(o))}catch(e){}}else if(!fast)this.relay(c,o)}}
export class Phone{constructor(room,id,key,h){this.id=id;this.key=key;this.h=h;this.last=0;this.ping=0;this.m=[];this.n=0;this.w=Math.random().toString(36).slice(2,9);this.box=new Box(room);
  this.box.ready.then(()=>{this.T=this.box.topic;this.m=URLS.map(u=>new Mqtt(u,[this.T+'/p/'+id],(b,m)=>this.box.open(b,id).then(o=>{if(!o||!(o._n>this.n))return;this.n=o._n;if(!this.use&&o.t!=='q')this.use=m;this.on(o)}),ok=>{if(ok)h.up()}))},()=>h.fail());
  this.iv=setInterval(()=>{if(!this.joined||this.off)return;this.k=(this.k||0)+1;this.kt=performance.now();this.send({t:'p',p:this.k});if(Date.now()-this.last>4000){this.use=null;h.lost()}},1000)}
 stop(){this.off=true;clearInterval(this.iv);if(this.pc)this.pc.close();for(const m of this.m)m.close()}
 on(o){if(this.off)return;this.last=Date.now();if(o.t==='q'){if(o.k===this.k)this.ping=performance.now()-this.kt;return}if(o.t==='baska'){if(o.w!==this.w){this.stop();this.h.other()}return}if(o.t==='ans'){this.pc&&this.pc.signalingState==='have-local-offer'&&this.pc.setRemoteDescription({type:'answer',sdp:o.sdp}).catch(()=>{});return}this.h.msg(o)}
 get direct(){return!!(this.r&&this.r.readyState==='open')}
 async rtc(){if(!RTC||this.direct||this.busy||this.off)return;this.busy=true;try{if(this.pc)this.pc.close();const pc=this.pc=new RTCPeerConnection(ICE);const f=pc.createDataChannel('f',{ordered:false,maxRetransmits:0}),r=pc.createDataChannel('r');f.onmessage=r.onmessage=e=>{try{this.on(JSON.parse(e.data))}catch(q){}};r.onopen=()=>{this.r=r;this.f=f;this.tries=0;this.h.direct(true)};r.onclose=()=>{if(this.r===r){this.r=this.f=null;this.h.direct(false);setTimeout(()=>this.rtc(),1200)}};await pc.setLocalDescription(await pc.createOffer());await gathered(pc);this.relay({t:'offer',sdp:pc.localDescription.sdp})}catch(e){}setTimeout(()=>{this.busy=false;if(!this.direct&&(this.tries=(this.tries||0)+1)<4)this.rtc()},7000)}
 relay(o){this.box.seal(Object.assign({},o,{_i:this.id,_k:this.key,_w:this.w}),'h',b=>{if(this.use)this.use.pub(this.T+'/h',b);else for(const m of this.m)m.pub(this.T+'/h',b)})}
 send(o,fast){const d=fast?(this.f||this.r):this.r;if(d&&d.readyState==='open')d.send(JSON.stringify(o.t==='hi'?Object.assign({_w:this.w},o):o));else this.relay(o)}}
