// TV'siz oyun: odayı kuran telefon yarışı hesaplar, arkadaşlar kendi telefonundan bağlanır.
// Kuran oyuncu da diğerleri gibi mesajla konuşur; yalnız araya ağ girmez (this.tel), sahneyi doğrudan sim'den çizer.
import {Sim,CARS,SINIF,ZORLUK,aracSec,pack,hudOf,SON} from './sim.js';import {tm} from './hud.js';import {TRACKS} from './track.js';import {Host} from './net.js';import {clean as look} from './garage.js';
export const EN_COK=6;
const ad=s=>String(s||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,12)||'Oyuncu',sinir=(v,a,b)=>Math.max(a,Math.min(b,v));
const ZOR=ZORLUK.map(z=>z[0]),YAKIN=/^(hit|boom|near|jumpok|dtier|block|fall|land)$/;
export class Oda{
 // h.msg: kuran telefona giden mesajlar · h.durum: aracıya bağlantı sayısı (arkadaş çağrılabilir mi)
 constructor(room,h,cfg,ag=true,kim){this.room=room;this.h=h;this.cfg={pist:0,bots:7,diff:'orta',laps:3,sinif:3,serbest:0,gez:0,trf:0,...cfg};if(!SINIF[this.cfg.sinif])this.cfg.sinif=3;if(!TRACKS[this.cfg.pist])this.cfg.pist=0;this.pl=[];this.sim=null;this.mode='lobi';this.no=0;this.dur=false;this.durAd='';this.q=[];this.sT=this.hT=this.hN=this.son=0;
  const ben=this.ben={id:'ben',on:true,yerel:true,car:0,col:1,in:{st:0,g:0,b:0,n:0}};this.tel={joined:false,direct:true,ping:0,rtc(){},stop(){},send:o=>this.al(ben,o)};
  this.net=ag?new Host(room,{status:n=>h.durum&&h.durum(n),leave:c=>{const p=this.bul(c);if(p){p.on=false;if(p.sc)p.sc.away=true;this.it()}},back:c=>{const p=this.bul(c);if(p){p.on=true;if(p.sc)p.sc.away=false;this.surdur(p);this.it()}},
   msg:(c,o)=>{let p=this.bul(c);if(o.t==='hi'){if(o.ekran||o.cagir)return;// TV'ler bu odaya bağlanmaz
     if(!p){if(this.pl.length>=EN_COK){const i=this.mode==='lobi'?this.pl.findIndex(x=>!x.on):-1;if(i<0)return this.net.send(c,{t:'dolu',n:EN_COK});this.pl.splice(i,1)}p={id:c.id,in:{st:0,g:0,b:0,n:0}}}p.c=c}if(p)this.al(p,o)}},kim):null}
 bul(c){return this.pl.find(p=>p.id===c.id)}
 canli(){return this.pl.filter(p=>p.on)}
 ver(p,o,hizli){if(p.yerel)this.h.msg(o);else if(this.net&&p.c)this.net.send(p.c,o,hizli)}
 yarista(p){return p.sc&&p.rc===this.no}
 botSinir(){return 12-Math.max(1,this.canli().length)}
 al(p,o){const t=o.t,kur=p===this.ben;
  if(t==='hi'){const yeni=!this.pl.includes(p);if(yeni)this.pl.push(p);p.on=true;p.sq=0;if(p.sc)p.sc.away=false;p.name=ad(o.name);
   if(this.mode!=='yaris'||yeni){const l=look(o),bos=c=>!this.pl.some(q=>q!==p&&q.col===c),eski=p.col;p.xp=+o.xp||0;if(CARS[l.car].xp>p.xp)l.car=0;Object.assign(p,l);p.sec=l.car;aracSec(p,this.cfg,p.xp);if(!bos(p.col)){p.col=!yeni&&bos(eski)?eski:0;while(!bos(p.col))p.col++}}
   this.surdur(p);return this.it()}
  if(!this.pl.includes(p))return;
  if(t==='in'){const v=o.v;if(!Array.isArray(v)||v[4]<=p.sq)return;p.sq=+v[4]||0;p.inT=Date.now();const s=+v[0];p.in.st=isFinite(s)?sinir(s,-1,1):0;p.in.g=v[1]?1:0;p.in.b=v[2]?1:0;p.in.n=v[3]?1:0;p.in.e=v[5]&1;p.in.m=v[5]&2;return}
  if(t==='a'){if(this.mode!=='yaris'||!this.yarista(p)||this.dur)return;if(o.k==='f')this.sim.use(p.sc);else if(o.k==='b')this.sim.use(p.sc,true);else if(o.k==='c')this.sim.cycle(p.sc);return}
  // gezinti: haritada dokunulan yere gidilir
  if(t==='git'){if(this.mode==='yaris'&&this.sim.gez&&this.yarista(p)&&isFinite(o.s)){this.sim.koy(p.sc,+o.s);this.durdur(false)}return}
  if(t==='durdur')return this.durdur(!!o.on,p.name);
  if(t==='hz'){p.hz=o.p;return}
  if(t==='ayril'){if(kur)return this.kapat();p.c.on=p.c.known=false;p.on=false;if(p.sc)p.sc.away=true;if(this.mode==='lobi')this.pl.splice(this.pl.indexOf(p),1);return this.it()}
  if(!kur)return;
  if(t==='set'&&this.mode!=='yaris')this.ayar(o.k,o.d>0?1:-1,o.v);else if(t==='go'&&this.mode!=='yaris')this.hazirla();else if(t==='yeni'&&this.mode==='yaris'&&!this.sim.gez){this.durdur(false,'',1);this.basla()}else if(t==='lob'&&this.mode!=='lobi')this.lobi()}
 // v: doğrudan seçilen değer (pist ve sınıf kartları), yoksa d kadar ilerler
 ayar(k,d,v){const c=this.cfg;if(Number.isInteger(v)&&(k==='pist'&&TRACKS[v]||k==='sinif'&&SINIF[v])){c[k]=v;d=0}if(k==='gez'){c.gez=v===1?1:0;c.trf=v===2?1:0}if(k==='arac')c.serbest=c.serbest?0:1;if(k==='bot')c.bots=sinir(Math.min(c.bots,this.botSinir())+d,0,this.botSinir());if(k==='zor')c.diff=ZOR[(ZOR.indexOf(c.diff)+d+ZOR.length)%ZOR.length];if(k==='sinif')c.sinif=(c.sinif+d+SINIF.length)%SINIF.length;if(k==='tur')c.laps=sinir(c.laps+d,1,9);if(k==='pist')c.pist=(c.pist+d+TRACKS.length)%TRACKS.length;for(const p of this.pl)aracSec(p,c,p.xp||0);this.it()}
 it(){const cfg={...this.cfg,bots:Math.min(this.cfg.bots,this.botSinir())},pl=this.pl.map(q=>[q.name,q.car,q.col,q.on?1:0]);for(const p of this.canli())this.ver(p,{t:'lob',tel:1,me:{n:this.pl.indexOf(p)+1,name:p.name,tv:-1,ph:1,hz:p.hz,...look(p)},cap:p===this.ben,mode:this.mode,cfg,tvs:[],pl})}
 // herkes pisti indirmeden yarış başlamaz; en çok 20 saniye beklenir. Kuran telefon hazır olmadan hiç başlamaz
 hazirla(){if(this.bT)return;const t0=Date.now(),bak=()=>{const e=this.canli().filter(p=>p.hz!==this.cfg.pist);if(!e.length||!e.includes(this.ben)&&Date.now()-t0>2e4){clearInterval(this.bT);this.bT=0;this.bilgi('');this.basla();return true}this.bilgi(e.includes(this.ben)?'Pist yükleniyor…':e.map(p=>p.name).join(', ')+' pisti yüklüyor…')};if(!bak())this.bT=setInterval(bak,250)}
 // kuran telefon yükleme ekranından vazgeçti
 vazgec(){if(!this.bT)return;clearInterval(this.bT);this.bT=0;this.bilgi('')}
 bilgi(m){if(m!==this.bM){this.bM=m;for(const p of this.canli())this.ver(p,{t:'bilgi',m})}}
 basla(){const a=this.canli();this.mode='yaris';this.dur=false;this.bek=0;this.no++;this.son=0;this.q=[];
  this.sim=new Sim(a.map(p=>({id:p.id,name:p.name,...look(p)})),{track:this.cfg.pist,gez:!!this.cfg.gez,trafik:this.cfg.gez?Math.min(8,this.botSinir()):this.cfg.trf?Math.min(a.length>2?8:10,this.botSinir()+2):0,agir:true,bots:this.cfg.gez?0:Math.min(this.cfg.bots,this.botSinir()),diff:this.cfg.diff,laps:this.cfg.laps,sinif:this.cfg.sinif,serbest:!!this.cfg.serbest});
  a.forEach((p,i)=>{p.sc=this.sim.car(p.id);p.sc.in=p.in={st:0,g:0,b:0,n:0};p.sc.num=a.length>1?i+1:0;p.rc=this.no});for(const p of a)this.ver(p,this.basMsg(p));this.it()}
 basMsg(p){return{t:'start',view:true,cars:this.sim.cars.map(c=>({n:c.n,...look(c),col:c.col,name:c.name,human:c.human,num:c.num||0,npc:c.npc,ag:c.ag})),me:p.sc.n,laps:this.cfg.laps,track:this.cfg.pist,sinif:this.cfg.sinif,gez:this.sim.gez?1:0,trf:this.sim.trf?1:0,no:this.no}}
 surdur(p){if(this.mode==='yaris'&&this.yarista(p)){this.ver(p,this.basMsg(p));if(this.dur)this.ver(p,{t:'dur',on:1,ad:this.durAd})}}
 // devam edince yarış hemen akmaz: üçten geri sayılır (gezintide sayım yok)
 durdur(v,ad,hemen){v=v&&this.mode==='yaris';if(v===this.dur)return;this.dur=v;this.durAd=v&&!this.yalniz()?ad:'';this.bek=v||hemen||this.sim&&(this.sim.gez||this.sim.t<0||this.sim.over)?0:1.35;this.bekN=0;for(const p of this.canli())this.ver(p,{t:'dur',on:v?1:0,ad:this.durAd})}
 lobi(){this.durdur(false);this.mode='lobi';this.sim=null;this.pl=this.pl.filter(p=>p.on);this.it()}
 // nereye {room,ev}: kuran telefon başka bir oyuna geçti, arkadaşları da oraya çağrılır
 kapat(nereye){clearInterval(this.bT);this.bT=0;for(const p of this.canli())if(!p.yerel)this.ver(p,nereye?{t:'tasi',room:nereye.room,tv:0,ev:nereye.ev}:{t:'kapandi',ad:this.ben.name});this.mode='lobi';this.sim=null;this.pl=[];const n=this.net;this.net=null;if(n)setTimeout(()=>n.stop(),500)}
 yalniz(){return this.canli().length<2}
 // kuran telefon her karede çağırır; çizilecek sahneyi döndürür
 adim(dt){const S=this.sim;if(!S||this.mode!=='yaris'||this.dur)return S;if(this.bek>0){const k=Math.ceil(this.bek/.45);if(k!==this.bekN){this.bekN=k;for(const p of this.canli())if(this.yarista(p))this.ver(p,{t:'e',e:[{t:'beep',n:k}]})}this.bek-=dt;return S}const n=Math.max(1,Math.ceil(dt/.0168));this.suskun();for(let i=0;i<n;i++)S.step(dt/n);const ev=S.ev;S.ev=[];if(ev.length)this.h.msg({t:'e',e:ev});this.yay(dt,ev);if(S.over&&(this.son+=dt)>2.6)this.bitir();return S}
 // arkadaşın bağlantısı takılırsa son direksiyonu basılı kalıp duvara sürtmesin: direksiyon ortalanır, gaz sürer
 suskun(){const t=Date.now();for(const p of this.pl)if(!p.yerel&&p.on&&p.inT&&this.net&&t-p.inT>(this.net.direct(p.c)?400:1100)){p.in.st=0;p.in.b=0;p.in.n=0;p.in.e=0}}
 yay(dt,ev){const U=this.canli().filter(p=>!p.yerel&&this.yarista(p));this.hT+=dt;this.sT+=dt;
  if(this.hT>.066){this.hT=0;this.hN++;if(this.yarista(this.ben))this.ver(this.ben,{t:'h',...this.gosterge(this.ben.sc)});for(const p of U)if(this.hN%(this.net.direct(p.c)?2:5)===0)this.ver(p,{t:'h',...this.gosterge(p.sc)})}
  if(!U.length)return;for(const e of ev){const o={};for(const k in e)o[k]=typeof e[k]==='number'?Math.round(e[k]*10)/10:e[k];this.q.push(o)}
  if(this.sT<=(U.length>3?.049:.033))return;this.sT=0;const Q=this.q,s=pack(this.sim);this.q=[];
  for(const p of U){const c=p.c;if(this.net.direct(c)){this.ver(p,{t:'s',s},true);if(Q.length)this.ver(p,{t:'e',e:Q})}else{c.eq=(c.eq||[]).concat(Q).slice(-60);if((c.sk=(c.sk||0)+1)%4===0){this.ver(p,{t:'s',s});if(c.eq.length){this.ver(p,{t:'e',e:c.eq});c.eq=[]}}}}}
 gosterge(c){const S=this.sim,o=hudOf(c,this.cfg.laps,S.ny),k=S.firstDone&&!c.done?Math.ceil(SON-S.t+S.firstDone):99;if(k<=45)o.kal=Math.max(0,k);if(!S.gez&&!c.done&&S.t>0){o.sn=Math.floor(S.t);const f=(a,b)=>{const m=S.prog(a)-S.prog(b);return m>999?0:Math.max(.1,Math.round(m/Math.max(12,b.v)*10)/10)},i=c.pos-1,a=S.order[i-1],b=S.order[i+1];if(a&&!a.done){const q=f(a,c);if(q)o.on=[a.name,q]}if(b){const q=f(c,b);if(q)o.ar=[b.name,q]}}return o}
 bitir(){const S=this.sim;S.cars.length=S.ny;if(S.cars.every(c=>!c.human||c.done))for(let i=0;i<1500&&!S.cars.every(c=>c.done);i++){S.step(1/30);S.ev=[]}
  const res=[...S.cars].sort((a,b)=>a.pos-b.pos).map(c=>[c.name,c.col,c.done?tm(c.done):'—',c.human?1:0,c.n]);this.mode='sonuc';
  for(const p of this.canli())this.ver(p,{t:'res',res,pos:this.yarista(p)?p.sc.pos:0,pts:0,...(this.yarista(p)?{...S.puan(p.sc),zor:this.cfg.diff,rkp:S.ny-1,sure:p.sc.done||0,tur:p.sc.best||0,kir:p.sc.kills,rk:this.cfg.pist+'.'+this.cfg.sinif+'.'+(TRACKS[this.cfg.pist].bitis?1:this.cfg.laps)}:{}),id:this.room+this.no+Math.round(S.t*100)});this.it()}
}
