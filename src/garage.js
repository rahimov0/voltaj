import {MOTOR} from './motor.js';import {CARS,SINIF,COLS,RIMS,NEONS,KAPS,NITS,filo} from './sim.js';import {Showroom} from './render.js';import {jant} from './cars.js';import {h,set} from './hud.js';import {TRACKS} from './track.js';import {loadTek,adres} from './assets.js';
// Garaj: TV'de klavye oyuncusu, telefonda herkes için aynı bileşen
const ST=[['Hız',c=>(c.top-58)/10],['İvme',c=>(c.acc-19)/15],['Yol tutuş',c=>(c.grip-36)/23],['Zırh',c=>c.hp/330],['Fren',c=>(c.fren-.72)/.52],['Drift',c=>c.dr/1.65]];
export const kucuk=i=>adres('o/a/'+CARS[i].id+'.webp');// aracın küçük resmi (uretim/kucuk.mjs)
export class Garage{
 // yaris: seçili yarış {pist,sinif,serbest}. Verilmişse ve serbest değilse yalnız o haritanın araçları gösterilir
 constructor(root,o,xp,on,yaris){this.o=o;this.xp=xp;this.on=on;this.yaris=yaris||(()=>null);const cv=this.cv=h('canvas','gcv');cv.setAttribute('aria-label','Seçili araç');this.nm=h('b','gn');this.sn=h('i','snf');this.tg=h('span','gt');this.kl=h('p','gk');this.bas=h('p','gb');this.v=h('div','gv',cv);
  const btn=(t,f,l,c)=>{const b=h('button',c||'',t);b.type='button';b.setAttribute('aria-label',l);b.onclick=f;return b};this.cm=h('div','gst');this.list=h('div','gl');
  const sw=(k,a,l)=>h('div','gr',h('small','',l),h('div','gsw',...a.map((c,i)=>{const b=h('button');b.type='button';b._k=k;b._i=i;b.style.background=c==='oto'?'linear-gradient(135deg,#a3161c,#12427e)':c||'#3a4046';b.setAttribute('aria-label',l+' '+(i+1));b.onclick=()=>{this.o[k]=i;this.draw(1)};return b})));
  const op=(k,a,l)=>{const v=h('b');const b=h('div','gr gop',h('small','',l),h('div','',btn('‹',()=>st(-1),'Önceki '+l),v,btn('›',()=>st(1),'Sonraki '+l))),st=d=>{this.o[k]=(this.o[k]+d+a.length)%a.length;this.draw(1)};b._u=()=>{v.textContent=a[this.o[k]]};return b};
  this.ops=[op('kap',KAPS,'Kaplama'),op('rim',RIMS,'Jant')];this.sws=[sw('col',COLS.slice(0,11),'Renk'),sw('neon',NEONS.map(n=>n[1]),'Neon'),sw('nit',NITS.map(n=>n[1]),'Nitro')];
  this.v.append(h('div','gh',h('div','ga',this.sn,this.nm),this.tg,this.kl),btn('‹',()=>this.nav(-1),'Önceki araç','gp'),btn('›',()=>this.nav(1),'Sonraki araç','gp r'));
  // telefonda iki sayfa: araç seçimi ve görünüm. TV'de ikisi birden görünür
  const sy=(k,t)=>{const b=btn(t,()=>say(k),t);b._k=k;return b},gsg=h('div','gsg',sy('arac','Araçlar'),sy('boya','Boya ve jant')),say=k=>{root.dataset.g=k;for(const b of gsg.children){b.classList.toggle('on',b._k===k);b.setAttribute('aria-pressed',b._k===k)}};say('arac');
  root.replaceChildren(this.v,gsg,this.bas,this.list,this.cm,h('div','gs',...this.sws,...this.ops));this.see=o.car;this.tut();this.draw()}
 // araç elle çevrilir: sürükle döner, bırak durur, iki parmak ya da tekerlek yakınlaştırır. İlk dokunuştan sonra kendi kendine dönmez
 tut(){const cv=this.cv,P=new Map();let ara=0,son=0;const sr=()=>this.sr,ip=h('span','gip','Çevirmek için sürükle');this.v.append(ip);cv.style.touchAction='none';cv.style.cursor='grab';this.v.style.webkitUserSelect=this.v.style.userSelect='none';
  const ac=()=>{const[a,b]=[...P.values()];return Math.hypot(a.x-b.x,a.y-b.y)||1},dur=()=>{const s=sr();s.don=0;s.va=0;ip.remove()},yak=k=>{const s=sr();s.z=Math.max(.55,Math.min(1.25,s.z*k))};
  cv.addEventListener('pointerdown',e=>{if(!sr()||e.button>0||P.size>1)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});dur();sr().el=1;if(P.size>1)ara=ac();son=e.timeStamp;cv.style.cursor='grabbing';try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId),s=sr();if(!p||!s)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;if(P.size>1){const y=ac();yak(ara/y);ara=y;return}
   const k=3.6/Math.max(260,Math.min(720,cv.clientWidth)),dt=Math.max(.004,(e.timeStamp-son)/1000);son=e.timeStamp;s.a-=dx*k;s.e+=dy*k*.6;s.va=Math.max(-7,Math.min(7,s.va*.5-dx*k/dt*.5))});
  const bit=e=>{if(!P.delete(e.pointerId))return;cv.style.cursor='grab';if(sr()&&(P.size||e.type!=='pointerup'||e.timeStamp-son>70))sr().va=0;if(sr())sr().el=P.size;son=e.timeStamp};for(const n of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,bit);
  cv.addEventListener('wheel',e=>{if(!sr())return;e.preventDefault();dur();yak(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.0022))},{passive:false})}
 open(i){return this.xp()>=CARS[i].xp}
 // gösterilen araçlar: haritanınkiler ya da sınıf sınıf hepsi
 hangi(){const y=this.yaris();return y&&!y.serbest?filo(y.pist,y.sinif):SINIF.flatMap(s=>CARS.map((c,i)=>i).filter(i=>CARS[i].sn===s.k))}
 nav(d){const a=this.hangi(),i=a.indexOf(this.see);this.pick(a[((i<0?0:i+d)+a.length)%a.length])}
 pick(i){this.see=i;this.dinlet&&this.dinlet(i);if(this.open(i)){this.o.car=i;this.draw(1)}else this.draw()}
 liste(){const y=this.yaris(),a=this.hangi(),k=a.join();if(k===this.lk)return;this.lk=k;set(this.bas,y&&!y.serbest?TRACKS[y.pist].name+', '+SINIF[y.sinif].k+' sınıfı araçları':'Bütün araçlar');
  this.list.replaceChildren(...a.map(i=>{const c=CARS[i],m=h('img');m.src=kucuk(i);m.alt='';m.decoding='async';const b=h('button','gc',m,h('i','snf '+c.sn,c.sn),h('b','',c.name),h('span','',c.tag));b.type='button';b._i=i;b.onclick=()=>this.pick(i);return b}))}
 draw(tell){this.liste();const c=CARS[this.see],me=CARS[this.o.car],ok=this.open(this.see);this.nm.textContent=c.name;this.sn.textContent=c.sn;this.sn.className='snf '+c.sn;this.tg.replaceChildren(c.tag,h('span','mot',MOTOR[c.id].n));this.v.style.backgroundImage=this.cizdi?'none':'url("'+kucuk(this.see)+'")';this.kl.textContent=ok?'':`Kilitli: ${c.xp.toLocaleString('tr')} puanda açılır. Şu an ${this.xp().toLocaleString('tr')} puanın var.`;
  this.cm.replaceChildren(...ST.map(([n,f])=>{const a=Math.max(.04,Math.min(1,f(c))),b=Math.max(.04,Math.min(1,f(me))),u=h('u'),m=h('i');u.style.width=a*100+'%';m.style.left=b*100+'%';return h('div','',h('small','',n),h('p','',u,this.see!==this.o.car?m:null))}));
  for(const b of this.list.children){b.className='gc'+(b._i===this.see?' on':'')+(this.open(b._i)?'':' kl');b.setAttribute('aria-pressed',b._i===this.see)}
  for(const s of this.sws)for(const b of s.lastChild.children)b.classList.toggle('on',this.o[b._k]===b._i);for(const p of this.ops)p._u();this.ops[1].style.display=c.arazi?'none':'';if(tell===1)this.on(this.o)}
 // bakılan araç inene kadar resmi görünür; önce orta, sonra en ayrıntılı hâli iner. İnmezse birkaç saniye sonra yeniden denenir
 iste(){const i=this.see,r=jant(i,this.o.rim),k=i+'.'+r;if(k===this.is)return;this.is=k;this.hz=0;const al=hi=>Promise.all([i,r].filter(x=>x>=0).map(x=>loadTek(x,hi))),tamam=()=>this.is===k;
  al(false).then(()=>{if(!tamam())return;this.hz=1;setTimeout(()=>{if(tamam()&&this.raf)al(true).catch(()=>{if(tamam())this.is=''})},350)}).catch(()=>{if(tamam())setTimeout(()=>{if(tamam())this.is=''},3000)})}
 start(){if(this.raf)return;if(!this.sr)try{this.sr=new Showroom(this.cv)}catch(e){this.cv.style.display='none';return}let l=performance.now();const f=t=>{this.raf=requestAnimationFrame(f);this.iste();if(this.hz){this.sr.set({...this.o,car:this.see});this.sr.draw(Math.min(.1,(t-l)/1000))}l=t;const g=!!this.hz&&this.cv.clientWidth>0;if(g!==this.cizdi){this.cizdi=g;this.cv.style.visibility=g?'':'hidden';this.v.style.backgroundImage=g?'none':'url("'+kucuk(this.see)+'")'}};this.raf=requestAnimationFrame(f)}
 stop(){cancelAnimationFrame(this.raf);this.raf=0}}
export const clean=o=>({car:Math.max(0,Math.min(CARS.length-1,o.car|0)),col:Math.max(0,Math.min(10,o.col|0)),rim:Math.max(0,Math.min(3,o.rim|0)),neon:Math.max(0,Math.min(6,o.neon|0)),kap:Math.max(0,Math.min(5,o.kap|0)),nit:Math.max(0,Math.min(3,o.nit|0))});
