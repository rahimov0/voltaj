// Direksiyonun parmak, tuş ve eğim eğrileri. h: hassasiyet, 0 düşük, 1 orta, 2 yüksek. Her seviyede direksiyon sonuna kadar döner;
// hassasiyet yalnız oraya ne kadar yolla ya da ne kadar çabuk varıldığını değiştirir. Sınırlar test/direksiyon.test.mjs'te denenir
const kis=(v,a=-1,b=1)=>Math.max(a,Math.min(b,v)),egri=(v,olu,us)=>Math.sign(v)*Math.pow(Math.max(0,Math.abs(v)-olu)/(1-olu),us);
// tam direksiyon için parmağın yolu, piksel
export const YOL=[100,82,62];
export const kaydir=(px,h)=>egri(kis(px/YOL[h]),.04,[1.55,1.5,1.35][h]);
// tam direksiyon için telefonun eğimi: yaklaşık 40, 28 ve 20 derece
const EGIM=[6.3,4.6,3.35];
export const egimden=(v,h)=>egri(kis(v/EGIM[h]),.05,1.3);
// yan: ekranın yanına düşen yerçekimi, boy: ekran düzlemindeki toplamı. Telefon arkaya yatık tutulunca da aynı çevirme aynı direksiyonu verir
export const egimOlc=(yan,boy)=>yan*9.81/Math.max(7,boy);
// sabit tuşlar: basınca önce çabucak hafif döner, basılı tuttukça yavaş yavaş sonuna varır; böylece dokunup düzeltmek ile virajı almak ayrılır.
// Bırakınca hemen ortalanır, öteki yana basınca ortadan başlar. fren: drift için daha çabuk dolar
const TUS=[[2.8,.85],[3.8,1.35],[6,2.8]],HAFIF=.38;
export const tusla=(st,hedef,dt,h,fren=0)=>{if(!hedef)return 0;let a=st*hedef<0?0:Math.abs(st);const[c,y]=TUS[h];a+=(a<HAFIF?c:fren?y*2.2:y)*dt;return hedef*Math.min(1,a)};
