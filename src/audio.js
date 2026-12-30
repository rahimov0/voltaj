import {loadSound,loadMotor} from './assets.js';import {MOTOR,VITES,perde} from './motor.js';import {CARS} from './sim.js';
// Ses: motor, aracın takımındaki çekiş döngülerinden çalar (src/motor.js, uretim/motor/cekis.py). Efekt, ortam ve arayüz sesleri ses.bin içindedir (uretim/ses.py).
// Yol: motor, efekt ve ortam ayrı kollardan geçer; büyük patlamada motor ile ortam kısa süre geri çekilir (cekil), sonra sıkıştırıcı ve taşma sınırlayıcı gelir.
// Tiz bilerek açılmaz: motorun gövdesi 100-400 Hz arasındadır, telefon için yapılan tiz güçlendirme sesi robotik yapıyordu
const cl=(v,a,b)=>v<a?a:v>b?b:v,ID=c=>CARS[c.car]?CARS[c.car].id:'kor',YAKIN=62,MOTORG=1.15,EFEKTG=1.35,
 // perdesi değişmeyecek sesler: işaretler ve arayüz
 TINI={say:1,basla:1,tur:1,al:1,kilit:1,uyari:1,bitis:1,tus:1,sec:1,korna:1};
// haritanın ortam sesi: deniz, uzak şehir, kır (kuş, böcek), rüzgâr
const ORT={neon:{sehir:.16},sanayi:{sehir:.16},sahil:{deniz:.2,sehir:.06},baku:{deniz:.08,sehir:.15},ciftlik:{kir:.3},kar:{ruzgar:.16},susa:{kir:.26,ruzgar:.09},kapadokya:{kir:.22,ruzgar:.1},dubai:{sehir:.14,ruzgar:.07},misir:{sehir:.17,ruzgar:.06}};
export class Audio3{constructor(){// ses hatası çizimi durdurmasın: hata bir kez bildirilir, oyun sürer
  for(const k of['engines','events','ambient']){const f=this[k];this[k]=(...a)=>{try{return f.apply(this,a)}catch(e){if(!this.hata){this.hata=e;setTimeout(()=>{throw e})}}}}
  this.on=true;this.h=1;this.eng=[];this.ra=new Map();this.v={motor:.6,efekt:.8};this.B=null;this.last={};this.son={};this.sr=0}
 // tarayıcı sesi yalnızca bir dokunuş/tuştan sonra açar; telefon araması, kilit gibi kesintilerden sonra da yeniden denenir
 get kapali(){return!this.x||this.x.state!=='running'}
 uyan(){if(this.x&&this.x.state!=='running'&&this.x.state!=='closed')try{const p=this.x.resume();p&&p.catch&&p.catch(()=>{})}catch(e){}}
 start(){if(this.x){this.uyan();return}try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}const K=window.AudioContext||window.webkitAudioContext;if(!K)return;const x=this.x=new K(),
   kaz=v=>{const g=x.createGain();g.gain.value=v;return g},suz=(t,f,g=0,q=.7)=>{const b=x.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;b.gain.value=g;return b},sik=(e,o,a,r,k)=>{const c=x.createDynamicsCompressor();c.threshold.value=e;c.ratio.value=o;c.attack.value=a;c.release.value=r;c.knee.value=k;return c},bag=(...a)=>a.reduce((p,q)=>(p.connect(q),q));
  this.mo=kaz(1);this.fx=kaz(1);this.or=kaz(1);this.ck=kaz(1);this.g=kaz(this.on?1:0);this.out=sik(-18,3,.005,.15,8);
  bag(this.mo,suz('highpass',50),this.ck,this.out,kaz(.72),sik(-3,20,.001,.08,0),kaz(.85),this.g,x.destination);bag(this.or,this.ck);bag(this.fx,suz('highpass',45),this.out);this.vol();x.resume&&x.resume();
  loadSound().then(b=>{const B=this.ac(b);this.C={};for(const k in B){const a=k.split('.')[0];(this.C[a]=this.C[a]||[]).push(B[k]);B[a]=B[a]||B[k]}this.B=B;this.uret()}).catch(()=>{})}
 ac(b){const d=new DataView(b),n=d.getUint32(0,true),sr=d.getUint32(4,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,8,n))),o=8+n,B={};for(const h of H){const q=new Int16Array(b,o+h.o*2,h.n),a=this.x.createBuffer(1,h.n,h.r||sr),f=a.getChannelData(0);for(let i=0;i<h.n;i++)f[i]=q[i]/32768;B[h.k]=a}return B}
 // turbo soluğu: motorun devriyle açılan hava sesi, içinde düdük yok
 uret(){const R=22050,a=this.x.createBuffer(1,R*2,R),d=a.getChannelData(0);let l=0,m=0;for(let i=0;i<d.length;i++){const n=Math.random()*2-1;l+=.22*(n-l);m+=.07*(l-m);d[i]=(l-m)*1.1}this.B.islik=a}
 // takımın döngüleri: G<ateşleme Hz>. Yalnız dinlenen araçlarınki indirilir
 motor(id){const s=MOTOR[id].s,M=this.M=this.M||{};return M[s]=M[s]||(M[s]={},loadMotor(s).then(b=>{const B=this.ac(b);const al=h=>Object.keys(B).filter(k=>k[0]===h).map(k=>[+k.slice(1),B[k]]).sort((a,b)=>a[0]-b[0]);M[s].k=al('K');M[s].o=al('G')}).catch(()=>{setTimeout(()=>delete M[s],4000)}),M[s])}
 vol(m,e){if(m!==undefined)this.v.motor=m;if(e!==undefined)this.v.efekt=e;if(this.x){this.mo.gain.value=this.v.motor*this.v.motor*MOTORG;this.fx.gain.value=this.or.gain.value=this.v.efekt*this.v.efekt*EFEKTG}}
 mute(m){this.on=!m;if(this.x)this.g.gain.value=m?0:1}
 // büyük olayda motor ile ortam dB kadar kısılır, s saniye sonra döner
 cekil(dB,s){const t=this.x.currentTime,p=this.ck.gain,h=Math.pow(10,-dB/20);if(this.ckT>t&&h>this.ckH)return;this.ckT=t+s;this.ckH=h;p.cancelScheduledValues(t);p.setTargetAtTime(h,t,.012);p.setTargetAtTime(1,t+s,.13)}
 loop(k,to){return this.dg(this.B[k],to,Math.random()*this.B[k].duration*.9)}
 // aynı olayın birkaç kaydı varsa (carp.1, carp.2…) üst üste iki kez aynısı çalınmaz
 play(k,v=1,r=1,pan=0,lp=0){const C=this.B&&this.C[k];if(!C||v<.02)return;const x=this.x,n=x.currentTime;if(this.last[k]&&n-this.last[k]<.045)return;this.last[k]=n;let c=Math.floor(Math.random()*C.length);if(C.length>1&&c===this.son[k])c=(c+1)%C.length;this.son[k]=c;
  const s=x.createBufferSource(),g=x.createGain();s.buffer=C[c];s.playbackRate.value=r*(TINI[k]?1:.94+Math.random()*.12);g.gain.value=Math.min(1.5,v);let e=s;if(lp){const f=x.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;e.connect(f);e=f}if(pan&&x.createStereoPanner){const p=x.createStereoPanner();p.pan.value=cl(pan,-.8,.8);e.connect(p);e=p}e.connect(g);g.connect(this.fx);s.start()}
 dg(b,to,bas=0){const s=this.x.createBufferSource(),g=this.x.createGain();s.buffer=b;s.loop=true;g.gain.value=0;s.connect(g);g.connect(to);s.start(0,bas);return{s,g}}
 mk(id,uzak){const x=this.x,m=MOTOR[id],f=x.createBiquadFilter(),g=x.createGain();f.type='lowpass';f.frequency.value=1500;f.Q.value=.4;g.gain.value=0;f.connect(g);const po=x.createGain();po.gain.value=0;po.connect(g);const e={id,m,f,g,po,gir:f,G:null,rpm:m.bos,gear:1,cut:0,ld:0,sp:0,on:0,uzak,vt:0,fz:Math.random()*9};if(m.ton){const b=x.createBiquadFilter();b.type='peaking';b.frequency.value=m.ton[0];b.gain.value=m.ton[1];b.Q.value=.8;b.connect(f);e.gir=b}
  let c=g;if(uzak&&x.createStereoPanner){e.pn=x.createStereoPanner();g.connect(e.pn);c=e.pn}c.connect(this.mo);
  if(!uzak){e.sk=this.loop('lastik',this.fx);if(this.B.gicir)e.gc=this.loop('gicir',this.fx);e.wi=this.loop('ruzgar',this.fx);e.ro=this.loop('yol',this.fx);e.to=this.loop('toprak',this.fx);e.su=this.loop('surtun',this.fx);if(m.tur)e.tu=this.loop('islik',g)}return e}
 // döngüler aynı anda başlar: hepsi aynı krank hızıyla döndüğü için geçişte dalgalanma olmaz. Uzak araçta her ikinci kayıt yeter
 // G gaza basılı, K gaz kesilmiş gerçek kayıtlardır; ikisi ayrı koldan çalar, gaz kesilince biri ötekine geçer
 bagla(e){const{o,k}=this.motor(e.id);if(!o)return;const kol=v=>{const g=this.x.createGain();g.gain.value=v;g.connect(e.gir);return g},on=e.ga=kol(1);if(k&&k.length&&e.uzak!==1){e.ka=kol(0);e.K=k.map(([r,b])=>({r,...this.dg(b,e.ka)}))}e.G=(e.uzak===1?o.filter((_,i)=>i%2===1||i===o.length-1):o).map(([r,b])=>({r,...this.dg(b,on)}))}
 kill(e){for(const l of[...e.G||[],...e.K||[],e.sk,e.gc,e.wi,e.ro,e.to,e.su,e.tu])if(l){try{l.s.stop()}catch(_){}l.g.disconnect()}e.g.disconnect();e.pn&&e.pn.disconnect()}
 // komşu iki devir kaydı arasında geçiş
 cal(L,r,t,dp){let j=0;while(j<L.length-2&&r>L[j+1].r)j++;const a=L[j],b=L[j+1],m=b?cl(Math.log(r/a.r)/Math.log(b.r/a.r),0,1):0;L.forEach((l,n)=>{l.s.playbackRate.setTargetAtTime(cl(r/l.r,.35,2.4)*dp,t,.02);l.g.gain.setTargetAtTime(n===j?Math.cos(m*1.5708):n===j+1?Math.sin(m*1.5708):0,t,.025)})}
 // egzoz patırtısı: gaz kesilince yanmamış yakıt egzozda patlar
 // L: patla() listesi (src/motor.js); aynı liste ateşi de çizer
 patir(e,L,k){const x=this.x,t=x.currentTime;for(const p of L){const s=x.createBufferSource(),g=x.createGain(),f=x.createBiquadFilter(),C=this.C.pat;let c=Math.floor(Math.random()*C.length);if(c===this.son.pat)c=(c+1)%C.length;this.son.pat=c;s.buffer=C[c];s.playbackRate.value=.72+Math.random()*.5;f.type='lowpass';f.frequency.value=900+2600*p.k*(.6+.4*Math.random());g.gain.value=k*(.15+.6*p.k);s.connect(f);f.connect(g);g.connect(e.po);s.start(t+p.t)}}
 // garajda araç seçilince motorunu iki kez gazlar
 dene(car){if(!this.x||!this.B)return;const c={car,v:0,in:{g:0},bosta:0},id=ID(c),n=this.dn=(this.dn||0)+1,b=performance.now();let t0=0,son=0;this.motor(id);const d=()=>{const t=this.x.currentTime,z=t-t0;if(n!==this.dn||z>2.7&&t0||performance.now()-b>9000){if(n===this.dn&&this.pr){this.kill(this.pr);this.pr=null}return}if(!this.motor(id).o){setTimeout(d,60);return}if(!t0){t0=son=t;setTimeout(d,30);return}c.bosta=z<.35?0:z<.8?.7:z<1.2?.08:z<1.85?1:0;c.in.g=c.bosta>.5?1:0;try{this.pr=this.sur(this.pr,c,z>2.3?Math.max(0,1-(z-2.3)/.35):1,t,cl(t-son,0,.1),{w:1,p:0,d:0,o:1})}catch(e){return}son=t;setTimeout(d,30)};d()}
 // yakındaki en çok üç rakip: S yarış, c dinleyen araç, h kameranın yönü. w yakınlık, p sağ-sol, d yaklaşma hızı
 rakip(S,c,h=c.h){const o=[];for(const q of S.cars){if(q===c||q.dead>0)continue;const x=q.x-c.x,z=q.z-c.z,d=Math.hypot(x,z);if(d>=YAKIN)continue;const vx=Math.sin(q.h)*q.v-Math.sin(c.h)*c.v,vz=Math.cos(q.h)*q.v-Math.cos(c.h)*c.v;o.push({c:q,id:q.car+'/'+q.n,u:d*(this.ra.has(q.car+'/'+q.n)?.8:1),w:Math.pow(1-d/YAKIN,1.3),p:(-x*Math.cos(h)+z*Math.sin(h))/Math.max(6,d)*.9,d:-(x*vx+z*vz)/(d||1)})}
  return o.sort((a,b)=>a.u-b.u).slice(0,3)}
 // h: hız sınıfının hız oranı. Vitesler sınıfın hızına bölünür, yavaş sınıfta da son vitese çıkılır
 // list: dinlenen araçlar (TV'de oyuncular, telefonda kendi aracı); komsu: rakip() çıktısı ya da null
 engines(list,kis=1,komsu=null){if(!this.x||!this.B)return;const t=this.x.currentTime,dt=cl(t-(this.te||t),0,.1);this.te=t;while(this.eng.length>list.length)this.kill(this.eng.pop());list.forEach((c,i)=>{this.eng[i]=this.sur(this.eng[i],c,kis/Math.sqrt(list.length),t,dt)});
  this.sr*=Math.exp(-dt*7);const K=list.length&&komsu||[];for(const[k,e]of this.ra)if(!K.some(u=>u.id===k)){this.kill(e);this.ra.delete(k)}for(const u of K)this.ra.set(u.id,this.sur(this.ra.get(u.id),u.c,kis*.55*u.w,t,dt,u))}
 sur(e,c,k,t,dt,u=null){const id=ID(c);if(!e||e.id!==id){if(e)this.kill(e);e=this.mk(id,u?u.o?2:1:0);e.pt=c.pt}if(!e.G)this.bagla(e);const m=e.m,V=VITES;
   if(!isFinite(e.rpm))e.rpm=m.bos;const v=Math.max(0,Math.abs(c.v)||0)/Math.pow(this.h||1,.8),dead=c.dead>0||c.dead===8||!isFinite(c.v);
   // bot ve uzak araçta gaz bilgisi yoksa hızlanmasına bakılır
   // drift frenle başlar: ilk anda gaz kesilmiş sayılıp egzoz patlamasın diye fren kısa bir süre beklenir
   const yk=c.yak>.2&&!c.air,kay=(c.drift>.3||yk)&&!c.air?1:0;e.bs=c.in&&c.in.b&&!kay?(e.bs||0)+dt:0;const on=(c.in&&c.in.g||c.bo||c.nitro>0)&&!(e.bs>.16)?1:0;e.vt+=dt;
   // yavaş ve düzensiz dalgalanma (-1..1): kayan tekerin devri ile lastiğin sesi hiçbir zaman sabit kalmaz, sabit kalınca robot gibi duyuluyordu (Kenan 2026-12-29)
   const T_=t+e.fz*9,dal=(Math.sin(T_*3.1)+Math.sin(T_*5.3+1.7)*.8+Math.sin(T_*8.9+.6)*.6)/2.4,da2=(Math.sin(T_*2.3+4)+Math.sin(T_*4.7+2.2)*.8+Math.sin(T_*7.3)*.6)/2.4;
   // vites: en az 0,7 sn aynı viteste kalır; düşürmede devir kısa bir an yükselir (ara gaz). Düşürmede vites tıkırtısı çalınmaz: frende eşit aralıklı "tık tık tık" duyuluyordu (Kenan 2026-12-29)
   if(!m.ev&&!dead&&!c.air){if(v>V[e.gear]&&e.gear<5&&e.vt>.7){e.gear++;e.vt=0;e.cut=m.dg;if(!u)this.play('vites',.3*k,m.dg>.13?.85:1.15)}else if(e.gear>1&&v<V[e.gear]*.62&&v<V[e.gear-1]*.9&&e.vt>.4){e.gear--;e.vt=0;e.ara=.12+Math.random()*.1}}
   const sag=m.red-m.bos;let want=c.bosta!==undefined?(m.ev?m.red*.6*c.bosta:m.bos+sag*c.bosta):m.ev?v/74*m.red:Math.max(m.bos*(on?1.25:1.02),m.red*.97*Math.pow(v/V[e.gear],1.35));if(!m.ev&&e.gear===1&&on&&c.bosta===undefined)want=Math.max(want,m.bos+sag*(v<1.5?.38:.45));if(on&&!m.ev)want*=1+.4*cl(c.pat||0,0,1)*(1-want/m.red);if(yk)want=m.red*(.8+.07*dal);else if(kay)want=Math.min(m.red*.95,want*(1.06+.055*dal));if(c.air&&on)want=m.red;if(e.ara>0){e.ara-=dt;want*=1.07}want=Math.min(want,m.red*(m.ev?1.2:1));
   // gaz bırakılınca devir düşer: gerçek arabada da kayan araç motoru aşağı çeker. Aynı perdede asılı kalınca ses org gibi duyuluyordu
   e.of=on?0:(e.of||0)+dt;if(!on&&!m.ev&&c.bosta===undefined){const z=cl((e.of-.15)/1.3,0,1);want=Math.max(m.bos*1.02,want*(1-.26*z*z*(3-2*z)))}
   e.cut=Math.max(0,e.cut-dt);e.rpm+=(want-e.rpm)*(1-Math.exp(-dt*(e.cut>0?18:m.red<3200?6:10)));const kes=!m.ev&&on&&e.rpm>m.red*.985&&!kay;e.ld+=((e.cut>0?.1:kes?.8+.16*dal:on?kay?.9+.1*da2:1:0)-e.ld)*(1-Math.exp(-dt*(on?16:9)));const r=Math.max(m.ev?150:m.bos*.9,e.rpm),dev=r/m.red,dp=u?cl(1+u.d/340,.8,1.3):1;
   // perde ve güç gerçek motordaki gibi düzensiz titrer (eşit aralıklı titreşim robotik duyuluyordu)
   e.j=(e.j||0)*(1-Math.min(1,dt*9))+(Math.random()-.5)*Math.sqrt(dt)*(on?.06:.12);e.ja=(e.ja||0)*(1-Math.min(1,dt*6))+(Math.random()-.5)*Math.sqrt(dt)*2.4;
   if(e.G){const p=perde(m,e.G[0].r,e.G[e.G.length-1].r,dev)*(1+cl(e.j,-.03,.03)),q=e.K?cl(e.ld*1.15,0,1):1;this.cal(e.G,p,t,dp);if(e.K){this.cal(e.K,p,t,dp);e.ga.gain.setTargetAtTime(Math.sin(q*1.5708),t,.03);e.ka.gain.setTargetAtTime(Math.cos(q*1.5708)*.8*(1+cl(e.ja,-.35,.35)),t,.05)}}
   if(!on&&e.on&&!dead){if(m.tur>.25&&e.sp>.55&&(!u||u.o))this.play('bosal',m.tur*.3*k,.8+.4*Math.random())}e.on=on;e.sp+=((on?cl(dev*1.5-.25,0,1):0)-e.sp)*(1-Math.exp(-dt*(on?2.4:5)));
   // patlama kendi kolundan çalar: motor kısılırken o kısılmaz. Ateş çizilmeyen garajda patlama sesi de yoktur
   e.po.gain.setTargetAtTime(1/(.3+.7*e.ld),t,.03);if(m.pat&&!dead&&(!u||u.o||u.w>.45)){const L=c.pt&&c.pt!==e.pt?c.pt:null;e.pt=c.pt;if(L)this.patir(e,L,1.15*m.pat)}
   // gaz kesilince gazsız kayda geçer ve kısılır (gazsız kaydı olmayan motor boğuklaşır); son hızda rüzgâra yer açar
   e.f.frequency.setTargetAtTime((u&&!u.o?600+3400*u.w*u.w:6000)*(e.K?.5+.5*e.ld:.2+.8*e.ld*e.ld),t,.035);e.g.gain.setTargetAtTime(dead?0:(m.ev?cl(dev*3,.05,1)*(.35+.35*e.ld):(e.K?.4:u?.4:.34)+(e.K?.42:u?.42:.48)*e.ld+.18*dev)*(1-.28*cl((v-48)/24,0,1))*k*m.kz,t,.04);if(e.pn)e.pn.pan.setTargetAtTime(cl(u.p,-.9,.9),t,.06);
   if(e.tu){e.tu.g.gain.setTargetAtTime(m.tur*.12*e.sp*e.sp,t,.05);e.tu.s.playbackRate.setTargetAtTime(.6+.7*e.sp*(.6+.4*dev),t,.05)}
   if(u)return e;const boz=this.kar||c.air||dead?0:Math.max(this.tz?this.tz(c.s):0,.7*cl(c.boz||0,0,1)),yan=Math.abs(c.vl||0),sl=dead||c.air?0:yk?.72+.1*da2:c.drift>.3?cl(.35+yan/22,0,1):c.in&&c.in.b&&v>18?Math.min(.2,.5*e.bs)*cl((v-18)/14,0,1):yan>3.4?cl(yan/14,.2,.6):0;const sg=sl*(this.kar?.12:.62*(1-.85*boz))*k,ac=cl(yan/16,0,1);
   // lastik iki kattan oluşur: altta asfalta sürtünme, üstünde kayma açısıyla açılan gıcırtı. İkisi de ayrı ayrı dalgalanır
   e.sk.g.gain.setTargetAtTime(sg*(.86+.14*dal),t,.06);e.sk.s.playbackRate.setTargetAtTime((.84+ac*.12+v/420+.05*da2)*(this.kar?.45:1),t,.09);
   if(e.gc){e.gc.g.gain.setTargetAtTime(this.kar||!yk&&c.drift<=.3&&yan<=3.4?0:sg*(.25+.75*ac)*(.72+.28*da2),t,.07);e.gc.s.playbackRate.setTargetAtTime(.86+ac*.1+v/700+.055*dal,t,.08)}
   e.wi.g.gain.setTargetAtTime(dead?0:Math.pow(cl(v/68,0,1.2),2.4)*.42*k*(c.bo||c.nitro>0?1.4:1),t,.1);e.wi.s.playbackRate.setTargetAtTime(.75+v/120,t,.1);e.ro.g.gain.setTargetAtTime(dead||c.air?0:cl(v/60,0,1)*(this.kar?.3+sl*.4:.26*(1-.6*boz))*k,t,.05);e.ro.s.playbackRate.setTargetAtTime((.7+v/140)*(this.kar?.62:1),t,.1);
   // toprak yol ve bozuk zemin: tekerin altında çakıl. Bariyere sürtünme: sac sesi, temas sürdükçe
   e.to.g.gain.setTargetAtTime(boz*cl(v/32,0,1)*.6*k,t,.08);e.to.s.playbackRate.setTargetAtTime(.75+v/130+sl*.12,t,.1);e.su.g.gain.setTargetAtTime(dead?0:this.sr*cl(v/20,.2,1)*k,t,.03);e.su.s.playbackRate.setTargetAtTime(.8+v/160,t,.06);return e}
 // near(e): olayın dinleyiciye yakınlığı 0..1. Uzaktaki olay kısık ve boğuk duyulur
 events(ev,near){if(!this.x||!this.B)return;let sc=0;for(const e of ev){const w=near(e),P=(k,v,r,lp)=>this.play(k,v*w*w,r,0,lp||(w<.55?1400+w*5000:0)),me=w>.9;
  if(e.t==='beep')this.play('say',.8),this.cekil(3,.3);else if(e.t==='go')this.play('basla',.95),this.cekil(3,.5);if(e.t==='kill'&&me)this.play('al',.7,.75);if(w<.12)continue;
  switch(e.t){case'boom':P('patla',1.25);if(w>.5)this.cekil(5*w,.3);setTimeout(()=>P('carp',.5,.7),420);break;case'su':P('surt',.4+.4*Math.min(1,e.v/45),.5);P('gec',.35,.55);break;case'sars':if(me)this.play('inis',.08+.3*e.p,1.4);break;case'burst':e.k==='koni'?P('carp2',.4,1.5):e.k==='tas'?P('carp2',.8,.75):e.k==='saman'?(P('inis',.5,.7),P('surt',.25,.6)):e.k==='varil'?P('varil',.9):e.k==='atis'?P('carp2',.6,1.25):P('patla2',.9);break;case'wave':P('dalga',.95);if(w>.5)this.cekil(3,.2);break;
   case'hit':if(e.p>1.2){P('carp',1);P('kirik',.3,1.1);if(me)this.cekil(5,.25)}else P('carp2',.85);break;
   case'scrape':if(me)this.sr=Math.max(this.sr,Math.min(1,.15+e.p*.05));if(sc++<2&&e.p>4){const g=Math.min(1,.2+e.p*.045);e.p>11?(P('carp',g,1.08-Math.min(.25,e.p*.008)),e.p>18&&P('kirik',Math.min(.5,e.p*.015),1.05),me&&this.cekil(4,.2)):P('carp2',g)}break;
   case'pick':if(me)this.play('al',.6);break;case'use':({nitro:()=>P('nitro',.9),gudum:()=>P('fuze',.9),atis:()=>P('atis',.75),kalkan:()=>P('kalkan',.75),tamir:()=>P('tamir',.7),mayin:()=>P('mayin',.75),simsek:()=>P('mayin',.4,1.3)}[e.k]||(()=>{}))();break;
   case'korna':P('korna',.7);break;case'sapla':{const g=Math.min(1,.35+e.p*.03);P('inis',g,.62);P('surt',g*.6,.5);break}case'kac':if(this.x.currentTime>(this.kacT||0)){this.kacT=this.x.currentTime+18+Math.random()*22;P('kac',.26,.86+Math.random()*.3)}break;case'bolt':P('simsek',1);break;case'zap':P('carp2',.6,1.4);if(me)this.cekil(4,.25);break;case'block':P('kalkan',.6,1.3);break;case'sbreak':if(!e.q)P('kirik',.8);break;case'land':if(e.p>4)P('inis',Math.min(1,e.p*.06));break;case'fall':P('patla2',.6,.6);break;case'uc':P('gec',.8,.6);break;case'carpti':P('carp',Math.min(1.1,.35+e.p*.04),.8);P('kirik',.45,.9);if(me)this.cekil(5,.3);break;
   case'near':case'dodge':if(me)this.play('gec',.7);break;case'jumpok':break;case'lock':if(me)this.play('kilit',.6);break;case'lap':if(me)this.play('tur',.7);break;case'fin':if(me)this.play('bitis',.9);break;case'cyc':if(me)this.play('tus',.6,1.2)}}}
 alarm(d){if(!this.x||!this.B)return;const t=this.x.currentTime;if(d<150&&t>(this.al||0)){this.al=t+cl(d/110,.22,.7);this.play('uyari',.55,d<30?1.2:1);this.cekil(2,.2)}}
 // kar: lastik gıcırdamaz, ezilen karın boğuk hışırtısı ve dağ rüzgârı duyulur. tr: pistin kendisi, toprak yol aralıkları için (tozlu: [[başı, sonu]])
 ambient(th,lv,tr){this.kar=th==='kar';if(tr!==this.tr){this.tr=tr;this.tz=tr&&(tr.toprak?()=>1:tr.tozlu?s=>tr.tozlu.some(([a,b])=>s>a&&s<b)?1:0:null)}if(!this.x||!this.B)return;const t=this.x.currentTime,O=ORT[th]||ORT.neon;if(!this.am){this.am={};for(const k of['deniz','sehir','kir','ruzgar'])if(this.B[k])this.am[k]=this.loop(k,this.or)}
  for(const k in this.am)this.am[k].g.gain.setTargetAtTime((O[k]||0)*lv,t,.8);if(this.am.ruzgar)this.am.ruzgar.s.playbackRate.setTargetAtTime(.62,t,.8)}
 // çevredeki insanların uğultusu. v: 0-1, yakındaki kişi sayısından
 // tezahürat: 2 saniyelik kayıt başa sarınca kulağı yoruyordu (Kenan 2026-12-29). Kalabalığın yanından geçerken bir kez, seyrek ve her seferinde başka perdede duyulur; serbest gezintide hiç
 halk(v){if(!this.x||!this.B||!this.B.kalabalik)return;const t=this.x.currentTime;if(v<.12||t<(this.hkT||0))return;this.hkT=t+9+Math.random()*12;const s=this.x.createBufferSource(),g=this.x.createGain(),b=this.B.kalabalik,k=.82+Math.random()*.3,d=b.duration/k;s.buffer=b;s.playbackRate.value=k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(Math.min(1,v)*.22,t+d*.35);g.gain.linearRampToValueAtTime(0,t+d);s.connect(g);g.connect(this.or);s.start(t);s.stop(t+d)}
 // arayüz: tuşa dokunma sesi
 tik(k='tus',v=.55){if(this.x&&this.B)this.play(k,v)}}
