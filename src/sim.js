import {yanAg,yanBul} from './yan.js';import {TRACKS,at,project,wrap,span,ground,altOff,idx,setTrack,rampaY,rampaE,bozuk,engebe,buzlu,ucurum,acik,PAY,T,L,DS,N,K,W,slope} from './track.js';
// Araçlar: özgün tasarımlar. turn: direksiyon tepkisi, dr: drift kabiliyeti, xp: kilit puanı
export const CARS=[
 {id:'kor',sn:'B',name:'Kor GT',tag:'Dengeli',top:63,acc:25,grip:49,mass:1.0,hp:180,turn:9,dr:1,xp:0},
 {id:'boz',sn:'B',name:'Bozkır V8',tag:'Hızlı kalkış',top:62.5,acc:30,grip:44,mass:1.2,hp:198,turn:7.6,dr:1.25,xp:0},
 {id:'kale',sn:'D',name:'Kale 4x4',tag:'Dayanıklı',top:61,acc:24.5,grip:49,mass:1.6,hp:261,turn:7.2,dr:.85,xp:0,kar:1},
 {id:'sim',sn:'A',name:'Simge R',tag:'Hızlı ve kırılgan',top:65.5,acc:26,grip:53,mass:.85,hp:148,turn:10,dr:.9,xp:0},
 {id:'cita',sn:'A',name:'Çıta RS',tag:'Viraj ustası',top:63,acc:29,grip:57,mass:.8,hp:158,turn:11.5,dr:1,xp:2500},
 {id:'tul',sn:'B',name:'Tulpar',tag:'Drift ustası',top:63.5,acc:26,grip:46,mass:1.0,hp:176,turn:9.6,dr:1.6,xp:6000},
 {id:'bal',sn:'C',name:'Balaban',tag:'Tank gibi',top:61.5,acc:23,grip:44,mass:2.0,hp:324,turn:6.6,dr:.75,xp:11000},
 {id:'met',sn:'A',name:'Meteor LM',tag:'En hızlı',top:68.5,acc:25,grip:54,mass:.75,hp:126,turn:10.5,dr:.8,xp:18000},
 {id:'vol',sn:'A',name:'Volta E',tag:'Anında tork',top:63.5,acc:34,grip:51,mass:1.25,hp:180,turn:9,dr:.9,xp:4000},
 {id:'vez',sn:'C',name:'Vezir',tag:'Ağır ve dengeli',top:63,acc:25,grip:50,mass:1.35,hp:216,turn:7.8,dr:1.05,xp:0},
 {id:'fin',sn:'D',name:'Fındık',tag:'Minik ve çevik',top:59.5,acc:29,grip:54.5,mass:.6,hp:133,turn:13,dr:1.1,xp:1200},
 {id:'sal',sn:'C',name:'Saltanat',tag:'Uzun ve heybetli',top:62,acc:24,grip:46,mass:1.8,hp:288,turn:6.8,dr:1.35,xp:9000},
 // arazi: toprakta daha iyi tutunur, çamura ve balyaya az takılır
 {id:'dag',sn:'C',name:'Dağcı',tag:'Arazi: her yere çıkar',top:60.5,acc:26,grip:49,mass:1.5,hp:240,turn:8,dr:.95,xp:0,arazi:1},
 {id:'har',sn:'D',name:'Harman 90',tag:'Traktör: çekişi bol',top:58.8,acc:29,grip:47,mass:2.1,hp:306,turn:8.6,dr:.8,xp:0,arazi:1},
 {id:'cek',sn:'C',name:'Çekirge',tag:'Arazi: hafif ve oynak',top:60,acc:29,grip:49,mass:.7,hp:146,turn:12,dr:1.45,xp:1800,arazi:1},
 {id:'yay',sn:'D',name:'Yayla',tag:'Arazi: saman yüklü',top:61.5,acc:26,grip:47,mass:1.5,hp:232,turn:7.9,dr:1.05,xp:3200,arazi:1},
 {id:'dev',sn:'B',name:'Dev Adım',tag:'Canavar kamyonet',top:61.5,acc:28.5,grip:46,mass:2,hp:320,turn:7.3,dr:1.25,xp:8000,arazi:1},
 // Sovyet ve Anadolu eskileri, sonra süper arabalar (uretim/yeni.mjs)
 {id:'alt',sn:'D',name:'Altılı',tag:'Eski toprak, arkadan itişli',top:60.5,acc:26,grip:45,mass:1.0,hp:182,turn:9.4,dr:1.5,xp:0,yay:1.5},
 {id:'yed',sn:'D',name:'Yeddi',tag:'Krom burun, yana yana gider',top:61,acc:26.5,grip:44.5,mass:1.02,hp:184,turn:9.2,dr:1.6,xp:0,yay:1.45},
 {id:'bar',sn:'D',name:'Barja 24',tag:'Ağır, yumuşak, uzun yol',top:62,acc:24.5,grip:45.5,mass:1.42,hp:238,turn:7.9,dr:1.35,xp:0,yay:1.8},
 {id:'koz',sn:'D',name:'Kozlik 469',tag:'Çukur tanımaz',top:59.6,acc:27,grip:47,mass:1.6,hp:262,turn:8,dr:1.05,xp:0,arazi:1,yay:1.5},
 {id:'mar',sn:'D',name:'Marşrut 65',tag:'Minibüs: çarpan pişman olur',top:60,acc:24.5,grip:46,mass:2,hp:318,turn:7,dr:1,xp:0,yay:1.6},
 {id:'knt',sn:'D',name:'Kanat 131',tag:'Mahalle efsanesi',top:61.2,acc:26.5,grip:46,mass:1.0,hp:180,turn:9.6,dr:1.45,xp:0,yay:1.35},
 {id:'xez',sn:'A',name:'Xəzər V12',tag:'Hiper: düzlükte yakalanmaz',top:67.5,acc:25,grip:53,mass:.88,hp:142,turn:10.2,dr:.85,xp:0,yay:.6},
 {id:'alv',sn:'A',name:'Alov RS',tag:'Dev kanat, virajda yapışır',top:64,acc:28,grip:58,mass:.85,hp:146,turn:11.2,dr:.95,xp:0,yay:.6},
 {id:'qar',sn:'A',name:'Qartal 12',tag:'Uzun burun, bol tork',top:66,acc:27,grip:49.5,mass:1.08,hp:172,turn:9.4,dr:1.2,xp:5000,yay:.75}];
// fren ve havada çeviklik aracın tutuşundan, ağırlığından ve direksiyonundan gelir. Kor GT 1 sayılır
for(const c of CARS){const s=(v,a,b)=>Math.max(a,Math.min(b,v));c.fren=s(1+(c.grip-49)*.012-(c.mass-1)*.12,.82,1.18);c.hava=s(Math.pow(c.turn/9,.6)/Math.pow(c.mass,.25),.7,1.35)}
// gövde yaylanması: y yaylanan değer {x,v}, h hedef, f saniyedeki salınım, z sönüm (1 altı biraz sallanır). Uzun karede de kararlıdır (örtük çözüm)
export const yaylan=(y,h,dt,f,z)=>{const w=6.2832*f,a=1+2*dt*z*w,b=dt*w*w,d=1/(a+dt*b),x=(a*y.x+dt*y.v+dt*b*h)*d;y.v=(y.v+b*(h-y.x))*d;y.x=x;return x};
// Hız sınıfları: yarış tek sınıfta sürülür. h: A sınıfına göre hız. Araç hangi sınıftan olursa olsun o yarışın hızına ayarlanır,
// araçlar arasındaki fark (ivme, tutuş, ağırlık) korunur. Yavaş sınıfta tutunma da azalır: virajlar yine fren ister
export const SINIF=[{k:'D',ad:'D · Yavaş',h:.6},{k:'C',ad:'C · Orta',h:.74},{k:'B',ad:'B · Hızlı',h:.87},{k:'A',ad:'A · En hızlı',h:1}];
export const sinifla=(c,n)=>{const h=(SINIF[n]||SINIF[3]).h;return h===1?{...c,h}:{...c,h,top:c.top*h,acc:c.acc*Math.pow(h,.85),grip:c.grip*Math.pow(h,1.45),fren:c.fren*Math.pow(h,.9)}};
// Haritanın araçları: her pistin her sınıfında o yere yakışanlar. Sıra garajdaki sıradır; her listede puansız açık en az bir araç bulunur
const FILO={
 neon:['fin knt kale alt','vez sal bal yed','kor boz tul vol','xez sim alv cita met vol'],
 sahil:['knt bar fin kale','vez sal cek bar','kor tul boz qar','qar sim xez cita met'],
 sanayi:['koz mar kale yay har','bal dag vez mar','boz kor dev tul','alv sim vol met qar'],
 istanbul:['knt mar yed fin','vez knt sal bal dag','kor boz tul vol','sim xez alv cita vol met'],
 ciftlik:['har koz yay kale','dag cek yay koz','dag cek dev boz','dag dev cek boz'],
 baku:['alt yed bar koz mar','bar yed vez koz sal','kor boz qar tul vez','xez alv qar sim met cita vol'],
 erzurum:['koz kale har yay','dag cek koz kale','dev dag cek har','kale dev dag cek yay'],
 susa:['koz alt yed bar mar','yed bar cek knt dag','kor boz tul dag vez','xez alv qar cita sim'],
 kapadokya:['knt koz mar yed bar','yed dag bar vez cek','kor boz tul dag qar','xez alv qar sim cita'],
 dubai:['fin knt alt kale','vez sal bal dag','kor boz tul vol dev','xez alv qar sim cita met vol'],
 misir:['alt yed mar koz fin','bar vez sal dag yed','kor boz tul dag bal','xez alv qar cita sim']};
// trafiğin bütün şeritlerde yarışla aynı yöne aktığı yollar
const tekyon=()=>T.id==='istanbul'||!!T.tekyon;
// yol kenarında duran ve serbest gezintide trafikte giden gündelik araçlar
export const gunluk=id=>((FILO[id]||FILO.neon)[0]+' vez knt').split(' ').map(k=>CARS.findIndex(c=>c.id===k));
export const filo=(pist,sinif)=>{const t=TRACKS[pist]||TRACKS[0],f=(FILO[t.id]||FILO.neon)[SINIF[sinif]?sinif:3];return f.split(' ').map(k=>CARS.findIndex(c=>c.id===k))};
// karlı haritaya alçak spor araç giremez, serbest seçimde de (Kenan 2026-12-29)
export const karaUygun=(pist,i)=>!(TRACKS[pist]&&TRACKS[pist].kar)||karci(CARS[i]);
// serbest değilse araç haritanınkilerden olur: seçilen oradaysa o, değilse o haritada son sürülen, o da yoksa açık olan ilki
export const uygun=(car,pist,sinif,xp=0,son)=>{const f=filo(pist,sinif),ok=i=>f.includes(i)&&CARS[i].xp<=xp;return ok(car)?car:ok(son)?son:f.find(ok)??f[0]};
// oyuncunun aracını yarışa uydurur. sec: garajda en son seçtiği, hat: her haritada son sürdüğü
export const aracSec=(p,c,xp)=>{const k=c.pist+'.'+c.sinif,h=p.hat=p.hat||{},s=p.sec===undefined?p.car|0:p.sec;p.car=c.serbest&&(!CARS[s]||karaUygun(c.pist,s))?CARS[s]&&CARS[s].xp<=xp?s:0:uygun(s,c.pist,c.sinif,xp,h[k]);h[k]=p.car;return p.car};
export const POW={
 gudum:{name:'Güdüm',col:'#f2503f'},dalga:{name:'Dalga',col:'#a878e8'},atis:{name:'Atış',col:'#f0a83c'},simsek:{name:'Şimşek',col:'#4f9be8'},
 mayin:{name:'Mayın',col:'#e85fae'},nitro:{name:'Nitro',col:'#5fd487'},kalkan:{name:'Kalkan',col:'#6fd3e6'},tamir:{name:'Tamir',col:'#f3f6ff'}};
