import {Vector3,CatmullRomCurve3} from 'three';import {IST} from './istanbul.js';import {BAKU} from './baku.js';import {ERZ} from './erzurum.js';import {SUSA} from './susa.js';import {KAPA} from './kapadokya.js';import {DUBAI} from './dubai.js';import {MISIR} from './misir.js';
// Pist verisi. Her şey (s: yol boyunca metre, d: merkezden sağa metre) koordinatında tanımlı.
// w: [s,yarıGenişlik] düğümleri · alt: ana yoldan ayrılıp dönen ikinci yol · ramps · solids · hazards · pads
// engebe: bozuk yol [baş, son, dalga yüksekliği, sol, sağ] · kasis: [metre, yükseklik, 1 ise köprü derzi]
const SU=([s,d,r])=>({k:'su',s,d,r}),KU=([s,d,r])=>({k:'kum',s,d,r}),KN=([s,d])=>({k:'koni',s,d});
export const TRACKS=[
{id:'neon',name:'Metropol',info:'Neon ışıklı gece şehri. Tünel, geniş bulvar, rampalar. Dengeli.',theme:'neon',shift:.045,
 P:[[-250,0,-205],[-60,0,-212],[130,0,-210],[270,2,-195],[345,6,-125],[320,10,-30],[215,12,12],[178,9,90],[250,5,165],[235,2,255],[110,0,280],[10,3,205],[-60,7,105],[-150,8,115],[-200,5,225],[-310,1,245],[-385,0,130],[-375,0,-90],[-335,0,-180]],
 w:[[0,11],[260,12.5],[360,11],[1560,11],[1650,13],[2120,13],[2210,11]],tunnel:[1890,2060],
 alt:{a:392,b:712,o:31,w:5.6,ease:88},
 ramps:[{s:205,l:17,d:-5.5,w:4,h:2.3},{s:548,l:15,d:31,w:4.2,h:2.3,alt:1},{s:1262,l:15,d:4.5,w:4.2,h:2.1},{s:1745,l:19,d:0,w:4.6,h:2.9}],
 solids:[{k:'blok',s:905,d:-7.5,w:1.4,l:3.2},{k:'blok',s:1090,d:-6.6,w:1.4,l:3.2},{k:'varil',s:1480,d:3},{k:'varil',s:1484,d:-4}].concat([[329,2.4],[331,5],[333,8],[1015,-1.4],[1017,-4.2],[1019,-7],[1555,1.4],[1557,4.2],[2108,-2.6],[2110,-6]].map(KN)),hazards:[[70,5,3.4],[800,-5,3.6],[1160,4.6,3.4],[1400,-4,3.8],[1845,5,3.4],[2230,-4.6,3.6]].map(SU),
 engebe:[[334,374,.06,1.5,12.5],[1020,1066,.06,-11,0],[1560,1606,.06,0,11],[2112,2156,.055,-13,-1]],kasis:[[742,.1],[1210,.1]],
 rows:[120,330,820,985,1160,1400,1600,1850,2085,2290]},
{id:'sahil',name:'Sahil Yolu',info:'Açık havada sahil yolu. Uzun düzlükler, köprüler, bariyersiz yarlar. Yıkık köprü kestirme ama riskli.',theme:'sahil',shift:.03,deniz:-2.4,ucurum:[[890,1108,-1,1.4],[1158,1332,-1,1.4]],
 P:[[-430,4,-250],[-200,4,-262],[60,4,-258],[300,5,-250],[440,8,-190],[470,14,-60],[410,20,50],[300,24,85],[215,21,160],[250,14,260],[170,9,335],[20,7,330],[-120,8,262],[-190,12,150],[-290,14,95],[-400,11,150],[-500,7,120],[-545,5,0],[-530,4,-150]],
 w:[[0,12.5],[640,12.5],[760,10],[1160,10],[1300,12],[1800,12],[1900,10.5],[2400,10.5],[2520,12.5]],bridges:[[300,560],[1470,1700]],
 alt:{a:1890,b:2215,o:-36,w:6,ease:92,gap:[2052,2102]},
 ramps:[{s:2033,l:19,d:-36,w:5.6,h:1.9,alt:1},{s:455,l:19,d:6.5,w:4.6,h:2.8},{s:1610,l:18,d:-5,w:4.6,h:2.7}],
 solids:[{k:'blok',s:880,d:5.2,w:1.3,l:3},{k:'blok',s:1250,d:-4,w:1.3,l:3}].concat([[1123,-2],[1125,-4.6],[1127,-7.4],[2479,-2.6],[2481,-5.6],[2483,-8.6]].map(KN)),hazards:[{k:'yag',s:1075,d:-3.5,r:4},{k:'yag',s:2440,d:4,r:4.2}].concat([[985,4,3.4],[1212,4.4,3.4],[2286,-4.6,3.6]].map(SU),[[205,-7,4],[592,6.6,4.2],[826,-4.8,3.8],[1375,6,4],[1755,-6,4],[2385,6,4]].map(KU)),
 engebe:[[1128,1168,.06,-10,-.5],[2484,2530,.06,-12.5,-1]],kasis:[[300,.045,1],[562,.045,1],[1470,.045,1],[1702,.045,1]],
 rows:[140,360,700,960,1330,1520,1800,1985,2330,2560]},
{id:'sanayi',name:'Sanayi Limanı',info:'Kapalı havada liman ve fabrikalar. Dar geçitler, alevler, variller. Kestirme çok, hata affetmez.',theme:'sanayi',shift:.04,
 P:[[-190,0,-190],[-40,0,-196],[110,0,-190],[205,1,-150],[222,3,-55],[150,5,5],[60,5,20],[25,4,90],[95,2,140],[205,1,165],[215,0,255],[110,0,295],[-30,0,285],[-115,2,225],[-130,4,130],[-205,4,75],[-300,2,95],[-355,0,20],[-335,0,-95],[-280,0,-170]],
 w:[[0,10.5],[210,10.5],[290,9],[520,9],[600,10],[700,8.2],[830,8.2],[920,10],[1180,10],[1260,9.2],[1420,9.2],[1500,9.6],[1750,10.5]],
 alt:{a:948,b:1238,o:28,w:5.4,ease:76},
 ramps:[{s:150,l:15,d:5,w:3.8,h:2.2},{s:1085,l:15,d:28,w:4.4,h:2.3,alt:1},{s:1585,l:17,d:-4,w:4.2,h:2.6}],
 solids:[{k:'konteyner',s:372,d:-5.4,w:1.4,l:6.2},{k:'konteyner',s:462,d:5.4,w:1.4,l:6.2},{k:'konteyner',s:1375,d:-5.4,w:1.4,l:6.2},{k:'varil',s:655,d:3},{k:'varil',s:660,d:-3.6},{k:'varil',s:1010,d:0},{k:'varil',s:1160,d:-5},{k:'varil',s:1164,d:5},{k:'varil',s:1700,d:0},{k:'varil',s:1703,d:4.5},{k:'blok',s:1505,d:3.5,w:1.4,l:3}].concat([[217,-1.6],[219,-4.4],[221,-7.2],[498,1.6],[500,4.6],[862,-2],[864,-5],[1302,1.6],[1304,4.6],[1762,-2],[1764,-5]].map(KN)),
 hazards:[{k:'alev',s:765,d:-3.6,r:3.1,t:0},{k:'alev',s:800,d:3.6,r:3.1,t:2.1},{k:'alev',s:1120,d:3.5,r:3.6,t:1},{k:'yag',s:565,d:-2.5,r:3.8},{k:'yag',s:1340,d:-2.5,r:3.6}].concat([[60,4.6,3.4],[250,-3.8,3],[602,-4.6,3.2],[918,4.4,3.2],[1255,-4,3.2],[1405,4,3.2],[1665,-4.6,3.4]].map(SU)),
 engebe:[[222,260,.07,-10.5,0],[502,540,.07,0,9],[866,904,.07,-10,-.5],[1306,1346,.07,0,9.4],[1766,1806,.06,-10.5,-.5]],kasis:[[418,.1],[1418,.1]],
 rows:[105,300,540,720,880,1055,1290,1440,1650,1790]},
{id:'istanbul',name:'İstanbul',info:'Gerçek İstanbul yolu, tek yön, 19 km. Zincirlikuyu, 15 Temmuz Şehitler Köprüsü, E-5, Göztepe, Caddebostan sahili, Bostancı.',vitrin:3080},
{id:'ciftlik',name:'Çiftlik Yolu',info:'Engebeli toprak yol: tümsekler, taşlar, çamur, su birikintileri ve iki dere geçişi. Koca tekerlekli araçlar burada rahat eder.',theme:'ciftlik',dosya:'p4',toprak:1,shift:.03,
 P:[[-300,6,-235],[-150,6,-246],[10,7,-243],[150,11,-224],[256,19,-170],[298,27,-92],[346,32,-24],[326,34,54],[236,28,84],[150,20,48],[62,11,14],[-24,8,-14],[-104,11,-56],[-176,19,-34],[-204,28,42],[-168,34,106],[-96,36,124],[-24,32,166],[66,24,186],[138,15,140],[226,11,148],[296,11,206],[318,16,296],[262,25,372],[166,30,366],[92,25,308],[14,18,318],[-48,12,382],[-132,10,388],[-198,13,350],[-266,20,358],[-338,25,330],[-336,24,252],[-300,21,182],[-326,14,112],[-400,9,58],[-462,8,-20],[-466,9,-116],[-404,8,-200]],
 w:[[0,10.4],[300,9],[940,9.2],[1130,8.8],[1240,8.4],[1800,8.8],[2000,9.2],[2650,8.6],[3050,9],[3450,10.4]],
 ramps:[{s:215,l:16,d:-5,w:3.9,h:2.1},{s:938,l:17,d:0,w:4.4,h:2.3},{s:2392,l:16,d:-4,w:3.9,h:2.1},{s:3128,l:16,d:3.6,w:3.9,h:2.2},{s:3566,l:17,d:5,w:4,h:2.4}],
 solids:[[118,-3.2],[121,3.4],[352,-.6],[356,5],[452,-5],[598,4.6],[604,-1.2],[792,-4.8],[796,1.6],[884,5],[1176,-4.6],[1181,0],[1330,4.4],[1402,-4.2],[1545,0],[1549,5],[1642,-4.6],[1842,3.6],[1846,-2.4],[1998,-5],[2150,4.2],[2155,-.6],[2288,-4.8],[2500,4.6],[2504,-1],[2742,0],[2746,-4.8],[2836,4.6],[2960,-4.4],[3076,1.2],[3222,-5],[3227,0],[3338,4.8],[3444,-3.6],[3449,3.2]].map(([s,d])=>({k:'saman',s,d})).concat([[318,6],[323,5],[545,-5.4],[549,-4.2],[775,5.6],[779,4.6],[1147,5.2],[1150,4],[1256,-5.6],[1260,-4.6],[1386,5.4],[1626,5.2],[1630,4.1],[1746,-5.6],[1749,-4.5],[1964,5.6],[2031,-1],[2034,.3],[2186,-5.2],[2271,4.9],[2455,-4.8],[2459,-3.7],[2655,-5.2],[2659,-4.1],[2886,-5.2],[3012,4],[3245,-1.8],[3249,-.5],[3412,5.6],[3416,4.5]].map(([s,d])=>({k:'tas',s,d}))),
 // yolun kendi biçimi [orta, boy, yükseklik]: artı tümsek, eksi dere yatağı
 kabart:[[505,17,.68],[1560,17,.68],[1604,16,.6],[1800,17,.6],[3482,17,.72],[1908,24,-.62],[3375,22,-.55]],
 // bozuk yol parçaları [baş, son, dalga yüksekliği]: aracı havalandırmaz, süspansiyonu çalıştırır, tutunmayı azaltır
 engebe:[[298,346,.19],[744,786,.21],[1138,1174,.18],[1404,1454,.21],[1652,1698,.23],[1998,2062,.25],[2224,2282,.19],[2432,2467,.21],[2648,2702,.25],[2912,2958,.21],[3196,3248,.23]],
 hazards:[[286,4,4],[690,-3.5,4],[1108,3.4,4.4],[1468,-4,3.6],[1868,3.6,4.2],[2566,-3.6,4.4],[2900,4,3.8],[3290,-3.6,4.4]].map(([s,d,r])=>({k:'camur',s,d,r})).concat([[176,3.2,5.4],[430,4.2,5.1],[655,3.8,5.4],[1010,-4,5.4],[1345,-3.6,5.1],[1730,3.8,5.4],[2076,-3.8,5.4],[2212,3.4,5.4],[2477,3.4,5.1],[2718,3.8,5.1],[3000,-3.6,5.7],[3264,4.2,5.4]].map(([s,d,r])=>({k:'su',s,d,r})),[[1908,7.6],[3375,6.8]].map(([s,r])=>({k:'dere',s,d:0,r}))),
 rows:[150,400,560,740,850,1130,1290,1500,1700,1950,2090,2240,2460,2620,2800,3040,3190,3400,3500]},
// Bakü F1 şehir pisti: kapalı tur, gerçek sokaklar (uretim/baku). Gerçeğinde olmadığı için rampa yoktur
{id:'baku',name:'Bakü',info:'Gerçek Formula 1 şehir pisti, 6 km, 20 viraj. Hükümet Evi, İçerişehir surları, Kız Kulesi ve 2 km\'lik Neftçilər düzlüğü.',theme:'baku',dosya:'p5',nokta:BAKU.N,adim:4,bas:0,w:BAKU.w,ramps:[],
 solids:[[1262,2.4],[1265,5],[1268,7.4],[3352,-2.4],[3355,-4.8]].map(KN),
 hazards:[[520,4.4,3.2],[1905,-3.6,3.2],[3460,3.4,3.2],[5180,-4.4,3.6],[5560,4.6,3.6]].map(SU).concat([[1010,-4.6,3.4],[3985,3.8,3.4],[4420,5,3.6]].map(KU)),
 // İçerişehir'in dar yokuşu ve yamalı sokaklar
 engebe:[[1272,1312,.045,.5,9],[2590,2632,.028],[3358,3398,.045,-9,-.5]],
 rows:[190,440,760,1080,1400,1660,1960,2300,2470,2960,3200,3560,3860,4260,4560,4860,5060,5330,5640]},
// Erzurum: gerçek Doğu Anadolu Gözlemevi Yolu, tepeden Konaklı'ya iniş (uretim/erzurum). kar: zemin kaygandır, bütün araçlar kendiliğinden kayar
{id:'erzurum',name:'Erzurum Karı',info:'Gerçek dağ yolu, tek yön, 9,6 km. 3100 metredeki gözlemevinden Konaklı kayak merkezine karlı ve buzlu iniş. Yol baştan başa kar: virajdan önce fren yap, kenardaki derin kara girme. Yalnız kara uygun araçlar çıkar.',theme:'kar',dosya:'p6',kar:1,vitrin:4040,nokta:ERZ.N,bas:0,bitis:ERZ.bitis,w:ERZ.w,ramps:ERZ.ramps,solids:ERZ.solids,hazards:ERZ.hazards,kabart:ERZ.kabart,engebe:ERZ.engebe,buz:ERZ.buz,rows:ERZ.rows,
 // bariyersiz yamaçlar (track.js ucurum): gerçekte de vadiye bakan yerler
 ucurum:[[584,698,-1,1.5],[2590,2915,-1,1.6],[3085,3170,-1,1.6],[3965,4112,-1,1.5],[4548,4650,1,1.5],[5424,5536,1,1.5]]},
// Şuşa: gerçek Gəncə qapısından şehre, Cıdır düzünün uçurum kıyısından geçip dolambaçlı dağ yoluyla Daşaltı deresine (uretim/susa)
{id:'susa',name:'Şuşa',info:'Gerçek Şuşa. Gəncə qapısından taş sokaklara, Yuxarı Gövhər Ağa camisine ve Cıdır düzünün uçurum kıyısına, sonra dağ yolundan Daşaltı\'ya iniş.',theme:'susa',dosya:'p7',vitrin:30,nokta:SUSA.N,bas:0,bitis:SUSA.bitis,w:SUSA.w,ramps:SUSA.ramps,solids:SUSA.solids,hazards:SUSA.hazards,kabart:SUSA.kabart,engebe:SUSA.engebe,kasis:SUSA.kasis,rows:SUSA.rows,ucurum:SUSA.ucurum,tozlu:[[1960,3380]]},
// Kapadokya: Paşabağ peribacalarından Çavuşin'e, Gül Vadisi'nin toprak yolundan Göreme sokaklarına, oradan Uçhisar Kalesi'nin altına (uretim/kapadokya)
{id:'kapadokya',name:'Kapadokya',info:'Gerçek Kapadokya yolu, tek yön, 11,6 km. Paşabağ peribacaları, Çavuşin, Gül Vadisi\'nin toprak yolu, Göreme\'nin taş sokakları. Gökyüzünde balonlar, bitiş Uçhisar Kalesi\'nin altında.',theme:'kapadokya',dosya:'p8',vitrin:400,yer:KAPA.yer,nokta:KAPA.N,bas:0,bitis:KAPA.bitis,w:KAPA.w,ramps:KAPA.ramps,solids:KAPA.solids,hazards:KAPA.hazards,kabart:KAPA.kabart,engebe:KAPA.engebe,kasis:KAPA.kasis,rows:KAPA.rows,ucurum:KAPA.ucurum,tozlu:[[KAPA.yer.toprak,KAPA.yer.asfalt]]},
// Dubai: Şeyh Zayed Yolu'ndan Burj Khalifa'nın çevresine, otoyoldan Lahbab'ın kızıl kum tepelerine (uretim/dubai). İki gerçek yol parçası birleştirildi. tekyon: trafik bütün şeritlerde yarışla aynı yöne akar
{id:'dubai',name:'Dubai',info:'Gökdelenlerin arasından çöle, tek yön, 18,5 km. Altı şeritli Şeyh Zayed Yolu, Gelecek Müzesi, Burj Khalifa\'nın çevresindeki bulvar, otoyol köprüleri ve Lahbab\'ın kızıl kum tepeleri. Haritaların en hızlısı.',theme:'dubai',dosya:'p9',vitrin:900,tekyon:1,yer:DUBAI.yer,nokta:DUBAI.N,bas:0,bitis:DUBAI.bitis,w:DUBAI.w,ramps:DUBAI.ramps,solids:DUBAI.solids,hazards:DUBAI.hazards,kabart:DUBAI.kabart,engebe:DUBAI.engebe,kasis:DUBAI.kasis,rows:DUBAI.rows,ucurum:DUBAI.ucurum,tozlu:[[DUBAI.yer.lahbab,DUBAI.bitis+400]]},
// Mısır: Tahrir'den Nil köprülerine, Piramitler Caddesi'nden Giza platosuna ve Sfenks'e (uretim/misir). Caddenin ortasından yaklaşık 3,7 km atlandı
{id:'misir',name:'Mısır',info:'Kahire\'den piramitlere, tek yön, 15,4 km. Tahrir Meydanı, aslanlı Kasr el-Nil köprüsü, Nil kıyısı, Piramitler Caddesi, Keops ile Kefren\'in arasından geçen plato yolu, çölde deve izi ve bitişte Sfenks.',theme:'misir',dosya:'p10',vitrin:10300,tekyon:1,yer:MISIR.yer,nokta:MISIR.N,bas:0,bitis:MISIR.bitis,w:MISIR.w,ramps:MISIR.ramps,solids:MISIR.solids,hazards:MISIR.hazards,kabart:MISIR.kabart,engebe:MISIR.engebe,kasis:MISIR.kasis,rows:MISIR.rows,ucurum:MISIR.ucurum,tozlu:[[MISIR.yer.deve,MISIR.yer.kopek+420]]}];
// İstanbul yolunun zemini: köprü derzleri, E-5'te bozuk asfalt ve su, Kadıköy sokaklarında kasis, sahilde kum. Rampalara ve engellere değmeyecek yere konur
const ISTZ=(()=>{const z={engebe:[],kasis:[[3040,.045,1],[4690,.045,1]],hazards:[],solids:[]},bos=(s,b)=>!IST.ramps.some(r=>s>r.s-b-25&&s<r.s+130)&&![...IST.hazards,...IST.solids].some(o=>o.s>s-16&&o.s<s+b+12)&&!IST.rows.some(r=>r>s-6&&r<s+4)&&!(s>2960&&s<4760);
 for(let s=420,n=0;s<IST.bitis-260;s+=230){let q=s;while(!bos(q,46)&&q<s+150)q+=6;if(q>=s+150)continue;const y=n&1?1:-1,k=s>16300?['kum','su','kum','bozuk']:s>12700?['kasis','su','bozuk','su']:['bozuk','su','su','bozuk'],t=k[n++%4];
  if(t==='bozuk'){z.engebe.push([q,q+42,.06,y>0?.5:-12,y>0?12:-.5]);for(let i=0;i<3;i++)z.solids.push(KN([q-5+i*2,y*(2+i*2.7)]))}else if(t==='kasis')z.kasis.push([q,.1]);else z.hazards.push((t==='su'?SU:KU)([q+6,y*(t==='su'?3.6:4.6),3.5]))}return z})();
