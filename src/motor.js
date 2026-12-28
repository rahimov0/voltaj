// Her aracın motoru. Sesler public/v/m/<takım>.bin içindeki döngülerden çalınır: gaza basılı gerçekçi çekiş kayıtlarından kesildi (uretim/motor/cekis.py)
// n: garajda görünen ad, bos: rölanti, red: devir kesici, dg: vites değişme süresi (sn), s: kayıt takımı, f: perde çarpanı (devir kesicide kaydın en üst perdesi x f),
// ton: [Hz, dB] gövde rengi, tur: turbo soluğu 0..1, pat: gaz kesilince egzozdan patırtı 0..1, ev: elektrikli
const M=(n,bos,red,dg,o)=>({n,bos,red,dg,f:1,ton:0,tur:0,pat:0,...o});
export const MOTOR={
 kor:M('4,0 litre V8, çift turbo',750,6900,.07,{s:'v8',tur:.35,pat:.8}),
 boz:M('6,4 litre V8',700,6100,.16,{s:'bb',f:1.12,pat:.55}),
 kale:M('4,0 litre V8, çift turbo',700,6300,.09,{s:'v8',f:.84,ton:[180,3],tur:.3,pat:.25}),
 sim:M('4,0 litre düz 6',850,8000,.07,{s:'d6',pat:.6}),
 cita:M('2,5 litre sıra 5, turbo',800,7000,.07,{s:'t4',f:1.14,ton:[500,3],tur:.6,pat:.9}),
 tul:M('3,0 litre sıra 6, çift turbo',780,7100,.07,{s:'s6',f:1.12,tur:.45,pat:.75}),
 bal:M('4,0 litre V8, çift turbo',650,6500,.1,{s:'v8',f:.9,ton:[350,3],tur:.3,pat:.6}),
 met:M('3,8 litre V8, düz krank, çift turbo',950,8300,.05,{s:'v8',f:1.1,ton:[600,3],tur:.6,pat:.7}),
 vol:M('Elektrik motoru',0,16000,.0,{s:'vol',f:1.15,ton:[450,4],ev:1}),
 vez:M('4,0 litre V8, çift turbo',650,6500,.1,{s:'v8',f:.78,ton:[1300,-4],tur:.2}),
 fin:M('1,4 litre sıra 4, turbo',900,6500,.17,{s:'t4',tur:.55,pat:.6}),
 sal:M('6,0 litre W12, çift turbo',600,6200,.11,{s:'v12',f:.8,ton:[250,3],tur:.15}),
 dag:M('2,4 litre dizel sıra 4, turbo',780,4400,.24,{s:'dz',tur:.5}),
 har:M('4,5 litre dizel, traktör',800,2500,.22,{s:'dz',f:.78,ton:[200,3],tur:.25}),
 cek:M('1,3 litre düz 4, hava soğutmalı',850,5200,.22,{s:'e4',f:1.1,ton:[900,3],pat:.5}),
 yay:M('1,9 litre dizel sıra 4, turbo',820,4800,.22,{s:'dz',f:1.12,ton:[500,3],tur:.65}),
 dev:M('5,8 litre V8, kompresörlü',750,6500,.14,{s:'bb',f:1.02,ton:[250,3],pat:1}),
 alt:M('1,6 litre sıra 4, karbüratörlü',850,6000,.24,{s:'e4',pat:.2}),
 yed:M('1,5 litre sıra 4, karbüratörlü',850,6000,.24,{s:'e4',f:1.05,ton:[600,3],pat:.25}),
 bar:M('2,4 litre sıra 4, karbüratörlü',650,4900,.28,{s:'e4',f:.9,ton:[220,3]}),
 koz:M('2,4 litre sıra 4, arazi vitesli',650,4500,.28,{s:'e4',f:.82,ton:[400,3]}),
 mar:M('2,3 litre sıra 4, 16 supap',800,5500,.26,{s:'t4',f:.92,ton:[600,3]}),
 knt:M('1,6 litre sıra 4, açık egzoz',900,6300,.2,{s:'e4',f:1.18,ton:[450,4],pat:.9}),
 xez:M('6,5 litre V12',950,8700,.05,{s:'v12',pat:.9}),
 alv:M('4,0 litre düz 6, yarış egzozu',950,9000,.05,{s:'d6',f:1.08,ton:[700,3],pat:.6}),
 qar:M('6,5 litre V12, önden motorlu',900,8900,.06,{s:'v12',f:.93,ton:[400,3],pat:.7})};
// Seste her benzinli ve dizel araç 5 viteslidir: gerçek 7-8 vitesli kutularda devir hep tepede kalıyor, motor tek düze uğulduyordu.
// Viteslerin en yüksek hızları (m/s); büyütünce devir sınırın %60-70'ine iner
export const VITES=[0,15.5,25,37,52,74];
// devir oranı (dev = devir / kesici) hangi perdede çalınır: kesicide en üst kayıt x f, aşağıda dev^0,8.
// Rölanti en alt kaydın %55'inin altına inmez: daha aşağısı hem yamuluyor hem telefondan duyulmuyordu
export const perde=(m,alt,ust,dev)=>{const T=ust*m.f,b=m.ev?0:m.bos/m.red,us=m.ev?.8:Math.max(.4,Math.min(.8,Math.log(T/(alt*.55))/-Math.log(b)));return T*Math.pow(dev,us)};
