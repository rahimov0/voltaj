// hangi araca hangi tekerlek, kaliper, lamba ve iç mekân ayrıntısı. h: lastiğin yarı genişliği, j: jant dudağı (ikisi de lastik yarıçapına oranla, eski tekerlekten ölçüldü)
import {R,RETRO,LIMUZIN} from './tekerlek.mjs';
const KIR=[.52,.012,.01,.32,.1],SARI=[.72,.36,.01,.34,.1],GRI=[.16,.165,.175,.35,.6],SIYAH=[.02,.02,.022,.35,.3],MAVI=[.01,.10,.42,.32,.15],TUR=[.75,.16,.01,.33,.1],AK=[.6,.61,.63,.4,.1],DIR=[.10,.105,.115,.34,.75];
const ic={kemer:[.50,.93,.20,.50],dir:DIR},renk=(ust,yan,dudak)=>({ust,yan,dudak}),GUM=renk(R.gumus,R.koyu,R.fume),PAR=renk(R.parlak,R.gumus,R.parlak),KARA=renk(R.koyu,R.kara,R.gumus),FUM=renk(R.fume,R.koyu,R.gumus);
const KAD=[[-.09,.038,.044],[.08,.038,.044]];
const S=(h,j,bicim,r,o={})=>({h,j,bicim,...r,...o});
export const ARAC={
 0:{teker:S(.395,.80,'on',GUM),kal:KIR,far:{halka:1,g:[.52,.89,.59,.73]},stop:[[.42,.84,.786,.826]],ic},
 1:{teker:S(.401,.77,'bes',KARA),kal:TUR,far:{daire:1},stop:1,ic},
 2:{teker:S(.385,.76,'v',PAR),kal:GRI,far:{halka:1,g:1},stop:1,ic,/* plakanın üstüne taşan ızgara çubukları */sil:c=>c.m[0]>.07&&c.m[0]<.10&&c.m[4]>.9&&Math.abs(c.lo[0])<.45&&c.hi[0]-c.lo[0]<.02&&c.lo[2]>2},
 3:{teker:S(.389,.80,'cift',GUM),kal:SARI,far:{daire:1,g:1},stop:[[0,.86,.735,.763,.043,0,1]],ic},
 4:{teker:S(.385,.78,'y',PAR),kal:KIR,far:{halka:1,g:1},stop:1,ic},
 5:{teker:S(.406,.77,'v',KARA),kal:MAVI,far:{halka:1,g:1},stop:1,ic},
 6:{teker:S(.340,.605,'alti',KARA,{disli:1}),kal:GRI,far:{},stop:1,ic,yedek:[-.12,1.095,-2.325,.36]},
 7:{teker:S(.410,.82,'egik',FUM),kal:SARI,far:{halka:1,g:1},stop:1,ic},
 8:{teker:S(.384,.80,'turbin',FUM),kal:MAVI,far:{g:1},stop:[[0,.87,.864,.892,.0435,0,1]],ic},
 9:{teker:S(.377,.75,'cok',PAR),kal:SIYAH,far:{halka:1,g:1},stop:[[.47,.60,.893,.932]],ic},
 10:{teker:{h:.328,j:.70,kapak:RETRO,serit:R.krem,dudak:R.krem},far:{daire:1},stop:1,ic},
 11:{teker:{h:.359,j:.764,kapak:LIMUZIN,dudak:R.parlak},far:{g:1},stop:[[.738,.786,.742,.775,.017,.017],[.738,.786,.817,.85,.017,.017]],ic},
 12:{kes:0.309,yazi:[.64,.15],far:{yiv:.024},stop:1,ic},
 13:{far:{yiv:.022}},
 14:{yazi:[.64,.15],far:{daire:1,yiv:.024},stop:1,ic},
 15:{kes:0.309,yazi:[.64,.15],far:{halka:1,g:1,yiv:.024},stop:1,ic},
 16:{yazi:[.64,.15],far:{daire:1,yiv:.02},stop:1,ic},
 17:{yazi:[.71,.12],far:{yiv:.013},stop:{yiv:.019},ic:{kadran:KAD}},
 18:{yazi:[.71,.12],far:{yiv:.016},stop:{yiv:.019},ic:{kadran:KAD}},
 19:{kes:0.295,far:{yiv:.014},stop:{yiv:.019},ic:{kadran:KAD}},
 20:{far:{yiv:.014},stop:{yiv:.019},ic:{kadran:[[-.09,-.03,.045],[.09,-.03,.045]]}},
 21:{kes:0.313,yazi:[.71,.12],far:{yiv:.018},stop:{yiv:.019},ic:{kadran:[[-.13,-.022,.044],[.04,-.022,.044]]}},
 22:{yazi:[.71,.12],far:{yiv:.014},stop:{yiv:.019},ic:{kadran:KAD}},
 23:{teker:S(.410,.82,'egik',KARA),kal:KIR,far:{halka:1,g:1},stop:1,ic},
 24:{teker:S(.389,.80,'y',FUM),kal:SARI,far:{daire:1,g:1},stop:[[0,.88,.735,.763,.044,0,1]],ic},
 25:{teker:S(.395,.80,'cift',KARA),kal:SARI,far:{halka:1,g:1},stop:[[.44,.80,.783,.800],[.44,.60,.812,.830]],ic}};
