import {CARS,COLS,RIMS,NEONS,KAPS,NITS} from './sim.js';import {Showroom} from './render.js';import {h} from './hud.js';import {loadCar} from './assets.js';
// Garaj: TV'de klavye oyuncusu, telefonda herkes için aynı bileşen
const ST=[['Hız',c=>(c.top-58)/10],['İvme',c=>(c.acc-19)/15],['Yol tutuş',c=>(c.grip-36)/23],['Zırh',c=>c.hp/330],['Fren',c=>(c.fren-.72)/.52],['Drift',c=>c.dr/1.65]];
export class Garage{constructor(root,o,xp,on){this.o=o;this.xp=xp;this.on=on;const cv=this.cv=h('canvas','gcv');cv.setAttribute('aria-label','Seçili araç');this.nm=h('b','gn');this.tg=h('span','gt');this.kl=h('p','gk');
  const btn=(t,f,l)=>{const b=h('button','',t);b.type='button';b.setAttribute('aria-label',l);b.onclick=f;return b};this.cm=h('div','gst');
  this.list=h('div','gl',...CARS.map((c,i)=>{const b=h('button','gc',h('b','',c.name),h('span','',c.tag));b.type='button';b.onclick=()=>this.pick(i);return b}));
  const sw=(k,a,l)=>h('div','gr',h('small','',l),h('div','gsw',...a.map((c,i)=>{const b=h('button');b.type='button';b._k=k;b._i=i;b.style.background=c==='oto'?'linear-gradient(135deg,#a3161c,#12427e)':c||'#3a4046';b.setAttribute('aria-label',l+' '+(i+1));b.onclick=()=>{this.o[k]=i;this.draw(1)};return b})));
  const op=(k,a,l)=>{const v=h('b');const b=h('div','gr gop',h('small','',l),h('div','',btn('‹',()=>st(-1),'Önceki '+l),v,btn('›',()=>st(1),'Sonraki '+l))),st=d=>{this.o[k]=(this.o[k]+d+a.length)%a.length;this.draw(1)};b._u=()=>{v.textContent=a[this.o[k]]};return b};
  this.ops=[op('kap',KAPS,'Kaplama'),op('rim',RIMS,'Jant')];this.sws=[sw('col',COLS.slice(0,10),'Renk'),sw('neon',NEONS.map(n=>n[1]),'Neon'),sw('nit',NITS.map(n=>n[1]),'Nitro')];
  root.replaceChildren(h('div','gv',cv,h('div','gh',this.nm,this.tg),btn('‹',()=>this.nav(-1),'Önceki araç'),btn('›',()=>this.nav(1),'Sonraki araç')),this.kl,this.cm,this.list,...this.sws,...this.ops);root.querySelectorAll('.gv>button')[0].className='gp';root.querySelectorAll('.gv>button')[1].className='gp r';this.see=o.car;this.draw()}
 open(i){return this.xp()>=CARS[i].xp}
 nav(d){this.pick((this.see+d+CARS.length)%CARS.length)}
 pick(i){this.see=i;if(this.open(i)){this.o.car=i;this.draw(1)}else this.draw()}
 draw(tell){const c=CARS[this.see],me=CARS[this.o.car],ok=this.open(this.see);this.nm.textContent=c.name;this.tg.textContent=c.tag;this.kl.textContent=ok?'':`Kilitli: ${c.xp.toLocaleString('tr')} puanda açılır. Şu an ${this.xp().toLocaleString('tr')} puanın var.`;
  this.cm.replaceChildren(...ST.map(([n,f])=>{const a=Math.max(.04,Math.min(1,f(c))),b=Math.max(.04,Math.min(1,f(me))),u=h('u'),m=h('i');u.style.width=a*100+'%';m.style.left=b*100+'%';return h('div','',h('small','',n),h('p','',u,this.see!==this.o.car?m:null))}));
  [...this.list.children].forEach((b,i)=>{b.className='gc'+(i===this.see?' on':'')+(this.open(i)?'':' kl')});for(const s of this.sws)for(const b of s.lastChild.children)b.classList.toggle('on',this.o[b._k]===b._i);for(const p of this.ops)p._u();if(tell===1)this.on(this.o)}
 async start(){if(this.raf||this.go)return;this.go=1;try{await loadCar(false);if(!this.go)return;if(!this.sr)this.sr=new Showroom(this.cv);setTimeout(()=>loadCar(true).catch(()=>{}),6000)}catch(e){this.cv.style.display='none';this.go=0;return}this.go=0;if(this.raf)return;let l=performance.now();const f=t=>{this.raf=requestAnimationFrame(f);this.sr.set({...this.o,car:this.see});this.sr.draw(Math.min(.1,(t-l)/1000));l=t};this.raf=requestAnimationFrame(f)}
 stop(){this.go=0;cancelAnimationFrame(this.raf);this.raf=0}}
export const clean=o=>({car:Math.max(0,Math.min(CARS.length-1,o.car|0)),col:Math.max(0,Math.min(9,o.col|0)),rim:Math.max(0,Math.min(3,o.rim|0)),neon:Math.max(0,Math.min(6,o.neon|0)),kap:Math.max(0,Math.min(5,o.kap|0)),nit:Math.max(0,Math.min(3,o.nit|0))});