// Gerçek yol pistleri: veri uretim/istanbul.py'den gelir. bas: yolun kaçıncı metresinden başlanır. bitis: yarışın bittiği yer (tek yön).
// Bitişten başlangıca dönen kapalı hat yalnız hesap içindir, çizilmez ve üzerinde yarışılmaz.
for(const t of TRACKS)if(t.vitrin&&!t.nokta){const o=t.bas||0,k=a=>a.filter(x=>x.s>=o+40).map(x=>({...x,s:x.s-o}));Object.assign(t,{theme:'sahil',dosya:'p3',nokta:IST.N,bas:o,bitis:IST.bitis-o,w:IST.w.map(([s,w])=>[Math.max(0,s-o),w]),ramps:k(IST.ramps),hazards:k(IST.hazards.concat(ISTZ.hazards)),solids:k(IST.solids.map((x,n)=>({...x,n})).concat(ISTZ.solids)),engebe:ISTZ.engebe.filter(x=>x[0]>=o+40).map(([a,b,...r])=>[a-o,b-o,...r]),kasis:ISTZ.kasis.filter(x=>x[0]>=o+40).map(([a,...r])=>[a-o,...r]),rows:IST.rows.filter(s=>s>o+90).map(s=>s-o)})}
export const uzunluk=i=>TRACKS[i].bitis?(TRACKS[i].bitis/1000).toFixed(1).replace('.0','').replace('.',',')+' km':'';
export let T=null,L=0,N=0,DS=2,px,py,pz,tx,tz,K,slope,W,AO; // AO: ikinci yolun merkez kayması (yoksa NaN)
const noktalar=s=>{const a=s.split(/[ ,]/),o=new Float64Array(a.length);for(let i=0;i<a.length;i++)o[i]=(i>2?o[i-3]:0)+a[i]/100;return o};
// seçim ekranındaki harita için pistin kaba çizgisi; o an yüklü piste dokunmaz
// Kadıköy - Bostancı haritası kalktı (İstanbul'un son 6 km'siydi): telefonda saklı harita numaraları bir kez kaydırılır
export function pistTasi(mem){if(mem.get('pistv')==='2')return;const f=n=>n>4?n-1:n===4?3:n,p=mem.get('pist');if(p)mem.set('pist',f(+p||0));try{const a=JSON.parse(mem.get('telayar')||'null');if(a&&a.pist>0){a.pist=f(a.pist);mem.set('telayar',JSON.stringify(a))}}catch(e){}mem.set('pistv','2')}
export function cizgi(i){const t=TRACKS[i],o=[];if(t.nokta){const a=noktalar(t.nokta);if(!t.bitis)for(let k=0;k<a.length/3;k+=8)o.push([a[k*3],a[k*3+2]]);else for(let k=t.bas/10;k<=(t.bas+t.bitis)/10;k+=12)o.push([a[k*3],a[k*3+2]])}else{const c=new CatmullRomCurve3(t.P.map(p=>new Vector3(...p)),true,'centripetal');for(let k=0;k<120;k++){const p=c.getPointAt((k/120+t.shift)%1);o.push([p.x,p.z])}}return o}
let cur=-1;const m=i=>((i%N)+N)%N;
const lerpK=(a,s)=>{if(s<a[0][0])return a[0][1];for(let i=1;i<a.length;i++)if(s<a[i][0]){const u=(s-a[i-1][0])/(a[i][0]-a[i-1][0]);return a[i-1][1]+(a[i][1]-a[i-1][1])*u*u*(3-2*u)}return a[a.length-1][1]};
const sm=u=>{u=u<0?0:u>1?1:u;return u*u*u*(u*(u*6-15)+10)};
export const altOff=s=>{const a=T.alt;if(!a||s<a.a||s>a.b)return NaN;return a.o*sm((s-a.a)/a.ease)*sm((a.b-s)/a.ease)};
export function setTrack(i){i=TRACKS[i]?i:0;if(i===cur)return T;cur=i;T=TRACKS[i];
 const AD=()=>(T.adim||10)/2,F=()=>new Float32Array(N),ham=T.nokta&&noktalar(T.nokta),curve=ham?null:new CatmullRomCurve3(T.P.map(p=>new Vector3(p[0],p[1],p[2])),true,'centripetal');if(ham){N=ham.length/3*AD();L=N*2;DS=2;if(!T.bitis){DS=0;for(let i=0;i<ham.length;i+=3){const j=(i+3)%ham.length;DS+=Math.hypot(ham[j]-ham[i],ham[j+2]-ham[i+2])}DS=(L=DS)/N}}else{curve.arcLengthDivisions=4000;L=curve.getLength();N=Math.floor(L/2);DS=L/N}
 px=F();py=F();pz=F();tx=F();tz=F();K=F();slope=F();W=F();AO=F();
 if(ham){const a=AD(),n=N/a;for(let i=0;i<N;i++){const j=(i+T.bas/2)%N,b=Math.floor(j/a),u=j/a-b,c=k=>{const p0=ham[(b+n-1)%n*3+k],p1=ham[b*3+k],p2=ham[(b+1)%n*3+k],p3=ham[(b+2)%n*3+k];return p1+.5*u*(p2-p0+u*(2*p0-5*p1+4*p2-p3+u*(3*(p1-p2)+p3-p0)))};px[i]=c(0);py[i]=c(1);pz[i]=c(2)}}
 else for(let i=0;i<N;i++){const p=curve.getPointAt((i/N+T.shift)%1);px[i]=p.x;py[i]=p.y;pz[i]=p.z}
 if(T.kabart)for(const[s,l,h]of T.kabart)for(let i=0;i<N;i++){const u=(i*DS-s)/l+.5;if(u>0&&u<1)py[i]+=h*(.5-.5*Math.cos(u*Math.PI*2))}
 for(let i=0;i<N;i++){const a=m(i-1),b=m(i+1),dx=px[b]-px[a],dz=pz[b]-pz[a],l=Math.hypot(dx,dz);tx[i]=dx/l;tz[i]=dz/l;slope[i]=(py[b]-py[a])/(2*DS);W[i]=lerpK(T.w,i*DS);AO[i]=altOff(i*DS)}
 const k0=F();for(let i=0;i<N;i++){const a=m(i-2),b=m(i+2);k0[i]=(tx[a]*tz[b]-tz[a]*tx[b])/(4*DS)}
 for(let i=0;i<N;i++){let s=0;for(let j=-4;j<=4;j++)s+=k0[m(i+j)];K[i]=s/9}return T}