export const PK=Object.keys(POW);
export const COLS=['#a3161c','#12427e','#c98a12','#1f5b3a','#d5d8da','#b8450f','#3f2c66','#15606b','#7d7f83','#6d7a1f','#060708','#7a5230'];
export const RIMS=['Orijinal','Spor','Beş kol','Aero'];
export const NEONS=[['Kapalı',null],['Araç rengi','oto'],['Buz','#5fe6ff'],['Kırmızı','#ff3a2a'],['Yeşil','#7fe04a'],['Turuncu','#ff8a2a'],['Mor','#8f6bff']];
export const KAPS=['Düz','Yarış şeridi','İki renk','Çapraz','Petek','Yırtık'];
export const NITS=[['Yeşil','#46ff86'],['Mavi','#3da2ff'],['Alev','#ff8a2a'],['Pembe','#ff4fc0']];
const BOT=['Poyraz','Şahin','Lodos','Tufan','Bora','Kaya','Demir','Deniz','Yıldız','Karan','Efe','Alaz'];
const BAG=['gudum','gudum','gudum','atis','atis','atis','dalga','dalga','mayin','mayin','mayin','nitro','nitro','kalkan','kalkan','tamir','tamir','simsek'];
// oyunun zarı. Testler tohum() ile aynı yarışı yeniden oynatabilir
let zar=Math.random;
export const tohum=n=>{if(n===undefined){zar=Math.random;return}let a=n>>>0;zar=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const cl=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+zar()*(b-a),dw=(a,b)=>{let d=wrap(a-b);return d>L/2?d-L:d},ang=a=>Math.atan2(Math.sin(a),Math.cos(a));
// kutunun yeni türü onu alacak sıradaki araca göredir: önde giden daha çok savunma, geride kalan daha çok yetişme gücü bulur
const ONB=['kalkan','mayin','kalkan','mayin','tamir','dalga'],ARB=['nitro','simsek','gudum','nitro','gudum'];
const pickType=(o=.5)=>{const u=zar(),B=u<.45&&o<.15?ONB:u<.45&&o>.6?ARB:BAG;return B[zar()*B.length|0]};
export const G=27;
const UC=1.35; // uçurumdan düşüşün süresi, saniye
// Karlı pistin zemini, kuru asfalta göre tutunma payı: sıkışmış kar, çıplak buz, yol kenarındaki yumuşak kar. Dişli koca lastik karda daha iyi tutunur.
// derin: yol kenarındaki derin karın çekişi (m/s²), yol: kara uygun olmayan alçak araca bütün yolda binen direnç
export const KAR={kar:.35,buz:.07,kenar:.27,arazi:1.2,cekis:.29,derin:12,yol:5,duvar:1.5,gom:.2,sur:.0012,arka:.82,gaz:.42,yardim:.4};
export const karci=c=>!!(c.arazi||c.kar);// karda gidebilen araç: arazi aracı ya da dört çeker
const derinKar=(s,d)=>cl((Math.abs(d)-W[idx(s)]+3.1)/1.7,0,1);
const tozlu=s=>{if(T.tozlu)for(const z of T.tozlu)if(s>z[0]&&s<z[1])return true;return false};
const karda=(s,d,a)=>{const b=buzlu(s,d),e=Math.max(0,Math.min(1,(Math.abs(d)-W[idx(s)]+1.9)/.9)),k=KAR.kar+(KAR.kenar-KAR.kar)*e;return(k+(KAR.buz-k)*b*(1-e))*(a?1+(KAR.arazi-1)*(1-b*.7):.8)};
export function makePads(){const o=[],add=(s,d,h)=>{const p=at(s,d);o.push({s,d,x:p.x,y:p.y+(h||0),z:p.z,type:pickType(),cd:0})};
 for(const s of T.rows){const w=W[idx(s)]-3.6,a=altOff(s);for(let j=0;j<4;j++)add(s,-w+j*w*2/3);if(a===a&&Math.abs(a)>16)add(s,a)}
 // rampaların uçuş yolunda havada güç
 for(const r of T.ramps)add(wrap(r.s+r.l+16),r.alt?altOff(wrap(r.s+r.l+16)):r.d,3.6);return o}
// Zorluk = karar kalitesi. Araç hızı, ivmesi ve hasarı oyuncuyla birebir aynıdır.
// ilk araç bitirdikten sonra ötekilere kalan süre
export const SON=90;
const UZ=[2.25,6.05,9.1,4.3];// ağır araçların yarı boyu
// zorluk sırası: kimlik, görünen ad, yarış puanının katı
export const ZORLUK=[['kolay','Acemi',.7],['ara','Kolay',.85],['orta','Orta',1],['zor','Zor',1.5]],zorAd=k=>(ZORLUK.find(z=>z[0]===k)||ZORLUK[2])[1];
const DIFF={ara:{kar:.9,es:.09,ya:.9,corner:.73,cap:.9,react:.26,noise:1.4,fire:2,boost:.5,drift:.1,alt:.28,dodge:.3,smart:.5},kolay:{kar:.83,es:.12,ya:.88,corner:.65,cap:.85,react:.34,noise:2.2,fire:2.8,boost:.25,drift:0,alt:.15,dodge:.12,smart:.3},orta:{kar:.92,es:.07,ya:.91,corner:.81,cap:.955,react:.18,noise:.8,fire:1.4,boost:.7,drift:.22,alt:.4,dodge:.5,smart:.7},zor:{kar:1.05,ya:.965,corner:.9,cap:1.01,react:.09,noise:.2,fire:.6,boost:1,drift:.6,alt:.6,dodge:.85,smart:1}};
export class Sim{
 // entrants:[{id,name,car,col,rim,neon,kap,nit}]
 constructor(entrants,{bots=8,diff='orta',laps=3,track=0,sinif=3,serbest=false,gez=false,trafik=0,agir=false}={}){setTrack(track);this.gez=!!gez;this.trf=!gez&&trafik>0;/* trf: trafikte yarış */// gez: serbest gezinti. Yarış, güç, hasar ve bitiş yok; yolun iki yönünde de gidilir
  this.track=track;this.sinif=SINIF[sinif]?sinif:3;const vit=T.bitis&&laps>50?T.vitrin:0;this.vit=vit;// vit: lobideki gösteri sürüşü, yolun güzel yerinden başlar
  this.laps=gez?1e9:T.bitis&&!vit?1:laps;this.zor=DIFF[diff]?diff:'orta';this.diff=DIFF[this.zor];this.t=gez?2:-4.2;this.over=false;this.ev=[];this.shots=[];this.mines=[];this.domes=[];this.waves=[];this.nid=1;this.cars=[];this.firstDone=0;this.stat={};
  const used=new Set(entrants.map(e=>e.col)),free=COLS.map((_,i)=>i).filter(i=>!used.has(i)),names=[...BOT].sort(()=>zar()-.5),R=n=>zar()*n|0;
  // botlar haritanın araçlarını sürer. Serbest yarışta çoğunlukla yarışın sınıfından seçerler; toprak yolda arazi araçları önce gelir
  const fl=filo(track,this.sinif),sec=()=>{if(!serbest)return fl[R(fl.length)];const ar=!!T.toprak&&zar()<.6,u=CARS.map((_,i)=>i).filter(i=>T.kar?karci(CARS[i]):!!CARS[i].arazi===ar),k=u.filter(i=>CARS[i].sn===SINIF[this.sinif].k),l=k.length&&zar()<.7?k:u;return l[R(l.length)]};
  const grid=[];for(let i=0;i<bots;i++)grid.push({id:'b'+i,name:names[i%12],car:sec(),col:free.length?free.splice(R(free.length),1)[0]:i%12,rim:R(4),neon:0,kap:zar()<.55?0:R(6),nit:R(4),bot:true});
  // trafik (gezintide ve trafikte yarışta): haritanın gündelik araçları, kendi şeridinde gider. ag: 1 otobüs, 3 kamyon (src/agir.js), yalnız çizebilen ekran isterse
  const akis=[];if(trafik>0){const G=gunluk(T.id),AG=agir&&T.id!=='ciftlik'?tekyon()?[1,3,3]:T.id==='susa'?[3]:[3,1]:[];for(let i=0;i<trafik;i++)akis.push({id:'t'+i,name:'',ag:AG.length&&i%4===2?AG[(i>>2)%AG.length]:0,car:G[R(G.length)],col:[4,8,10,1,11,4,3,0,8,9][R(10)],npc:1})}
  this.ny=grid.length+entrants.length;[...grid,...entrants,...akis].forEach((e,i)=>{if(e.ag)e.car=21;let spec=sinifla(CARS[e.car]||CARS[0],this.sinif);if(e.npc)spec={...spec,hp:e.ag?120:46,mass:e.ag?3.6:spec.mass,grip:Math.max(spec.grip,30)};const s=vit?vit-i*7:gez?24+(entrants.length+bots-i)*9:L-10-i*7,d=gez?W[idx(s)]*.45:i%2?4.2:-4.2,p=at(s,d);
   this.cars.push({n:i,id:e.id,name:e.name,car:e.car,col:e.col,rim:e.rim|0,neon:e.neon|0,kap:e.kap|0,nit:e.nit|0,plk:e.plk||'',bot:!!e.bot,npc:e.npc|0,ag:e.ag|0,uz:e.ag?UZ[e.ag]:2.25,en:e.ag?1.27:1.01,sny:0,human:!e.bot&&!e.npc,spec,x:p.x,y:p.y,z:p.z,ry:p.y,h:p.h,v:0,vl:0,yaw:0,s,d,i:-1,lap:vit||gez?0:-1,hp:spec.hp,slots:[],in:{st:0,g:0,b:0,n:0},
    nitro:0,shield:0,shHp:0,shock:0,spin:0,dead:0,ghost:0,air:false,airT:0,vy:0,sus:0,susV:0,pitch:0,roll:0,yat:0,stuck:0,done:0,pos:i+1,wrecks:0,kills:0,lapT:0,best:0,axl:0,warn:0,warnD:0,lastHit:null,
    boost:25,bo:false,drift:0,dd:0,dr:0,dq:0,da:0,dT:0,dP:0,oil:0,cam:0,su:0,isl:0,sarK:0,boz:0,eg:0,sarT:0,cd:0,lockT:0,lock:-1,mineD:99,pts:0,rel:{},hz:0,
    tg:d,tgT:0,fireT:rnd(2,6),jink:0,sti:0,seen:{},alt:false,altL:-9,skill:rnd(this.diff.ya,1.012),st:{nm:0,air:0,drift:0,hits:0}})});
  this.pads=gez?[]:makePads();this.solids=T.solids.map(o=>{const p=at(o.s,o.d);return{...o,x:p.x,y:p.y,z:p.z,h:p.h,off:0}});this.hz=(gez?T.hazards.filter(o=>o.k!=='alev'&&o.k!=='yag'):T.hazards).map(o=>{const p=at(o.s,o.d);return{...o,x:p.x,y:p.y,z:p.z,on:o.k!=='alev'}});
  // ikinci yolun eğriliği (bot hız planı için)
  this.KA=new Float32Array(N);if(T.alt)for(let i=Math.floor(T.alt.a/DS)+4;i<T.alt.b/DS-4;i++){const q=e=>at(i*DS+e,altOff(i*DS+e)||0),a=q(-6),b=q(0),c=q(6);this.KA[i]=-ang(Math.atan2(c.x-b.x,c.z-b.z)-Math.atan2(b.x-a.x,b.z-a.z))/Math.max(3,(Math.hypot(c.x-b.x,c.z-b.z)+Math.hypot(b.x-a.x,b.z-a.z))/2)}
  for(const c of this.cars)if(c.npc){c.pos=99;c.huy=zar();this.akisaKoy(c,1)}
  this.rank();
 }
 prog(c){return c.lap*L+c.s}
 car(id){return this.cars.find(c=>c.id===id)}
 emit(t,o){this.ev.push(Object.assign({t},o))}
 gain(c,b,p){if(c.done)return;c.boost=Math.min(100,c.boost+b);c.pts+=p|0}
 rank(){const a=this.cars.slice(0,this.ny).sort((a,b)=>a.done&&b.done?a.done-b.done:a.done?-1:b.done?1:this.prog(b)-this.prog(a));a.forEach((c,i)=>c.pos=i+1);this.order=a}
 cycle(c){if(c.slots.length>1){c.slots.push(c.slots.shift());c.lockT=0;this.emit('cyc',{c:c.n})}}
 // bir noktanın araca uzaklığı: uzun araçta (otobüs, kamyon) gövdenin en yakın yerine bakılır
 uzak(c,x,z){let dx=c.x-x,dz=c.z-z;if(c.uz>2.3){const fx=Math.sin(c.h),fz=Math.cos(c.h),l=c.uz-2,k=cl(-(dx*fx+dz*fz),-l,l);dx+=fx*k;dz+=fz*k}return Math.hypot(dx,dz)}
 hurt(c,dmg,from,kick,kind){if(this.gez||c.dead||c.ghost>0||c.done)return false;if(c.npc){c.sokT=this.t+rnd(2.5,4.5);dmg*=1.6}
  if(c.shield>0){c.shHp-=dmg;if(this.t-(c.blk||-9)>.12)this.emit('block',{c:c.n,x:c.x,y:c.y,z:c.z});c.blk=this.t;if(c.shHp>0)return false;c.shield=0;dmg=-c.shHp;this.emit('sbreak',{c:c.n,x:c.x,y:c.y,z:c.z});if(dmg<3)return false}
  c.hp-=dmg;if(from)c.lastHit=from;const k=kind||'carpma',q=this.stat[k]=this.stat[k]||{n:0,d:0,k:0};q.n++;q.d+=dmg;
  this.emit('hit',{c:c.n,x:c.x,y:c.y+1,z:c.z,p:kick||1,o:from&&from!==c?from.n:-1});if(from&&from!==c){from.st.hits++;this.gain(from,3,Math.round(dmg)*2)}
  if(c.hp<=0){c.hp=0;q.k++;this.wreck(c,from)}return true}
 wreck(c,from){const bv=c.v*.9;c.dead=2.3;c.wrecks++;c.dr=0;c.ky=c.yak=0;c.v*=.3;c.nitro=0;c.shield=0;c.drift=0;c.bo=false;this.emit('boom',{c:c.n,x:c.x,y:c.y+1,z:c.z,vx:Math.sin(c.h)*bv,vz:Math.cos(c.h)*bv});if(from&&from!==c&&!from.npc){if(c.npc){this.gain(from,12,120);this.emit('kill',{c:from.n,o:c.n,np:1})}else{from.kills++;this.gain(from,20,300);this.emit('kill',{c:from.n,o:c.n})}}}
 // alan patlaması: araçlar + zincirleme variller
 blast(x,y,z,r,dmg,own,kind,push){for(const c of this.cars){if(c.dead||Math.abs(c.y-y)>4)continue;const dx=c.x-x,dz=c.z-z,l=this.uzak(c,x,z);if(c.npc&&l<55&&l>r)c.kork=Math.max(c.kork||0,this.t+rnd(1,2.6));if(l>r)continue;const f=1-.6*l/r;if(this.hurt(c,dmg*f,own===c?null:own,1.6*f,kind)&&!c.dead){this.shove(c,dx/(l||1),dz/(l||1),push*f/c.spec.mass);c.v*=1-.4*f;c.spin=Math.max(c.spin,.75*f);c.yaw+=(zar()<.5?2.6:-2.6)*f;if(!c.air&&f>.5){c.air=true;c.airT=0;c.hop=1;c.vy=5.5*f/Math.sqrt(c.spec.mass);c.y+=.05}}}
  for(const o of this.solids)if(!o.off&&Math.hypot(o.x-x,o.z-z)<r+1.8)o.k==='varil'?this.barrel(o,own):o.k==='saman'?this.saman(o):o.k==='tas'?this.tas(o):o.k==='koni'&&(o.off=14,this.emit('burst',{x:o.x,y:o.y+.4,z:o.z,k:'koni',v:15}))}
 // saman balyası: çarpınca ya da vurulunca dağılır, patlamaz; bir süre sonra yerine yenisi gelir
 saman(o,v){if(o.off)return;o.off=12;this.emit('burst',{x:o.x,y:o.y+.8,z:o.z,k:'saman',v:v||0})}
 // yoldaki taş: çarpınca savrulur, bir süre sonra yerine yenisi gelir
 tas(o,v){if(o.off)return;o.off=14;this.emit('burst',{x:o.x,y:o.y+.4,z:o.z,k:'tas',v:v||0})}
 barrel(o,own){if(o.off)return;o.off=14;this.emit('burst',{x:o.x,y:o.y+1,z:o.z,k:'varil'});this.blast(o.x,o.y,o.z,7.5,26,own,'varil',16)}
 use(c,back){if(this.gez)return back?this.korna(c):this.don(c);if(this.t<0||c.dead||c.done||c.cd>0||!c.slots.length)return false;const it=c.slots[0],fx=Math.sin(c.h),fz=Math.cos(c.h),k=it.t;let keep=false;c.cd=k==='atis'?.17:.32;
  if(k==='gudum'){let tgt=null;if(!back){if(c.lock>=0&&c.lockT>.5)tgt=this.cars[c.lock]}else{let b=110;for(const o of this.cars){if(o===c||o.npc||o.dead||o.done)continue;const g=dw(c.s,o.s);if(g>2&&g<b){b=g;tgt=o}}}
   this.shots.push({id:this.nid++,k,own:c,tgt,dir:back?-1:1,s:wrap(c.s+(back?-3:3)),d:c.d,vd:0,sp:back?48:Math.max(86*c.spec.h,c.v+30*c.spec.h),life:back?3:6.5,x:c.x,y:c.y+1,z:c.z})}
  else if(k==='atis'){const q=back?-1:1;this.shots.push({id:this.nid++,k,own:c,x:c.x+fx*3*q,y:c.y+.8,z:c.z+fz*3*q,vx:fx*(q*115+c.v*.6),vz:fz*(q*115+c.v*.6),i:c.i,life:1.5});it.n--;keep=it.n>0}
  else if(k==='dalga'){this.waves.push({c,r:1,hit:new Set([c])});this.emit('wave',{c:c.n,x:c.x,y:c.y,z:c.z})}
  else if(k==='simsek'){const hit=new Set(),lead=this.order.find(o=>!o.done&&o!==c)||c,fs=this.prog(lead)>this.prog(c)?wrap(lead.s+64+lead.v*.75):wrap(c.s-26),w=W[idx(fs)];
   [-.62,0,.62].forEach((q,i)=>{const s=wrap(fs+(i%2?15:0)),p=at(s,q*w);this.domes.push({id:this.nid++,own:c,s,d:q*w,x:p.x,y:p.y,z:p.z,life:4.6,arm:.65,hit})});const p=at(fs,0);this.emit('storm',{c:c.n,x:p.x,y:p.y,z:p.z})}
  else if(k==='mayin'){// iki düğmede de arkaya bırakılır
   const s=wrap(c.s-5.5),e=span(s,c.d),d=cl(c.d,e.lo+1.5,e.hi-1.5),p=at(s,d);this.mines.push({id:this.nid++,own:c,s,d,x:p.x,y:p.y,z:p.z,life:40,arm:.45});if(this.mines.length>24)this.mines.shift()}
  else if(k==='nitro'){c.nitro=2;c.v+=9*c.spec.h}
  else if(k==='kalkan'){c.shield=6.5;c.shHp=60}
  else if(k==='tamir'){c.hp=Math.min(c.spec.hp,c.hp+c.spec.hp*.55);c.shock=0}
  this.emit('use',{c:c.n,k,x:c.x,y:c.y,z:c.z,b:back?1:0});if(!keep){c.slots.shift();c.lockT=0}return true}
 // gezinti: korna ve olduğu yerde ters yöne dönme
 korna(c){if(this.t-(c.krn||-9)<.35)return false;c.krn=this.t;this.emit('korna',{c:c.n,x:c.x,y:c.y,z:c.z});return true}
 don(c){if(c.dead||c.air||this.t-(c.dnT||-9)<1)return false;c.dnT=this.t;if(c.yb)return this.yanKoy(c,1);this.koy(c,c.s,Math.cos(Math.atan2(c.tx,c.tz)-c.h)>0?-1:1);return true}
 // yan sokak (src/yan.js): ana yolun kenarını aşan araç bir sokağın ağzındaysa oraya geçer. Sokağın duvarı, eğimi ve zemini oradan okunur;
 // c.s ve c.d ana yoldaki en yakın yeri göstermeye devam eder (trafik ve harita bunu kullanır)
 yanYol(c,P,fx,fz){const was=c.yb;c.yb=0;if(!yanAg(T.id))return;const E=span(c.s,c.d,this._y0=this._y0||{}),mc=Math.min(c.d-E.lo,E.hi-c.d)-1.15,ust=!was||Math.abs(P.y-c.y)<2.5;if(mc>=0&&ust)return;
  const Y=yanBul(c.x,c.z,c.y,this._yn=this._yn||{});if(!Y||ust&&Y.c<=mc)return;c.yb=1;c.yt=Y.t;c.ye=Y.e;c.k=0;
  // çıkmaz sokağın ucu: görünmez duvar yerine ekran bir an kararır, araç aynı sokakta geri döner
  if(Y.uc&&Y.c<1.1&&(fx*Y.tx+fz*Y.tz)*Y.uc*c.v>1.2)this.gec(c,0);
  if(Y.c<0){const l=Math.hypot(c.x-Y.nx,c.z-Y.nz)||1,nx=(c.x-Y.nx)/l,nz=(c.z-Y.nz)/l,a=nz*fx-nx*fz<0?-1:1,d=c.d;c.tx=nz*a;c.tz=-nx*a;this.wall(c,a,-Y.c,d,ang(Math.atan2(c.tx,c.tz)-c.h),fx,fz);c.d=d}
  const q=ust?cl(-mc/2,0,1):1;c.ry=P.y+(Y.y-P.y)*q;c.tx=Y.tx;c.tz=Y.tz;c.sl=Y.sl;if(ust&&q<1&&!was)c.sl=0}
 // yan sokakta takılan ya da geri dönmek isteyen araç: sokağın ortasında, önü açık yöne bakar
 yanKoy(c,don=0){const Y=yanBul(c.x,c.z,c.y,{});if(!Y)return false;let h=Math.atan2(Y.tx,Y.tz);if(Math.cos(h-c.h)<0)h+=Math.PI;const on=yanBul(Y.nx+Math.sin(h)*9,Y.nz+Math.cos(h)*9,Y.y,{});if(don||!on||on.c<0)h+=Math.PI;
  c.x=Y.nx;c.z=Y.nz;c.h=ang(h);c.y=c.ry=Y.y;c.v=c.vl=c.vy=c.yaw=c.spin=c.sti=0;c.dd=c.dr=c.dq=c.da=c.ky=c.yak=0;c.air=false;c.stuck=0;c.ghost=1.4;this.emit('spawn',{c:c.n,x:c.x,y:c.y,z:c.z,d:1});return true}
 // aracı yolun s noktasına, sağ şeride koyar. y: 1 yolun yönü, -1 ters yön
 koy(c,s,y=1,ses=1,d0){s=T.bitis?s>L-111?s:cl(s,8,T.bitis+200):wrap(s);const w=W[idx(s)],e=span(s,0),lo=e.lo+2,hi=e.hi-2;if(d0===undefined)d0=w*.45*y;let d=cl(d0,lo,hi),en=1e9;
  // önünde engel ve rampa arkası olmayan şerit
  for(let q=lo;q<=hi;q+=.7){let k=Math.abs(q-d0);for(const o of this.solids)if(!o.off&&o.k!=='koni'){const g=dw(o.s,s)*y;if(g>-6&&g<34&&Math.abs(q-o.d)<(o.w||1)+2)k+=50}for(const r of T.ramps){const g=dw(r.s+r.l*(y<0?1:0),s)*y;if(g>-r.l-4&&g<30&&Math.abs(q-r.d)<r.w+1.6)k+=40}for(const o of this.cars)if(o!==c&&Math.abs(dw(o.s,s))<7&&Math.abs(o.d-q)<2.4)k+=30;if(k<en){en=k;d=q}}
  const p=at(s,d);c.x=p.x;c.z=p.z;c.ry=p.y;c.y=ground(s,d,p.y);c.h=p.h+(y<0?Math.PI:0);c.s=s;c.d=d;c.i=idx(s);c.yb=0;c.tx=p.tx;c.tz=p.tz;c.v=c.vl=c.vy=c.yaw=c.spin=c.oil=c.sti=0;c.dd=c.dr=c.dq=c.da=c.ky=c.yak=0;c.air=false;c.uc=null;c.dead=0;c.pitch=c.roll=0;c.stuck=c.tersT=c.geri=0;c.ghost=1.4;if(ses)this.emit('spawn',{c:c.n,x:c.x,y:c.y,z:c.z,d:1})}
 // ——— trafik sürücüsü: şeridini tutar, viraja göre yavaşlar, öndekiyle arasını açar, yavaş kalanı boş şeritten geçer, arkadan hızla gelene yol verir,
 // üstüne gelenden kaçar, patlamada fren yapar, vurulunca kenara çekip dörtlüleri yakar
 // şerit ortaları: 0 en sağdaki. İstanbul'da yol tek yöndür, öteki haritalarda yarısı karşıdan gelenindir
 serit(s,y,k){const w=W[idx(s)];if(tekyon()){const n=Math.max(2,Math.floor(2*w/4.2));return w-2*w*(Math.min(k,n-1)+.5)/n}const n=w>7.6?2:1;return y*(w-w*(Math.min(k,n-1)+.5)/n)}
 seritSay(s){const w=W[idx(s)];return tekyon()?Math.max(2,Math.floor(2*w/4.2)):w>7.6?2:1}
 // oyuncudan uzaklaşan araç, görünmeyecek kadar ileriye ya da geriye yeniden konur; böylece birkaç araç bütün yolu dolu gösterir. Yer bulamazsa false
 akisaKoy(c,ilk){const H=this.cars.filter(o=>o.human&&!o.done);if(!H.length)return false;const tek=tekyon(),Y=this.trf;
  for(let k=0;k<12;k++){const h=H[zar()*H.length|0],f=h.tz0||1,on=Y||zar()<.72,y=tek?1:zar()<(Y?.42:.55)?-f:f,u=ilk?Y?rnd(75,330):rnd(35,240):Y?rnd(235,360):rnd(170,268);let s=h.s+u*(on||y!==f?f:-f);if(T.bitis){if(h.s>T.bitis+(L-T.bitis)/2&&s>L)s-=L;if(s<14||s>T.bitis+(Y?-30:190))continue}else s=wrap(s);
   const ser=zar()*this.seritSay(s)|0;if(this.cars.some(o=>o!==c&&(!ilk||!o.npc||o.n<c.n)&&Math.abs(dw(o.s,s))<(o.npc?(o.yN===y&&(!Y||o.ser===ser)?26:9)+c.uz:o.human?ilk?30:150:40)))continue;const g=T.alt;if(g&&s>g.a-10&&s<g.b+10)continue;
   if(!ilk){const p=at(s,0);if(this.cars.some(o=>{if(!o.human)return false;const a=p.x-o.x,b=p.z-o.z,m=Math.hypot(a,b);return m<(a*Math.sin(o.h)+b*Math.cos(o.h)>m*.3?Y?232:215:110)}))continue}
   this.koy(c,s,y,0,this.serit(s,y,ser));c.yN=y;c.ser=ser;c.ghost=.1;const hz=this.sinif<2&&Y?.82:1;c.hN=(tek?rnd(19,26)+ser*1.6:rnd(11,16.5)+ser*1.8+(Y?1.5:0))*hz*(c.ag?.86:1);c.vN=c.v=c.hN*.8;c.tgT=0;c.tg=c.d;c.bekN=0;c.sny=c.kork=c.sokT=0;c.sT=0;c.hp=c.spec.hp;c.shock=0;return true}
  c.yN=c.yN||1;c.hN=c.hN||13;c.ser=c.ser||0;c.bekN=0;return false}
 // yandaki şerit boş mu: önünde yer, arkasında hızla gelen yok
 bosMu(c,y,k){const d=this.serit(c.s,y,k);for(const o of this.cars){if(o===c||o.dead||o.uc)continue;const g=dw(o.s,c.s)*y,ov=o.v*(o.tz0||1)*y;if(Math.abs(o.d-d)>2.4+o.en-1)continue;const on=8+o.uz+c.uz-4.5+Math.max(0,c.v-ov)*1.6,ar=7+o.uz+c.uz-4.5+Math.max(0,ov-c.v)*2.4;if(g>-ar&&g<on)return false}
  for(const m of this.mines){const g=dw(m.s,c.s)*y;if(g>-4&&g<40&&Math.abs(m.d-d)<2.6)return false}return true}
 surucu(c,dt){const I=c.in,y=c.yN||1,Y=this.trf;I.n=0;I.g=I.b=0;if((c.yok=(c.yok||0)-dt)<0){c.yok=Y?.3:.5;let m=1e9,ge=Y;for(const o of this.cars)if(o.human){const g=dw(c.s,o.s);m=Math.min(m,Math.abs(g));if(g>-65)ge=false}if(m>(Y?390:275)||ge||T.bitis&&(y>0?c.s>T.bitis+(Y?-8:200):c.s<20)){if(this.akisaKoy(c))return}}
  if((c.tz0||1)!==y&&c.v<3&&!(c.tersN>0))c.tersN=2.5;if(c.tersN>0&&(c.tersN-=dt)<=0&&(c.tz0||1)!==y){this.koy(c,c.s,y,0);c.vN=0}
  const w=W[idx(c.s)],la=7+Math.abs(c.v)*.55,ls=wrap(c.s+la*y),sok=c.sokT>this.t,nS=this.seritSay(c.s),kenar=y*(w-1.35);if(c.ser>=nS)c.ser=nS-1;let on=1e9,ov=0,om=null,kac=0;
  if((c.tgT-=dt)<=0){c.tgT=.2;const W2=W[idx(ls)],lo=-W2+c.en+.7,hi=W2-c.en-.7;
   // şerit kararı: sinyal verir, kısa süre sonra geçer
   if(sok)c.ser=0;else if(c.sT>0){if(this.t>c.sT){if(this.bosMu(c,y,c.sH))c.ser=c.sH;c.sT=0;c.sB=this.t+rnd(2.5,5);c.sK=this.t+1.3}}else if(nS>1&&!(c.sB>this.t)&&c.v>4){let ist=-1;const d0=this.serit(c.s,y,c.ser);let yv=1e9,ark=0;
    for(const o of this.cars){if(o===c||o.dead||o.uc||Math.abs(o.d-d0)>2.2)continue;const g=dw(o.s,c.s)*y,v=o.v*(o.tz0||1)*y;if(g>0&&g<16+c.v*1.7&&v>-2)yv=Math.min(yv,v);if(g<0&&!o.npc&&v-c.v>9&&-g/(v-c.v)<3.2)ark=1}
    if(ark){if(c.ser>0&&this.bosMu(c,y,c.ser-1))ist=c.ser-1;else if(c.ser<nS-1&&c.huy>.5&&this.bosMu(c,y,c.ser+1))ist=c.ser+1}
    else if(yv<c.hN-3.5-2*(1-c.huy)&&c.ser<nS-1&&this.bosMu(c,y,c.ser+1))ist=c.ser+1;else if(yv<c.hN-3.5&&c.ser>0&&this.bosMu(c,y,c.ser-1))ist=c.ser-1;else if(yv>1e8&&c.ser>0&&c.huy<.4&&zar()<.02&&this.bosMu(c,y,c.ser-1))ist=c.ser-1;
    if(ist>=0){c.sH=ist;c.sT=this.t+(ark?.25:.7);c.sny=ist<c.ser?1:2}}
   if(sok||c.kork>this.t)c.sny=3;else if(!(c.sT>0)&&!(c.sK>this.t))c.sny=0;
   const S0=sok?kenar:cl(this.serit(ls,y,c.ser||0),lo,hi);let en=1e9;for(let j=0;j<=14;j++){const q=j===14?cl(S0,lo,hi):lo+(hi-lo)*j/13;let k=Math.abs(q-S0)*1.1+Math.abs(q-c.d)*.25;
   for(const o of this.solids){if(o.off||o.k==='koni')continue;const g=dw(o.s,c.s)*y;if(g>-3&&g<42&&Math.abs(q-o.d)<(o.w||1)+c.en+.7)k+=30*(1.1-g/45)}for(const o of this.hz){const g=dw(o.s,c.s)*y;if(o.k!=='dere'&&g>0&&g<34&&Math.abs(q-o.d)<o.r+.9)k+=6}
   for(const m of this.mines){const g=dw(m.s,c.s)*y;if(g>0&&g<38&&c.huy>.3&&Math.abs(q-m.d)<c.en+2.1)k+=20}
   for(const r of T.ramps){const g=dw(r.s+r.l*(y<0?1:0),c.s)*y;if(g>-r.l-4&&g<48&&Math.abs(q-r.d)<r.w+c.en+.8)k+=26}
   for(const o of this.cars){if(o===c||o.uc||o.dead&&!Y)continue;const g=dw(o.s,c.s)*y,ovy=o.dead?0:o.v*(o.tz0||1)*y,kp=c.v-ovy;if(g>-3&&g<(ovy<-2?Math.max(34,kp*2.3):34)&&Math.abs(o.d-q)<(ovy<2&&c.bekN>.8?1.8:1.3)+c.en+(o.en-1)){k+=ovy<-2?40*(1.2-Math.abs(o.d-q)/4):c.bekN>2.4?16:ovy<2&&c.bekN>.8?9:1}}if(k<en){en=k;c.tg=q}}}
  for(const o of this.cars){if(o===c||o.dead&&!Y||o.uc)continue;const ovy=o.dead?0:o.v*(o.tz0||1)*y,g=dw(o.s,c.s)*y-(c.uz+o.uz+.1);if(g<-2||g>Math.max(46,c.v>2&&ovy<-6?(c.v-ovy)*2.2:0))continue;const kay=(c.solN=c.bekN>2?this.t+5:c.solN||0)>this.t?1:Math.min(1,Math.max(0,g)/14),q=c.d+(c.tg-c.d)*kay;
   if(ovy<-6&&g>0&&Math.abs(o.d-c.d)<2.1+c.en+o.en-2)kac=o.human?2:kac||1;if(Math.abs(o.d-q)<1.29+c.en+(o.en-1)&&g<46){if(g<on){on=g;ov=Math.max(0,ovy);om=o}}}
  // üstüne gelen var: korna, fren, dışa kaçış
  // yalnız oyuncuya çalar ve sesler üst üste binmez
  if(kac===2&&this.t-(c.kcT||-9)>6&&this.t-(this.krnG||-9)>2.5){c.kcT=this.krnG=this.t;this.korna(c)}
  let vt=c.hN||13;for(let q=0;q<46;q+=6){const k=Math.abs(K[idx(c.s+q*y)]);if(k>.004)vt=Math.min(vt,Math.sqrt((c.ag?3.6:5.2)*(T.kar?.4:1)/k+9*q))}if(T.kar)vt*=.75;if(on<1e8){const x=on-2.2-ov*(.25+.5*c.huy)*(c.bekN>.5?0:1);vt=Math.min(vt,on<2?0:x>0?ov+Math.sqrt(2*5*x):Math.max(0,ov+x*.45))}
  if(kac)vt=Math.min(vt,6);if(sok)vt=Math.abs(c.d-kenar)<1.2?0:Math.min(vt,6);else if(c.kork>this.t)vt=Math.min(vt,c.huy>.7?7:0);if(c.shock>0)vt=Math.min(vt,3);
  c.vN=Math.min(c.vN===undefined?0:c.vN,Math.abs(c.v)+2.5);c.vN+=cl(vt-c.vN,-11*dt,(c.ag?2.2:3.6)*dt);if(c.vN<.05)c.vN=0;
  // karşı karşıya kalınca: biri geri çekilip yanından geçer, çok sıkışan ve oyuncudan uzak olan başka yere konur
  if(c.gerN>0){c.gerN-=dt;const bos=!this.cars.some(o=>o!==c&&!o.dead&&Math.abs(o.d-c.d)<2.2&&dw(o.s,c.s)*y<0&&dw(o.s,c.s)*y>-3-c.uz-o.uz);I.st=0;c.v=bos?Math.max(-2.8,c.v-5*dt):c.v*.8;c.vN=0;return}
  if(!sok&&on<4&&c.v<1&&c.bekN>2.6+(c.n%4)*.9){c.gerN=1.1+(c.n%3)*.3;c.bekN=2.3;c.sik=(c.sik||0)+1;if(c.sik>3&&!this.cars.some(o=>o.human&&Math.abs(dw(o.s,c.s))<90)){c.sik=0;if(this.akisaKoy(c))return}}else if(c.v>7)c.sik=0;
  if(om&&on<5&&c.v<2){c.bekN=(c.bekN||0)+dt;if(om.human&&c.bekN>1.6&&this.t-(c.krn||-9)>rnd(2.6,7)){this.korna(c)}}else c.bekN=Math.max(0,(c.bekN||0)-dt*.35);
  const p=at(ls,cl(c.tg,-W[idx(ls)]+c.en+.45,W[idx(ls)]-c.en-.45)),a=ang(Math.atan2(p.x-c.x,p.z-c.z)-c.h);I.st=c.spin>0?0:cl(-a*2.6,-1,1);
  if(c.vN>.3){I.g=1;if(c.v>c.vN)c.v=Math.max(c.vN,c.v-(c.spin>0||c.sarK>0?14:99)*dt)}else if(Math.abs(c.v)<6)c.v*=Math.max(0,1-8*dt);else I.b=1;c.dur=vt<c.vN-1||c.vN<.5?1:0}
 // yolun iki ucu: gezintide yol bitmez. Uca yaklaşan araç, ekran bir an kararırken öbür uca geçer ve aynı hızla sürer (Kenan 2026-12-29: "yolun sonu olmadan yol bitti")
 uclar(c){const a=c.s>T.bitis+(L-T.bitis)/2?-1:1,u=a>0?c.s-(T.bitis+185):L-62-c.s;if(u>0&&(c.tz0||1)===a&&Math.abs(c.v)>.5)this.gec(c,a)}
 // y: 1 yolun sonundan başına, -1 başından sonuna, 0 çıkmaz sokağın ucunda geri dönüş. Ekran kararınca yer değişir
 gec(c,y){if(c.gcT)return;c.gcT=this.t+.34;c.gcY=y;this.emit('yolsonu',{c:c.n,y})}
 gecis(c){if(!c.gcT||this.t<c.gcT)return;c.gcT=0;const y=c.gcY;if(!y&&c.yb&&this.yanKoy(c,1)){c.v=6;return}const v=y?Math.min(Math.abs(c.v),c.spec.top*.6):9;let s=c.s,h=y;if(y)s=y>0?L-58:T.bitis+180;else{const p=at(s,0);h=Math.cos(p.h-c.h)>=0?1:-1}this.koy(c,s,h,0);c.v=v;this.emit('spawn',{c:c.n,x:c.x,y:c.y,z:c.z,d:1})}
 shove(c,nx,nz,p){const fx=Math.sin(c.h),fz=Math.cos(c.h);c.v+=(nx*fx+nz*fz)*p;c.vl+=(-nx*fz+nz*fx)*p}
 // ——— bot: algıla (react aralığıyla), hedef çizgi seç, sür, silah kullan
 bot(c,dt){const I=c.in,D=this.diff,sp=c.spec,A=T.alt;c.tgT-=dt;c.jink-=dt;
  if(A&&c.altL!==c.lap&&dw(A.a,c.s)<45&&dw(A.a,c.s)>0){c.altL=c.lap;c.alt=zar()<D.alt*(A.gap?(c.hp>sp.hp*.35?.8:.4):1)}
  if(A&&(c.s>A.b||c.s<A.a-60))c.alt=false;
  const la=11+c.v*.42,ls=wrap(c.s+la);
  const line=s=>{const a=altOff(s);if(c.alt&&a===a)return a;const w=W[idx(s)]-(T.kar?4:2.2);return cl(K[idx(s+22)]*(T.kar?160:270),-w,w)};
  if(c.tgT<=0){c.tgT=D.react*rnd(.8,1.3);const E=span(ls,c.alt?altOff(ls)||c.d:cl(c.d,-W[idx(ls)],W[idx(ls)])),kn=T.kar?3.6:2.2,lo=E.lo+kn,hi=E.hi-kn,L0=line(ls);let best=1e9,bt=c.tg;
   for(let j=0;j<=10;j++){const q=lo+(hi-lo)*j/10;let k=Math.abs(q-L0)*(c.alt?.9:.24)+Math.abs(q-c.d)*.16;
    if(T.buz)for(let u=8;u<62;u+=9)k+=buzlu(wrap(c.s+u),q)*1.3*D.smart;// buzun yanından geçilebiliyorsa geçilir
    for(const o of this.solids){if(o.off)continue;const g=dw(o.s,c.s);if(g>-2&&g<100){const e=Math.abs(q-o.d);if(e<(o.w||1)+1.9)k+=(o.k==='varil'?16:o.k==='saman'?9:o.k==='tas'?(sp.arazi?4:12):o.k==='koni'?4:44)*(1.05-g/110);else if(o.w>1&&g>0&&g<c.v*.8&&Math.abs(o.d-c.d)>1.2&&(o.d-c.d)*(o.d-q)<0)k+=30;// virajın hemen çıkışında iç yandaki engel: iç çizgi tutulamayıp dışa kayılınca çarpılıyordu, dışından geçilir
     if(o.w>1&&g>0){const kv=K[idx(o.s-24)];if(Math.abs(kv)>.012&&o.d*kv>0&&(q-o.d)*kv>0)k+=30}}}
    for(const o of this.hz){const g=dw(o.s,c.s);if(o.k!=='dere'&&g>0&&g<75&&Math.abs(q-o.d)<o.r+.8)k+=(o.k==='alev'?11:o.k==='su'?3.5:6)*(sp.arazi&&o.k!=='alev'?.4:1)*D.smart}
    if(T.engebe)for(const z of T.engebe)if(z[3]!==undefined&&ls>z[0]-12&&ls<z[1]&&q>z[3]-1&&q<z[4]+1)k+=2.2*D.smart;
    for(const o of this.mines){const g=dw(o.s,c.s);if(g>0&&g<70&&Math.abs(q-o.d)<3.6&&this.see(c,o))k+=18}
    for(const o of this.domes){const g=dw(o.s,c.s);if(g>0&&g<95&&o.own!==c&&Math.abs(q-o.d)<5.2&&this.see(c,o))k+=20}
    for(const r of T.ramps){const g=dw(r.s+r.l,c.s);if(g>0&&g<90&&!r.alt){const e=Math.abs(q-r.d);if(e>r.w-1.3&&e<r.w+1.5)k+=9;else if(e<r.w-1.3)k-=2.2*D.smart}}
    for(const o of this.cars){if(o===c||o.dead&&!o.npc||Math.abs(o.d-c.d)>14)continue;const g=dw(o.s,c.s);if(o.npc){const kp=c.v-(o.dead?0:o.v*(o.tz0||1)),m=Math.max(26,kp*2.1),e=Math.abs(q-o.d);if(g>-3&&g<m&&e<2.3+o.en)k+=34*(1.12-Math.max(0,g)/m)*(1.25-e/6);continue}if(g>2&&g<20){const e=Math.abs(q-o.d);if(e<2.5)k+=o.v<c.v+2?10*(1-g/24):-1.2*D.smart}else if(Math.abs(g)<4.5&&(o.d-c.d)*(q-o.d)>0)k+=7}
    if(c.slots.length<3)for(const p of this.pads){if(p.cd>0||p.y-at(p.s,0).y>2)continue;const g=dw(p.s,c.s);if(g>9&&g<105&&Math.abs(q-p.d)<1.4)k-=5.5*(1.1-g/120)}
    if(k<best){best=k;bt=q}}
   c.tg=bt+rnd(-1,1)*D.noise;
   // gelen füzeden kaç
   const ms=this.shots.find(s=>s.tgt===c&&Math.abs(dw(s.s,c.s))<30);if(ms&&!c.seen['s'+ms.id]){c.seen['s'+ms.id]=1;if(zar()<D.dodge&&!this.useKind(c,['kalkan','dalga'])){c.jink=.62;c.jd=c.d>0?-1:1}}}
  const E=span(ls,c.alt?altOff(ls)||c.tg:c.tg),tg=cl(c.alt&&altOff(ls)===altOff(ls)?altOff(ls)+cl(c.tg-altOff(ls),-2,2):c.tg,E.lo+1.9,E.hi-1.9),p=at(ls,tg);const sa=c.dd?0:Math.atan2(c.vl,Math.max(8,c.v)),a=ang(Math.atan2(p.x-c.x,p.z-c.z)-c.h+sa),kf=c.alt&&altOff(c.s)===altOff(c.s)?this.KA[idx(c.s+c.v*.12)]:K[idx(c.s+c.v*.12)];
  I.st=cl(-a*(c.dd?3.3:Math.max(2.4,2.3/la*c.v*c.v/(sp.grip*(T.kar?.62:1))*1.25))-(c.dd?0:(c.yaw-kf*c.v)*.12),-1,1);if(c.jink>0)I.st=c.jd;
  if(D.es){let m=-1e9;for(const o of this.cars)if(o.human&&!o.done)m=Math.max(m,this.prog(o));c.es=m>-1e8?1-D.es*cl((this.prog(c)-m-40)/220,0,1):1;
   // çok geride kalan bot biraz daha iyi sürer, yarışın son beşte birinde bu yardım biter. Aracının sınırını aşmaz
   const ar=m-this.prog(c)-80,ka=cl((1-m/(T.bitis||L*this.laps))/.2,0,1);if(m>-1e8&&ar>0)c.es=1+.05*cl(ar/160,0,1)*ka}let vmax=sp.top*D.cap*c.skill*(c.es||1)+(c.bo||c.nitro>0?30*sp.h:0);const gr=sp.grip*D.corner*c.skill*c.skill*Math.max(1,c.es||1)**2;for(let q=0;q<110;q+=8){const s=wrap(c.s+q),i=idx(s),k=Math.abs(c.alt&&altOff(s)===altOff(s)?this.KA[i]:K[i]);if(k>.002)vmax=Math.min(vmax,Math.sqrt(gr/k+2*24*sp.fren/CARS[c.car].fren*q))}
  if(T.kar)vmax=Math.min(vmax,this.karHizi(c,D));
  if(this.trf)for(const o of this.cars)if(o.npc){const g=dw(o.s,c.s)-c.uz-o.uz,v=o.dead?0:Math.max(0,o.v*(o.tz0||1));if(g>-1&&g<(c.v-v)*.95&&Math.abs(o.d-c.d)<1.1+o.en)vmax=Math.min(vmax,v+Math.max(0,g)*1.3)}
  if(c.alt&&A&&A.gap&&dw(A.gap[0],c.s)>0&&dw(A.gap[0],c.s)<75)vmax=99;
  const kh=Math.abs(K[idx(c.s+12)]);I.g=c.v<vmax?1:0;I.b=c.v>vmax+(T.kar?1.5:4)?1:0;
  c.bdr=false;let kb=0;for(let q=0;q<56;q+=8)kb=Math.max(kb,Math.abs(K[idx(c.s+q)]));if(kh>.0135&&c.v>36*sp.h&&c.v*c.v*kb<gr*1.1&&D.drift&&!c.alt){if(c.wd!==idx(c.s/60)){c.wd=idx(c.s/60);c.wdr=zar()<D.drift}if(c.wdr&&Math.abs(I.st)>.45&&I.st*K[idx(c.s+12)]>0){I.b=1;I.g=1;c.bdr=true}}
  let str=true;for(let q=0;q<100;q+=14)if(Math.abs(K[idx(c.s+q)])>.0065)str=false;
  I.n=c.boost>(c.bo?2:40)&&(str||c.alt&&A.gap&&c.s<A.gap[0]&&c.s>A.gap[0]-90&&c.v<50*sp.h)&&!c.air&&Math.sin(this.t*.2+c.n*2.1)<D.boost*2-1?1:0;
  c.fireT-=dt;if(c.fireT<=0&&c.slots.length&&this.t>3.5){c.fireT=rnd(.7,1.3)*D.fire;this.botFire(c)}}
 // karda güvenli hız: ileride virajın kaldırdığı hız ve oraya kadar kaygan zeminin izin verdiği fren (kar: zorluğun karda viraja giriş payı)
 karHizi(c,D){const sp=c.spec;let v=999;for(let q=0;q<210;q+=10){const s=wrap(c.s+q),i=idx(s),k=Math.abs(K[i]);if(k<.003)continue;const m=Math.max(KAR.kar*.6,karda(s,cl(c.tg,-W[i],W[i]),karci(sp))),a=Math.max(2,sp.grip*Math.min(m,KAR.kar)*.8+slope[idx(c.s+q*.5)]*G);v=Math.min(v,Math.sqrt(sp.grip*m*D.corner*D.kar/k+2*a*q))}return v*c.skill*Math.min(1,c.es||1)}
 see(c,o){const k='o'+o.id;if(c.seen[k]===undefined)c.seen[k]=zar()<.25+.75*this.diff.dodge;return c.seen[k]}
 useKind(c,ks){for(let i=0;i<c.slots.length;i++)if(ks.includes(c.slots[i].t)){while(!ks.includes(c.slots[0].t))c.slots.push(c.slots.shift());return this.use(c)}return false}
 botFire(c){const D=this.diff;let ahead=999,behind=999,near=0,aimed=false,ab=false;for(const o of this.cars){if(o===c||o.npc||o.dead||o.done||o.ghost>0)continue;const g=dw(o.s,c.s),l=Math.hypot(o.x-c.x,o.z-c.z);if(g>0)ahead=Math.min(ahead,g);else{behind=Math.min(behind,-g);if(-g<40&&Math.abs(o.d-c.d)<2.6)ab=true}if(l<13)near++;if(g>4&&g<62&&Math.abs(ang(Math.atan2(o.x-c.x,o.z-c.z)-c.h))*l<(D.smart>.6?1.7:3))aimed=true}
  const danger=this.shots.some(s=>s.tgt===c),n=c.slots.length;for(let i=0;i<n;i++){const t=c.slots[0].t;let ok=false,b=false;
   if(t==='gudum'){if(ahead<170){if(c.lockT>.55||D.smart<.5&&ahead<70)ok=true;else if(ahead<150&&c.lock>=0){c.fireT=.2;return}}else if(behind<60){ok=true;b=true}}
   else if(t==='atis'){if(aimed){ok=true;c.fireT=.2}else if(ab&&behind<30&&D.smart>.6){ok=b=true;c.fireT=.25}else if(ahead<70&&D.smart>.6)c.fireT=Math.min(c.fireT,.15)}
   else if(t==='dalga')ok=near>(D.smart>.8&&n<3?1:0)||danger;
   else if(t==='mayin'){ok=behind<(ab?55:28);b=true}
   else if(t==='nitro')ok=Math.abs(K[idx(c.s+20)])<.005&&Math.abs(K[idx(c.s+70)])<.009&&!c.air;
   else if(t==='kalkan')ok=danger||D.smart>.6&&near>2;
   else if(t==='tamir')ok=c.hp<c.spec.hp*(D.smart>.6?.5:.75);
   else if(t==='simsek')ok=c.pos>1||behind<50;
   if(ok){this.use(c,b);return}if(n>1)c.slots.push(c.slots.shift())}
  if(n===3&&zar()<.18*(1.4-D.smart))this.use(c,c.slots[0].t==='mayin')}
 // zeminin tutunmaya etkisi: suda hız arttıkça lastik suyun üstünde kayar, sudan çıkınca bir süre ıslak kalır, bozuk yolda teker yerden kesilip durur
 zemin(c){const a=c.spec.arazi,v=Math.abs(c.v);let k=1;if(c.su>0)k=1-(a?.16:.5)*cl((v-14)/32,0,1);else if(c.isl>0)k=1-(a?.03:.1)*Math.min(1,c.isl);if(T.kar){const m=karda(c.s,c.d,karci(c.spec));c.kr=c.kr===undefined?m:c.kr+(m-c.kr)*.25;k*=c.kr}if(c.boz>0)k*=1-(a?.05:.17)*c.boz*Math.min(1,v/42);return k}
 move(c,dt,live){const S=c.spec,oil=c.oil>0;let I=c.in;
  // yavaşken fren gazdan baskındır: otomatik gazda FREN ve direksiyon birlikte basılınca araç durur, sonra geri gider
  // el: EL FRENİ. yk: durağanken gaz ile fren birlikte, teker olduğu yerde döner. I.m: gaz elle veriliyor. Otomatik gazda FREN bunu yapmaz, geri gider
  const sur=c.human&&!c.away&&!c.done,el=!!(sur&&I.e&&c.spin<=0&&!(c.gom>0)),yk=sur&&I.g&&(I.e||I.b&&I.m)&&!c.air&&c.spin<=0&&!(c.gom>0)&&c.shock<=0&&Math.abs(c.v)<(c.yak>0?7:3.2)&&(c.yak>0||Math.abs(c.vl)<2.5);
  if(sur&&I.b&&I.g&&!c.dd&&c.v<15)I={...I,g:0};
  // direksiyon süzgeci: kırarken yumuşak, bırakınca ve ters yönde çabuk
  {const w=I.st,d=w-c.sti,hm=c.human&&!c.away&&!c.done,rt=w*c.sti<0?(hm?13:15):Math.abs(w)<Math.abs(c.sti)?(hm?8:11):hm?Math.max(2.6,4.4-Math.max(0,c.v)*.034):7.5-Math.max(0,c.v)*.035;if(hm){c.sti+=cl(d*40,-rt,rt)*dt;if(!w&&Math.abs(c.sti)<.004)c.sti=0}else c.sti+=cl(d,-rt*dt,rt*dt)}// duvardan sekince araç zaten yola hizalanır: o an duvardan kaçmak için kırılı duran direksiyon yavaş yavaş geri gelir, yoksa araç karşı duvara savrulur
  if(c.sek>0)c.sek-=dt;const ST=c.sek>0&&c.sti*c.sekY>0?c.sti*(1-.6*c.sek/.8):c.sti,oy=c.human&&!c.away&&!c.done;/* oy: direksiyonda oyuncu var, tepki yumuşatılır; botların ayarı aynı kalır */
  let top=S.top;const v0=c.v;if(c.done)top*=.6;if(c.shock>0)top*=.5;
  c.slip=0;for(const o of this.cars)if(o!==c&&!o.dead){const g=dw(o.s,c.s);if(g>4&&g<26&&Math.abs(o.d-c.d)<1.9)c.slip=1}if(c.slip){top*=1.04;c.boost=Math.min(100,c.boost+4*dt)}
  c.bo=!!I.n&&c.boost>0&&c.v>4&&!c.done&&c.shock<=0;if(c.bo){c.boost=Math.max(0,c.boost-27*dt);top*=1.17}if(c.nitro>0)top*=1.33;
  const ctl=c.spin>0?.3:1,av=Math.abs(c.v),g=c.nitro>0||c.bo?1:I.g*ctl,want=!el&&!c.ky&&I.b&&Math.abs(I.st)>.25&&c.v>17&&!c.air&&c.spin<=0&&!(c.bot||c.away||c.done)||c.bdr&&I.b&&c.v>17&&!c.air&&c.spin<=0&&Math.abs(I.st)>.25;
  // drift: fren + direksiyonla başlar, fren basılı kaldıkça sürer
  if(!c.dd&&want){c.dd=Math.sign(I.st);if(!c.dr){c.da=c.yaw*c.v;c.dq=0}c.dr=1;c.dT=0;c.dP=0;c.dz=c.dg=0}
  // FREN basılıyken direksiyon öteki yana kırılıp tutulursa kayış o yana geçer. Kısa ya da hafif karşı direksiyon yalnız açıyı daraltır
  if(c.dd&&!c.air){c.dz=ST*c.dd<-.35?(c.dz||0)+dt:0;if(c.dz>.12&&c.v>15){c.dd=-c.dd;c.dz=0;c.dg=.55}}c.dg=Math.max(0,(c.dg||0)-dt);
  if(c.dd&&(!I.b||el||c.v<13||c.spin>0||c.air&&c.airT>.25)){if(c.dT>.5){const p=Math.round(c.dP*4);this.gain(c,0,p);c.st.drift+=c.dT;c.itki=Math.min(5,Math.abs(c.vl)*.35);this.emit('drift',{c:c.n,n:p})}c.dd=0}
  if(yk){c.ky=0;c.dr=0;c.yak=Math.min(1,(c.yak||0)+dt*3.5)}else if(c.yak>0){// bırakınca patinajla fırlar; teker dönerken direksiyon kırıksa kıç savrulmaya devam eder
   if(c.yak>.9&&I.g&&!c.air)c.itki=Math.max(c.itki||0,2.5);if(c.yak>.5&&I.g&&Math.abs(ST)>.5&&!c.air)this.kayBas(c);c.yak=0}
  if(el&&!yk&&!c.ky&&!c.air&&Math.abs(c.v)>3.5)this.kayBas(c);if(c.ky&&(!sur||c.spin>0||c.gom>0||c.shock>0))this.kayBit(c);
  c.drift+=((c.dd||c.ky&&!c.air&&(el||Math.abs(c.vl)>3)?1:0)-c.drift)*Math.min(1,dt*8);const beta=Math.atan2(c.vl,Math.max(6,av));
  if((c.dd||c.ky&&c.v>12&&Math.abs(c.vl)>3)&&!c.air){c.dT+=dt;const e=Math.min(1,Math.abs(beta)/.34)*Math.min(1.1,c.v/(50*S.h))*S.dr;c.dP+=e*25*dt;c.boost=Math.min(100,c.boost+e*25*dt);const tier=c.dT>2?2:c.dT>.9?1:0;if(tier>(c.dK||0))this.emit('dtier',{c:c.n,n:tier});c.dK=tier}else if(!c.ky)c.dK=0;
  // karda ve buzda motor da fren de lastiğin tuttuğu kadar iş görür: fazlası tekeri boşa döndürür ya da kilitler. Yokuş aşağı araç kızak gibi hızlanır
  const kar=T.kar&&!c.air?S.grip*this.zemin(c)*(oil?.42:1):0;c.pat=0;
  if(!c.air&&(c.ky||yk)){if(c.sl&&!c.yb)c.v-=c.sl*G*(kar?1:.3)*Math.cos(Math.atan2(c.tx,c.tz)-c.h)*dt}
  else if(!c.air){if(g>0&&c.v<top){let a=S.acc*(c.nitro>0?1.7:c.bo?1.45:1)*g*(c.dd?.6:1)*Math.max(.05,1-Math.pow(Math.max(0,c.v)/top,2.2));if(kar){const m=kar*KAR.cekis*(karci(S)?1.2:.8)*(c.nitro>0?1.7:c.bo?1.45:1);c.pat=Math.min(1,a/m);a=Math.min(a,m)}c.v+=a*dt}
   // kar yığınına hızlı dalan araç saplanır: teker boşa döner, burnu yola dönünce kurtulur
   if(c.gom>0){c.gom-=dt;if(c.v>5)c.v-=(c.v-5)*5*dt;c.pat=1;c.h+=ang(Math.atan2(c.tx,c.tz)-c.h)*1.6*dt}
   if(kar&&!c.yb&&c.v>2){const k=derinKar(c.s,c.d)*KAR.derin*(karci(S)?1:1.8)+(karci(S)?0:KAR.yol)+KAR.sur*c.v*c.v;c.v-=k*Math.min(1,c.v/14)*dt}
   if(c.sl&&!c.yb&&(kar||Math.abs(c.v)>3))c.v-=c.sl*G*(kar?1:.3)*Math.cos(Math.atan2(c.tx,c.tz)-c.h)*dt;
   c.frn=(c.frn||0)+((I.b&&!c.dd?1:0)-(c.frn||0))*(1-Math.exp(-dt*16));if(I.b&&!c.dd)c.v-=Math.min((c.v>0?44*S.fren*c.frn:17)*(oil?.35:1),kar?kar*.92:99)*dt;else if(c.dd)c.v-=8*dt;else if(!I.g&&!c.bo)c.v-=(kar?Math.min(7,kar*.28):7)*dt;c.v-=Math.sign(c.v)*(Math.abs(c.vl)*.22+(c.dr||T.kar?0:Math.min(8,.0042*(c.yaw*c.v)**2)))*dt}
  else if(c.nitro>0||c.bo)c.v+=4*dt;
  if(c.itki>0&&!c.air){const q=Math.min(c.itki,10*dt);c.itki-=q;c.v+=q}
  if(c.v>top)c.v-=(c.v-top)*1.5*dt;if(!c.ky)c.v=Math.max(I.b&&!I.g?-13:c.v<0?Math.min(0,c.v+22*dt):0,c.v);
  // lastik modeli: ön ve arka aks ayrı kayma açısıyla tutunur (bisiklet modeli); direksiyon lastiğin tutunma sınırını aşmaz
  c.axl+=((c.v-v0)/dt-c.axl)*Math.min(1,dt*9);const Gp=S.grip*(c.yb&&c.yt||!c.yb&&(T.toprak||tozlu(c.s))?S.arazi?.92:.74:1)*(c.cam>0&&!S.arazi?.72:1)*this.zemin(c)*(oil?.42:1)*(c.spin>0?.55:1)*(I.b&&!c.dd?T.kar?.6:.86:1);
  if(c.air){c.dr=c.dd?1:0;c.dq=0;c.da=c.yaw*c.v;const ty=ST*.42*S.hava;c.yaw+=(ty-c.yaw)*Math.min(1,dt*2.5);c.vl+=ST*7*dt;const dh=-c.yaw*dt-(c._e&&c._e.alt?this.KA[c.i]:c.k/Math.max(.4,1-c.k*c.d))*c.v*.92*dt;c.h+=dh;c.vl-=c.v*c.yaw*dt}
  else if(yk)this.yakar(c,ST,dt);
  else if(c.ky)this.kay(c,ST,el,g>0&&!I.b,I.b,Gp,top,kar,dt);
  // geri giderken direksiyon öne giderkenki izi geri sürer. Eskiden ileri gidiş lastik modeli kullanılıyordu: hızlanınca iki dönüş birbirini götürüyor, araç düz kalıyor, sonra ters yana dönüyordu (Kenan 2026-12-30)
  else if(c.v<0&&sur){const V=-c.v,m=Math.min(V*Math.tan(ST*(.6/(1+Math.max(3,V)*.05)+.045))/2.7*(ST<0?-1:1),Gp*.62/Math.max(3,V))*(ST<0?1:-1);c.yaw+=(m-c.yaw)*(1-Math.exp(-dt*10));c.vl+=(1.38*c.yaw-c.vl)*(1-Math.exp(-dt*12));c.h-=c.yaw*dt;c.dr=0}
  else if(c.dr){// drift: araç hız yönüne göre bir açıya yay gibi yumuşakça oturur; fren bırakılınca aynı yumuşaklıkla düzelir
   const U=Math.hypot(c.v,c.vl),e=ST*c.dd,kk=c._e&&c._e.alt?this.KA[c.i]:c.k||0,W=((c.dd?4.2:3.6)+S.turn*.17)*(c.dg>0?oy?.62:.72:1);let b=Math.atan2(-c.vl,Math.max(3,c.v));const bt=c.dd?c.dd*(oy?.18+.24*e:.27+.15*e)*(.7+.3*S.dr):cl(ST,-1,1)*.05,aT=c.dd?c.dd*Gp*Math.max(.1,oy?.38+.58*e:.54+.42*e):cl(Gp*(ST*.72+kk*U*U/S.grip*.3)-c.dq*U*.75,-Gp*.92,Gp*.92);
   c.da+=(aT-c.da)*Math.min(1,dt*7);c.dq+=(W*W*(bt-b)-2*W*c.dq)*dt;b+=c.dq*dt;c.yaw=c.da/Math.max(9,U)+c.dq;c.h-=c.yaw*dt;c.v=U*Math.cos(b);c.vl=-U*Math.sin(b);if(!c.dd&&(Math.abs(b-bt)<.012&&Math.abs(c.dq)<.08||U<9||c.spin>0))c.dr=0}
  else{let st=ST;if(c.human&&!c.away&&c.v>12&&c.spin<=0){const kk=(c._e&&c._e.alt?this.KA[c.i]:c.k||0)*(c.tz0||1);// hızlandıkça direksiyon yumuşar; virajda yolun kıvrımı aradaki farkı kapatır
    const ag=1-.46*cl((c.v-14)/38,0,1),nd=kk*c.v*c.v/(T.kar?Math.max(4,Gp):S.grip);st=cl(ST*ag+nd*(T.kar?ST*nd>0?KAR.yardim:KAR.yardim*(1-Math.min(1,Math.abs(ST)*.62)):.33*(ST*nd>0?1:1-Math.min(1,Math.abs(ST)*(oy?.7:1.5)))),-1,1)}
   const LA=1.32,LB=1.38,IZ=1.15+.42*S.mass,pk=(.152-.0056*Math.min(13,S.turn))*(T.kar?1.55:1),V=Math.max(3,av),q=c.v<0?-1:1,lt=cl(-c.axl*.004,-.09,.13),Df=Gp*.5*(1+lt),Dr=Gp*.5*(1.3-lt)*(T.kar?KAR.arka:1)*(c.spin>0?.42:1)*(1-(T.kar?KAR.gaz:.24)*c.pat),dm=.6/(1+V*.05)+.045,n=dt>.02?5:4,H=dt/n,cur=x=>{const m=Math.abs(x);return m<1?x*(1.5-.5*x*x):Math.sign(x)*Math.max(.8,1-.14*(m-1))},w=cl((av-4)/7,0,1);
   for(let k=0;k<n;k++){const af=Math.atan2(c.vl+LA*c.yaw,V),dl=cl(af+st*pk*(1-w*.02),-dm,dm),F=Df*cur((dl-af)/pk),B=-Dr*cur(Math.atan2(c.vl-LB*c.yaw,V)/(pk*.8));let vl=c.vl+(F+B-c.v*c.yaw)*H,r=c.yaw+((LA*F*1.16-LB*B)/IZ-c.yaw*(c.spin>0?.5:5))*H;
    // çok yavaşken geometrik dönüş
    const rk=c.v*Math.tan(st*dm)/(LA+LB);c.yaw=rk+(r-rk)*w;c.vl=LB*rk+(vl-LB*rk)*w;c.h-=c.yaw*H}}
  if(c.sarK>0){c.sarK-=dt;if(!c.dr&&!c.ky&&!c.air&&c.v>8){const e=Math.exp(-dt*7),y=c.k*c.v*.5;c.yaw=y+(c.yaw-y)*e;c.vl*=Math.exp(-dt*4)}}
  if(c.duvK>0){c.duvK-=dt;if(!c.air&&Math.abs(c._yol||0)<1.5){const q=1-Math.exp(-dt*(c.human?8:11)),dh=c._yol*q;c.h+=dh;const co=Math.cos(dh),si=Math.sin(dh),a=c.v,b=c.vl;c.v=a*co-b*si;c.vl=a*si+b*co}}
  if(oil)c.yaw+=Math.sin(this.t*13+c.n)*2.2*dt;
  const fx=Math.sin(c.h),fz=Math.cos(c.h),ps=c.s,pd=c.d,py=c.y;c.x+=(fx*c.v-fz*c.vl)*dt;c.z+=(fz*c.v+fx*c.vl)*dt;
  const P=project(c.x,c.z,c.yb?-1:c.i,this._p=this._p||{});c.i=P.i;c.s=P.s;c.d=P.d;c.ry=P.y;c.tx=P.tx;c.tz=P.tz;c.k=P.k;c.sl=P.sl;if(this.gez&&c.human)this.yanYol(c,P,fx,fz);
  const yolA=ang(Math.atan2(c.tx,c.tz)-c.h),geri=(this.gez||c.npc)&&Math.abs(yolA)>Math.PI/2,road=geri?ang(yolA+Math.PI):yolA;c._yol=road;c.tz0=geri?-1:1;if(c.human&&Math.abs(ST)<.06&&c.v>10&&!c.air&&!c.dd&&!c.ky&&Math.abs(road)<.14&&!(altOff(c.s)===altOff(c.s)))c.h+=road*(T.kar?.2:.55)*dt;
  // gezintide ters yönden rampaya gelen araç duvara toslamaz: önünde yer olan yanına kayarak geçer
  if(geri&&!c.air&&!c.yb)for(const r of T.ramps){const u=wrap(c.s-r.s)-r.l,m=r.w+1.75;if(u<0||u>40||Math.abs(c.d-r.d)>m)continue;const E=span(c.s,c.d),q=c.d>=r.d?1:-1,ok=q=>r.d+q*m>E.lo+1.2&&r.d+q*m<E.hi-1.2,h=r.d+(ok(q)?q:-q)*m-c.d,e=Math.sign(h)*Math.min(Math.abs(h),Math.max(1.2,Math.abs(c.v)*Math.min(.34,Math.abs(h)/Math.max(3,u-3)))*dt);c.x-=c.tz*e;c.z+=c.tx*e;c.d+=e}
  if(T.ramps.length&&!c.yb)this.rampa(c,pd,road,fx,fz,dt);
  if(!c.yb){const E=span(c.s,pd+(c.d-pd),this._e=this._e||{}),aL=E.split?0:acik(c.s,-1),aR=E.split?0:acik(c.s,1),lo=E.lo+1.15-aL,hi=E.hi-1.15+aR;if(aL===PAY&&c.d<lo||aR===PAY&&c.d>hi){this.uc(c,c.d<0?-1:1,fx,fz);return false}if(c.d<lo)this.wall(c,-1,lo-c.d,lo,road,fx,fz);else if(c.d>hi)this.wall(c,1,c.d-hi,hi,road,fx,fz)}
  if(c.human&&!this.gez){c.surT=this.t-(c.surt||-9)<.4?Math.min(2,(c.surT||0)+dt):Math.max(0,(c.surT||0)-dt);if(c.surT>.8&&c.v>c.spec.top*.58)c.v-=26*Math.min(1,(c.surT-.8)*2)*dt}
  this.obstacles(c,fx,fz,road,dt);
  // dikey hareket: zemin balistik yolun altına inerse araç havalanır
  const gy=ground(c.s,c.d,c.ry);c.y-=c.eg;
  if(!c.air){c.yerT=(c.yerT||0)+dt;const by=c.y+c.vy*dt-.5*G*dt*dt;if(by>gy+(c.yerT<.35?9.6:4.2)*dt||gy<c.y-.45){c.air=true;c.airT=0;c.airS=this.prog(c);c.y=Math.max(by,gy);c.vy-=G*dt;if(c.vy>5)this.emit('jump',{c:c.n,x:c.x,y:c.y,z:c.z})}else{c.vy+=(cl((gy-c.y)/dt,-30,30)-c.vy)*(1-Math.pow(.5,dt*60));c.y=gy}}
  else{c.airT+=dt;c.vy-=G*dt;c.y+=c.vy*dt;if(c.y<=gy&&c.y>gy-1.1){const im=Math.max(0,-c.vy+c.sl*c.v);c.air=false;c.y=gy;c.yerT=0;c.vy=c.sl*c.v*Math.cos(yolA);c.susV-=Math.min(im,16)*.24;if(c.human&&!c.away&&Math.abs(ST)<.15){c.yaw*=.3;c.vl*=.45}const dist=this.prog(c)-c.airS;this.emit('land',{c:c.n,x:c.x,y:c.y,z:c.z,p:im,a:c.airT});if(c.airT>.55&&!c.hop&&dist<200){const clean=Math.abs(beta)<.3&&c.spin<=0;this.gain(c,c.airT*(clean?20:10),Math.round(c.airT*(clean?180:80)));c.st.air++;this.emit('jumpok',{c:c.n,n:Math.round(c.airT*(clean?180:80)),k:clean?1:0})}c.hop=0;if(im>17)c.v*=.93}
   else if(c.y<c.ry-6||c.y<c.ry-1.1&&gy>c.ry-1&&(c.v*=1-3*dt)<0){this.fall(c);return false}}
  c.y+=c.eg;const sars=this.sarsinti(c,dt);
  // zeminin eğimi (yol, rampa, yan sokağın yana eğimi) aracın önüne ve yanına göre: duran ya da yan duran araç da dört tekerinin üstüne oturur
  const re=c.air||c.yb?0:rampaE(c.s,c.d),ES=c.sl+re,EY=c.yb?c.ye:0,ex=ES*c.tx-EY*c.tz,ez=ES*c.tz+EY*c.tx;c.yat+=((c.air?0:Math.atan(ex*Math.cos(c.h)-ez*Math.sin(c.h)))-c.yat)*Math.min(1,dt*(c.air?3:14));
  const slope=c.air?Math.atan2(c.vy,Math.max(12,av))*.75:Math.atan(Math.abs(c.v)>8&&!re?c.vy/c.v:ex*Math.sin(c.h)+ez*Math.cos(c.h));c.pitch+=(-slope+sars[0]-c.pitch)*Math.min(1,dt*(c.air?3.2:14));
  c.susV+=(-150*c.sus-18*c.susV)*dt;c.sus=cl(c.sus+c.susV*dt,-.3,.18);
  c.roll+=(cl((c.yaw*c.v*.0030+(c.dd?c.dd*.045:0))*(1.25-.12*S.grip/10+.35*S.mass),-.15,.15)+sars[1]-c.roll)*Math.min(1,dt*(sars[1]?12:6.5));
  const ds=c.s-ps;if(ds<-L/2){c.lap++;if(c.lap>0){const lt=this.t-c.lapT;if(!c.best||lt<c.best)c.best=lt}c.lapT=this.t;if(c.npc);else if(c.lap>=this.laps&&!c.done)this.finis(c);else if(c.lap>0&&!this.gez)this.emit('lap',{c:c.n,n:c.lap+1})}else if(ds>L/2)c.lap--;
  if(this.gez){c.boost=Math.min(100,c.boost+9*dt);if(T.bitis&&!c.yb&&c.human)this.uclar(c);this.gecis(c)}else if(T.bitis&&!c.npc)this.tekYon(c);
  return true}
 // rampanın yanı ve arkası duvardır; aracın duruş yönüne göre köşesi de içine girmez. Rampanın ucunda ya da yanında tekeri boşta kalan yavaş araç orada asılı durmaz, kayıp iner
 rampa(c,pd,road,fx,fz,dt){for(const r of T.ramps){const u=dw(c.s,r.s),e=Math.abs(c.d-r.d);if(u<-14||u>r.l+2.6+c.uz||e>r.w+.5+c.uz)continue;
   const co=Math.abs(fx*c.tx+fz*c.tz),si=Math.sqrt(Math.max(0,1-co*co)),boy=co*c.uz+si*c.en,yan=co*c.en+si*c.uz-.06,q=c.d>=r.d?1:-1,tp=rampaY(r,u),va=(fx*c.v-fz*c.vl)*c.tx+(fz*c.v+fx*c.vl)*c.tz,it=(a,b)=>{c.x+=c.tx*a-c.tz*b;c.z+=c.tz*a+c.tx*b;c.s=wrap(c.s+a);c.d+=b};
   if(u<=r.l+boy&&u>r.l*.5&&e<r.w+.5&&Math.abs(pd-r.d)<r.w+.8&&c.y<c.ry+tp-(u>r.l?.05:.7)&&va<6){const a=r.l+boy-u;if(va<-.5&&!c.air){it(a,0);if(Math.abs(c.v)>5)this.emit('scrape',{c:c.n,x:c.x,y:c.y+.6,z:c.z,p:Math.abs(c.v)});c.v*=-.15}else it(Math.min(a,9*dt),0);c.ry=at(c.s,c.d).y;continue}
   if(u>r.l)continue;
   // rampa ile yol kenarı arasına araç sığmıyorsa araç rampaya yönlenir; arada kalmışsa dibine kayar
   let dar=9;if(!r.alt&&e>r.w-1.6){const E=span(c.s,c.d,this._e2=this._e2||{});dar=(q>0?E.hi-r.d:r.d-E.lo)-r.w;if(dar<c.en*2+.1){const ust=c.y>c.ry+tp-.3,m=r.w-(Math.abs(c.v)<9?co*.8+si*1.35:.8)-.1+Math.max(0,-u)*.15;if(c.air&&c.y>c.ry+tp)continue;if(tp<.6||ust){if(e>m)it(0,-q*(u>0&&ust&&e<r.w?Math.min(e-m,5*dt):e-m))}else it(-12*dt,0);if(u<0||!ust||e>r.w)continue}}
   if(u<0)continue;
   if(Math.abs(pd-r.d)>r.w){const th=rampaY(r,Math.min(r.l,u+co*1.35+si*.8)),g=yan*cl((th-.06)/.3,0,1);if(e<r.w+g&&c.y<c.ry+Math.max(tp,.3)-.12){const y=Math.sign(pd-r.d),nd=r.d+y*(r.w+g),ov=c.air?Math.min(Math.abs(nd-c.d),8*dt):Math.abs(nd-c.d);this.wall(c,-y,ov,c.d+y*ov,road,fx,fz);if(dar<4.6&&si>.2&&Math.abs(c.v)<9)c.h+=road*Math.min(1,3*dt)}continue}
   if(e<=r.w&&!c.air&&tp>.22&&Math.abs(c.v)<9){if(r.l-u<co*1.35+si*.8){it(5*dt,0);this.shove(c,c.tx,c.tz,14*dt)}else if(e>r.w+.3-co*.8-si*1.35){it(0,q*4*dt);this.shove(c,-c.tz*q,c.tx*q,14*dt)}}}}
 // ——— el freni ve kayma (yalnız oyuncu). Arka teker kilitlenir, araç gittiği yöne kayarken burnu direksiyonla ayrıca döner: kısa çekince yan verir,
 // basılı tutunca tam tur atar. Bırakınca burun hızın yönüne toplar; gaz ve direksiyon sürerse kayış gazla bir süre sürdürülür
 kayBas(c){if(c.ky)return;c.ky=1;c.dr=c.dd=0;c.dT=c.dP=c.kyA=c.kyT=c.kyN=0;c.dq=c.da=0}
 kayBit(c){if(!c.ky)return;c.ky=0;c.kyS=this.t;if(c.dT>.5){const p=Math.round(c.dP*4);this.gain(c,0,p);c.st.drift+=c.dT;this.emit('drift',{c:c.n,n:p})}c.dT=c.dP=0}
 // hız gövdeye göre döndürülür: araç dönse de gittiği yön dünyada aynı kalır
 cevir(c,a){const k=Math.cos(a),s=Math.sin(a),v=c.v,l=c.vl;c.v=v*k+l*s;c.vl=l*k-v*s;c.h-=a}
 kay(c,ST,el,gaz,fren,Gp,top,kar,dt){const S=c.spec,n=dt>.02?4:2,H=dt/n,kr=T.kar?.55:1,dr=Math.pow(S.dr,.45);c.kyT=el?0:c.kyT+dt;
  for(let i=0;i<n;i++){const U=Math.max(.01,Math.hypot(c.v,c.vl)),b=Math.atan2(-c.vl,c.v),sb=c.vl/U,cb=c.v/U,az=Math.min(1,U/3);
   // lastiğin yana direnci kilitli arka tekerde azdır; motor gövdenin yönüne iter
   const yan=Gp*(el?.4:.6)*Math.max(-1,Math.min(1,c.vl/3.5)),mu=(el?Gp*.2+(kar?0:5):fren?Gp*.7:gaz?0:4)*az;let ax=-mu*cb,al=-yan-mu*sb*.4;
   if(gaz&&c.v<top){let a=S.acc*(el?.25:U>20?.6:.85)*(c.bo||c.nitro>0?1.4:1);if(kar)a=Math.min(a,kar*KAR.cekis*1.1);ax+=a}
   const yol=(al*cb-ax*sb)/Math.max(7,U);let w;
   if(el)w=ST*(2.75+S.turn*.085)*dr*kr*Math.min(1,.25+U/16);
   else{const t=c.yaw,d=ST*b>0&&gaz?ST*(.42+.2*S.dr)*(U<17?1:Math.exp(-Math.max(0,c.kyT-.5)/.9)):0,ters=ST*b<0?2.6*Math.abs(ST):0;
    // yarıdan fazlasını dönmüş araç geri toplamaz, turu tamamlar
    w=Math.abs(b)>1.95&&Math.abs(t)>1&&t*b>0&&ST*t>-.3?Math.sign(t)*3.6*kr:yol+Math.max(-3.4,Math.min(3.4,(3.6+ters)*(d-(Math.abs(b)>1.6?Math.sign(b)*Math.max(.25,Math.sin(Math.abs(b))):b))))*kr*Math.min(1,.2+U/10)}
   c.yaw+=(w-c.yaw)*(1-Math.exp(-H*(el?6.5:7.5)));c.v+=ax*H;c.vl+=al*H;this.cevir(c,c.yaw*H);c.kyA+=c.yaw*H}
  if(Math.abs(c.kyA)>6.1){c.kyA-=Math.sign(c.kyA)*6.2832;if(c.kyN++<2){this.gain(c,6,150);this.emit('tur360',{c:c.n,n:150})}}
  const U=Math.hypot(c.v,c.vl),b=Math.abs(Math.atan2(-c.vl,c.v));if(!el&&(b<.11&&Math.abs(c.yaw*U)<Gp*.95||U<3&&!(gaz&&Math.abs(ST)>.5)||b>2.7&&U<12&&!gaz)||el&&U<1.2){this.kayBit(c);if(U<3)c.vl*=.3}}
 // lastik yakma: ön tekerler tutar, arka teker döner; direksiyon kırılınca kıç ön tekerin çevresinde savrulur
 yakar(c,ST,dt){const w=ST*(2.1+c.spec.turn*.06)*c.yak;c.yaw+=(w-c.yaw)*(1-Math.exp(-dt*4));c.h-=c.yaw*dt;c.v+=(0-c.v)*(1-Math.exp(-dt*5));c.vl+=(-1.32*c.yaw-c.vl)*(1-Math.exp(-dt*9));c.pat=1;c.axl*=1-Math.min(1,dt*6)}
 // bozuk yol: dört tekerin altındaki yükseklik gövdeyi kaldırır, eğer ve yatırır. Büyük teker çukurun çoğunu yutar
 sarsinti(c,dt){const o=this._sr=this._sr||[0,0];o[0]=o[1]=0;if(c.yb){c.boz=0;const g=c.air||!c.yt?0:.045*(Math.sin(c.x*.9+c.z*.5)+Math.sin(c.z*1.1-c.x*.4))*(c.spec.arazi?.5:1),q=(g-c.eg)*Math.min(1,dt*20);c.eg+=q;c.y+=q;return o}if(T.kasis&&!c.air)this.kasis(c);if(!T.engebe)return o;const k=c.air?0:bozuk(c.s,c.d),eg=c.eg,q=c.spec.arazi?.55:1;c.boz=k;let h=0;
  if(k){const a=engebe(wrap(c.s+1.4),c.d-.8),b=engebe(wrap(c.s+1.4),c.d+.8),e=engebe(wrap(c.s-1.4),c.d-.8),f=engebe(wrap(c.s-1.4),c.d+.8);h=(a+b+e+f)/4*q;o[0]=-(a+b-e-f)/5.6*q*.8;o[1]=(b+f-a-e)/3.2*q*.8;
   if(Math.abs(c.v)>12)c.v-=(c.spec.arazi?1:4.2)*k*Math.min(1,Math.abs(c.v)/45)*Math.sign(c.v)*dt;
   c.sarT-=dt;if(c.human&&c.sarT<=0&&Math.abs(c.v)>16){c.sarT=.16;this.emit('sars',{c:c.n,x:c.x,y:c.y,z:c.z,p:Math.min(1,Math.abs(c.v)/50)*q})}}
  c.eg+=(h-c.eg)*Math.min(1,dt*34);c.y+=c.eg-eg;c.susV-=cl((c.eg-eg)/Math.max(dt,.004),-3,3)*.5;return o}
 // kasis ve köprü derzi: teker üstünden geçerken yay sıkışır, gövde zıplar, hız biraz düşer. Hızlı geçen daha çok sarsılır
 kasis(c){const s0=c.ks===undefined?c.s:c.ks;c.ks=c.s;const g=c.s-s0;if(g<=0||g>6)return;for(const[s,h]of T.kasis)if(s0<s&&c.s>=s&&Math.abs(c.d)<=W[idx(s)]){const v=Math.abs(c.v),q=(c.spec.arazi?.5:1)*h/.1;c.susV+=Math.min(1.7,v*.038)*q;c.pitch-=Math.min(.05,v*.0011)*q;c.v-=c.v*Math.min(.085,v*.0016)*q;if(c.human&&v>8)this.emit('sars',{c:c.n,x:c.x,y:c.y,z:c.z,p:Math.min(1.6,v/28)*q})}}
 finis(c){this.rank();c.done=this.t;const p=c.pos;c.yer=Math.round(([1000,800,650,520,420,340,280,230,190,160,130,100][p-1]||100)*this.yerK()/10)*10;c.pts+=c.yer;if(!this.firstDone)this.firstDone=this.t;this.emit('fin',{c:c.n})}
 // derece puanı yarışın uzunluğuna ve rakip sayısına göredir: tek turluk, rakipsiz yarış uzun yarış kadar kazandırmaz
 yerK(){return cl((T.bitis||L*this.laps)/7200,.35,1.8)*(.3+.7*Math.min(1,(this.ny-1)/7))}
 // yarış sonunda oyuncunun aldığı puan: derece ile yarıştaki hareketlerin toplamı, zorluğun katıyla
 puan(c){const k=(ZORLUK.find(z=>z[0]===this.zor)||[0,0,1])[2],yer=c.yer||0;return{pts:Math.round(c.pts*k),yer,ak:c.pts-yer,k}}
 // tek yön yarış: bitişten sonra herkes sırayla yavaşlayıp durur, başlangıcın gerisine kaçılamaz
 tekYon(c){if(c.s>T.bitis&&c.s<T.bitis+900){if(this.vit){const p=at(60,0);c.x=p.x;c.z=p.z;c.y=c.ry=p.y;c.h=p.h;c.s=60;c.d=0;c.i=idx(60);c.vl=c.yaw=0;return}
   if(!c.done)this.finis(c);const kal=T.bitis+262-(c.pos-1)*15-c.s,v=kal>0?Math.sqrt(2*15*kal):0;if(c.v>v)c.v=v;if(c.s>T.bitis+280){const p=at(T.bitis+280,c.d);c.x=p.x;c.z=p.z;c.s=T.bitis+280;c.v=0}}
  else if(c.s<L-170&&c.s>T.bitis+900){const p=at(L-170,c.d);c.x=p.x;c.z=p.z;c.s=L-170;c.v=Math.max(0,c.v)}}
 // Blur'daki gibi: ters dönen, duvara dayanan ya da engele çakılan araç beklemez, yanıp sönerek yola konur
 takildi(c,dt){if(this.t<2||c.done&&T.bitis)return false;// gezintide yalnız gaza basıp kıpırdayamayan araç, gittiği yöne doğru yola konur
  if(this.gez||c.npc){if(c.npc&&(c.sokT>this.t||c.kork>this.t))return false;c.stuck=Math.abs(c.v)<1&&c.in.g&&!(c.yak>0||c.ky)&&!c.air?c.stuck+dt:0;if(c.stuck<(c.yb?.9:1.6))return false;if(c.yb)return this.yanKoy(c);this.koy(c,c.s+3*(c.tz0||1),c.npc?c.yN||1:c.tz0||1,1,c.npc?this.serit(c.s,c.yN||1,c.ser||0):undefined);return true}
  const yon=Math.abs(ang(Math.atan2(c.tx,c.tz)-c.h)),ters=yon>1.75&&c.v>-3&&!c.ky&&!(c.yak>0)&&!(this.t-(c.kyS||-9)<1.3),dur=Math.abs(c.v)<6&&(c.in.g&&!((c.in.b||c.in.e)&&c.human&&!c.away)||c.bo)&&!c.air&&c.shock<=0,yavas=Math.abs(c.v)<2;
  c.tersT=ters?(c.tersT||0)+dt:0;c.stuck=dur?c.stuck+dt*(yon>1?2.2:1):yavas&&!(c.human&&!c.away)?c.stuck+dt*.25:Math.max(0,c.stuck-dt*3);if(c.geri>0&&(c.geri-=dt)<=0)c.stuck=9;
  if(c.tersT>.42||c.stuck>(c.gom>0?9:.85)){this.yolaKoy(c);return true}return false}
 yolaKoy(c){const s=wrap(c.s+5),e=span(s,c.d),lo=e.lo+2.6,hi=e.hi-2.6;let d=e.alt?altOff(s):cl(c.d,lo,hi),en=1e9;
  // önünde engel olmayan en yakın şerit
  if(!e.alt)for(let q=lo;q<=hi;q+=.6){let k=Math.abs(q-c.d);for(const o of this.solids)if(!o.off&&o.k!=='koni'){const g=dw(o.s,s);if(g>-5&&g<60&&Math.abs(q-o.d)<(o.w||1)+2)k+=50}for(const o of this.cars)if(o!==c&&!o.dead){const g=dw(o.s,s);if(Math.abs(g)<7&&Math.abs(q-o.d)<2.4)k+=8}if(k<en){en=k;d=q}}
  const p=at(s,d);if(s<c.s-L/2)return void(c.ghost=1.9,c.h=at(c.s,0).h,c.v=30*c.spec.h,c.vl=c.yaw=c.spin=0,c.stuck=c.tersT=c.geri=0,this.emit('spawn',{c:c.n,x:c.x,y:c.y,z:c.z,d:1}));c.x=p.x;c.z=p.z;c.ry=p.y;c.y=ground(s,d,p.y);c.h=p.h;c.s=s;c.d=d;c.i=idx(s);c.tx=p.tx;c.tz=p.tz;c.v=T.kar?11:30*c.spec.h;c.vl=c.vy=c.yaw=c.spin=c.oil=c.sti=0;c.dd=c.dr=c.dq=c.da=c.ky=c.yak=0;c.air=false;c.stuck=c.tersT=c.geri=0;c.ghost=1.9;this.emit('spawn',{c:c.n,x:c.x,y:c.y,z:c.z,d:1})}
 // Uçurumdan uçma: araç hızını koruyup savrularak düşer, kısa süre sonra yolda hızının çoğuyla sürer. Son iten rakip puan alır
 uc(c,yan,fx,fz){const u=ucurum(c.s,yan);c.uc={x:fx*c.v-fz*c.vl,z:fz*c.v+fx*c.vl,v:Math.max(0,c.v),y0:c.ry,dik:u?u[3]:0,wx:.5+Math.min(1.6,Math.abs(c.v)*.022),wz:-yan*(.9+zar()*.9),wy:-yan*(.2+zar()*.5),n:0};if(!c.air)c.vy=Math.max(-1,Math.min(5,c.vy))+1.2;
  this.emit('uc',{c:c.n,x:c.x,y:c.y,z:c.z});c.dead=UC;c.wrecks++;c.fell=1;c.ky=c.yak=0;c.uc.ters=c.tz0<0;c.dd=c.dr=0;c.bo=false;c.nitro=0;c.air=true;c.stuck=c.tersT=c.geri=0;const o=this.t-(c.tch||-9)<1.6&&this.cars[c.tn];if(o&&o!==c&&!o.dead&&!o.npc){if(!c.npc)o.kills++;this.gain(o,15,c.npc?120:200);this.emit('kill',{c:o.n,o:c.n,u:1,np:c.npc?1:0})}}
 dus(c,dt){const u=c.uc;c.vy-=G*dt;c.x+=u.x*dt;c.z+=u.z*dt;c.y+=c.vy*dt;c.h+=u.wy*dt;c.pitch+=u.wx*dt;c.roll+=u.wz*dt;const p=project(c.x,c.z,c.i,this._u=this._u||{}),e=Math.abs(p.d)-W[p.i];c.v=u.v;
  if(T.deniz!==undefined&&c.y<T.deniz){if(!u.su){u.su=1;this.emit('fall',{c:c.n,x:c.x,y:T.deniz,z:c.z})}c.vy=-3;u.x*=.8;u.z*=.8;return}
  // yamaç: sektirir, sürter, takla attırır
  const zy=u.y0-Math.max(0,e-.6)*u.dik;if(u.dik&&c.y<zy&&c.vy<0){c.y=zy;const q=Math.abs(c.vy);c.vy=q*.32;u.x*=.8;u.z*=.8;u.wx=u.wx*.6+1.4;u.wz*=1.25;if(u.n++<4)this.emit('carpti',{c:c.n,x:c.x,y:c.y,z:c.z,p:q})}}
 fall(c){this.uc(c,c.d<0?-1:1,Math.sin(c.h),Math.cos(c.h));c.uc.dik=0}
 wall(c,sg,ov,nd,road,fx,fz){const rx=-c.tz,rz=c.tx,wx=fx*c.v-fz*c.vl,wz=fz*c.v+fx*c.vl,vn=(wx*rx+wz*rz)*sg;c.x-=rx*sg*ov;c.z-=rz*sg*ov;c.d=nd;if(c.human&&!this.gez)c.surt=this.t;if(vn<=0)return;
  if(Math.abs(road)<1.35&&T.kar){c.h+=road*Math.min(1,.07+vn*.008);c.v=Math.max(0,c.v-vn*KAR.duvar);c.vl*=.2;if(vn>6*c.spec.h&&!(c.gom>0)){c.gom=Math.min(2.4,(vn/c.spec.h**2-4)*KAR.gom);this.emit('sapla',{c:c.n,x:c.x,y:c.y,z:c.z,p:vn})}}else if(Math.abs(road)<1.35){const ot=wx*c.tx+wz*c.tz,q=Math.sign(ot)||1,mu=vn>4?(Math.abs(ot)<vn*.8?.18:.34):.12,e=vn>4?.12:0,vt=q*Math.max(0,Math.abs(ot)-mu*(1+e)*vn),n2=-e*vn*sg,ax=c.tx*vt+rx*n2,az=c.tz*vt+rz*n2;c.v=ax*fx+az*fz;c.vl=-ax*fz+az*fx;c.duvK=Math.max(c.duvK||0,vn>4?c.human?.37:.3:.08);if(vn>3&&c.human&&!c.away){c.sek=.8;c.sekY=-sg};c.yaw*=.5}else{c.h+=road*(Math.abs(road)<1.75?.22:0);c.v*=.62;c.vl*=.2}c.dq*=.3;c.da*=.3;if(c.dd&&vn>12)c.dd=0;if(c.ky&&vn>12)this.kayBit(c);
  if(vn>3)this.emit('scrape',{c:c.n,x:c.x+rx*sg*1.1,y:c.y+.5,z:c.z+rz*sg*1.1,p:vn});if(vn>21)this.hurt(c,(vn-12)*.55,null,.7,'duvar')}
 obstacles(c,fx,fz,road,dt){c.hz-=dt;c.cam-=dt;c.oil-=dt;if(c.su>0)c.isl=2;else if(c.isl>0)c.isl-=dt;c.su-=dt;
  for(const o of this.solids){if(o.off)continue;const g=dw(c.s,o.s);if(Math.abs(g)>9||c.y>o.y+(o.k==='konteyner'?2.7:1.3))continue;const e=c.d-o.d;
   if(o.k==='varil'){if(Math.abs(g)<2.7&&Math.abs(e)<1.75){c.v*=.72;this.barrel(o,null)}continue}
   if(o.k==='saman'){if(Math.abs(g)<2.9&&Math.abs(e)<1.85){const a=Math.abs(c.v);c.v*=c.spec.arazi?.95:.84;c.sus-=.05;this.saman(o,a);this.gain(c,0,15)}continue}
   if(o.k==='koni'){if(Math.abs(g)<2.5&&Math.abs(e)<1.35&&c.y<o.y+.7){c.v*=.985;o.off=14;this.emit('burst',{x:o.x,y:o.y+.4,z:o.z,k:'koni',v:Math.abs(c.v)})}continue}
   if(o.k==='tas'){// teker taşın üstünden geçer: araç sarsılır, burnu hafif kayar, taş ileri savrulur
    if(Math.abs(g)<2.5&&Math.abs(e)<1.5&&c.y<o.y+.7){const v=Math.abs(c.v),a=c.spec.arazi,q=e>0?-1:1;c.v*=a?.985:.92;c.susV+=Math.min(1,v/40)*(a?1.1:2.2);c.roll+=q*Math.min(1,v/40)*(a?.02:.05);if(!a){c.yaw+=q*Math.min(.32,v*.007);if(v>14)this.hurt(c,v*.09,null,.5,'tas')}this.tas(o,v)}continue}
   const ox=o.w+1.02-Math.abs(e),oz=o.l/2+2.15-Math.abs(g);if(ox>-1.5&&ox<=0&&oz>0&&c.v>46&&this.t-(c.nmS||0)>2){c.nmS=this.t;this.gain(c,8,40);this.emit('near',{c:c.n,n:40})}
   if(ox<=0||oz<=0)continue;const q=Math.sign(e)||1;if(ox<oz*.75||ox<.7)this.wall(c,-q,ox,c.d+q*ox,road,fx,fz);
   else{const w=Math.sign(g)||-1;c.x+=c.tx*w*oz;c.z+=c.tz*w*oz;const v=Math.abs(c.v);if(v>5){this.emit('scrape',{c:c.n,x:c.x-c.tx*w*2,y:c.y+.7,z:c.z-c.tz*w*2,p:v});this.hurt(c,v*.62,null,1.8,'engel')}c.v*=-.2;c.x+=-c.tz*q*.25;c.z+=c.tx*q*.25;if(v>9)c.geri=.5}}
  for(const o of this.hz){if(o.k==='dere'||o.k==='su'){// su: hızın karesiyle artan direnç, girişte sıçrama
     const dr=o.k==='dere';if(c.air||(dr?Math.abs(dw(c.s,o.s))>o.r:Math.hypot(c.x-o.x,c.z-o.z)>o.r+.3))continue;const v=Math.abs(c.v);if(c.su<=0&&v>5)this.emit('su',{c:c.n,x:c.x,y:c.y,z:c.z,v,b:dr?1:0});c.su=.12;c.cam=0;if(v>8)c.v-=Math.sign(c.v)*Math.min(34,v*v*.012)*(dr?1.7:2.2)*(c.spec.arazi?.42:1)*dt;continue}
   const l=Math.hypot(c.x-o.x,c.z-o.z);if(l>o.r+.6||c.y>o.y+(o.k==='alev'?3:.5))continue;if(o.k==='camur'||o.k==='kum'){if(c.cam<=0)this.emit('camur',{c:c.n,x:c.x,y:c.y,z:c.z,v:Math.abs(c.v),k:o.k==='kum'?1:0});c.cam=.2;if(c.v>20)c.v-=(c.v-20)*(c.spec.arazi?.12:1.5)*dt}else if(o.k==='yag'){if(c.oil<=0)this.emit('slip',{c:c.n,x:c.x,y:c.y,z:c.z});c.oil=.35}else if(o.on&&c.hz<=0){c.hz=.22;this.hurt(c,8,null,.4,'alev')}}}
 step(dt){if(!(dt>0))return;const was=this.t;this.t+=dt;
  if(was<0){const a=Math.ceil(was),b=Math.ceil(this.t);if(a!==b&&b>-3&&b<=0||this.t>=0)this.emit(this.t>=0?'go':'beep',{n:-b+0})}
  const live=this.t>=0;
  for(const o of this.hz)if(o.k==='alev')o.on=(this.t+100+o.t)%4.2<2;for(const o of this.solids)if(o.off)o.off=Math.max(0,o.off-dt);
  for(const c of this.cars){c.warn=0;c.warnD=999;c.cd-=dt;if(c.ghost>0)c.ghost-=dt;
   if(c.dead>0){c.dead-=dt;if(c.uc)this.dus(c,dt);else c.v*=1-2*dt;if(c.dead>0)continue;c.dead=0;if(c.npc){c.uc=null;c.fell=0;c.pitch=c.roll=0;c.air=false;if(!this.akisaKoy(c)){c.dead=.4;c.wrG=1}continue}if(this.gez){this.koy(c,c.s,c.uc&&c.uc.ters?-1:1);continue}const v0=c.uc?c.uc.v:0;c.uc=null;c.pitch=c.roll=0;c.hp=c.fell?Math.max(c.hp,c.spec.hp*.5):c.spec.hp;const g=T.alt&&T.alt.gap;if(g&&c.s>g[0]-26&&c.s<g[1]+6&&span(c.s,c.d).alt)c.s=g[1]+7;c.fell=0;const e=span(c.s,c.d),d=e.alt?altOff(c.s):cl(c.d,e.lo+3,e.hi-3),p=at(c.s,d);c.x=p.x;c.z=p.z;c.y=ground(c.s,d,p.y);c.ry=p.y;c.h=p.h;c.i=idx(c.s);c.d=d;c.v=Math.max(25*c.spec.h,Math.min(v0*.75,c.spec.top*.8));c.vl=c.vy=c.yaw=c.spin=c.shock=0;c.air=false;c.ghost=2;this.emit('spawn',{c:c.n,x:c.x,y:c.y,z:c.z})}
   if(!live&&!c.npc){if(c.i<0){project(c.x,c.z,-1,c);c.ry=c.y}continue}if(c.i<0){project(c.x,c.z,-1,c);c.ry=c.y}
   if(c.npc)this.surucu(c,dt);else if(c.bot||c.done||c.away)this.bot(c,dt);c.nitro=Math.max(0,c.nitro-dt);if(c.shield>0){c.shield-=dt;if(c.shield<=0){c.shield=0;this.emit('sbreak',{c:c.n,x:c.x,y:c.y,z:c.z,q:1})}}c.shock=Math.max(0,c.shock-dt);c.spin=Math.max(0,c.spin-dt);
   if(!this.move(c,dt))continue;
   if(this.takildi(c,dt))continue;
   // kilitlenme
   if(c.slots.length&&c.slots[0].t==='gudum'){let b=185*c.spec.h,t=-1;for(const o of this.cars){if(o===c||o.npc||o.dead||o.done||o.ghost>0)continue;const g=dw(o.s,c.s);if(g>4&&g<b&&Math.abs(o.d-c.d)<9+g*.12){b=g;t=o.n}}/* önde rakip yoksa trafik arabasına kilitlenir */if(t<0&&this.trf){b=75;for(const o of this.cars){if(!o.npc||o.dead||o.ghost>0)continue;const g=dw(o.s,c.s);if(g>4&&g<b&&Math.abs(o.d-c.d)<4){b=g;t=o.n}}}if(t!==c.lock){c.lock=t;c.lockT=0}else if(t>=0){const q=c.lockT;c.lockT+=dt;if(q<=.5&&c.lockT>.5)this.emit('lock',{c:c.n,o:t})}}else{c.lock=-1;c.lockT=0}
   if(!c.done&&!c.npc&&c.slots.length<3)for(const p of this.pads)if(p.cd<=0&&Math.abs(p.x-c.x)<3&&Math.abs(p.z-c.z)<3&&Math.abs(p.y-c.y)<2.5&&(p.x-c.x)**2+(p.z-c.z)**2<6.8){c.slots.push({t:p.type,n:p.type==='atis'?3:1});this.emit('pick',{c:c.n,k:p.type,x:p.x,y:p.y+1.4,z:p.z});p.cd=.8;p.type=pickType(c.pos%this.ny/Math.max(1,this.ny-1));break}
   c.mineD=99;for(const m of this.mines){const g=dw(m.s,c.s);if(g>0&&g<60&&Math.abs(m.d-c.d)<3.4)c.mineD=Math.min(c.mineD,g)}}
  for(const p of this.pads)if(p.cd>0)p.cd-=dt;
  this.contacts(dt);this.weapons(dt);this.rank();
  const hum=this.cars.filter(c=>c.human);if(!this.over&&this.firstDone&&((hum.length&&hum.every(c=>c.done))||this.t-this.firstDone>SON||this.cars.every(c=>c.done||c.npc))){this.over=true;this.emit('over',{})}}
 contacts(dt){const A=this.cars;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j];if(a.dead||b.dead)continue;const dx=b.x-a.x,dz=b.z-a.z,l2=dx*dx+dz*dz,uzn=a.uz+b.uz>4.6;if(l2>400){a.rel[j]=0;continue}
   const fx=Math.sin(a.h),fz=Math.cos(a.h),lz=dx*fx+dz*fz,lx=-dx*fz+dz*fx,key=j,was=a.rel[key]||0,now=lz>0?1:-1;
   // yakın geçiş
   if(was&&was!==now&&this.t>2&&Math.abs(a.y-b.y)<1.5){const f=now<0?a:b,g=f===a?b:a,ks=Math.cos(a.h-b.h),dv=f.v-g.v*(ks<-.5?-1:1),e=Math.abs(lx)-(a.en+b.en-2.02);if(!f.npc&&e>2.02&&e<3.9&&dv>4.5&&this.t-(f.tch||-9)>.6&&this.t-(f.nm||-9)>.8){const k=g.npc&&ks<-.5&&dv>30?1:0;f.nm=this.t;f.st.nm++;this.gain(f,k?20:13,k?150:75);this.emit('near',{c:f.n,n:k?150:75,k})}}a.rel[key]=now;
   if(a.ghost>0||b.ghost>0||l2>(uzn?(a.uz+b.uz+1.2)**2:26)||Math.abs(a.y-b.y)>1.5)continue;const n=this.degme(a,b,fx,fz,dx,dz);if(!n)continue;a.tch=b.tch=this.t;a.tn=b.n;b.tn=a.n;
   // İtme bir anda değil, temas sürdükçe verilir (tampon ezilir gibi): kimse tek karede durmaz ya da savrulmaz
   const{nx,nz,ov,px,pz,uc}=n,bx=px-dx,bz=pz-dz,M=c=>c.spec.mass*(c.bo||c.nitro>0?1.25:1),V=(c,rx,rz)=>{const s=Math.sin(c.h),k=Math.cos(c.h);return(s*c.v-k*c.vl-c.yaw*rz)*nx+(k*c.v+s*c.vl+c.yaw*rx)*nz};
   const va=V(a,px,pz),vb=V(b,bx,bz),rv=va-vb,taze=this.t-((a.vur=a.vur||{})[j]||-9)>.3,r=cl(Math.pow(M(b)/M(a),.55),.68,1.48),on=va+vb>0?1:-1;
   // ağır olan az etkilenir; arkadan vuran hızının çoğunu korur, öndeki ileri itilir
   const ka=uc?(on>0?.62:1.1):.8,kb=uc?(on>0?1.1:.62):.8,wa=1/(ka*r),wb=1/(kb/r),ay=Math.min(ov,uc?.1+Math.max(0,rv)*.006:.05+Math.max(0,rv)*.008)/(wa+wb);
   a.x-=nx*ay*wb;a.z-=nz*ay*wb;b.x+=nx*ay*wa;b.z+=nz*ay*wa;
   if(rv>-.8){const J=(rv+.8)*(1-Math.exp(-dt*(uc?18:20)));this.it(a,-nx,-nz,J*ka*r,px,pz);this.it(b,nx,nz,J*kb/r,bx,bz)}
   a.vur[j]=this.t;
   if(taze&&rv>2.5){this.emit('scrape',{c:a.n,o:b.n,x:a.x+px,y:a.y+.6,z:a.z+pz,p:rv});if(rv>11){const D=Math.min(34,(rv-9)*.8),q=M(a)+M(b);this.hurt(a,D*M(b)/q,-vb>va?b:null,.7,'carpma');this.hurt(b,D*M(a)/q,va>=-vb?a:null,.7,'carpma')}}}}
 // iki gövdenin (yönlü kutu) değip değmediği: itme yönü (a'dan b'ye), iç içe geçme ve değme noktası (a'ya göre). Tampon köşeleri yuvarlaktır
 degme(a,b,fx,fz,dx,dz){const bx=Math.sin(b.h),bz=Math.cos(b.h),co=Math.abs(fx*bx+fz*bz),si=Math.abs(fx*bz-fz*bx);let en=1e9,ax=0,az=0,uc=0;
  for(let k=0;k<4;k++){const X=k<2?fx:bx,Z=k<2?fz:bz,x=k&1?-Z:X,z=k&1?X:Z,g=dx*x+dz*z,p=k<2?a:b,r=k<2?b:a,o=(k&1?p.en+r.en*co+r.uz*si:p.uz+r.uz*co+r.en*si)-Math.abs(g);if(o<=0)return null;if(o<en-(k>1?.05:0)){en=o;const s=g<0?-1:1;ax=x*s;az=z*s;uc=k&1?0:1}}
  if(uc){const e=-dx*az+dz*ax,u=cl(e/(a.en+b.en),-1,1),t=Math.min(1.15,u*u*1.35)*(u<0?-1:1),c=Math.cos(t),s=Math.sin(t),x=ax;ax=ax*c-az*s;az=az*c+x*s;if(Math.abs(t)>.8)uc=0}
  let W=0,px=0,pz=0;for(const[c,X,Z,ox,oz,q]of[[a,fx,fz,0,0,1],[b,bx,bz,dx,dz,-1]])for(let k=0;k<4;k++){const Q=q>0?a:b,u=k&1?Q.uz:-Q.uz,w=k&2?Q.en:-Q.en,x=ox+X*u-Z*w,z=oz+Z*u+X*w,h=Math.exp(((x*ax+z*az)*q-(q>0?0:-(dx*ax+dz*az)))*4);W+=h;px+=x*h;pz+=z*h}
  return{nx:ax,nz:az,ov:en,px:px/W,pz:pz/W,uc}}
 // çarpma itmesi: hız ve yana kayma değişir, araç değdiği yere göre biraz döner. Dönüş sınırlıdır, araç yoldan ters savrulmaz
 it(c,nx,nz,J,rx,rz){const l0=c.vl,y0=c.yaw;this.shove(c,nx,nz,J);c.vl=cl(c.vl,Math.min(l0,-6),Math.max(l0,6));const y=y0-(rz*nx-rx*nz)*J/3.4,m=Math.max(Math.abs(y0),c.v<12?.9:.5);c.yaw=cl(y,-m,m);c.sarK=.45}
 weapons(dt){
  this.waves=this.waves.filter(w=>{const c=w.c;w.r+=44*dt;for(const o of this.cars){if(w.hit.has(o)||o.dead)continue;const dx=o.x-c.x,dz=o.z-c.z,l=Math.hypot(dx,dz);if(l<w.r&&Math.abs(o.y-c.y)<5){w.hit.add(o);if(this.hurt(o,18,c,1.5,'dalga')&&!o.dead){this.shove(o,dx/(l||1),dz/(l||1),27*(1-l/26)/o.spec.mass);o.spin=.55;o.v*=.86}}}
   this.shots=this.shots.filter(s=>s.own===c||Math.hypot(s.x-c.x,s.z-c.z)>w.r||(this.emit('spark',{x:s.x,y:s.y,z:s.z}),false));for(const m of this.mines)if(m.own!==c&&Math.hypot(m.x-c.x,m.z-c.z)<w.r)m.life=0;return w.r<18&&!c.dead});
  const S=this.shots;for(const s of S)if(s.k==='atis')for(const o of S)if(o.k==='gudum'&&o.own!==s.own&&o.life>0&&Math.hypot(o.x-s.x,o.z-s.z)<3){o.life=s.life=0;this.emit('burst',{x:o.x,y:o.y,z:o.z,k:'gudum'})}
  this.shots=S.filter(s=>{s.life-=dt;if(s.life<=0)return false;
   if(s.k==='gudum'){const t=s.tgt,g=t&&!t.dead?dw(t.s,s.s)*s.dir:-99;let w=0;if(t&&g>-1.5){w=g<18?s.vd:cl((t.d-s.d)*2.4,-7*t.spec.h,7*t.spec.h);t.warn=1;t.warnD=Math.min(t.warnD,Math.abs(g))}else if(t){s.tgt=null;s.life=Math.min(s.life,.9);if(!t.dead)this.emit('dodge',{c:t.n}),this.gain(t,10,100)}
     s.vd+=cl(w-s.vd,-20*dt,20*dt);s.d+=s.vd*dt;s.s=wrap(s.s+s.dir*s.sp*dt);const e=span(s.s,s.d,{}),p=at(s.s,s.d);if(s.d<e.lo||s.d>e.hi){if(t&&!t.dead&&g>0)this.emit('dodge',{c:t.n});this.emit('burst',{x:p.x,y:p.y+1,z:p.z,k:'atis'});return false}
     const ty=Math.max(ground(s.s,s.d,p.y),p.y)+.9;s.y+=((t&&g<30&&g>-1?t.y+.8:ty)-s.y)*Math.min(1,dt*9);s.x=p.x;s.z=p.z}
   else{s.x+=s.vx*dt;s.z+=s.vz*dt;const o=project(s.x,s.z,s.i,{}),e=span(o.s,o.d,{});s.i=o.i;s.s=o.s;s.d=o.d;const ty=Math.max(ground(o.s,o.d,o.y),o.y)+.8;s.y+=cl(ty-s.y,-16*dt,40*dt);if(o.d<e.lo||o.d>e.hi){this.emit('spark',{x:s.x,y:s.y,z:s.z});return false}}
   for(const m of this.mines)if(m.life>0&&Math.hypot(m.x-s.x,m.z-s.z)<2.4){this.mine(m);return false}
   for(const o of this.solids)if(!o.off&&o.k!=='tas'&&o.k!=='koni'&&Math.abs(dw(o.s,s.s))<(o.l||2)/2+1&&Math.abs(o.d-s.d)<(o.w||.8)+.35&&s.y<o.y+2.6){if(o.k==='varil')this.barrel(o,s.own);else if(o.k==='saman')this.saman(o);else this.emit('burst',{x:s.x,y:s.y,z:s.z,k:s.k});return false}
   for(const c of this.cars){if(c.dead||c===s.own)continue;const l=this.uzak(c,s.x,s.z),big=s.k==='gudum';if(l<(big?2.45:2.35)&&Math.abs(c.y+.8-s.y)<2.4){this.emit('burst',{x:c.x,y:c.y+1,z:c.z,k:s.k});if(this.hurt(c,big?32:12,s.own,big?2:.8,s.k)&&!c.dead){if(big){c.v*=.5;c.spin=.7;c.yaw+=zar()<.5?1.9:-1.9}else c.v*=.9}return false}}
   return true});
  this.mines=this.mines.filter(m=>{if(m.life<=0)return false;m.life-=dt;m.arm-=dt;if(m.arm<=0)for(const c of this.cars)if(!c.dead&&!(c.ghost>0)&&Math.abs(c.y-m.y)<1.6&&this.uzak(c,m.x,m.z)<2.7){this.mine(m);return false}return m.life>0});
  this.domes=this.domes.filter(m=>{m.life-=dt;const a=m.arm;m.arm-=dt;if(a>0&&m.arm<=0)this.emit('bolt',{x:m.x,y:m.y,z:m.z});if(m.life<=0)return false;if(m.arm<=0)for(const c of this.cars)if(!c.dead&&c!==m.own&&!m.hit.has(c)&&Math.abs(c.y-m.y)<4&&this.uzak(c,m.x,m.z)<4.6){m.hit.add(c);this.emit('zap',{c:c.n,x:c.x,y:c.y+1,z:c.z});if(this.hurt(c,13,m.own,1.2,'simsek'))c.shock=1.5}return true})}
 mine(m){if(m.gone)return;m.gone=1;m.life=0;this.emit('burst',{x:m.x,y:m.y+.6,z:m.z,k:'mayin'});this.blast(m.x,m.y,m.z,5.4,30,m.own,'mayin',9)}
 view(){return this}
}
const r2=v=>Math.round(v*100)/100;
// tek yön pistte bitişe kalan yol (km)
export const kalan=c=>Math.round(Math.max(0,T.bitis-(c.s>T.bitis+900?c.s-L:c.s))/100)/10;
// oyuncunun göstergesi: sıra, tur, can, nitro, güçler, uyarılar
export const hudOf=(c,laps,n)=>({p:c.pos,l:Math.min(laps,Math.max(1,c.lap+1)),hp:Math.round(100*c.hp/c.spec.hp),b:Math.round(c.boost),wd:c.warn?Math.round(c.warnD):0,mi:c.mineD<45?Math.round(c.mineD):0,k:c.lock,kt:Math.round(c.lockT*10)/10,pt:c.pts,s:c.slots.map(s=>s.t+s.n),w:c.warn?1:0,d:c.dead>0?1:0,f:c.done?1:0,dn:c.done?Math.round(c.done*10)/10:0,v:Math.round(Math.hypot(c.v,c.vl)*3.6),n:n,km:T.bitis?kalan(c):undefined,z:Math.round(c.s)});
export function pack(S){return[r2(S.t),S.cars.map(c=>[r2(c.x),r2(c.y),r2(c.z),Math.round(c.h*1000)/1000,r2(c.v),r2(c.pitch),r2(c.roll),r2(c.in.st),Math.round(c.hp),(c.nitro>0?1:0)|(c.shield>0?2:0)|(c.shock>0?4:0)|(c.dead>0?8:0)|(c.ghost>0?16:0)|(c.drift>.3?32:0)|((c.in.b||c.dur)&&!c.dd?64:0)|(c.done?128:0)|(c.bo?256:0)|(c.air?512:0)|(c.in.g?1024:0)|(c.uc?2048:0)|(c.sny||0)<<12|(c.yak>.2?16384:0)|(c.ky&&c.in.e?32768:0),c.pos,c.lap,r2(c.s),r2(c.vl),r2(c.sus),r2(c.ry),r2(c.yat)]),S.shots.map(s=>[s.id,s.k==='gudum'?0:1,r2(s.x),r2(s.y),r2(s.z)]),S.mines.map(m=>[m.id,r2(m.x),r2(m.y),r2(m.z)]),S.domes.map(m=>[m.id,r2(m.x),r2(m.y),r2(m.z),m.arm>0?1:0]),S.pads.map(p=>p.cd>0?'-':PK.indexOf(p.type)).join(''),S.solids.map(o=>o.off?1:0).join(''),S.hz.map(o=>o.on?1:0).join('')]}
// telefonda: gelen anlık durumları oynatır. Tampon, ölçülen ağ dalgalanmasına göre uzar/kısalır.
export class Remote{constructor(cars,track,gez){setTrack(track|0);this.b=[];this.pads=gez?[]:makePads();this.solids=T.solids.map(o=>{const p=at(o.s,o.d);return{...o,x:p.x,y:p.y,z:p.z,h:p.h,off:0}});this.hz=(gez?T.hazards.filter(o=>o.k!=='alev'&&o.k!=='yag'):T.hazards).map(o=>{const p=at(o.s,o.d);return{...o,x:p.x,y:p.y,z:p.z,on:true}});this.cars=cars.map(c=>({...c,in:{st:0,b:0},x:0,y:0,z:0,ry:0,h:0,v:0,vl:0,sus:0,pitch:0,roll:0,hp:100,s:0,pos:1,lap:0,lock:-1,lockT:0}));this.off=null;this.jit=.02;this.iv=.033;this.shots=[];this.mines=[];this.domes=[]}
 push(p,now){const B=this.b;if(B.length&&p[0]<=B[B.length-1][0])return;const o=now/1000-p[0];if(this.off===null||Math.abs(o-this.off)>.6){this.off=o;if(B.length){const e=B[B.length-1];B.length=0;B.push(e)}}this.off=Math.min(o,this.off+.0008);this.jit+=((o-this.off)-this.jit)*.06;if(B.length)this.iv+=(Math.min(.3,p[0]-B[B.length-1][0])-this.iv)*.1;B.push(p);if(B.length>20)B.shift()}
 sample(now){const B=this.b;if(!B.length)return null;const t=now/1000-this.off-cl(.012+this.iv+this.jit*1.6,.05,.5);let i=B.length-1;while(i>0&&B[i][0]>t)i--;const A=B[i],D=B[Math.min(i+1,B.length-1)],u=D===A?0:cl((t-A[0])/(D[0]-A[0]),0,1),ex=D===A?cl(t-A[0],0,.14):0;
  this.cars.forEach((c,n)=>{const a=A[1][n],d=D[1][n],q=Math.abs(a[0]-d[0])+Math.abs(a[2]-d[2])>25?1:u,m=k=>a[k]+(d[k]-a[k])*q;c.h=a[3]+ang(d[3]-a[3])*q;c.v=m(4);c.vl=m(13);c.x=m(0)+(Math.sin(c.h)*c.v-Math.cos(c.h)*c.vl)*ex;c.y=m(1);c.z=m(2)+(Math.cos(c.h)*c.v+Math.sin(c.h)*c.vl)*ex;c.pitch=m(5);c.roll=m(6);c.in.st=m(7);c.hp=d[8];const f=d[9];c.nitro=f&1;c.shield=f&2;c.shock=f&4;c.dead=f&8;c.uc=f&2048;c.ghost=f&16;c.drift=f&32?1:0;c.in.b=f&64?1:0;c.in.g=f&1024?1:0;c.done=f&128;c.bo=!!(f&256);c.air=!!(f&512);c.sny=f>>12&3;c.yak=f&16384?1:0;c.in.e=f&32768?1:0;c.pos=d[10];c.lap=d[11];c.s=d[12];c.sus=m(14);c.ry=m(15);c.yat=m(16)||0});
  const mv=k=>D[k].map(d=>[d,A[k].find(e=>e[0]===d[0])||d]);
  this.shots=mv(2).map(([d,a])=>({id:d[0],k:d[1]?'atis':'gudum',x:a[2]+(d[2]-a[2])*u,y:a[3]+(d[3]-a[3])*u,z:a[4]+(d[4]-a[4])*u}));
  this.mines=D[3].map(m=>({x:m[1],y:m[2],z:m[3]}));this.domes=D[4].map(m=>({x:m[1],y:m[2],z:m[3],arm:m[4]}));
  [...D[5]].forEach((h,k)=>{const p=this.pads[k];if(p){p.cd=h==='-'?1:0;if(h!=='-')p.type=PK[+h]}});[...D[6]].forEach((h,k)=>this.solids[k].off=+h);[...D[7]].forEach((h,k)=>this.hz[k].on=h==='1');this.t=t;return this}}
