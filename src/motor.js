// Her aracın motoru. Sesler public/v/m/<takım>.bin içindeki döngülerden çalınır: gaza basılı çekiş kayıtlarından kesildi (uretim/motor/cekis.py). g ile başlayan takımlar gerçek araç kaydıdır
// n: garajda görünen ad, bos: rölanti, red: devir kesici, dg: vites değişme süresi (sn), s: kayıt takımı, f: perde çarpanı (devir kesicide kaydın en üst perdesi x f),
// ton: [Hz, dB] gövde rengi, tur: turbo soluğu 0..1, pat: gaz kesilince egzozdan patırtı 0..1, ev: elektrikli
const M=(n,bos,red,dg,o)=>({n,bos,red,dg,f:1,ton:0,tur:0,pat:0,...o});
export const MOTOR={
 kor:M('4,0 litre V8, çift turbo',750,6900,.07,{s:'gv8',f:1.03,tur:.35,pat:.8}),
 boz:M('6,4 litre V8',700,6100,.16,{s:'gv8',f:.86,ton:[160,3],pat:.55}),
 kale:M('4,0 litre V8, çift turbo',700,6300,.09,{s:'gv8',f:.92,ton:[180,3],tur:.3,pat:.25}),
 sim:M('4,0 litre düz 6',850,8000,.07,{s:'gs6',f:1.03,pat:.6}),
 cita:M('2,5 litre sıra 5, turbo',800,7000,.07,{s:'gt4',f:1.08,ton:[300,3],tur:.6,pat:.9}),
 tul:M('3,0 litre sıra 6, çift turbo',780,7100,.07,{s:'gs6',f:.92,tur:.45,pat:.75}),
 bal:M('4,0 litre V8, çift turbo',650,6500,.1,{s:'gv8',f:.98,tur:.3,pat:.6}),
 met:M('3,8 litre V8, düz krank, çift turbo',950,8300,.05,{s:'gv8',f:1.12,ton:[700,3],tur:.6,pat:.7}),
 vol:M('Elektrik motoru',0,16000,.0,{s:'vol',f:1.15,ton:[450,4],ev:1}),
 vez:M('4,0 litre V8, çift turbo',650,6500,.1,{s:'gv8',f:.84,ton:[1300,-4],tur:.2}),
 fin:M('1,4 litre sıra 4, turbo',900,6500,.17,{s:'gt4',tur:.55,pat:.6}),
 sal:M('6,0 litre W12, çift turbo',600,6200,.11,{s:'g12',f:.77,ton:[250,3],tur:.15}),
 dag:M('2,4 litre dizel sıra 4, turbo',780,4400,.24,{s:'gdz',f:1,tur:.5}),
 har:M('4,5 litre dizel, traktör',800,2500,.22,{s:'gdz',f:.62,ton:[200,3],tur:.2}),
 cek:M('1,3 litre düz 4, hava soğutmalı',850,5200,.22,{s:'gyr',f:1.02,ton:[900,3],pat:.5}),
 yay:M('1,9 litre dizel sıra 4, turbo',820,4800,.22,{s:'gdz',f:1.12,ton:[500,3],tur:.65}),
 dev:M('5,8 litre V8, kompresörlü',750,6500,.14,{s:'gv8',f:.8,ton:[250,3],pat:1}),
 alt:M('1,6 litre sıra 4, karbüratörlü',850,6000,.24,{s:'gyr',f:.95,pat:.2}),
 yed:M('1,5 litre sıra 4, karbüratörlü',850,6000,.24,{s:'gyr',f:1,ton:[600,3],pat:.25}),
 bar:M('2,4 litre sıra 4, karbüratörlü',650,4900,.28,{s:'gyr',f:.86,ton:[220,3]}),
 koz:M('2,4 litre sıra 4, arazi vitesli',650,4500,.28,{s:'gyr',f:.8,ton:[400,3]}),
 mar:M('2,3 litre sıra 4, 16 supap',800,5500,.26,{s:'gt4',f:.92,ton:[600,3]}),
 knt:M('1,6 litre sıra 4, açık egzoz',900,6300,.2,{s:'gyr',f:1.12,ton:[450,4],pat:.9}),
 xez:M('6,5 litre V12',950,8700,.05,{s:'g12',f:.97,pat:.9}),
 alv:M('4,0 litre düz 6, yarış egzozu',950,9000,.05,{s:'gs6',f:1.12,ton:[600,3],pat:.6}),
 qar:M('6,5 litre V12, önden motorlu',900,8900,.06,{s:'g12',f:.89,ton:[400,3],pat:.7})};