TRACKS.forEach(t=>t.genis=s=>lerpK(t.w,s));
export const trackIndex=()=>cur;
export const idx=s=>Math.floor(wrap(s)/DS)%N;
export const wrap=s=>((s%L)+L)%L;
// s'deki sürülebilir aralık. br=1 ise ikinci yol tercih edilir. Aralıklar birleşikse tek aralık döner.
export function span(s,d,o){o=o||{};const f=wrap(s)/DS,i=Math.floor(f)%N,u=f-Math.floor(f),w=W[i]+(W[(i+1)%N]-W[i])*u,a=altOff(wrap(s));o.lo=-w;o.hi=w;o.alt=0;o.split=false;
 if(a===a){const b=T.alt.w,l=a-b,h=a+b;if(l<=w&&h>=-w){o.lo=Math.min(-w,l);o.hi=Math.max(w,h)}else{o.split=true;const mid=a>0?(w+l)/2:(-w+h)/2;if(a>0?d>mid:d<mid){o.lo=l;o.hi=h;o.alt=1}}}return o}
// bariyersiz uçurum: [baş, son, yan (-1 sol, 1 sağ), dikliği (bir metre dışarıda kaç metre aşağı)]. Kenardan taşan araç düşer
export const ucurum=(s,q)=>{if(T.ucurum)for(const u of T.ucurum)if(u[2]===q&&s>u[0]&&s<u[1])return u;return null};
// o kenarda araç merkezinin duvardan ne kadar taşabileceği: uçurumda PAY kadar, bariyer yeniden başlamadan önce yumuşakça sıfırlanır
export const PAY=2.05,acik=(s,q)=>{const u=ucurum(s,q);return u?PAY*Math.min(1,Math.max(0,(u[1]-s)/16)):0};
const onRamp=(r,s,d)=>{const u=wrap(s-r.s);return u<=r.l&&Math.abs(d-r.d)<=r.w?u/r.l:-1};
// rampanın u metresindeki yükseklik ve eğim (bir metrede kaç metre)
export const rampaY=(r,u)=>{const k=Math.max(0,Math.min(1,u/r.l));return r.h*k*k*(1.55-.55*k)},rampaE=(s,d)=>{for(const r of T.ramps){const k=onRamp(r,s,d);if(k>=0)return r.h*k*(3.1-1.65*k)/r.l}return 0};
// zemin yüksekliği (yol + rampa); yıkık köprüde boşluk
export function ground(s,d,y){for(const r of T.ramps){const u=onRamp(r,s,d);if(u>=0)return y+r.h*u*u*(1.55-.55*u)}const g=T.alt&&T.alt.gap;if(g&&s>g[0]&&s<g[1]&&span(s,d).alt)return y-60;return y}
// bozuk yolda zeminin ince dalgası (metre). bozuk(): yolun o yerde ne kadar bozuk olduğu, 0-1
const bz=(s,d)=>{for(const z of T.engebe)if(s>z[0]&&s<z[1]){let k=Math.min(1,(s-z[0])/8,(z[1]-s)/8);if(z[3]!==undefined&&d!==undefined)k=Math.min(k,Math.max(0,d-z[3]+.6),Math.max(0,z[4]+.6-d));if(k>0){bz.z=z;return k}}return 0};
export function bozuk(s,d){return T.engebe?bz(s,d):0}
// karlı pistte buz: 0 sıkışmış kar, 1 çıplak buz. buz: [baş, son, sol, sağ], uçları ve yanları yumuşak geçer
export function buzlu(s,d){if(T.buz)for(const z of T.buz)if(s>z[0]&&s<z[1]){const k=Math.min(1,(s-z[0])/5,(z[1]-s)/5,(d-z[2])/.8+.5,(z[3]-d)/.8+.5);if(k>0)return k}return 0}
export function engebe(s,d){if(!T.engebe)return 0;const k=bz(s,d);if(!k)return 0;const a=bz.z[0];return k*bz.z[2]*(.34*Math.sin(s*1.21+d*.22)+.2*Math.sin(s*1.83-d*.9+1)+.68*Math.sin(s*.58+d*.45+a))}
export function at(s,d,o){o=o||{};s=wrap(s);const f=s/DS,i=Math.floor(f)%N,j=(i+1)%N,u=f-Math.floor(f);
 const x=px[i]+(px[j]-px[i])*u,z=pz[i]+(pz[j]-pz[i])*u;let a=tx[i]+(tx[j]-tx[i])*u,c=tz[i]+(tz[j]-tz[i])*u;const l=Math.hypot(a,c);a/=l;c/=l;
 o.y=py[i]+(py[j]-py[i])*u;o.tx=a;o.tz=c;o.x=x-c*(d||0);o.z=z+a*(d||0);o.h=Math.atan2(a,c);o.k=K[i];o.sl=slope[i];return o}
