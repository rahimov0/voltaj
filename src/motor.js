// Her aracın motoru: gerçek karşılığının düzeni, devir sınırı, vites sayısı. Sesleri public/v/m/<id>.bin içindedir (uretim/motor)
// n: garajda görünen ad, bos: rölanti, red: devir kesici, v: vites, dg: vites değişme süresi (sn), tur: turbo ıslığı 0..1,
// pat: gaz kesilince egzozdan patırtı 0..1, uv: dişli uğultusu 0..1, ev: elektrikli, g: ses düzeyi
const M=(n,bos,red,v,dg,o)=>({n,bos,red,v,dg,tur:0,pat:0,uv:0,g:1,...o});
export const MOTOR={
 kor:M('4,0 litre V8, çift turbo',750,6900,8,.07,{tur:.35,pat:.8}),
 boz:M('6,4 litre V8',700,6100,6,.16,{pat:.55,g:1.08}),
 kale:M('4,0 litre V8, çift turbo',700,6300,8,.09,{tur:.3,pat:.25,g:.9}),
 sim:M('4,0 litre düz 6',850,8000,7,.07,{pat:.6}),
 cita:M('2,5 litre sıra 5, turbo',800,7000,7,.07,{tur:.6,pat:.9}),
 tul:M('3,0 litre sıra 6, çift turbo',780,7100,8,.07,{tur:.45,pat:.75}),
 bal:M('4,0 litre V8, çift turbo',650,6500,8,.1,{tur:.3,pat:.6,g:1.05}),
 met:M('3,8 litre V8, düz krank, çift turbo',950,8300,7,.05,{tur:.6,pat:.7}),
 vol:M('Elektrik motoru',0,16000,1,.0,{ev:1,g:.8}),
 vez:M('4,0 litre V8, çift turbo',650,6500,8,.1,{tur:.2,g:.75}),
 fin:M('1,4 litre sıra 4, turbo',900,6500,5,.17,{tur:.55,pat:.6}),
 sal:M('6,0 litre W12, çift turbo',600,6200,8,.11,{tur:.15,g:.62}),
 dag:M('2,4 litre dizel sıra 4, turbo',780,4400,6,.24,{tur:.5,uv:.35}),
 har:M('4,5 litre dizel, traktör',800,2500,8,.22,{tur:.25,uv:.5,g:1.1}),
 cek:M('1,3 litre düz 4, hava soğutmalı',850,5200,4,.22,{pat:.5}),
 yay:M('1,9 litre dizel sıra 4, turbo',820,4800,5,.22,{tur:.65,uv:.2}),
 dev:M('5,8 litre V8, kompresörlü',750,6500,3,.14,{pat:1,g:1.15}),
 alt:M('1,6 litre sıra 4, karbüratörlü',850,6000,5,.24,{uv:.25,pat:.2}),
 yed:M('1,5 litre sıra 4, karbüratörlü',850,6000,5,.24,{uv:.25,pat:.25}),
 bar:M('2,4 litre sıra 4, karbüratörlü',650,4900,4,.28,{uv:.35,g:.95}),
 koz:M('2,4 litre sıra 4, arazi vitesli',650,4500,4,.28,{uv:.8}),
 mar:M('2,3 litre sıra 4, 16 supap',800,5500,5,.26,{uv:.4}),
 knt:M('1,6 litre sıra 4, açık egzoz',900,6300,5,.2,{pat:.9,g:1.1}),
 xez:M('6,5 litre V12',950,8700,7,.05,{pat:.9,g:1.05}),
 alv:M('4,0 litre düz 6, yarış egzozu',950,9000,7,.05,{pat:.6,g:1.05}),
 qar:M('6,5 litre V12, önden motorlu',900,8900,7,.06,{pat:.7})};
// viteslerin en yüksek hızları (m/s): kısa ilk vites, sona doğru açılan aralıklar. Devir bu hıza orantılıdır, gerçek vites kutusundaki gibi
export const vitesler=n=>{const o=[0],a=13*Math.min(1.35,6/n);for(let i=1;i<=n;i++)o.push(n<2?74:a+(74-a)*Math.pow((i-1)/(n-1),1.15));return o};
