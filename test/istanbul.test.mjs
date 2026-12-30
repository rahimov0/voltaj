// Gerçek şehir yollarının (İstanbul, Bakü, Erzurum, Şuşa) içi boş mu: haritadaki her üçgen yola izdüşürülür. Köprü ayağı, bina ya da duvar yola girerse test düşer.
import fs from 'node:fs';
import test from 'node:test';import assert from 'node:assert/strict';
import * as X from '../src/track.js';
const dosya=no=>new URL('../public/v/h/'+X.TRACKS[no].dosya+'.bin',import.meta.url);
const HUCRE=64;

// Yolun orta çizgisini hücrelere dağıtır; en yakın noktayı aramak için bütün yolu gezmek gerekmez.
function izgara(){
  const g=new Map(),son=X.T.bitis?X.T.bitis/X.DS:X.N;
  for(let i=0;i<son;i++){const k=Math.floor(X.px[i]/HUCRE)+','+Math.floor(X.pz[i]/HUCRE);(g.get(k)||g.set(k,[]).get(k)).push(i)}
  return (x,z)=>{const a=Math.floor(x/HUCRE),b=Math.floor(z/HUCRE);let e=1e18,n=-1;
    for(let p=-1;p<2;p++)for(let q=-1;q<2;q++)for(const i of g.get((a+p)+','+(b+q))||[]){const u=(X.px[i]-x)**2+(X.pz[i]-z)**2;if(u<e){e=u;n=i}}
    return n};
}

function iceriGirenler(b){
  const n=b.readUInt32LE(0),H=JSON.parse(b.toString('utf8',4,4+n)),bas=4+n+(4-(4+n)%4)%4,yakin=izgara(),R=new Map();let bakilan=0;
  for(const p of H.parc){
    const ad=H.tex[p.t].ad;
    // rampa ve blok oyunun kendi engelidir; ağaç yaprağı saydam karttır, yola sarkabilir
    // yola taşan gevşek kar yığını da oyunun kendi engelidir: içinden geçilir, yavaşlatır
    if(/^(rampa|blok|agac|palm|yigin)/.test(ad))continue;
    const sinir=ad==='yol'&&X.T.kar?.65:.3;// karlı yolun kendi yüzeyi: kenardaki derin kar 30 cm kabarır, içinden geçilir
    const {v:[vo],i:[io]}=H.bl[p.b],[o,s]=H.bolge[p.z],nokta=k=>[0,1,2].map(e=>b.readInt16LE(bas+vo+k*16+e*2)/32768*s[e]+o[e]);
    for(let t=p.o;t<p.o+p.n;t+=3){
      const [A,B,C]=[0,1,2].map(e=>nokta(b.readUInt16LE(bas+io+(t+e)*2)));bakilan++;
      const boy=Math.max(Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]),Math.hypot(C[0]-B[0],C[1]-B[1],C[2]-B[2]),Math.hypot(A[0]-C[0],A[1]-C[1],A[2]-C[2]));
      // yola yetişemeyecek kadar uzak ve küçük üçgeni ele
      if(boy<HUCRE-16){const i=yakin(A[0],A[2]);if(i<0||Math.hypot(X.px[i]-A[0],X.pz[i]-A[2])>boy+16)continue}
      const m=Math.min(60,Math.max(2,Math.ceil(boy/1.2)));
      ara:for(let u=0;u<=m;u++)for(let w=0;w<=m-u;w++){
        const [x,y,z]=[0,1,2].map(e=>A[e]+(B[e]-A[e])*u/m+(C[e]-A[e])*w/m),i=yakin(x,z);if(i<0)continue;
        const d=(x-X.px[i])*-X.tz[i]+(z-X.pz[i])*X.tx[i],al=(x-X.px[i])*X.tx[i]+(z-X.pz[i])*X.tz[i],h=y-X.py[i]-al*(X.py[(i+1)%X.N]-X.py[(i-1+X.N)%X.N])/(2*X.DS);// dik yolda eğim düşülür
       
        if(Math.abs(al)<X.DS*1.5&&Math.abs(d)<X.W[i]-.15&&h>sinir&&h<5&&!X.T.ramps.some(r=>i*X.DS>r.s-3&&i*X.DS<r.s+r.l+3&&Math.abs(d-r.d)<r.w+.6)){const k=ad+' '+Math.round(i*X.DS/10)*10+'. metre';R.set(k,(R.get(k)||0)+1);break ara}
      }
    }
  }
  return {R:[...R.keys()],bakilan};
}

for(const no of [3,5,6,7,8,9,10])test('yolun içinde bina, köprü ayağı ya da duvar yok: '+X.TRACKS[no].name,()=>{
  X.setTrack(no);
  const {R,bakilan}=iceriGirenler(fs.readFileSync(dosya(no)));
  assert.ok(bakilan>1e5,'taranan üçgen az: '+bakilan);
  assert.deepEqual(R,[]);
});