export function project(x,z,hint,o){let bi=0,bd=1e18;
 if(hint<0){for(let i=0;i<N;i++){const e=(px[i]-x)**2+(pz[i]-z)**2;if(e<bd){bd=e;bi=i}}}
 else for(let j=-16;j<=16;j++){const i=m(hint+j),e=(px[i]-x)**2+(pz[i]-z)**2;if(e<bd){bd=e;bi=i}}
 const dx=x-px[bi],dz=z-pz[bi],al=dx*tx[bi]+dz*tz[bi];
 // eğri içinde uzaktayken yay ölçeğini düzelt
 const d0=-dx*tz[bi]+dz*tx[bi],sc=1/Math.max(.3,1-K[bi]*d0),as=al*sc;
 o.i=bi;o.s=wrap(bi*DS+as);const j=as>0?m(bi+1):m(bi-1),u=Math.min(1,Math.abs(as)/DS);
 let a=tx[bi]+(tx[j]-tx[bi])*u,c=tz[bi]+(tz[j]-tz[bi])*u;const l=Math.hypot(a,c);a/=l;c/=l;
 const cx=px[bi]+(px[j]-px[bi])*u,cz=pz[bi]+(pz[j]-pz[bi])*u;
 o.d=-(x-cx)*c+(z-cz)*a;o.y=py[bi]+(py[j]-py[bi])*u;o.tx=a;o.tz=c;o.k=K[bi];o.sl=slope[bi];return o}
// yola (ikinci yol dahil) en yakın kenar uzaklığı; bina yerleşimi için
export function edgeDist(x,z){let b=1e18,bi=0;for(let i=0;i<N;i+=2){const e=(px[i]-x)**2+(pz[i]-z)**2;if(e<b){b=e;bi=i}}let r=Math.sqrt(b)-W[bi];if(T.alt)for(let i=Math.floor(T.alt.a/DS);i<T.alt.b/DS;i+=2){const a=AO[i];if(a!==a)continue;const e=Math.hypot(px[i]-tz[i]*a-x,pz[i]+tx[i]*a-z)-T.alt.w;if(e<r)r=e}return r}
setTrack(0);
