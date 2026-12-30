// Yol ve yüzey kaplamaları (public/v/y, üretimi uretim/yol.py): pist dosyasının içindeki eski resmin yerine yenisi takılır, yüzeyin cinsi seçilir.
// Pistin köşeleri, genişliği ve çarpışması bu dosyadan etkilenmez. Yeni resim inmezse pistin içindeki eskisi kullanılır.
import {adres} from './assets.js';
// pist → {yol:[resim], a:[ıslaklık, çatlak, ton, pürüz]}. Resmi null olan yol eski resminde kalır, yalnız yakın ayrıntı eklenir
const R3=(yol,a)=>({yol:{yol},a});
export const YOL={
 neon:R3('tur',[.62,.55,1,1]),sahil:R3('tur',[0,.4,1,1]),sanayi:R3('tur',[.8,1,1.2,1.1]),
 istanbul:{yol:{yol:'e5',sehir:'cadde',sokak:null},a:[0,.35,.9,.9]},
 baku:{yol:{yol:'yaris',sokak:null},a:[0,.16,.7,.85]},
 susa:{yol:{yol:'dag',yanyol:'yandag'},a:[0,.9,1.1,1.1]},
 kapadokya:{yol:{yol:'dag',yanyol:'yandag'},a:[0,.8,1.1,1.1]},
 dubai:{yol:{yol:'otoyol',sehir:'bulvar',yanyol:'yansari',asf:null},a:[0,.12,.7,.9]},
 misir:{yol:{yol:'kahire',yanyol:'yansari',asf:null},a:[0,1,1.2,1.1]}};
// adsız eski resimler (ilk üç pist ve İstanbul) bayt boyundan tanınır
const BOY={1955:['duz'],1117:['bordur','bordur'],8770:['beton','beton'],4737:['blok','engel'],4665:['blok','engel'],8163:['kald']};
// yüzeyler: [karo boyu m, ton, pürüz, metal parlaması]
const YUZ={duz:[1.1,.5,.45,.10],bordur:[1.2,.6,.7,.03],beton:[1.6,.9,.9,0],blok:[1.2,.6,.7,.02],kald:[1.4,.8,.9,0],bariyer:[1.4,.8,.8,0],kerb:[1.2,.5,.7,.03],pano:[.8,.25,.22,.04],tecpro:[1,.4,.4,.05],metal:[.9,.5,.5,.22],sac:[.9,.6,.5,.16],kaldirim:[1.4,.8,.9,0],parke:[1.4,.7,.8,0],zemin:[1.4,.7,.8,0],pit:[1.4,.4,.4,.05],
 sur:[1.5,.7,.9,0],tas:[1.5,.7,.9,0],tas0:[1.5,.7,.9,0],avlu:[1.6,.6,.8,0],kaplama:[1.5,.6,.7,0],kalas:[1.1,.6,.6,0],
 iz:[1.9,.7,1,0],izkum:[1.9,.5,.9,0],plato:[1.9,.6,1,0],toprak:[1.9,.6,1,0],camur:[1.9,.6,1,0],yolT:[1.9,.6,1,0],karT:[1.5,.35,.5,0]};
const RES={kerb:'kerb'};
// t: pist dosyasındaki doku kaydı. {yz:1 yol | 2 yüzey | 0, a:gölgelendirici sayıları, dosya}
export function kapla(id,t){const ad=typeof t.ad==='string'?t.ad:'',Y=YOL[id];if(t.a||ad==='gok')return{yz:0};
 if(Y&&ad in Y.yol)return{yz:1,a:Y.a,dosya:Y.yol[ad]};
 const b=!ad&&BOY[t.d[1]]||(id==='istanbul'&&/^(beton|blok)$/.test(ad)?BOY[t.d[1]]:0),k=b?b[0]:id==='ciftlik'&&ad==='yol'?'yolT':id==='erzurum'&&(ad==='yol'||ad==='kar')?'karT':id==='baku'&&ad==='bariyer'?'pano':ad;if(YUZ[k])return{yz:2,a:YUZ[k],dosya:b?b[1]:RES[k]};return{yz:0}}
