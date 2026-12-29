// Direksiyonun parmak, tuş ve eğim eğrileri. h: hassasiyet, 0 düşük, 1 orta, 2 yüksek. Her seviyede direksiyon sonuna kadar döner;
// hassasiyet yalnız oraya ne kadar yolla ya da ne kadar çabuk varıldığını değiştirir. Sınırlar test/direksiyon.test.mjs'te denenir
const kis=(v,a=-1,b=1)=>Math.max(a,Math.min(b,v)),egri=(v,olu,us)=>Math.sign(v)*Math.pow(Math.max(0,Math.abs(v)-olu)/(1-olu),us);
// tam direksiyon için parmağın yolu, piksel
export const YOL=[96,74,56];
export const kaydir=(px,h)=>egri(kis(px/YOL[h]),.04,[1.45,1.3,1.2][h]);
// tam direksiyon için telefonun eğimi: yaklaşık 40, 28 ve 20 derece
const EGIM=[6.3,4.6,3.35];
export const egimden=(v,h)=>egri(kis(v/EGIM[h]),.05,1.15);
// yan: ekranın yanına düşen yerçekimi, boy: ekran düzlemindeki toplamı. Telefon arkaya yatık tutulunca da aynı çevirme aynı direksiyonu verir
export const egimOlc=(yan,boy)=>yan*9.81/Math.max(7,boy);
// sabit tuşlar: basınca hassasiyete göre dolar, bırakınca hemen ortalanır, öteki yana basınca ortadan başlar
export const tusla=(st,hedef,dt,h)=>{if(!hedef)return 0;if(st*hedef<0)st=0;return kis(st+hedef*[2.4,4.5,12][h]*dt)};
