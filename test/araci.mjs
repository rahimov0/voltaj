// Testler için bellek içi MQTT aracısı: tarayıcının WebSocket'i yerine geçer. Trafiği görür, saklar, düşürebilir, yeniden gönderebilir.
export const araci={ag:new Set(),kayit:[],dusur:()=>false,kapali:false};
const D=new TextDecoder(),uz=(b,i)=>{let l=0,m=0,d;do{d=b[i++];l|=(d&127)<<m;m+=7}while(d&128);return[l,i]};
export const yayinla=(konu,veri)=>{const k=new TextEncoder().encode(konu),n=2+k.length+veri.length,e=[];let l=n;do{let d=l&127;l>>=7;if(l)d|=128;e.push(d)}while(l);const o=new Uint8Array(1+e.length+n);o[0]=0x30;o.set(e,1);o[1+e.length]=k.length>>8;o[2+e.length]=k.length&255;o.set(k,3+e.length);o.set(veri,3+e.length+k.length);
 for(const w of araci.ag)if(w.konular.has(konu))w.ver(o)};
class Ws{constructor(){this.readyState=0;this.konular=new Set();setTimeout(()=>{if(araci.kapali)return this.close();this.readyState=1;this.onopen&&this.onopen()},1)}
 ver(o){setTimeout(()=>{if(this.readyState===1)this.onmessage({data:o.slice().buffer})},1)}
 send(b){const T=b[0]>>4,[l,i]=uz(b,1),p=b.slice(i,i+l);if(T===1){araci.ag.add(this);this.ver(new Uint8Array([0x20,2,0,0]))}
  else if(T===8){let j=2,r=[];while(j<p.length){const n=p[j]<<8|p[j+1];this.konular.add(D.decode(p.slice(j+2,j+2+n)));j+=3+n;r.push(0)}this.ver(new Uint8Array([0x90,2+r.length,p[0],p[1],...r]))}
  else if(T===12)this.ver(new Uint8Array([0xd0,0]));
  else if(T===3){const n=p[0]<<8|p[1],konu=D.decode(p.slice(2,2+n)),veri=p.slice(2+n);araci.kayit.push({konu,veri});if(!araci.dusur(konu,veri))yayinla(konu,veri)}}
 close(){if(this.readyState===3)return;this.readyState=3;araci.ag.delete(this);setTimeout(()=>this.onclose&&this.onclose(),1)}}
export const kur=()=>{globalThis.window=globalThis.self=globalThis;globalThis.location={search:'?mq=ws://bellek&nortc',hash:'',href:'https://x/'};globalThis.WebSocket=Ws};
export const bekle=async(f,ms=4000)=>{const t=Date.now();for(;;){const v=await f();if(v)return v;if(Date.now()-t>ms)throw Error('beklenen olmadı: '+f);await new Promise(r=>setTimeout(r,10))}};
export const ms=n=>new Promise(r=>setTimeout(r,n));