// bir resim: 8 saniyede inmezse vazgeçilir
export const indirResim=ad=>new Promise((ok,no)=>{const m=new Image(),z=setTimeout(()=>{m.onload=m.onerror=null;m.src='';no(Error('süre: '+ad))},8000);m.onload=()=>{clearTimeout(z);ok(m)};m.onerror=()=>{clearTimeout(z);no(Error(ad))};m.src=adres('y/'+ad+'.jpg')});
// ——— gölgelendiriciler. n: çakıl pürüzü (R,G eğim, B taş tonu), kl: çatlak, geniş ton, su yeri. Örnekler dünyaya göre alınır: yol dokusu tekrar etse de üstündeki leke ve çatlak etmez
export const kos=V=>V.replace('varying vec2 vU','uniform highp vec3 uE,uB;varying highp vec3 vW,vP;varying vec2 vU').replace('vU=u*uK;','vU=u*uK;vW=p.xyz*uS+uO-uE;vP=p.xyz*uS+uO-uB;');
const BAS='precision highp float;uniform sampler2D t,s,n,kl;uniform mediump vec4 uF;uniform vec3 uU,uG;uniform vec4 uA,uJ[4];uniform float uN;varying vec2 vU;varying vec3 vC,vW,vP;varying float vF;';
const YOL2=BAS+`void main(){vec3 a=texture2D(t,vU).rgb,D=texture2D(n,vP.xz/2.4).rgb,K=texture2D(kl,vP.xz/24.).rgb;
 float z=length(vW),b=smoothstep(.56,.74,max(a.r,a.g)),l=dot(vC,vec3(.33));vec3 e=vW/z;
 vec3 k=texture2D(kl,vP.zx/72.+.37).rgb,X=dFdx(vW),Y=dFdy(vW),N=normalize(cross(X,Y));if(dot(N,e)>0.)N=-N;float T=((K.g-.5)*.30+(k.g-.5)*.34)*uA.z,q=(1.-K.r)*smoothstep(.40,.60,k.b)*uA.y,W=K.b*.6+k.b*.4;
 float su=smoothstep(.53,.66,W)*step(.01,uA.x)*step(.8,N.y),nm=uA.x*(.55+.45*smoothstep(.36,.56,W));vec2 g=(D.rg-.5)*vec2(2.,-2.)*uA.w*(1.-su*.95);
 vec3 c=a*(1.+T*(1.-b*.6))*(1.+(D.b-.5)*.95*uA.w*(1.-b*.5)*(1.-su*.7))*(1.-q*.55);vec3 M=normalize(N-vec3(g.x,0.,g.y)*.55);
 float sn=max(dot(N,uU),.2);c*=vC*clamp(1.+(dot(M,uU)-dot(N,uU))/sn*.40,.6,1.4);
 float nv=max(dot(-e,M),0.),f=1.-nv;f*=f*f*f*f;vec3 r=reflect(e,M);
 float L=dot(a,vec3(.33)),d=max(dot(r,uU),0.);c=mix(c,uF.rgb*min(1.,l),f*.30*(1.-uA.x));c+=uG*min(1.,1.45-L*1.35)*(pow(d,12.)*.13+pow(d,60.)*.12)*l*(.5+L)*(1.-uA.x*.6);
 if(uA.x>.01){c*=1.-nm*mix(.46-.2*b,.30-.1*b,uN);r=reflect(e,normalize(mix(M,N,.45+.5*su)));r.y=abs(r.y);float w=1.-max(dot(-e,N),0.);w*=w;w*=w*mix(1.,w,.35);float yg=(.03+.97*w)*mix(nm*.42,.80,su);
  vec3 G=texture2D(s,r.xz/(1.+r.y)*.5+.5,mix(3.2,1.2,su)).rgb;
  if(uN>.5){G*=mix(.55,1.,smoothstep(.12,.5,r.y));
   // bariyerdeki neon şeridin yerdeki yansıması: ışın bariyere vardığı yerde şeride ne kadar yakın
NEON
  }
  c=mix(c,G,yg);
  vec2 h=normalize(r.xz+1e-5);for(int i=0;i<4;i++)if(uJ[i].w>0.){vec3 o=uJ[i].xyz-vW;float m=length(o),y=o.y/m-r.y,x=dot(normalize(o.xz),h);c+=vec3(1.,.80,.55)*uJ[i].w*exp((x-1.)*mix(170.,620.,su)-y*y*mix(9.,30.,su))*(nm*.7+su*.4)*min(1.,26./m)*(.16+.60*w);}
 }
 gl_FragColor=vec4(mix(c,uF.rgb,vF),1.);}`;