// araçların gürlüğü eşittir (dB): aynı gaz ve hızda ölçülen fark buradan kapatılır, yoksa araç değişince ses kısılıyor ya da açılıyordu
const KZ={kor:2.5,boz:1.3,kale:1,sim:1.7,cita:0.5,tul:1.3,bal:2.7,met:0.9,vol:3.4,vez:2.8,fin:1.9,sal:-1.2,dag:1.5,har:-1.8,cek:-0.1,yay:-0.1,dev:0,alt:-0.2,yed:-0,bar:-1.9,koz:-1.9,mar:0.6,knt:-1,xez:0,alv:0.6,qar:-1};for(const k in MOTOR)MOTOR[k].kz=Math.pow(10,(KZ[k]||0)/20);
// Seste her benzinli ve dizel araç 5 viteslidir: gerçek 7-8 vitesli kutularda devir hep tepede kalıyor, motor tek düze uğulduyordu.
// Viteslerin en yüksek hızları (m/s); büyütünce devir sınırın %60-70'ine iner
export const VITES=[0,15.5,25,37,52,74];
// devir oranı (dev = devir / kesici) hangi perdede çalınır: kesicide en üst kayıt x f, aşağıda dev^0,8.
// Rölanti en alt kaydın %55'inin altına inmez: daha aşağısı hem yamuluyor hem telefondan duyulmuyordu
export const perde=(m,alt,ust,dev)=>{const T=ust*m.f,b=m.ev?0:m.bos/m.red,us=m.ev?.8:Math.max(.4,Math.min(.8,Math.log(T/(alt*.55))/-Math.log(b)));return T*Math.pow(dev,us)};
// Egzoz patlaması: gaz kesilince yanmamış yakıt egzozda tutuşur, ses ile ateş aynı olaydır. Kararı burası verir; ses (audio.js) ve ateş (render.js) aynı listeyi kullanır, böylece hep birlikte olur.
// s: aracın durumu (kalıcı nesne), c: araç, m: motoru, h: hız sınıfının oranı. Dönen liste [{t: kaç saniye sonra, k: güç 0..1}] ya da null
export function patla(s,c,m,dt,h=1,rs=Math.random){
 if(!m||!m.pat||!(dt>0))return null;const i=c.in||{},v=Math.max(0,Math.abs(c.v)||0)/Math.pow(h,.8),olu=c.dead>0||c.uc;
 s.bs=i.b&&!(c.drift>.3)?(s.bs||0)+dt:0;const on=(i.g||c.bo||c.nitro>0)&&!(s.bs>.16)?1:0;s.g=s.g||1;s.vt=(s.vt||0)+dt;s.ara=(s.ara||0)-dt;let L=null;
 if(!olu&&!c.air){if(v>VITES[s.g]&&s.g<5&&s.vt>.7){s.g++;s.vt=0;if(m.pat>.6&&on&&s.gs>.5)L=[{t:.02,k:.55}]}else if(s.g>1&&v<VITES[s.g]*.62&&v<VITES[s.g-1]*.9&&s.vt>.4){s.g--;s.vt=0}}
 const dev=Math.min(1,.97*Math.pow(v/VITES[s.g],1.35));
 // yalnız en az yarım saniye gaza basılmışsa ve devir yüksekse; art arda kısa basışlar her seferinde patlatmaz. Frene basınca en çok iki patlama olur ve 3 saniye yinelenmez: telefonda gaz kendiliğinden basılıdır, her fren dokunuşu patlatıyordu
 if(!on&&s.on&&!olu&&s.gs>.5&&s.ara<=0&&v>12&&dev>.55){L=[];let t=.05;const n=i.b?1+Math.round(rs()):Math.max(1,Math.round((1+rs()*4)*m.pat*dev*1.6));for(let j=0;j<n;j++){L.push({t,k:j?.3+rs()*.45:.7+rs()*.3});t+=.05+rs()*.13}s.ara=i.b?3:1.1}
 s.gs=on?(s.on?s.gs||0:0)+dt:0;s.on=on;return L}