// orta kalite (telefonların çoğu): iki ek örnek, türev ve üs alma yok. Islak yolda bir de bulanık gökyüzü
const YOL1=BAS+`void main(){vec3 a=texture2D(t,vU).rgb,D=texture2D(n,vP.xz/2.4).rgb,K=texture2D(kl,vP.xz/24.).rgb;float b=smoothstep(.56,.74,a.g);vec2 g=D.rg-.5;
 float x=(D.b-.5)*.95-(g.x*uU.x-g.y*uU.z)*.55;vec3 c=a*vC*((1.+(K.g-.5)*.42*uA.z)*(1.-(1.-K.r)*uA.y*.32));
 if(uA.x>.01){vec3 e=normalize(vW);float su=smoothstep(.53,.66,K.b),nm=uA.x*(.55+.45*smoothstep(.36,.56,K.b)),w=1.+e.y;w*=w;w*=w;c*=(1.+x*uA.w*(1.-b*.5)*(1.-su*.7))*(1.-nm*mix(.42,.28,uN));vec2 h=e.xz+vec2(g.x,-g.y)*(.10-.09*su);vec3 G=texture2D(s,h/(1.-e.y)*.5+.5,2.).rgb*mix(1.,.6,uN);c=mix(c,G,(.03+.97*w)*mix(nm*.42,.8,su));
  if(uN>.5){float q=(.5-abs(vU.x-.5))*22.5;c+=(vU.x>.5?vec3(1.,.20,.66):vec3(.10,.78,1.))*exp(-q*.55)*w*(nm*.3+su*.3);}}
 else c*=1.+x*uA.w*(1.-b*.5);
 gl_FragColor=vec4(mix(c,uF.rgb,vF),1.);}`;
export const YOLF={};
const NEON=`vec3 S=normalize(cross(Y,N)*dFdx(vU.x)+cross(N,X)*dFdy(vU.x));float A=dot(r,S),B=dot(e,S),yn=A>0.?1.-vU.x:vU.x,m=yn*22.5/max(abs(A),.02),y=(m*r.y-.68)/(.16+m*mix(.10,.030,su));c+=(A>0.?uA1:uA0)*exp(-y*y)*(.10+.90*w)*(nm*.45+su*.55)*exp(-m*.045)*.9;
   // cadde boyunca vitrin ve pencere ışıkları: ışının bina yüzüne vardığı yer
   if(w>.012){   vec3 F=normalize(cross(Y,N)*dFdx(vU.y)+cross(N,X)*dFdy(vU.y));m=(yn*22.5+6.5)/max(abs(A),.03);y=m*r.y;vec3 H=texture2D(kl,vec2(vU.y*2.+m*dot(r,F)/22.,(A>0.?.31:.77)+y*.006),1.5).rgb;c+=mix(vec3(1.,.66,.34),vec3(.36,.62,1.),smoothstep(.44,.56,H.b))*smoothstep(.50,.66,H.g)*smoothstep(.2,1.2,y)*smoothstep(mix(26.,15.,su),3.,y)*w*(nm*.42+su*.75)*exp(-m*.018);}`;
YOLF.yol2=YOL2.replace('NEON',NEON).replace('uniform float uN;','uniform float uN;uniform vec3 uA0,uA1;');YOLF.yol1=YOL1;
// bordür, beton, taş, metal, toprak: doku yüzeyin baktığı yöne göre serilir, yakında taneli, uzakta aynı
YOLF.yuz2=BAS+`void main(){vec3 a=texture2D(t,vU).rgb,X=dFdx(vW),Y=dFdy(vW),N=normalize(cross(X,Y));float z=length(vW),l=dot(vC,vec3(.33));vec3 e=vW/z,A=abs(N);if(dot(N,e)>0.)N=-N;
 vec2 q,h;if(A.y>.6){q=vP.xz;h=uU.xz;}else if(A.x>A.z){q=vP.zy;h=uU.zy;}else{q=vP.xy;h=uU.xy;}
 vec3 D=texture2D(n,q/uA.x).rgb,K=texture2D(kl,q/12.).rgb;vec2 g=(D.rg-.5)*vec2(2.,-2.);
 vec3 c=a*(1.+(D.b-.5)*uA.z)*(1.+(K.g-.5)*.55*uA.y);c*=vC*clamp(1.-dot(g,h)*uA.z*.55*step(0.,dot(N,uU)),.5,1.5);
 if(uA.w>.001){vec3 r=reflect(e,N);float f=1.-max(dot(-e,N),0.);f*=f*f;c=mix(c,texture2D(s,r.xz/(1.+abs(r.y))*.5+.5,3.).rgb*min(1.,l),uA.w*(.35+.65*f));c+=uG*pow(max(dot(r,uU),0.),24.)*uA.w*min(1.,l)*.8;}
 gl_FragColor=vec4(mix(c,uF.rgb,vF),1.);}`;
