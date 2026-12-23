(()=>{typeof globalThis>"u"&&(self.globalThis=self);if(!Array.prototype.at){let s=function(t){return t=Math.trunc(t)||0,t<0&&(t+=this.length),this[t]};for(let t of[Array,String,Float32Array,Uint16Array,Uint32Array])Object.defineProperty(t.prototype,"at",{value:s,writable:!0,configurable:!0})}self.queueMicrotask||(self.queueMicrotask=s=>Promise.resolve().then(s));Object.fromEntries||(Object.fromEntries=s=>{let t={};for(let[e,n]of s)t[e]=n;return t});Array.prototype.flat||Object.defineProperty(Array.prototype,"flat",{value:function(){return[].concat(...this)}});Element.prototype.replaceChildren||(Element.prototype.replaceChildren=function(...s){for(;this.firstChild;)this.removeChild(this.firstChild);this.append(...s)});var lr=function(s,t){let i=s,r=oa[t],a=null,o=0,l=null,c=[],u={},f=function(b,y){o=i*4+17,a=(function(w){let S=new Array(w);for(let R=0;R<w;R+=1){S[R]=new Array(w);for(let P=0;P<w;P+=1)S[R][P]=null}return S})(o),h(0,0),h(o-7,0),h(0,o-7),x(),p(),m(b,y),i>=7&&g(b),l==null&&(l=M(i,r,c)),v(l,y)},h=function(b,y){for(let w=-1;w<=7;w+=1)if(!(b+w<=-1||o<=b+w))for(let S=-1;S<=7;S+=1)y+S<=-1||o<=y+S||(0<=w&&w<=6&&(S==0||S==6)||0<=S&&S<=6&&(w==0||w==6)||2<=w&&w<=4&&2<=S&&S<=4?a[b+w][y+S]=!0:a[b+w][y+S]=!1)},d=function(){let b=0,y=0;for(let w=0;w<8;w+=1){f(!0,w);let S=gs.getLostPoint(u);(w==0||b>S)&&(b=S,y=w)}return y},p=function(){for(let b=8;b<o-8;b+=1)a[b][6]==null&&(a[b][6]=b%2==0);for(let b=8;b<o-8;b+=1)a[6][b]==null&&(a[6][b]=b%2==0)},x=function(){let b=gs.getPatternPosition(i);for(let y=0;y<b.length;y+=1)for(let w=0;w<b.length;w+=1){let S=b[y],R=b[w];if(a[S][R]==null)for(let P=-2;P<=2;P+=1)for(let A=-2;A<=2;A+=1)P==-2||P==2||A==-2||A==2||P==0&&A==0?a[S+P][R+A]=!0:a[S+P][R+A]=!1}},g=function(b){let y=gs.getBCHTypeNumber(i);for(let w=0;w<18;w+=1){let S=!b&&(y>>w&1)==1;a[Math.floor(w/3)][w%3+o-8-3]=S}for(let w=0;w<18;w+=1){let S=!b&&(y>>w&1)==1;a[w%3+o-8-3][Math.floor(w/3)]=S}},m=function(b,y){let w=r<<3|y,S=gs.getBCHTypeInfo(w);for(let R=0;R<15;R+=1){let P=!b&&(S>>R&1)==1;R<6?a[R][8]=P:R<8?a[R+1][8]=P:a[o-15+R][8]=P}for(let R=0;R<15;R+=1){let P=!b&&(S>>R&1)==1;R<8?a[8][o-R-1]=P:R<9?a[8][15-R-1+1]=P:a[8][15-R-1]=P}a[o-8][8]=!b},v=function(b,y){let w=-1,S=o-1,R=7,P=0,A=gs.getMaskFunction(y);for(let L=o-1;L>0;L-=2)for(L==6&&(L-=1);;){for(let N=0;N<2;N+=1)if(a[S][L-N]==null){let z=!1;P<b.length&&(z=(b[P]>>>R&1)==1),A(S,L-N)&&(z=!z),a[S][L-N]=z,R-=1,R==-1&&(P+=1,R=7)}if(S+=w,S<0||o<=S){S-=w,w=-w;break}}},_=function(b,y){let w=0,S=0,R=0,P=new Array(y.length),A=new Array(y.length);for(let D=0;D<y.length;D+=1){let U=y[D].dataCount,O=y[D].totalCount-U;S=Math.max(S,U),R=Math.max(R,O),P[D]=new Array(U);for(let xt=0;xt<P[D].length;xt+=1)P[D][xt]=255&b.getBuffer()[xt+w];w+=U;let X=gs.getErrorCorrectPolynomial(O),ft=la(P[D],X.getLength()-1).mod(X);A[D]=new Array(X.getLength()-1);for(let xt=0;xt<A[D].length;xt+=1){let Q=xt+ft.getLength()-A[D].length;A[D][xt]=Q>=0?ft.getAt(Q):0}}let L=0;for(let D=0;D<y.length;D+=1)L+=y[D].totalCount;let N=new Array(L),z=0;for(let D=0;D<S;D+=1)for(let U=0;U<y.length;U+=1)D<P[U].length&&(N[z]=P[U][D],z+=1);for(let D=0;D<R;D+=1)for(let U=0;U<y.length;U+=1)D<A[U].length&&(N[z]=A[U][D],z+=1);return N},M=function(b,y,w){let S=Df.getRSBlocks(b,y),R=kf();for(let A=0;A<w.length;A+=1){let L=w[A];R.put(L.getMode(),4),R.put(L.getLength(),gs.getLengthInBits(L.getMode(),b)),L.write(R)}let P=0;for(let A=0;A<S.length;A+=1)P+=S[A].dataCount;if(R.getLengthInBits()>P*8)throw"code length overflow. ("+R.getLengthInBits()+">"+P*8+")";for(R.getLengthInBits()+4<=P*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=P*8||(R.put(236,8),R.getLengthInBits()>=P*8));)R.put(17,8);return _(R,S)};u.addData=function(b,y){y=y||"Byte";let w=null;switch(y){case"Numeric":w=Bm(b);break;case"Alphanumeric":w=Gm(b);break;case"Byte":w=Vm(b);break;case"Kanji":w=Hm(b);break;default:throw"mode:"+y}c.push(w),l=null},u.isDark=function(b,y){if(b<0||o<=b||y<0||o<=y)throw b+","+y;return a[b][y]},u.getModuleCount=function(){return o},u.make=function(){if(i<1){let b=1;for(;b<40;b++){let y=Df.getRSBlocks(b,r),w=kf();for(let R=0;R<c.length;R++){let P=c[R];w.put(P.getMode(),4),w.put(P.getLength(),gs.getLengthInBits(P.getMode(),b)),P.write(w)}let S=0;for(let R=0;R<y.length;R++)S+=y[R].dataCount;if(w.getLengthInBits()<=S*8)break}i=b}f(!1,d())},u.createTableTag=function(b,y){b=b||2,y=typeof y>"u"?b*4:y;let w="";w+='<table style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: "+y+"px;",w+='">',w+="<tbody>";for(let S=0;S<u.getModuleCount();S+=1){w+="<tr>";for(let R=0;R<u.getModuleCount();R+=1)w+='<td style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: 0px;",w+=" width: "+b+"px;",w+=" height: "+b+"px;",w+=" background-color: ",w+=u.isDark(S,R)?"#000000":"#ffffff",w+=";",w+='"/>';w+="</tr>"}return w+="</tbody>",w+="</table>",w},u.createSvgTag=function(b,y,w,S){let R={};typeof arguments[0]=="object"&&(R=arguments[0],b=R.cellSize,y=R.margin,w=R.alt,S=R.title),b=b||2,y=typeof y>"u"?b*4:y,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let P=u.getModuleCount()*b+y*2,A,L,N,z,D="",U;for(U="l"+b+",0 0,"+b+" -"+b+",0 0,-"+b+"z ",D+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',D+=R.scalable?"":' width="'+P+'px" height="'+P+'px"',D+=' viewBox="0 0 '+P+" "+P+'" ',D+=' preserveAspectRatio="xMinYMin meet"',D+=S.text||w.text?' role="img" aria-labelledby="'+E([S.id,w.id].join(" ").trim())+'"':"",D+=">",D+=S.text?'<title id="'+E(S.id)+'">'+E(S.text)+"</title>":"",D+=w.text?'<description id="'+E(w.id)+'">'+E(w.text)+"</description>":"",D+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',D+='<path d="',N=0;N<u.getModuleCount();N+=1)for(z=N*b+y,A=0;A<u.getModuleCount();A+=1)u.isDark(N,A)&&(L=A*b+y,D+="M"+L+","+z+U);return D+='" stroke="transparent" fill="black"/>',D+="</svg>",D},u.createDataURL=function(b,y){b=b||2,y=typeof y>"u"?b*4:y;let w=u.getModuleCount()*b+y*2,S=y,R=w-y;return Km(w,w,function(P,A){if(S<=P&&P<R&&S<=A&&A<R){let L=Math.floor((P-S)/b),N=Math.floor((A-S)/b);return u.isDark(N,L)?0:1}else return 1})},u.createImgTag=function(b,y,w){b=b||2,y=typeof y>"u"?b*4:y;let S=u.getModuleCount()*b+y*2,R="";return R+="<img",R+=' src="',R+=u.createDataURL(b,y),R+='"',R+=' width="',R+=S,R+='"',R+=' height="',R+=S,R+='"',w&&(R+=' alt="',R+=E(w),R+='"'),R+="/>",R};let E=function(b){let y="";for(let w=0;w<b.length;w+=1){let S=b.charAt(w);switch(S){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=S;break}}return y},T=function(b){b=typeof b>"u"?2:b;let w=u.getModuleCount()*1+b*2,S=b,R=w-b,P,A,L,N,z,D={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},U={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},O="";for(P=0;P<w;P+=2){for(L=Math.floor((P-S)/1),N=Math.floor((P+1-S)/1),A=0;A<w;A+=1)z="\u2588",S<=A&&A<R&&S<=P&&P<R&&u.isDark(L,Math.floor((A-S)/1))&&(z=" "),S<=A&&A<R&&S<=P+1&&P+1<R&&u.isDark(N,Math.floor((A-S)/1))?z+=" ":z+="\u2588",O+=b<1&&P+1>=R?U[z]:D[z];O+=`
`}return w%2&&b>0?O.substring(0,O.length-w-1)+Array(w+1).join("\u2580"):O.substring(0,O.length-1)};return u.createASCII=function(b,y){if(b=b||1,b<2)return T(y);b-=1,y=typeof y>"u"?b*2:y;let w=u.getModuleCount()*b+y*2,S=y,R=w-y,P,A,L,N,z=Array(b+1).join("\u2588\u2588"),D=Array(b+1).join("  "),U="",O="";for(P=0;P<w;P+=1){for(L=Math.floor((P-S)/b),O="",A=0;A<w;A+=1)N=1,S<=A&&A<R&&S<=P&&P<R&&u.isDark(L,Math.floor((A-S)/b))&&(N=0),O+=N?z:D;for(L=0;L<b;L+=1)U+=O+`
`}return U.substring(0,U.length-1)},u.renderTo2dContext=function(b,y){y=y||2;let w=u.getModuleCount();for(let S=0;S<w;S++)for(let R=0;R<w;R++)b.fillStyle=u.isDark(S,R)?"black":"white",b.fillRect(R*y,S*y,y,y)},u};lr.stringToBytes=function(s){let t=[];for(let e=0;e<s.length;e+=1){let n=s.charCodeAt(e);t.push(n&255)}return t};lr.createStringToBytes=function(s,t){let e=(function(){let i=qm(s),r=function(){let l=i.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=i.read();if(l==-1)break;let c=r(),u=r(),f=r(),h=String.fromCharCode(l<<8|c),d=u<<8|f;o[h]=d,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(i){let r=[];for(let a=0;a<i.length;a+=1){let o=i.charCodeAt(a);if(o<128)r.push(o);else{let l=e[i.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var kn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},oa={L:1,M:0,Q:3,H:2},ms={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},gs=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,i={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return i.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},i.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},i.getPatternPosition=function(a){return s[a-1]},i.getMaskFunction=function(a){switch(a){case ms.PATTERN000:return function(o,l){return(o+l)%2==0};case ms.PATTERN001:return function(o,l){return o%2==0};case ms.PATTERN010:return function(o,l){return l%3==0};case ms.PATTERN011:return function(o,l){return(o+l)%3==0};case ms.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case ms.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case ms.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case ms.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},i.getErrorCorrectPolynomial=function(a){let o=la([1],0);for(let l=0;l<a;l+=1)o=o.multiply(la([1,bs.gexp(l)],0));return o},i.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case kn.MODE_NUMBER:return 10;case kn.MODE_ALPHA_NUM:return 9;case kn.MODE_8BIT_BYTE:return 8;case kn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case kn.MODE_NUMBER:return 12;case kn.MODE_ALPHA_NUM:return 11;case kn.MODE_8BIT_BYTE:return 16;case kn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case kn.MODE_NUMBER:return 14;case kn.MODE_ALPHA_NUM:return 13;case kn.MODE_8BIT_BYTE:return 16;case kn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},i.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let h=0;h<o;h+=1){let d=0,p=a.isDark(f,h);for(let x=-1;x<=1;x+=1)if(!(f+x<0||o<=f+x))for(let g=-1;g<=1;g+=1)h+g<0||o<=h+g||x==0&&g==0||p==a.isDark(f+x,h+g)&&(d+=1);d>5&&(l+=3+d-5)}for(let f=0;f<o-1;f+=1)for(let h=0;h<o-1;h+=1){let d=0;a.isDark(f,h)&&(d+=1),a.isDark(f+1,h)&&(d+=1),a.isDark(f,h+1)&&(d+=1),a.isDark(f+1,h+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let h=0;h<o-6;h+=1)a.isDark(f,h)&&!a.isDark(f,h+1)&&a.isDark(f,h+2)&&a.isDark(f,h+3)&&a.isDark(f,h+4)&&!a.isDark(f,h+5)&&a.isDark(f,h+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let h=0;h<o-6;h+=1)a.isDark(h,f)&&!a.isDark(h+1,f)&&a.isDark(h+2,f)&&a.isDark(h+3,f)&&a.isDark(h+4,f)&&!a.isDark(h+5,f)&&a.isDark(h+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let h=0;h<o;h+=1)a.isDark(h,f)&&(c+=1);let u=Math.abs(100*c/o/o-50)/5;return l+=u*10,l},i})(),bs=(function(){let s=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)s[n]=1<<n;for(let n=8;n<256;n+=1)s[n]=s[n-4]^s[n-5]^s[n-6]^s[n-8];for(let n=0;n<255;n+=1)t[s[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return s[n]},e})(),la=function(s,t){if(typeof s.length>"u")throw s.length+"/"+t;let e=(function(){let i=0;for(;i<s.length&&s[i]==0;)i+=1;let r=new Array(s.length-i+t);for(let a=0;a<s.length-i;a+=1)r[a]=s[a+i];return r})(),n={};return n.getAt=function(i){return e[i]},n.getLength=function(){return e.length},n.multiply=function(i){let r=new Array(n.getLength()+i.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<i.getLength();o+=1)r[a+o]^=bs.gexp(bs.glog(n.getAt(a))+bs.glog(i.getAt(o)));return la(r,0)},n.mod=function(i){if(n.getLength()-i.getLength()<0)return n;let r=bs.glog(n.getAt(0))-bs.glog(i.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<i.getLength();o+=1)a[o]^=bs.gexp(bs.glog(i.getAt(o))+r);return la(a,0).mod(i)},n},Df=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(i,r){let a={};return a.totalCount=i,a.dataCount=r,a},e={},n=function(i,r){switch(r){case oa.L:return s[(i-1)*4+0];case oa.M:return s[(i-1)*4+1];case oa.Q:return s[(i-1)*4+2];case oa.H:return s[(i-1)*4+3];default:return}};return e.getRSBlocks=function(i,r){let a=n(i,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+i+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let u=a[c*3+0],f=a[c*3+1],h=a[c*3+2];for(let d=0;d<u;d+=1)l.push(t(f,h))}return l},e})(),kf=function(){let s=[],t=0,e={};return e.getBuffer=function(){return s},e.getAt=function(n){let i=Math.floor(n/8);return(s[i]>>>7-n%8&1)==1},e.put=function(n,i){for(let r=0;r<i;r+=1)e.putBit((n>>>i-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let i=Math.floor(t/8);s.length<=i&&s.push(0),n&&(s[i]|=128>>>t%8),t+=1},e},Bm=function(s){let t=kn.MODE_NUMBER,e=s,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(i(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(i(o.substring(l,l+1)),4):o.length-l==2&&a.put(i(o.substring(l,l+2)),7))};let i=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},Gm=function(s){let t=kn.MODE_ALPHA_NUM,e=s,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(i(a.charAt(o))*45+i(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(i(a.charAt(o)),6)};let i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Vm=function(s){let t=kn.MODE_8BIT_BYTE,e=s,n=lr.stringToBytes(s),i={};return i.getMode=function(){return t},i.getLength=function(r){return n.length},i.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},i},Hm=function(s){let t=kn.MODE_KANJI,e=s,n=lr.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let i=n(s),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(i.length/2)},r.write=function(a){let o=i,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Nf=function(){let s=[],t={};return t.writeByte=function(e){s.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,i){n=n||0,i=i||e.length;for(let r=0;r<i;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return s},t.toString=function(){let e="";e+="[";for(let n=0;n<s.length;n+=1)n>0&&(e+=","),e+=s[n];return e+="]",e},t},Wm=function(){let s=0,t=0,e=0,n="",i={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return i.writeByte=function(o){for(s=s<<8|o&255,t+=8,e+=1;t>=6;)r(s>>>t-6),t-=6},i.flush=function(){if(t>0&&(r(s<<6-t),s=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},i.toString=function(){return n},i},qm=function(s){let t=s,e=0,n=0,i=0,r={};r.read=function(){for(;i<8;){if(e>=t.length){if(i==0)return-1;throw"unexpected end of file./"+i}let l=t.charAt(e);if(e+=1,l=="=")return i=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),i+=6}let o=n>>>i-8&255;return i-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},Xm=function(s,t){let e=s,n=t,i=new Array(s*t),r={};r.setPixel=function(c,u,f){i[u*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let u=2,f=o(u);c.writeByte(u);let h=0;for(;f.length-h>255;)c.writeByte(255),c.writeBytes(f,h,255),h+=255;c.writeByte(f.length-h),c.writeBytes(f,h,f.length-h),c.writeByte(0),c.writeString(";")};let a=function(c){let u=c,f=0,h=0,d={};return d.write=function(p,x){if(p>>>x)throw"length over";for(;f+x>=8;)u.writeByte(255&(p<<f|h)),x-=8-f,p>>>=8-f,h=0,f=0;h=p<<f|h,f=f+x},d.flush=function(){f>0&&u.writeByte(h)},d},o=function(c){let u=1<<c,f=(1<<c)+1,h=c+1,d=l();for(let v=0;v<u;v+=1)d.add(String.fromCharCode(v));d.add(String.fromCharCode(u)),d.add(String.fromCharCode(f));let p=Nf(),x=a(p);x.write(u,h);let g=0,m=String.fromCharCode(i[g]);for(g+=1;g<i.length;){let v=String.fromCharCode(i[g]);g+=1,d.contains(m+v)?m=m+v:(x.write(d.indexOf(m),h),d.size()<4095&&(d.size()==1<<h&&(h+=1),d.add(m+v)),m=v)}return x.write(d.indexOf(m),h),x.write(f,h),x.flush(),p.toByteArray()},l=function(){let c={},u=0,f={};return f.add=function(h){if(f.contains(h))throw"dup key:"+h;c[h]=u,u+=1},f.size=function(){return u},f.indexOf=function(h){return c[h]},f.contains=function(h){return typeof c[h]<"u"},f};return r},Km=function(s,t,e){let n=Xm(s,t);for(let o=0;o<t;o+=1)for(let l=0;l<s;l+=1)n.setPixel(l,o,e(l,o));let i=Nf();n.write(i);let r=Wm(),a=i.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Uf=lr,by=lr.stringToBytes;var md=0,Bh=1,gd=2;var Es=1,bd=2,Or=3,Wn=0,Cn=1,Se=2,ls=0,Br=1,Pn=2,Gh=3,Vh=4,Gr=5;var Xs=100,xd=101,vd=102,yd=103,_d=104,Md=200,Vr=201,Sd=202,wd=203,Hh=204,Ks=205,Td=206,Ad=207,Ed=208,Rd=209,Cd=210,Pd=211,Id=212,Ld=213,Dd=214,Ko=0,jo=1,Yo=2,Tr=3,Jo=4,Zo=5,$o=6,Qo=7,Tl=0,kd=1,Nd=2,ei=0,Wh=1,qh=2,Xh=3,Hr=4,Kh=5,jh=6,Yh=7;var Jh=300,cs=301,Rs=302,Ua=303,Fa=304,ns=1e3,Pi=1001,tl=1002,Qe=1003,Al=1004;var Zh=1005;var gn=1006,Ud=1007;var hs=1008;var Yn=1009,$h=1010,Qh=1011,Wr=1012,El=1013,yi=1014,qn=1015,on=1016,Rl=1017,Cl=1018,js=1020,tu=35902,eu=35899,nu=1021,iu=1022,_i=1023,Ii=1026,Fi=1027,Pl=1028,Il=1029,Cs=1030,Ll=1031;var Dl=1033,za=33776,Oa=33777,Ba=33778,Ga=33779,kl=35840,Nl=35841,Ul=35842,Fl=35843,zl=36196,Ol=37492,Bl=37496,Gl=37488,Vl=37489,Va=37490,Hl=37491,Wl=37808,ql=37809,Xl=37810,Kl=37811,jl=37812,Yl=37813,Jl=37814,Zl=37815,$l=37816,Ql=37817,tc=37818,ec=37819,nc=37820,ic=37821,sc=36492,rc=36494,ac=36495,oc=36283,lc=36284,Ha=36285,cc=36286;var ma=2300,el=2301,Wo=2302,Lh=2303,Dh=2400,kh=2401,Nh=2402;var Fd=3200;var Wa=0,zd=1,ni="",Mn="srgb",ga="srgb-linear",ba="linear",ke="srgb";var qo=7680;var Od=519,Bd=512,Gd=513,Vd=514,su=515,Hd=516,Wd=517,ru=518,au=519,qd=35044,Ys=35048;var ou="300 es",ri=2e3,Ar=2001;function jm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Ym={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ym.Float16Array=Float16Array);function Jm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xd(){let s=Er("canvas");return s.style.display="block",s}var Ff={},Rr=null;function lu(...s){let t="THREE."+s.shift();Rr?Rr("log",t,...s):console.log(t,...s)}function Kd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ne(...s){s=Kd(s);let t="THREE."+s.shift();if(Rr)Rr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ee(...s){s=Kd(s);let t="THREE."+s.shift();if(Rr)Rr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ai(...s){let t=s.join(" ");t in Ff||(Ff[t]=!0,ne(...s))}function jd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yd={[Ko]:Ko,[Yo]:$o,[Jo]:Jo,[Tr]:Zo,[jo]:jo,[$o]:Yo,[Qo]:Qo,[Zo]:Tr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rh=Math.PI/180,nl=180/Math.PI;function qa(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function be(s,t,e){return Math.max(t,Math.min(e,s))}function Zm(s,t){return(s%t+t)%t}function ah(s,t,e){return(1-e)*s+e*t}function hc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function cu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $m(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Qm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var mu=class mu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mu.prototype.isVector2=!0;var Kt=mu,Di=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==h||c!==d||u!==p){let g=l*h+c*d+u*p+f*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);m=Math.sin(m*v)/_,o=Math.sin(o*v)/_,l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+x*o}else{l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-o*d,t[e+2]=c*p+u*d+o*h-l*f,t[e+3]=u*p-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),f=o(r/2),h=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gu=class gu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=i+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gu.prototype.isVector3=!0;var q=gu,oh=new q,zf=new Di,bu=class bu{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],_=i[4],M=i[7],E=i[2],T=i[5],b=i[8];return r[0]=a*x+o*v+l*E,r[3]=a*g+o*_+l*T,r[6]=a*m+o*M+l*b,r[1]=c*x+u*v+f*E,r[4]=c*g+u*_+f*T,r[7]=c*m+u*M+f*b,r[2]=h*x+d*v+p*E,r[5]=h*g+d*_+p*T,r[8]=h*m+d*M+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,p=e*f+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(i*c-u*n)*x,t[2]=(o*n-i*a)*x,t[3]=h*x,t[4]=(u*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(t,e)),this}rotate(t){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bu.prototype.isMatrix3=!0;var re=bu,lh=new re,Of=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t0(){let s={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(i.r=wr(i.r),i.g=wr(i.g),i.b=wr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ni?ba:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ga]:{primaries:t,whitePoint:n,transfer:ba,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),s}var Te=t0();function es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var cr,il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cr===void 0&&(cr=Er("canvas")),cr.width=t.width,cr.height=t.height;let i=cr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e0=0,Cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=qa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ch(i[a].image)):r.push(ch(i[a]))}else r=ch(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ch(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?il.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var n0=0,hh=new q,Fn=class s extends Li{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Pi,i=Pi,r=gn,a=hs,o=_i,l=Yn,c=s.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=qa(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Jh;Fn.DEFAULT_ANISOTROPY=1;var xu=class xu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(d+1)/2,E=(m+1)/2,T=(u+h)/4,b=(f+x)/4,y=(p+g)/4;return _>M&&_>E?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=T/n,r=b/n):M>E?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=y/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=b/r,i=y/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xu.prototype.isVector4=!0;var Ne=xu,sl=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xa=class extends Fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends Fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wl=class wl{constructor(t,e,n,i,r,a,o,l,c,u,f,h,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,f,h,d,p,x,g)}set(t,e,n,i,r,a,o,l,c,u,f,h,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),a=1/hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-h*f,e[8]=p*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-x*f}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=a*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i0,t,s0)}lookAt(t,e,n){let i=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),xs.crossVectors(n,$n),xs.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),xs.crossVectors(n,$n)),xs.normalize(),bo.crossVectors($n,xs),i[0]=xs.x,i[4]=bo.x,i[8]=$n.x,i[1]=xs.y,i[5]=bo.y,i[9]=$n.y,i[2]=xs.z,i[6]=bo.z,i[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],_=n[7],M=n[11],E=n[15],T=i[0],b=i[4],y=i[8],w=i[12],S=i[1],R=i[5],P=i[9],A=i[13],L=i[2],N=i[6],z=i[10],D=i[14],U=i[3],O=i[7],X=i[11],ht=i[15];return r[0]=a*T+o*S+l*L+c*U,r[4]=a*b+o*R+l*N+c*O,r[8]=a*y+o*P+l*z+c*X,r[12]=a*w+o*A+l*D+c*ht,r[1]=u*T+f*S+h*L+d*U,r[5]=u*b+f*R+h*N+d*O,r[9]=u*y+f*P+h*z+d*X,r[13]=u*w+f*A+h*D+d*ht,r[2]=p*T+x*S+g*L+m*U,r[6]=p*b+x*R+g*N+m*O,r[10]=p*y+x*P+g*z+m*X,r[14]=p*w+x*A+g*D+m*ht,r[3]=v*T+_*S+M*L+E*U,r[7]=v*b+_*R+M*N+E*O,r[11]=v*y+_*P+M*z+E*X,r[15]=v*w+_*A+M*D+E*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*d-c*h,_=o*d-c*f,M=o*h-l*f,E=a*d-c*u,T=a*h-l*u,b=a*f-o*u;return e*(x*v-g*_+m*M)-n*(p*v-g*E+m*T)+i*(p*_-x*E+m*b)-r*(p*M-x*T+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-n*a,_=e*l-i*a,M=e*c-r*a,E=n*l-i*o,T=n*c-r*o,b=i*c-r*l,y=u*x-f*p,w=u*g-h*p,S=u*m-d*p,R=f*g-h*x,P=f*m-d*x,A=h*m-d*g,L=v*A-_*P+M*R+E*S-T*w+b*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return t[0]=(o*A-l*P+c*R)*N,t[1]=(i*P-n*A-r*R)*N,t[2]=(x*b-g*T+m*E)*N,t[3]=(h*T-f*b-d*E)*N,t[4]=(l*S-a*A-c*w)*N,t[5]=(e*A-i*S+r*w)*N,t[6]=(g*M-p*b-m*_)*N,t[7]=(u*b-h*M+d*_)*N,t[8]=(a*P-o*S+c*y)*N,t[9]=(n*S-e*P-r*y)*N,t[10]=(p*T-x*M+m*v)*N,t[11]=(f*M-u*T-d*v)*N,t[12]=(o*w-a*R-l*y)*N,t[13]=(e*R-n*w+i*y)*N,t[14]=(x*_-p*E-g*v)*N,t[15]=(u*E-f*_+h*v)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,p=r*f,x=a*u,g=a*f,m=o*f,v=l*c,_=l*u,M=l*f,E=n.x,T=n.y,b=n.z;return i[0]=(1-(x+m))*E,i[1]=(d+M)*E,i[2]=(p-_)*E,i[3]=0,i[4]=(d-M)*T,i[5]=(1-(h+m))*T,i[6]=(g+v)*T,i[7]=0,i[8]=(p+_)*b,i[9]=(g-v)*b,i[10]=(1-(h+x))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hr.set(i[0],i[1],i[2]).length(),o=hr.set(i[4],i[5],i[6]).length(),l=hr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,u=1/o,f=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,e.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ar)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ri,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-i),h=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ri)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ar)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wl.prototype.isMatrix4=!0;var Me=wl,hr=new q,pi=new Me,i0=new q(0,0,0),s0=new q(1,1,1),xs=new q,bo=new q,$n=new q,Gf=new Me,Vf=new Di,oi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r0=0,Hf=new q,ur=new Di,Ji=new Me,xo=new q,ca=new q,a0=new q,o0=new Di,Wf=new q(1,0,0),qf=new q(0,1,0),Xf=new q(0,0,1),Kf={type:"added"},l0={type:"removed"},fr={type:"childadded",child:null},uh={type:"childremoved",child:null},fh=!0,dh=!0,Oe=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new q,e=new oi,n=new Di,i=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new re}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=fh,this.matrixWorldAutoUpdate=dh,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Wf,t)}rotateY(t){return this.rotateOnAxis(qf,t)}rotateZ(t){return this.rotateOnAxis(Xf,t)}translateOnAxis(t,e){return Hf.copy(t).applyQuaternion(this.quaternion),this.position.add(Hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wf,t)}translateY(t){return this.translateOnAxis(qf,t)}translateZ(t){return this.translateOnAxis(Xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xo.copy(t):xo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ca,xo,this.up):Ji.lookAt(xo,ca,this.up),this.quaternion.setFromRotationMatrix(Ji),i&&(Ji.extractRotation(i.matrixWorld),ur.setFromRotationMatrix(Ji),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kf),fr.child=t,this.dispatchEvent(fr),fr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l0),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kf),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,t,a0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,o0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh=t}};Oe.DEFAULT_UP=new q(0,1,0);var En=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},zs={h:0,s:0,l:0};function ph(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Te.workingColorSpace){if(t=Zm(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ph(a,r,t+1/3),this.g=ph(a,r,t),this.b=ph(a,r,t-1/3)}return Te.colorSpaceToWorking(this,i),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Te.workingToColorSpace(Un.copy(this),t),Math.round(be(Un.r*255,0,255))*65536+Math.round(be(Un.g*255,0,255))*256+Math.round(be(Un.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Un.copy(this),e);let n=Un.r,i=Un.g,r=Un.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=Mn){Te.workingToColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,i=Un.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(zs),mi.s===0&&(mi.h=zs.h),zs.s===0&&(zs.h=mi.h);let n=ah(mi.h,zs.h,e),i=ah(mi.s,zs.s,e),r=ah(mi.l,zs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new kt;kt.NAMES=Jd;var ya=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},_a=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},is=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new q,Zi=new q,mh=new q,$i=new q,dr=new q,pr=new q,jf=new q,gh=new q,bh=new q,xh=new q,vh=new Ne,yh=new Ne,_h=new Ne,Ma=class s{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gi.subVectors(t,e),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gi.subVectors(i,e),Zi.subVectors(n,e),mh.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(Zi),l=gi.dot(mh),c=Zi.dot(Zi),u=Zi.dot(mh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return vh.setScalar(0),yh.setScalar(0),_h.setScalar(0),vh.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,n),_h.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(vh,r.x),a.addScaledVector(yh,r.y),a.addScaledVector(_h,r.z),a}static isFrontFacing(t,e,n,i){return gi.subVectors(n,e),Zi.subVectors(t,e),gi.cross(Zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),gi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;dr.subVectors(i,n),pr.subVectors(r,n),gh.subVectors(t,n);let l=dr.dot(gh),c=pr.dot(gh);if(l<=0&&c<=0)return e.copy(n);bh.subVectors(t,i);let u=dr.dot(bh),f=pr.dot(bh);if(u>=0&&f<=u)return e.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(dr,a);xh.subVectors(t,r);let d=dr.dot(xh),p=pr.dot(xh);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(pr,o);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return jf.subVectors(r,i),o=(f-u)/(f-u+(d-p)),e.copy(i).addScaledVector(jf,o);let m=1/(g+x+h);return a=x*m,o=h*m,e.copy(n).addScaledVector(dr,a).addScaledVector(pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ki=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ha),yo.subVectors(this.max,ha),mr.subVectors(t.a,ha),gr.subVectors(t.b,ha),br.subVectors(t.c,ha),!Mh(h0,mr,gr,br,yo)))return!1;vs.subVectors(gr,mr),ys.subVectors(br,gr),Os.subVectors(mr,br);let e=[0,-vs.z,vs.y,0,-ys.z,ys.y,0,-Os.z,Os.y,vs.z,0,-vs.x,ys.z,0,-ys.x,Os.z,0,-Os.x,-vs.y,vs.x,0,-ys.y,ys.x,0,-Os.y,Os.x,0];return Mh(e,mr,gr,br,yo)?(_o.crossVectors(vs,ys),e=[_o.x,_o.y,_o.z],Mh(e,mr,gr,br,yo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new q,new q,new q,new q,new q,new q,new q,new q],bi=new q,vo=new ki,mr=new q,gr=new q,br=new q,vs=new q,ys=new q,Os=new q,ha=new q,yo=new q,_o=new q,Bs=new q,h0=[1,0,0,0,1,0,0,0,1];function Mh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Bs.fromArray(s,r);let o=i.x*Math.abs(Bs.x)+i.y*Math.abs(Bs.y)+i.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),u=n.dot(Bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var un=new q,Mo=new Kt,u0=0,We=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qd,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$m(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qm(t,this.array)}};var Ir=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},f0=new ki,ua=new q,Sh=new q,Ms=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):f0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let e=ua.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ua,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(Sh)),this.expandByPoint(ua.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},d0=0,si=new Me,wh=new Oe,xr=new q,Qn=new ki,fa=new ki,Ri=new q,So=new q,wo=new q,Be=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jm(t)?Lr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(So.addVectors(this.boundingBox.min,Qn.min),wo.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(So),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(So.addVectors(Qn.min,fa.min),wo.addVectors(Qn.max,fa.max),Qn.expandByPoint(So),Qn.expandByPoint(wo)):(Qn.expandByPoint(fa.min),Qn.expandByPoint(fa.max))}Qn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ri.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ri.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(t,c),Ri.add(xr)),i=Math.max(i,n.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new q,l[w]=new q;let u=new q,f=new q,h=new q,d=new Kt,p=new Kt,x=new Kt,g=new q,m=new q;function v(w,S,R){c[w]=c[S]=c[R]=1,u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,S),h.fromBufferAttribute(n,R),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),x.fromBufferAttribute(r,R),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(P),o[w].add(g),o[S].add(g),o[R].add(g),l[w].add(m),l[S].add(m),l[R].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let w=0,S=_.length;w<S;++w){let R=_[w],P=R.start,A=R.count;for(let L=P,N=Math.min(t.count,P+A);L<N;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new q,E=new q,T=new q,b=new q;function y(w){T.fromBufferAttribute(i,w),b.copy(T);let S=o[w];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(b.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(b,M).normalize()),E.crossVectors(b,S);let P=E.dot(l[w])<0?-1:1;a.setXYZW(w,M.x,M.y,M.z,P)}for(let w=0,S=n.count;w<S;++w)c[w]&&y(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new q,r=new q,a=new q,o=new q,l=new q,c=new q,u=new q,f=new q;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ri.fromBufferAttribute(t,e),Ri.normalize(),t.setXYZ(e,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new We(h,u,f)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Th=new q,p0=new q,m0=new re,xi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Th.subVectors(n,e).cross(p0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Th),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||m0.getNormalMatrix(t),i=this.coplanarPoint(Th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},g0=0,ss=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=qa(),this.name="",this.type="Material",this.blending=Br,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Ks,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var To=new q,Yf=new q,Sa=class extends Oe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){To.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(To);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){To.setFromMatrixPosition(t.matrixWorld),Yf.setFromMatrixPosition(this.matrixWorld);let n=To.distanceTo(Yf)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},ts=new q,Ah=new q,Ao=new q,Eo=new q,al=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ah.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Eo.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ao),o=Eo.dot(this.direction),l=-Eo.dot(Ao),c=Eo.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ah).addScaledVector(Ao,h),d}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),i=ts.dot(ts)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,_=n.z-a.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(u),b,y,w,S,R,P,A,L,N,z,D,U;if(M>=E&&M>=T?(w=l,P=f,N=p,U=m,l>=0?(b=c,y=u,S=h,R=d,A=x,L=g,z=v,D=_):(b=u,y=c,S=d,R=h,A=g,L=x,z=_,D=v)):E>=T?(w=c,P=h,N=x,U=v,c>=0?(b=u,y=l,S=d,R=f,A=g,L=p,z=_,D=m):(b=l,y=u,S=f,R=d,A=p,L=g,z=m,D=_)):(w=u,P=d,N=g,U=_,u>=0?(b=l,y=c,S=f,R=h,A=p,L=x,z=m,D=v):(b=c,y=l,S=h,R=f,A=x,L=p,z=v,D=m)),w===0)return null;let O=b/w,X=y/w,ht=1/w,ft=S-O*P,xt=R-X*P,Q=A-O*N,vt=L-X*N,yt=z-O*U,At=D-X*U,ut=yt*vt-At*Q,B=ft*At-xt*yt,tt=Q*xt-vt*ft;if(i){if(ut<0||B<0||tt<0)return null}else if((ut<0||B<0||tt<0)&&(ut>0||B>0||tt>0))return null;let j=ut+B+tt;if(j===0)return null;let H=ht*(ut*P+B*N+tt*U);return(j>0?H<0:H>0)?null:this.at(H/j,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jf=new Me,Gs=new al,Ro=new Ms,Zf=new q,Co=new q,Po=new q,Io=new q,$f=new q,Qf=new q,td=new q,Lo=new Kt,Do=new Kt,ko=new Kt,Eh=new Ne,No=new Ne,ed=new q,Uo=new q,ae=class extends Oe{constructor(t=new Be,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){No.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Eh.fromBufferAttribute(a[c],e),o?No.addScaledVector(Eh,f):No.addScaledVector(Eh.sub(n),f))}n.add(No)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(Ro.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Ro,Zf)===null||Gs.origin.distanceToSquared(Zf)>(t.far-t.near)**2))&&(Jf.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,E=_;M<E;M+=3){let T=o.getX(M),b=o.getX(M+1),y=o.getX(M+2);i=Fo(this,m,t,n,c,u,f,T,b,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);i=Fo(this,a,t,n,c,u,f,v,_,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,E=_;M<E;M+=3){let T=M,b=M+1,y=M+2;i=Fo(this,m,t,n,c,u,f,T,b,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,M=g+2;i=Fo(this,a,t,n,c,u,f,v,_,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function b0(s,t,e,n,i,r,a,o){let l;if(t.side===Cn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Wn,o),l===null)return null;Uo.copy(o),Uo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Uo);return c<e.near||c>e.far?null:{distance:c,point:Uo.clone(),object:s}}function Fo(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Co),s.getVertexAttribute("position",l,Po),s.getVertexAttribute("position",c,Io);let u=b0(s,t,e,n,Co,Po,Io,ed);if(u){let f=new q;Ma.getBarycoord(ed,Co,Po,Io,f),i&&(s.getVertexAttribute("uv",o,Lo),s.getVertexAttribute("uv",l,Do),s.getVertexAttribute("uv",c,ko),u.uv=new Kt().addScaledVector(Lo,f.x).addScaledVector(Do,f.y).addScaledVector(ko,f.z)),r&&(s.getVertexAttribute("uv1",o,Lo),s.getVertexAttribute("uv1",l,Do),s.getVertexAttribute("uv1",c,ko),u.uv1=new Kt().addScaledVector(Lo,f.x).addScaledVector(Do,f.y).addScaledVector(ko,f.z)),a&&(s.getVertexAttribute("normal",o,$f),s.getVertexAttribute("normal",l,Qf),s.getVertexAttribute("normal",c,td),u.normal=new q().addScaledVector($f,f.x).addScaledVector(Qf,f.y).addScaledVector(td,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new q,materialIndex:0};Ma.getNormal(Co,Po,Io,h.normal),u.face=h,u.barycoord=f}return u}var Hs=class extends Fn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Qe,u=Qe,f,h){super(null,a,o,l,c,u,i,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class extends We{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new Me,nd=new Me,zo=[],id=new ki,x0=new Me,da=new ae,pa=new Ms,zn=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,x0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),id.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),pa.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),t.ray.intersectsSphere(pa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vr),nd.multiplyMatrices(n,vr),da.matrixWorld=nd,da.raycast(t,zo);for(let a=0,o=zo.length;a<o;a++){let l=zo[a];l.instanceId=r,l.object=this,e.push(l)}zo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(i*this.count),i,this.count,Pl,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new Ms,v0=new Kt(.5,.5),Oo=new q,Ss=class{constructor(t=new xi,e=new xi,n=new xi,i=new xi,r=new xi,a=new xi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-a,d-u,m-p,E-v).normalize(),i[1].setComponents(c+a,d+u,m+p,E+v).normalize(),i[2].setComponents(c+o,d+f,m+x,E+_).normalize(),i[3].setComponents(c-o,d-f,m-x,E-_).normalize(),n)i[4].setComponents(l,h,g,M).normalize(),i[5].setComponents(c-l,d-h,m-g,E-M).normalize();else if(i[4].setComponents(c-l,d-h,m-g,E-M).normalize(),e===ri)i[5].setComponents(c+l,d+h,m+g,E+M).normalize();else if(e===Ar)i[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=v0.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Oo.x=i.normal.x>0?t.max.x:t.min.x,Oo.y=i.normal.y>0?t.max.y:t.min.y,Oo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sd=new Me,ol=class s{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ss),n[i].setFromProjectionMatrix(sd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ss),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var wa=class extends Fn{constructor(t=[],e=cs,n,i,r,a,o,l,c,u){super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vi=class extends Fn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends Fn{constructor(t,e,n=yi,i,r,a,o=Qe,l=Qe,c,u=Ii,f=1){if(u!==Ii&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ta=class extends rs{constructor(t,e=yi,n=cs,i,r,a=Qe,o=Qe,l,c=Ii){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rn=class s extends Be{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2));function p(x,g,m,v,_,M,E,T,b,y,w){let S=M/b,R=E/y,P=M/2,A=E/2,L=T/2,N=b+1,z=y+1,D=0,U=0,O=new q;for(let X=0;X<z;X++){let ht=X*R-A;for(let ft=0;ft<N;ft++){let xt=ft*S-P;O[x]=xt*v,O[g]=ht*_,O[m]=L,c.push(O.x,O.y,O.z),O[x]=0,O[g]=0,O[m]=T>0?1:-1,u.push(O.x,O.y,O.z),f.push(ft/b),f.push(1-X/y),D+=1}}for(let X=0;X<y;X++)for(let ht=0;ht<b;ht++){let ft=h+ht+N*X,xt=h+ht+N*(X+1),Q=h+(ht+1)+N*(X+1),vt=h+(ht+1)+N*X;l.push(ft,xt,vt),l.push(xt,Q,vt),U+=6}o.addGroup(d,U,w),d+=U,h+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ws=class s extends Be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new q,u=new Kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=n+f/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class s extends Be{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],g=n/2,m=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function v(){let M=new q,E=new q,T=0,b=(e-t)/n;for(let y=0;y<=r;y++){let w=[],S=y/r,R=S*(e-t)+t;for(let P=0;P<=i;P++){let A=P/i,L=A*l+o,N=Math.sin(L),z=Math.cos(L);E.x=R*N,E.y=-S*n+g,E.z=R*z,f.push(E.x,E.y,E.z),M.set(N,b,z).normalize(),h.push(M.x,M.y,M.z),d.push(A,1-S),w.push(p++)}x.push(w)}for(let y=0;y<i;y++)for(let w=0;w<r;w++){let S=x[w][y],R=x[w+1][y],P=x[w+1][y+1],A=x[w][y+1];(t>0||w!==0)&&(u.push(S,R,A),T+=3),(e>0||w!==r-1)&&(u.push(R,P,A),T+=3)}c.addGroup(m,T,0),m+=T}function _(M){let E=p,T=new Kt,b=new q,y=0,w=M===!0?t:e,S=M===!0?1:-1;for(let P=1;P<=i;P++)f.push(0,g*S,0),h.push(0,S,0),d.push(.5,.5),p++;let R=p;for(let P=0;P<=i;P++){let L=P/i*l+o,N=Math.cos(L),z=Math.sin(L);b.x=w*z,b.y=g*S,b.z=w*N,f.push(b.x,b.y,b.z),h.push(0,S,0),T.x=N*.5+.5,T.y=z*.5*S+.5,d.push(T.x,T.y),p++}for(let P=0;P<i;P++){let A=E+P,L=R+P;M===!0?u.push(L,L+1,A):u.push(L+1,L,A),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},as=class s extends Pe{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ll=class s extends Be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new q,M=new q,E=new q;for(let T=0;T<e.length;T+=3)d(e[T+0],_),d(e[T+1],M),d(e[T+2],E),l(_,M,E,v)}function l(v,_,M,E){let T=E+1,b=[];for(let y=0;y<=T;y++){b[y]=[];let w=v.clone().lerp(M,y/T),S=_.clone().lerp(M,y/T),R=T-y;for(let P=0;P<=R;P++)P===0&&y===T?b[y][P]=w:b[y][P]=w.clone().lerp(S,P/R)}for(let y=0;y<T;y++)for(let w=0;w<2*(T-y)-1;w++){let S=Math.floor(w/2);w%2===0?(h(b[y][S+1]),h(b[y+1][S]),h(b[y][S])):(h(b[y][S+1]),h(b[y+1][S+1]),h(b[y+1][S]))}}function c(v){let _=new q;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function u(){let v=new q;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let M=g(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(M,1-E)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],M=a[v+2],E=a[v+4],T=Math.max(_,M,E),b=Math.min(_,M,E);T>.9&&b<.1&&(_<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,_){let M=v*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function p(){let v=new q,_=new q,M=new q,E=new q,T=new Kt,b=new Kt,y=new Kt;for(let w=0,S=0;w<r.length;w+=9,S+=6){v.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),T.set(a[S+0],a[S+1]),b.set(a[S+2],a[S+3]),y.set(a[S+4],a[S+5]),E.copy(v).add(_).add(M).divideScalar(3);let R=g(E);x(T,S+0,v,R),x(b,S+2,_,R),x(y,S+4,M,R)}}function x(v,_,M,E){E<0&&v.x===1&&(a[_]=v.x-1),M.x===0&&M.z===0&&(a[_]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var cl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],h=n[i+1]-u,d=(a-u)/h;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Kt:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,i=[],r=[],a=[],o=new q,l=new Me;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(be(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(be(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function hu(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,i(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var rd=new q,ad=new q,Rh=new hu,Ch=new hu,Ph=new hu,Ea=class extends cl{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new q){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(ad.subVectors(i[0],i[1]).add(i[0]),c=ad);let f=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(rd.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Rh.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,x,g),Ch.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,x,g),Ph.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Ch.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Ph.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Rh.calc(l),Ch.calc(l),Ph.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new q().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Dr=class s extends ll{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var qe=class s extends Be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,f=t/o,h=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let v=m*h-a;for(let _=0;_<c;_++){let M=_*f-r;p.push(M,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let _=v+c*m,M=v+c*(m+1),E=v+1+c*(m+1),T=v+1+c*m;d.push(_,M,T),d.push(M,E,T)}this.setIndex(d),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ui=class s extends Be{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new q,h=new q,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,M=a+_*o,E=t*Math.cos(M),T=Math.sqrt(t*t-E*E),b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let y=0;y<=e;y++){let w=y/e,S=i+w*r;f.x=-T*Math.cos(S),f.y=E,f.z=T*Math.sin(S),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(w+b,1-_),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let _=u[m][v+1],M=u[m][v],E=u[m+1][v],T=u[m+1][v+1];(m!==0||a>0)&&d.push(_,M,T),(m!==n-1||l<Math.PI)&&d.push(M,E,T)}this.setIndex(d),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kr=class s extends Be{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],f=[],h=new q,d=new q,p=new q;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=i;m++){let v=m/i*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,v=(i+1)*(x-1)+g-1,_=(i+1)*(x-1)+g,M=(i+1)*x+g;l.push(m,v,M),l.push(v,_,M)}this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Js(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(od(i))i.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(od(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function On(s){let t={};for(let e=0;e<s.length;e++){let n=Js(s[e]);for(let i in n)t[i]=n[i]}return t}function od(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function y0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function uu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var Zs={clone:Js,merge:On},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new q().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hl=class extends Ee{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rn=class extends ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ra=class extends Rn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Kt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Hn=class extends ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ul=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Bo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ws=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dl=class extends ws{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case kh:r=t,o=2*e-n;break;case Nh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:a=t,l=2*n-e;break;case Nh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,v=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+v*a[c+E]+_*a[l+E]+M*a[f+E];return r}},pl=class extends ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},ml=class extends ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},gl=class extends ws{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(i-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*h+p*2,v=f[m],_=f[m+1],M=t*h+p*2,E=u[M],T=u[M+1],b=w0(n,e,v,E,i);r[p]=Zd(b,x,_,T,g)}return r}};function Zd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function S0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function w0(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Zd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=S0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ti=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Bo(t.settings)&&(n.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ma:e=this.InterpolantFactoryMethodDiscrete;break;case el:e=this.InterpolantFactoryMethodLinear;break;case Wo:e=this.InterpolantFactoryMethodSmooth;break;case Lh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Bo(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Bo(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Jm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[h+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Bo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ld(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function cd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=el;var Ts=class extends ti{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=ma;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};bl.prototype.ValueTypeName="color";var xl=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};xl.prototype.ValueTypeName="number";var vl=class extends ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)Di.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ca=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends ti{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=ma;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};yl.prototype.ValueTypeName="vector";var Xo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(hd(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!hd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function hd(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var _l=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$d=new _l,Nr=class{constructor(t){this.manager=t!==void 0?t:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=new WeakMap,Ml=class extends Nr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Xo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=_r.get(a);f===void 0&&(f=[],_r.set(a,f)),f.push({onLoad:e,onError:i})}return a}let o=Er("img");function l(){u(),e&&e(this);let f=_r.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}_r.delete(this),r.manager.itemEnd(t)}function c(f){u(),i&&i(f),Xo.remove(`image:${t}`);let h=_r.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}_r.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Pa=class extends Nr{constructor(t){super(t)}load(t,e,n,i){let r=new Fn,a=new Ml(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ur=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ia=class extends Ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ih=new Me,ud=new q,fd=new q,La=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Go=new q,Vo=new Di,Ci=new q,Da=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Go,Vo,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Go,Vo,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,Ci.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},_s=new q,dd=new Kt,pd=new Kt,mn=class extends Da{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,dd,pd),e.subVectors(pd,dd)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Uh=class extends La{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},ka=class extends Ur{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},os=class extends Da{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends La{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qs=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Mr=-90,Sr=1,zr=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mn(Mr,Sr,t,e);i.layers=this.layers,this.add(i);let r=new mn(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let a=new mn(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let o=new mn(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let l=new mn(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new mn(Mr,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sl=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Na=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=T0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function T0(){this._document.hidden===!1&&this.reset()}var fu="\\[\\]\\.:\\/",A0=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",E0="[^"+fu.replace("\\.","")+"]",R0=/((?:WC+[\/:])*)/.source.replace("WC",du),C0=/(WCOD+)?/.source.replace("WCOD",E0),P0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),L0=new RegExp("^"+R0+C0+P0+I0+"$"),D0=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],zh=class{constructor(t,e,n){let i=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A0,"")}static parseTrackName(t){let e=L0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);D0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(n)||Ho.includes(e.objectIndex)||Ho.includes(i)||Ho.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=zh;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var vu=class vu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};vu.prototype.isMatrix2=!0;var Oh=vu;function pu(s,t,e,n){let i=k0(n);switch(e){case nu:return s*t;case Pl:return s*t/i.components*i.byteLength;case Il:return s*t/i.components*i.byteLength;case Cs:return s*t*2/i.components*i.byteLength;case Ll:return s*t*2/i.components*i.byteLength;case iu:return s*t*3/i.components*i.byteLength;case _i:return s*t*4/i.components*i.byteLength;case Dl:return s*t*4/i.components*i.byteLength;case za:case Oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ba:case Ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Fl:return Math.max(s,16)*Math.max(t,8)/4;case kl:case Ul:return Math.max(s,8)*Math.max(t,8)/2;case zl:case Ol:case Gl:case Vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Bl:case Va:case Hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case sc:case rc:case ac:return Math.ceil(s/4)*Math.ceil(t/4)*16;case oc:case lc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ha:case cc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k0(s){switch(s){case Yn:case $h:return{byteLength:1,components:1};case Wr:case Qh:case on:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case yi:case El:case qn:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function V0(s){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,f);else{h.sort(i);let d=0;for(let p=1;p<h.length;p++){let x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];s.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ng=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ig=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,dg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,kg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Gg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$g=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ib=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ab=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ub=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,db=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,xb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_b=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Tb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ab=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Eb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ib=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Lb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Db=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ub=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Gb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Yb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ex=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ax=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ox=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,dx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,me={alphahash_fragment:H0,alphahash_pars_fragment:W0,alphamap_fragment:q0,alphamap_pars_fragment:X0,alphatest_fragment:K0,alphatest_pars_fragment:j0,aomap_fragment:Y0,aomap_pars_fragment:J0,batching_pars_vertex:Z0,batching_vertex:$0,begin_vertex:Q0,beginnormal_vertex:tg,bsdfs:eg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:sg,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:ag,clipping_planes_vertex:og,color_fragment:lg,color_pars_fragment:cg,color_pars_vertex:hg,color_vertex:ug,common:fg,defaultnormal_vertex:dg,displacementmap_pars_vertex:pg,displacementmap_vertex:mg,emissivemap_fragment:gg,emissivemap_pars_fragment:bg,colorspace_fragment:xg,colorspace_pars_fragment:vg,envmap_fragment:yg,envmap_common_pars_fragment:_g,envmap_pars_fragment:Mg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:kg,envmap_vertex:wg,fog_vertex:Tg,fog_pars_vertex:Ag,fog_fragment:Eg,fog_pars_fragment:Rg,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:Pg,lights_lambert_fragment:Ig,lights_lambert_pars_fragment:Lg,lights_pars_begin:Dg,lights_toon_fragment:Ng,lights_toon_pars_fragment:Ug,lights_phong_fragment:Fg,lights_phong_pars_fragment:zg,lights_physical_fragment:Og,lights_physical_pars_fragment:Bg,lights_fragment_begin:Gg,lights_fragment_maps:Vg,lights_fragment_end:Hg,lightprobes_pars_fragment:Wg,logdepthbuf_fragment:qg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:jg,map_fragment:Yg,map_pars_fragment:Jg,map_particle_fragment:Zg,map_particle_pars_fragment:$g,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:tb,morphinstance_vertex:eb,morphcolor_vertex:nb,morphnormal_vertex:ib,morphtarget_pars_vertex:sb,morphtarget_vertex:rb,normal_fragment_begin:ab,normal_fragment_maps:ob,normal_pars_fragment:lb,normal_pars_vertex:cb,normal_vertex:hb,normalmap_pars_fragment:ub,clearcoat_normal_fragment_begin:fb,clearcoat_normal_fragment_maps:db,clearcoat_pars_fragment:pb,iridescence_pars_fragment:mb,opaque_fragment:gb,packing:bb,premultiplied_alpha_fragment:xb,project_vertex:vb,dithering_fragment:yb,dithering_pars_fragment:_b,roughnessmap_fragment:Mb,roughnessmap_pars_fragment:Sb,shadowmap_pars_fragment:wb,shadowmap_pars_vertex:Tb,shadowmap_vertex:Ab,shadowmask_pars_fragment:Eb,skinbase_vertex:Rb,skinning_pars_vertex:Cb,skinning_vertex:Pb,skinnormal_vertex:Ib,specularmap_fragment:Lb,specularmap_pars_fragment:Db,tonemapping_fragment:kb,tonemapping_pars_fragment:Nb,transmission_fragment:Ub,transmission_pars_fragment:Fb,uv_pars_fragment:zb,uv_pars_vertex:Ob,uv_vertex:Bb,worldpos_vertex:Gb,background_vert:Vb,background_frag:Hb,backgroundCube_vert:Wb,backgroundCube_frag:qb,cube_vert:Xb,cube_frag:Kb,depth_vert:jb,depth_frag:Yb,distance_vert:Jb,distance_frag:Zb,equirect_vert:$b,equirect_frag:Qb,linedashed_vert:tx,linedashed_frag:ex,meshbasic_vert:nx,meshbasic_frag:ix,meshlambert_vert:sx,meshlambert_frag:rx,meshmatcap_vert:ax,meshmatcap_frag:ox,meshnormal_vert:lx,meshnormal_frag:cx,meshphong_vert:hx,meshphong_frag:ux,meshphysical_vert:fx,meshphysical_frag:dx,meshtoon_vert:px,meshtoon_frag:mx,points_vert:gx,points_frag:bx,shadow_vert:xx,shadow_frag:vx,sprite_vert:yx,sprite_frag:_x},ja=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new wa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new rn(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:ls});r.uniforms.tEquirect.value=e;let a=new ae(i,r),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=gn),new zr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},dc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zr(1,10,null),this._boxMesh=new ae(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===cs||t.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pc(s,t,e){return new ja(s,{minFilter:hs,generateMipmaps:t,type:on,colorSpace:ga,depthBuffer:e})}function Kr(s,t,e){return new Ee({name:s,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Cn,blending:ls,depthTest:!1,depthWrite:!1})}function Qd(s){return Kr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function tp(s){return Kr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mx=256,ep=256,Sx=512,Mu=class{constructor(t){this._cubeMapGenerator=new dc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(hc(6/r),16),Mx),o=Math.min(2*a,ep),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pc(a,!1,!1),n.texture.minFilter=gn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=wx());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===cs||t.mapping===Rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(hc(i),ep),Sx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function wx(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Nt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Oi={basic:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:On([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:On([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new kt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:On([Nt.points,Nt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:On([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:On([Nt.common,Nt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:On([Nt.sprite,Nt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:On([Nt.common,Nt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:On([Nt.lights,Nt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Oi.physical={uniforms:On([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var uc={r:0,b:0,g:0},Tx=new Me,_p=new re;_p.set(-1,0,0,0,1,0,0,0,1);function Ax(s,t,e,n,i,r){let a=new kt(0),o=i===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function x(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let b=T.mapping;(b===cs||b===Rs||b===Ua||b===Fa)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(E):T=t.get(T)}return T}function g(E){let T=E.background,b=d.get(E);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(E,b));let y=E.backgroundBlurriness;if(b.texture!==T||b.version!==T.pmremVersion||b.blurriness!==y){let w=T.image;if(!(w&&(T.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;p===null&&(p=new Mu(s)),b.renderTarget=p.fromTexture(T,y,b.renderTarget),b.texture!==T&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),T.addEventListener("dispose",b.onTextureDispose),b.texture=T),b.version=T.pmremVersion,b.blurriness=y}return b.renderTarget.texture}function m(E){let T=!1,b=x(E);b===null?_(a,o):b&&b.isColor&&(_(b,1),T=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,T){let b=x(T);b&&b.isCubeTexture?(c===void 0&&(c=new ae(new rn(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:Js(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_p),c.material.toneMapped=Te.getTransfer(b.colorSpace)!==ke,(u!==b||f!==b.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,h=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ae(new qe(2,2),new Ee({name:"BackgroundMaterial",uniforms:Js(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Te.getTransfer(b.colorSpace)!==ke,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,h=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function _(E,T){E.getRGB(uc,uu(s)),e.buffers.color.setClear(uc.r,uc.g,uc.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,_(a,o)},render:m,addToRenderList:v,dispose:M}}function Ex(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(R,P,A,L,N){let z=!1,D=f(R,L,A,P);r!==D&&(r=D,c(r.object)),z=d(R,L,A,N),z&&p(R,L,A,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(R,P,A,L),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function u(R){return s.deleteVertexArray(R)}function f(R,P,A,L){let N=L.wireframe===!0,z=n[P.id];z===void 0&&(z={},n[P.id]=z);let D=R.isInstancedMesh===!0?R.id:0,U=z[D];U===void 0&&(U={},z[D]=U);let O=U[A.id];O===void 0&&(O={},U[A.id]=O);let X=O[N];return X===void 0&&(X=h(l()),O[N]=X),X}function h(R){let P=[],A=[],L=[];for(let N=0;N<e;N++)P[N]=0,A[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:A,attributeDivisors:L,object:R,attributes:{},index:null}}function d(R,P,A,L){let N=r.attributes,z=P.attributes,D=0,U=A.getAttributes();for(let O in U)if(U[O].location>=0){let ht=N[O],ft=z[O];if(ft===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(ft=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(ft=R.instanceColor)),ht===void 0||ht.attribute!==ft||ft&&ht.data!==ft.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function p(R,P,A,L){let N={},z=P.attributes,D=0,U=A.getAttributes();for(let O in U)if(U[O].location>=0){let ht=z[O];ht===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(ht=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(ht=R.instanceColor));let ft={};ft.attribute=ht,ht&&ht.data&&(ft.data=ht.data),N[O]=ft,D++}r.attributes=N,r.attributesNum=D,r.index=L}function x(){let R=r.newAttributes;for(let P=0,A=R.length;P<A;P++)R[P]=0}function g(R){m(R,0)}function m(R,P){let A=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;A[R]=1,L[R]===0&&(s.enableVertexAttribArray(R),L[R]=1),N[R]!==P&&(s.vertexAttribDivisor(R,P),N[R]=P)}function v(){let R=r.newAttributes,P=r.enabledAttributes;for(let A=0,L=P.length;A<L;A++)P[A]!==R[A]&&(s.disableVertexAttribArray(A),P[A]=0)}function _(R,P,A,L,N,z,D){D===!0?s.vertexAttribIPointer(R,P,A,N,z):s.vertexAttribPointer(R,P,A,L,N,z)}function M(R,P,A,L){x();let N=L.attributes,z=A.getAttributes(),D=P.defaultAttributeValues;for(let U in z){let O=z[U];if(O.location>=0){let X=N[U];if(X===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let ht=X.normalized,ft=X.itemSize,xt=t.get(X);if(xt===void 0)continue;let Q=xt.buffer,vt=xt.type,yt=xt.bytesPerElement,At=vt===s.INT||vt===s.UNSIGNED_INT||X.gpuType===El;if(X.isInterleavedBufferAttribute){let ut=X.data,B=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,tt=X.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)m(O.location+j,ut.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let j=0;j<O.locationSize;j++)g(O.location+j);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let j=0;j<O.locationSize;j++)_(O.location+j,ft/O.locationSize,vt,ht,B*yt,(tt+ft/O.locationSize*j)*yt,At)}else{if(X.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)m(O.location+ut,X.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ut=0;ut<O.locationSize;ut++)g(O.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let ut=0;ut<O.locationSize;ut++)_(O.location+ut,ft/O.locationSize,vt,ht,ft*yt,ft/O.locationSize*ut*yt,At)}}else if(D!==void 0){let ht=D[U];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(O.location,ht);break;case 3:s.vertexAttrib3fv(O.location,ht);break;case 4:s.vertexAttrib4fv(O.location,ht);break;default:s.vertexAttrib1fv(O.location,ht)}}}}v()}function E(){w();for(let R in n){let P=n[R];for(let A in P){let L=P[A];for(let N in L){let z=L[N];for(let D in z)u(z[D].object),delete z[D];delete L[N]}}delete n[R]}}function T(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let A in P){let L=P[A];for(let N in L){let z=L[N];for(let D in z)u(z[D].object),delete z[D];delete L[N]}}delete n[R.id]}function b(R){for(let P in n){let A=n[P];for(let L in A){let N=A[L];if(N[R.id]===void 0)continue;let z=N[R.id];for(let D in z)u(z[D].object),delete z[D];delete N[R.id]}}}function y(R){for(let P in n){let A=n[P],L=R.isInstancedMesh===!0?R.id:0,N=A[L];if(N!==void 0){for(let z in N){let D=N[z];for(let U in D)u(D[U].object),delete D[U];delete N[z]}delete A[L],Object.keys(A).length===0&&delete n[P]}}}function w(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Rx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Cx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==_i&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let y=b===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Yn&&b!==qn&&!y&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:E,samples:T}}function Px(s){let t=this,e=null,n=0,i=!1,r=!1,a=new xi,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=s.get(f);if(!i||p===null||p.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,_=v*4,M=m.clippingState||null;l.value=M,M=u(p,h,_,d);for(let E=0;E!==_;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=d;_!==x;++_,M+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var np=256,Ix=3,Lx=20,Mp=256,Sp=16,Dx=3,kx=new q,Nx=new kt,Xr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=kx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Nx));let g=new zr(n,i,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(np,hc(t))}_fromTexture(t,e){t.mapping===cs||t.mapping===Rs?this._setSize(t.image.length===0?np:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pc(t,!1,!1),n=Math.log2(t)-Ix;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ux(),this._integrationMaterial=Fx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Dx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Mp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ux(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fx(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zx(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ox(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ua||d===Fa)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new ja(p.height);return x.fromEquirectangularTexture(s,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Ua||d===Fa,x=d===cs||d===Rs;if(p||x){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Xr(s)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Xr(s)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===Ua?h.mapping=cs:d===Fa&&(h.mapping=Rs),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Bx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ai("WebGLRenderer: "+n+" extension not supported."),i}}}function Gx(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,_=g.count>=65535?Lr:Ir,M=new _(Math.ceil(v/3)*6,1),E=M.array;if(x!==null){let b=x.array;m=x.version;for(let y=0,w=0;y<v;y+=3){let S=b[y+0],R=b[y+1],P=b[y+2];E[w++]=S,E[w++]=R,E[w++]=R,E[w++]=P,E[w++]=P,E[w++]=S}}else{m=g.version;for(let b=0,y=0;b<v;b+=3){let w=b+0,S=b+1,R=b+2;E[y++]=w,E[y++]=S,E[y++]=S,E[y++]=R,E[y++]=R,E[y++]=w}}M.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,M)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Vx(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){s.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,d){d!==0&&(s.drawElementsInstanced(n,h,r,f*a,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Hx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Wx(s,t,e){let n=new WeakMap,i=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let w=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let M=o.attributes.position.count*_,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*E*4*f),b=new xa(T,M,E,f);b.type=qn,b.needsUpdate=!0;let y=_*4;for(let S=0;S<f;S++){let R=g[S],P=m[S],A=v[S],L=M*E*4*S;for(let N=0;N<R.count;N++){let z=N*y;d===!0&&(i.fromBufferAttribute(R,N),T[L+z+0]=i.x,T[L+z+1]=i.y,T[L+z+2]=i.z,T[L+z+3]=0),p===!0&&(i.fromBufferAttribute(P,N),T[L+z+4]=i.x,T[L+z+5]=i.y,T[L+z+6]=i.z,T[L+z+7]=0),x===!0&&(i.fromBufferAttribute(A,N),T[L+z+8]=i.x,T[L+z+9]=i.y,T[L+z+10]=i.z,T[L+z+11]=A.itemSize===4?i.w:1)}}h={count:f,texture:b,size:new Kt(M,E)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function qx(s,t,e,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Xx={[Wh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[Hr]:"ACES_FILMIC_TONE_MAPPING",[jh]:"AGX_TONE_MAPPING",[Yh]:"NEUTRAL_TONE_MAPPING",[Kh]:"CUSTOM_TONE_MAPPING"};function Kx(s,t,e,n,i,r){let a=new tn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Be;u.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ce([0,2,0,0,2,0],2));let f=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ae(u,f),d=new os(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,_=[],M=!1,E=performance.now();this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let y=0;y<_.length;y++){let w=_[y];w.setSize&&w.setSize(T,b)}},this.setEffects=function(T){_=T,M=_.length>0&&_[0].isRenderPass===!0;let b=a.width,y=a.height;_.length>0&&o===null&&(o=new tn(b,y,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new tn(b,y,{type:on,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&_.some(S=>S.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new rs(b,y),r===!0&&(c.format=Fi,c.type=js)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let S=0;S<_.length;S++){let R=_[S];R.setSize&&R.setSize(b,y),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,b){if(g||T.toneMapping===ei&&_.length===0)return!1;if(v=b,b!==null){let y=b.width,w=b.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=ei,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,g=!0;let b=performance.now(),y=(b-E)/1e3;E=b;let w=a,S=o;for(let R=0;R<_.length;R++){let P=_[R];P.enabled!==!1&&(P.render(T,S,w,y),P.needsSwap!==!1&&(w=S,S=S===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,f.defines={},Te.getTransfer(p)===ke&&(f.defines.SRGB_TRANSFER="");let R=Xx[x];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,T.setRenderTarget(v),T.render(h,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var wp=new Fn,Tp=new rs(1,1),Ap=new Ta(1),Ep=new xa,Rp=new rl,Cp=new wa,ip=[],sp=[],rp=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);function jr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=ip[i];if(r===void 0&&(r=new Float32Array(i),ip[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function bn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function xn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function mc(s,t){let e=sp[t];e===void 0&&(e=new Int32Array(t),sp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function jx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;s.uniform2fv(this.addr,t),xn(e,t)}}function Jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;s.uniform3fv(this.addr,t),xn(e,t)}}function Zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;s.uniform4fv(this.addr,t),xn(e,t)}}function $x(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(bn(e,n))return;op.set(n),s.uniformMatrix2fv(this.addr,!1,op),xn(e,n)}}function Qx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(bn(e,n))return;ap.set(n),s.uniformMatrix3fv(this.addr,!1,ap),xn(e,n)}}function tv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(bn(e,n))return;rp.set(n),s.uniformMatrix4fv(this.addr,!1,rp),xn(e,n)}}function ev(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function nv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;s.uniform2iv(this.addr,t),xn(e,t)}}function iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;s.uniform3iv(this.addr,t),xn(e,t)}}function sv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;s.uniform4iv(this.addr,t),xn(e,t)}}function rv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;s.uniform2uiv(this.addr,t),xn(e,t)}}function ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;s.uniform3uiv(this.addr,t),xn(e,t)}}function lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;s.uniform4uiv(this.addr,t),xn(e,t)}}function gc(s){return s.version===0&&(s.compareFunction=au,s.needsUpdate=!0),s}function cv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=gc(Tp):r=wp,e.setTexture2D(t||r,i)}function hv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Rp,i)}function uv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=gc(Ap):r=Cp,e.setTextureCube(t||r,i)}function fv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ep,i)}function dv(s){switch(s){case 5126:return jx;case 35664:return Yx;case 35665:return Jx;case 35666:return Zx;case 35674:return $x;case 35675:return Qx;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return av;case 36295:return ov;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return fv}}function pv(s,t){s.uniform1fv(this.addr,t)}function mv(s,t){let e=jr(t,this.size,2);s.uniform2fv(this.addr,e)}function gv(s,t){let e=jr(t,this.size,3);s.uniform3fv(this.addr,e)}function bv(s,t){let e=jr(t,this.size,4);s.uniform4fv(this.addr,e)}function xv(s,t){let e=jr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function vv(s,t){let e=jr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function yv(s,t){let e=jr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function _v(s,t){s.uniform1iv(this.addr,t)}function Mv(s,t){s.uniform2iv(this.addr,t)}function Sv(s,t){s.uniform3iv(this.addr,t)}function wv(s,t){s.uniform4iv(this.addr,t)}function Tv(s,t){s.uniform1uiv(this.addr,t)}function Av(s,t){s.uniform2uiv(this.addr,t)}function Ev(s,t){s.uniform3uiv(this.addr,t)}function Rv(s,t){s.uniform4uiv(this.addr,t)}function Cv(s,t,e){let n=this.cache,i=t.length,r=mc(e,i);bn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=gc(Tp):a=wp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Pv(s,t,e){let n=this.cache,i=t.length,r=mc(e,i);bn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Rp,r[a])}function Iv(s,t,e){let n=this.cache,i=t.length,r=mc(e,i);bn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=gc(Ap):a=Cp;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Lv(s,t,e){let n=this.cache,i=t.length,r=mc(e,i);bn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Ep,r[a])}function Dv(s){switch(s){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return bv;case 35674:return xv;case 35675:return vv;case 35676:return yv;case 5124:case 35670:return _v;case 35667:case 35671:return Mv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Tv;case 36294:return Av;case 36295:return Ev;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Lv}}var Su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dv(e.type)}},wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dv(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function lp(s,t){s.seq.push(t),s.map[t.id]=t}function kv(s,t,e){let n=s.name,i=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),a=yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){lp(e,c===void 0?new Su(o,s,t):new wu(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Tu(o),lp(e,f)),e=f}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);kv(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function cp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Nv=37297,Uv=0;function Fv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var hp=new re;function zv(s){Te._getMatrix(hp,Te.workingColorSpace,s);let t=`mat3( ${hp.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(s)){case ba:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function up(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fv(s.getShaderSource(t),o)}else return r}function Ov(s,t){let e=zv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bv={[Wh]:"Linear",[qh]:"Reinhard",[Xh]:"Cineon",[Hr]:"ACESFilmic",[jh]:"AgX",[Yh]:"Neutral",[Kh]:"Custom"};function Gv(s,t){let e=Bv[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fc=new q;function Vv(){Te.getLuminanceCoefficients(fc);let s=fc.x.toFixed(4),t=fc.y.toFixed(4),e=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function Wv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ka(s){return s!==""}function fp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(s){return s.replace(Xv,Kv)}function Kv(s,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Au(e)}var jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pp(s){return s.replace(jv,Yv)}function Yv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function mp(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Jv={[Es]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function Zv(s){return Jv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $v={[Rs]:"ENVMAP_MODE_REFRACTION"};function Qv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":$v[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t1={[Tl]:"ENVMAP_BLENDING_MULTIPLY",[kd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function e1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":t1[s.combine]||"ENVMAP_BLENDING_NONE"}function n1(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Zv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Qv(e),f=e1(e),h=Hv(e),d=Wv(r),p=i.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ka).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ka).join(`
`),g.length>0&&(g+=`
`)):(x=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),g=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?me.tonemapping_pars_fragment:"",e.toneMapping!==ei?Gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Ov("linearToOutputTexel",e.outputColorSpace),Vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ka).join(`
`)),a=Au(a),a=fp(a,e),a=dp(a,e),o=Au(o),o=fp(o,e),o=dp(o,e),a=pp(a),o=pp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,_=m+g+o,M=cp(i,i.VERTEX_SHADER,v),E=cp(i,i.FRAGMENT_SHADER,_);i.attachShader(p,M),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(S){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(p)||"",P=i.getShaderInfoLog(M)||"",A=i.getShaderInfoLog(E)||"",L=R.trim(),N=P.trim(),z=A.trim(),D=!0,U=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,E);else{let O=up(i,M,"vertex"),X=up(i,E,"fragment");ee("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+O+`
`+X)}else L!==""?ne("WebGLProgram: Program Info Log:",L):(N===""||z==="")&&(U=!1);U&&(S.diagnostics={runnable:D,programLog:L,vertexShader:{log:N,prefix:x},fragmentShader:{log:z,prefix:g}})}i.deleteShader(M),i.deleteShader(E),b=new qr(i,p),y=qv(i,p)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(p,Nv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var i1=0,Eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ru(t),e.set(t,n)),n}},Ru=class{constructor(t){this.id=i1++,this.code=t,this.usedTimes=0}};function s1(s){return s===Cs||s===Va||s===Ha}function r1(s,t,e,n,i,r){let a=new va,o=new Eu,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,y,w,S,R,P){let A=S.fog,L=R.geometry,N=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?S.environment:null,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,D=t.get(b.envMap||N,z),U=h[b.type],O=n.precision;b.precision!==null&&(O=n.getMaxPrecision(b.precision),O!==b.precision&&ne("WebGLProgram.getParameters:",b.precision,"not supported, using",O,"instead."));let X=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ht=X!==void 0?X.length:0,ft=0;L.morphAttributes.position!==void 0&&(ft=1),L.morphAttributes.normal!==void 0&&(ft=2),L.morphAttributes.color!==void 0&&(ft=3);let xt,Q,vt,yt;if(U){let Dt=Oi[U];xt=Dt.vertexShader,Q=Dt.fragmentShader}else{xt=b.vertexShader,Q=b.fragmentShader;let Dt=o.getVertexShaderStage(b),pe=o.getFragmentShaderStage(b);o.update(b,Dt,pe),vt=Dt.id,yt=pe.id}let At=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),B=R.isInstancedMesh===!0,tt=R.isBatchedMesh===!0,j=!!b.map,H=!!b.matcap,rt=!!D,ot=rt&&D.isPMREMTexture===!0,pt=!!b.aoMap,nt=!!b.lightMap,$=!!b.bumpMap&&b.wireframe===!1,lt=!!b.normalMap,It=!!b.displacementMap,Bt=!!b.emissiveMap,Ht=!!b.metalnessMap,$t=!!b.roughnessMap,se=b.anisotropy>0,G=b.clearcoat>0,_e=b.diffuseRoughness>0,le=b.dispersion>0,de=b.retroreflectivity>0,Mt=b.iridescence>0,Ve=b.sheen>0,Xt=b.transmission>0,oe=se&&!!b.anisotropyMap,k=G&&!!b.clearcoatMap,C=G&&!!b.clearcoatNormalMap,Y=G&&!!b.clearcoatRoughnessMap,mt=_e&&!!b.diffuseRoughnessMap,ct=Mt&&!!b.iridescenceMap,St=Mt&&!!b.iridescenceThicknessMap,Et=Ve&&!!b.sheenColorMap,st=Ve&&!!b.sheenRoughnessMap,at=!!b.specularMap,Tt=!!b.specularColorMap,Vt=!!b.specularIntensityMap,F=Xt&&!!b.transmissionMap,it=Xt&&!!b.thicknessMap,gt=!!b.gradientMap,_t=!!b.alphaMap,Pt=b.alphaTest>0,Lt=!!b.alphaHash,te=!!b.extensions,bt=ei;b.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(bt=s.toneMapping);let ue=ot?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Yt={shaderID:U,shaderType:b.type,shaderName:b.name,vertexShader:xt,fragmentShader:Q,defines:b.defines,customVertexShaderID:vt,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:O,batching:tt,batchingColor:tt&&R._colorsTexture!==null,instancing:B,instancingColor:B&&R.instanceColor!==null,instancingMorph:B&&R.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:j,matcap:H,envMap:rt,envMapMode:rt&&D.mapping,envMapPMREM:ot,envMapMaxLod:ot?ue.length-1:null,envMapSize:ot?ue[0].width:null,aoMap:pt,lightMap:nt,bumpMap:$,normalMap:lt,displacementMap:It,emissiveMap:Bt,normalMapObjectSpace:lt&&b.normalMapType===zd,normalMapTangentSpace:lt&&b.normalMapType===Wa,packedNormalMap:lt&&b.normalMapType===Wa&&s1(b.normalMap.format),metalnessMap:Ht,roughnessMap:$t,anisotropy:se,anisotropyMap:oe,clearcoat:G,clearcoatMap:k,clearcoatNormalMap:C,clearcoatRoughnessMap:Y,diffuseRoughness:_e,diffuseRoughnessMap:mt,dispersion:le,retroreflection:de,iridescence:Mt,iridescenceMap:ct,iridescenceThicknessMap:St,sheen:Ve,sheenColorMap:Et,sheenRoughnessMap:st,specularMap:at,specularColorMap:Tt,specularIntensityMap:Vt,transmission:Xt,transmissionMap:F,thicknessMap:it,gradientMap:gt,opaque:b.transparent===!1&&b.blending===Br&&b.alphaToCoverage===!1,alphaMap:_t,alphaTest:Pt,alphaHash:Lt,combine:b.combine,mapUv:j&&d(b.map.channel),aoMapUv:pt&&d(b.aoMap.channel),lightMapUv:nt&&d(b.lightMap.channel),bumpMapUv:$&&d(b.bumpMap.channel),normalMapUv:lt&&d(b.normalMap.channel),displacementMapUv:It&&d(b.displacementMap.channel),emissiveMapUv:Bt&&d(b.emissiveMap.channel),metalnessMapUv:Ht&&d(b.metalnessMap.channel),roughnessMapUv:$t&&d(b.roughnessMap.channel),anisotropyMapUv:oe&&d(b.anisotropyMap.channel),clearcoatMapUv:k&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:St&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:st&&d(b.sheenRoughnessMap.channel),specularMapUv:at&&d(b.specularMap.channel),specularColorMapUv:Tt&&d(b.specularColorMap.channel),specularIntensityMapUv:Vt&&d(b.specularIntensityMap.channel),transmissionMapUv:F&&d(b.transmissionMap.channel),thicknessMapUv:it&&d(b.thicknessMap.channel),alphaMapUv:_t&&d(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(lt||se),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(j||_t),fog:!!A,useFog:b.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&lt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:ft,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,decodeVideoTexture:j&&b.map.isVideoTexture===!0&&Te.getTransfer(b.map.colorSpace)===ke,decodeVideoTextureEmissive:Bt&&b.emissiveMap.isVideoTexture===!0&&Te.getTransfer(b.emissiveMap.colorSpace)===ke,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Se,flipSided:b.side===Cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:te&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&b.extensions.multiDraw===!0||tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function x(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let w in b.defines)y.push(w),y.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(g(y,b),m(y,b)),y.push(b.customProgramCacheKey),y.join()}function g(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapPMREM),b.push(y.envMapMaxLod),b.push(y.envMapSize),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.diffuseRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.numSunLights),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numSunLightShadows),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbeGrids),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function m(b,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let y=h[b.type],w;if(y){let S=Oi[y];w=Zs.clone(S.uniforms)}else w=b.uniforms;return w}function _(b,y){let w=u.get(y);return w!==void 0?++w.usedTimes:(w=new n1(s,y,b,i),c.push(w),u.set(y,w)),w}function M(b){if(--b.usedTimes===0){let y=c.indexOf(b);c[y]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function E(b){o.remove(b)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function a1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function o1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function gp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function bp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,g,m){let v=s[t];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},s[t]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=g,v.group=m),t++,v}function l(h,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let _=o(h,d,p,x,g,m);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):e.push(_)}function c(h,d,p,x,g,m){let v=o(h,d,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function u(h,d){e.length>1&&e.sort(h||o1),n.length>1&&n.sort(d||gp),i.length>1&&i.sort(d||gp)}function f(){for(let h=t,d=s.length;h<d;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function l1(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new bp,s.set(n,[a])):i>=r.length?(a=new bp,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function c1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new kt};break;case"SpotLight":e={position:new q,direction:new q,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new q,halfWidth:new q,halfHeight:new q};break}return s[t.id]=e,e}}}function h1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var u1=0;function f1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function d1(s){let t=new c1,e=h1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,r=new Me,a=new Me;function o(c){let u=0,f=0,h=0,d=0,p=0,x=0,g=0,m=0,v=0,_=0,M=0,E=0,T=0,b=0,y=0,w=0;c.sort(f1);for(let R=0,P=c.length;R<P;R++){let A=c[R],L=A.color,N=A.intensity,z=A.distance,D=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Cs?D=A.shadow.map.texture:D=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=L.r*N,f+=L.g*N,h+=L.b*N;else if(A.isSunLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let O=A.shadow,X=e.get(A);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=D;let ht=O.getViewportCount();for(let ft=0;ft<ht;ft++)n.sunShadowMatrix[x+ft]=O.getMatrix(ft),n.sunShadowCascade[x+ft]=O._cascadeData[ft];x+=ht,p++}n.sun[d]=U,d++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let O=A.shadow,X=e.get(A);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=D,n.directionalShadowMatrix[g]=A.shadow.matrix,E++}n.directional[g]=U,g++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(L).multiplyScalar(N),U.distance=z,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[v]=U;let O=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,O.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[v]=O.matrix,A.castShadow){let X=e.get(A);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=D,b++}v++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(L).multiplyScalar(N),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[_]=U,_++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let O=A.shadow,X=e.get(A);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,X.shadowCameraNear=O.camera.near,X.shadowCameraFar=O.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=A.shadow.matrix,T++}n.point[m]=U,m++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(N),U.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[M]=U,M++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let S=n.hash;(S.sunLength!==d||S.directionalLength!==g||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==_||S.hemiLength!==M||S.numSunShadows!==p||S.numDirectionalShadows!==E||S.numPointShadows!==T||S.numSpotShadows!==b||S.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=_,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,S.sunLength=d,S.directionalLength=g,S.pointLength=m,S.spotLength=v,S.rectAreaLength=_,S.hemiLength=M,S.numSunShadows=p,S.numDirectionalShadows=E,S.numPointShadows=T,S.numSpotShadows=b,S.numSpotMaps=y,n.version=u1++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let M=c[v];if(M.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),h++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function xp(s){let t=new d1(s),e=[],n=[],i=[];function r(f){u.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function p1(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new xp(s),t.set(i,[o])):r>=a.length?(o=new xp(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var m1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,b1=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],x1=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],vp=new Me,Xa=new q,_u=new q;function v1(s,t,e){let n=new Ss,i=new Kt,r=new Kt,a=new Ne,o=new ul,l=new fl,c={},u=e.maxTextureSize,f={[Wn]:Cn,[Cn]:Wn,[Se]:Se},h=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:m1,fragmentShader:g1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Be;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let m=this.type;this.render=function(T,b,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===bd&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let w=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),P=s.state;P.setBlending(ls),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let A=m!==this.type;A&&b.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=T.length;L<N;L++){let z=T[L],D=z.shadow;if(D===void 0){ne("WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let U=D.getFrameExtents();i.multiply(U),r.copy(D.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/U.x),i.x=r.x*U.x,D.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/U.y),i.y=r.y*U.y,D.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=O,D.map===null||A===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Or){if(z.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new tn(i.x,i.y,{format:Cs,type:on,minFilter:gn,magFilter:gn,generateMipmaps:!1}),D.map.texture.name=z.name+".shadowMap",D.map.depthTexture=new rs(i.x,i.y,qn),D.map.depthTexture.name=z.name+".shadowMapDepth",D.map.depthTexture.format=Ii,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Qe,D.map.depthTexture.magFilter=Qe}else z.isPointLight?(D.map=new ja(i.x),D.map.depthTexture=new Ta(i.x,yi)):(D.map=new tn(i.x,i.y),D.map.depthTexture=new rs(i.x,i.y,yi)),D.map.depthTexture.name=z.name+".shadowMap",D.map.depthTexture.format=Ii,this.type===Es?(D.map.depthTexture.compareFunction=O?ru:su,D.map.depthTexture.minFilter=gn,D.map.depthTexture.magFilter=gn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Qe,D.map.depthTexture.magFilter=Qe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==i.x||D.map.height!==i.y)&&D.map.setSize(i.x,i.y);let X=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();z.isPointLight!==!0&&D.updateMatrices(z,y);let ht=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:y.layers;for(let ft=0;ft<X;ft++){let xt=D.getCamera(ft);if(z.isPointLight){let Q=D.camera,vt=D.matrix,yt=z.distance||Q.far;yt!==Q.far&&(Q.far=yt,Q.updateProjectionMatrix()),Xa.setFromMatrixPosition(z.matrixWorld),Q.position.copy(Xa),_u.copy(Q.position),_u.add(b1[ft]),Q.up.copy(x1[ft]),Q.lookAt(_u),Q.updateMatrixWorld(),vt.makeTranslation(-Xa.x,-Xa.y,-Xa.z),vp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),D._frustum.setFromProjectionMatrix(vp,Q.coordinateSystem,Q.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,ft),s.clear();else{ft===0&&(s.setRenderTarget(D.map),s.clear());let Q=D.getViewport(ft);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),P.viewport(a)}n=D.getFrustum(ft),M(b,y,xt,z,ht,this.type)}D.isPointLightShadow!==!0&&this.type===Or&&v(D,y),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,S,R)};function v(T,b){let y=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new tn(i.x,i.y,{format:Cs,type:on}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(b,null,y,h,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(b,null,y,d,x,null)}function _(T,b,y,w){let S=null,R=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)S=R;else if(S=y.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let P=S.uuid,A=b.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let N=L[A];N===void 0&&(N=S.clone(),L[A]=N,b.addEventListener("dispose",E)),S=N}if(S.visible=b.visible,S.wireframe=b.wireframe,w===Or?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:f[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=s.properties.get(S);P.light=y}return S}function M(T,b,y,w,S,R){if(T.visible===!1)return;if(T.layers.test(S)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===Or)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let L=t.update(T),N=T.material;if(Array.isArray(N)){let z=L.groups;for(let D=0,U=z.length;D<U;D++){let O=z[D],X=N[O.materialIndex];if(X&&X.visible){let ht=_(T,X,w,R);T.onBeforeShadow(s,T,b,y,L,ht,O),s.renderBufferDirect(y,null,L,ht,T,O),T.onAfterShadow(s,T,b,y,L,ht,O)}}}else if(N.visible){let z=_(T,N,w,R);T.onBeforeShadow(s,T,b,y,L,z,null),s.renderBufferDirect(y,null,L,z,T,null),T.onAfterShadow(s,T,b,y,L,z,null)}}let A=T.children;for(let L=0,N=A.length;L<N;L++)M(A[L],b,y,w,S,R)}function E(T){T.target.removeEventListener("dispose",E);for(let y in c){let w=c[y],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}function y1(s,t){function e(){let F=!1,it=new Ne,gt=null,_t=new Ne(0,0,0,0);return{setMask:function(Pt){gt!==Pt&&!F&&(s.colorMask(Pt,Pt,Pt,Pt),gt=Pt)},setLocked:function(Pt){F=Pt},setClear:function(Pt,Lt,te,bt,ue){ue===!0&&(Pt*=bt,Lt*=bt,te*=bt),it.set(Pt,Lt,te,bt),_t.equals(it)===!1&&(s.clearColor(Pt,Lt,te,bt),_t.copy(it))},reset:function(){F=!1,gt=null,_t.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,gt=null,_t=null,Pt=null;return{setReversed:function(Lt){if(it!==Lt){let te=t.get("EXT_clip_control");Lt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),it=Lt;let bt=Pt;Pt=null,this.setClear(bt)}},getReversed:function(){return it},setTest:function(Lt){Lt?ut(s.DEPTH_TEST):B(s.DEPTH_TEST)},setMask:function(Lt){gt!==Lt&&!F&&(s.depthMask(Lt),gt=Lt)},setFunc:function(Lt){if(it&&(Lt=Yd[Lt]),_t!==Lt){switch(Lt){case Ko:s.depthFunc(s.NEVER);break;case jo:s.depthFunc(s.ALWAYS);break;case Yo:s.depthFunc(s.LESS);break;case Tr:s.depthFunc(s.LEQUAL);break;case Jo:s.depthFunc(s.EQUAL);break;case Zo:s.depthFunc(s.GEQUAL);break;case $o:s.depthFunc(s.GREATER);break;case Qo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=Lt}},setLocked:function(Lt){F=Lt},setClear:function(Lt){Pt!==Lt&&(Pt=Lt,it&&(Lt=1-Lt),s.clearDepth(Lt))},reset:function(){F=!1,gt=null,_t=null,Pt=null,it=!1}}}function i(){let F=!1,it=null,gt=null,_t=null,Pt=null,Lt=null,te=null,bt=null,ue=null;return{setTest:function(Yt){F||(Yt?ut(s.STENCIL_TEST):B(s.STENCIL_TEST))},setMask:function(Yt){it!==Yt&&!F&&(s.stencilMask(Yt),it=Yt)},setFunc:function(Yt,Dt,pe){(gt!==Yt||_t!==Dt||Pt!==pe)&&(s.stencilFunc(Yt,Dt,pe),gt=Yt,_t=Dt,Pt=pe)},setOp:function(Yt,Dt,pe){(Lt!==Yt||te!==Dt||bt!==pe)&&(s.stencilOp(Yt,Dt,pe),Lt=Yt,te=Dt,bt=pe)},setLocked:function(Yt){F=Yt},setClear:function(Yt){ue!==Yt&&(s.clearStencil(Yt),ue=Yt)},reset:function(){F=!1,it=null,gt=null,_t=null,Pt=null,Lt=null,te=null,bt=null,ue=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,M=null,E=null,T=null,b=null,y=new kt(0,0,0),w=0,S=!1,R=null,P=null,A=null,L=null,N=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,U=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=U>=1):O.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=U>=2);let X=null,ht={},ft=s.getParameter(s.SCISSOR_BOX),xt=s.getParameter(s.VIEWPORT),Q=new Ne().fromArray(ft),vt=new Ne().fromArray(xt);function yt(F,it,gt,_t){let Pt=new Uint8Array(4),Lt=s.createTexture();s.bindTexture(F,Lt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<gt;te++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,Pt):s.texImage2D(it+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pt);return Lt}let At={};At[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(s.DEPTH_TEST),a.setFunc(Tr),lt(!1),It(Bh),ut(s.CULL_FACE),nt(ls);function ut(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function B(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function tt(F,it){return F===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===it&&h[s.READ_FRAMEBUFFER]===it?!1:(s.bindFramebuffer(s.FRAMEBUFFER,it),h[s.DRAW_FRAMEBUFFER]=it,h[s.READ_FRAMEBUFFER]=it,!0):h[F]===it?!1:(s.bindFramebuffer(F,it),h[F]=it,!0)}function j(F){return F===s.FRAMEBUFFER&&(F=s.DRAW_FRAMEBUFFER),h[F]||null}function H(F,it){let gt=p,_t=!1;if(F){gt=d.get(it),gt===void 0&&(gt=[],d.set(it,gt));let Pt=F.textures;if(gt.length!==Pt.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let Lt=0,te=Pt.length;Lt<te;Lt++)gt[Lt]=s.COLOR_ATTACHMENT0+Lt;gt.length=Pt.length,_t=!0}}else gt[0]!==s.BACK&&(gt[0]=s.BACK,_t=!0);_t&&s.drawBuffers(gt)}function rt(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let ot={[Xs]:s.FUNC_ADD,[xd]:s.FUNC_SUBTRACT,[vd]:s.FUNC_REVERSE_SUBTRACT};ot[yd]=s.MIN,ot[_d]=s.MAX;let pt={[Md]:s.ZERO,[Vr]:s.ONE,[Sd]:s.SRC_COLOR,[Hh]:s.SRC_ALPHA,[Cd]:s.SRC_ALPHA_SATURATE,[Ed]:s.DST_COLOR,[Td]:s.DST_ALPHA,[wd]:s.ONE_MINUS_SRC_COLOR,[Ks]:s.ONE_MINUS_SRC_ALPHA,[Rd]:s.ONE_MINUS_DST_COLOR,[Ad]:s.ONE_MINUS_DST_ALPHA,[Pd]:s.CONSTANT_COLOR,[Id]:s.ONE_MINUS_CONSTANT_COLOR,[Ld]:s.CONSTANT_ALPHA,[Dd]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(F,it,gt,_t,Pt,Lt,te,bt,ue,Yt){if(F===ls){g===!0&&(B(s.BLEND),g=!1);return}if(g===!1&&(ut(s.BLEND),g=!0),F!==Gr){if(F!==m||Yt!==S){if((v!==Xs||E!==Xs)&&(s.blendEquation(s.FUNC_ADD),v=Xs,E=Xs),Yt)switch(F){case Br:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pn:s.blendFunc(s.ONE,s.ONE);break;case Gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ee("WebGLState: Invalid blending: ",F);break}else switch(F){case Br:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gh:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",F);break}_=null,M=null,T=null,b=null,y.set(0,0,0),w=0,m=F,S=Yt}return}Pt=Pt||it,Lt=Lt||gt,te=te||_t,(it!==v||Pt!==E)&&(s.blendEquationSeparate(ot[it],ot[Pt]),v=it,E=Pt),(gt!==_||_t!==M||Lt!==T||te!==b)&&(s.blendFuncSeparate(pt[gt],pt[_t],pt[Lt],pt[te]),_=gt,M=_t,T=Lt,b=te),(bt.equals(y)===!1||ue!==w)&&(s.blendColor(bt.r,bt.g,bt.b,ue),y.copy(bt),w=ue),m=F,S=!1}function $(F,it){F.side===Se?B(s.CULL_FACE):ut(s.CULL_FACE);let gt=F.side===Cn;it&&(gt=!gt),lt(gt),F.blending===Br&&F.transparent===!1?nt(ls):nt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let _t=F.stencilWrite;o.setTest(_t),_t&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ht(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):B(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(F){R!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),R=F)}function It(F){F!==md?(ut(s.CULL_FACE),F!==P&&(F===Bh?s.cullFace(s.BACK):F===gd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):B(s.CULL_FACE),P=F}function Bt(F){F!==A&&(D&&s.lineWidth(F),A=F)}function Ht(F,it,gt){F?(ut(s.POLYGON_OFFSET_FILL),(L!==it||N!==gt)&&(L=it,N=gt,a.getReversed()&&(it=-it,gt=-gt),s.polygonOffset(it,gt))):B(s.POLYGON_OFFSET_FILL)}function $t(F){F?ut(s.SCISSOR_TEST):B(s.SCISSOR_TEST)}function se(F){F===void 0&&(F=s.TEXTURE0+z-1),X!==F&&(s.activeTexture(F),X=F)}function G(F,it,gt){gt===void 0&&(X===null?gt=s.TEXTURE0+z-1:gt=X);let _t=ht[gt];_t===void 0&&(_t={type:void 0,texture:void 0},ht[gt]=_t),(_t.type!==F||_t.texture!==it)&&(X!==gt&&(s.activeTexture(gt),X=gt),s.bindTexture(F,it||At[F]),_t.type=F,_t.texture=it)}function _e(){let F=ht[X];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function le(){try{s.compressedTexImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function de(){try{s.compressedTexImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function Mt(){try{s.texSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function Ve(){try{s.texSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function Xt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function oe(){try{s.compressedTexSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function k(){try{s.texStorage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function C(){try{s.texStorage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function Y(){try{s.texImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function mt(){try{s.texImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function ct(F){return f[F]!==void 0?f[F]:s.getParameter(F)}function St(F,it){f[F]!==it&&(s.pixelStorei(F,it),f[F]=it)}function Et(F){Q.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function st(F){vt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),vt.copy(F))}function at(F,it){let gt=c.get(it);gt===void 0&&(gt=new WeakMap,c.set(it,gt));let _t=gt.get(F);_t===void 0&&(_t=s.getUniformBlockIndex(it,F.name),s.uniformBlockBinding(it,_t,_t),gt.set(F,_t))}function Tt(F,it,gt){let Pt=c.get(it).get(F);l[Pt]!==gt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Pt,gt),l[Pt]=gt)}function Vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,ht={},h={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,M=null,E=null,T=null,b=null,y=new kt(0,0,0),w=0,S=!1,R=null,P=null,A=null,L=null,N=null,Q.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:B,bindFramebuffer:tt,getBoundFramebuffer:j,drawBuffers:H,useProgram:rt,setBlending:nt,setMaterial:$,setFlipSided:lt,setCullFace:It,setLineWidth:Bt,setPolygonOffset:Ht,setScissorTest:$t,activeTexture:se,bindTexture:G,unbindTexture:_e,compressedTexImage2D:le,compressedTexImage3D:de,texImage2D:Y,texImage3D:mt,pixelStorei:St,getParameter:ct,updateUBOMapping:at,uniformBlockBinding:Tt,texStorage2D:k,texStorage3D:C,texSubImage2D:Mt,texSubImage3D:Ve,compressedTexSubImage2D:Xt,compressedTexSubImage3D:oe,scissor:Et,viewport:st,reset:Vt}}function _1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(k=>p.delete(k)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,C){return g?new OffscreenCanvas(k,C):Er("canvas")}function v(k,C,Y){let mt=1,ct=oe(k);if((ct.width>Y||ct.height>Y)&&(mt=Y/Math.max(ct.width,ct.height)),mt<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let St=Math.floor(mt*ct.width),Et=Math.floor(mt*ct.height);h===void 0&&(h=m(St,Et));let st=C?m(St,Et):h;return st.width=St,st.height=Et,st.getContext("2d").drawImage(k,0,0,St,Et),ne("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+St+"x"+Et+")."),st}else return"data"in k&&ne("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),k;return k}function _(k){return k.type===qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function M(k){s.generateMipmap(k)}function E(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(k,C,Y,mt,ct,St=!1){if(k!==null){if(s[k]!==void 0)return s[k];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Et;mt&&(Et=t.get("EXT_texture_norm16"),Et||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=C;if(C===s.RED&&(Y===s.FLOAT&&(st=s.R32F),Y===s.HALF_FLOAT&&(st=s.R16F),Y===s.UNSIGNED_BYTE&&(st=s.R8),Y===s.UNSIGNED_SHORT&&Et&&(st=Et.R16_EXT),Y===s.SHORT&&Et&&(st=Et.R16_SNORM_EXT)),C===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(st=s.R8UI),Y===s.UNSIGNED_SHORT&&(st=s.R16UI),Y===s.UNSIGNED_INT&&(st=s.R32UI),Y===s.BYTE&&(st=s.R8I),Y===s.SHORT&&(st=s.R16I),Y===s.INT&&(st=s.R32I)),C===s.RG&&(Y===s.FLOAT&&(st=s.RG32F),Y===s.HALF_FLOAT&&(st=s.RG16F),Y===s.UNSIGNED_BYTE&&(st=s.RG8),Y===s.UNSIGNED_SHORT&&Et&&(st=Et.RG16_EXT),Y===s.SHORT&&Et&&(st=Et.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(st=s.RG8UI),Y===s.UNSIGNED_SHORT&&(st=s.RG16UI),Y===s.UNSIGNED_INT&&(st=s.RG32UI),Y===s.BYTE&&(st=s.RG8I),Y===s.SHORT&&(st=s.RG16I),Y===s.INT&&(st=s.RG32I)),C===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(st=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(st=s.RGB16UI),Y===s.UNSIGNED_INT&&(st=s.RGB32UI),Y===s.BYTE&&(st=s.RGB8I),Y===s.SHORT&&(st=s.RGB16I),Y===s.INT&&(st=s.RGB32I)),C===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(st=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(st=s.RGBA16UI),Y===s.UNSIGNED_INT&&(st=s.RGBA32UI),Y===s.BYTE&&(st=s.RGBA8I),Y===s.SHORT&&(st=s.RGBA16I),Y===s.INT&&(st=s.RGBA32I)),C===s.RGB&&(Y===s.UNSIGNED_SHORT&&Et&&(st=Et.RGB16_EXT),Y===s.SHORT&&Et&&(st=Et.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(st=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(st=s.R11F_G11F_B10F)),C===s.RGBA){let at=St?ba:Te.getTransfer(ct);Y===s.FLOAT&&(st=s.RGBA32F),Y===s.HALF_FLOAT&&(st=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(st=at===ke?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&Et&&(st=Et.RGBA16_EXT),Y===s.SHORT&&Et&&(st=Et.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(st=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(st=s.RGB5_A1)}return(st===s.R16F||st===s.R32F||st===s.RG16F||st===s.RG32F||st===s.RGBA16F||st===s.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function b(k,C){let Y;return k?C===null||C===yi||C===js?Y=s.DEPTH24_STENCIL8:C===qn?Y=s.DEPTH32F_STENCIL8:C===Wr&&(Y=s.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===yi||C===js?Y=s.DEPTH_COMPONENT24:C===qn?Y=s.DEPTH_COMPONENT32F:C===Wr&&(Y=s.DEPTH_COMPONENT16),Y}function y(k,C){return _(k)===!0||k.isFramebufferTexture&&k.minFilter!==Qe&&k.minFilter!==gn?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function w(k){let C=new WeakRef(k);n.get(k).__ref=C,p.add(C),x.register(k,C,C)}function S(k){let C=n.get(k).__ref;C!==void 0&&(p.delete(C),x.unregister(C))}function R(k){A(k.target)}function P(k){L(k.target)}function A(k){k.removeEventListener("dispose",R),S(k),z(k),k.isVideoTexture&&u.delete(k),k.isHTMLTexture&&f.delete(k)}function L(k){k.removeEventListener("dispose",P),S(k),U(k)}function N(){for(let k of p){let C=k.deref();C!==void 0&&(C.isRenderTarget===!0?L(C):A(C))}p.clear(),f.clear()}function z(k){let C=n.get(k);if(C.__webglInit===void 0)return;let Y=k.source,mt=d.get(Y);if(mt){let ct=mt[C.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&D(k),Object.keys(mt).length===0&&d.delete(Y)}n.remove(k)}function D(k){let C=n.get(k);s.deleteTexture(C.__webglTexture);let Y=k.source,mt=d.get(Y);delete mt[C.__cacheKey],a.memory.textures--}function U(k){let C=n.get(k);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Y=k.depthTexture;if(Y&&Y.renderTarget===k&&A(Y),k.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(C.__webglFramebuffer[ct]))for(let St=0;St<C.__webglFramebuffer[ct].length;St++)s.deleteFramebuffer(C.__webglFramebuffer[ct][St]);else s.deleteFramebuffer(C.__webglFramebuffer[ct]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ct])}else{if(Array.isArray(C.__webglFramebuffer))for(let ct=0;ct<C.__webglFramebuffer.length;ct++)s.deleteFramebuffer(C.__webglFramebuffer[ct]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ct=0;ct<C.__webglColorRenderbuffer.length;ct++)C.__webglColorRenderbuffer[ct]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ct]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let mt=k.textures;for(let ct=0,St=mt.length;ct<St;ct++){let Et=n.get(mt[ct]);Et.__webglTexture&&(s.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(mt[ct])}n.remove(k)}let O=0;function X(){O=0}function ht(){return O}function ft(k){O=k}function xt(){let k=O;return k>=i.maxTextures&&ne("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,k}function Q(k){let C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.mipmapsAutoUpdate),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function vt(k,C){let Y=n.get(k);if(k.isVideoTexture&&Ve(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Y.__version!==k.version){let mt=k.image;if(mt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(Y,k,C);return}}else k.isExternalTexture&&(Y.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+C)}function yt(k,C){let Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){nt(Y,k,C);return}else k.isExternalTexture&&(Y.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+C)}function At(k,C){let Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){nt(Y,k,C);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+C)}function ut(k,C){let Y=n.get(k);if(k.version>0&&Y.__version!==k.version){$(Y,k,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+C)}let B={[ns]:s.REPEAT,[Pi]:s.CLAMP_TO_EDGE,[tl]:s.MIRRORED_REPEAT},tt={[Qe]:s.NEAREST,[Al]:s.NEAREST_MIPMAP_NEAREST,[Zh]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[Ud]:s.LINEAR_MIPMAP_NEAREST,[hs]:s.LINEAR_MIPMAP_LINEAR},j={[Bd]:s.NEVER,[au]:s.ALWAYS,[Gd]:s.LESS,[su]:s.LEQUAL,[Vd]:s.EQUAL,[ru]:s.GEQUAL,[Hd]:s.GREATER,[Wd]:s.NOTEQUAL};function H(k,C){let Y=C.magFilter,mt=C.minFilter;if(C.type===qn&&C.format!==Ii&&C.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((Y!==Qe||mt!==Qe&&mt!==Al)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Qe,mt=mt!==Qe&&mt!==gn&&C.mipmaps.length>0?Al:Qe),s.texParameteri(k,s.TEXTURE_WRAP_S,B[C.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,B[C.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,B[C.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,tt[Y]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,tt[mt]),C.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,j[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Qe||C.minFilter!==Zh&&C.minFilter!==hs||C.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");s.texParameterf(k,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function rt(k,C){let Y=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",R),w(C));let mt=C.source,ct=d.get(mt);ct===void 0&&(ct={},d.set(mt,ct));let St=Q(C);if(St!==k.__cacheKey){ct[St]===void 0&&(ct[St]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ct[St].usedTimes++;let Et=ct[k.__cacheKey];Et!==void 0&&(ct[k.__cacheKey].usedTimes--,Et.usedTimes===0&&D(C)),k.__cacheKey=St,k.__webglTexture=ct[St].texture}return Y}function ot(k,C,Y){return Math.floor(Math.floor(k/Y)/C)}function pt(k,C,Y,mt){let St=k.updateRanges;if(St.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,Y,mt,C.data);else{St.sort((Vt,F)=>Vt.start-F.start);let Et=0;for(let Vt=1;Vt<St.length;Vt++){let F=St[Et],it=St[Vt],gt=F.start+F.count,_t=ot(it.start,C.width,4),Pt=ot(F.start,C.width,4);it.start<=gt+1&&_t===Pt&&ot(it.start+it.count-1,C.width,4)===_t?F.count=Math.max(F.count,it.start+it.count-F.start):(++Et,St[Et]=it)}St.length=Et+1;let st=e.getParameter(s.UNPACK_ROW_LENGTH),at=e.getParameter(s.UNPACK_SKIP_PIXELS),Tt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Vt=0,F=St.length;Vt<F;Vt++){let it=St[Vt],gt=Math.floor(it.start/4),_t=Math.ceil(it.count/4),Pt=gt%C.width,Lt=Math.floor(gt/C.width),te=_t,bt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(s.TEXTURE_2D,0,Pt,Lt,te,bt,Y,mt,C.data)}k.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,st),e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt)}}function nt(k,C,Y){let mt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(mt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(mt=s.TEXTURE_3D);let ct=rt(k,C),St=C.source;e.bindTexture(mt,k.__webglTexture,s.TEXTURE0+Y);let Et=n.get(St);if(St.version!==Et.__version||ct===!0){if(e.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let bt=Te.getPrimaries(Te.workingColorSpace),ue=C.colorSpace===ni?null:Te.getPrimaries(C.colorSpace),Yt=C.colorSpace===ni||bt===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let at=v(C.image,!1,i.maxTextureSize);at=Xt(C,at);let Tt=r.convert(C.format,C.colorSpace),Vt=r.convert(C.type),F=T(C.internalFormat,Tt,Vt,C.normalized,C.colorSpace,C.isVideoTexture);H(mt,C);let it,gt=C.mipmaps,_t=C.isVideoTexture!==!0,Pt=Et.__version===void 0||ct===!0,Lt=St.dataReady,te=y(C,at);if(C.isDepthTexture)F=b(C.format===Fi,C.type),Pt&&(_t?e.texStorage2D(s.TEXTURE_2D,1,F,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,F,at.width,at.height,0,Tt,Vt,null));else if(C.isDataTexture)if(gt.length>0){_t&&Pt&&e.texStorage2D(s.TEXTURE_2D,te,F,gt[0].width,gt[0].height);for(let bt=0,ue=gt.length;bt<ue;bt++)it=gt[bt],_t?Lt&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,it.width,it.height,Tt,Vt,it.data):e.texImage2D(s.TEXTURE_2D,bt,F,it.width,it.height,0,Tt,Vt,it.data);C.generateMipmaps=!1}else _t?(Pt&&e.texStorage2D(s.TEXTURE_2D,te,F,at.width,at.height),Lt&&pt(C,at,Tt,Vt)):e.texImage2D(s.TEXTURE_2D,0,F,at.width,at.height,0,Tt,Vt,at.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){_t&&Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,F,gt[0].width,gt[0].height,at.depth);for(let bt=0,ue=gt.length;bt<ue;bt++)if(it=gt[bt],C.format!==_i)if(Tt!==null)if(_t){if(Lt)if(C.layerUpdates.size>0){let Yt=pu(it.width,it.height,C.format,C.type);for(let Dt of C.layerUpdates){let pe=it.data.subarray(Dt*Yt/it.data.BYTES_PER_ELEMENT,(Dt+1)*Yt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,Dt,it.width,it.height,1,Tt,pe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,it.width,it.height,at.depth,Tt,it.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,bt,F,it.width,it.height,at.depth,0,it.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,it.width,it.height,at.depth,Tt,Vt,it.data):e.texImage3D(s.TEXTURE_2D_ARRAY,bt,F,it.width,it.height,at.depth,0,Tt,Vt,it.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{_t&&Pt&&e.texStorage2D(s.TEXTURE_2D,te,F,gt[0].width,gt[0].height);for(let bt=0,ue=gt.length;bt<ue;bt++)it=gt[bt],C.format!==_i?Tt!==null?_t?Lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,bt,0,0,it.width,it.height,Tt,it.data):e.compressedTexImage2D(s.TEXTURE_2D,bt,F,it.width,it.height,0,it.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Lt&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,it.width,it.height,Tt,Vt,it.data):e.texImage2D(s.TEXTURE_2D,bt,F,it.width,it.height,0,Tt,Vt,it.data)}else if(C.isDataArrayTexture)if(_t){if(Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,F,at.width,at.height,at.depth),Lt)if(C.layerUpdates.size>0){let bt=pu(at.width,at.height,C.format,C.type);for(let ue of C.layerUpdates){let Yt=at.data.subarray(ue*bt/at.data.BYTES_PER_ELEMENT,(ue+1)*bt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ue,at.width,at.height,1,Tt,Vt,Yt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Tt,Vt,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,F,at.width,at.height,at.depth,0,Tt,Vt,at.data);else if(C.isData3DTexture)_t?(Pt&&e.texStorage3D(s.TEXTURE_3D,te,F,at.width,at.height,at.depth),Lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Tt,Vt,at.data)):e.texImage3D(s.TEXTURE_3D,0,F,at.width,at.height,at.depth,0,Tt,Vt,at.data);else if(C.isFramebufferTexture){if(Pt)if(_t)e.texStorage2D(s.TEXTURE_2D,te,F,at.width,at.height);else{let bt=at.width,ue=at.height;for(let Yt=0;Yt<te;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,F,bt,ue,0,Tt,Vt,null),bt>>=1,ue>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let bt=s.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==bt){bt.appendChild(at),f.add(C),bt.onpaint=pe=>{let hn=pe.changedElements;for(let fi of f)hn.includes(fi.image)&&(fi.needsUpdate=!0)},bt.requestPaint();return}let ue;try{ue=bt.getElementImageDefaultSize(at)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;bt.requestPaint();return}let Yt=Math.ceil(ue.width),Dt=Math.ceil(ue.height);if(Yt===0||Dt===0)return;(Pt||k.__width!==Yt||k.__height!==Dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Yt,Dt,0,s.RGBA,s.UNSIGNED_BYTE,null),k.__width=Yt,k.__height=Dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,at,{width:Yt,height:Dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(gt.length>0){if(_t&&Pt){let bt=oe(gt[0]);e.texStorage2D(s.TEXTURE_2D,te,F,bt.width,bt.height)}for(let bt=0,ue=gt.length;bt<ue;bt++)it=gt[bt],_t?Lt&&e.texSubImage2D(s.TEXTURE_2D,bt,0,0,Tt,Vt,it):e.texImage2D(s.TEXTURE_2D,bt,F,Tt,Vt,it);C.generateMipmaps=!1}else if(_t){if(Pt){let bt=oe(at);e.texStorage2D(s.TEXTURE_2D,te,F,bt.width,bt.height)}Lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,Vt,at)}else e.texImage2D(s.TEXTURE_2D,0,F,Tt,Vt,at);_(C)&&C.mipmapsAutoUpdate===!0&&M(mt),Et.__version=St.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function $(k,C,Y){if(C.image.length!==6)return;let mt=rt(k,C),ct=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+Y);let St=n.get(ct);if(ct.version!==St.__version||mt===!0){e.activeTexture(s.TEXTURE0+Y);let Et=Te.getPrimaries(Te.workingColorSpace),st=C.colorSpace===ni?null:Te.getPrimaries(C.colorSpace),at=C.colorSpace===ni||Et===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Tt=C.isCompressedTexture||C.image[0].isCompressedTexture,Vt=C.image[0]&&C.image[0].isDataTexture,F=[];for(let Dt=0;Dt<6;Dt++)!Tt&&!Vt?F[Dt]=v(C.image[Dt],!0,i.maxCubemapSize):F[Dt]=Vt?C.image[Dt].image:C.image[Dt],F[Dt]=Xt(C,F[Dt]);let it=F[0],gt=r.convert(C.format,C.colorSpace),_t=r.convert(C.type),Pt=T(C.internalFormat,gt,_t,C.normalized,C.colorSpace),Lt=C.isVideoTexture!==!0,te=St.__version===void 0||mt===!0,bt=ct.dataReady,ue=y(C,it);H(s.TEXTURE_CUBE_MAP,C);let Yt;if(C.isDepthTexture){if(Pt=b(C.format===Fi,C.type),te)if(Lt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Pt,it.width,it.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,it.width,it.height,0,gt,_t,null)}else if(Tt){Lt&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ue,Pt,it.width,it.height);for(let Dt=0;Dt<6;Dt++){Yt=F[Dt].mipmaps;for(let pe=0;pe<Yt.length;pe++){let hn=Yt[pe];C.format!==_i?gt!==null?Lt?bt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,0,0,hn.width,hn.height,gt,hn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,Pt,hn.width,hn.height,0,hn.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,0,0,hn.width,hn.height,gt,_t,hn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,Pt,hn.width,hn.height,0,gt,_t,hn.data)}}}else{if(Yt=C.mipmaps,Lt&&te){Yt.length>0&&ue++;let Dt=oe(F[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ue,Pt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Vt){Lt?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,F[Dt].width,F[Dt].height,gt,_t,F[Dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,F[Dt].width,F[Dt].height,0,gt,_t,F[Dt].data);for(let pe=0;pe<Yt.length;pe++){let fi=Yt[pe].image[Dt].image;Lt?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,0,0,fi.width,fi.height,gt,_t,fi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,Pt,fi.width,fi.height,0,gt,_t,fi.data)}}else{Lt?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,gt,_t,F[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,gt,_t,F[Dt]);for(let pe=0;pe<Yt.length;pe++){let hn=Yt[pe];Lt?bt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,0,0,gt,_t,hn.image[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,Pt,gt,_t,hn.image[Dt])}}}_(C)&&C.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),St.__version=ct.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function lt(k,C,Y,mt,ct,St){let Et=r.convert(Y.format,Y.colorSpace),st=r.convert(Y.type),at=T(Y.internalFormat,Et,st,Y.normalized,Y.colorSpace),Tt=n.get(C),Vt=n.get(Y);if(Vt.__renderTarget=C,!Tt.__hasExternalTextures){let F=Math.max(1,C.width>>St),it=Math.max(1,C.height>>St);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,St,at,F,it,C.depth,0,Et,st,null):e.texImage2D(ct,St,at,F,it,0,Et,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,k),Mt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,ct,Vt.__webglTexture,0,de(C)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,mt,ct,Vt.__webglTexture,St),e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(k,C,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,k),C.depthBuffer){let mt=C.depthTexture,ct=mt&&mt.isDepthTexture?mt.type:null,St=b(C.stencilBuffer,ct),Et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Mt(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(C),St,C.width,C.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(C),St,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,St,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,k)}else{let mt=C.textures;for(let ct=0;ct<mt.length;ct++){let St=mt[ct],Et=r.convert(St.format,St.colorSpace),st=r.convert(St.type),at=T(St.internalFormat,Et,st,St.normalized,St.colorSpace);Mt(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(C),at,C.width,C.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(C),at,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,at,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Bt(k,C,Y){let mt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(C.depthTexture);ct.__renderTarget=C;let St=mt?C.depthTexture.image[0]:C.depthTexture.image;(!ct.__webglTexture||St.width!==C.width||St.height!==C.height)&&(St.width=C.width,St.height=C.height,C.depthTexture.needsUpdate=!0),mt?ut(C.depthTexture,0):vt(C.depthTexture,0);let Et=ct.__webglTexture,st=de(C),at=mt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,Tt=C.depthTexture.format===Fi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ii)Mt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,at,Et,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,at,Et,0);else if(C.depthTexture.format===Fi)Mt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,at,Et,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,at,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(k){let C=n.get(k),Y=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){let mt=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),mt){let ct=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,mt.removeEventListener("dispose",ct)};mt.addEventListener("dispose",ct),C.__depthDisposeCallback=ct}C.__boundDepthTexture=mt}if(k.depthTexture&&!C.__autoAllocateDepthBuffer)if(Y)for(let mt=0;mt<6;mt++)Bt(C.__webglFramebuffer[mt],k,mt);else k.texture.mipmaps.length>0?Bt(C.__webglFramebuffer[0],k,0):Bt(C.__webglFramebuffer,k,0);else if(Y){C.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[mt]),C.__webglDepthbuffer[mt]===void 0)C.__webglDepthbuffer[mt]=s.createRenderbuffer(),It(C.__webglDepthbuffer[mt],k,!1);else{let ct=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=C.__webglDepthbuffer[mt];s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,St)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),It(C.__webglDepthbuffer,k,!1);else{let ct=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,St)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(k,C,Y){let mt=n.get(k);C!==void 0&&lt(mt.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Ht(k)}function se(k){let C=k.texture,Y=n.get(k),mt=n.get(C);k.addEventListener("dispose",P),w(k);let ct=k.textures,St=k.isWebGLCubeRenderTarget===!0,Et=ct.length>1;if(Et||(mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture()),mt.__version=C.version,a.memory.textures++),St){Y.__webglFramebuffer=[];for(let st=0;st<6;st++)if(C.mipmaps.length>0){Y.__webglFramebuffer[st]=[];for(let at=0;at<C.mipmaps.length;at++)Y.__webglFramebuffer[st][at]=s.createFramebuffer()}else Y.__webglFramebuffer[st]=s.createFramebuffer()}else{if(C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let st=0;st<C.mipmaps.length;st++)Y.__webglFramebuffer[st]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Et)for(let st=0,at=ct.length;st<at;st++){let Tt=n.get(ct[st]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),a.memory.textures++)}if(k.samples>0&&Mt(k)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let st=0;st<ct.length;st++){let at=ct[st];Y.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[st]);let Tt=r.convert(at.format,at.colorSpace),Vt=r.convert(at.type),F=T(at.internalFormat,Tt,Vt,at.normalized,at.colorSpace,k.isXRRenderTarget===!0),it=de(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,F,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,Y.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),It(Y.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(St){e.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),H(s.TEXTURE_CUBE_MAP,C);for(let st=0;st<6;st++)if(C.mipmaps.length>0)for(let at=0;at<C.mipmaps.length;at++)lt(Y.__webglFramebuffer[st][at],k,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else lt(Y.__webglFramebuffer[st],k,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);_(C)?M(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let st=0,at=ct.length;st<at;st++){let Tt=ct[st],Vt=n.get(Tt),F=s.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(F=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(F,Vt.__webglTexture),H(F,Tt),lt(Y.__webglFramebuffer,k,Tt,s.COLOR_ATTACHMENT0+st,F,0),_(Tt)&&M(F)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(st=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,mt.__webglTexture),H(st,C),C.mipmaps.length>0)for(let at=0;at<C.mipmaps.length;at++)lt(Y.__webglFramebuffer[at],k,C,s.COLOR_ATTACHMENT0,st,at);else lt(Y.__webglFramebuffer,k,C,s.COLOR_ATTACHMENT0,st,0);_(C)?M(st):C.mipmaps.length>0&&s.texParameteri(st,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&Ht(k)}function G(k){let C=k.textures;for(let Y=0,mt=C.length;Y<mt;Y++){let ct=C[Y];if(_(ct)&&ct.mipmapsAutoUpdate===!0){let St=E(k),Et=n.get(ct).__webglTexture;e.bindTexture(St,Et),M(St),e.unbindTexture()}}}let _e=[];function le(k){if(k.samples>0){if(Mt(k)===!1){let C=k.textures,Y=k.width,mt=k.height,ct=s.COLOR_BUFFER_BIT,St=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=n.get(k),st=C.length>1;if(st)for(let Tt=0;Tt<C.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Tt=0;Tt<C.length;Tt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let Vt=n.get(C[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Vt,0)}s.blitFramebuffer(0,0,Y,mt,0,0,Y,mt,ct,s.NEAREST),l===!0&&(_e.length=0,_e.push(s.COLOR_ATTACHMENT0+Tt),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&_e.push(St),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let Tt=0;Tt<C.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let Vt=n.get(C[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,Vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let C=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function de(k){return Math.min(i.maxSamples,k.samples)}function Mt(k){let C=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ve(k){let C=a.render.frame;u.get(k)!==C&&(u.set(k,C),k.update())}function Xt(k,C){let Y=k.colorSpace,mt=k.format,ct=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Y!==ga&&Y!==ni&&(Te.getTransfer(Y)===ke?(mt!==_i||ct!==Yn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Y)),C}function oe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=X,this.getTextureUnits=ht,this.setTextureUnits=ft,this.setTexture2D=vt,this.setTexture2DArray=yt,this.setTexture3D=At,this.setTextureCube=ut,this.rebindTextures=$t,this.setupRenderTarget=se,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Mt,this.dispose=N}function M1(s,t){function e(n,i=ni){let r,a=Te.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===Rl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return s.BYTE;if(n===Qh)return s.SHORT;if(n===Wr)return s.UNSIGNED_SHORT;if(n===El)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===on)return s.HALF_FLOAT;if(n===nu)return s.ALPHA;if(n===iu)return s.RGB;if(n===_i)return s.RGBA;if(n===Ii)return s.DEPTH_COMPONENT;if(n===Fi)return s.DEPTH_STENCIL;if(n===Pl)return s.RED;if(n===Il)return s.RED_INTEGER;if(n===Cs)return s.RG;if(n===Ll)return s.RG_INTEGER;if(n===Dl)return s.RGBA_INTEGER;if(n===za||n===Oa||n===Ba||n===Ga)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Nl||n===Ul||n===Fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Ol||n===Bl||n===Gl||n===Vl||n===Va||n===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===Ol)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wl||n===ql||n===Xl||n===Kl||n===jl||n===Yl||n===Jl||n===Zl||n===$l||n===Ql||n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===rc||n===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===lc||n===Ha||n===cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ee({vertexShader:S1,fragmentShader:w1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends Li{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Cu,m={},v=e.getContextAttributes(),_=null,M=null,E=[],T=[],b=new Kt,y=null,w=null,S=new mn;S.viewport=new Ne;let R=new mn;R.viewport=new Ne;let P=[S,R],A=new Sl,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let vt=E[Q];return vt===void 0&&(vt=new Pr,E[Q]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(Q){let vt=E[Q];return vt===void 0&&(vt=new Pr,E[Q]=vt),vt.getGripSpace()},this.getHand=function(Q){let vt=E[Q];return vt===void 0&&(vt=new Pr,E[Q]=vt),vt.getHandSpace()};function z(Q){let vt=T.indexOf(Q.inputSource);if(vt===-1)return;let yt=E[vt];yt!==void 0&&(yt.update(Q.inputSource,Q.frame,c||a),yt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function D(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",U);for(let Q=0;Q<E.length;Q++){let vt=T[Q];vt!==null&&(T[Q]=null,E[Q].disconnect(vt))}L=null,N=null,g.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(_),d=null,h=null,f=null,i=null,M=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(b.width,b.height,!1),w!==null){let Q=w.camera;Q.fov=w.fov,Q.zoom=w.zoom,Q.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",D),i.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,At=null,ut=null;v.depth&&(ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?Fi:Ii,At=v.stencil?js:yi);let B={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(B),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new tn(h.textureWidth,h.textureHeight,{format:_i,type:Yn,depthTexture:new rs(h.textureWidth,h.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new tn(d.framebufferWidth,d.framebufferHeight,{format:_i,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),xt.setContext(i),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(Q){for(let vt=0;vt<Q.removed.length;vt++){let yt=Q.removed[vt],At=T.indexOf(yt);At>=0&&(T[At]=null,E[At].disconnect(yt))}for(let vt=0;vt<Q.added.length;vt++){let yt=Q.added[vt],At=T.indexOf(yt);if(At===-1){for(let B=0;B<E.length;B++)if(B>=T.length){T.push(yt),At=B;break}else if(T[B]===null){T[B]=yt,At=B;break}if(At===-1)break}let ut=E[At];ut&&ut.connect(yt)}}function O(Q,vt){vt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(vt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let vt=Q.near,yt=Q.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),A.near=R.near=S.near=vt,A.far=R.far=S.far=yt,(L!==A.near||N!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,N=A.far),A.layers.mask=Q.layers.mask|6,S.layers.mask=A.layers.mask&-5,R.layers.mask=A.layers.mask&-3;let At=Q.parent,ut=A.cameras;O(A,At);for(let B=0;B<ut.length;B++)O(ut[B],At);A.projectionMatrix.copy(S.projectionMatrix),A.projectionMatrixInverse.copy(S.projectionMatrixInverse),w===null&&Q.isPerspectiveCamera&&(w={camera:Q,fov:Q.fov,zoom:Q.zoom}),X(Q,A,At)};function X(Q,vt,yt){yt===null?Q.matrix.copy(vt.matrixWorld):(Q.matrix.copy(yt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(vt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(vt.projectionMatrix),Q.projectionMatrixInverse.copy(vt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=nl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(Q){return m[Q]};let ht=null;function ft(Q,vt){if(u=vt.getViewerPose(c||a),p=vt,u!==null){let yt=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let At=!1;yt.length!==A.cameras.length&&(A.cameras.length=0,At=!0);for(let j=0;j<yt.length;j++){let H=yt[j],rt=null;if(d!==null)rt=d.getViewport(H);else{let pt=f.getViewSubImage(h,H);rt=pt.viewport,j===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let ot=P[j];ot===void 0&&(ot=new mn,ot.layers.enable(j),ot.viewport=new Ne,P[j]=ot),ot.matrix.fromArray(H.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(H.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(rt.x,rt.y,rt.width,rt.height),j===0&&(A.matrix.copy(ot.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),At===!0&&A.cameras.push(ot)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let j=f.getDepthInformation(yt[0]);j&&j.isValid&&j.texture&&g.init(j,i.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let j=0;j<yt.length;j++){let H=yt[j].camera;if(H){let rt=m[H];rt||(rt=new Aa,m[H]=rt);let ot=f.getCameraImage(H);rt.sourceTexture=ot}}}}for(let yt=0;yt<E.length;yt++){let At=T[yt],ut=E[yt];At!==null&&ut!==void 0&&ut.update(At,vt,c||a)}ht&&ht(Q,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),p=null}let xt=new yp;xt.setAnimationLoop(ft),this.setAnimationLoop=function(Q){ht=Q},this.dispose=function(){}}},T1=new Me,Pp=new re;Pp.set(-1,0,0,0,1,0,0,0,1);function A1(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,uu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,_,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,M=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(T1.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function E1(s,t,e,n){let i={},r={};function a(v,_){let M=_.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,_){let M=i[v.id];M===void 0&&(p(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",g));let E=_.program;n.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let _=s.createBuffer(),M=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,E),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(v){let _=i[v.id],M=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,b=M.length;T<b;T++){let y=M[T];if(Array.isArray(y))for(let w=0,S=y.length;w<S;w++)u(y[w],T,w,E);else u(y,T,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,_,M,E){if(h(v,_,M,E)===!0){let T=v.__offset,b=v.value;if(Array.isArray(b)){let y=0;for(let w=0;w<b.length;w++){let S=b[w],R=x(S,!0);f(S,v.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function f(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function h(v,_,M,E){let T=v.value,b=_+"_"+M;if(Array.isArray(T)){E[b]===void 0&&(E[b]=[]);let y=E[b],w=!1;for(let S=0;S<T.length;S++)d(T[S],y,S)===!0&&(w=!0);return w}return d(T,E,b)}function d(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let E=_[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let _=v.uniforms,M=0,E=16;for(let b=0,y=_.length;b<y;b++){let w=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,R=w.length;S<R;S++){let P=w[S],A=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(_[b])||Array.isArray(P.value),N=M;for(let D=0,U=A.length;D<U;D++){let O=A[D],X=x(O,L),ht=M%E,ft=ht%X.boundary,xt=ht+ft;M+=ft,xt!==0&&E-xt<X.storage&&(M+=E-xt),D===0&&(N=M),M+=X.storage}let z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new z((M-N)/Float32Array.BYTES_PER_ELEMENT),P.__offset=N}}let T=M%E;return T>0&&(M+=E-T),v.__size=M,v.__cache={},this}function x(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let _=v.target;_.removeEventListener("dispose",g),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:m}}var R1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function C1(){return zi===null&&(zi=new Hs(R1,16,16,Cs,on),zi.name="DFG_LUT",zi.minFilter=gn,zi.magFilter=gn,zi.wrapS=Pi,zi.wrapT=Pi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Ya=class{constructor(t={}){let{canvas:e=Xd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Yn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([Dl,Ll,Il]),m=new Set([Yn,yi,Wr,js,Rl,Cl]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,b=[],y=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,R=!1,P=null,A=null,L=null,N=null;this._outputColorSpace=Mn;let z=0,D=0,U=null,O=-1,X=null,ht=new Ne,ft=new Ne,xt=null,Q=new kt(0),vt=0,yt=e.width,At=e.height,ut=1,B=null,tt=null,j=new Ne(0,0,yt,At),H=new Ne(0,0,yt,At),rt=!1,ot=new Ss,pt=new ol,nt=!1,$=!1,lt=new Me,It=new q,Bt=new Ne,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function se(){return U===null?ut:1}let G=n;function _e(I,W){return e.getContext(I,W)}let le,de,Mt,Ve,Xt,oe,k,C,Y,mt,ct,St,Et,st,at,Tt,Vt,F,it,gt,_t,Pt,Lt;try{let I={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),G===null){let W="webgl2";if(G=_e(W,I),G===null)throw _e(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(I){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ee("WebGLRenderer: "+I.message),I}function te(){le=new Bx(G),le.init(),_t=new M1(G,le),de=new Cx(G,le,t,_t),Mt=new y1(G,le),de.reversedDepthBuffer&&h&&Mt.buffers.depth.setReversed(!0),A=G.createFramebuffer(),L=G.createFramebuffer(),N=G.createFramebuffer(),Ve=new Hx(G),Xt=new a1,oe=new _1(G,le,Mt,Xt,de,_t,Ve),k=new Ox(S),C=new V0(G),Pt=new Ex(G,C),Y=new Gx(G,C,Ve,Pt),mt=new qx(G,Y,C,Pt,Ve),F=new Wx(G,de,oe),at=new Px(Xt),ct=new r1(S,k,le,de,Pt,at),St=new A1(S,Xt),Et=new l1,st=new p1(le),Vt=new Ax(S,k,Mt,mt,p,l),Tt=new v1(S,mt,de),Lt=new E1(G,Ve,de,Mt),it=new Rx(G,le,Ve),gt=new Vx(G,le,Ve),Ve.programs=ct.programs,S.capabilities=de,S.extensions=le,S.properties=Xt,S.renderLists=Et,S.shadowMap=Tt,S.state=Mt,S.info=Ve}x!==Yn&&(w=new Kx(x,e.width,e.height,o,i,r));let bt=new Pu(S,G);this.xr=bt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=le.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=le.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(I){I===void 0||I===ut||(ut=I,this.setSize(yt,At,!1))},this.getSize=function(I){return I.set(yt,At)},this.setSize=function(I,W,et=!0){if(bt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=I,At=W,e.width=Math.floor(I*ut),e.height=Math.floor(W*ut),et===!0&&(e.style.width=I+"px",e.style.height=W+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(yt*ut,At*ut).floor()},this.setDrawingBufferSize=function(I,W,et){yt=I,At=W,ut=et,e.width=Math.floor(I*et),e.height=Math.floor(W*et),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,I,W)},this.setEffects=function(I){if(x===Yn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let W=0;W<I.length;W++)if(I[W].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ht)},this.getViewport=function(I){return I.copy(j)},this.setViewport=function(I,W,et,J){I.isVector4?j.set(I.x,I.y,I.z,I.w):j.set(I,W,et,J),Mt.viewport(ht.copy(j).multiplyScalar(se()).round())},this.getScissor=function(I){return I.copy(H)},this.setScissor=function(I,W,et,J){I.isVector4?H.set(I.x,I.y,I.z,I.w):H.set(I,W,et,J),Mt.scissor(ft.copy(H).multiplyScalar(se()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(I){Mt.setScissorTest(rt=I)},this.setOpaqueSort=function(I){B=I},this.setTransparentSort=function(I){tt=I},this.getClearColor=function(I){return I.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,et=!0){let J=0;if(I){let Z=!1;if(U!==null){let Rt=U.texture.format;Z=g.has(Rt)}if(Z){let Rt=U.texture.type,Wt=m.has(Rt),Ct=Vt.getClearColor(),zt=Vt.getClearAlpha(),Jt=Ct.r,ie=Ct.g,we=Ct.b;Wt?(v[0]=Jt,v[1]=ie,v[2]=we,v[3]=zt,G.clearBufferuiv(G.COLOR,0,v)):(_[0]=Jt,_[1]=ie,_[2]=we,_[3]=zt,G.clearBufferiv(G.COLOR,0,_))}else J|=G.COLOR_BUFFER_BIT}W&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),P=I},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),w!==null&&w.dispose(),Vt.dispose(),Et.dispose(),st.dispose(),oe.dispose(),Xt.dispose(),k.dispose(),mt.dispose(),Y.dispose(),Pt.dispose(),Lt.dispose(),ct.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Sf),bt.removeEventListener("sessionend",wf),Ns.stop()};function ue(I){I.preventDefault(),lu("WebGLRenderer: Context Lost."),R=!0}function Yt(){lu("WebGLRenderer: Context Restored."),R=!1;let I=Ve.autoReset,W=Tt.enabled,et=Tt.autoUpdate,J=Tt.needsUpdate,Z=Tt.type;te(),Ve.autoReset=I,Tt.enabled=W,Tt.autoUpdate=et,Tt.needsUpdate=J,Tt.type=Z}function Dt(I){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function pe(I){let W=I.target;W.removeEventListener("dispose",pe),hn(W)}function hn(I){fi(I),Xt.remove(I)}function fi(I){let W=Xt.get(I).programs;W!==void 0&&(W.forEach(function(et){ct.releaseProgram(et)}),(I.isShaderMaterial||I.isNodeMaterial)&&ct.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,et,J,Z,Rt){W===null&&(W=Ht);let Wt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ct=Fm(I,W,et,J,Z);Mt.setMaterial(J,Wt);let zt=et.index,Jt=1;if(J.wireframe===!0){if(zt=Y.getWireframeAttribute(et),zt===void 0)return;Jt=2}let ie=et.drawRange,we=et.attributes.position,jt=ie.start*Jt,ye=(ie.start+ie.count)*Jt;Rt!==null&&(jt=Math.max(jt,Rt.start*Jt),ye=Math.min(ye,(Rt.start+Rt.count)*Jt)),zt!==null?(jt=Math.max(jt,0),ye=Math.min(ye,zt.count)):we!=null&&(jt=Math.max(jt,0),ye=Math.min(ye,we.count));let sn=ye-jt;if(sn<0||sn===1/0)return;Pt.setup(Z,J,Ct,et,zt);let He,ze=it;if(zt!==null&&(He=C.get(zt),ze=gt,ze.setIndex(He)),Z.isMesh)J.wireframe===!0?(Mt.setLineWidth(J.wireframeLinewidth*se()),ze.setMode(G.LINES)):ze.setMode(G.TRIANGLES);else if(Z.isLine){let Ln=J.linewidth;Ln===void 0&&(Ln=1),Mt.setLineWidth(Ln*se()),Z.isLineSegments?ze.setMode(G.LINES):Z.isLineLoop?ze.setMode(G.LINE_LOOP):ze.setMode(G.LINE_STRIP)}else Z.isPoints?ze.setMode(G.POINTS):Z.isSprite&&ze.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ze.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ln=Z._multiDrawStarts,qt=Z._multiDrawCounts,Vn=Z._multiDrawCount,Ie=zt?C.get(zt).bytesPerElement:1,Us=Xt.get(J).currentProgram.getUniforms();for(let Dn=0;Dn<Vn;Dn++)Us.setValue(G,"_gl_DrawID",Dn),ze.render(Ln[Dn]/Ie,qt[Dn])}else if(Z.isInstancedMesh)ze.renderInstances(jt,sn,Z.count);else if(et.isInstancedBufferGeometry){let Ln=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,qt=Math.min(et.instanceCount,Ln);ze.renderInstances(jt,sn,qt)}else ze.render(jt,sn)};function Mf(I,W,et,J){P!==null&&I.isNodeMaterial&&P.setObject(J,I),nt===!0&&at.setState(I,et,!1),I.transparent===!0&&I.side===Se&&I.forceSinglePass===!1?(I.side=Cn,I.needsUpdate=!0,aa(I,W,J),I.side=Wn,I.needsUpdate=!0,aa(I,W,J),I.side=Se):aa(I,W,J)}this.compile=function(I,W,et=null){et===null&&(et=I),P!==null&&P.renderStart(I,W,et),T=st.get(et),T.init(W),y.push(T),et.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),I!==et&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),$=this.localClippingEnabled,nt=at.init(this.clippingPlanes,$),nt===!0&&at.setGlobalState(this.clippingPlanes,W),P!==null&&Tt.render(T.state.shadowsArray,et,W);let J=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Rt=Z.material;if(Rt)if(Array.isArray(Rt))for(let Wt=0;Wt<Rt.length;Wt++){let Ct=Rt[Wt];Mf(Ct,et,W,Z),J.add(Ct)}else Mf(Rt,et,W,Z),J.add(Rt)}),T=y.pop(),P!==null&&P.renderEnd(),J},this.compileAsync=function(I,W,et=null){let J=this.compile(I,W,et);return new Promise(Z=>{function Rt(){if(J.forEach(function(Wt){let zt=Xt.get(Wt).currentProgram;(zt===void 0||zt.isReady())&&J.delete(Wt)}),J.size===0){Z(I);return}setTimeout(Rt,10)}le.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let ih=null;function Nm(I){ih&&ih(I)}function Sf(){Ns.stop()}function wf(){Ns.start()}let Ns=new yp;Ns.setAnimationLoop(Nm),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(I){ih=I,bt.setAnimationLoop(I),I===null?Ns.stop():Ns.start()},bt.addEventListener("sessionstart",Sf),bt.addEventListener("sessionend",wf),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(I,W);let et=bt.enabled===!0&&bt.isPresenting===!0,J=w!==null&&(U===null||et)&&w.begin(S,U);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(W),W=bt.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,W,U),T=st.get(I,y.length),T.init(W),T.state.textureUnits=oe.getTextureUnits(),y.push(T),lt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?pt.setFromArrayCamera(W):ot.setFromProjectionMatrix(lt,ri,W.reversedDepth),$=this.localClippingEnabled,nt=at.init(this.clippingPlanes,$),E=Et.get(I,b.length),E.init(),b.push(E),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Wt=S.xr.getDepthSensingMesh();Wt!==null&&sh(Wt,W,-1/0,S.sortObjects)}sh(I,W,0,S.sortObjects),E.finish(),P!==null&&P.updateLights(T.state.lightsArray),S.sortObjects===!0&&E.sort(B,tt),$t=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,$t&&Vt.addToRenderList(E,I),this.info.autoReset===!0&&this.info.reset(),nt===!0&&at.beginShadows();let Z=T.state.shadowsArray;if(Tt.render(Z,I,W),nt===!0&&at.endShadows(),(J&&w.hasRenderPass())===!1){let Wt=E.opaque,Ct=E.transmissive;if(T.setupLights(),W.isArrayCamera){let zt=W.cameras;if(Ct.length>0)for(let Jt=0,ie=zt.length;Jt<ie;Jt++){let we=zt[Jt];Af(Wt,Ct,I,we)}$t&&Vt.render(I);for(let Jt=0,ie=zt.length;Jt<ie;Jt++){let we=zt[Jt];Tf(E,I,we,we.viewport)}}else Ct.length>0&&Af(Wt,Ct,I,W),$t&&Vt.render(I),Tf(E,I,W)}U!==null&&D===0&&(oe.updateMultisampleRenderTarget(U),oe.updateRenderTargetMipmap(U)),J&&w.end(S),I.isScene===!0&&I.onAfterRender(S,I,W),Pt.resetDefaultState(),O=-1,X=null,y.pop(),y.length>0?(T=y[y.length-1],oe.setTextureUnits(T.state.textureUnits),nt===!0&&at.setGlobalState(S.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?E=b[b.length-1]:E=null,P!==null&&P.renderEnd()};function sh(I,W,et,J){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)et=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let Wt=W.isArrayCamera?pt:ot;if(!I.frustumCulled||I.intersectsFrustum(Wt)){J&&Bt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(lt);let Ct=mt.update(I),zt=I.material;zt.visible&&E.push(I,Ct,zt,et,Bt.z,null,W)}}else if(I.isMesh||I.isLine||I.isPoints){let Wt=W.isArrayCamera?pt:ot;if(!I.frustumCulled||I.intersectsFrustum(Wt)){let Ct=mt.update(I),zt=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Bt.copy(I.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Bt.copy(Ct.boundingSphere.center)),Bt.applyMatrix4(I.matrixWorld).applyMatrix4(lt)),Array.isArray(zt)){let Jt=Ct.groups;for(let ie=0,we=Jt.length;ie<we;ie++){let jt=Jt[ie],ye=zt[jt.materialIndex];ye&&ye.visible&&E.push(I,Ct,ye,et,Bt.z,jt,W)}}else zt.visible&&E.push(I,Ct,zt,et,Bt.z,null,W)}}}let Rt=I.children;for(let Wt=0,Ct=Rt.length;Wt<Ct;Wt++)sh(Rt[Wt],W,et,J)}function Tf(I,W,et,J){let{opaque:Z,transmissive:Rt,transparent:Wt}=I;T.setupLightsView(et),nt===!0&&at.setGlobalState(S.clippingPlanes,et),J&&Mt.viewport(ht.copy(J)),Z.length>0&&mo(Z,W,et),Rt.length>0&&mo(Rt,W,et),Wt.length>0&&mo(Wt,W,et),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Af(I,W,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){let jt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new tn(1,1,{generateMipmaps:!0,type:jt?on:Yn,minFilter:hs,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let Rt=T.state.transmissionRenderTarget[J.id],Wt=J.viewport||ht;Rt.setSize(Wt.z*S.transmissionResolutionScale,Wt.w*S.transmissionResolutionScale);let Ct=S.getRenderTarget(),zt=S.getActiveCubeFace(),Jt=S.getActiveMipmapLevel();S.setRenderTarget(Rt),S.getClearColor(Q),vt=S.getClearAlpha(),vt<1&&S.setClearColor(16777215,.5),S.clear(),$t&&Vt.render(et);let ie=S.toneMapping;S.toneMapping=ei;let we=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),nt===!0&&at.setGlobalState(S.clippingPlanes,J),mo(I,et,J),oe.updateMultisampleRenderTarget(Rt),oe.updateRenderTargetMipmap(Rt),le.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let ye=0,sn=W.length;ye<sn;ye++){let He=W[ye],{object:ze,geometry:Ln,material:qt,group:Vn}=He;if(qt.side===Se&&ze.layers.test(J.layers)){let Ie=qt.side;qt.side=Cn,qt.needsUpdate=!0,Ef(ze,et,J,Ln,qt,Vn),qt.side=Ie,qt.needsUpdate=!0,jt=!0}}jt===!0&&(oe.updateMultisampleRenderTarget(Rt),oe.updateRenderTargetMipmap(Rt))}S.setRenderTarget(Ct,zt,Jt),S.setClearColor(Q,vt),we!==void 0&&(J.viewport=we),S.toneMapping=ie}function mo(I,W,et){let J=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,Rt=I.length;Z<Rt;Z++){let Wt=I[Z],{object:Ct,geometry:zt,group:Jt}=Wt,ie=Wt.material;ie.allowOverride===!0&&J!==null&&(ie=J),Ct.layers.test(et.layers)&&Ef(Ct,W,et,zt,ie,Jt)}}function Ef(I,W,et,J,Z,Rt){P!==null&&Z.isNodeMaterial&&P.setObject(I,Z),I.onBeforeRender(S,W,et,J,Z,Rt),I.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(S,W,et,J,I,Rt),Z.transparent===!0&&Z.side===Se&&Z.forceSinglePass===!1?(Z.side=Cn,Z.needsUpdate=!0,S.renderBufferDirect(et,W,J,Z,I,Rt),Z.side=Wn,Z.needsUpdate=!0,S.renderBufferDirect(et,W,J,Z,I,Rt),Z.side=Se):S.renderBufferDirect(et,W,J,Z,I,Rt),I.onAfterRender(S,W,et,J,Z,Rt)}function Rf(I){let W=0;for(let et of I)et.texture!==null&&W++;return W}function aa(I,W,et){W.isScene!==!0&&(W=Ht);let J=Xt.get(I),Z=T.state.lights,Rt=T.state.shadowsArray,Wt=Z.state.version,Ct=ct.getParameters(I,Z.state,Rt,W,et,T.state.lightProbeGridArray),zt=ct.getProgramCacheKey(Ct),Jt=J.programs;J.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let ie=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;J.envMap=k.get(I.envMap||J.environment,ie),J.envMapRotation=J.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,Jt===void 0&&(I.addEventListener("dispose",pe),Jt=new Map,J.programs=Jt,J.programVariants=new Map);let we=Jt.get(zt);if(we!==void 0){if(J.currentProgram===we&&J.lightsStateVersion===Wt)return Pf(I,Ct),we}else Ct.uniforms=ct.getUniforms(I),P!==null&&I.isNodeMaterial&&P.build(I,et,Ct),I.onBeforeCompile(Ct,S),we=ct.acquireProgram(Ct,zt),Jt.set(zt,we),J.uniforms=Ct.uniforms;let jt=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(jt.clippingPlanes=at.uniform),Pf(I,Ct),J.needsLights=Om(I),J.lightsStateVersion=Wt,J.needsLights&&(jt.ambientLightColor.value=Z.state.ambient,jt.sunLights.value=Z.state.sun,jt.sunLightShadows.value=Z.state.sunShadow,jt.directionalLights.value=Z.state.directional,jt.directionalLightShadows.value=Z.state.directionalShadow,jt.spotLights.value=Z.state.spot,jt.spotLightShadows.value=Z.state.spotShadow,jt.rectAreaLights.value=Z.state.rectArea,jt.ltc_1.value=Z.state.rectAreaLTC1,jt.ltc_2.value=Z.state.rectAreaLTC2,jt.pointLights.value=Z.state.point,jt.pointLightShadows.value=Z.state.pointShadow,jt.hemisphereLights.value=Z.state.hemi,jt.sunShadowMatrix.value=Z.state.sunShadowMatrix,jt.sunShadowCascade.value=Z.state.sunShadowCascade,jt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,jt.spotLightMatrix.value=Z.state.spotLightMatrix,jt.spotLightMap.value=Z.state.spotLightMap,jt.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.numLightProbeGrids=Rf(T.state.lightProbeGridArray),J.currentProgram=we,J.uniformsList=null,we}function Um(I,W,et,J,Z){let Rt=Xt.get(I),Wt=Rt.currentProgram.id+","+J+","+Z,Ct=Rt.programVariants.get(Wt);return Ct===void 0?(Ct=aa(I,W,et),Rt.programVariants.set(Wt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=J,Rt.toneMapping=Z),Ct}function Cf(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=qr.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function Pf(I,W){let et=Xt.get(I);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function Fm(I,W,et,J,Z){W.isScene!==!0&&(W=Ht),oe.resetTextureUnits();let Rt=W.fog,Wt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Ct=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Te.workingColorSpace,zt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Jt=k.get(J.envMap||Wt,zt),ie=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,we=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),jt=!!et.morphAttributes.position,ye=!!et.morphAttributes.normal,sn=!!et.morphAttributes.color,He=ei;J.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(He=S.toneMapping);let ze=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ln=ze!==void 0?ze.length:0,qt=Xt.get(J),Vn=T.state.lights;if(nt===!0&&($===!0||I!==X)){let Xe=I===X&&J.id===O;at.setState(J,I,Xe)}let Ie=!1,Us=!1;J.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==Vn.state.version||Z.isBatchedMesh&&qt.batching===!1||!Z.isBatchedMesh&&qt.batching===!0||Z.isBatchedMesh&&qt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&qt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&qt.instancing===!1||!Z.isInstancedMesh&&qt.instancing===!0||Z.isSkinnedMesh&&qt.skinning===!1||!Z.isSkinnedMesh&&qt.skinning===!0||Z.isInstancedMesh&&qt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&qt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&qt.instancingMorph===!1&&Z.morphTexture!==null||qt.envMap!==Jt||J.fog===!0&&qt.fog!==Rt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==at.numPlanes||qt.numIntersection!==at.numIntersection)||qt.vertexAlphas!==ie||qt.vertexTangents!==we||qt.morphTargets!==jt||qt.morphNormals!==ye||qt.morphColors!==sn||qt.morphTargetsCount!==Ln||qt.numLightProbeGrids!==Rf(T.state.lightProbeGridArray)?Ie=!0:(qt.outputColorSpace!==Ct||qt.toneMapping!==He)&&(Us=!0):(Ie=!0,qt.__version=J.version);let Dn=qt.currentProgram;(Ie===!0||Us===!0)&&(Dn=Us===!0?Um(J,W,Z,Ct,He):aa(J,W,Z),P&&J.isNodeMaterial&&P.onUpdateProgram(J,Dn,qt));let go=!1,ps=!1,Fs=!1,Re=Dn.getUniforms(),_n=qt.uniforms;if(Mt.useProgram(Dn.program)&&(go=!0,ps=!0,Fs=!0),J.id!==O&&(O=J.id,ps=!0),go||X!==I){Mt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Re.setValue(G,"projectionMatrix",I.projectionMatrix),Re.setValue(G,"viewMatrix",I.matrixWorldInverse);let pn=Re.map.cameraPosition;pn!==void 0&&pn.setValue(G,It.setFromMatrixPosition(I.matrixWorld)),de.logarithmicDepthBuffer&&Re.setValue(G,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Re.setValue(G,"isOrthographic",I.isOrthographicCamera===!0),X!==I&&(X=I,ps=!0,Fs=!0)}if(qt.needsLights&&(Vn.state.sunShadowMap.length>0&&Re.setValue(G,"sunShadowMap",Vn.state.sunShadowMap,oe),Vn.state.directionalShadowMap.length>0&&Re.setValue(G,"directionalShadowMap",Vn.state.directionalShadowMap,oe),Vn.state.spotShadowMap.length>0&&Re.setValue(G,"spotShadowMap",Vn.state.spotShadowMap,oe),Vn.state.pointShadowMap.length>0&&Re.setValue(G,"pointShadowMap",Vn.state.pointShadowMap,oe)),Z.isSkinnedMesh){Re.setOptional(G,Z,"bindMatrix"),Re.setOptional(G,Z,"bindMatrixInverse");let Xe=Z.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Re.setValue(G,"boneTexture",Xe.boneTexture,oe))}Z.isBatchedMesh&&(Re.setOptional(G,Z,"batchingTexture"),Re.setValue(G,"batchingTexture",Z._matricesTexture,oe),Re.setOptional(G,Z,"batchingIdTexture"),Re.setValue(G,"batchingIdTexture",Z._indirectTexture,oe),Re.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Re.setValue(G,"batchingColorTexture",Z._colorsTexture,oe));let di=et.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&F.update(Z,et,Dn),(ps||qt.receiveShadow!==Z.receiveShadow)&&(qt.receiveShadow=Z.receiveShadow,Re.setValue(G,"receiveShadow",Z.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(_n.envMapIntensity.value=W.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=C1()),ps){if(Re.setValue(G,"toneMappingExposure",S.toneMappingExposure),qt.needsLights&&zm(_n,Fs),Rt&&J.fog===!0&&St.refreshFogUniforms(_n,Rt),St.refreshMaterialUniforms(_n,J,ut,At,T.state.transmissionRenderTarget[I.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Xe=M,pn=0;for(let Ei of T.state.lightProbeGridArray)Ei.texture!==null&&(Xe.textures[pn]=Ei.texture,Xe.min[pn]=Ei.boundingBox.min,Xe.max[pn]=Ei.boundingBox.max,Xe.resolution[pn]=Ei.resolution,Xe.intensity[pn]=Ei.intensity,pn++);for(let Ei in Xe)Xe[Ei].length=pn;_n.probesSH.value=Xe.textures,_n.probesMin.value=Xe.min,_n.probesMax.value=Xe.max,_n.probesResolution.value=Xe.resolution,_n.probesIntensity.value=Xe.intensity}qr.upload(G,Cf(qt),_n,oe)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(qr.upload(G,Cf(qt),_n,oe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Re.setValue(G,"center",Z.center),Re.setValue(G,"modelViewMatrix",Z.modelViewMatrix),Re.setValue(G,"normalMatrix",Z.normalMatrix),Re.setValue(G,"modelMatrix",Z.matrixWorld),J.uniformsGroups!==void 0){let Xe=J.uniformsGroups;for(let pn=0,Ei=Xe.length;pn<Ei;pn++){let Lf=Xe[pn];Lt.update(Lf,Dn),Lt.bind(Lf,Dn)}}return Dn}function zm(I,W){I.ambientLightColor.needsUpdate=W,I.sunLights.needsUpdate=W,I.sunLightShadows.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function Om(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,W,et){let J=Xt.get(I);J.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Xt.get(I.texture).__webglTexture=W,Xt.get(I.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){let et=Xt.get(I);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,et=0){U=I,z=W,D=et;let J=null,Z=!1,Rt=!1;if(I){let Ct=Xt.get(I);if(Ct.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(G.FRAMEBUFFER,Ct.__webglFramebuffer),ht.copy(I.viewport),ft.copy(I.scissor),xt=I.scissorTest,Mt.viewport(ht),Mt.scissor(ft),Mt.setScissorTest(xt),O=-1;return}else if(Ct.__webglFramebuffer===void 0)oe.setupRenderTarget(I);else if(Ct.__hasExternalTextures)oe.rebindTextures(I,Xt.get(I.texture).__webglTexture,Xt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ie=I.depthTexture;if(Ct.__boundDepthTexture!==ie){if(ie!==null&&Xt.has(ie)&&(I.width!==ie.image.width||I.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(I)}}let zt=I.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Rt=!0);let Jt=Xt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Jt[W])?J=Jt[W][et]:J=Jt[W],Z=!0):I.samples>0&&oe.useMultisampledRTT(I)===!1?J=Xt.get(I).__webglMultisampledFramebuffer:Array.isArray(Jt)?J=Jt[et]:J=Jt,ht.copy(I.viewport),ft.copy(I.scissor),xt=I.scissorTest}else ht.copy(j).multiplyScalar(ut).round(),ft.copy(H).multiplyScalar(ut).round(),xt=rt;if(et!==0&&(J=A),Mt.bindFramebuffer(G.FRAMEBUFFER,J)&&Mt.drawBuffers(I,J),Mt.viewport(ht),Mt.scissor(ft),Mt.setScissorTest(xt),Z){let Ct=Xt.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ct.__webglTexture,et)}else if(Rt){let Ct=W;for(let zt=0;zt<I.textures.length;zt++){let Jt=Xt.get(I.textures[zt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+zt,Jt.__webglTexture,et,Ct)}}else if(I!==null&&et!==0){let Ct=Xt.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ct.__webglTexture,et)}O=-1};function If(I){let W=Xt.get(I);return(W.__readFormat!==I.format||W.__readType!==I.type)&&(W.__readFormat=I.format,W.__readType=I.type,W.__formatReadable=de.textureFormatReadable(I.format),W.__typeReadable=de.textureTypeReadable(I.type)),W}this.readRenderTargetPixels=function(I,W,et,J,Z,Rt,Wt,Ct=0){if(!(I&&I.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Wt!==void 0&&(zt=zt[Wt]),Array.isArray(zt)&&(zt=zt[0]),zt){let Jt=Mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,zt);try{let ie=I.textures[Ct],we=ie.format,jt=ie.type;I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ct);let ye=If(ie);if(ye.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-J&&et>=0&&et<=I.height-Z&&G.readPixels(W,et,J,Z,_t.convert(we),_t.convert(jt),Rt)}finally{Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(I,W,et,J,Z,Rt,Wt,Ct=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Wt!==void 0&&(zt=zt[Wt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(W>=0&&W<=I.width-J&&et>=0&&et<=I.height-Z){let Jt=Mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,zt);let ie=I.textures[Ct],we=ie.format,jt=ie.type;I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ct);let ye=If(ie);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,sn),G.bufferData(G.PIXEL_PACK_BUFFER,Rt.byteLength,G.STREAM_READ),G.readPixels(W,et,J,Z,_t.convert(we),_t.convert(jt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Jt);let He=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await jd(G,He,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,sn),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Rt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(sn),G.deleteSync(He),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,et=0){let J=Math.pow(2,-et),Z=Math.floor(I.image.width*J),Rt=Math.floor(I.image.height*J),Wt=W!==null?W.x:0,Ct=W!==null?W.y:0;oe.setTexture2D(I,0),Mt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,Wt,Ct,Z,Rt),Mt.unbindTexture()},this.copyTextureToTexture=function(I,W,et=null,J=null,Z=0,Rt=0){let Wt,Ct,zt,Jt,ie,we,jt,ye,sn,He=I.isCompressedTexture?I.mipmaps[Rt]:I.image;if(et!==null)Wt=et.max.x-et.min.x,Ct=et.max.y-et.min.y,zt=et.isBox3?et.max.z-et.min.z:1,Jt=et.min.x,ie=et.min.y,we=et.isBox3?et.min.z:0;else{let Re=Math.pow(2,-Z);Wt=Math.floor(I.width*Re),Ct=Math.floor(I.height*Re),I.isDataArrayTexture?zt=He.depth:I.isData3DTexture?zt=Math.floor(He.depth*Re):zt=1,Jt=0,ie=0,we=0}J!==null?(jt=J.x,ye=J.y,sn=J.z):(jt=0,ye=0,sn=0);let ze=_t.convert(W.format),Ln=_t.convert(W.type),qt;W.isData3DTexture?(oe.setTexture3D(W,0),qt=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(oe.setTexture2DArray(W,0),qt=G.TEXTURE_2D_ARRAY):(oe.setTexture2D(W,0),qt=G.TEXTURE_2D),Mt.activeTexture(G.TEXTURE0),Mt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),Mt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Mt.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let Vn=Mt.getParameter(G.UNPACK_ROW_LENGTH),Ie=Mt.getParameter(G.UNPACK_IMAGE_HEIGHT),Us=Mt.getParameter(G.UNPACK_SKIP_PIXELS),Dn=Mt.getParameter(G.UNPACK_SKIP_ROWS),go=Mt.getParameter(G.UNPACK_SKIP_IMAGES);Mt.pixelStorei(G.UNPACK_ROW_LENGTH,He.width),Mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,He.height),Mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Jt),Mt.pixelStorei(G.UNPACK_SKIP_ROWS,ie),Mt.pixelStorei(G.UNPACK_SKIP_IMAGES,we);let ps=I.isDataArrayTexture||I.isData3DTexture,Fs=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){let Re=Xt.get(I),_n=Xt.get(W),di=Xt.get(Re.__renderTarget),Xe=Xt.get(_n.__renderTarget);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,di.__webglFramebuffer),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let pn=0;pn<zt;pn++)ps&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xt.get(I).__webglTexture,Z,we+pn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xt.get(W).__webglTexture,Rt,sn+pn)),G.blitFramebuffer(Jt,ie,Jt+Wt,ie+Ct,jt,ye,jt+Wt,ye+Ct,G.DEPTH_BUFFER_BIT,G.NEAREST);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||Xt.has(I)){let Re=Xt.get(I),_n=Xt.get(W);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,L),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let di=0;di<zt;di++)ps?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Re.__webglTexture,Z,we+di):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Re.__webglTexture,Z),Fs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_n.__webglTexture,Rt,sn+di):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_n.__webglTexture,Rt),Z!==0?G.blitFramebuffer(Jt,ie,Jt+Wt,ie+Ct,jt,ye,jt+Wt,ye+Ct,G.COLOR_BUFFER_BIT,G.NEAREST):Fs?G.copyTexSubImage3D(qt,Rt,jt,ye,sn+di,Jt,ie,Wt,Ct):G.copyTexSubImage2D(qt,Rt,jt,ye,Jt,ie,Wt,Ct);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Fs?I.isDataTexture||I.isData3DTexture?G.texSubImage3D(qt,Rt,jt,ye,sn,Wt,Ct,zt,ze,Ln,He.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(qt,Rt,jt,ye,sn,He.width,He.height,zt,ze,He.data):G.texSubImage3D(qt,Rt,jt,ye,sn,Wt,Ct,zt,ze,Ln,He):I.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Rt,jt,ye,Wt,Ct,ze,Ln,He.data):I.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Rt,jt,ye,He.width,He.height,ze,He.data):G.texSubImage2D(G.TEXTURE_2D,Rt,jt,ye,Wt,Ct,ze,Ln,He);Mt.pixelStorei(G.UNPACK_ROW_LENGTH,Vn),Mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ie),Mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Us),Mt.pixelStorei(G.UNPACK_SKIP_ROWS,Dn),Mt.pixelStorei(G.UNPACK_SKIP_IMAGES,go),Rt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(qt),Mt.unbindTexture()},this.initRenderTarget=function(I){Xt.get(I).__webglFramebuffer===void 0&&oe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?oe.setTextureCube(I,0):I.isData3DTexture?oe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?oe.setTexture2DArray(I,0):oe.setTexture2D(I,0),Mt.unbindTexture()},this.resetState=function(){z=0,D=0,U=null,Mt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var Za=[{id:"neon",name:"Metropol",info:"G\xFCn bat\u0131m\u0131nda \u015Fehir. T\xFCnel, geni\u015F bulvar, rampalar. Dengeli.",theme:"neon",shift:.045,P:[[-250,0,-205],[-60,0,-212],[130,0,-210],[270,2,-195],[345,6,-125],[320,10,-30],[215,12,12],[178,9,90],[250,5,165],[235,2,255],[110,0,280],[10,3,205],[-60,7,105],[-150,8,115],[-200,5,225],[-310,1,245],[-385,0,130],[-375,0,-90],[-335,0,-180]],w:[[0,11],[260,12.5],[360,11],[1560,11],[1650,13],[2120,13],[2210,11]],tunnel:[1890,2060],alt:{a:392,b:712,o:31,w:5.6,ease:88},ramps:[{s:205,l:17,d:-5.5,w:4,h:2.3},{s:548,l:15,d:31,w:4.2,h:2.3,alt:1},{s:1262,l:15,d:4.5,w:4.2,h:2.1},{s:1745,l:19,d:0,w:4.6,h:2.9}],solids:[{k:"blok",s:905,d:0,w:1.4,l:3.2},{k:"blok",s:1090,d:-6.6,w:1.4,l:3.2},{k:"varil",s:1480,d:3},{k:"varil",s:1484,d:-4}],hazards:[],rows:[120,330,820,985,1160,1400,1600,1850,2085,2290]},{id:"sahil",name:"Coastal Run",info:"A\xE7\u0131k havada sahil yolu. Uzun d\xFCzl\xFCkler, k\xF6pr\xFCler. Y\u0131k\u0131k k\xF6pr\xFC kestirme ama riskli.",theme:"sahil",shift:.03,P:[[-430,4,-250],[-200,4,-262],[60,4,-258],[300,5,-250],[440,8,-190],[470,14,-60],[410,20,50],[300,24,85],[215,21,160],[250,14,260],[170,9,335],[20,7,330],[-120,8,262],[-190,12,150],[-290,14,95],[-400,11,150],[-500,7,120],[-545,5,0],[-530,4,-150]],w:[[0,12.5],[640,12.5],[760,10],[1160,10],[1300,12],[1800,12],[1900,10.5],[2400,10.5],[2520,12.5]],bridges:[[300,560],[1470,1700]],alt:{a:1890,b:2215,o:-36,w:6,ease:92,gap:[2052,2102]},ramps:[{s:2033,l:19,d:-36,w:5.6,h:1.9,alt:1},{s:455,l:19,d:6.5,w:4.6,h:2.8},{s:1610,l:18,d:-5,w:4.6,h:2.7}],solids:[{k:"blok",s:880,d:5.2,w:1.3,l:3},{k:"blok",s:1250,d:-4,w:1.3,l:3}],hazards:[{k:"yag",s:1075,d:-3.5,r:4},{k:"yag",s:2440,d:4,r:4.2}],rows:[140,360,700,960,1330,1520,1800,1985,2330,2560]},{id:"sanayi",name:"Industrial Zone",info:"Kapal\u0131 havada liman ve fabrikalar. Dar ge\xE7itler, alevler, variller. Kestirme \xE7ok, hata affetmez.",theme:"sanayi",shift:.04,P:[[-190,0,-190],[-40,0,-196],[110,0,-190],[205,1,-150],[222,3,-55],[150,5,5],[60,5,20],[25,4,90],[95,2,140],[205,1,165],[215,0,255],[110,0,295],[-30,0,285],[-115,2,225],[-130,4,130],[-205,4,75],[-300,2,95],[-355,0,20],[-335,0,-95],[-280,0,-170]],w:[[0,10.5],[210,10.5],[290,9],[520,9],[600,10],[700,8.2],[830,8.2],[920,10],[1180,10],[1260,9.2],[1420,9.2],[1500,9.6],[1750,10.5]],alt:{a:948,b:1238,o:28,w:5.4,ease:76},ramps:[{s:150,l:15,d:5,w:3.8,h:2.2},{s:1085,l:15,d:28,w:4.4,h:2.3,alt:1},{s:1585,l:17,d:-4,w:4.2,h:2.6}],solids:[{k:"konteyner",s:372,d:-5.4,w:1.4,l:6.2},{k:"konteyner",s:462,d:5.4,w:1.4,l:6.2},{k:"konteyner",s:1375,d:-5.4,w:1.4,l:6.2},{k:"varil",s:655,d:3},{k:"varil",s:660,d:-3.6},{k:"varil",s:1010,d:0},{k:"varil",s:1160,d:-5},{k:"varil",s:1164,d:5},{k:"varil",s:1700,d:0},{k:"varil",s:1703,d:4.5},{k:"blok",s:1505,d:3.5,w:1.4,l:3}],hazards:[{k:"alev",s:765,d:-3.6,r:3.1,t:0},{k:"alev",s:800,d:3.6,r:3.1,t:2.1},{k:"alev",s:1120,d:3.5,r:3.6,t:1},{k:"yag",s:565,d:-2.5,r:3.8},{k:"yag",s:1460,d:2.5,r:3.6}],rows:[105,300,540,720,880,1055,1290,1440,1650,1790]}],Ft=null,xe=0,he=0,Ce=2,je,Xn,Ye,Sn,wn,Je,bc,Le,Kn,Iu=-1,Ps=s=>(s%he+he)%he,P1=(s,t)=>{if(t<s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<s[e][0]){let n=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return s[e-1][1]+(s[e][1]-s[e-1][1])*n*n*(3-2*n)}return s[s.length-1][1]},Ip=s=>(s=s<0?0:s>1?1:s,s*s*s*(s*(s*6-15)+10)),en=s=>{let t=Ft.alt;return!t||s<t.a||s>t.b?NaN:t.o*Ip((s-t.a)/t.ease)*Ip((t.b-s)/t.ease)};function Yr(s){if(s=Za[s]?s:0,s===Iu)return Ft;Iu=s,Ft=Za[s];let t=new Ea(Ft.P.map(i=>new q(i[0],i[1],i[2])),!0,"centripetal");t.arcLengthDivisions=4e3,xe=t.getLength(),he=Math.floor(xe/2),Ce=xe/he;let e=()=>new Float32Array(he);je=e(),Xn=e(),Ye=e(),Sn=e(),wn=e(),Je=e(),bc=e(),Le=e(),Kn=e();for(let i=0;i<he;i++){let r=t.getPointAt((i/he+Ft.shift)%1);je[i]=r.x,Xn[i]=r.y,Ye[i]=r.z}for(let i=0;i<he;i++){let r=Ps(i-1),a=Ps(i+1),o=je[a]-je[r],l=Ye[a]-Ye[r],c=Math.hypot(o,l);Sn[i]=o/c,wn[i]=l/c,bc[i]=(Xn[a]-Xn[r])/(2*Ce),Le[i]=P1(Ft.w,i*Ce),Kn[i]=en(i*Ce)}let n=e();for(let i=0;i<he;i++){let r=Ps(i-2),a=Ps(i+2);n[i]=(Sn[r]*wn[a]-wn[r]*Sn[a])/(4*Ce)}for(let i=0;i<he;i++){let r=0;for(let a=-4;a<=4;a++)r+=n[Ps(i+a)];Je[i]=r/9}return Ft}var Lp=()=>Iu,ve=s=>Math.floor(fn(s)/Ce)%he,fn=s=>(s%xe+xe)%xe;function Mi(s,t,e){e=e||{};let n=fn(s)/Ce,i=Math.floor(n)%he,r=n-Math.floor(n),a=Le[i]+(Le[(i+1)%he]-Le[i])*r,o=en(fn(s));if(e.lo=-a,e.hi=a,e.alt=0,e.split=!1,o===o){let l=Ft.alt.w,c=o-l,u=o+l;if(c<=a&&u>=-a)e.lo=Math.min(-a,c),e.hi=Math.max(a,u);else{e.split=!0;let f=o>0?(a+c)/2:(-a+u)/2;(o>0?t>f:t<f)&&(e.lo=c,e.hi=u,e.alt=1)}}return e}var I1=(s,t,e)=>{let n=fn(t-s.s);return n<=s.l&&Math.abs(e-s.d)<=s.w?n/s.l:-1};function Is(s,t,e){for(let i of Ft.ramps){let r=I1(i,s,t);if(r>=0)return e+i.h*r*r*(1.55-.55*r)}let n=Ft.alt&&Ft.alt.gap;return n&&s>n[0]&&s<n[1]&&Mi(s,t).alt?e-60:e}function Gt(s,t,e){e=e||{},s=fn(s);let n=s/Ce,i=Math.floor(n)%he,r=(i+1)%he,a=n-Math.floor(n),o=je[i]+(je[r]-je[i])*a,l=Ye[i]+(Ye[r]-Ye[i])*a,c=Sn[i]+(Sn[r]-Sn[i])*a,u=wn[i]+(wn[r]-wn[i])*a,f=Math.hypot(c,u);return c/=f,u/=f,e.y=Xn[i]+(Xn[r]-Xn[i])*a,e.tx=c,e.tz=u,e.x=o-u*(t||0),e.z=l+c*(t||0),e.h=Math.atan2(c,u),e.k=Je[i],e.sl=bc[i],e}function $a(s,t,e,n){let i=0,r=1e18;if(e<0)for(let _=0;_<he;_++){let M=(je[_]-s)**2+(Ye[_]-t)**2;M<r&&(r=M,i=_)}else for(let _=-16;_<=16;_++){let M=Ps(e+_),E=(je[M]-s)**2+(Ye[M]-t)**2;E<r&&(r=E,i=M)}let a=s-je[i],o=t-Ye[i],l=a*Sn[i]+o*wn[i],c=-a*wn[i]+o*Sn[i],u=1/Math.max(.3,1-Je[i]*c),f=l*u;n.i=i,n.s=fn(i*Ce+f);let h=f>0?Ps(i+1):Ps(i-1),d=Math.min(1,Math.abs(f)/Ce),p=Sn[i]+(Sn[h]-Sn[i])*d,x=wn[i]+(wn[h]-wn[i])*d,g=Math.hypot(p,x);p/=g,x/=g;let m=je[i]+(je[h]-je[i])*d,v=Ye[i]+(Ye[h]-Ye[i])*d;return n.d=-(s-m)*x+(t-v)*p,n.y=Xn[i]+(Xn[h]-Xn[i])*d,n.tx=p,n.tz=x,n.k=Je[i],n.sl=bc[i],n}function ln(s,t){let e=1e18,n=0;for(let r=0;r<he;r+=2){let a=(je[r]-s)**2+(Ye[r]-t)**2;a<e&&(e=a,n=r)}let i=Math.sqrt(e)-Le[n];if(Ft.alt)for(let r=Math.floor(Ft.alt.a/Ce);r<Ft.alt.b/Ce;r+=2){let a=Kn[r];if(a!==a)continue;let o=Math.hypot(je[r]-wn[r]*a-s,Ye[r]+Sn[r]*a-t)-Ft.alt.w;o<i&&(i=o)}return i}Yr(0);var Ze=[{id:"kor",name:"Kor GT",tag:"Dengeli",top:63,acc:25,grip:49,mass:1,hp:180,turn:9,dr:1,xp:0},{id:"boz",name:"Bozk\u0131r V8",tag:"H\u0131zl\u0131 kalk\u0131\u015F",top:62.5,acc:30,grip:44,mass:1.2,hp:198,turn:7.6,dr:1.25,xp:0},{id:"kale",name:"Kale 4x4",tag:"Dayan\u0131kl\u0131",top:61,acc:25,grip:55,mass:1.6,hp:261,turn:7.2,dr:.85,xp:0},{id:"sim",name:"Simge R",tag:"H\u0131zl\u0131 ve k\u0131r\u0131lgan",top:65.5,acc:24,grip:50,mass:.85,hp:148,turn:10,dr:.9,xp:0},{id:"cita",name:"\xC7\u0131ta RS",tag:"Viraj ustas\u0131",top:61,acc:29,grip:55,mass:.8,hp:158,turn:11.5,dr:1,xp:2500},{id:"tul",name:"Tulpar",tag:"Drift ustas\u0131",top:63.5,acc:26,grip:46,mass:1,hp:176,turn:9.6,dr:1.6,xp:6e3},{id:"bal",name:"Balaban",tag:"Tank gibi",top:61.5,acc:23,grip:44,mass:2,hp:324,turn:6.6,dr:.75,xp:11e3},{id:"met",name:"Meteor LM",tag:"En h\u0131zl\u0131",top:67,acc:23.5,grip:52,mass:.75,hp:126,turn:10.5,dr:.8,xp:18e3},{id:"vol",name:"Volta E",tag:"An\u0131nda tork",top:62,acc:33,grip:49,mass:1.25,hp:180,turn:9,dr:.9,xp:4e3},{id:"vez",name:"Vezir",tag:"A\u011F\u0131r ve dengeli",top:63,acc:25,grip:50,mass:1.35,hp:216,turn:7.8,dr:1.05,xp:0},{id:"fin",name:"F\u0131nd\u0131k",tag:"Minik ve \xE7evik",top:59.5,acc:31,grip:58,mass:.6,hp:133,turn:13,dr:1.1,xp:1200},{id:"sal",name:"Saltanat",tag:"Uzun ve heybetli",top:62,acc:24,grip:46,mass:1.8,hp:288,turn:6.8,dr:1.35,xp:9e3}],Jn={gudum:{name:"G\xFCd\xFCm",col:"#f2503f"},dalga:{name:"Dalga",col:"#a878e8"},atis:{name:"At\u0131\u015F",col:"#f0a83c"},simsek:{name:"\u015Eim\u015Fek",col:"#4f9be8"},mayin:{name:"May\u0131n",col:"#e85fae"},nitro:{name:"Nitro",col:"#5fd487"},kalkan:{name:"Kalkan",col:"#6fd3e6"},tamir:{name:"Tamir",col:"#f3f6ff"}},$s=Object.keys(Jn),Tn=["#a3161c","#12427e","#c98a12","#1f5b3a","#d5d8da","#b8450f","#3f2c66","#15606b","#7d7f83","#6d7a1f","#16181c","#7a5230"],Np=["Orijinal","Spor","Be\u015F kol","Aero"],no=[["Kapal\u0131",null],["Ara\xE7 rengi","oto"],["Buz","#5fe6ff"],["K\u0131rm\u0131z\u0131","#ff3a2a"],["Ye\u015Fil","#7fe04a"],["Turuncu","#ff8a2a"],["Mor","#8f6bff"]],Up=["D\xFCz","Yar\u0131\u015F \u015Feridi","\u0130ki renk","\xC7apraz","Petek","Y\u0131rt\u0131k"],vc=[["Ye\u015Fil","#46ff86"],["Mavi","#3da2ff"],["Alev","#ff8a2a"],["Pembe","#ff4fc0"]],L1=["Poyraz","\u015Eahin","Lodos","Tufan","Bora","Kaya","Demir","Ate\u015F","Y\u0131ld\u0131z","Karan","Efe","Alaz"],Dp=["gudum","gudum","gudum","atis","atis","atis","dalga","dalga","mayin","mayin","mayin","nitro","nitro","kalkan","kalkan","tamir","tamir","simsek"],Ge=(s,t,e)=>s<t?t:s>e?e:s,Qa=(s,t)=>s+Math.random()*(t-s),dn=(s,t)=>{let e=fn(s-t);return e>xe/2?e-xe:e},to=s=>Math.atan2(Math.sin(s),Math.cos(s)),Fp=()=>Dp[Math.random()*Dp.length|0],Lu=27;function zp(){let s=[],t=(e,n,i)=>{let r=Gt(e,n);s.push({s:e,d:n,x:r.x,y:r.y+(i||0),z:r.z,type:Fp(),cd:0})};for(let e of Ft.rows){let n=Le[ve(e)]-3.6,i=en(e);for(let r=0;r<4;r++)t(e,-n+r*n*2/3);i===i&&Math.abs(i)>16&&t(e,i)}for(let e of Ft.ramps)t(fn(e.s+e.l+16),e.alt?en(fn(e.s+e.l+16)):e.d,3.6);return s}var kp={kolay:{corner:.7,cap:.87,react:.34,noise:2.2,fire:2.8,boost:.25,drift:0,alt:.15,dodge:.12,smart:.3},orta:{corner:.81,cap:.955,react:.18,noise:.8,fire:1.4,boost:.7,drift:.22,alt:.4,dodge:.5,smart:.7},zor:{corner:.9,cap:1.01,react:.09,noise:.2,fire:.6,boost:1,drift:.6,alt:.6,dodge:.85,smart:1}},eo=class{constructor(t,{bots:e=8,diff:n="orta",laps:i=3,track:r=0}={}){Yr(r),this.track=r,this.laps=i,this.diff=kp[n]||kp.orta,this.t=-4.2,this.over=!1,this.ev=[],this.shots=[],this.mines=[],this.domes=[],this.waves=[],this.nid=1,this.cars=[],this.firstDone=0,this.stat={};let a=new Set(t.map(f=>f.col)),o=Tn.map((f,h)=>h).filter(f=>!a.has(f)),l=[...L1].sort(()=>Math.random()-.5),c=f=>Math.random()*f|0,u=[];for(let f=0;f<e;f++)u.push({id:"b"+f,name:l[f%12],car:c(12),col:o.length?o.splice(c(o.length),1)[0]:f%12,rim:c(4),neon:0,kap:Math.random()<.55?0:c(6),nit:c(4),bot:!0});if([...u,...t].forEach((f,h)=>{let d=Ze[f.car]||Ze[0],p=xe-10-h*7,x=h%2?4.2:-4.2,g=Gt(p,x);this.cars.push({n:h,id:f.id,name:f.name,car:f.car,col:f.col,rim:f.rim|0,neon:f.neon|0,kap:f.kap|0,nit:f.nit|0,bot:!!f.bot,human:!f.bot,spec:d,x:g.x,y:g.y,z:g.z,ry:g.y,h:g.h,v:0,vl:0,yaw:0,s:p,d:x,i:-1,lap:-1,hp:d.hp,slots:[],in:{st:0,g:0,b:0,n:0},nitro:0,shield:0,shHp:0,shock:0,spin:0,dead:0,ghost:0,air:!1,airT:0,vy:0,sus:0,susV:0,pitch:0,roll:0,stuck:0,done:0,pos:h+1,wrecks:0,kills:0,lapT:0,best:0,axl:0,warn:0,warnD:0,lastHit:null,boost:25,bo:!1,drift:0,dd:0,dr:0,dq:0,da:0,dT:0,dP:0,oil:0,cd:0,lockT:0,lock:-1,mineD:99,pts:0,rel:{},hz:0,tg:x,tgT:0,fireT:Qa(2,6),jink:0,sti:0,seen:{},alt:!1,altL:-9,skill:Qa(.985,1.015),st:{nm:0,air:0,drift:0,hits:0}})}),this.pads=zp(),this.solids=Ft.solids.map(f=>{let h=Gt(f.s,f.d);return{...f,x:h.x,y:h.y,z:h.z,h:h.h,off:0}}),this.hz=Ft.hazards.map(f=>{let h=Gt(f.s,f.d);return{...f,x:h.x,y:h.y,z:h.z,on:f.k!=="alev"}}),this.KA=new Float32Array(he),Ft.alt)for(let f=Math.floor(Ft.alt.a/Ce)+4;f<Ft.alt.b/Ce-4;f++){let h=g=>Gt(f*Ce+g,en(f*Ce+g)||0),d=h(-6),p=h(0),x=h(6);this.KA[f]=-to(Math.atan2(x.x-p.x,x.z-p.z)-Math.atan2(p.x-d.x,p.z-d.z))/Math.max(3,(Math.hypot(x.x-p.x,x.z-p.z)+Math.hypot(p.x-d.x,p.z-d.z))/2)}this.rank()}prog(t){return t.lap*xe+t.s}car(t){return this.cars.find(e=>e.id===t)}emit(t,e){this.ev.push(Object.assign({t},e))}gain(t,e,n){t.done||(t.boost=Math.min(100,t.boost+e),t.pts+=n|0)}rank(){let t=[...this.cars].sort((e,n)=>e.done&&n.done?e.done-n.done:e.done?-1:n.done?1:this.prog(n)-this.prog(e));t.forEach((e,n)=>e.pos=n+1),this.order=t}cycle(t){t.slots.length>1&&(t.slots.push(t.slots.shift()),t.lockT=0,this.emit("cyc",{c:t.n}))}hurt(t,e,n,i,r){if(t.dead||t.ghost>0||t.done||t.shield>0&&(t.shHp-=e,this.t-(t.blk||-9)>.12&&this.emit("block",{c:t.n,x:t.x,y:t.y,z:t.z}),t.blk=this.t,t.shHp>0||(t.shield=0,e=-t.shHp,this.emit("sbreak",{c:t.n,x:t.x,y:t.y,z:t.z}),e<3)))return!1;t.hp-=e,n&&(t.lastHit=n);let a=r||"carpma",o=this.stat[a]=this.stat[a]||{n:0,d:0,k:0};return o.n++,o.d+=e,this.emit("hit",{c:t.n,x:t.x,y:t.y+1,z:t.z,p:i||1,o:n&&n!==t?n.n:-1}),n&&n!==t&&(n.st.hits++,this.gain(n,3,Math.round(e)*2)),t.hp<=0&&(t.hp=0,o.k++,this.wreck(t,n)),!0}wreck(t,e){let n=t.v*.9;t.dead=2.3,t.wrecks++,t.dr=0,t.v*=.3,t.nitro=0,t.shield=0,t.drift=0,t.bo=!1,this.emit("boom",{c:t.n,x:t.x,y:t.y+1,z:t.z,vx:Math.sin(t.h)*n,vz:Math.cos(t.h)*n}),e&&e!==t&&(e.kills++,this.gain(e,20,300),this.emit("kill",{c:e.n,o:t.n}))}blast(t,e,n,i,r,a,o,l){for(let c of this.cars){if(c.dead||Math.abs(c.y-e)>4)continue;let u=c.x-t,f=c.z-n,h=Math.hypot(u,f);if(h>i)continue;let d=1-.6*h/i;this.hurt(c,r*d,a===c?null:a,1.6*d,o)&&!c.dead&&(this.shove(c,u/(h||1),f/(h||1),l*d/c.spec.mass),c.v*=1-.4*d,c.spin=Math.max(c.spin,.75*d),c.yaw+=(Math.random()<.5?2.6:-2.6)*d,!c.air&&d>.5&&(c.air=!0,c.airT=0,c.hop=1,c.vy=5.5*d/Math.sqrt(c.spec.mass),c.y+=.05))}for(let c of this.solids)c.k==="varil"&&!c.off&&Math.hypot(c.x-t,c.z-n)<i+1.8&&this.barrel(c,a)}barrel(t,e){t.off||(t.off=14,this.emit("burst",{x:t.x,y:t.y+1,z:t.z,k:"varil"}),this.blast(t.x,t.y,t.z,7.5,26,e,"varil",16))}use(t,e){if(this.t<0||t.dead||t.done||t.cd>0||!t.slots.length)return!1;let n=t.slots[0],i=Math.sin(t.h),r=Math.cos(t.h),a=n.t,o=!1;if(t.cd=a==="atis"?.17:.32,a==="gudum"){let l=null;if(!e)t.lock>=0&&t.lockT>.5&&(l=this.cars[t.lock]);else{let c=110;for(let u of this.cars){if(u===t||u.dead||u.done)continue;let f=dn(t.s,u.s);f>2&&f<c&&(c=f,l=u)}}this.shots.push({id:this.nid++,k:a,own:t,tgt:l,dir:e?-1:1,s:fn(t.s+(e?-3:3)),d:t.d,vd:0,sp:e?48:Math.max(86,t.v+30),life:e?3:5,x:t.x,y:t.y+1,z:t.z})}else if(a==="atis"){let l=e?-1:1;this.shots.push({id:this.nid++,k:a,own:t,x:t.x+i*3*l,y:t.y+.8,z:t.z+r*3*l,vx:i*(l*115+t.v*.6),vz:r*(l*115+t.v*.6),i:t.i,life:1.5}),n.n--,o=n.n>0}else if(a==="dalga")this.waves.push({c:t,r:1,hit:new Set([t])}),this.emit("wave",{c:t.n,x:t.x,y:t.y,z:t.z});else if(a==="simsek"){let l=new Set,c=this.order.find(d=>!d.done&&d!==t)||t,u=this.prog(c)>this.prog(t)?fn(c.s+64+c.v*.75):fn(t.s-26),f=Le[ve(u)];[-.62,0,.62].forEach((d,p)=>{let x=fn(u+(p%2?15:0)),g=Gt(x,d*f);this.domes.push({id:this.nid++,own:t,s:x,d:d*f,x:g.x,y:g.y,z:g.z,life:4.6,arm:.65,hit:l})});let h=Gt(u,0);this.emit("storm",{c:t.n,x:h.x,y:h.y,z:h.z})}else if(a==="mayin"){let l=fn(t.s+(e?-5.5:46)),c=Mi(l,t.d),u=Ge(t.d,c.lo+1.5,c.hi-1.5),f=Gt(l,u);this.mines.push({id:this.nid++,own:t,s:l,d:u,x:f.x,y:f.y,z:f.z,life:40,arm:.45}),this.mines.length>24&&this.mines.shift()}else a==="nitro"?(t.nitro=2,t.v+=9):a==="kalkan"?(t.shield=6.5,t.shHp=60):a==="tamir"&&(t.hp=Math.min(t.spec.hp,t.hp+t.spec.hp*.55),t.shock=0);return this.emit("use",{c:t.n,k:a,x:t.x,y:t.y,z:t.z,b:e?1:0}),o||(t.slots.shift(),t.lockT=0),!0}shove(t,e,n,i){let r=Math.sin(t.h),a=Math.cos(t.h);t.v+=(e*r+n*a)*i,t.vl+=(-e*a+n*r)*i}bot(t,e){let n=t.in,i=this.diff,r=t.spec,a=Ft.alt;t.tgT-=e,t.jink-=e,a&&t.altL!==t.lap&&dn(a.a,t.s)<45&&dn(a.a,t.s)>0&&(t.altL=t.lap,t.alt=Math.random()<i.alt*(a.gap?t.hp>r.hp*.35?.8:.4:1)),a&&(t.s>a.b||t.s<a.a-60)&&(t.alt=!1);let o=11+t.v*.42,l=fn(t.s+o),c=M=>{let E=en(M);if(t.alt&&E===E)return E;let T=Le[ve(M)]-2.2;return Ge(Je[ve(M+22)]*270,-T,T)};if(t.tgT<=0){t.tgT=i.react*Qa(.8,1.3);let M=Mi(l,t.alt?en(l)||t.d:Ge(t.d,-Le[ve(l)],Le[ve(l)])),E=M.lo+2.2,T=M.hi-2.2,b=c(l),y=1e9,w=t.tg;for(let R=0;R<=10;R++){let P=E+(T-E)*R/10,A=Math.abs(P-b)*(t.alt?.9:.24)+Math.abs(P-t.d)*.16;for(let L of this.solids){if(L.off)continue;let N=dn(L.s,t.s);N>-2&&N<100&&Math.abs(P-L.d)<(L.w||1)+1.9&&(A+=(L.k==="varil"?16:44)*(1.05-N/110))}for(let L of this.hz){let N=dn(L.s,t.s);N>0&&N<75&&Math.abs(P-L.d)<L.r+.8&&(A+=(L.k==="alev"?11:6)*i.smart)}for(let L of this.mines){let N=dn(L.s,t.s);N>0&&N<70&&Math.abs(P-L.d)<3.6&&this.see(t,L)&&(A+=18)}for(let L of this.domes){let N=dn(L.s,t.s);N>0&&N<95&&L.own!==t&&Math.abs(P-L.d)<5.2&&this.see(t,L)&&(A+=20)}for(let L of Ft.ramps){let N=dn(L.s+L.l,t.s);if(N>0&&N<90&&!L.alt){let z=Math.abs(P-L.d);z>L.w-1.3&&z<L.w+1.5?A+=9:z<L.w-1.3&&(A-=2.2*i.smart)}}for(let L of this.cars){if(L===t||L.dead||Math.abs(L.d-t.d)>14)continue;let N=dn(L.s,t.s);N>2&&N<20?Math.abs(P-L.d)<2.5&&(A+=L.v<t.v+2?10*(1-N/24):-1.2*i.smart):Math.abs(N)<4.5&&(L.d-t.d)*(P-L.d)>0&&(A+=7)}if(t.slots.length<3)for(let L of this.pads){if(L.cd>0||L.y-Gt(L.s,0).y>2)continue;let N=dn(L.s,t.s);N>9&&N<105&&Math.abs(P-L.d)<1.4&&(A-=5.5*(1.1-N/120))}A<y&&(y=A,w=P)}t.tg=w+Qa(-1,1)*i.noise;let S=this.shots.find(R=>R.tgt===t&&Math.abs(dn(R.s,t.s))<30);S&&!t.seen["s"+S.id]&&(t.seen["s"+S.id]=1,Math.random()<i.dodge&&!this.useKind(t,["kalkan","dalga"])&&(t.jink=.62,t.jd=t.d>0?-1:1))}let u=Mi(l,t.alt&&en(l)||t.tg),f=Ge(t.alt&&en(l)===en(l)?en(l)+Ge(t.tg-en(l),-2,2):t.tg,u.lo+1.9,u.hi-1.9),h=Gt(l,f),d=t.dd?0:Math.atan2(t.vl,Math.max(8,t.v)),p=to(Math.atan2(h.x-t.x,h.z-t.z)-t.h+d),x=t.alt&&en(t.s)===en(t.s)?this.KA[ve(t.s+t.v*.12)]:Je[ve(t.s+t.v*.12)];n.st=Ge(-p*(t.dd?3.3:Math.max(2.4,2.3/o*t.v*t.v/r.grip*1.25))-(t.dd?0:(t.yaw-x*t.v)*.12),-1,1),t.jink>0&&(n.st=t.jd);let g=r.top*i.cap*t.skill+(t.bo||t.nitro>0?30:0),m=r.grip*i.corner;for(let M=0;M<110;M+=8){let E=fn(t.s+M),T=ve(E),b=Math.abs(t.alt&&en(E)===en(E)?this.KA[T]:Je[T]);b>.002&&(g=Math.min(g,Math.sqrt(m/b+48*M)))}t.alt&&a&&a.gap&&dn(a.gap[0],t.s)>0&&dn(a.gap[0],t.s)<75&&(g=99);let v=Math.abs(Je[ve(t.s+12)]);n.g=t.v<g?1:0,n.b=t.v>g+4?1:0,t.bdr=!1,v>.0135&&t.v>36&&i.drift&&!t.alt&&(t.wd!==ve(t.s/60)&&(t.wd=ve(t.s/60),t.wdr=Math.random()<i.drift),t.wdr&&Math.abs(n.st)>.45&&n.st*Je[ve(t.s+12)]>0&&(n.b=1,n.g=1,t.bdr=!0));let _=!0;for(let M=0;M<100;M+=14)Math.abs(Je[ve(t.s+M)])>.0065&&(_=!1);n.n=t.boost>(t.bo?2:40)&&(_||t.alt&&a.gap&&t.s<a.gap[0]&&t.s>a.gap[0]-90&&t.v<50)&&!t.air&&Math.sin(this.t*.2+t.n*2.1)<i.boost*2-1?1:0,t.fireT-=e,t.fireT<=0&&t.slots.length&&this.t>3.5&&(t.fireT=Qa(.7,1.3)*i.fire,this.botFire(t))}see(t,e){let n="o"+e.id;return t.seen[n]===void 0&&(t.seen[n]=Math.random()<.25+.75*this.diff.dodge),t.seen[n]}useKind(t,e){for(let n=0;n<t.slots.length;n++)if(e.includes(t.slots[n].t)){for(;!e.includes(t.slots[0].t);)t.slots.push(t.slots.shift());return this.use(t)}return!1}botFire(t){let e=this.diff,n=999,i=999,r=0,a=!1,o=!1;for(let u of this.cars){if(u===t||u.dead||u.done||u.ghost>0)continue;let f=dn(u.s,t.s),h=Math.hypot(u.x-t.x,u.z-t.z);f>0?n=Math.min(n,f):(i=Math.min(i,-f),-f<40&&Math.abs(u.d-t.d)<2.6&&(o=!0)),h<13&&r++,f>4&&f<62&&Math.abs(to(Math.atan2(u.x-t.x,u.z-t.z)-t.h))*h<(e.smart>.6?1.7:3)&&(a=!0)}let l=this.shots.some(u=>u.tgt===t),c=t.slots.length;for(let u=0;u<c;u++){let f=t.slots[0].t,h=!1,d=!1;if(f==="gudum")if(n<170){if(t.lockT>.55||e.smart<.5&&n<70)h=!0;else if(n<150&&t.lock>=0){t.fireT=.2;return}}else i<60&&(h=!0,d=!0);else f==="atis"?a?(h=!0,t.fireT=.2):o&&i<30&&e.smart>.6?(h=d=!0,t.fireT=.25):n<70&&e.smart>.6&&(t.fireT=Math.min(t.fireT,.15)):f==="dalga"?h=r>(e.smart>.8&&c<3?1:0)||l:f==="mayin"?(h=i<(o?55:28),d=!0):f==="nitro"?h=Math.abs(Je[ve(t.s+20)])<.005&&Math.abs(Je[ve(t.s+70)])<.009&&!t.air:f==="kalkan"?h=l||e.smart>.6&&r>2:f==="tamir"?h=t.hp<t.spec.hp*(e.smart>.6?.5:.75):f==="simsek"&&(h=t.pos>1||i<50);if(h){this.use(t,d);return}c>1&&t.slots.push(t.slots.shift())}c===3&&Math.random()<.18*(1.4-e.smart)&&this.use(t,t.slots[0].t==="mayin")}move(t,e,n){let i=t.spec,r=t.in,a=t.oil>0;{let A=r.st,L=A-t.sti,N=t.human&&!t.away&&!t.done,z=A*t.sti<0?N?13:15:Math.abs(A)<Math.abs(t.sti)?11:N?Math.max(2.6,4.4-Math.max(0,t.v)*.034):7.5-Math.max(0,t.v)*.035;N?(t.sti+=Ge(L*40,-z,z)*e,!A&&Math.abs(t.sti)<.004&&(t.sti=0)):t.sti+=Ge(L,-z*e,z*e)}let o=t.sti,l=i.top,c=t.v;t.done&&(l*=.6),t.shock>0&&(l*=.5),t.slip=0;for(let A of this.cars)if(A!==t&&!A.dead){let L=dn(A.s,t.s);L>4&&L<26&&Math.abs(A.d-t.d)<1.9&&(t.slip=1)}t.slip&&(l*=1.04,t.boost=Math.min(100,t.boost+4*e)),t.bo=!!r.n&&t.boost>0&&t.v>4&&!t.done&&t.shock<=0,t.bo&&(t.boost=Math.max(0,t.boost-27*e),l*=1.17),t.nitro>0&&(l*=1.33);let u=t.spin>0?.3:1,f=Math.abs(t.v),h=t.nitro>0||t.bo?1:r.g*u,d=r.b&&Math.abs(r.st)>.25&&t.v>17&&!t.air&&t.spin<=0&&!(t.bot||t.away||t.done)||t.bdr&&r.b&&t.v>17&&!t.air&&t.spin<=0&&Math.abs(r.st)>.25;if(!t.dd&&d&&(t.dd=Math.sign(r.st),t.dr||(t.da=t.yaw*t.v,t.dq=0),t.dr=1,t.dT=0,t.dP=0),t.dd&&(!r.b||t.v<13||t.spin>0||t.air&&t.airT>.25)){if(t.dT>.5){let A=Math.round(t.dP*4);this.gain(t,0,A),t.st.drift+=t.dT,t.v+=Math.min(5,Math.abs(t.vl)*.35),this.emit("drift",{c:t.n,n:A})}t.dd=0}t.drift+=((t.dd?1:0)-t.drift)*Math.min(1,e*8);let p=Math.atan2(t.vl,Math.max(6,f));if(t.dd&&!t.air){t.dT+=e;let A=Math.min(1,Math.abs(p)/.34)*Math.min(1.1,t.v/50)*i.dr;t.dP+=A*25*e,t.boost=Math.min(100,t.boost+A*25*e);let L=t.dT>2?2:t.dT>.9?1:0;L>(t.dK||0)&&this.emit("dtier",{c:t.n,n:L}),t.dK=L}else t.dK=0;t.air?(t.nitro>0||t.bo)&&(t.v+=4*e):(h>0&&t.v<l&&(t.v+=i.acc*(t.nitro>0?1.7:t.bo?1.45:1)*h*(t.dd?.75:1)*Math.max(.05,1-Math.pow(Math.max(0,t.v)/l,2.2))*e),r.b&&!t.dd?t.v-=(t.v>0?44:17)*(a?.35:1)*e:t.dd?t.v-=5.5*e:!r.g&&!t.bo&&(t.v-=7*e),t.v-=Math.sign(t.v)*Math.abs(t.vl)*.22*e),t.v>l&&(t.v-=(t.v-l)*1.5*e),t.v=Math.max(r.b&&!r.g?-13:t.v<0?Math.min(0,t.v+22*e):0,t.v),t.axl+=((t.v-c)/e-t.axl)*Math.min(1,e*9);let x=i.grip*(a?.42:1)*(t.spin>0?.55:1)*(r.b&&!t.dd?.86:1);if(t.air){t.dr=t.dd?1:0,t.dq=0,t.da=t.yaw*t.v;let A=o*.42;t.yaw+=(A-t.yaw)*Math.min(1,e*2.5),t.vl+=o*7*e;let L=-t.yaw*e-(t._e&&t._e.alt?this.KA[t.i]:t.k/Math.max(.4,1-t.k*t.d))*t.v*.92*e;t.h+=L,t.vl-=t.v*t.yaw*e}else if(t.dr){let A=Math.hypot(t.v,t.vl),L=o*t.dd,N=t._e&&t._e.alt?this.KA[t.i]:t.k||0,z=(t.dd?4.2:5.1)+i.turn*.17,D=Math.atan2(-t.vl,Math.max(3,t.v)),U=t.dd?t.dd*(.27+.15*L):Ge(o,-1,1)*.05,O=t.dd?t.dd*x*Math.max(.1,.54+.42*L):Ge(x*(o*.72+N*A*A/i.grip*.3),-x*.92,x*.92);t.da+=(O-t.da)*Math.min(1,e*7),t.dq+=(z*z*(U-D)-2*z*t.dq)*e,D+=t.dq*e,t.yaw=t.da/Math.max(9,A)+t.dq,t.h-=t.yaw*e,t.v=A*Math.cos(D),t.vl=-A*Math.sin(D),!t.dd&&(Math.abs(D-U)<.03&&Math.abs(t.dq)<.12||A<9||t.spin>0)&&(t.dr=0)}else{let A=o;if(t.human&&!t.away&&t.v>12&&t.spin<=0){let ut=t._e&&t._e.alt?this.KA[t.i]:t.k||0,B=1-.46*Ge((t.v-14)/38,0,1),tt=ut*t.v*t.v/i.grip;A=Ge(o*B+tt*(o*tt>0?.55:.55*(1-Math.min(1,Math.abs(o)*.62))),-1,1)}let L=1.32,N=1.38,z=1.15+.42*i.mass,D=.152-.0056*Math.min(13,i.turn),U=Math.max(3,f),O=t.v<0?-1:1,X=Ge(-t.axl*.004,-.09,.13),ht=x*.5*(1+X),ft=x*.5*(1.3-X)*(t.spin>0?.42:1),xt=.6/(1+U*.05)+.045,Q=e>.02?5:4,vt=e/Q,yt=ut=>{let B=Math.abs(ut);return B<1?ut*(1.5-.5*ut*ut):Math.sign(ut)*Math.max(.8,1-.14*(B-1))},At=Ge((f-4)/7,0,1);for(let ut=0;ut<Q;ut++){let B=Math.atan2(t.vl+L*t.yaw,U),tt=Ge(B+A*D*(1-At*.02),-xt,xt),j=ht*yt((tt-B)/D),H=-ft*yt(Math.atan2(t.vl-N*t.yaw,U)/(D*.8)),rt=t.vl+(j+H-t.v*t.yaw)*vt,ot=t.yaw+((L*j*1.16-N*H)/z-t.yaw*(t.spin>0?.5:5))*vt,pt=t.v*Math.tan(A*xt)/(L+N);t.yaw=pt+(ot-pt)*At,t.vl=N*pt+(rt-N*pt)*At,t.h-=t.yaw*vt}}a&&(t.yaw+=Math.sin(this.t*13+t.n)*2.2*e);let g=Math.sin(t.h),m=Math.cos(t.h),v=t.s,_=t.d,M=t.y;t.x+=(g*t.v-m*t.vl)*e,t.z+=(m*t.v+g*t.vl)*e;let E=$a(t.x,t.z,t.i,this._p=this._p||{});t.i=E.i,t.s=E.s,t.d=E.d,t.ry=E.y,t.tx=E.tx,t.tz=E.tz,t.k=E.k,t.sl=E.sl;let T=to(Math.atan2(t.tx,t.tz)-t.h);t.human&&Math.abs(o)<.06&&t.v>10&&!t.air&&!t.dd&&Math.abs(T)<.14&&en(t.s)!==en(t.s)&&(t.h+=T*.55*e);for(let A of Ft.ramps){let L=fn(t.s-A.s);if(L<=A.l&&Math.abs(t.d-A.d)<A.w+.9){let N=t.ry+A.h*(L/A.l)**2;if(Math.abs(_-A.d)>A.w&&t.y<N-.6){let z=Math.sign(_-A.d),D=A.d+z*(A.w+.95);this.wall(t,-z,Math.abs(D-t.d),D,T,g,m)}}}let b=Mi(t.s,_+(t.d-_),this._e=this._e||{}),y=b.lo+1.15,w=b.hi-1.15;t.d<y?this.wall(t,-1,y-t.d,y,T,g,m):t.d>w&&this.wall(t,1,t.d-w,w,T,g,m),this.obstacles(t,g,m,T,e);let S=Is(t.s,t.d,t.ry);if(t.air){if(t.airT+=e,t.vy-=Lu*e,t.y+=t.vy*e,t.y<=S&&t.y>S-1.1){let A=Math.max(0,-t.vy+t.sl*t.v);t.air=!1,t.y=S,t.vy=0,t.susV-=A*.32;let L=this.prog(t)-t.airS;if(this.emit("land",{c:t.n,x:t.x,y:t.y,z:t.z,p:A,a:t.airT}),t.airT>.55&&!t.hop&&L<200){let N=Math.abs(p)<.3&&t.spin<=0;this.gain(t,t.airT*(N?20:10),Math.round(t.airT*(N?180:80))),t.st.air++,this.emit("jumpok",{c:t.n,n:Math.round(t.airT*(N?180:80)),k:N?1:0})}t.hop=0,A>17&&(t.v*=.93)}else if(t.y<t.ry-6||t.y<t.ry-1.1&&S>t.ry-1&&(t.v*=1-3*e)<0)return this.fall(t),!1}else{let A=t.y+t.vy*e-.5*Lu*e*e;A>S+.035||S<t.y-.45?(t.air=!0,t.airT=0,t.airS=this.prog(t),t.y=Math.max(A,S),t.vy-=Lu*e,t.vy>5&&this.emit("jump",{c:t.n,x:t.x,y:t.y,z:t.z})):(t.vy+=(Ge((S-t.y)/e,-30,30)-t.vy)*.5,t.y=S)}let R=t.air?Math.atan2(t.vy,Math.max(12,f))*.75:Math.atan2(t.vy,Math.max(8,f));t.pitch+=(-R-t.pitch)*Math.min(1,e*(t.air?3.2:14)),t.susV+=(-150*t.sus-13*t.susV)*e,t.sus=Ge(t.sus+t.susV*e,-.3,.18),t.roll+=(Ge((t.yaw*t.v*.003+(t.dd?t.dd*.045:0))*(1.25-.12*i.grip/10+.35*i.mass),-.15,.15)-t.roll)*Math.min(1,e*6.5);let P=t.s-v;if(P<-xe/2){if(t.lap++,t.lap>0){let A=this.t-t.lapT;(!t.best||A<t.best)&&(t.best=A)}if(t.lapT=this.t,t.lap>=this.laps&&!t.done){this.rank(),t.done=this.t;let A=t.pos;t.pts+=[1e3,800,650,520,420,340,280,230,190,160,130,100][A-1]||100,this.firstDone||(this.firstDone=this.t),this.emit("fin",{c:t.n})}else t.lap>0&&this.emit("lap",{c:t.n,n:t.lap+1})}else P>xe/2&&t.lap--;return!0}fall(t){this.emit("fall",{c:t.n,x:t.x,y:t.ry-3,z:t.z}),t.dead=1.5,t.wrecks++,t.v=0,t.fell=1,t.dd=0,t.dr=0,t.bo=!1,t.nitro=0,t.air=!1}wall(t,e,n,i,r,a,o){let l=-t.tz,c=t.tx,u=a*t.v-o*t.vl,f=o*t.v+a*t.vl,h=(u*l+f*c)*e;t.x-=l*e*n,t.z-=c*e*n,t.d=i,!(h<=0)&&(Math.abs(r)<1.35?(t.h+=r*Math.min(1,.09+h*.012),t.v=Math.max(0,t.v-h*.27),t.vl*=.2):(t.v*=.5,t.vl=0),t.dq*=.3,t.da*=.3,t.x-=l*e*h*.011,t.z-=c*e*h*.011,t.dd&&h>12&&(t.dd=0),h>3&&this.emit("scrape",{c:t.n,x:t.x+l*e*1.1,y:t.y+.5,z:t.z+c*e*1.1,p:h}),h>21&&this.hurt(t,(h-12)*.55,null,.7,"duvar"))}obstacles(t,e,n,i,r){t.hz-=r,t.oil-=r;for(let a of this.solids){if(a.off)continue;let o=dn(t.s,a.s);if(Math.abs(o)>9||t.y>a.y+(a.k==="konteyner"?2.7:1.3))continue;let l=t.d-a.d;if(a.k==="varil"){Math.abs(o)<2.7&&Math.abs(l)<1.75&&(t.v*=.72,this.barrel(a,null));continue}let c=a.w+1.02-Math.abs(l),u=a.l/2+2.15-Math.abs(o);if(c>-1.5&&c<=0&&u>0&&t.v>46&&this.t-(t.nmS||0)>2&&(t.nmS=this.t,this.gain(t,8,40),this.emit("near",{c:t.n,n:40})),c<=0||u<=0)continue;let f=Math.sign(l)||1;if(c<u*.75||c<.7)this.wall(t,-f,c,t.d+f*c,i,e,n);else{let h=Math.sign(o)||-1;t.x+=t.tx*h*u,t.z+=t.tz*h*u;let d=Math.abs(t.v);d>5&&(this.emit("scrape",{c:t.n,x:t.x-t.tx*h*2,y:t.y+.7,z:t.z-t.tz*h*2,p:d}),this.hurt(t,d*.62,null,1.8,"engel")),t.v*=-.28,t.x+=-t.tz*f*.25,t.z+=t.tx*f*.25}}for(let a of this.hz)Math.hypot(t.x-a.x,t.z-a.z)>a.r+.6||t.y>a.y+(a.k==="alev"?3:.5)||(a.k==="yag"?(t.oil<=0&&this.emit("slip",{c:t.n,x:t.x,y:t.y,z:t.z}),t.oil=.35):a.on&&t.hz<=0&&(t.hz=.22,this.hurt(t,8,null,.4,"alev")))}step(t){let e=this.t;if(this.t+=t,e<0){let r=Math.ceil(e),a=Math.ceil(this.t);(r!==a&&a>-3&&a<=0||this.t>=0)&&this.emit(this.t>=0?"go":"beep",{n:-a+0})}let n=this.t>=0;for(let r of this.hz)r.k==="alev"&&(r.on=(this.t+100+r.t)%4.2<2);for(let r of this.solids)r.off&&(r.off=Math.max(0,r.off-t));for(let r of this.cars){if(r.warn=0,r.warnD=999,r.cd-=t,r.ghost>0&&(r.ghost-=t),r.dead>0){if(r.dead-=t,r.v*=1-2*t,r.dead>0)continue;r.dead=0,r.hp=r.fell?Math.max(r.hp,r.spec.hp*.5):r.spec.hp;let a=Ft.alt&&Ft.alt.gap;a&&r.s>a[0]-26&&r.s<a[1]+6&&Mi(r.s,r.d).alt&&(r.s=a[1]+7),r.fell=0;let o=Mi(r.s,r.d),l=o.alt?en(r.s):Ge(r.d,o.lo+3,o.hi-3),c=Gt(r.s,l);r.x=c.x,r.z=c.z,r.y=Is(r.s,l,c.y),r.ry=c.y,r.h=c.h,r.i=ve(r.s),r.d=l,r.v=25,r.vl=r.vy=r.yaw=r.spin=r.shock=0,r.air=!1,r.ghost=2,this.emit("spawn",{c:r.n,x:r.x,y:r.y,z:r.z})}if(!n){r.i<0&&($a(r.x,r.z,-1,r),r.ry=r.y);continue}if(r.i<0&&($a(r.x,r.z,-1,r),r.ry=r.y),(r.bot||r.done||r.away)&&this.bot(r,t),r.nitro=Math.max(0,r.nitro-t),r.shield>0&&(r.shield-=t,r.shield<=0&&(r.shield=0,this.emit("sbreak",{c:r.n,x:r.x,y:r.y,z:r.z,q:1}))),r.shock=Math.max(0,r.shock-t),r.spin=Math.max(0,r.spin-t),!!this.move(r,t)){if(Math.abs(r.v)<2&&this.t>3){if(r.stuck+=t,r.stuck>(r.human&&!r.away?3.5:1.8)){r.stuck=0;let a=Mi(r.s,r.d),o=a.alt?en(r.s):0,l=fn(r.s+9),c=Gt(l,o);r.x=c.x,r.z=c.z,r.h=c.h,r.v=16,r.vl=0,r.ghost=1.5,r.y=Is(l,o,c.y),r.i=ve(l)}}else r.stuck=0;if(r.slots.length&&r.slots[0].t==="gudum"){let a=190,o=-1;for(let l of this.cars){if(l===r||l.dead||l.done||l.ghost>0)continue;let c=dn(l.s,r.s);c>4&&c<a&&Math.abs(l.d-r.d)<9+c*.12&&(a=c,o=l.n)}if(o!==r.lock)r.lock=o,r.lockT=0;else if(o>=0){let l=r.lockT;r.lockT+=t,l<=.5&&r.lockT>.5&&this.emit("lock",{c:r.n,o})}}else r.lock=-1,r.lockT=0;if(!r.done&&r.slots.length<3){for(let a of this.pads)if(a.cd<=0&&Math.abs(a.x-r.x)<3&&Math.abs(a.z-r.z)<3&&Math.abs(a.y-r.y)<2.5&&(a.x-r.x)**2+(a.z-r.z)**2<6.8){r.slots.push({t:a.type,n:a.type==="atis"?3:1}),this.emit("pick",{c:r.n,k:a.type,x:a.x,y:a.y+1.4,z:a.z}),a.cd=2.6,a.type=Fp();break}}r.mineD=99;for(let a of this.mines){let o=dn(a.s,r.s);o>0&&o<60&&Math.abs(a.d-r.d)<3.4&&(r.mineD=Math.min(r.mineD,o))}}}for(let r of this.pads)r.cd>0&&(r.cd-=t);this.contacts(),this.weapons(t),this.rank();let i=this.cars.filter(r=>r.human);!this.over&&this.firstDone&&(i.length&&i.every(r=>r.done)||this.t-this.firstDone>40||this.cars.every(r=>r.done))&&(this.over=!0,this.emit("over",{}))}contacts(){let t=this.cars;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let i=t[e],r=t[n];if(i.dead||r.dead)continue;let a=r.x-i.x,o=r.z-i.z,l=a*a+o*o;if(l>400){i.rel[n]=0;continue}let c=Math.sin(i.h),u=Math.cos(i.h),f=a*c+o*u,h=-a*u+o*c,d=n,p=i.rel[d]||0,x=f>0?1:-1;if(p&&p!==x&&this.t>2&&Math.abs(i.y-r.y)<1.5){let U=x<0?i:r,O=U.v-(U===i?r:i).v,X=Math.abs(h);X>2.02&&X<3.9&&O>4.5&&this.t-(U.tch||-9)>.6&&this.t-(U.nm||-9)>.8&&(U.nm=this.t,U.st.nm++,this.gain(U,13,75),this.emit("near",{c:U.n,n:75}))}if(i.rel[d]=x,i.ghost>0||r.ghost>0||l>22||Math.abs(i.y-r.y)>1.5)continue;let g=4.5-Math.abs(f),m=2.02-Math.abs(h);if(g<=0||m<=0)continue;i.tch=r.tch=this.t;let v,_,M;if(m<g*.7){let U=Math.sign(h)||1;v=-u*U,_=c*U,M=m}else{let U=Math.sign(f)||1;v=c*U,_=u*U,M=g}let E=i.spec.mass*(i.bo||i.nitro>0?1.25:1),T=r.spec.mass*(r.bo||r.nitro>0?1.25:1),b=E+T;i.x-=v*M*T/b,i.z-=_*M*T/b,r.x+=v*M*E/b,r.z+=_*M*E/b;let y=U=>[Math.sin(U.h)*U.v-Math.cos(U.h)*U.vl,Math.cos(U.h)*U.v+Math.sin(U.h)*U.vl],w=y(i),S=y(r),R=(w[0]-S[0])*v+(w[1]-S[1])*_;if(R<=0)continue;let P=R*1.3,A=P*T/b,L=P*E/b;this.shove(i,-v,-_,A),this.shove(r,v,_,L);let N=a*.5,z=o*.5,D=z*v-N*_;if(i.yaw=Ge(i.yaw+D*A*.05,-2,2),r.yaw=Ge(r.yaw+D*L*.05,-2,2),R>2.5&&(this.emit("scrape",{c:i.n,o:r.n,x:(i.x+r.x)/2,y:i.y+.6,z:(i.z+r.z)/2,p:R}),R>11)){let U=w[0]*v+w[1]*_,O=-(S[0]*v+S[1]*_),X=(R-9)*.9;this.hurt(i,X*T/b,O>U?r:null,.7,"carpma"),this.hurt(r,X*E/b,U>=O?i:null,.7,"carpma")}}}weapons(t){this.waves=this.waves.filter(n=>{let i=n.c;n.r+=44*t;for(let r of this.cars){if(n.hit.has(r)||r.dead)continue;let a=r.x-i.x,o=r.z-i.z,l=Math.hypot(a,o);l<n.r&&Math.abs(r.y-i.y)<5&&(n.hit.add(r),this.hurt(r,18,i,1.5,"dalga")&&!r.dead&&(this.shove(r,a/(l||1),o/(l||1),27*(1-l/26)/r.spec.mass),r.spin=.55,r.v*=.86))}this.shots=this.shots.filter(r=>r.own===i||Math.hypot(r.x-i.x,r.z-i.z)>n.r||(this.emit("spark",{x:r.x,y:r.y,z:r.z}),!1));for(let r of this.mines)r.own!==i&&Math.hypot(r.x-i.x,r.z-i.z)<n.r&&(r.life=0);return n.r<18&&!i.dead});let e=this.shots;for(let n of e)if(n.k==="atis")for(let i of e)i.k==="gudum"&&i.own!==n.own&&i.life>0&&Math.hypot(i.x-n.x,i.z-n.z)<3&&(i.life=n.life=0,this.emit("burst",{x:i.x,y:i.y,z:i.z,k:"gudum"}));this.shots=e.filter(n=>{if(n.life-=t,n.life<=0)return!1;if(n.k==="gudum"){let i=n.tgt,r=i&&!i.dead?dn(i.s,n.s)*n.dir:-99,a=0;i&&r>-1.5?(a=r<13?n.vd:Ge((i.d-n.d)*3.4,-9,9),i.warn=1,i.warnD=Math.min(i.warnD,Math.abs(r))):i&&(n.tgt=null,n.life=Math.min(n.life,.9),i.dead||(this.emit("dodge",{c:i.n}),this.gain(i,10,100))),n.vd+=Ge(a-n.vd,-20*t,20*t),n.d+=n.vd*t,n.s=fn(n.s+n.dir*n.sp*t);let o=Mi(n.s,n.d,{}),l=Gt(n.s,n.d);if(n.d<o.lo||n.d>o.hi)return i&&!i.dead&&r>0&&this.emit("dodge",{c:i.n}),this.emit("burst",{x:l.x,y:l.y+1,z:l.z,k:"atis"}),!1;let c=Math.max(Is(n.s,n.d,l.y),l.y)+.9;n.y+=((i&&r<30&&r>-1?i.y+.8:c)-n.y)*Math.min(1,t*9),n.x=l.x,n.z=l.z}else{n.x+=n.vx*t,n.z+=n.vz*t;let i=$a(n.x,n.z,n.i,{}),r=Mi(i.s,i.d,{});n.i=i.i,n.s=i.s,n.d=i.d;let a=Math.max(Is(i.s,i.d,i.y),i.y)+.8;if(n.y+=Ge(a-n.y,-16*t,40*t),i.d<r.lo||i.d>r.hi)return this.emit("spark",{x:n.x,y:n.y,z:n.z}),!1}for(let i of this.mines)if(i.life>0&&Math.hypot(i.x-n.x,i.z-n.z)<2.4)return this.mine(i),!1;for(let i of this.solids)if(!i.off&&Math.abs(dn(i.s,n.s))<(i.l||2)/2+1&&Math.abs(i.d-n.d)<(i.w||.8)+.35&&n.y<i.y+2.6)return i.k==="varil"?this.barrel(i,n.own):this.emit("burst",{x:n.x,y:n.y,z:n.z,k:n.k}),!1;for(let i of this.cars){if(i.dead||i===n.own)continue;let r=Math.hypot(i.x-n.x,i.z-n.z),a=n.k==="gudum";if(r<(a?2.45:2.35)&&Math.abs(i.y+.8-n.y)<2.4)return this.emit("burst",{x:i.x,y:i.y+1,z:i.z,k:n.k}),this.hurt(i,a?32:12,n.own,a?2:.8,n.k)&&!i.dead&&(a?(i.v*=.5,i.spin=.85,i.yaw+=Math.random()<.5?3:-3):i.v*=.9),!1}return!0}),this.mines=this.mines.filter(n=>{if(n.life<=0)return!1;if(n.life-=t,n.arm-=t,n.arm<=0){for(let i of this.cars)if(!i.dead&&!(i.ghost>0)&&Math.abs(i.y-n.y)<1.6&&Math.hypot(i.x-n.x,i.z-n.z)<2.7)return this.mine(n),!1}return n.life>0}),this.domes=this.domes.filter(n=>{n.life-=t;let i=n.arm;if(n.arm-=t,i>0&&n.arm<=0&&this.emit("bolt",{x:n.x,y:n.y,z:n.z}),n.life<=0)return!1;if(n.arm<=0)for(let r of this.cars)!r.dead&&r!==n.own&&!n.hit.has(r)&&Math.abs(r.y-n.y)<4&&Math.hypot(r.x-n.x,r.z-n.z)<4.6&&(n.hit.add(r),this.emit("zap",{c:r.n,x:r.x,y:r.y+1,z:r.z}),this.hurt(r,13,n.own,1.2,"simsek")&&(r.shock=1.5));return!0})}mine(t){t.gone||(t.gone=1,t.life=0,this.emit("burst",{x:t.x,y:t.y+.6,z:t.z,k:"mayin"}),this.blast(t.x,t.y,t.z,5.4,30,t.own,"mayin",9))}view(){return this}},cn=s=>Math.round(s*100)/100;function Op(s){return[cn(s.t),s.cars.map(t=>[cn(t.x),cn(t.y),cn(t.z),Math.round(t.h*1e3)/1e3,cn(t.v),cn(t.pitch),cn(t.roll),cn(t.in.st),Math.round(t.hp),(t.nitro>0?1:0)|(t.shield>0?2:0)|(t.shock>0?4:0)|(t.dead>0?8:0)|(t.ghost>0?16:0)|(t.drift>.3?32:0)|(t.in.b&&!t.dd?64:0)|(t.done?128:0)|(t.bo?256:0)|(t.air?512:0)|(t.in.g?1024:0),t.pos,t.lap,cn(t.s),cn(t.vl),cn(t.sus),cn(t.ry)]),s.shots.map(t=>[t.id,t.k==="gudum"?0:1,cn(t.x),cn(t.y),cn(t.z)]),s.mines.map(t=>[t.id,cn(t.x),cn(t.y),cn(t.z)]),s.domes.map(t=>[t.id,cn(t.x),cn(t.y),cn(t.z),t.arm>0?1:0]),s.pads.map(t=>t.cd>0?"-":$s.indexOf(t.type)).join(""),s.solids.map(t=>t.off?1:0).join(""),s.hz.map(t=>t.on?1:0).join("")]}var xc=class{constructor(t,e){Yr(e|0),this.b=[],this.pads=zp(),this.solids=Ft.solids.map(n=>{let i=Gt(n.s,n.d);return{...n,x:i.x,y:i.y,z:i.z,h:i.h,off:0}}),this.hz=Ft.hazards.map(n=>{let i=Gt(n.s,n.d);return{...n,x:i.x,y:i.y,z:i.z,on:!0}}),this.cars=t.map(n=>({...n,in:{st:0,b:0},x:0,y:0,z:0,ry:0,h:0,v:0,vl:0,sus:0,pitch:0,roll:0,hp:100,s:0,pos:1,lap:0,lock:-1,lockT:0})),this.off=null,this.jit=.02,this.iv=.033,this.shots=[],this.mines=[],this.domes=[]}push(t,e){let n=this.b;if(n.length&&t[0]<=n[n.length-1][0])return;let i=e/1e3-t[0];if((this.off===null||Math.abs(i-this.off)>.6)&&(this.off=i,n.length)){let r=n[n.length-1];n.length=0,n.push(r)}this.off=Math.min(i,this.off+8e-4),this.jit+=(i-this.off-this.jit)*.06,n.length&&(this.iv+=(Math.min(.3,t[0]-n[n.length-1][0])-this.iv)*.1),n.push(t),n.length>20&&n.shift()}sample(t){let e=this.b;if(!e.length)return null;let n=t/1e3-this.off-Ge(.012+this.iv+this.jit*1.6,.05,.5),i=e.length-1;for(;i>0&&e[i][0]>n;)i--;let r=e[i],a=e[Math.min(i+1,e.length-1)],o=a===r?0:Ge((n-r[0])/(a[0]-r[0]),0,1),l=a===r?Ge(n-r[0],0,.14):0;this.cars.forEach((u,f)=>{let h=r[1][f],d=a[1][f],p=Math.abs(h[0]-d[0])+Math.abs(h[2]-d[2])>25?1:o,x=m=>h[m]+(d[m]-h[m])*p;u.h=h[3]+to(d[3]-h[3])*p,u.v=x(4),u.vl=x(13),u.x=x(0)+(Math.sin(u.h)*u.v-Math.cos(u.h)*u.vl)*l,u.y=x(1),u.z=x(2)+(Math.cos(u.h)*u.v+Math.sin(u.h)*u.vl)*l,u.pitch=x(5),u.roll=x(6),u.in.st=x(7),u.hp=d[8];let g=d[9];u.nitro=g&1,u.shield=g&2,u.shock=g&4,u.dead=g&8,u.ghost=g&16,u.drift=g&32?1:0,u.in.b=g&64?1:0,u.in.g=g&1024?1:0,u.done=g&128,u.bo=!!(g&256),u.air=!!(g&512),u.pos=d[10],u.lap=d[11],u.s=d[12],u.sus=x(14),u.ry=x(15)});let c=u=>a[u].map(f=>[f,r[u].find(h=>h[0]===f[0])||f]);return this.shots=c(2).map(([u,f])=>({id:u[0],k:u[1]?"atis":"gudum",x:f[2]+(u[2]-f[2])*o,y:f[3]+(u[3]-f[3])*o,z:f[4]+(u[4]-f[4])*o})),this.mines=a[3].map(u=>({x:u[1],y:u[2],z:u[3]})),this.domes=a[4].map(u=>({x:u[1],y:u[2],z:u[3],arm:u[4]})),[...a[5]].forEach((u,f)=>{let h=this.pads[f];h&&(h.cd=u==="-"?1:0,u!=="-"&&(h.type=$s[+u]))}),[...a[6]].forEach((u,f)=>this.solids[f].off=+u),[...a[7]].forEach((u,f)=>this.hz[f].on=u==="1"),this.t=n,this}};var Jr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},D1=new os(-1,1,1,-1,0,1),Du=class extends Be{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}},k1=new Du,Ls=class{constructor(t){this._mesh=new ae(k1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,D1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var yc=class extends li{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ee?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zs.clone(t.uniforms),this.material=new Ee({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ls(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var io=class extends li{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},_c=class extends li{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Mc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Kt);this._width=n.width,this._height=n.height,e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yc(Jr),this.copyPass.material.blending=ls,this.timer=new Na}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}io!==void 0&&(a instanceof io?n=!0:a instanceof _c&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Kt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Bp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new kt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Zr=class s extends li{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Kt(t.x,t.y):new Kt(256,256),this.clearColor=new kt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:on,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new tn(r,a,{type:on,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new tn(r,a,{type:on,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=Bp;this.highPassUniforms=Zs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ee({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Kt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zs.clone(Jr.uniforms),this.blendMaterial=new Ee({uniforms:this.copyUniforms,vertexShader:Jr.vertexShader,fragmentShader:Jr.fragmentShader,premultipliedAlpha:!0,blending:Pn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new kt,this._oldClearAlpha=1,this._basic=new an,this._fsQuad=new Ls(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Kt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new Ee({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Kt(.5,.5)},direction:{value:new Kt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ee({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Zr.BlurDirectionX=new Kt(1,0);Zr.BlurDirectionY=new Kt(0,1);function us(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Be;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let f=s[u],h=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,f=[];for(let h=0;h<s.length;++h){let d=s[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=s[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Gp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<a[u].length;++x)d.push(a[u][x][h]);let p=Gp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Gp(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?qn:u.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new We(a,e,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<e;p++){let x=u.getComponent(h,p);o.setComponent(h+f,p,x)}}else a.set(u.array,l);l+=u.count*e}return i!==void 0&&(o.gpuType=i),o}var N1=new Float64Array(1),QS=new Int32Array(N1.buffer);var ku=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(e)?o(t):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),_=0;_<m.length;++_){var M=m.charCodeAt(_);v[_]=M>96?M-97:M>64?M-39:M+4}for(var E=0,_=0;_<m.length;++_)v[E++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,E)}function l(m,v,_,M,E,T,b){var y=m.exports.sbrk,w=M+3&-4,S=y(w*E),R=y(T.length),P=new Uint8Array(m.exports.memory.buffer);P.set(T,R);var A=v(S,M,E,R,T.length);if(A==0&&b&&b(S,w,E),_.set(P.subarray(S,S+M*E)),y(S-y(0)),A!=0)throw new Error("Malformed buffer data: "+A)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(_){var M=_.data;v.pending-=M.count,v.requests[M.id][M.action](M.value),delete v.requests[M.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([v],{type:"text/javascript"}),M=URL.createObjectURL(_),E=f.length;E<m;++E)f[E]=d(M);for(var E=m;E<f.length;++E)f[E].object.postMessage({});f.length=m,URL.revokeObjectURL(M)}function x(m,v,_,M,E){for(var T=f[0],b=1;b<f.length;++b)f[b].pending<T.pending&&(T=f[b]);return new Promise(function(y,w){var S=new Uint8Array(_),R=++h;T.pending+=m,T.requests[R]={resolve:y,reject:w},T.object.postMessage({id:R,count:m,size:v,source:S,mode:M,filter:E},[S.buffer])})}function g(m){var v=m.data;self.ready.then(function(_){if(!v.id)return self.close();try{var M=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],M,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:M},[M.buffer])}catch(E){self.postMessage({id:v.id,count:v.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,_,M,E){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,_,M,r.exports[c[E]])},decodeIndexBuffer:function(m,v,_,M){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,_,M)},decodeIndexSequence:function(m,v,_,M){l(r,r.exports.meshopt_decodeIndexSequence,m,v,_,M)},decodeGltfBuffer:function(m,v,_,M,E,T){l(r,r.exports[u[E]],m,v,_,M,r.exports[c[T]])},decodeGltfBufferAsync:function(m,v,_,M,E){return f.length>0?x(m,v,_,u[M],c[E]):a.then(function(){var T=new Uint8Array(m*v);return l(r,r.exports[u[M]],T,m,v,_,r.exports[c[E]]),T})}}})();var Hp="v/",$r={},Nu=s=>$r[s]=$r[s]||fetch(Hp+s).then(t=>{if(!t.ok)throw Error(s+" "+t.status);return t.arrayBuffer()}),In={tex:{},car:null},Vp=s=>ku.ready.then(()=>{let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,t))),n=8+t+(4-(8+t)%4)%4,i=ku,r=a=>new Uint8Array(s,n+a[0],a[1]);In.car=In.car||{meta:e.meta,m:e.meta.map(()=>({}))};for(let a of e.L){let o=new Int16Array(a.v*4),l=new Int8Array(a.v*4),c=new Uint8Array(a.v*4),u=a.v>65535?new Uint32Array(a.i):new Uint16Array(a.i),f=m=>new Uint8Array(m.buffer);i.decodeVertexBuffer(f(o),a.v,8,r(a.p)),i.decodeVertexBuffer(f(l),a.v,4,r(a.n)),i.decodeVertexBuffer(c,a.v,4,r(a.c)),i.decodeIndexBuffer(f(u),a.i,a.v>65535?4:2,r(a.x));let h=new Float32Array(a.v*3),d=new Float32Array(a.v*3),p=new Float32Array(a.v*4),x=new Uint8Array(a.v*4);for(let m=0;m<a.v;m++){for(let v=0;v<3;v++)h[m*3+v]=o[m*4+v]/1e4,d[m*3+v]=l[m*4+v]/127,p[m*4+v]=(c[m*4+v]/255)**2;p[m*4+3]=c[m*4+3]/255,x[m*4]=l[m*4+3]*2,x[m*4+1]=c[m*4+3]}let g=In.car.m[a.m];(g[a.g]=g[a.g]||[])[a.l]={p:h,n:d,c:p,r:x,i:u}}return In.car}),Sc=(s=!0)=>{let t=$r.car_=$r.car_||Nu("araclar.bin").then(Vp);return s?$r.car0=$r.car0||t.then(()=>Nu("araclar0.bin")).then(Vp):t},Wp=()=>Nu("ses.bin"),U1=["asfalt","beton","c0","c1","c2","c3","c4","c5","dukkan","cim","kaya"],F1=["asfalt_n","c0_n","c1_n","c2_n","c3_n","c4_n","c5_n","c0_o","c1_o","c2_o","c3_o","c4_o","c5_o","dukkan_o","dukkan_n","kaya_n"];function wc(s,t){let e=[...U1.map(r=>[r,"jpg",1]),["yaprak","png",1],["palmiye","png",1],["patlama","jpg",0],...s==="dusuk"?[]:F1.filter(r=>s==="yuksek"||!/_n$/.test(r)).map(r=>[r,"jpg",0])].filter(r=>!In.tex[r[0]]),n=0,i=new Pa;return Promise.all([Sc(s!=="dusuk"),...e.map(([r,a,o])=>new Promise((l,c)=>i.load(Hp+r+"."+a,u=>{u.wrapS=u.wrapT=ns,u.colorSpace=o?Mn:ni,u.anisotropy=s==="dusuk"?2:s==="orta"?4:8,In.tex[r]=u,t&&t(++n/e.length),l()},void 0,()=>c(Error(r)))))])}var Ac=7,Ut=()=>(Ac=(Ac*1664525+1013904223)%4294967296,Ac/4294967296),dt=(s,t)=>s+Ut()*(t-s),Bi=(s,t,e)=>(e=(e-s)/(t-s),e=e<0?0:e>1?1:e,e*e*(3-2*e)),ii=(s,t,e)=>{let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d"),s,t),n},ci=(s,t={})=>{let e=new vi(s);return e.colorSpace=Mn,t.rep&&(e.wrapS=e.wrapT=ns),e.anisotropy=t.an||8,e},fs=(s,t,e,n,i)=>{let r=new Be;return r.setAttribute("position",new ce(s,3)),t&&r.setAttribute("uv",new ce(t,2)),e&&r.setAttribute("color",new ce(e,3)),i&&r.setAttribute("normal",new ce(i,3)),n&&r.setIndex(n),r},Ec={neon:{fog:"#b79a86",fd:.00165,sun:[[-.78,.3,-.55],"#ffc58c",4.3],hemi:["#8fa3c4","#8a7462",1],sky:{z:[.1,.19,.38],h:[.86,.6,.4],g:[.17,.145,.125],cl:.46,cs:1.5,cc:[1,.78,.6]},env:1.35,wet:.12,lamp:1,exp:1,bloom:.16,road:"#ffffff",night:.55,sat:.94},sahil:{fog:"#b4c9d8",fd:9e-4,sun:[[-.62,.72,-.42],"#fff0dc",4.6],hemi:["#a9c6e8","#8a7c62",.7],sky:{z:[.055,.17,.43],h:[.6,.74,.86],g:[.22,.2,.16],cl:.42,cs:1.15,cc:[1,.98,.95]},env:.95,wet:0,lamp:0,exp:.7,bloom:.1,road:"#fbf6ee",night:0,sat:.97},sanayi:{fog:"#a3a9aa",fd:.0024,sun:[[.55,.55,.36],"#fff1df",1.9],hemi:["#b9c2c8","#6f6a62",.95],sky:{z:[.3,.34,.38],h:[.66,.67,.66],g:[.2,.19,.175],cl:.66,cs:.8,cc:[.95,.95,.96]},env:.95,wet:.85,lamp:.6,exp:.78,bloom:.13,road:"#f2f1ee",night:.35,sat:.86}},ds=(s,t)=>{let e=Kn[s],n=Le[s];return e===e&&Math.sign(e)===t?Math.max(n,Math.abs(e)+Ft.alt.w):n},Tc=s=>{let t=Kn[s];return t===t&&Math.abs(t)-Ft.alt.w>Le[s]};function Gi(s,t=0,e=he,n=20,i,r){let a=[],o=[],l=[],c=[],u=typeof s=="function"?s:()=>s,f=u(t%he).length;for(let d=t;d<=e;d++){let p=d%he,x=d*Ce;for(let[g,m,v]of u(p))a.push(je[p]-wn[p]*g,Xn[p]+m,Ye[p]+Sn[p]*g),o.push(v||0,x/n),r&&c.push(r(p))}for(let d=0;d<e-t;d++)if(!(i&&!(i((d+t)%he)&&i((d+t+1)%he))))for(let p=0;p<f-1;p++){let x=d*f+p,g=x+f;l.push(x,x+1,g,x+1,g+1,g)}let h=fs(a,o,null,l);return r&&h.setAttribute("hw",new ce(c,1)),h.computeVertexNormals(),h}var z1=`varying vec2 vUv;uniform vec3 sd,sc,z0,h0,g0,cc;uniform float cl,cs;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<7;i++){s+=a*ns(p);p=m*p*2.03+7.1;a*=.5;}return s;}
float dn(vec2 p){float c=fb(p+fb(p*1.7)*.35);return smoothstep(1.-cl-.12,1.-cl+.26,c);}
void main(){float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.14159265;vec3 n=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));float y=max(n.y,0.),d=max(dot(n,sd),0.);
 vec3 c=mix(h0,z0,1.-exp(-y*4.2));c=mix(c,z0*.82,smoothstep(.35,1.,y));float lo=pow(1.-y,7.);c+=sc*(pow(d,5.)*.10*lo+pow(d,24.)*.13+pow(d,220.)*.55);
 if(n.y>.004){vec2 p=n.xz/(n.y+.10)*.62*cs+3.7;float a=dn(p);if(a>.002){vec2 l=normalize(sd.xz+1e-4)*.085;float s=dn(p+l)*.6+dn(p+l*2.3)*.4;float li=exp(-s*1.6);vec3 q=mix(z0*1.1+h0*.38,cc*(.62+.5*sc/max(sc.x,.01)),li);q+=sc*pow(d,10.)*.25*(1.-a);q=mix(q,c,exp(-y*9.)*.75);c=mix(c,q,a*smoothstep(.0,.09,n.y)*.93);}}
 if(n.y<0.)c=mix(h0*.72,g0,smoothstep(0.,-.12,n.y));gl_FragColor=vec4(c,1.);}`;function zu(s,t,e=3072){let n=t.sky,i=new q(...t.sun[0]).normalize(),r=new kt(t.sun[1]).multiplyScalar(t.sun[2]*.55),a=d=>new q(...d),o=new Ee({uniforms:{sd:{value:i},sc:{value:new q(r.r,r.g,r.b)},z0:{value:a(n.z)},h0:{value:a(n.h)},g0:{value:a(n.g)},cc:{value:a(n.cc)},cl:{value:n.cl},cs:{value:n.cs}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:z1,depthTest:!1,depthWrite:!1}),l=new tn(e,e/2,{type:on,minFilter:gn,magFilter:gn,depthBuffer:!1});l.texture.wrapS=ns;let c=new ae(new qe(2,2),o),u=new is;u.add(c),c.frustumCulled=!1;let f=s.getRenderTarget(),h=s.toneMapping;return s.toneMapping=ei,s.setRenderTarget(l),s.render(u,new os(-1,1,1,-1,0,1)),s.setRenderTarget(f),s.toneMapping=h,o.dispose(),c.geometry.dispose(),l}var qp=s=>{let t=new ae(new Ui(1500,40,20),new Ee({side:Cn,depthWrite:!1,uniforms:{t:{value:s}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D t;void main(){vec3 n=normalize(v);gl_FragColor=vec4(textureLod(t,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5),0.).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return t.renderOrder=-10,t};function Ou(s,t,e){let n=new is;if(n.add(qp(t.texture)),e)for(let[o,l,c,u,f]of[[0,60,0,60,26],[60,30,20,10,50],[-60,30,-20,10,50]]){let h=new ae(new qe(u,f),new an({color:new kt(5,5,5),side:Se}));h.position.set(o,l,c),h.lookAt(0,0,0),n.add(h)}let i=new Xr(s),r=s.toneMapping;s.toneMapping=ei;let a=i.fromScene(n,0,.1,2e3);return s.toneMapping=r,i.dispose(),a}function O1(s,t){let e=s!=="dusuk",n=s==="yuksek",i=In.tex,r=o=>{let l={};return o.map&&(l.map=o.map),l.color=o.color||"#ffffff",o.vc&&(l.vertexColors=!0),o.side&&(l.side=o.side),o.at&&(l.alphaTest=o.at),e?(l.roughness=o.r===void 0?.9:o.r,l.metalness=o.m||0,o.n&&n&&(l.normalMap=o.n,l.normalScale=new Kt(o.ns||1,o.ns||1)),o.o&&(l.roughnessMap=l.metalnessMap=o.o,l.roughness=l.metalness=1),new Rn(l)):new Hn(l)};return{S:r,facade:o=>{let l=r({map:i[o],n:n?i[o+"_n"]:null,o:i[o+"_o"],vc:1});return e&&(l.envMapIntensity=1.15,l.onBeforeCompile=c=>{c.uniforms.uL={value:t.night},c.fragmentShader=`uniform float uL;
`+c.fragmentShader.replace("#include <emissivemap_fragment>","{float e=texture2D(roughnessMap,vRoughnessMapUv).r;vec2 c=floor(vRoughnessMapUv*8.);float r=fract(sin(dot(c,vec2(12.9,78.2)))*4375.5);totalEmissiveRadiance+="+(o==="dukkan"?"e*diffuseColor.rgb*(.25+uL*2.6)":"e*uL*(.3+.7*r)*step(.45,r)*mix(vec3(1.,.66,.34),vec3(1.,.86,.66),fract(r*7.))*.8")+";}").replace("uniform float uL;","uniform float uL;")},l.customProgramCacheKey=()=>"cephe"+t.night+(o==="dukkan")),l},std:e,hi:n}}function B1(s,t,e){let n=s.S({map:In.tex.asfalt,n:s.std?In.tex.asfalt_n:null,ns:.55,r:.92,color:t.road});return s.std&&(n.envMapIntensity=1),n.onBeforeCompile=i=>{i.uniforms.uW={value:s.std?t.wet:0},i.uniforms.uS={value:Ft.theme==="sahil"?0:1},i.uniforms.uZ={value:Ft.theme==="neon"?1:0},i.vertexShader=`attribute float hw;varying float vW;varying vec2 vQ;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW=hw;vQ=uv;`),i.fragmentShader=`varying float vW;varying vec2 vQ;uniform float uW,uS,uZ;float pud=0.;float vh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
`+i.fragmentShader.replace("#include <map_fragment>",`vec2 q=vQ;vec3 a1=texture2D(map,q/4.1).rgb;vec3 a2=texture2D(map,vec2(q.y,q.x)/29.+.37).rgb;vec3 a3=texture2D(map,q/11.3+.13).rgb;float mac=clamp((a2.r/.045-1.)*2.4,-1.4,1.4);vec3 col=a1*2.35*(1.+mac*.16+(a3.r/.045-1.)*.5);
   float ad=abs(q.x),lane=vW*2./3.,lx=abs(mod(q.x+vW,lane)-lane*.5);float tr=exp(-pow((lx-.82)/.3,2.));col*=1.-.2*tr;
   float pt=step(.86,fract(sin(floor(q.y/9.)*17.3+floor((q.x+vW)/lane)*5.1)*43.7));col*=1.-.2*pt*step(.3,lx/lane*2.);
   float dash=smoothstep(.085,.06,abs(ad-lane*.5))*step(fract(q.y/11.),.36);float ed=smoothstep(.095,.07,abs(ad-(vW-.62)));float wr=smoothstep(.05,.6,.66+mac*.22+(a1.r/.045-1.)*.7);float ln=max(dash,ed)*wr;col=mix(col,vec3(.56,.55,.51),ln*.86);
   if(uS>.5){float zc=abs(mod(q.y,208.)-104.),z=step(zc,2.1)*step(fract(q.x/1.15),.52)*step(ad,vW-1.)*smoothstep(.1,.5,.7+mac*.25+(a1.r/.045-1.)*.8);col=mix(col,vec3(.6,.59,.55),z*.8*uZ);
    vec2 mc=vec2(mod(q.x+vW,lane)-lane*.5,mod(q.y,46.)-23.-9.*sin(floor(q.y/46.)*7.+floor((q.x+vW)/lane)*3.));float mr=length(mc),mk=step(.55,fract(sin(floor(q.y/46.)*3.7+floor((q.x+vW)/lane)*9.1)*51.3));float rg=smoothstep(.41,.38,mr)*mk;col=mix(col,vec3(.05,.05,.052)*(.8+.7*step(.5,fract((mc.x+mc.y)*7.))*step(.5,fract((mc.x-mc.y)*7.))),rg*.85);col*=1.-.55*smoothstep(.05,0.,abs(mr-.42))*mk;}
   float pn=vn(q*vec2(.3,.085))*.62+vn(q*vec2(.9,.3)+9.)*.28+tr*.1+(a1.r/.045-1.)*.05;pud=smoothstep(.98-uW*.36,1.03-uW*.33,pn)*step(.5,uW);col*=mix(1.,.55,max(pud,uW*.55));diffuseColor.rgb*=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.94,.7,uW)-tr*.07,.04,pud);roughnessFactor=mix(roughnessFactor,.6,ln*.5*(1.-pud));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(mix(normal,nonPerturbedNormal,pud*.97));`)},n.customProgramCacheKey=()=>"yol"+e,n}function Xp(s,t){Ac=7,Rc.length=0;let e=new En,n=Ec[Ft.theme],i=Ft.theme==="neon",r=Ft.theme==="sahil",a=Ft.theme==="sanayi",o=[],l=[],c=[],u=[],f=O1(s,n),{S:h,std:d}=f,p=In.tex,x=(B,tt,j=3)=>{if(!B.length)return;let H=B.length>1?us(B.map(ot=>ot.index?ot.toNonIndexed():ot)):B[0],rt=new ae(H,tt);return rt.castShadow=!!(j&1)&&s!=="orta",rt.receiveShadow=!!(j&2),e.add(rt),rt},g=(B,tt,j,H,rt,ot,pt,nt,$)=>{let lt=new rn(tt,j,H);if($){let It=lt.attributes.uv,Bt=lt.attributes.position,Ht=lt.attributes.normal;for(let $t=0;$t<It.count;$t++){let se=Math.abs(Ht.getX($t))>.5?Bt.getZ($t):Bt.getX($t),G=Math.abs(Ht.getY($t))>.5?Bt.getZ($t):Bt.getY($t);It.setXY($t,se/$,G/$)}}return nt&&lt.rotateY(nt),lt.translate(rt,ot,pt),B.push(lt),lt},m=B=>ds(ve(B),1),v=B=>ds(ve(B),-1),_=(B,tt)=>tt>0?m(B):-v(B),M=qp(t.texture);e.add(M);let b=[Gi(B=>{let tt=Le[B]+.25;return[-1,-.5,0,.5,1].map(j=>[j*tt,0,j*tt])},0,he,1,null,B=>Le[B])],y=B1(f,n,s);if(Ft.alt){let B=Ft.alt,tt=Math.ceil(B.a/Ce),j=Math.floor(B.b/Ce),H=B.gap,rt=ot=>!H||ot*Ce<H[0]||ot*Ce>H[1];if(b.push(Gi(ot=>{let pt=Kn[ot]||0,nt=B.w+.25;return[[pt-nt,-.03,-nt],[pt,-.03,0],[pt+nt,-.03,nt]]},tt,j,1,rt,()=>B.w)),H){let ot=[];for(let pt of H){let nt=Gt(pt,en(pt));g(ot,B.w*2,1.6,1,nt.x,nt.y-.85,nt.z,nt.h,4)}x(ot,h({map:p.beton,color:"#8d8478"}))}}{let B=new ae(us(b),y);B.receiveShadow=!0,e.add(B)}let w=[];for(let B of[1,-1])w.push(Gi(tt=>[[B>0?Le[tt]-.62:-Le[tt]-.05,.012,0],[B>0?Le[tt]+.05:-Le[tt]+.62,.05,1]].map((j,H)=>B>0?j:[j[0],H?.012:.05,j[2]]),0,he,3.2,tt=>Math.abs(Je[tt])>.0085&&!(Tc(tt)||Kn[tt]===Kn[tt]&&Math.abs(Kn[tt])>3)));x(w,h({map:ci(ii(32,64,B=>{B.fillStyle="#a52a22",B.fillRect(0,0,32,32),B.fillStyle="#d6d2c8",B.fillRect(0,32,32,32),B.globalAlpha=.16;for(let tt=0;tt<90;tt++)B.fillStyle=Ut()<.7?"#111":"#fff",B.fillRect(Ut()*32,Ut()*64,dt(1,7),1.4)}),{rep:1}),r:.8}),2);let S=[],R=[],P=[],A=(B,tt,j,H)=>{let rt=ot=>pt=>ot.map(([nt,$,lt])=>[B(pt)+tt*nt,$,lt]).sort((nt,$)=>nt[0]-$[0]);r?(R.push(Gi(rt([[.32,.42,0],[.25,.5,.1],[.33,.58,.2],[.25,.68,.3],[.32,.76,.4]]),0,he,4,j)),S.push(Gi(rt([[.1,-.02,0],[.18,.12,.06],[.62,.12,.2],[.66,-1.2,.6]]),0,he,4,j))):(S.push(Gi(rt([[.2,0,0],[.36,.26,.08],[.44,.92,.25],[.66,.92,.31]]),0,he,4,j)),S.push(Gi(rt([[.66,.92,.31],[.95,-1.4,.9]]),0,he,4,j)))};if(A(B=>ds(B,1),1),A(B=>-ds(B,-1),-1),Ft.alt){let B=Math.sign(Ft.alt.o);A(tt=>B*Le[tt],B,Tc),A(tt=>Kn[tt]===Kn[tt]?Kn[tt]-B*Ft.alt.w:0,-B,Tc)}if(x(S,h({map:p.beton,color:a?"#a9a59a":"#c9c2b4",side:Se,r:.9})),r){x(R,h({color:"#b9bec2",r:.38,m:.75,side:Se}));for(let B=2;B<xe;B+=4)for(let tt of[1,-1]){let j=Gt(B,_(B,tt)+tt*.42);g(P,.09,.85,.12,j.x,j.y+.35,j.z,j.h)}x(P,h({color:"#8b8f92",r:.5,m:.6}))}let L=[["VOLTAJ","#12161c","#e9ecef"],["LODOS TIRES","#c8a21a","#15161a"],["MARTI OIL","#e8e6df","#a8281e"],["KIVILCIM","#1d3d63","#f0f2f4"],["BOZKIR MOTOR","#7d1f1a","#f3efe6"],["ANKA F\u0130LO","#24483a","#e8eee6"],["POYRAZ","#e6e8ea","#1c3f77"],["GECE FM","#2a2a2f","#e4b23c"]],N=ci(ii(1024,512,B=>L.forEach(([tt,j,H],rt)=>{let ot=rt%2*512,pt=(rt>>1)*128;B.fillStyle=j,B.fillRect(ot,pt,512,128),B.fillStyle=H,B.textAlign="center",B.textBaseline="middle";let nt=82;do B.font=`700 ${nt}px "Barlow Condensed","Arial Narrow",sans-serif`,nt-=4;while(B.measureText(tt).width>440);B.fillText(tt,ot+256,pt+68),B.globalAlpha=.1;for(let $=0;$<60;$++)B.fillStyle=Ut()<.5?"#000":"#fff",B.fillRect(ot+Ut()*512,pt+Ut()*128,dt(2,40),dt(1,3));B.globalAlpha=1}))),z=[],D=Ft.tunnel||[-99,-99],U=B=>B>D[0]-14&&B<D[1]+14,O=0,X=(B,tt)=>{let j=B.attributes.uv;for(let H=0;H<j.count;H++)j.setXY(H,tt%2*.5+j.getX(H)*.5,1-((tt>>1)+1)*.25+j.getY(H)*.25);return B};for(let B=0;B<xe;B+=5){let tt=Je[ve(B)],j=B<60||B>xe-70;if(!(Math.abs(tt)>.009||j)||U(B)||r&&!j&&Math.abs(tt)<.013)continue;let H=tt>0?-1:1,rt=_(B+2.5,H)+H*.42,ot=Gt(B+.15,_(B,H)+H*.42),pt=Gt(B+4.85,_(B+5,H)+H*.42),nt=r?.8:.94,$=.92,lt=Math.floor(B/5)%8,It=H>0?[0,2,1,1,2,3]:[0,1,2,1,3,2],Bt=H>0?[1,0,0,0,1,1,0,1]:[0,0,1,0,0,1,1,1],Ht=fs([ot.x,ot.y+nt,ot.z,pt.x,pt.y+nt,pt.z,ot.x,ot.y+nt+$,ot.z,pt.x,pt.y+nt+$,pt.z],Bt,null,It);Ht.computeVertexNormals(),z.push(X(Ht,lt))}if(z.length&&x(z,h({map:N,r:.6,side:Se})),!r){let B=[],tt=[],j=pt=>{let nt=pt*Ce;return Math.floor(nt/210)%3!==1&&!U(nt)&&Math.abs(Je[pt])<.0135};for(let pt of[1,-1]){B.push(Gi(nt=>[[_(nt*Ce,pt)+pt*.6,.9,0],[_(nt*Ce,pt)+pt*.6,3.1,2.2]].sort(($,lt)=>$[2]-lt[2]),0,he,1,j));for(let nt=0;nt<xe;nt+=4)if(j(ve(nt))){let $=Gt(nt,_(nt,pt)+pt*.64);g(tt,.07,2.4,.07,$.x,$.y+2,$.z,$.h)}}let H=ci(ii(64,64,pt=>{pt.clearRect(0,0,64,64),pt.strokeStyle="#aab0b2",pt.lineWidth=4,pt.beginPath(),pt.moveTo(0,0),pt.lineTo(64,64),pt.moveTo(64,0),pt.lineTo(0,64),pt.stroke()}),{rep:1});H.repeat.set(5,5);let rt=new Hn({map:H,transparent:!0,opacity:.6,side:Se,depthWrite:!1,color:"#8d9294"}),ot=x(B,rt,0);ot&&(ot.renderOrder=3),x(tt,h({color:"#7d8284",r:.5,m:.5}),1)}let ht=(B,tt)=>{let j=1e18,H=0;for(let rt=0;rt<he;rt+=3){let ot=(je[rt]-B)**2+(Ye[rt]-tt)**2;ot<j&&(j=ot,H=rt)}return[H,-(B-je[H])*wn[H]+(tt-Ye[H])*Sn[H]]},ft=(B,tt)=>{let j=(lt,It)=>{let Bt=Math.sin(lt*127.1+It*311.7)*43758.5;return Bt-Math.floor(Bt)},H=Math.floor(B),rt=Math.floor(tt),ot=B-H,pt=tt-rt,nt=ot*ot*(3-2*ot),$=pt*pt*(3-2*pt);return(j(H,rt)*(1-nt)+j(H+1,rt)*nt)*(1-$)+(j(H,rt+1)*(1-nt)+j(H+1,rt+1)*nt)*$},xt=Ft.alt&&Ft.alt.gap,Q=r?(B,tt)=>{let[j,H]=ht(B,tt),rt=j*Ce,ot=ln(B,tt),pt=H>0,nt=Xn[j]-.55-.5*Bi(2,8,ot);pt?nt+=Bi(9,95,ot)*(15+46*ft(B/85+3,tt/85)+14*ft(B/28,tt/28)+5*ft(B/11,tt/11)):nt+=(-Xn[j]-8.4)*Bi(8,42,ot)+Bi(5,20,ot)*ft(B/20,tt/20)*2.4;let $=0;for(let lt of Ft.bridges){let It=(lt[0]+lt[1])/2,Bt=(lt[1]-lt[0])/2;$=Math.max($,1-Bi(Bt-14,Bt+22,Math.abs(rt-It)))}if($>0){let lt=$*(1-Bi(70,170,pt?ot:0));nt=nt*(1-lt)-10*lt}return xt&&!pt&&rt>xt[0]-10&&rt<xt[1]+10&&ot<26&&(nt=Math.min(nt,-9)),nt}:(B,tt)=>{let[j]=ht(B,tt),H=ln(B,tt);return(Xn[j]-.32)*(1-Bi(40,170,H))-.1*Bi(0,4,H)};{let B=r?[-770,-480,1410,1030]:[-760,-590,1420,1250],tt=r?11:14,j=Math.ceil(B[2]/tt),H=Math.ceil(B[3]/tt),rt=[],ot=[],pt=[],nt=[],$=[];for(let Ht=0;Ht<=H;Ht++)for(let $t=0;$t<=j;$t++){let se=B[0]+$t*tt,G=B[1]+Ht*tt,_e=Q(se,G);$.push(_e),rt.push(se,_e,G),ot.push(se,G),pt.push(1,1,1)}for(let Ht=0;Ht<H;Ht++)for(let $t=0;$t<j;$t++){let se=Ht*(j+1)+$t,G=se+j+1;r&&Math.max($[se],$[se+1],$[G],$[G+1])<-7||nt.push(se,G,se+1,se+1,G,G+1)}let lt=fs(rt,ot,pt,nt);if(lt.computeVertexNormals(),r){let Ht=lt.attributes.normal,$t=lt.attributes.color;for(let se=0;se<$.length;se++){let G=1-Ht.getY(se),_e=rt[se*3],le=rt[se*3+2],de=Bi(.16,.34,G+.12*(ft(_e/14,le/14)-.5)),Mt=Bi(2.4,.7,$[se]+ft(_e/9,le/9)*1.2)*(1-de);$t.setXYZ(se,de,Mt,ft(_e/60,le/60))}}let It;if(r)It=h({map:p.cim,vc:1,r:.95}),It.onBeforeCompile=Ht=>{Ht.uniforms.uK={value:p.kaya},Ht.fragmentShader=`uniform sampler2D uK;
`+Ht.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 g0=texture2D(map,q/5.).rgb;float gl=dot(g0,vec3(.3,.6,.1))*(.75+4.*texture2D(map,q/61.).g);vec3 gr=mix(vec3(1.55,1.22,.62),vec3(.82,1.02,.46),smoothstep(.25,.75,vColor.b))*gl*1.25;vec3 rk=texture2D(uK,q/13.).rgb*mix(vec3(.92,.85,.76),vec3(.75,.7,.64),texture2D(uK,q/57.).r)*1.15;vec3 sa=vec3(.62,.52,.38)*(.82+.7*texture2D(uK,q/7.).r*.5);float n=texture2D(uK,q/19.).r-.4;vec3 col=mix(gr,sa,smoothstep(.35,.65,vColor.g+n*.5));col=mix(col,rk,smoothstep(.35,.62,vColor.r+n*.6));diffuseColor.rgb*=col;").replace("#include <color_fragment>","")},It.customProgramCacheKey=()=>"arazi"+d;else{let Ht=a?p.beton:p.asfalt;It=h({map:Ht,r:.93,color:a?"#8f8a80":"#c9c4bc"}),It.onBeforeCompile=$t=>{$t.fragmentShader=$t.fragmentShader.replace("#include <map_fragment>",a?"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*(.35+2.*texture2D(map,q/47.).r);vec2 f=abs(fract(q/6.)-.5);c*=1.-.45*step(.49,max(f.x,f.y));c=mix(c,c*vec3(.55,.5,.42),smoothstep(.27,.36,texture2D(map,q/83.+.3).r));diffuseColor.rgb*=c;":"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*1.9*(.55+10.*texture2D(map,q/41.).r);diffuseColor.rgb*=c;")},It.customProgramCacheKey=()=>"zemin"+Ft.theme+d}let Bt=new ae(lt,It);if(Bt.receiveShadow=!0,e.add(Bt),!r){let Ht=new ae(new qe(5200,5200),h({color:a?"#5d5a54":"#4b4743"}));Ht.rotation.x=-Math.PI/2,Ht.position.y=-1.4,e.add(Ht)}}if(!r){let B=[],tt=i?5.6:3.6;for(let H of[1,-1])B.push(Gi(rt=>[[_(rt*Ce,H)+H*.8,-.02,0],[_(rt*Ce,H)+H*(.8+tt),-.02,tt]].sort((ot,pt)=>ot[0]-pt[0]),0,he,1));let j=ci(ii(256,256,H=>{H.fillStyle="#8b857b",H.fillRect(0,0,256,256);for(let rt=0;rt<4;rt++)for(let ot=0;ot<4;ot++)H.fillStyle=`rgba(${Ut()<.5?"0,0,0":"255,250,240"},${dt(.02,.12)})`,H.fillRect(ot*64,rt*64,64,64);H.strokeStyle="rgba(30,28,25,.75)",H.lineWidth=2;for(let rt=0;rt<=4;rt++)H.beginPath(),H.moveTo(rt*64,0),H.lineTo(rt*64,256),H.moveTo(0,rt*64),H.lineTo(256,rt*64),H.stroke();for(let rt=0;rt<700;rt++)H.fillStyle=Ut()<.6?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)",H.fillRect(Ut()*256,Ut()*256,2,2)}),{rep:1});j.repeat.set(.42,.42),x(B,h({map:j,r:.88,color:i?"#ffffff":"#b9b3a6"}),2)}let vt=[],yt=[],At=1;if(!r)for(let B=20;B<xe-10;B+=38){if(At=-At,U(B))continue;let tt=_(B,At),j=Gt(B,tt+At*1.5),H=new Pe(.06,.1,8.2,8);H.translate(j.x,j.y+4.1,j.z),vt.push(H);let rt=Gt(B,tt-At*1.1);g(vt,2.8,.09,.09,(j.x+rt.x)/2,j.y+8.15,(j.z+rt.z)/2,j.h),g(vt,.7,.12,.26,rt.x,j.y+8.1,rt.z,j.h),g(yt,.55,.03,.18,rt.x,j.y+8.03,rt.z,j.h),n.lamp&&l.push([rt.x,j.y+7.95,rt.z])}x(vt,h({color:"#4d5255",r:.5,m:.6}),1);{let B=new an({color:"#ffdca8"});B.color.multiplyScalar(n.lamp?2.2:.8),x(yt,B,0)}{let B=[],tt=[];for(let H of Ft.ramps){let ot=[],pt=[],nt=[],$=[],lt=[],It=[];for(let se=0;se<=12;se++){let G=H.s+H.l*se/12*.9999,_e=Gt(G,H.d-H.w),le=Gt(G,H.d+H.w),de=Is(G,H.d,_e.y)-_e.y+.02;ot.push(_e.x,_e.y+de,_e.z,le.x,le.y+de,le.z),pt.push(0,H.l*se/12/4,1,H.l*se/12/4),$.push(_e.x,_e.y+de,_e.z,_e.x,_e.y-.1,_e.z,le.x,le.y+de,le.z,le.x,le.y-.1,le.z);let Mt=H.l*se/12/2;if(It.push(Mt,de/2,Mt,0,Mt,de/2,Mt,0),se<12){let Ve=se*2;nt.push(Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2);let Xt=se*4;lt.push(Xt,Xt+4,Xt+1,Xt+1,Xt+4,Xt+5,Xt+2,Xt+3,Xt+6,Xt+3,Xt+7,Xt+6)}}let Bt=48;lt.push(Bt,Bt+2,Bt+1,Bt+1,Bt+2,Bt+3);let Ht=fs(ot,pt,null,nt);Ht.computeVertexNormals(),B.push(Ht);let $t=fs($,It,null,lt);$t.computeVertexNormals(),tt.push($t)}let j=ci(ii(512,256,H=>{H.fillStyle="#5b5e60",H.fillRect(0,0,512,256);for(let rt=0;rt<1500;rt++)H.fillStyle=Ut()<.5?"rgba(0,0,0,.14)":"rgba(255,255,255,.08)",H.fillRect(Ut()*512,Ut()*256,dt(2,16),1.5);H.fillStyle="#d9a917",H.fillRect(0,0,34,256),H.fillRect(478,0,34,256),H.fillStyle="#17181a";for(let rt=-1;rt<5;rt++)for(let ot of[0,478])H.beginPath(),H.moveTo(ot,rt*64),H.lineTo(ot+34,rt*64+34),H.lineTo(ot+34,rt*64+66),H.lineTo(ot,rt*64+32),H.fill();H.fillStyle="rgba(225,222,210,.75)",H.beginPath(),H.moveTo(256,210),H.lineTo(330,130),H.lineTo(330,90),H.lineTo(256,168),H.lineTo(182,90),H.lineTo(182,130),H.fill(),H.fillStyle="rgba(15,15,15,.45)",H.fillRect(110,0,34,256),H.fillRect(368,0,34,256)}),{rep:1});x(B,h({map:j,r:.62,m:.35,side:Se})),x(tt,h({color:"#4a4d4f",r:.6,m:.5,side:Se}))}{let B=[],tt=[[],[],[]],j=new Pe(.42,.42,1.12,18),H=ci(ii(256,128,nt=>{nt.fillStyle="#a3281d",nt.fillRect(0,0,256,128),nt.fillStyle="rgba(0,0,0,.35)";for(let $ of[2,42,84,122])nt.fillRect(0,$,256,4);nt.fillStyle="#d8b13a",nt.fillRect(90,50,70,30),nt.fillStyle="#111",nt.font="700 22px sans-serif",nt.fillText("YAKIT",94,73);for(let $=0;$<200;$++)nt.fillStyle="rgba(40,18,8,.22)",nt.fillRect(Ut()*256,Ut()*128,dt(2,14),dt(1,5))})),rt=h({map:H,r:.5,m:.3}),ot=ci(ii(256,64,nt=>{nt.fillStyle="#cfcac0",nt.fillRect(0,0,256,64),nt.fillStyle="#b3352a";for(let $=0;$<5;$++)nt.beginPath(),nt.moveTo($*64,64),nt.lineTo($*64+32,64),nt.lineTo($*64+64,0),nt.lineTo($*64+32,0),nt.fill();for(let $=0;$<300;$++)nt.fillStyle="rgba(20,18,16,.16)",nt.fillRect(Ut()*256,Ut()*64,dt(2,20),dt(1,4))}));Ft.solids.forEach((nt,$)=>{let lt=Gt(nt.s,nt.d);if(nt.k==="varil"){let It=new En;for(let[Bt,Ht]of[[-.5,0],[.5,.08],[0,.78],[-.05,-.82]]){let $t=new ae(j,rt);$t.position.set(Bt,.56,Ht),$t.rotation.y=Bt*9+Ht*3,$t.castShadow=s!=="orta",$t.receiveShadow=!0,It.add($t)}It.position.set(lt.x,lt.y,lt.z),It.rotation.y=$,e.add(It),u[$]=It}else if(nt.k==="blok"){let It=new rn(nt.w*2,1.05,nt.l);It.rotateY(lt.h),It.translate(lt.x,lt.y+.52,lt.z),B.push(It),c.push([lt.x,lt.y+1.35,lt.z])}else{let It=new rn(nt.w*2,2.6,nt.l);It.rotateY(lt.h),It.translate(lt.x,lt.y+1.3,lt.z),tt[$%3].push(It)}}),x(B,h({map:ot,r:.7})),tt.forEach((nt,$)=>x(nt,Kp(h,$)));let pt=[];for(let nt of Ft.hazards){let $=Gt(nt.s,nt.d);if(nt.k==="yag"){let lt=new Ws(nt.r,28),It=lt.attributes.position;for(let Bt=1;Bt<It.count;Bt++){let Ht=.82+.2*Math.sin(Bt*1.7)+.1*Math.sin(Bt*3.1);It.setXY(Bt,It.getX(Bt)*Ht,It.getY(Bt)*Ht)}lt.rotateX(-Math.PI/2),lt.translate($.x,$.y+.035,$.z),pt.push(lt)}else{let lt=[];g(lt,2.4,.14,2.4,$.x,$.y+.05,$.z,$.h),x(lt,h({color:"#8a6a1c",r:.6,m:.4}));let It=[];for(let Bt=-4;Bt<=4;Bt++)g(It,1.9,.18,.08,$.x+$.tx*Bt*.22,$.y+.06,$.z+$.tz*Bt*.22,$.h);x(It,h({color:"#1a1816",r:.6,m:.5}))}}if(pt.length){let nt=new Rn({color:"#070608",roughness:.06,metalness:.4,transparent:!0,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-3}),$=x(pt,nt,2);$.renderOrder=1}}let ut={scene:e,ticks:o,mesh:x,addBox:g,lamps:l,reds:c,S:h,M:f,th:n,H:Q,side:_,inTun:U,adT:N,adUV:X,t:p,q:s,std:d,parked:[]};if(i&&X1(ut),r&&K1(ut),a&&j1(ut),q1(ut,i),i?W1(ut):H1(ut,r,a),Ft.tunnel){let B=Math.round(D[0]/Ce),tt=Math.round(D[1]/Ce),j=Le[B]+1.7,H=[],rt=0,ot,pt;for(let It=0;It<=16;It++){let Bt=It/16*Math.PI,Ht=-Math.cos(Bt)*j,$t=Math.pow(Math.sin(Bt),.5)*7.6-.2;It&&(rt+=Math.hypot(Ht-ot,$t-pt)),ot=Ht,pt=$t,H.push([Ht,$t,rt])}let nt=h({map:p.beton,color:"#8f8b82",side:Se,r:.8});nt.onBeforeCompile=It=>{It.fragmentShader=It.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 c=texture2D(map,q/5.).rgb*(.55+.8*texture2D(map,q/23.).r);c*=1.-.35*step(.985,fract(q.y/5.));float ti=step(q.x,3.2)+step("+(rt-3.2).toFixed(2)+",q.x);vec2 f=abs(fract(q*vec2(2.5,2.5))-.5);c=mix(c,vec3(.55,.56,.54)*(1.-.35*step(.46,max(f.x,f.y))),min(ti,1.));diffuseColor.rgb*=c;").replace("#include <emissivemap_fragment>","{float l="+(rt/2).toFixed(2)+";float dd=min(abs(vMapUv.x-l+2.6),abs(vMapUv.x-l-2.6));float on=step(fract(vMapUv.y/6.),.42);totalEmissiveRadiance+=vec3(1.,.86,.66)*(step(dd,.14)*on*5.+diffuseColor.rgb*(.55*exp(-dd*.32)+.16));}")},nt.customProgramCacheKey=()=>"tunel"+d;let $=x([Gi(H,B,tt,1)],nt,1),lt=[];for(let It of D){let Bt=Gt(It);for(let[Ht,$t,se,G]of[[9,15,-j-4.4,5.2],[9,15,j+4.4,5.2],[j*2+17.8,5,0,10.2]]){let _e=new rn(Ht,$t,2.4),le=_e.attributes.uv;for(let de=0;de<le.count;de++)le.setXY(de,le.getX(de)*Ht/5,le.getY(de)*$t/5);_e.translate(-se,G,0),_e.rotateY(Bt.h),_e.translate(Bt.x,Bt.y,Bt.z),lt.push(_e)}}x(lt,h({map:p.beton,color:"#a39c90"}))}{let B=ci(ii(128,128,H=>{H.fillStyle="#16181b",H.fillRect(0,0,128,128),H.fillStyle="#e9e6dd",H.beginPath(),H.moveTo(30,14),H.lineTo(66,14),H.lineTo(104,64),H.lineTo(66,114),H.lineTo(30,114),H.lineTo(68,64),H.fill()})),tt=[],j=[];for(let H=0;H<xe;H+=12){let rt=Je[ve(H)];if(Math.abs(rt)<.0135||U(H))continue;let ot=rt>0?-1:1,pt=Gt(H,_(H,ot)+ot*.95),nt=new qe(1.15,1.15);if(rt<0){let $=nt.attributes.uv;for(let lt=0;lt<4;lt++)$.setX(lt,1-$.getX(lt))}nt.rotateY(pt.h+Math.PI-ot*-.85),nt.translate(pt.x,pt.y+2.55,pt.z),tt.push(nt),g(j,.07,2.6,.07,pt.x+pt.tx*.05,pt.y+1.2,pt.z+pt.tz*.05)}x(tt,h({map:B,side:Se,r:.6})),x(j,h({color:"#666a6c"}))}if(Ft.alt){let B=Math.floor(Ft.alt.a/Ce);for(;!Tc(B);)B++;let tt=Math.sign(Ft.alt.o),j=B*Ce+3,H=Gt(j,tt*(Le[B%he]+.7)),rt=ci(ii(512,256,$=>{$.fillStyle="#1f5a3c",$.fillRect(0,0,512,256),$.strokeStyle="#e8ece6",$.lineWidth=8,$.strokeRect(10,10,492,236),$.fillStyle="#eef0ea";for(let lt of[0,1])$.save(),$.translate(lt?512:0,0),lt&&$.scale(-1,1),$.beginPath(),$.moveTo(40,128),$.lineTo(130,44),$.lineTo(130,92),$.lineTo(218,92),$.lineTo(218,164),$.lineTo(130,164),$.lineTo(130,212),$.fill(),$.restore()})),ot=new qe(4.2,2.1);ot.rotateY(H.h+Math.PI),ot.translate(H.x,H.y+3.3,H.z),x([ot],h({map:rt,side:Se,r:.6}));let pt=[];for(let $ of[-1.4,1.4])g(pt,.12,3.4,.12,H.x-H.tz*$,H.y+1.6,H.z+H.tx*$);let nt=[];for(let $=0;$<5;$++){let lt=Gt(j-2.2-$*.9,tt*(Le[B%he]+.35)),It=new Pe(.42,.42,1,14);It.translate(lt.x,lt.y+.5,lt.z),nt.push(It)}x(pt,h({color:"#6d7072"})),x(nt,h({color:"#c9a21d",r:.85})),c.push([H.x,H.y+4.6,H.z])}{let B=Le[0]+.2,tt=Gt(0),j=[],H=($,lt,It,Bt,Ht,$t,se)=>{let G=new rn(lt,It,Bt);return G.translate(-Ht,$t,se),G.rotateY(tt.h),G.translate(tt.x,tt.y,tt.z),$.push(G),G};for(let $ of[1,-1])for(let lt of[-.45,.45])for(let It of[-.45,.45])H(j,.11,9.4,.11,$*(B+1.5)+lt,4.4,It);for(let $=0;$<9;$+=1)for(let lt of[1,-1])H(j,.95,.07,.07,lt*(B+1.5),$,.45),H(j,.95,.07,.07,lt*(B+1.5),$,-.45),H(j,.07,.07,.95,lt*(B+1.5)+.45,$+.5,0),H(j,.07,.07,.95,lt*(B+1.5)-.45,$+.5,0);for(let $ of[7,9.2])for(let lt of[-.45,.45])H(j,B*2+4,.11,.11,0,$,lt);for(let $=-B;$<=B;$+=1.1)H(j,.07,2.2,.07,$,8.1,-.45),H(j,.07,2.2,.07,$,8.1,.45);x(j,h({color:"#33373a",r:.45,m:.7}));let rt=ci(ii(2048,192,($,lt,It)=>{$.fillStyle="#e7e5df",$.fillRect(0,0,lt,It),$.fillStyle="#15171a";for(let Bt=0;Bt<3;Bt++)for(let Ht=0;Ht<6;Ht++)(Ht+Bt)%2&&($.fillRect(Ht*64,Bt*64,64,64),$.fillRect(lt-384+Ht*64,Bt*64,64,64));$.font='900 150px "Barlow Condensed","Arial Narrow",sans-serif',$.textAlign="center",$.textBaseline="middle",$.fillText(Ft.name.toUpperCase(),lt/2,It/2+8,1150)}));for(let $ of[-.52,.52]){let lt=new qe(B*2+3,2.05);$<0&&lt.rotateY(Math.PI),lt.translate(0,8.1,$),lt.rotateY(tt.h),lt.translate(tt.x,tt.y,tt.z),x([lt],h({map:rt,r:.7}))}let ot=ci(ii(512,64,$=>{for(let lt=0;lt<4;lt++)for(let It=0;It<32;It++)$.fillStyle=(It+lt)%2?"#d9d7d0":"#17181a",$.fillRect(It*16,lt*16,16,16)})),pt=new qe(B*2,2);pt.rotateX(-Math.PI/2),pt.rotateY(tt.h),pt.translate(tt.x,tt.y+.03,tt.z);let nt=h({map:ot,r:.75});nt.polygonOffset=!0,nt.polygonOffsetFactor=-1,x([pt],nt,2)}return{g:e,lamps:l,reds:c,sky:M,barrels:u,th:n,parked:ut.parked,tick:B=>{for(let tt of o)tt(B)}}}var G1=["#7d3a2c","#345a78","#5d6b52","#8a7a4c","#6b6e70"],Kp=(s,t)=>s({map:ci(ii(512,256,(e,n,i)=>{e.fillStyle=G1[t%5],e.fillRect(0,0,n,i);for(let r=0;r<40;r++){let a=e.createLinearGradient(r*12.8,0,r*12.8+12.8,0);a.addColorStop(0,"rgba(0,0,0,.34)"),a.addColorStop(.3,"rgba(255,255,255,.12)"),a.addColorStop(.55,"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,.3)"),e.fillStyle=a,e.fillRect(r*12.8,10,12.8,i-20)}e.fillStyle="rgba(0,0,0,.4)",e.fillRect(0,0,n,8),e.fillRect(0,i-8,n,8),e.fillStyle="rgba(235,232,222,.7)",e.font='700 54px "Barlow Condensed","Arial Narrow",sans-serif',e.fillText(["ANKA L\u0130NE","POYRAZ","LODOS","MARTI","KARGO 9"][t%5],110,120);for(let r=0;r<170;r++)e.fillStyle=`rgba(${Ut()<.6?"74,38,18":"20,18,16"},${dt(.08,.35)})`,e.fillRect(Ut()*n,Ut()*i,dt(2,9),dt(3,60))})),r:.72,m:.2}),Fu=(s,t,e,n)=>(s.onBeforeCompile=i=>{i.uniforms.uT=n,i.vertexShader=`uniform float uT;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float rp=instanceMatrix[3].x*.31+instanceMatrix[3].z*.27;transformed.x+=sin(uT*1.7+rp+position.y*.6)*`+e.toFixed(3)+"*position.y;transformed.z+=cos(uT*1.3+rp*1.4)*"+(e*.7).toFixed(3)+`*position.y;
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <alphatest_fragment>","{vec2 a=dFdx(vMapUv)*"+t+".,b=dFdy(vMapUv)*"+t+`.;float l=max(0.,.5*log2(max(dot(a,a),dot(b,b))));diffuseColor.a*=1.+l*.34;}
#include <alphatest_fragment>`)},s.customProgramCacheKey=()=>"yaprak"+t+e,s);function Uu(s,t,e,n,i,r){let a={};for(let c of n){let u=Math.floor(c[0]/150)+"_"+Math.floor(c[2]/150);(a[u]=a[u]||[]).push(c)}let o=new Oe,l=new kt;for(let c in a){let u=a[c],f=new zn(t,e,u.length);u.forEach((h,d)=>{o.position.set(h[0],h[1],h[2]),o.rotation.set(0,h[4]===void 0?Ut()*6.28:h[4],0);let p=h[3]||1;o.scale.set(p*dt(.88,1.12),p*dt(.8,1.25),p*dt(.88,1.12)),o.updateMatrix(),f.setMatrixAt(d,o.matrix),i&&f.setColorAt(d,i(l,h))}),f.castShadow=!!r,f.receiveShadow=!0,f.computeBoundingSphere(),s.scene.add(f)}}var V1=()=>{let s=ii(256,128,(i,r,a)=>{for(let o=0;o<120;o++){let l=dt(18,r-18),c=dt(.35,1)*a*.95,u=(l-r/2)*.22+dt(-22,22),f=dt(95,190)|0;i.strokeStyle=`rgb(${f},${f*1.02|0},${f*.72|0})`,i.lineWidth=dt(1.6,3.8),i.lineCap="round",i.beginPath(),i.moveTo(l,a+4),i.quadraticCurveTo(l+u*.2,a-c*.6,l+u,a-c),i.stroke()}}),t=s.getContext("2d").getImageData(0,0,256,128).data,e=new Uint8Array(t.length);for(let i=0;i<128;i++)for(let r=0;r<256;r++){let a=(i*256+r)*4,o=((127-i)*256+r)*4,l=t[a+3]>40;e[o]=l?t[a]:140,e[o+1]=l?t[a+1]:143,e[o+2]=l?t[a+2]:100,e[o+3]=t[a+3]}let n=new Hs(e,256,128);return n.colorSpace=Mn,n.magFilter=gn,n.minFilter=hs,n.generateMipmaps=!0,n.needsUpdate=!0,n};function H1(s,t,e){let{S:n,H:i,side:r,inTun:a,t:o,ticks:l,q:c,std:u}=s,f={value:0},h=p=>(Ft.bridges||[]).some(x=>p>x[0]-8&&p<x[1]+8),d=c==="yuksek"?1:c==="orta"?.6:.3;l.push(p=>f.value=p);{let p=[];for(let _=0;_<3;_++){let M=new qe(1.25,.62);M.translate(0,.27,0),M.rotateY(_*1.05);let E=M.attributes.normal;for(let T=0;T<4;T++)E.setXYZ(T,0,1,0);p.push(M)}let x=us(p),g=Fu(n({map:V1(),at:.42,side:Se,r:.95}),256,.09,f),m=[],v=(t?7600:1500)*d;for(let _=0;_<v*3&&m.length<v;_++){let M=Ut()*xe,E=Ut()<.5?1:-1;if(h(M)||a(M))continue;let T=t?1.5+Math.pow(Ut(),1.5)*46:.55+Ut()*(Ut()<.6?.5:7),b=Gt(M,r(M,E)+E*T);if(ln(b.x,b.z)<(t?1.2:.35))continue;let y=i(b.x,b.z);y<1||y>60||m.push([b.x,y-.06,b.z,t?dt(1,1.9)+T*.022:dt(.5,1.1)])}Uu(s,x,g,m,_=>t?_.setHSL(dt(.14,.23),dt(.38,.6),dt(.6,.86)):_.setHSL(dt(.1,.16),dt(.2,.38),dt(.34,.5)))}if(t){{let p=[];for(let _=0;_<15;_++){let M=.7+_*.5,E=1.25*Math.sin(Math.min(1,.32+(1-_/15)*.85)*Math.PI*.62)+.25,T=new qe(E,1.35);T.rotateZ(dt(-.2,.2)),T.translate(0,0,E*.12),T.rotateY(_*2.4),T.translate(0,M,0);let b=T.attributes.normal,y=T.attributes.position;for(let w=0;w<4;w++){let S=new q(y.getX(w),.25,y.getZ(w)).normalize();b.setXYZ(w,S.x,S.y,S.z)}p.push(T)}let x=us(p),g=Fu(n({map:o.yaprak,at:.36,side:Se,r:.9}),512,.006,f),m=[],v=430*Math.max(.5,d);for(let _=0;_<6e3&&m.length<v;_++){let M=Ut()*xe;if(h(M))continue;let E=Ut()<.8?1:-1,T=Ut()<.45?dt(4.5,9):dt(9,95),b=Gt(M,r(M,E)+E*T),y=i(b.x,b.z);if(ln(b.x,b.z)<3.6||y<2||y>62)continue;let w=1+(Ut()*4|0);for(let S=0;S<w;S++){let R=b.x+b.tx*S*2.2,P=b.z+b.tz*S*2.2;ln(R,P)>3.4&&m.push([R,i(R,P)-.3,P,dt(.85,1.5)])}}Uu(s,x,g,m,_=>_.setHSL(dt(.23,.29),dt(.26,.4),dt(.52,.7)),c==="yuksek")}{let p=new Dr(1,1),x=p.attributes.position;for(let m=0;m<x.count;m++){let v=.78+.36*Math.abs(Math.sin(x.getX(m)*5.1+x.getY(m)*3.7+x.getZ(m)*4.3));x.setXYZ(m,x.getX(m)*v*1.2,x.getY(m)*v*.7,x.getZ(m)*v)}p.computeVertexNormals();let g=[];for(let m=0;m<1400&&g.length<420*Math.max(.4,d);m++){let v=Ut()*xe;if(h(v))continue;let _=Ut()<.6?1:-1,M=Gt(v,r(v,_)+_*(2.2+Math.pow(Ut(),1.6)*50)),E=i(M.x,M.z);ln(M.x,M.z)<2||E<.8||g.push([M.x,E-.05,M.z,Math.pow(Ut(),2.4)*1.7+.18])}Uu(s,p,n({map:o.kaya,color:"#d9cfbf",r:.95}),g,m=>m.setScalar(dt(.75,1.1)))}}}function W1(s){let{S:t,side:e,inTun:n,mesh:i,addBox:r,lamps:a}=s,o=[],l=[],c=[[.62,.05,.05],[.75,.72,.66],[.06,.18,.4],[.72,.42,.05],[.08,.3,.16]];for(let h=95;h<xe-40;h+=118){if(n(h-8)||n(h+8)||Math.abs(Je[ve(h)])>.012)continue;let d=Gt(h,e(h,1)+1.7),p=Gt(h+10,e(h+10,-1)-1.7),x=30,g=null;for(let m=0;m<=x;m++){let v=m/x,_=d.x+(p.x-d.x)*v,M=d.z+(p.z-d.z)*v,E=d.y+(p.y-d.y)*v+9.6-Math.sin(v*Math.PI)*1.9;if(g){let T=Math.hypot(_-g[0],M-g[2]),b=Math.atan2(_-g[0],M-g[2]),y=new rn(.025,.025,Math.hypot(T,E-g[1]));y.rotateX(-Math.atan2(E-g[1],T)),y.rotateY(b),y.translate((_+g[0])/2,(E+g[1])/2,(M+g[2])/2),l.push(y);let w=new Be,S=(_-g[0])/T,R=(M-g[2])/T,P=(_+g[0])/2,A=(M+g[2])/2,L=(E+g[1])/2,N=c[m%5];w.setAttribute("position",new ce([P-S*.26,L,A-R*.26,P+S*.26,L,A+R*.26,P+dt(-.05,.05),L-.72,A+dt(-.05,.05)],3)),w.setAttribute("normal",new ce([-R,.35,S,-R,.35,S,-R,.35,S],3)),w.setAttribute("color",new ce([...N,...N,...N],3)),o.push(w)}g=[_,E,M]}for(let[m]of[[d],[p]])r(l,.13,9.8,.13,m.x,m.y+4.8,m.z)}if(o.length){let h=new ae(us(o),t({vc:1,side:Se,r:.8}));s.scene.add(h);for(let d of l)d.deleteAttribute("uv");i(l.map(d=>d.index?d.toNonIndexed():d),t({color:"#3b3f43",r:.6,m:.3}),0)}let u=[],f=[];for(let h=104;h<xe;h+=208)if(!(n(h)||Math.abs(Je[ve(h)])>.01))for(let d of[1,-1]){let p=Gt(h-d*3.4,e(h,d)+d*1.25);r(u,.14,4.6,.14,p.x,p.y+2.3,p.z),r(u,.34,1.05,.3,p.x,p.y+4.4,p.z,p.h);let x=Gt(h-d*3.4-.2,e(h,d)+d*1.25);f.push([x.x,p.y+4.4,x.z])}i(u,t({color:"#24272a",r:.55,m:.3}));for(let h of f)a.push([h[0],h[1]-.3,h[2],.45])}function q1(s,t){let{scene:e,side:n,inTun:i,H:r,ticks:a}=s;if(s.q==="dusuk")return;let o=m=>(Ft.bridges||[]).some(v=>m>v[0]-8&&m<v[1]+8),l=[],c=[[-62,74]];for(let m of Ft.ramps)m.alt||c.push([m.s+14,m.s+58]);for(let m=0;m<xe;m+=30)Math.abs(Je[ve(m)])>.013&&Math.abs(Je[ve(m+22)])>.013&&c.push([m-6,m+24]);for(let[m,v]of c)for(let _=m;_<v;_+=.62)for(let M of[1,-1]){let E=(_%xe+xe)%xe;if(i(E)||o(E)||Ut()<(m<0?.18:.55))continue;let T=Gt(E+dt(-.2,.2),n(E,M)+M*(t?dt(1.15,2.7):dt(1.7,3.6)));if(ln(T.x,T.z)<(t?.9:1.4))continue;let b=t?T.y-.02:r(T.x,T.z);Math.abs(b-T.y)>3||l.push([T.x,b,T.z,Math.atan2(-M*-T.tz,-M*T.tx)])}let u=s.q==="yuksek"?560:260;for(;l.length>u;)l.splice(Ut()*l.length|0,1);if(!l.length)return;let f=m=>{let v=[],_=(b,y)=>{let w=b.attributes.position.count,S=new Float32Array(w*3);for(let R=0;R<w;R++)S.set(y,R*3);b.setAttribute("color",new We(S,3)),b.deleteAttribute("uv"),v.push(b.index?b.toNonIndexed():b)},M=[.045,.055,.085],E=[.5,.31,.21],T=[1,1,1];for(let b of[-.09,.09])_(new Pe(.075,.06,.86,6).translate(b,.43,0),M);_(new Pe(.2,.155,.6,8).scale(1,1,.62).translate(0,1.14,0),T),_(new Ui(.112,8,6).scale(.92,1.15,1).translate(0,1.6,0),E),_(new Ui(.12,8,5,0,6.3,0,1.5).translate(0,1.63,-.015),m?[.03,.022,.016]:[.12,.07,.035]);for(let b of[-1,1]){let y=m===2||m===1&&b>0,w=new Pe(.045,.04,.58,5).translate(0,-.29,0);w.rotateX(y?-2.75:-.12),w.rotateZ(b*(y?-.28:.12)),w.translate(b*.22,1.38,0),_(w,y?E:T)}return us(v)},h={value:0},d=s.S({vc:1,r:.9});d.onBeforeCompile=m=>{m.uniforms.uT=h,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3;transformed.y+=max(0.,sin(uT*(5.+fract(ph)*3.)+ph))*.13*step(.45,fract(ph*.37));transformed.x+=sin(uT*2.1+ph)*.03*position.y;`)},d.customProgramCacheKey=()=>"seyirci",a.push(m=>h.value=m);let p=["#b23a2e","#2f5d8a","#e2ddd2","#2b2d31","#d0a13a","#4a7a52","#8b8f94","#7a3f5e","#c96f33","#dfe5ea"],x=new kt,g=new Oe;for(let m of[0,1,2]){let v=l.filter((M,E)=>E%3===m);if(!v.length)continue;let _=new zn(f(m),d,v.length);v.forEach((M,E)=>{g.position.set(M[0],M[1],M[2]),g.rotation.set(0,M[3]+dt(-.5,.5),0),g.scale.setScalar(dt(.9,1.08)),g.updateMatrix(),_.setMatrixAt(E,g.matrix),_.setColorAt(E,x.set(p[Ut()*p.length|0]).multiplyScalar(dt(.75,1.05)))}),_.castShadow=s.q==="yuksek",_.receiveShadow=!0,_.computeBoundingSphere(),e.add(_)}}function Bu(s,t,e=1){let{S:n,t:i,scene:r}=s;if(!t.length)return;let a=[],o=[];{let x=new Pe(.07,.17,3.6,7);x.translate(0,1.8,0),a.push(x);for(let g=0;g<4;g++){let m=new Pe(.03,.07,1.9,5);m.translate(0,.95,0),m.rotateZ(.55),m.rotateY(g*1.7),m.translate(0,2.9,0),a.push(m)}for(let g=0;g<17;g++){let m=g*2.4,v=g/16,_=3.1+v*3.3,M=1.65*Math.sin(Math.min(1,.28+v*.8)*Math.PI)**.8*(g%3?1:.35),E=2.5+Ut()*.9,T=new qe(E,E);T.rotateZ(Ut()*6),T.rotateX(dt(-.9,.5)),T.rotateY(m+dt(-.6,.6));let b=Math.cos(m)*M,y=Math.sin(m)*M;T.translate(b,_,y);let w=T.attributes.normal,S=T.attributes.position;for(let R=0;R<4;R++){let P=new q(S.getX(R),S.getY(R)-4.2,S.getZ(R)).normalize();w.setXYZ(R,P.x,P.y*.8+.3,P.z)}o.push(T)}}let l={value:0};s.ticks.push(x=>l.value=x);let c=Fu(n({map:i.yaprak,at:.42,side:Se,r:.85}),512,.008,l),u=(x,g,m)=>{let v=new zn(us(x.map(_=>_.index?_.toNonIndexed():_)),g,t.length);return v.castShadow=m&&s.q!=="orta",v.receiveShadow=!0,v.frustumCulled=!1,r.add(v),v},f=u(a,n({color:"#5b4a3a"}),!0),h=u(o,c,!0),d=new Oe,p=new kt;t.forEach((x,g)=>{d.position.set(x[0],x[1],x[2]),d.rotation.set(0,Ut()*6.3,0),d.scale.setScalar(dt(.8,1.3)*e*(x[3]||1)),d.updateMatrix(),f.setMatrixAt(g,d.matrix),h.setMatrixAt(g,d.matrix),p.setHSL(dt(.14,.24),dt(.25,.5),dt(.75,.95)).multiplyScalar(1.2),h.setColorAt(g,p)})}function Gu(s){let t=[[],[],[],[],[],[]],e=[],n=[],i=[],r=[],a=[["#ffffff","#e6d2c4","#d9c0b2"],["#ffffff","#efe6d6","#ddd6c9"],["#ffffff","#cfd8dc","#e2d8c8"],["#ffffff","#e5ddd0","#cfd0cf"],["#ffffff","#f0d7b4","#e8c9b4","#d7dcc8","#f3e6cf"],["#ffffff","#d8d2c4","#c4ccd0"]],o=new kt,l=(f,h,d,p,x,g,m,v,_,M,E)=>{let T=Math.hypot(d[0]-h[0],d[1]-h[1]),b=[(d[1]-h[1])/T,0,-(d[0]-h[0])/T],y=Math.max(1,Math.round(T/g*8))/8,w=(x-p)/m,S=[];for(let P=0;P<4;P++)S.push(-b[0],0,-b[2]);let R=[];for(let P of[E,E,1,1])R.push(M.r*P,M.g*P,M.b*P);f.push(fs([h[0],p,h[1],d[0],p,d[1],d[0],x,d[1],h[0],x,h[1]],[v,_,v+y,_,v+y,_+w,v,_+w],R,[0,1,2,0,2,3],S))};return{put:(f,h,d,p,x,g,m,v={})=>{let _=v.y===void 0?s.H(f,h):v.y,M=Math.cos(g),E=Math.sin(g),T=(A,L)=>[f+A*M+L*E,h-A*E+L*M],b=[T(-d/2,p/2),T(d/2,p/2),T(d/2,-p/2),T(-d/2,-p/2)],y=a[m];o.set(y[Ut()*y.length|0]).multiplyScalar(dt(.86,1.05));let w=v.shop?4.6:0,S=(Ut()*8|0)/8,R=(Ut()*8|0)/8;x=m===5?x:Math.max(1,Math.round((x-w)/3.2))*3.2+w;for(let A=0;A<4;A++){let L=b[A],N=b[(A+1)%4];if(v.shop){l(e,L,N,_-3,_+w,48,w+3,S,-3/(w+3)*1.65,new kt(1,1,1),.9);let z=e[e.length-1],D=z.attributes.uv,U=Math.hypot(N[0]-L[0],N[1]-L[1]),O=Math.max(1,Math.round(U/6))/8,X=-3/w;D.setXY(0,S,X),D.setXY(1,S+O,X),D.setXY(2,S+O,.995),D.setXY(3,S,.995)}l(t[m],L,N,_+w-(v.shop?0:3),_+x,25.6,25.6,S,R-(v.shop?0:3/25.6),o,v.shop?.85:.6)}let P=(A,L,N,z,D)=>{let U=new rn(A,L,N);U.rotateY(g),U.translate(f,z,h),D.push(U)};if(v.roof){let A=new as(.7071,1,4);return A.rotateY(Math.PI/4),A.scale(d+1.2,v.roof,p+1.2),A.rotateY(g),A.translate(f,_+x+v.roof/2,h),i.push(A),_+x}if(P(d+.7,.55,p+.7,_+x-.1,n),v.shop&&P(d+.5,.35,p+.5,_+w,n),P(d-.3,.2,p-.3,_+x+.1,r),v.rich){P(d+.08,.9,.3,_+x+.5,[]);for(let[A,L,N,z]of[[0,p/2-.15,d,.3],[0,-p/2+.15,d,.3],[d/2-.15,0,.3,p],[-d/2+.15,0,.3,p]]){let D=T(A,L),U=new rn(N,1,z);U.rotateY(g),U.translate(D[0],_+x+.6,D[1]),n.push(U)}for(let A=0;A<3;A++){let L=T(dt(-d*.3,d*.3),dt(-p*.3,p*.3)),N=new rn(dt(1.5,4),dt(1.2,3),dt(1.5,3.5));N.rotateY(g),N.translate(L[0],_+x+1.2,L[1]),r.push(N)}}return _+x},flush:()=>{let{mesh:f,M:h,S:d,t:p}=s;if(t.forEach((x,g)=>f(x,h.facade("c"+g))),e.length){let x=s.std?h.facade("dukkan"):d({map:p.dukkan});s.std&&(x.normalMap=h.hi?p.dukkan_n:null),f(e,x)}f(n,d({map:p.beton,color:"#cfc6b6",r:.85})),f(r,d({color:"#77767a",r:.8})),f(i,d({color:"#a4583c",r:.85}))}}}function X1(s){let{side:t,inTun:e,H:n,mesh:i,S:r,adT:a,adUV:o,addBox:l}=s,{put:c,flush:u}=Gu(s),f=[],h=(g,m,v,_,M)=>{let E=Math.cos(M),T=Math.sin(M);for(let[y,w]of[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]){let S=y*v/2,R=w*_/2;if(ln(g+S*E+R*T,m-S*T+R*E)<6)return!0}let b=Math.min(v,_)/2;return f.some(y=>{let w=Math.hypot(y[0]-g,y[1]-m);return w<(y[2]+Math.min(v,_))*.52||w<(Math.max(v,_)+y[3])*.36})};for(let g of[1,-1]){let m=6;for(;m<xe-6;){let v=dt(15,30),_=dt(14,22),M=m+v/2;if(Ft.tunnel&&M>Ft.tunnel[0]-4-v/2&&M<Ft.tunnel[1]+4+v/2){m+=8;continue}let E=Je[ve(M)],T=Gt(M,t(M,g)+g*(6.9+_/2));if(h(T.x,T.z,v*.96,_,T.h+Math.PI/2*0))m+=9;else{let b=Ut()<.2?dt(34,62):dt(15,32),y=b>33?Ut()<.6?2:3:[0,1,0,1,3,4][Ut()*6|0],w=c(T.x,T.z,v-.6,_,b,T.h+Math.PI/2,y,{shop:1,rich:1});if(f.push([T.x,T.z,Math.min(v,_),Math.max(v,_)]),Ut()<.13&&b<30){let S=o(new qe(10,5),Ut()*8|0),R=Gt(M,t(M,g)+g*6.6);S.rotateY(T.h+(g>0?1:-1)*Math.PI/2),S.translate(R.x,n(T.x,T.z)+11,R.z),s.bill=s.bill||[],s.bill.push(S)}m+=v+dt(0,1.4)}}}for(let g=-690;g<=640;g+=30)for(let m=-540;m<=620;m+=30){let v=g+dt(-6,6),_=m+dt(-6,6),M=dt(17,27),E=dt(17,27),T=ln(v,_);if(h(v,_,M,E,0)||Ut()<.06)continue;let b=T<90?dt(16,40):dt(24,78)*(Ut()<.15?1.6:1);c(v,_,M,E,b,0,b>48?Ut()<.7?2:3:Ut()*5|0,{rich:T<90}),f.push([v,_,Math.min(M,E),Math.max(M,E)])}for(let g=0;g<70;g++){let m=g/70*6.283+dt(-.03,.03),v=dt(800,1080);c(Math.cos(m)*v*1.05,Math.sin(m)*v+30,dt(36,64),dt(36,64),dt(60,190),dt(0,1.5),Ut()<.6?2:3,{y:-2})}u(),s.bill&&i(s.bill,r({map:a,side:Se,r:.55}));let d=[];for(let g=9;g<xe;g+=13.5)for(let m of[1,-1]){if(e(g)||Ut()<.25)continue;let v=Gt(g+dt(-2,2),t(g,m)+m*2.6);ln(v.x,v.z)>1.9&&d.push([v.x,v.y-.05,v.z,.92])}Bu(s,d);for(let g=16;g<xe;g+=7.2)for(let m of[1,-1]){if(s.q==="dusuk"||e(g)||Ut()<.45||Math.abs(Je[ve(g)])>.02)continue;let v=Gt(g,t(g,m)+m*4.85);ln(v.x,v.z)<3.7||s.parked.push([v.x,v.y-.02,v.z,v.h+(m>0?0:Math.PI),Ut()*8|0,Ut()*6|0])}let p=[],x=[];for(let g=24;g<xe;g+=31)for(let m of[1,-1]){if(e(g))continue;let v=Gt(g,t(g,m)+m*1.9);if(!(ln(v.x,v.z)<1.4))if(Ut()<.5){let _=new Pe(.27,.24,.9,10);_.translate(v.x,v.y+.45,v.z),p.push(_)}else l(x,.45,.07,1.7,v.x,v.y+.46,v.z,v.h),l(p,.4,.44,.07,v.x+v.tx*.7,v.y+.22,v.z+v.tz*.7,v.h),l(p,.4,.44,.07,v.x-v.tx*.7,v.y+.22,v.z-v.tz*.7,v.h)}i(p,r({color:"#3a4442",r:.6,m:.4}),1),i(x,r({color:"#7a5a3c"}),1)}function K1(s){let{mesh:t,S:e,H:n,side:i,t:r,ticks:a,scene:o,addBox:l,th:c,reds:u,adT:f,adUV:h}=s,{put:d,flush:p}=Gu(s),x=D=>Ft.bridges.some(U=>D>U[0]-6&&D<U[1]+6),g=new q(...c.sun[0]).normalize(),m=new Ee({uniforms:{t:{value:0},sd:{value:g},sk:{value:o.children[0].material.uniforms.t.value},fc:{value:new kt(c.fog)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t;uniform vec3 sd,fc;uniform sampler2D sk;varying vec3 w;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float wv(vec2 p){float a=0.,k=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){a+=k*ns(p+t*vec2(.35,.22)*(1.+float(i)*.4));p=r*p*1.9;k*=.52;}return a;}
  vec3 sky(vec3 n){return textureLod(sk,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,.005,1.))/3.14159265+.5),0.).rgb;}
  void main(){vec3 v=normalize(w-cameraPosition);float d=length(w-cameraPosition);float e=.6;vec2 p=w.xz*.21;float a=wv(p),b=wv(p+vec2(e*.21,0.)),c=wv(p+vec2(0.,e*.21));float s=1.5*exp(-d*.0022)+.22;vec3 n=normalize(vec3((a-b)*s,1.*e*.5,(a-c)*s));vec3 r=reflect(v,n);r.y=abs(r.y);float f=.02+.98*pow(1.-max(dot(-v,n),0.),5.);vec3 deep=mix(vec3(.008,.06,.095),vec3(.015,.16,.19),smoothstep(.35,.75,a));vec3 col=mix(deep,sky(r),f);col+=vec3(1.,.93,.8)*pow(max(dot(r,sd),0.),420.)*9.;float fo=smoothstep(.72,.86,a+.1*ns(w.xz*1.4));col=mix(col,vec3(.8),fo*.4*exp(-d*.004));col=mix(col,fc,1.-exp(-d*d*.00000055));gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),v=new ae(new qe(4200,4200),m);v.rotation.x=-Math.PI/2,v.position.y=-2.4,o.add(v),a.push(D=>{m.uniforms.t.value=D});let _=[],M=[];{let D=0;for(let O=0;O<7;O++){let X=new Pe(.13-.006*O,.155-.006*O,1.25,9);X.rotateZ(-.03*O),X.translate(D,O*1.2+.6,0),D+=.035*O,_.push(X)}let U=[D,8.35];for(let O=0;O<17;O++){let X=O*2.4,ht=.55-.075*(O*.75),ft=[],xt=[],Q=[],vt=6;for(let ut=0;ut<=vt;ut++){let B=ut/vt,tt=B*3.7,j=Math.sin(ht)*tt-B*B*2*(1+O*.03),H=.72;for(let rt of[-1,0,1])ft.push(U[0]+Math.cos(X)*tt*Math.cos(ht)-Math.sin(X)*H*rt,U[1]+j-Math.abs(rt)*.22,Math.sin(X)*tt*Math.cos(ht)+Math.cos(X)*H*rt),xt.push(B*.985+.01,.5+rt*.49);if(ut<vt)for(let rt of[0,1]){let ot=ut*3+rt;Q.push(ot,ot+1,ot+3,ot+1,ot+4,ot+3)}}let yt=fs(ft,xt,null,Q);yt.computeVertexNormals();let At=yt.attributes.normal;for(let ut=0;ut<At.count;ut++)At.setY(ut,Math.abs(At.getY(ut))+.4);M.push(yt)}}let E=[];for(let D=12;D<xe&&E.length<230;D+=dt(6,13)){if(x(D))continue;let U=Ut()<.6?-1:1,O=Gt(D,i(D,U)+U*dt(2.6,9));if(ln(O.x,O.z)<2)continue;let X=n(O.x,O.z);X<-.5||E.push([O.x,X-.1,O.z])}let T=(D,U)=>{let O=new zn(us(D.map(X=>X.index?X.toNonIndexed():X)),U,E.length);return O.castShadow=s.q!=="orta",O.receiveShadow=!0,O.frustumCulled=!1,o.add(O),O},b=T(_,e({color:"#8d7a62",r:.95})),y=T(M,e({map:r.palmiye,at:.4,side:Se,r:.7})),w=new Oe;E.forEach((D,U)=>{w.position.set(...D),w.rotation.set(dt(-.07,.07),Ut()*6.3,dt(-.07,.07)),w.scale.setScalar(dt(.8,1.25)),w.updateMatrix(),b.setMatrixAt(U,w.matrix),y.setMatrixAt(U,w.matrix)});let S=[];for(let D=0;D<5200&&S.length<620;D++){let U=Ut()*xe;if(x(U))continue;let O=Gt(U,R(U)+dt(3,85)),X=n(O.x,O.z);ln(O.x,O.z)<3.2||X<1.5||X>58||S.push([O.x,X-1.2,O.z,dt(.55,1.15)])}function R(D){return i(D,1)}Bu(s,S,.95);let P=[],A=0;for(let D=0;D<4200&&A<165;D++){let U=Ut()*xe;if(x(U))continue;let O=Gt(U,i(U,1)+dt(13,88)),X=dt(8,14),ht=dt(8,12);if(ln(O.x,O.z)<11||P.some(xt=>Math.hypot(xt[0]-O.x,xt[1]-O.z)<13))continue;let ft=n(O.x,O.z);ft>50||(A++,P.push([O.x,O.z]),d(O.x,O.z,X,ht,Ut()<.6?6.4:9.6,O.h+Math.PI/2+dt(-.2,.2),4,Ut()<.72?{y:ft-1.2,roof:dt(1.8,2.8)}:{y:ft-1.2,rich:1}))}p();let L=[],N=[],z=[];for(let D of Ft.bridges){for(let X=D[0]+10;X<D[1];X+=34){let ht=Gt(X,0),ft=Le[ve(X)];l(L,ft*1.7,1.6,2.6,ht.x,ht.y-1.5,ht.z,ht.h,5);for(let xt of[-.55,.55]){let Q=Gt(X,xt*ft);l(L,2.2,Q.y+11,2.2,Q.x,(Q.y-11)/2-1.6,Q.z,Q.h,5)}}let U=D[0]+(D[1]-D[0])*.24,O=D[0]+(D[1]-D[0])*.76;for(let X of[U,O]){for(let ft of[-1,1]){let xt=Gt(X,ft*(Le[ve(X)]+1.9));l(N,1.5,41,2,xt.x,xt.y+9,xt.z,xt.h),u.push([xt.x,xt.y+30,xt.z])}let ht=Gt(X,0);for(let ft of[11.5,27])l(N,Le[ve(X)]*2+4.6,1.5,1.5,ht.x,ht.y+ft,ht.z,ht.h)}for(let X of[-1,1])for(let ht=D[0];ht<D[1];ht+=6){let ft=H=>H<U?1.5+27.5*Math.pow(Math.max(0,H-D[0])/(U-D[0]),1.4):H>O?1.5+27.5*Math.pow(Math.max(0,D[1]-H)/(D[1]-O),1.4):4+25*Math.pow(Math.abs(H-(U+O)/2)/((O-U)/2),2),xt=Gt(ht,X*(Le[ve(ht)]+1.9)),Q=Gt(ht+6,X*(Le[ve(ht+6)]+1.9)),vt=xt.y+ft(ht),yt=Q.y+ft(ht+6),At=Q.x-xt.x,ut=yt-vt,B=Q.z-xt.z,tt=Math.hypot(At,ut,B),j=new Pe(.16,.16,tt,7);j.rotateX(Math.PI/2),j.rotateX(-Math.asin(ut/tt)),j.rotateY(Math.atan2(At,B)),j.translate((xt.x+Q.x)/2,(vt+yt)/2,(xt.z+Q.z)/2),z.push(j),l(z,.07,ft(ht)-1,.07,xt.x,xt.y+ft(ht)/2+.5,xt.z)}}t(L,e({map:r.beton,color:"#c7bfb2"})),t(N,e({color:"#8a4a3c",r:.55,m:.25})),t(z,e({color:"#7d5247",r:.5,m:.4}));{let O=[],X=[],ht=new Pe(2.3,3.6,30,24);ht.translate(-640,13,-330),O.push(ht);for(let yt of[7,18]){let At=new Pe(3.4-yt*.043,3.52-yt*.043,4.2,24);At.translate(-640,yt,-330),X.push(At)}let ft=new as(2.8,3,20);ft.translate(-640,32.4,-330),X.push(ft),t(O,e({color:"#efeae0"})),t(X,e({color:"#a5382b"}));let xt=[];for(let yt=0;yt<34;yt++){let At=Ut()*xe,ut=yt<6?{x:-640+dt(-14,14),z:-330+dt(-10,10)}:Gt(At,-(ds(ve(At),-1)+dt(26,60))),B=new Dr(dt(3,9),2),tt=B.attributes.position;for(let j=0;j<tt.count;j++){let H=1+.45*(Math.sin(tt.getX(j)*1.3+yt)*Math.cos(tt.getZ(j)*1.1+tt.getY(j)*.9));tt.setXYZ(j,tt.getX(j)*H,tt.getY(j)*H*.6,tt.getZ(j)*H)}B.computeVertexNormals(),B.translate(ut.x,-2.6,ut.z),!(ln(ut.x,ut.z)<14)&&xt.push(B)}t(xt,e({map:r.kaya,color:"#b9aa98"}));let Q=[],vt=[];for(let[yt,At]of[[-120,-400],[90,-440],[-330,-420],[560,-120],[600,120],[-690,60],[330,-410],[-560,-370]]){let ut=fs([yt,1,At,yt,13,At,yt+5,2,At+1.5,yt-.3,1.5,At,yt-.3,10,At,yt-4,1.8,At-.8],null,null,[0,1,2,3,5,4]);ut.computeVertexNormals(),Q.push(ut);let B=new Pe(1.1,.3,8,8);B.rotateZ(Math.PI/2),B.scale(1,.8,1),B.translate(yt+.5,-1.7,At),vt.push(B)}t(Q,e({color:"#f2ede2",side:Se})),t(vt,e({color:"#e4e4e0",r:.4}))}for(let D=70;D<xe;D+=9){if(x(D)||Ut()<.8)continue;let U=Gt(D,i(D,1)+3.1);ln(U.x,U.z)<2.4||s.parked.push([U.x,n(U.x,U.z)+.25,U.z,U.h,Ut()*8|0,Ut()*6|0])}}var Rc=[];function j1(s){let{mesh:t,S:e,H:n,side:i,t:r,scene:a,addBox:o,lamps:l,reds:c,M:u,std:f}=s,{put:h,flush:d}=Gu(s),p=[],x=(w,S,R)=>ln(w,S)>R&&!p.some(P=>Math.hypot(P[0]-w,P[1]-S)<P[2]+R*.8),g=[],m=[],v=[],_=[],M=[],E=[];for(let w=0;w<2600&&p.length<74;w++){let S=dt(-660,540),R=dt(-490,580),P=dt(30,64),A=dt(24,42),L=dt(11,22),N=Math.hypot(P,A)/2;if(!x(S,R,N+3.5))continue;p.push([S,R,N]);let z=Ut()<.25,D=n(S,R);if(h(S,R,P,A,L,0,z?0:5,{rich:1}),!z&&Ut()<.55){let U=Math.floor(P/8);for(let O=0;O<U;O++){let X=-P/2+O*P/U,ht=X+P/U;g.push(fs([X,L,-A/2,ht,L,-A/2,X,L+3.6,-A/2,X,L,A/2,ht,L,A/2,X,L+3.6,A/2].map((ft,xt)=>ft+[S,D,R][xt%3]),null,null,[0,2,1,3,4,5,2,5,1,1,5,4,0,3,2,2,3,5]))}}if(Ut()<.34){let U=S+dt(-P*.3,P*.3),O=R+dt(-A*.3,A*.3),X=dt(36,64),ht=new Pe(1.5,2.6,X,20,1),ft=ht.attributes.uv;for(let xt=0;xt<ft.count;xt++)ft.setXY(xt,ft.getX(xt)*3,ft.getY(xt)*X/6);ht.translate(U,X/2,O),m.push(ht);for(let xt of[.965,.86]){let Q=new Pe(1.62+(1-xt)*1.1,1.68+(1-xt)*1.1,2.2,20,1,!0);Q.translate(U,X*xt,O),v.push(Q)}c.push([U,X+1.2,O]),Rc.push([U,X,O])}}d();for(let w=0;w<900&&_.length<54;w++){let S=dt(-560,440),R=dt(-400,480),P=dt(4.5,9);if(!x(S,R,P+3.5))continue;p.push([S,R,P]);let A=n(S,R);if(Ut()<.3){let L=new Ui(P,26,18);L.translate(S,A+P+2.4,R),_.push(L);for(let N=0;N<7;N++){let z=N/7*6.283,D=new Pe(.22,.22,P+2,7);D.translate(S+Math.cos(z)*P*.86,A+P/2,R+Math.sin(z)*P*.86),E.push(D)}}else{let L=dt(8,15),N=new Pe(P,P,L,30);N.translate(S,A+L/2-.5,R),_.push(N);let z=new as(P*1.01,P*.22,30);z.translate(S,A+L-.5+P*.11,R),_.push(z)}}t(g.map(w=>(w=w.toNonIndexed(),w.computeVertexNormals(),w)),e({color:"#7b7f80",r:.6,m:.35,side:Se})),t(m,e({map:r.beton,color:"#b4a79a"})),t(v,e({color:"#9c3b2e",side:Se})),t(_,e({color:"#b9b8b0",r:.48,m:.35}));let T=[[],[],[],[],[]];for(let w=10;w<xe;w+=8.3){let S=Math.floor(w/84)%2?1:-1;if(Math.floor(w/42)%4===3)continue;let R=Gt(w,i(w,S)+S*3.4);if(ln(R.x,R.z)<2)continue;let P=1+(Ut()*3|0);for(let A=0;A<P;A++){let L=new rn(2.7,2.65,7.7);L.rotateY(R.h+dt(-.012,.012)),L.translate(R.x,R.y+1.3+A*2.68,R.z),T[Ut()*5|0].push(L)}}T.forEach((w,S)=>t(w,Kp(e,S)));for(let w of[60,430,740,1010,1330,1560,1860,2040]){let S=ve(w),R=ds(S,1)+2,P=ds(S,-1)+2,A=Gt(w,(R-P)/2),L=R+P;[[.34,7.4],[.24,8.1],[.42,8.9]].forEach(([N,z],D)=>{let U=new Pe(N,N,L+9,12);U.rotateZ(Math.PI/2),U.rotateY(A.h),U.translate(A.x+A.tx*(D-1)*.9,A.y+z,A.z+A.tz*(D-1)*.9),M.push(U)});for(let N of[R,-P])for(let z of[-.8,.8]){let D=Gt(w+z,N);o(E,.28,10,.28,D.x,D.y+4.4,D.z,A.h)}for(let N of[6.95,8.4])for(let z of[-.8,.8]){let D=Gt(w+z,(R-P)/2);o(E,L,.24,.2,D.x,A.y+N,D.z,A.h)}}let b=[];for(let w of[250,1230,1800]){let S=ve(w),R=ds(S,1)+7,P=ds(S,-1)+7,A=Gt(w,(R-P)/2);for(let N of[R,-P])for(let z of[-5,5]){let D=Gt(w+z,N);o(b,.9,26,.9,D.x,D.y+11,D.z,A.h)}for(let N of[-5,5]){let z=Gt(w+N,(R-P)/2);o(b,R+P+24,1.8,1,z.x,A.y+24.6,z.z,A.h);for(let D=-6;D<=6;D++){let U=Gt(w+N,(R-P)/2+D*(R+P)/13);o(b,.2,1.6,.2,U.x,A.y+26.2,U.z,A.h)}o(b,R+P+24,.2,.2,z.x,A.y+27,z.z,A.h)}let L=Gt(w,3);o(E,4,2.4,7,L.x,A.y+22.6,L.z,A.h),o(E,.1,9,.1,L.x,A.y+16.5,L.z),c.push([A.x,A.y+28,A.z])}t(M,e({color:"#a59d8b",r:.42,m:.6})),t(E,e({color:"#5e6466",r:.55,m:.5})),t(b,e({color:"#b8842a",r:.6,m:.2}));let y=[];for(let w=0;w<900&&y.length<90;w++){let S=dt(-560,440),R=dt(-400,480);ln(S,R)>9&&!p.some(P=>Math.hypot(P[0]-S,P[1]-R)<P[2]+2)&&y.push([S,n(S,R)-.1,R,dt(.8,1.4)])}Bu(s,y)}var so=[],jp=(s,t,e)=>{if(!s)return null;let n=new Be;if(n.setAttribute("position",new We(s.p,3)),n.setAttribute("normal",new We(s.n,3)),n.setIndex(new We(s.i,1)),t==="glass"){let i=e?s.c.slice():s.c;if(e)for(let r=3;r<i.length;r+=4)i[r]=Math.max(i[r],i[r-3]>.1&&i[r-2]<.05?.6:.9);n.setAttribute("color",new We(i,4))}else if(t!=="paint"){let i=s.p.length/3,r=new Float32Array(i*3);for(let a=0;a<i;a++)r.set(s.c.subarray(a*4,a*4+3),a*3);n.setAttribute("color",new We(r,3)),n.setAttribute("rm",new We(s.r,4,!0))}return n},Vu=[-1,5,1,8];function Cc(s){typeof s=="string"&&(s=Ze.findIndex(h=>h.id===s));let t=!!In.car.m[s].paint[0];if(so[s]&&so[s].has0===t)return so[s];let e=In.car.m[s],n=In.car.meta[s],i=so[s],r={i:s,has0:t,lod:[],wh:[]};for(let h of[0,1,2]){if(i&&i.lod[h]&&!(h===0&&t)){r.lod[h]=i.lod[h],r.wh[h]=i.wh[h];continue}let d=h===0&&!t?1:h,p={};for(let g of["paint","det","int","hl","tl","glass","sw"]){let m=jp(e[g]&&e[g][d],g,d);m&&(p[g]=m)}r.lod[h]=p;let x=e.w0[d];r.wh[h]=jp(x,"det",d)}let a=h=>n.w.find(d=>d[0]===h),o=a("Wheel_FL"),l=a("Wheel_RL"),c=n.bb[0],u=n.bb[1];r.wb=[o[3],l[3]],r.tr=[o[1],l[1]],r.wr=o[2],r.wrr=l[2],r.top=u[1],r.len=u[2]-c[2],r.zf=u[2],r.zb=c[2],r.wd=Math.min(1.02,u[0]-.06);let f=n.sw.t;return r.sw=n.sw,r.hood=[0,n.hy+.25,o[3]-.35],r.eye=[f[0],f[1]+.33,f[2]-.56],r.front=[0,.55,u[2]+.12],r.hl=n.hl,r.tl=n.tl,r.ex=n.ex||[.45,.3,c[2]+.1],r.exc=Math.abs(r.ex[0])<.12,r.back=[c[2],n.tl[1]],r.fr=[n.hl[2],n.hl[1]],so[s]=r}var Y1=`uniform vec4 uI[6];uniform float uD;varying float vC;
float dh(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,17.7)))*43758.5);}
float dn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z);}
void ezik(inout vec3 p,inout vec3 n){vC=0.;if(uI[0].w+uI[1].w+uI[2].w+uI[3].w+uI[4].w+uI[5].w<.004)return;vec3 q=p,b=vec3(0.);float t=0.;for(int i=0;i<6;i++){vec4 I=uI[i];if(I.w<.004)continue;float k=smoothstep(1.15,.05,distance(q*vec3(1.,1.15,1.),I.xyz*vec3(1.,1.15,1.)))*I.w;if(k<=0.)continue;b+=normalize(vec3(0.,.55,I.z*.45)-I.xyz)*k;t+=k;}
 if(t<=0.)return;float hz=step(.99,uD),mx=mix(.23,.36,hz),yn=mix(.075,.2,hz);b*=min(1.,mx/max(length(b),.001));b.x=clamp(b.x,-yn,yn);t=min(t,mix(.3,.6,hz));float yv=mix(smoothstep(.42,.85,min(abs(q.z-1.38),abs(q.z+1.38))),1.,max(hz,smoothstep(.8,1.05,q.y)));b*=mix(.12,1.,yv);t*=mix(.3,1.,yv);vec3 w=vec3(dn(q*6.3),dn(q*6.3+31.),dn(q*6.3+77.))-.5;p+=b*(.95+dn(q*4.7)*.8)+w*t*.55;n=normalize(n+w*min(1.,t*4.2)*1.7);vC=min(1.,t*3.2);}
`,Hu=(s,t="")=>s.replace("#include <common>",`#include <common>
`+Y1+t).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 dP=position;ezik(dP,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=dP;"),Yp=()=>({uI:{value:[...Array(6)].map(()=>new Ne(0,0,0,0))},uD:{value:0},uB:{value:0}}),Jp=`float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`;function Wu(s,t,e,n=Yp()){let i={uK:{value:e||0},uC:{value:new kt},uH:{value:0},uT:{value:0},...n},r=new kt(t),a=r.r*.3+r.g*.6+r.b*.1;i.uC.value.set(a>.3?"#14161b":"#dfe2e6");let o={color:r},l=s==="yuksek"?new Ra({...o,roughness:.42,metalness:.55,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1}):s==="orta"?new Rn({...o,roughness:.22,metalness:.42,envMapIntensity:1.08}):new Hn(o);return l.onBeforeCompile=c=>{Object.assign(c.uniforms,i),c.vertexShader=Hu(c.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),c.fragmentShader="varying vec3 vP;varying float vC;uniform float uK,uD,uH,uT,uB;uniform vec3 uC;"+Jp+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float k=0.;float ax=abs(vP.x);if(uK>.5&&uK<1.5)k=step(.1,ax)*step(ax,.3);else if(uK<2.5&&uK>1.5)k=step(vP.y,.6);else if(uK<3.5&&uK>2.5)k=step(.0,sin((vP.z*1.+vP.y*1.6)*3.4))*step(vP.z,.6)*step(-1.7,vP.z);else if(uK<4.5&&uK>3.5){vec2 h=vec2(vP.z,vP.y+vP.x*.8)*7.;h.x+=.5*mod(floor(h.y),2.);vec2 f=abs(fract(h)-.5);k=step(max(f.x,f.y),.36)*smoothstep(.9,-1.2,vP.z);}else if(uK>4.5)k=step(.52,nn(vec2(vP.z*2.2+vP.x,vP.y*9.+vP.z*4.)))*step(vP.z,1.1);
  diffuseColor.rgb=mix(diffuseColor.rgb,uC,k);
  float sx=nn(vec2(vP.z*3.,vP.y*46.+vP.x*9.)),sy=nn(vP.zy*13.+vP.x*7.);float dmg=smoothstep(.72,1.02,sx*.5+sy*.42+vC*.4-(1.-uD)*.36)*step(.02,uD+vC)*.72;
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.2,.2,.205),vec3(.085,.08,.078),sy),dmg);float is=clamp(uB*1.25-nn(vP.zx*2.3+vP.y)*.35,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.011,.01),is);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.62,max(dmg,is));`).replace("#include <clearcoat_pars_fragment>","#include <clearcoat_pars_fragment>").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat*=1.-max(dmg,is);
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.35,.6,.8)*uH*(smoothstep(.16,0.,abs(vP.z-3.+uT*6.))*1.5+.05);`)},l.customProgramCacheKey=()=>"boya4"+s,l.u=i,l}function ro(s,t,e={}){let n=s==="dusuk",i=n?new Hn({vertexColors:!0}):new Rn({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:e.env||1});return i.onBeforeCompile=r=>{t&&(Object.assign(r.uniforms,t),r.vertexShader=Hu(r.vertexShader)),r.vertexShader=`attribute vec4 rm;varying vec2 vR;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=rm.xy;`).replace("vec3 transformed=dP;","vec3 transformed=dP;vR=rm.xy;"),r.fragmentShader=`varying vec2 vR;uniform float uB;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vR.x,.85,__B);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vR.y*(1.-__B);").replace("#include <color_fragment>",`#include <color_fragment>
`+(n?"diffuseColor.rgb*=1.-vR.y*.35;":"")+"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.012,.011),__B);").replace(/__B/g,t?"uB*.92":"0.")},i.customProgramCacheKey=()=>"det4"+s+(t?1:0),i}function qu(s,t){let e=s==="dusuk",n=e?new Hn({vertexColors:!0,transparent:!0}):new Rn({vertexColors:!0,roughness:.03,metalness:0,transparent:!0,envMapIntensity:s==="yuksek"?1.25:1.1,premultipliedAlpha:!0,side:Wn});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.vertexShader=Hu(i.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),i.fragmentShader="varying vec3 vP;uniform float uD,uB;"+Jp+`float cat(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(hh(i+g),hh(i+g+7.));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float cr=0.;if(uD>.3){float w=smoothstep(.3,1.,uD);cr=(1.-smoothstep(.015,.07,cat(vP.zy*vec2(4.,6.)+vP.x*3.)))*step(nn(vP.zy*1.7+vP.x),.25+w*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.6,.62),cr*.8);diffuseColor.a=max(diffuseColor.a,cr*.75);}diffuseColor.rgb*=1.-uB*.8;`).replace("#include <opaque_fragment>",e?"#include <opaque_fragment>":"gl_FragColor=vec4(totalDiffuse*diffuseColor.a+totalSpecular,min(1.,diffuseColor.a+dot(totalSpecular,vec3(.33))));").replace("#include <premultiplied_alpha_fragment>",e?"#include <premultiplied_alpha_fragment>":"")},n.customProgramCacheKey=()=>"cam4"+s,n}var Xu=(s,t,e)=>{let n=Yp(),i=Wu(s,t,e,n);return{dm:n,paint:i,det:ro(s,n),glass:qu(s,n)}};function Ku(s,t,e,n,i){let r=new En;for(let[a,o]of[["paint",e.paint],["det",e.det],["int",e.det],["hl",n],["tl",i],["glass",e.glass]]){let l=s.lod[t][a];if(!l)continue;let c=new ae(l,o);c.name=a,c.castShadow=a==="paint"||a==="det",c.receiveShadow=a!=="hl"&&a!=="tl",a==="glass"&&(c.renderOrder=3),r.add(c)}if(t===0&&s.lod[0].sw){let a=new En,o=new ae(s.lod[0].sw,e.det);a.position.set(...s.sw.t),a.quaternion.set(...s.sw.r),o.name="sw",a.add(o),a.name="swp",r.add(a),r.userData.sw=o}return r}var vn=(s,t)=>s+Math.random()*(t-s),Vi=(s,t)=>{let e=new Ni(new Float32Array(s*t),t);return e.setUsage(Ys),e},ju=(s,t)=>{for(let e of s)e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0},Yu=()=>{let s=new qs,t=new qe(1,1);return s.index=t.index,s.setAttribute("position",t.attributes.position),s.setAttribute("uv",t.attributes.uv),s},Pc=class{constructor(t,e){this.n=e,this.L=[];let n=this.g=Yu();this.p=Vi(e,4),this.k=Vi(e,4),this.c=Vi(e,4),this.y=Vi(e,1),n.setAttribute("ip",this.p),n.setAttribute("ik",this.k),n.setAttribute("ic",this.c),n.setAttribute("iy",this.y),this.u={t:{value:In.tex.patlama},sun:{value:new kt(1,1,1)},amb:{value:new kt(.4,.4,.4)},fog:{value:new kt},fd:{value:0}};let i=new Ee({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Gr,blendSrc:Vr,blendDst:Ks,vertexShader:`attribute vec4 ip,ik,ic;attribute float iy;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;uniform float fd;vec2 cell(float f,vec2 q){return (vec2(mod(f,6.),5.-floor(f/6.))+q)/6.;}
void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);vec2 e=mat2(o,s,-s,o)*position.xy*ip.w;m.xy+=e;sf=(ip.y+e.y-iy)/max(.25,ip.w*.2);gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.38,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}
 vec2 q=uv*.984+.008;if(ik.z<0.)q.x=1.-q.x;float f=clamp(ik.x,0.,35.),i=floor(f);w=f-i;a=cell(i,q);b=cell(min(35.,i+1.),q);h=ik.w;c=ic;c.a*=smoothstep(1.2,5.2,-m.z);fg=1.-exp(-fd*fd*m.z*m.z);}`,fragmentShader:`uniform sampler2D t;uniform vec3 sun,amb,fog;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;void main(){vec3 s=mix(texture2D(t,a).rgb,texture2D(t,b).rgb,w);float al=smoothstep(.04,.96,s.r)*c.a*clamp(sf,0.,1.);if(al<.004)discard;
 vec3 q=c.rgb*(amb+sun*s.b*s.b*.8);q=mix(q,fog,fg);float e=s.g*h;vec3 f=vec3(smoothstep(.1,.5,e)*2.9,smoothstep(.24,.86,e)*2.1,smoothstep(.55,1.15,e)*1.5)*(.35+e);gl_FragColor=vec4((q+f)*al,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new ae(n,i),this.m.frustumCulled=!1,this.m.renderOrder=18,t.add(this.m)}add(t){this.L.length>=this.n&&this.L.shift();let e={x:0,y:0,z:0,vx:0,vy:0,vz:0,L:1,s0:1,s1:2,f0:0,f1:35,rot:0,vr:0,fl:Math.random()<.5?1:-1,r:.3,g:.3,b:.3,a:1,h:1,dr:0,dl:0,gy:-1e4,...t};e.l=0,this.L.push(e)}update(t){let e=this.p.array,n=this.k.array,i=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.dl>0)return a.dl-=t,!0;if(a.l+=t,a.l>=a.L)return!1;if(a.dr){let c=Math.exp(-a.dr*t);a.vx*=c,a.vy*=c,a.vz*=c}a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.rot+=a.vr*t;let o=a.l/a.L,l=r++*4;return e[l]=a.x,e[l+1]=a.y,e[l+2]=a.z,e[l+3]=a.s0+(a.s1-a.s0)*(1-(1-o)*(1-o)),n[l]=a.f0+(a.f1-a.f0)*o,n[l+1]=a.rot,n[l+2]=a.fl,n[l+3]=a.h,this.y.array[r-1]=a.gy,i[l]=a.r,i[l+1]=a.g,i[l+2]=a.b,i[l+3]=a.a*Math.min(1,a.f0>3?o*9:1)*(o>.62?1-(o-.62)/.38:1),!0}),this.g.instanceCount=r,this.m.visible=r>0,ju([this.p,this.k,this.c,this.y],r)}},Ic=class{constructor(t,e){this.n=e,this.L=[];let n=this.g=Yu();this.a=Vi(e,4),this.b=Vi(e,3),this.c=Vi(e,3),n.setAttribute("ia",this.a),n.setAttribute("ib",this.b),n.setAttribute("ic",this.c);let i=new Ee({transparent:!0,depthWrite:!1,blending:Pn,vertexShader:"attribute vec4 ia;attribute vec3 ib,ic;varying vec2 u;varying vec3 c;void main(){vec4 p=viewMatrix*vec4(ia.xyz,1.),q=viewMatrix*vec4(ib,1.);vec2 d=p.xy-q.xy;float l=length(d);d=l>1e-4?d/l:vec2(0.,1.);vec4 m=mix(q,p,uv.y);float w=max(ia.w,-m.z*.0011);m.xy+=vec2(-d.y,d.x)*position.x*w+d*(uv.y-.5)*w;gl_Position=projectionMatrix*m;u=uv;c=ic*(ia.w/w);}",fragmentShader:`varying vec2 u;varying vec3 c;void main(){float a=1.-abs(u.x*2.-1.);gl_FragColor=vec4(c*a*a*(.15+.85*u.y),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new ae(n,i),this.m.frustumCulled=!1,this.m.renderOrder=21,t.add(this.m)}add(t,e,n,i,r,a,o,l,c=.035,u=1,f=null){this.L.length>=this.n&&this.L.shift(),this.L.push({x:t,y:e,z:n,vx:i,vy:r,vz:a,l:0,L:o,gy:l,w:c,k:u,c:f})}burst(t,e,n,i,r,a,o,l=0,c=0,u=.7){for(let f=0;f<i;f++){let h=vn(0,6.283),d=r*Math.pow(Math.random(),.6);this.add(t,e,n,Math.cos(h)*d+l,vn(.1,1)*a,Math.sin(h)*d+c,vn(.3,1)*u,o,vn(.022,.05),vn(.7,1.4))}}update(t){let e=this.a.array,n=this.b.array,i=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.l+=t,a.l>=a.L)return!1;a.vy-=17*t;let o=Math.exp(-.9*t);a.vx*=o,a.vz*=o,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<a.gy+.03&&a.vy<0&&(a.y=a.gy+.03,a.vy*=-.38,a.vx*=.6,a.vz*=.6);let l=a.l/a.L,c=.028,u=r*3,f=r++*4;e[f]=a.x,e[f+1]=a.y,e[f+2]=a.z,e[f+3]=a.w,n[u]=a.x-a.vx*c,n[u+1]=a.y-a.vy*c,n[u+2]=a.z-a.vz*c;let h=a.k*(1-l*l)*3.4;return a.c?(i[u]=h*a.c.r+h*.3,i[u+1]=h*a.c.g+h*.3,i[u+2]=h*a.c.b+h*.3,!0):(i[u]=h*1.5,i[u+1]=h*(.95-.72*l),i[u+2]=h*Math.max(0,.55-.95*l),!0)}),this.g.instanceCount=r,this.m.visible=r>0,ju([this.a,this.b,this.c],r)}},Lc=class{constructor(t,e,n){this.n=e,this.L=[];let i=new rn(1,.09,.7,3,1,2),r=i.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getZ(a);r.setY(a,r.getY(a)+Math.sin(o*4+1)*.12+l*l*.35),r.setX(a,o+Math.sin(l*7+o*3)*.16),r.setZ(a,l+Math.sin(o*5)*.13)}i.computeVertexNormals(),this.m=new zn(i,n,e),this.m.frustumCulled=!1,this.m.count=0,this.m.setColorAt(0,new kt(1,1,1)),this.m.castShadow=!0,t.add(this.m),this.o=new Oe,this.c=new kt}add(t,e,n,i,r,a,o,l,c,u=4,f=null){if(this.L.length>=this.n){let d=this.L.shift();d.w=null}let h={x:t,y:e,z:n,vx:i,vy:r,vz:a,s:[o*vn(.6,1.4),o*vn(.7,1.5),o*vn(.4,1.1)],r:vn(.8,1.2)*l.r,g:vn(.8,1.2)*l.g,b:vn(.8,1.2)*l.b,rx:vn(0,6),ry:vn(0,6),wx:vn(-14,14),wy:vn(-9,9),l:u*vn(.7,1.1),gy:c,w:f};return this.L.push(h),h}update(t,e){let n=0,i=this.o;this.L=this.L.filter(r=>{if(r.l-=t,r.l<=0)return!1;r.vy-=20*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t;let a=r.w?r.w.r:.05;if(r.y<r.gy+a&&r.vy<0){r.y=r.gy+a;let l=r.w?.56:.34;r.vy<-1.6?(r.vy*=-l,r.wx*=.7,r.wy=vn(-6,6)):(r.vy=0,r.wx*=Math.exp(-t*(r.w?1:9)),r.wy*=Math.exp(-t*6));let c=Math.exp(-t*(r.w?.5:3.2));r.vx*=c,r.vz*=c}r.rx+=r.wx*t,r.ry+=r.wy*t;let o=Math.min(1,r.l*3);return i.position.set(r.x,r.y,r.z),r.w?(i.rotation.set(r.rx,r.ry,r.vy===0?0:r.wy*.06,"YXZ"),i.scale.setScalar(r.w.r*o),i.updateMatrix(),e(r.w.m,i.matrix),!0):(i.rotation.set(r.rx,r.ry,r.rx*.7),i.scale.set(r.s[0]*o,r.s[1]*o,r.s[2]*o),i.updateMatrix(),this.m.setMatrixAt(n,i.matrix),this.m.setColorAt(n++,this.c.setRGB(r.r,r.g,r.b)),!0)}),this.m.count=n,this.m.visible=n>0,n&&(this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor.needsUpdate=!0)}},Dc=class{constructor(t,e=26){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d"),r=i.createImageData(256,256),a=[...Array(64)].map(()=>vn(.55,1));for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,h=Math.hypot(u,f),d=(Math.atan2(f,u)/6.2832+.5)*64,p=d|0,x=d-p,g=a[p%64]*(1-x)+a[(p+1)%64]*x,m=Math.max(0,1-Math.pow(h/g,1.5))*(.8+.2*Math.random());r.data[(l*256+c)*4+3]=Math.min(255,m*300)}i.putImageData(r,0,0);let o=new qe(1,1);o.rotateX(-Math.PI/2),this.m=new zn(o,new an({map:new vi(n),color:"#0a0908",transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),e),this.m.frustumCulled=!1,this.m.renderOrder=1.3,this.n=e,this.i=0,this.o=new Oe,this.clear(),t.add(this.m)}clear(){let t=new Me().makeScale(0,0,0);for(let e=0;e<this.n;e++)this.m.setMatrixAt(e,t);this.m.instanceMatrix.needsUpdate=!0}add(t,e,n,i,r=0,a=0){let o=this.o;o.position.set(t,e+.045,n),o.rotation.set(r,a,0,"YXZ"),o.scale.set(i,1,i*vn(.8,1.2)),o.updateMatrix(),this.m.setMatrixAt(this.i=(this.i+1)%this.n,o.matrix),this.m.instanceMatrix.needsUpdate=!0}},kc=class{constructor(t,e=48){let n=this.g=Yu();this.a=Vi(e,4),this.b=Vi(e,4),this.c=Vi(e,3),n.setAttribute("ia",this.a),n.setAttribute("ib",this.b),n.setAttribute("ic",this.c),this.n=e,this.i=0,this.u={t:{value:0}};let i=new Ee({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Pn,vertexShader:"attribute vec4 ia,ib;attribute vec3 ic;varying vec2 u;varying vec3 c;varying float s;void main(){vec4 p=viewMatrix*vec4(ia.xyz,1.),q=viewMatrix*vec4(ib.xyz,1.);vec2 d=q.xy-p.xy;float l=length(d);d=l>.02?d/l:vec2(0.,-1.);vec4 m=mix(p,q,uv.y);m.xy+=vec2(-d.y,d.x)*position.x*ia.w*2.+d*(uv.y-.5)*ia.w*1.1;gl_Position=projectionMatrix*m;u=uv;c=ic;s=ib.w;}",fragmentShader:`uniform float t;varying vec2 u;varying vec3 c;varying float s;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=u.y,x=(u.x-.5)*2.;float w=n(vec2(x*2.+s,y*5.-t*15.+s*7.)),e=n(vec2(x*5.+s,y*11.-t*26.));x+=(w-.5)*.55*y;float r=mix(.42,.95,smoothstep(0.,.22,y))*(1.-y*.72);float b=smoothstep(r,r*.15,abs(x))*(1.-smoothstep(.35,1.,y+(w-.5)*.45));float k=smoothstep(r*.42,0.,abs(x))*(1.-smoothstep(.08,.62,y+(e-.5)*.3));k*=.75+.45*smoothstep(.25,1.,sin(y*34.-t*8.));gl_FragColor=vec4(c*b*(1.5+e)+vec3(2.6,2.7,3.)*k*(.45+c*.6),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new ae(n,i),this.m.frustumCulled=!1,this.m.renderOrder=19,t.add(this.m)}begin(t){this.i=0,this.u.t.value=t%100}add(t,e,n,i,r,a,o,l,c){if(this.i>=this.n)return;let u=this.i++*4,f=u/4*3,h=this.a.array,d=this.b.array,p=this.c.array;h[u]=t,h[u+1]=e,h[u+2]=n,h[u+3]=o,d[u]=i,d[u+1]=r,d[u+2]=a,d[u+3]=c,p[f]=l.r,p[f+1]=l.g,p[f+2]=l.b}end(){this.g.instanceCount=this.i,this.m.visible=this.i>0,ju([this.a,this.b,this.c],this.i)}},Zp=s=>new Ee({uniforms:{c:{value:new kt(s)},a:{value:1},h:{value:0},t:{value:0}},transparent:!0,depthWrite:!1,side:Wn,blending:Pn,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a,h,t;varying vec3 n,v,p;float hx(vec2 q){vec2 r=vec2(1.,1.732),g=r*.5,A=mod(q,r)-g,B=mod(q-g,r)-g;vec2 k=dot(A,A)<dot(B,B)?A:B;k=abs(k);return max(dot(k,normalize(r)),k.x);}
void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.6);float e=smoothstep(.4,.49,hx(vec2(atan(p.x,p.z)*4.6,p.y*6.5)));float s=.5+.5*sin(p.y*7.-t*4.+p.z*2.);gl_FragColor=vec4(c*a*(f*.75+e*(f*.8+.05+.07*s)+h*(e*.7+.12)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),$p=s=>new Ee({uniforms:{c:{value:new kt(s)},a:{value:1},t:{value:0}},transparent:!0,depthWrite:!1,side:Se,blending:Pn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 c;uniform float a,t;varying vec2 u;float h(float x){return fract(sin(x*91.7)*4375.5);}float n(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}void main(){float d=length(u),q=atan(u.y,u.x)*7.;float w=n(q+t*3.)*.6+n(q*3.1-t*5.)*.4;float r=smoothstep(.55+.2*w,.95,d)*smoothstep(1.,.965,d);float k=smoothstep(.93,.965,d)*smoothstep(1.,.975,d);gl_FragColor=vec4((c*r*(.35+.6*w)+vec3(1.,.95,1.)*k*.9)*a,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});function Qp(s){let t=kr,e=new t(.98,.075,6,6);e.rotateZ(Math.PI/6);let n=new t(.84,.022,5,30),i=new Pe(.62,.78,.1,24),r=new kr(.6,.035,5,28).rotateX(Math.PI/2).translate(0,.06,0),a=o=>s?new Rn(o):new Hn({color:o.color});return{halka:[e,a({color:"#8b9299",roughness:.28,metalness:.85})],ic:[n,new an({color:"#fff"})],taban:[i,a({color:"#2a2d31",roughness:.5,metalness:.5})],isik:[r,new an({color:"#fff"})]}}var J1={gudum(s){s.beginPath(),s.arc(.12,-.12,.36,0,7),s.fill(),s.lineWidth=.13,s.beginPath(),s.arc(.12,-.12,.62,2,3.9),s.stroke(),s.beginPath(),s.moveTo(-.38,.3),s.lineTo(-.78,.72),s.moveTo(-.1,.48),s.lineTo(-.36,.8),s.moveTo(-.58,.02),s.lineTo(-.84,.26),s.stroke()},dalga(s){s.lineWidth=.15;for(let t of[.3,.56,.82])s.beginPath(),s.arc(0,0,t,-.75,.75),s.stroke(),s.beginPath(),s.arc(0,0,t,Math.PI-.75,Math.PI+.75),s.stroke();s.beginPath(),s.arc(0,0,.13,0,7),s.fill()},atis(s){for(let t of[-.52,0,.52])s.beginPath(),s.moveTo(t,-.78+Math.abs(t)*.5),s.lineTo(t+.19,-.2+Math.abs(t)*.5),s.lineTo(t+.11,.5),s.lineTo(t-.11,.5),s.lineTo(t-.19,-.2+Math.abs(t)*.5),s.fill()},simsek(s){s.beginPath(),s.moveTo(.2,-.86),s.lineTo(-.5,.12),s.lineTo(-.06,.12),s.lineTo(-.24,.86),s.lineTo(.52,-.2),s.lineTo(.06,-.2),s.closePath(),s.fill()},mayin(s){s.beginPath(),s.arc(0,0,.4,0,7),s.fill(),s.lineWidth=.15;for(let t=0;t<8;t++){let e=t*Math.PI/4+.39;s.beginPath(),s.moveTo(Math.cos(e)*.4,Math.sin(e)*.4),s.lineTo(Math.cos(e)*.78,Math.sin(e)*.78),s.stroke()}},nitro(s){s.lineWidth=.2,s.lineJoin="miter";for(let t of[-.5,0,.5])s.beginPath(),s.moveTo(-.56,t+.32),s.lineTo(0,t-.14),s.lineTo(.56,t+.32),s.stroke()},kalkan(s){s.lineWidth=.15,s.beginPath(),s.moveTo(0,-.8),s.lineTo(.66,-.52),s.quadraticCurveTo(.66,.42,0,.84),s.quadraticCurveTo(-.66,.42,-.66,-.52),s.closePath(),s.stroke(),s.beginPath(),s.moveTo(0,-.5),s.lineTo(.36,-.34),s.quadraticCurveTo(.36,.24,0,.5),s.closePath(),s.fill()},tamir(s){s.beginPath(),s.rect(-.2,-.72,.4,1.44),s.rect(-.72,-.2,1.44,.4),s.fill()}};function Nc(s,t,e,n,i,r){s.save(),s.translate(e,n),s.scale(i,i),s.fillStyle=s.strokeStyle=r,s.lineCap="butt",J1[t](s),s.restore()}var Ju={};function tm(s){if(!Ju[s]){let t=document.createElement("canvas");t.width=t.height=96,Nc(t.getContext("2d"),s,48,48,42,Jn[s].col),Ju[s]=t.toDataURL()}return Ju[s]}var wi=s=>new kt(s),Z1=(s,t,e)=>s+(t-s)*e,K=(s,t)=>s+Math.random()*(t-s),$1=wi("#000"),Si={};for(let s of $s)Si[s]=wi(Jn[s].col);var $u=class{constructor(t,e){this.n=e;let n=new qs,i=new qe(1,1);n.index=i.index,n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv);let r=o=>{let l=new Ni(new Float32Array(e*o),o);return l.setUsage(Ys),l};this.p=r(4),this.c=r(4),this.k=r(3),n.setAttribute("ip",this.p),n.setAttribute("ic",this.c),n.setAttribute("ik",this.k);let a=new Ee({uniforms:{t:{value:t},me:{value:-1}},transparent:!0,depthWrite:!1,blending:Gr,blendSrc:Vr,blendDst:Ks,vertexShader:"uniform float me;attribute vec4 ip,ic;attribute vec3 ik;varying vec2 u;varying vec4 c;void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);m.xy+=mat2(o,s,-s,o)*position.xy*ip.w;gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.5,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}float i=ik.x;if(ik.z>=0.?abs(ik.z-me)>.5:(ik.z<-1.5&&abs(-ik.z-2.-me)<.5))gl_Position=vec4(9.,9.,9.,1.);u=(vec2(mod(i,8.),3.-floor(i/8.))+uv*.96+.02)/vec2(8.,4.);float f=exp(-pow(max(0.,-m.z)*.0028,2.));c=vec4(ic.rgb*f,ic.a*f);}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec4 c;void main(){vec4 a=texture2D(t,u);gl_FragColor=vec4(c.rgb*a.a,a.a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.m=new ae(n,a),this.m.frustumCulled=!1,this.m.renderOrder=20,this.g=n,this.i=0}begin(){this.i=0}add(t,e,n,i,r,a,o,l,c,u,f=-1){let h=this.i;if(h>=this.n)return;this.i++;let d=this.p.array,p=this.c.array,x=h*4;d[x]=t,d[x+1]=e,d[x+2]=n,d[x+3]=i,p[x]=r,p[x+1]=a,p[x+2]=o,p[x+3]=l;let g=this.k.array;g[h*3]=c,g[h*3+1]=u||0,g[h*3+2]=f}end(){this.g.instanceCount=this.i;for(let t of[this.p,this.c,this.k])t.clearUpdateRanges(),t.addUpdateRange(0,this.i*t.itemSize),t.needsUpdate=!0}};function Q1(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d"),e=128,n=(a,o)=>{t.save(),t.translate(a%8*e+64,(a>>3)*e+64),t.beginPath(),t.rect(-63,-63,126,126),t.clip(),o(),t.restore()},i=a=>{let o=t.createRadialGradient(0,0,0,0,0,62);a.forEach(([l,c])=>o.addColorStop(l,`rgba(255,255,255,${c})`)),t.fillStyle=o,t.fillRect(-64,-64,128,128)};n(0,()=>i([[0,1],[.12,.75],[.35,.22],[.7,.05],[1,0]])),n(1,()=>{t.strokeStyle="#fff",t.lineWidth=6,t.beginPath(),t.arc(0,0,54,0,7),t.stroke()}),n(2,()=>i([[0,.7],[.5,.42],[1,0]])),n(3,()=>{i([[0,1],[.08,.6],[.25,.1],[1,0]]);let a=t.createLinearGradient(-62,0,62,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(-62,-2.5,124,5)}),n(5,()=>{t.strokeStyle="#fff",t.lineWidth=4;for(let a=0;a<3;a++)t.beginPath(),t.arc(0,0,50,a*2.094+.25,a*2.094+1.55),t.stroke()}),n(6,()=>{t.strokeStyle="#fff",t.lineWidth=4,t.beginPath(),t.arc(0,0,46,0,7),t.stroke(),t.lineWidth=5;for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.beginPath(),t.moveTo(0,-58),t.lineTo(0,-40),t.stroke()}),n(4,()=>{let a=t.createLinearGradient(-60,0,60,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"#fff"),t.fillStyle=a,t.fillRect(-60,-4,120,8)}),$s.forEach((a,o)=>n(8+o,()=>{t.shadowColor="rgba(255,255,255,.55)",t.shadowBlur=9,Nc(t,a,0,0,52,"#fff"),t.shadowBlur=0,Nc(t,a,0,0,52,"#fff")}));for(let a=0;a<12;a++)n(16+a,()=>{t.fillStyle="#fff",t.beginPath(),t.moveTo(-34,-46),t.lineTo(34,-46),t.lineTo(34,12),t.lineTo(0,46),t.lineTo(-34,12),t.fill(),t.globalCompositeOperation="destination-out",t.font='900 52px "Barlow Condensed",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(a+1,0,-14)});let r=new vi(s);return r.colorSpace=ni,r}var Qu=class extends li{constructor(){super(),this.u={t:{value:null},toneMappingExposure:{value:1},b:{value:0},sat:{value:1},tm:{value:0},vg:{value:1}},this.q=new Ls(new Ee({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float b,sat,tm,vg;
#include <tonemapping_pars_fragment>
void main(){vec2 d=u-vec2(.5,.47);float r=dot(d,d);vec3 c=texture2D(t,u).rgb;if(b>.01){float k=b*smoothstep(.03,.34,r)*.075;for(int i=1;i<9;i++)c+=texture2D(t,u-d*k*float(i)/8.).rgb;c/=9.;}
  c=ACESFilmicToneMapping(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c*vec3(.965,1.,1.05),c*vec3(1.03,1.,.965),smoothstep(.05,.75,l));c*=1.-vg*r*.55;c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(u+tm,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;gl_FragColor=vec4(c,1.);}`})),this.needsSwap=!1,this.renderToScreen=!0}render(t,e,n){this.u.t.value=n.texture,this.u.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(null),this.q.render(t)}},tf=class extends li{constructor(t){super(),this.w=t,this.needsSwap=!1}render(t,e,n){t.setRenderTarget(n),this.w.drawViews(n.width,n.height)}},Zu=(s,t=Se)=>new Ee({uniforms:{c:{value:wi(s)},a:{value:1}},transparent:!0,depthWrite:!1,side:t,blending:Pn,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float g=step(.93,fract(p.y*6.))*.25;gl_FragColor=vec4(c*(f*1.15+.03+g*f*.6)*a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Uc=class{constructor(t,e="yuksek"){this.q=e;let n=e==="yuksek",i=e!=="dusuk",r=this.r=new Ya({canvas:t,antialias:!n&&i,powerPreference:"high-performance",stencil:!1});r.shadowMap.enabled=i,r.shadowMap.type=Es,r.setPixelRatio(1),r.toneMapping=Hr,r.toneMappingExposure=1.12,r.autoClear=!1;let a=this.s=new is;a.fog=new ya("#000",.002),this.std=i,this.ti=-1;let o=Q1();this.sp=new $u(o,2600),a.add(this.sp.m),this.P=[],this.rings=[],this.views=[],this.time=0,this.geo=Ze.map((f,h)=>Cc(h)),this.mW=ro(e,null),this.mHL=new an({color:"#e6edf5"}),this.cars=[],this.flip=new Pc(a,i?460:200),this.spk=new Ic(a,i?700:260),this.deb=new Lc(a,i?170:60,i?new Rn({color:"#fff",roughness:.45,metalness:.35}):new Hn({color:"#fff"})),this.sc=new Dc(a),this.fl=new kc(a);{let f=Qp(i);this.pd={};for(let h in f){let d=this.pd[h]=new zn(f[h][0],f[h][1],60);d.frustumCulled=!1,d.count=0,d.castShadow=i&&h==="halka",d.setColorAt(0,new kt),a.add(d)}}this.sw=[...Array(4)].map(()=>{let f=new ae(new qe(2,2).rotateX(-Math.PI/2),$p(Jn.dalga.col));return f.visible=!1,f.renderOrder=9,a.add(f),f}),this.pl=[...Array(n?2:0)].map(()=>{let f=new ka("#ff9a48",0,46,1.7);return a.add(f),{l:f,t:0,L:1,p:0}});let l=(f,h)=>{let d=new qe(1,1);d.rotateX(-Math.PI/2);let p=new zn(d,new an(Object.assign({map:f,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4},h)),12);return p.frustumCulled=!1,p.renderOrder=2,a.add(p),p},c=(f,h)=>{let d=document.createElement("canvas");return d.width=d.height=128,f(d.getContext("2d")),new vi(d)};this.dSh=l(c(f=>{f.filter="blur(11px)",f.fillStyle="#000",f.fillRect(29,24,70,80)}),{opacity:i?.62:.85}),this.dUG=l(c(f=>{f.fillStyle="#000",f.fillRect(0,0,128,128);let h=f.createRadialGradient(64,64,10,64,64,64);h.addColorStop(0,"#fff"),h.addColorStop(.5,"#555"),h.addColorStop(1,"#000"),f.fillStyle=h,f.fillRect(0,0,128,128)}),{blending:Pn}),this.dHL=l(c(f=>{let h=f.createImageData(128,128);for(let d=0;d<128;d++)for(let p=0;p<128;p++){let x=1-d/127,g=(p-63.5)/64,m=.16+x*.75,v=Math.exp(-Math.pow(g/m,2)*2.6)*Math.pow(1-x,1.3)*Math.min(1,x*9)*1.1,_=(d*128+p)*4;h.data[_]=h.data[_+1]=h.data[_+2]=Math.min(255,v*255),h.data[_+3]=255}f.putImageData(h,0,0)}),{blending:Pn,color:"#2a2a28"}),this.dSh.renderOrder=1.5,this.wm=this.geo.map(f=>[0,1].map(h=>{let d=new zn(f.wh[h],this.mW,64);return d.frustumCulled=!1,d.castShadow=i,d.receiveShadow=!0,d.count=0,d.visible=!1,a.add(d),d})),this.ry=new Me().makeRotationY(Math.PI),this.sun=new Fr("#fff",1),this.hem=new Ia("#fff","#fff",1),a.add(this.sun,this.sun.target,this.hem);{let f=this.sun.shadow,h=n?78:62;f.mapSize.set(n?3072:1536,n?3072:1536),Object.assign(f.camera,{left:-h,right:h,top:h,bottom:-h,near:20,far:420}),f.bias=-4e-4,f.normalBias=.06,this.shK=h}let u=new Ui(1,24,16);this.domeM=Zu(Jn.simsek.col,Wn),this.domes=[...Array(12)].map(()=>{let f=new ae(u,this.domeM);return f.visible=!1,f.renderOrder=10,a.add(f),f}),this.sph=u,this.rm=[...Array(10)].map(()=>{let f=new ae(new Pe(1,.96,.16,48,1,!0),Zu("#ffffff"));return f.visible=!1,f.renderOrder=11,a.add(f),f});{let f=new Pe(.11,.11,.9,10).rotateX(Math.PI/2),h=new as(.11,.34,10).rotateX(Math.PI/2).translate(0,0,.62),d=[],p=(m,v)=>new ae(m,i?new Rn({color:v,roughness:.35,metalness:.5}):new Hn({color:v})),x=new rn(.5,.02,.24).translate(0,0,-.38),g=new rn(.02,.5,.24).translate(0,0,-.38);this.ms=[...Array(10)].map(()=>{let m=new En;return m.add(p(f,"#d9dbdd"),p(h,"#b3261a"),p(x,"#2a2d31"),p(g,"#2a2d31")),m.visible=!1,m.rotation.order="YXZ",a.add(m),m}),this.mi=[...Array(26)].map(()=>{let m=new En,v=p(new Pe(.62,.72,.2,18),"#23262a");m.add(v);let _=p(new Pe(.34,.44,.12,16),"#3a3e44");_.position.y=.15,m.add(_);for(let M=0;M<6;M++){let E=p(new Pe(.035,.05,.2,6),"#777d84"),T=M/6*6.283;E.position.set(Math.cos(T)*.5,.17,Math.sin(T)*.5),m.add(E)}return m.visible=!1,a.add(m),m}),this.lp={}}this.wave=[...Array(4)].map(()=>{let f=new ae(u,Zu(Jn.dalga.col,Wn));return f.visible=!1,f.renderOrder=11,a.add(f),f}),this.wv=[];{let f=this.skN=900,h=new Be;h.setAttribute("position",new We(new Float32Array(f*12),3).setUsage(Ys)),h.setAttribute("al",new We(new Float32Array(f*4),1).setUsage(Ys));let d=[];for(let p=0;p<f;p++){let x=p*4;d.push(x,x+1,x+2,x+1,x+3,x+2)}h.setIndex(d),this.sk=new ae(h,new Ee({transparent:!0,depthWrite:!1,side:Se,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"})),this.sk.frustumCulled=!1,this.sk.renderOrder=1.2,a.add(this.sk),this.skI=0,this.skL={}}this.bl=[...Array(28)].map(()=>{let f=new Be;f.setAttribute("position",new We(new Float32Array(90),3));let h=[];for(let p=0;p<14;p++)h.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2);f.setIndex(h);let d=new ae(f,new an({color:new kt(3,5,9),transparent:!0,blending:Pn,depthWrite:!1,side:Se,fog:!1}));return d.visible=!1,d.frustumCulled=!1,a.add(d),{m:d,l:0}});{let f=[],h=[];for(let p=0;p<64;p++){let x=p/64*6.283+Math.random()*.08,g=.006+Math.random()*.012,m=.62+Math.random()*.32;for(let[v,_]of[[m,0],[1.7,-g],[1.7,g]])f.push(Math.cos(x+_)*v,Math.sin(x+_)*v,0),h.push(p,v===m?0:1)}let d=new Be;d.setAttribute("position",new ce(f,3)),d.setAttribute("q",new ce(h,2)),this.lines=new ae(d,new Ee({uniforms:{a:{value:0},t:{value:0},c:{value:new kt}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Pn,side:Se,vertexShader:"attribute vec2 q;varying float v;uniform float t;void main(){float n=fract(sin(q.x*12.99+floor(t*22.)*7.3)*4375.5);v=q.y*step(.52,n)*n;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying float v;uniform float a;uniform vec3 c;void main(){gl_FragColor=vec4(c*v*a*.09,1.);}"})),this.lines.frustumCulled=!1,this.lines.renderOrder=60,this.lines.visible=!1,a.add(this.lines)}n&&(this.rt=new tn(16,16,{type:on,samples:4}),this.cmp=new Mc(r,this.rt),this.cmp.addPass(new tf(this)),this.bloom=new Zr(new Kt(256,256),.15,.5,1.05),this.cmp.addPass(this.bloom),this.fin=new Qu,this.cmp.addPass(this.fin)),this.tc=new kt,this.ze=new Me().makeScale(0,0,0),this.mm=new Me,this.o=new Oe,this.o.rotation.order="YXZ",this.w=new Oe,this.nc=no.map(f=>f[1]&&f[1]!=="oto"?wi(f[1]):null),this.tcN=vc.map(f=>wi(f[1])),this.load(Lp())}load(t){if(t===this.ti)return;Yr(t),this.ti=t,this.world&&(this.s.remove(this.world.g),this.world.g.traverse(n=>{if(n.isInstancedMesh&&n.dispose(),n.geometry&&n.geometry.dispose(),n.material){for(let i of["map","roughnessMap","normalMap"])n.material[i]&&n.material[i].isCanvasTexture&&n.material[i].dispose();n.material.dispose()}}),this.envT&&this.envT.dispose(),this.skyT.dispose());let e=this.th=Ec[Ft.theme];this.s.fog.color.set(e.fog),this.s.fog.density=e.fd,this.skyT=zu(this.r,e,this.q==="yuksek"?4096:2048),this.envT=this.std?Ou(this.r,this.skyT):null,this.s.environment=this.envT&&this.envT.texture,this.s.environmentIntensity=e.env,this.r.toneMappingExposure=e.exp,this.bloom&&(this.bloom.strength=e.bloom),this.fin&&(this.fin.u.sat.value=e.sat),this.sd=new q(...e.sun[0]).normalize(),this.sun.color.set(e.sun[1]),this.sun.intensity=e.sun[2]*(this.std?1:.8),this.hem.color.set(e.hemi[0]),this.hem.groundColor.set(e.hemi[1]),this.hem.intensity=e.hemi[2]*(this.std?.5:3.6),this.sc.clear(),this.flip.L.length=this.spk.L.length=this.deb.L.length=0;{let n=this.flip.u,i=e.sun[2]*.2;n.sun.value.set(e.sun[1]).multiplyScalar(i*3.1),n.amb.value.set(e.hemi[0]).multiplyScalar(.34*e.env),n.fog.value.set(e.fog),n.fd.value=e.fd}this.world=Xp(this.q,this.skyT),this.s.add(this.world.g),this.park(),this.P.length=0,this.sk.geometry.attributes.al.array.fill(0),this.sk.geometry.attributes.al.needsUpdate=!0,this.skL={}}park(){let t=this.world.parked;if(!t.length)return;let e=[9,10,4,8,2,5,3],n=["#c9ccce","#23262a","#6d7378","#5a2320","#24364d","#8b8574"],i=new Oe,r=this.world.g,a={};t.forEach((h,d)=>{let p=Math.floor(h[0]/190)+"_"+Math.floor(h[2]/190)+"_"+d%2;(a[p]=a[p]||[]).push(h)});let o=0,l=this.q==="yuksek"?"orta":this.q,c=Wu(l,"#ffffff",0),u=ro(l,null),f=qu(l,c.u);for(let h in a){let d=a[h],p=this.geo[e[o++%e.length]],x=(m,v,_,M)=>{let E=new zn(m.clone(),v,_);return M(E),E.receiveShadow=!0,E.computeBoundingSphere(),r.add(E),E},g=m=>d.forEach((v,_)=>{i.position.set(v[0],v[1],v[2]),i.rotation.set(0,v[3],0),i.scale.setScalar(1),i.updateMatrix(),m.setMatrixAt(_,i.matrix),m.material===c&&m.setColorAt(_,wi(n[v[5]]))});for(let[m,v]of[["paint",c],["det",u],["glass",f]])if(p.lod[2][m]){let _=x(p.lod[2][m],v,d.length,g);_.castShadow=m==="paint"}x(p.wh[2],u,d.length*4,m=>d.forEach((v,_)=>{for(let M=0;M<4;M++){let E=M<2?0:1,T=(M%2?1:-1)*p.tr[E],b=p.wb[E],y=Math.sin(v[3]),w=Math.cos(v[3]);i.position.set(v[0]+w*T+y*b,v[1]+p.wr,v[2]-y*T+w*b),i.rotation.set(0,v[3]+(M%2?0:Math.PI),0),i.scale.setScalar(p.wr),i.updateMatrix(),m.setMatrixAt(_*4+M,i.matrix)}}))}}resize(t,e,n){let i=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));i===this.W&&r===this.H||(this.W=i,this.H=r,this.r.setSize(i,r,!1),this.cmp&&this.cmp.setSize(i,r))}setCars(t){for(let e of this.cars)this.s.remove(e.g),e.mats.forEach(n=>n.dispose());this.P.length=0,this.cars=t.map(e=>{let n=this.geo[e.car],i=new En;i.rotation.order="YXZ";let r=wi(Tn[e.col]),a=Xu(this.q,Tn[e.col],e.kap),o=new an({color:"#ff1a2a"}),l=Zp(Jn.kalkan.col),c=new Sa,u=[0,1,2].map(d=>{let p=Ku(n,d,a,this.mHL,o);return c.addLevel(p,[0,20,55][d],.05),p});i.add(c);let f=Vu[e.rim|0],h=new ae(this.sph,l);return h.position.y=.65,h.visible=!1,h.renderOrder=12,i.add(h),this.s.add(i),{g:i,G:n,lod:c,lv:u,car:e.car,wk:null,wm:f<0||f===void 0?e.car:f,wi:[],col:r,tl:o,S:h,sh:l,paint:a.paint,dm:a.dm,mats:[a.paint,a.det,a.glass,o,l],spin:0,ax:0,pv:0,num:e.num||0,neon:(e.neon|0)===1?r:this.nc[e.neon|0],nit:this.tcN[e.nit|0]||this.tcN[0],heal:0}}),this.skL={},this.deb.L.length=0;try{this.r.compile(this.s,this.cc=this.cc||new mn)}catch{}}dent(t,e,n,i,r){let a=this.cars[t],o=this.S&&this.S.cars[t];if(!a||!o||o.shield>0)return;let l=a.G,c=Math.sin(o.h),u=Math.cos(o.h),f=e-o.x,h=i-o.z,d=(_,M,E)=>_<M?M:_>E?E:_,p=f*u-h*c,x=f*c+h*u;p=d(p,-l.wd,l.wd),x=d(x,l.zb+.1,l.zf-.1),Math.abs(p)<l.wd*.7&&Math.abs(x)<l.zf*.7&&(Math.abs(p)/l.wd>Math.abs(x)/l.zf?p=Math.sign(p||1)*l.wd:x=x>0?l.zf-.1:l.zb+.1);let g=d(n-o.y,.45,.85),m=a.dm.uI.value,v=0;for(let _=0;_<6;_++){if(m[_].w>.01&&Math.hypot(m[_].x-p,m[_].z-x)<.75){m[_].w=Math.min(.36,m[_].w+r*.7);return}m[_].w<m[v].w&&(v=_)}m[v].set(p,g,x,Math.min(.34,r))}blast(t,e,n,i,r,a={}){let o=this.flip,l=f=>Math.round(f*(this.std?1:.45)),c=a.vx||0,u=a.vz||0;o.add({gy:i,x:t,y:e+r*.2,z:n,vx:c*.35,vz:u*.35,vy:1.4,L:K(1.25,1.5),s0:r*1.05,s1:r*1.6,f0:0,f1:34,h:1.28,r:.2,g:.18,b:.17,dr:1.2});for(let f=0;f<l(4);f++){let h=K(0,6.28),d=K(.12,.3)*r;o.add({gy:i,x:t+Math.cos(h)*d,y:e+K(0,.25)*r,z:n+Math.sin(h)*d,vx:c*.4+Math.cos(h)*r*.35,vz:u*.4+Math.sin(h)*r*.35,vy:K(.5,3),L:K(.8,1.3),s0:r*.5,s1:r*K(.8,1.1),f0:1,f1:33,h:1.2,r:.17,g:.155,b:.145,dr:2,rot:K(-.6,.6),dl:K(0,.09)})}for(let f=0;f<l(a.sm===void 0?5:a.sm);f++)o.add({gy:i,x:t+K(-.2,.2)*r,y:e+K(.1,.4)*r,z:n+K(-.2,.2)*r,vx:c*.15+K(-.7,.7),vz:u*.15+K(-.7,.7),vy:K(1.2,3),L:K(2.2,3.8),s0:r*.55,s1:r*K(1.1,1.7),f0:19,f1:35,h:.5,r:.105,g:.1,b:.097,a:.85,rot:K(-1,1),vr:K(-.2,.2),dl:K(.15,.5)});for(let f=0;f<l(9);f++){let h=f/9*6.28+K(-.2,.2);o.add({gy:i,x:t+Math.cos(h)*r*.2,y:i+.4,z:n+Math.sin(h)*r*.2,vx:Math.cos(h)*r*1.9,vz:Math.sin(h)*r*1.9,vy:.3,dr:3.4,L:K(.7,1.1),s0:r*.18,s1:r*.55,f0:24,f1:35,h:0,r:.42,g:.41,b:.4,a:.25,rot:K(0,6)})}this.spk.burst(t,e+.3,n,l(a.sp||42),r*2.6,r*1.9,i,c*.4,u*.4,1),a.nosc||this.sc.add(t,i,n,r*.72,a.pt||0,a.ph||0),this.flash(t,e+1,n,r*34,.5,"#ff9a48"),this.part(t,e+.4,n,0,0,0,.09,r*.8,r*1.5,2.6,1.9,1.1,0,0)}flash(t,e,n,i,r,a){if(!this.pl.length)return;let o=this.pl[0];for(let l of this.pl)l.t<o.t&&(o=l);o.l.position.set(t,e,n),o.l.color.set(a),o.p=i,o.t=o.L=r}chunks(t,e,n,i,r,a,o,l=0,c=0){let u=this.cars[t],f=this.deb,h=wi("#101114"),d=wi("#a9c0c8");for(let p=0;p<Math.round(r*(this.std?1:.5));p++){let x=K(0,6.28),g=K(.25,1)*a;f.add(e,n,i,l+Math.cos(x)*g,K(1.5,1)*a*.55+K(0,3),c+Math.sin(x)*g,p%4===3?K(.05,.12):K(.14,.42),p%4===3?d:p%2&&u?u.col:h,o,p%4===3?1.6:4.2)}}part(t,e,n,i,r,a,o,l,c,u,f,h,d,p,x){this.P.length>1100&&this.P.shift(),this.P.push({x:t,y:e,z:n,vx:i,vy:r,vz:a,l:o,L:o,s0:l,s1:c,r:u,g:f,b:h,a:d,k:p||0,gr:x&&x.gr||0,dr:x&&x.dr||0,rot:x&&x.rot||0,gy:e-1})}ring(t,e,n,i,r,a){let o=this.rm[(this.ri=(this.ri||0)+1)%10];o.visible=!0,o.position.set(t,e,n),o.material.uniforms.c.value.set(a),this.rings=this.rings.filter(l=>l.m!==o),this.rings.push({m:o,r:i,l:r,L:r})}events(t){for(let e of t){let n=f=>Math.round(f*(this.std?1:.5)),i=e.c!==void 0&&this.cars[e.c];if(i&&e.t==="block"&&(i.blk=1),i&&e.t==="use"&&e.k==="tamir"){i.heal=1;for(let f of i.dm.uI.value)f.w*=.35}(e.t==="bolt"||e.t==="zap")&&this.bolt(e.x,e.y,e.z,e.t==="zap"?9:46);let r=i&&this.S&&this.S.cars[e.c],a=r?r.ry:(e.y||0)-1,o=this.flip,l=r?r.v*.6:0,c=r?Math.sin(r.h)*l:0,u=r?Math.cos(r.h)*l:0;if(e.t==="land"&&e.p>5){for(let f=0;f<n(Math.min(9,e.p*.7));f++){let h=K(0,6.28),d=K(2,5);o.add({gy:e.y,x:e.x+Math.cos(h),y:e.y+.3,z:e.z+Math.sin(h),vx:Math.cos(h)*d+c*.5,vz:Math.sin(h)*d+u*.5,vy:K(.2,1),dr:2,L:K(.6,1.1),s0:.7,s1:K(1.8,3),f0:25,f1:35,h:0,r:.62,g:.58,b:.52,a:.4,rot:K(0,6)})}e.p>12&&this.spk.burst(e.x,e.y+.1,e.z,n(18),7,3,e.y,c,u,.5)}if(e.t==="sbreak"){let f=Si.kalkan;for(let h=0;h<n(e.q?8:34);h++){let d=K(0,6.28),p=K(3,10);this.spk.add(e.x+Math.cos(d)*1.5,e.y+K(.2,1.6),e.z+Math.sin(d)*1.5,c*1.4+Math.cos(d)*p,K(1,6),u*1.4+Math.sin(d)*p,K(.3,.7),e.y,.05,.9,f)}}if(e.t==="fall"&&Ft.theme==="sahil")for(let f=0;f<n(24);f++)this.part(e.x+K(-2,2),-2,e.z+K(-2,2),K(-3,3),K(6,17),K(-3,3),K(.7,1.2),1,3,.5,.55,.6,.35,2,{gr:20});if(e.t==="boom"){let f=e.vx||0,h=e.vz||0;if(this.blast(e.x,e.y,e.z,a,8.2,{vx:f,vz:h,sp:60,sm:7,ph:r?r.h:0}),i){this.chunks(e.c,e.x,e.y+.2,e.z,26,10,a,f*.45,h*.45),i.wk={t:0,x:0,y:0,z:0,vx:f*.42,vy:K(7.5,9.5),vz:h*.42,rx:0,ry:0,rz:0,wx:K(2.5,4.5)*(Math.random()<.5?1:-1),wy:K(-1.6,1.6),wz:K(-3,3)};for(let d=0;d<6;d++)i.dm.uI.value[d].w<.2&&i.dm.uI.value[d].set(K(-1,1)*i.G.wd,K(.45,1),K(i.G.zb,i.G.zf),K(.18,.32));i.dm.uD.value=1;for(let d=0;d<(this.std?3:1);d++){let p=K(0,6.28);this.deb.add(e.x,e.y,e.z,f*.6+Math.cos(p)*7,K(5,11),h*.6+Math.sin(p)*7,1,i.col,a,4.5,{m:i.wm,r:i.G.wr})}}}else if(e.t==="burst"){let f=(e.y||0)-(e.k==="mayin"?.5:.9);if(e.k==="atis"){this.spk.burst(e.x,e.y,e.z,n(16),10,7,f,0,0,.4),o.add({x:e.x,y:e.y,z:e.z,vy:1,L:.4,s0:.8,s1:2.4,f0:3,f1:30,h:1.1,r:.4,g:.38,b:.36,a:.9});for(let h=0;h<2;h++)o.add({x:e.x+K(-.3,.3),y:e.y,z:e.z+K(-.3,.3),vy:K(.6,1.6),L:K(.6,1),s0:.8,s1:2.6,f0:22,f1:35,h:0,r:.4,g:.38,b:.36,a:.5,rot:K(0,6)});this.flash(e.x,e.y+.5,e.z,50,.16,"#ffb468")}else{this.blast(e.x,e.y,e.z,f,e.k==="varil"?7.4:e.k==="mayin"?6.2:5.4,{sp:e.k==="varil"?46:34,sm:e.k==="varil"?6:3});let h=Si[e.k];if(h)this.flash(e.x,e.y+1.2,e.z,120,.22,Jn[e.k].col),this.part(e.x,e.y,e.z,0,0,0,.16,4,8,h.r*1.3+.3,h.g*1.3+.3,h.b*1.3+.3,0,0);else{let d=wi("#8c2a16");for(let p=0;p<n(7);p++)this.deb.add(e.x,e.y+.3,e.z,K(-9,9),K(5,11),K(-9,9),K(.3,.6),d,f,4)}}}else if(e.t==="hit"){if(i&&r){let f=K(0,6.28);e.p>.6&&this.dent(e.c,e.x+Math.cos(f)*2,e.y,e.z+Math.sin(f)*2,.07+.09*Math.min(1.6,e.p)),this.chunks(e.c,e.x,e.y,e.z,e.p>1.1?9:4,6,a,c,u)}}else if(e.t==="wave"){this.wv.push({c:e.c,r:1});for(let f=0;f<n(16);f++){let h=f/16*6.28;o.add({gy:e.y,x:e.x,y:e.y+.4,z:e.z,vx:Math.cos(h)*32+c,vz:Math.sin(h)*32+u,vy:.5,dr:2.6,L:K(.6,.9),s0:1,s1:4,f0:25,f1:35,h:0,r:.66,g:.6,b:.74,a:.4,rot:K(0,6)})}this.flash(e.x,e.y+1.4,e.z,150,.4,Jn.dalga.col)}else if(e.t==="scrape"){let f=e.p;if(this.spk.burst(e.x,e.y,e.z,Math.min(n(34),3+f*1.5|0),3+f*.35,2+f*.22,a,c,u,.55),f>4&&(this.dent(e.c,e.x,e.y,e.z,Math.min(.2,f*.0105)),e.o>=0&&this.dent(e.o,e.x,e.y,e.z,Math.min(.2,f*.0105))),f>8){this.chunks(e.c,e.x,e.y+.1,e.z,Math.min(12,f*.45),3+f*.16,a,c*.8,u*.8);for(let h=0;h<n(3);h++)o.add({x:e.x,y:e.y,z:e.z,vx:c*.5+K(-1,1),vz:u*.5+K(-1,1),vy:K(.5,1.5),dr:1.5,L:K(.6,1.1),s0:.6,s1:K(1.8,3),f0:24,f1:35,h:0,r:.55,g:.53,b:.5,a:.4,rot:K(0,6)})}f>15&&this.flash(e.x,e.y+.4,e.z,34,.1,"#ffd9a0")}else if(e.t==="spark")this.spk.burst(e.x,e.y,e.z,n(12),9,7,(e.y||0)-.8,0,0,.4);else if(e.t==="pick"){let f=Si[e.k];for(let h=0;h<n(16);h++){let d=h/16*6.28;this.spk.add(e.x,e.y,e.z,c*1.3+Math.cos(d)*5,K(.5,5),u*1.3+Math.sin(d)*5,K(.25,.5),e.y-1.4,.035,.9,f)}this.part(e.x,e.y,e.z,c,0,u,.2,1.2,3,f.r*.5,f.g*.5,f.b*.5,0,0)}else if(e.t==="block")this.ring(e.x,e.y+.5,e.z,5,.3,Jn.kalkan.col);else if(e.t==="spawn"){if(i){i.wk=null;for(let f of i.dm.uI.value)f.w=0;i.dm.uB.value=0,i.dm.uD.value=0}for(let f=0;f<n(7);f++){let h=f/7*6.28;o.add({gy:e.y,x:e.x,y:e.y+.3,z:e.z,vx:Math.cos(h)*7,vz:Math.sin(h)*7,vy:.4,dr:3,L:.7,s0:.8,s1:2.6,f0:26,f1:35,h:0,r:.8,g:.8,b:.8,a:.32,rot:K(0,6)})}}else if(e.t==="use"&&(e.k==="atis"||e.k==="gudum")&&r){let f=e.b?-1:1,h=e.k==="atis"?2.7:2.9,d=e.x+Math.sin(r.h)*h*f,p=e.z+Math.cos(r.h)*h*f,x=e.y+.75,g=r.v;o.add({x:d,y:x,z:p,vx:Math.sin(r.h)*g,vz:Math.cos(r.h)*g,L:e.k==="atis"?.16:.3,s0:.5,s1:e.k==="atis"?1.3:2,f0:1,f1:13,h:1.4,r:.2,g:.19,b:.18,a:.95,rot:K(0,6)});for(let m=0;m<n(e.k==="atis"?2:5);m++)o.add({gy:e.y,x:d,y:x,z:p,vx:Math.sin(r.h)*g*.75+K(-1.5,1.5),vz:Math.cos(r.h)*g*.75+K(-1.5,1.5),vy:K(.2,1.2),dr:1.4,L:K(.35,.75),s0:.4,s1:K(1.1,1.9),f0:24,f1:35,h:0,r:.6,g:.59,b:.58,a:.35,rot:K(0,6)});this.spk.burst(d,x,p,n(9),6,3,e.y,Math.sin(r.h)*g,Math.cos(r.h)*g,.22),this.flash(d,x+.3,p,60,.12,"#ffbf78")}else if(e.t==="use"&&e.k==="tamir")for(let f=0;f<16;f++)this.part(e.x+K(-1.3,1.3),e.y+K(0,1),e.z+K(-1.6,1.6),0,K(4,9),0,.6,.6,.1,1.2,1.5,2,0,0);else if(e.t==="fin"){let f=Gt(0);for(let h=0;h<50;h++){let d=wi(Tn[h%10]);this.part(f.x+K(-9,9)*f.tz,f.y+8,f.z+K(-9,9)*-f.tx,K(-4,4),K(2,7),K(-4,4),K(1.4,2.6),.22,.2,d.r*.7,d.g*.7,d.b*.7,.9,2,{gr:6,dr:1.2})}}}}arc(t,e,n,i,r=1){let a=this.bl[this.bi=((this.bi||0)+1)%this.bl.length],o=a.m.geometry.attributes.position,l=o.array,c=e[0]-t[0],u=e[1]-t[1],f=e[2]-t[2],h=Math.hypot(c,u,f)||1,d=K(0,3.14),p=Math.abs(u)>h*.6,x=0,g=0,m=0,v=[];for(let _=0;_<15;_++){let M=_/14,E=Math.sin(M*Math.PI)*.75+.25*(1-M);_===0||_===14?x=g=m=0:(x=x*.55+K(-1,1)*h*.05*r*E,m=m*.55+K(-1,1)*h*.05*r*E,g=p?0:g*.55+K(-1,1)*h*.05*r*E);let T=t[0]+c*M+x,b=t[1]+u*M+g,y=t[2]+f*M+m;v.push([T,b,y]);for(let w of[0,1]){let S=(_*2+w)*3,R=(w?1:-1)*n*(1.15-M*.65);l[S]=T+(p?Math.cos(d)*R:0),l[S+1]=b+(p?0:R),l[S+2]=y+(p?Math.sin(d)*R:0)}}return o.needsUpdate=!0,a.l=i,a.m.visible=!0,v}bolt(t,e,n,i,r){let a=[t,e+.05,n];if(r){this.arc([t+K(-1.5,1.5),e+i,n+K(-1.5,1.5)],a,.06,.1,1.3),this.spk.burst(t,e+.1,n,3,5,4,e,0,0,.35);return}let o=[t+K(-.12,.12)*i,e+i,n+K(-.12,.12)*i],l=i>20?.27:.1,c=this.arc(o,a,l,.3);for(let u=0;u<(i>20?5:2);u++){let f=c[3+(Math.random()*8|0)],h=i*K(.1,.24);this.arc(f,[f[0]+K(-h,h),Math.max(e+.3,f[1]-i*K(.12,.3)),f[2]+K(-h,h)],l*.45,.18,1.2)}if(this.std)for(let u=2;u<14;u+=3){let f=c[u];this.part(f[0],f[1],f[2],0,0,0,.26,i*.16,i*.1,.09,.19,.36,0,0)}if(this.part(t,e+.5,n,0,0,0,.12,3,5,.7,1.3,2.4,0,0),this.flash(t,e+3,n,i>20?420:90,.3,"#8fc4ff"),i>20){this.sc.add(t,e,n,4);for(let u=0;u<22;u++){let f=K(0,6.28),h=K(3,11);this.spk.add(t,e+.2,n,Math.cos(f)*h,K(2,9),Math.sin(f)*h,K(.25,.7),e,.04,1.2,Si.simsek)}for(let u=0;u<(this.std?5:2);u++)this.flip.add({gy:e,x:t+K(-.5,.5),y:e+.4,z:n+K(-.5,.5),vx:K(-2,2),vz:K(-2,2),vy:K(.6,2),dr:1.5,L:K(.8,1.4),s0:.8,s1:K(2.5,4),f0:23,f1:35,h:0,r:.4,g:.42,b:.46,a:.4,rot:K(0,6)})}}skid(t,e,n,i,r,a,o){let l=t*2+e,c=this.skL[l],u=.13,f=[n[0]-o*u,i,n[2]+a*u,n[0]+o*u,i,n[2]-a*u];if(r<=0){this.skL[l]=null;return}if(!(c&&Math.hypot(c.a[0]-f[0],c.a[2]-f[2])<.7)){if(c&&Math.hypot(c.a[0]-f[0],c.a[2]-f[2])<6){let h=this.skI=(this.skI+1)%this.skN,d=this.sk.geometry.attributes.position,p=this.sk.geometry.attributes.al;d.array.set(c.a,h*12),d.array.set(f,h*12+6),p.array.set([c.l,c.l,r,r],h*4),this.skD=1}this.skL[l]={a:f,l:r}}}update(t,e){this.S=t,this.time+=e;for(let l of this.wm)l[0].count=l[1].count=0;for(let l of this.pl)(l.t>0||l.l.intensity>0)&&(l.t=Math.max(0,l.t-e),l.l.intensity=l.p*(l.t/l.L)**2);this.world.tick(this.time),this.lines.material.uniforms.t.value=this.time;let n=this.sp,i=this.o,r=this.w,a=this.time;n.begin();for(let l of this.world.lamps)n.add(l[0],l[1],l[2],l[3]||1.7,.9*this.th.lamp,.68*this.th.lamp,.4*this.th.lamp,0,0);{let l=(Math.sin(a*3)*.5+.5)**2;for(let c of this.world.reds)n.add(c[0],c[1],c[2],1.3,1.5*l,.09*l,.05*l,0,0)}if(e>0)for(let l of Rc)Math.random()<.016*e*60&&this.flip.add({x:l[0],y:l[1],z:l[2],vx:K(2,4),vy:K(3.5,5.5),vz:K(-1,1),L:K(6,9),s0:6,s1:28,f0:18,f1:35,h:0,r:.7,g:.7,b:.69,a:.5,rot:K(-1,1)});t.hz.forEach(l=>{l.k==="alev"&&(l.on?(n.add(l.x,l.y+1,l.z,4,.22,.08,.015,0,0),e>0&&Math.random()<e*(this.std?34:14)&&this.flip.add({x:l.x+K(-.6,.6),y:l.y+.5,z:l.z+K(-.6,.6),vy:K(8,12),L:K(.45,.75),s0:1.6,s1:K(3.4,4.6),f0:3,f1:27,h:1.35,r:.2,g:.18,b:.17,a:.95,rot:K(-.7,.7)})):n.add(l.x,l.y+.4,l.z,2.6,.7,.22,.03,0,0))}),this.world.barrels.forEach((l,c)=>{l.visible=!t.solids[c].off});{let l=this.pd,c=0,u=0;t.pads.forEach((f,h)=>{let d=Si[f.type];if((f.yer===void 0?f.yer=Math.abs(f.y-Gt(f.s,0).y)<2.4:f.yer)&&u<60&&(i.position.set(f.x,f.y+.05,f.z),i.rotation.set(0,0,0),i.scale.setScalar(1),i.updateMatrix(),l.taban.setMatrixAt(u,i.matrix),l.isik.setMatrixAt(u,i.matrix),l.isik.setColorAt(u++,this.tc.copy(d).multiplyScalar(f.cd>0?.12:1.3))),f.cd>0||c>=60)return;let x=f.y+1.3+Math.sin(a*2.1+h)*.09;i.position.set(f.x,x,f.z),i.rotation.set(0,a*1.5+h,0),i.scale.setScalar(1),i.updateMatrix(),l.halka.setMatrixAt(c,i.matrix),l.ic.setMatrixAt(c,i.matrix),l.ic.setColorAt(c++,this.tc.copy(d).multiplyScalar(1.15)),n.add(f.x,x,f.z,1.32,d.r*.95+.18,d.g*.95+.18,d.b*.95+.18,.55,8+$s.indexOf(f.type)),n.add(f.x,x,f.z,2.3,d.r*.12,d.g*.12,d.b*.12,0,0)});for(let f in l){let h=l[f];h.count=f==="halka"||f==="ic"?c:u,h.visible=h.count>0,h.instanceMatrix.needsUpdate=!0,(f==="ic"||f==="isik")&&(h.instanceColor.needsUpdate=!0)}}let o={};{let l=t.cars.map((c,u)=>{let f=1e9;for(let h of this.views){let d=h.cam.position;f=Math.min(f,(d.x-c.x)**2+(d.z-c.z)**2)}return[f,u]}).sort((c,u)=>c[0]-u[0]);for(let c=0;c<Math.min(l.length,this.q==="yuksek"?6:this.views.length>1?4:3);c++)l[c][0]<3600&&(o[l[c][1]]=1)}e>0&&this.fl.begin(a),t.cars.forEach((l,c)=>{let u=this.cars[c];if(!u)return;let f=l.dead>0,h=f&&u.wk,d=!!h||!f&&!(l.ghost>0&&Math.floor(a*14)%2);u.g.visible=d;let p=u.G,x=l.air?l.ry:l.y,g=Math.max(0,l.y-x),m=Math.sin(l.h),v=Math.cos(l.h);e>0&&(u.ax+=((l.v-u.pv)/e-u.ax)*Math.min(1,e*7),u.pv=l.v);let _=Math.max(-.035,Math.min(.05,-u.ax*.0011));i.position.set(l.x,l.y,l.z),i.rotation.set(l.pitch,l.h,0),i.scale.setScalar(1),i.updateMatrix();let M=this.bm=(this.bm||new Me).copy(i.matrix);if(h){h.t+=e,h.vy-=18*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e,h.rx+=h.wx*e,h.ry+=h.wy*e,h.rz+=h.wz*e;let P=.25+.5*Math.abs(Math.sin(h.rz))+.35*(1-Math.abs(Math.cos(h.rz)))+.3*Math.abs(Math.sin(h.rx));h.y<P-.2&&h.vy<0&&(h.y=P-.2,h.vy<-3&&(this.spk.burst(l.x+h.x,l.ry+.1,l.z+h.z,this.std?26:9,8,5,l.ry,h.vx,h.vz,.7),this.chunks(c,l.x+h.x,l.ry+.4,l.z+h.z,5,6,l.ry,h.vx*.6,h.vz*.6)),h.vy*=-.3,h.vx*=.62,h.vz*=.62,h.wx*=.5,h.wy*=.6,h.wz*=.5),u.g.position.set(l.x+h.x,l.ry+h.y,l.z+h.z),u.g.rotation.set(h.rx,l.h+h.ry,h.rz),u.dm.uB.value=Math.min(1,h.t*2.4),u.dm.uD.value=1,e>0&&Math.random()<e*(this.std?26:10)&&this.flip.add({gy:l.ry,x:l.x+h.x+K(-.7,.7),y:l.ry+h.y+.6,z:l.z+h.z+K(-.9,.9),vx:h.vx*.4,vz:h.vz*.4,vy:K(2,4.5),L:K(.7,1.3),s0:1.5,s1:K(3.4,5),f0:4,f1:34,h:1.25,r:.085,g:.08,b:.077,a:.92,rot:K(-.8,.8)})}else{u.g.position.set(l.x,l.y+(l.sus||0)*.55,l.z),u.g.rotation.set(l.pitch+_,l.h,-l.roll);let P=1-l.hp/Ze[l.car].hp;u.dm.uD.value+=(Math.max(0,P*1.05-.1)-u.dm.uD.value)*Math.min(1,e*4+.001),u.dm.uB.value=Math.max(0,P-.72)*.9}u.heal=Math.max(0,u.heal-e*1.4),u.paint.u.uH.value=u.heal>0?1:0,u.paint.u.uT.value=1-u.heal,u.blk=Math.max(0,(u.blk||0)-e*3.5),u.sh.uniforms.a.value=this.std?.85:.5,u.sh.uniforms.h.value=u.blk,u.sh.uniforms.t.value=a%100,u.spin+=l.v*e/p.wr;{let P=u.lv[0].userData.sw;P&&(P.rotation.z+=(l.in.st*1.7-P.rotation.z)*Math.min(1,e*12))}if(u.tl.color.setRGB(1,.03,.025).multiplyScalar(h?.05:l.in.b?5.5:.9),u.S.visible=l.shield>0,u.S.visible){let P=1+u.blk*.14;u.S.scale.set(1.6*P,p.top*.95*P,p.len*.58*P)}let E=d&&!h?1:0,T=l.air?0:l.pitch,b=E/(1+g*.16);i.position.set(l.x,x+.035,l.z),i.rotation.set(T,l.h,0),i.scale.set(3.5*b,1,p.len*1.36*b),i.updateMatrix(),this.dSh.setMatrixAt(c,i.matrix);let y=l.nitro>0||l.bo?u.nit:l.shock>0?Si.simsek:l.shield>0?Si.kalkan:null,w=y||u.neon||$1;i.scale.set(4.6*E,1,7*E),i.updateMatrix(),this.dUG.setMatrixAt(c,i.matrix),this.dUG.setColorAt(c,this.tc.copy(w).multiplyScalar((y?.17:.2)*(Ft.theme==="sahil"?.6:1)/(1+g*.35)));let S=o[c]?1:0;if(i.scale.set(12*E*S,1,20*E*S*(l.air?.6:1)),i.position.x+=m*11.8,i.position.z+=v*11.8,i.position.y-=Math.sin(T)*11.8-.02,i.rotation.y=l.h+Math.PI,i.rotation.x=-T,i.updateMatrix(),this.dHL.setMatrixAt(c,Ft.theme==="sahil"?this.ze:i.matrix),u.wi.length=0,d){let P=1e9;for(let L of this.views){let N=L.cam.position;P=Math.min(P,(N.x-l.x)**2+(N.z-l.z)**2)}let A=this.wm[u.wm][P<(this.views.length>2?120:380)?0:1];u.g.updateMatrix();for(let L=0;L<4;L++){if(h&&L!==1)continue;let N=L<2,z=L%2?1:-1,D=N?p.wr:p.wrr;r.position.set(z*p.tr[N?0:1],D-(l.air?.09:0),p.wb[N?0:1]),r.rotation.order="YXZ",r.rotation.set(z>0?u.spin%6.283:-u.spin%6.283,(N?-(l.air?0:Math.atan2(l.vl||0,Math.max(7,Math.abs(l.v)))*.85)-l.in.st*(.46-.3*Math.min(1,Math.abs(l.v)/55)):0)+(z>0?0:Math.PI),0),r.scale.setScalar(D),r.updateMatrix(),this.mm.multiplyMatrices(h?u.g.matrix:M,r.matrix),A.count<64&&(A.setMatrixAt(A.count,this.mm),u.wi.push(A,A.count++))}}if(!d||h)return;let R=(P,A,L)=>[l.x-v*P+m*L,l.y+A-L*Math.sin(l.pitch),l.z+m*P+v*L];for(let P of[1,-1]){let A=R(P*p.tl[0],p.tl[1],p.zb-.05);l.in.b&&n.add(A[0],A[1],A[2],.75,.62,.03,.02,0,0),Ft.theme!=="sahil"&&(A=R(P*p.hl[0],p.hl[1],p.hl[2]+.04),n.add(A[0],A[1],A[2],.62,.34,.36,.36,0,0))}if(u.num&&n.add(l.x,l.y+p.top+1.45,l.z,1,u.col.r*1.2+.12,u.col.g*1.2+.12,u.col.b*1.2+.12,.9,15+u.num,0,-2-c),l.lock>=0&&t.cars[l.lock]&&!(l.dead>0)){let P=t.cars[l.lock],A=Math.min(1,l.lockT/.5),L=3.2+(1-A)*4;n.add(P.x,P.y+.8,P.z,L,2.4,A<1?1.6:.25,A<1?.5:.15,0,A<1?5:6,A<1?a*3:0,c)}if(e>0){let P=e*60;if(l.nitro>0||l.bo)for(let N of p.exc?[0]:[1,-1]){let z=u.nit,D=l.nitro>0?1.35:1,U=R(N*p.ex[0],p.ex[1],Math.min(p.ex[2],p.zb+.14)-.03),O=(1.7+Math.sin(a*47+c+N)*.2)*D;this.fl.add(U[0],U[1],U[2],U[0]-m*O,U[1]+.16,U[2]-v*O,.18*D,z,c*3.1+N),n.add(U[0]-m*.12,U[1],U[2]-v*.12,.34*D,1.1+z.r*.5,1.1+z.g*.5,1.2+z.b*.5,0,0),n.add(U[0]-m*.3,U[1],U[2]-v*.3,1.1*D,z.r*.24,z.g*.24,z.b*.24,0,0),Math.random()<.25*P&&this.spk.add(U[0],U[1],U[2],m*l.v*.55+K(-1.5,1.5),K(-.3,1.2),v*l.v*.55+K(-1.5,1.5),K(.15,.35),l.y,.025,.8,z)}let A=!l.air&&(l.drift>.3?Math.min(1,Math.abs(l.vl||0)/9):l.in.b&&l.v>24?.28:Math.abs(l.vl||0)>4.2?.3:0);for(let N of[0,1]){let z=R((N?1:-1)*p.tr[1],.2,p.wb[1]);if(this.skid(c,N,z,l.y+.028,A*.7,m,v),A>.12&&Math.random()<(this.std?.36:.18)*P*Math.min(1,A+.25)){let D=Ft.theme==="sanayi"?.72:.86;this.flip.add({gy:l.y,x:z[0],y:z[1]+.1,z:z[2],vx:m*l.v*.3+K(-1,1),vz:v*l.v*.3+K(-1,1),vy:K(.5,1.7),dr:1.1,L:K(.8,1.7),s0:.6,s1:K(2.2,3.9),f0:24,f1:35,h:0,r:D,g:D*.99,b:D*.97,a:.3*A+.03,rot:K(0,6),vr:K(-.6,.6)})}}if(l.shock>0){if(Math.random()<.22*P){let N=R(K(-1,1),K(.2,p.top),K(p.zb,p.zf)),z=R(K(-1,1),K(.1,p.top),K(p.zb,p.zf));this.arc(N,z,.05,.08,.5)}if(Math.random()<.6*P){let N=R(K(-1,1),K(.3,1.2),K(-2,2));this.spk.add(N[0],N[1],N[2],m*l.v*.8+K(-4,4),K(0,4),v*l.v*.8+K(-4,4),K(.12,.3),l.y,.03,1.1,Si.simsek)}}let L=l.hp/Ze[l.car].hp;if(L<.45&&Math.random()<(this.std?.3:.14)*P*(1.2-L)){let N=R(K(-.3,.3),p.hood[1]-.2,p.wb[0]),z=L<.2;this.flip.add({x:N[0],y:N[1],z:N[2],vx:m*l.v*.62,vz:v*l.v*.62,vy:K(1,2.4),L:K(.6,1.1),s0:z?.7:.5,s1:K(1.8,3),f0:z?5:21,f1:35,h:z?1.2:0,r:.15,g:.145,b:.14,a:z?.9:.5,dr:.8,rot:K(-1,1)})}}}),e>0&&(this.fl.end(),this.flip.update(e),this.spk.update(e),this.deb.update(e,(l,c)=>{let u=this.wm[l][1];u.count<64&&u.setMatrixAt(u.count++,c)}));for(let l of this.wm)for(let c of l)c.visible=c.count>0,c.count&&(c.instanceMatrix.needsUpdate=!0);for(let l of[this.dSh,this.dUG,this.dHL])l.count=t.cars.length,l.visible=l.count>0,l.instanceMatrix.needsUpdate=!0;this.skD&&(this.skD=0,this.sk.geometry.attributes.position.needsUpdate=this.sk.geometry.attributes.al.needsUpdate=!0);for(let l of this.bl)l.l>0&&(l.l-=e,l.m.visible=l.l>0&&Math.random()<.8);this.wv=this.wv.filter(l=>{let c=t.cars[l.c];return l.r+=44*e,l.r<18&&c}),this.wave.forEach((l,c)=>{let u=this.wv[c];if(l.visible=!!u,u){let h=t.cars[u.c];l.position.set(h.x,h.y+.3,h.z),l.scale.set(u.r,u.r*.42,u.r),l.material.uniforms.a.value=.22*(1-u.r/19)}let f=this.sw[c];if(f.visible=!!u,u){let h=t.cars[u.c];f.position.set(h.x,h.ry+.12,h.z),f.rotation.set(h.air?0:h.pitch,h.h,0,"YXZ"),f.scale.setScalar(u.r),f.material.uniforms.a.value=1.5*(1-u.r/19),f.material.uniforms.t.value=a%50}}),this.dUG.instanceColor&&(this.dUG.instanceColor.needsUpdate=!0);{let l=0,c={};for(let u of t.shots){let f=Si[u.k],h=this.lp[u.id]||[u.x,u.y,u.z],d=u.x-h[0],p=u.y-h[1],x=u.z-h[2],g=Math.hypot(d,p,x);if(c[u.id]=[u.x,u.y,u.z],u.k==="gudum"){let m=this.ms[l++];m&&(m.visible=!0,m.position.set(u.x,u.y,u.z),g>.05&&m.rotation.set(-Math.atan2(p,Math.hypot(d,x)),Math.atan2(d,x),a*5));let v=g>.05?d/g:0,_=g>.05?x/g:0;if(n.add(u.x-v*.75,u.y,u.z-_*.75,1.5,1.9,1.05,.4,0,0),n.add(u.x-v*.7,u.y,u.z-_*.7,.55,3.4,2.8,1.9,0,0),e>0)for(let M=0;M<(this.std?2:1);M++){let E=M/2;this.flip.add({x:u.x-d*E-v,y:u.y-p*E+K(-.06,.06),z:u.z-x*E-_,vx:K(-.5,.5),vy:K(.1,.7),vz:K(-.5,.5),L:K(.55,.95),s0:.4,s1:K(1.3,2),f0:M?22:7,f1:35,h:M?0:.9,r:.62,g:.61,b:.6,a:.42,rot:K(0,6)})}}else if(n.add(u.x,u.y,u.z,1.1,f.r*1.5,f.g*1.5,f.b*1.3,0,0),e>0&&g>.1)for(let m=0;m<2;m++)this.spk.add(u.x-d*m*.5,u.y,u.z-x*m*.5,d/e*.25,K(-.4,.6),x/e*.25,.12,u.y-2,.07,1.5)}for(this.lp=c;l<this.ms.length;l++)this.ms[l].visible=!1}this.mi.forEach((l,c)=>{let u=t.mines[c];if(l.visible=!!u,!u)return;l.position.set(u.x,u.y+.1,u.z);let f=Si.mayin,h=Math.sin(a*9+u.x)>.1?1:.12;n.add(u.x,u.y+.42,u.z,.7*h+.2,2.6*h,.22*h,.16*h,0,0),n.add(u.x,u.y+.2,u.z,2.6,.26*h,.03*h,.03*h,0,0),n.add(u.x,u.y+1.7,u.z,.95,f.r*.8,f.g*.8,f.b*.8,.35,8+$s.indexOf("mayin"))}),this.domes.forEach((l,c)=>{let u=t.domes[c];if(l.visible=!!u&&!(u.arm>0),u&&u.arm>0&&n.add(u.x,u.y+.5,u.z,9*(1+u.arm),.3,.9,2,0,1),l.visible){if(l.position.set(u.x,u.y,u.z),l.scale.set(4.6,5.2,4.6),e>0&&Math.random()<e*5){let f=K(0,6.28),h=K(.6,3.9);this.bolt(u.x+Math.cos(f)*h,u.y,u.z+Math.sin(f)*h,K(5,9),1)}n.add(u.x,u.y+.4,u.z,8,.03,.12,.3,0,0)}}),this.domeM.uniforms.a.value=.2+.1*Math.sin(a*17)*Math.sin(a*41);for(let l of this.P){if(l.l-=e,l.l<=0)continue;if(l.vy-=l.gr*e,l.dr){let h=Math.exp(-l.dr*e);l.vx*=h,l.vy*=h,l.vz*=h}l.x+=l.vx*e,l.y+=l.vy*e,l.z+=l.vz*e;let c=1-l.l/l.L,u=1-c*c,f=l.k===2&&l.a>0&&l.r<1?l.a*u*1.05:u;n.add(l.x,l.y,l.z,Z1(l.s0,l.s1,c),l.r*f,l.g*f,l.b*f,l.a*u,l.k,l.rot)}this.P=this.P.filter(l=>l.l>0),this.rings=this.rings.filter(l=>{if(l.l-=e,l.l<=0)return l.m.visible=!1,!1;let c=1-l.l/l.L,u=1-Math.pow(1-c,3);return l.m.scale.set(l.r*u,8*(1-c)+1,l.r*u),l.m.material.uniforms.a.value=(1-c)*2,!0}),n.end()}drawViews(t,e){let n=this.r;n.setScissorTest(!0);for(let i of this.views){let r=Math.round(i.rect[0]*t),a=Math.round(i.rect[1]*e),o=Math.round(i.rect[2]*t),l=Math.round(i.rect[3]*e),c=n.getRenderTarget();if(c?(c.viewport.set(r,a,o,l),c.scissor.set(r,a,o,l),c.scissorTest=!0,n.setRenderTarget(c)):(n.setViewport(r,a,o,l),n.setScissor(r,a,o,l)),i.cam.aspect!==o/l&&(i.cam.aspect=o/l),i.cam.updateProjectionMatrix(),this.world.sky.position.copy(i.cam.position),this.std){let p=this.views.length<=(this.q==="yuksek"?2:1);this.sun.castShadow!==p&&(this.sun.castShadow=p);let x=new q(0,0,-1).applyQuaternion(i.cam.quaternion);x.y=0,x.normalize().multiplyScalar(this.shK*.62);let g=2*this.shK/this.sun.shadow.mapSize.x,m=this.sun.target.position;m.copy(i.cam.position).add(x),m.x=Math.round(m.x/g/8)*g*8,m.y=Math.round(m.y*2)/2,m.z=Math.round(m.z/g/8)*g*8,this.sun.position.copy(m).addScaledVector(this.sd,210),this.sun.target.updateMatrixWorld()}for(let p of this.cars)for(let x of p.lv)for(let g of x.children)g.name==="glass"&&(g.visible=!(i.mode===3&&this.cars[i.own]===p));let u=i.own!==void 0&&this.cars[i.own],f=u&&i.mode===4&&u.g.visible;f&&this.hideCars([i.own],!0);let h=this.views.length>2?8:this.q==="yuksek"?15:10;for(let p of this.cars)p.lod.levels[1].distance=this.q==="dusuk"?u===p&&this.views.length===1?14:7:h;this.sp.m.material.uniforms.me.value=i.own===void 0?-1:i.own,this.lines.visible=(i.sp||0)>.02,this.lines.material.uniforms.a.value=i.sp||0,this.lines.material.uniforms.c.value.set(i.spc||"#ffffff"),this.sp.m.material.uniformsNeedUpdate=!0,n.clear();let d=[];if(i.own!==void 0&&!(i.mode>1)&&!i.back){let p=i.cam.position,x=this.cars[i.own].g,g=i.camH||0,m=Math.sin(g),v=Math.cos(g);this.cars.forEach((_,M)=>{if(M===i.own||!_.g.visible)return;let E=_.g.position.x-p.x,T=_.g.position.z-p.z,b=E*m+T*v,y=Math.abs(-E*v+T*m);b>-4&&b<4.3&&y<2.1&&d.push(M)}),d.length&&this.hideCars(d,!0)}{let p=this.q==="orta"&&this.views.length===1;n.shadowMap.autoUpdate=!p,p&&(this.sf=(this.sf||0)+1)%2&&(n.shadowMap.needsUpdate=!0)}n.render(this.s,i.cam),d.length&&this.hideCars(d,!1),f&&this.hideCars([i.own],!1),c&&(c.scissorTest=!1,c.viewport.set(0,0,t,e),c.scissor.set(0,0,t,e))}n.setScissorTest(!1),n.getRenderTarget()||n.setViewport(0,0,t,e)}hideCars(t,e){let n=this.zero||(this.zero=new Me().makeScale(0,0,0)),i=this.sv=this.sv||{};for(let r of t){let a=this.cars[r];a.g.visible=!e;for(let o=0;o<a.wi.length;o+=2){let l=a.wi[o],c=a.wi[o+1],u=r*8+o;e?(i[u]=i[u]||new Me,l.getMatrixAt(c,i[u]),l.setMatrixAt(c,n)):l.setMatrixAt(c,i[u]),l.instanceMatrix.needsUpdate=!0}}}draw(t){if(this.views=t,this.cmp){this.r.info.autoReset=!1,this.r.info.reset();let e=this.fin.u,n=t.length===1&&t[0].sp||0;e.b.value=Math.min(1,n*.9),e.vg.value=t.length===1?1:0,e.tm.value=this.time%1,this.cmp.render()}else this.drawViews(this.W,this.H)}},ef=["Yak\u0131n takip","Uzak takip","Kaput","\u0130\xE7eriden","Tampon"],Fc=class{constructor(){this.cam=new mn(60,1.7,.3,2600),this.h=null,this.sh=0,this.look=new q,this.dip=0,this.dv=0,this.n=0,this.e=new oi(0,0,0,"YXZ"),this.pp=new q,this.lk=0}kick(t){this.sh=Math.min(1.2,this.sh+t)}land(t){this.dv-=Math.min(9,t*.45),t>11&&this.kick(Math.min(.5,(t-9)*.045))}update(t,e,n={}){let i=n.mode|0,r=Math.atan2(t.vl||0,Math.max(10,Math.abs(t.v)));(this.h===null||n.snap)&&(this.h=t.h,this.y=t.y,this.v=t.v,this.sd=0,this.nz=0,this.ph=t.h,this.yr=0);let a=t.h-r*.35-this.h;a=Math.atan2(Math.sin(a),Math.cos(a)),this.h+=a*(1-Math.exp(-e*(t.drift>.3?4.6:7)));let o=t.h-this.ph;o=Math.atan2(Math.sin(o),Math.cos(o)),this.ph=t.h,e>0&&(this.yr+=(o/e-this.yr)*(1-Math.exp(-e*3.6))),this.y+=(t.y-this.y)*(1-Math.exp(-e*(t.air?8:18))),this.v+=(t.v-this.v)*(1-Math.exp(-e*3.5)),this.sh*=Math.exp(-e*6);let l=t.nitro>0?1:t.bo?.6:0;this.nz+=(l-this.nz)*(1-Math.exp(-e*4)),this.dv+=(-120*this.dip-14*this.dv)*e,this.dip+=this.dv*e,this.n+=e*29;let c=Math.min(1.3,Math.max(0,this.v)/62),u=this.sh*this.sh*.42,f=x=>Math.sin(this.n*x)*Math.cos(this.n*x*.73+x)*u,h=n.geo,d=n.back?Math.PI:0,p;if(i<2||!h||t.dead>0){this.wr=(this.wr||0)+((t.dead>0?1:0)-(this.wr||0))*(1-Math.exp(-e*3));let x=i===1,g=h?Math.max(0,h.top-1.35)*.55:0,m=(x?7.9:5.5)+c*.55+this.nz*.45+g*1.6+this.wr*3.2+(h?Math.max(0,-h.zb-2.3)*.8:0),v=(x?2.75:1.95)+g+(t.air?.25:0)+this.wr*1.1,_=this.h+d,M=Math.sin(_),E=Math.cos(_),T=d?0:Math.max(-1.6,Math.min(1.6,-this.yr*1.8));this.cam.position.set(t.x-M*m+f(1.3),this.y+v+this.dip*.4+f(1.7),t.z-E*m+f(1.1)),this.look.set(t.x+M*8-E*T,this.y+(x?.9:1)+this.dip*.2,t.z+E*8+M*T),this.cam.near!==.3&&(this.cam.near=.3),this.cam.up.set(0,1,0),this.cam.lookAt(this.look),u>.01&&this.cam.rotateZ(f(.9)*.05),p=56+c*9+this.nz*7+(n.wide?4:0)}else{let x=i===2?h.hood:i===3?h.eye:h.front;this.e.set(t.pitch*(i===3?.85:1),t.h,-(t.roll||0)*(i===3?.7:1)),this.pp.set(x[0],x[1]+(t.sus||0)*.4+this.dip*.08,d&&i===4?h.back[0]-.1:x[2]).applyEuler(this.e),this.cam.position.set(t.x+this.pp.x+f(1.3)*.4,t.y+this.pp.y+f(1.7)*.4,t.z+this.pp.z+f(1.1)*.4),this.lk+=((d?0:-this.yr*.22-r*.3)-this.lk)*(1-Math.exp(-e*7)),this.e.set(-t.pitch*(i===3?.85:1)-.035,t.h+Math.PI+d+this.lk,(t.roll||0)*(i===3?.6:.85)),this.cam.quaternion.setFromEuler(this.e);let g=i===3?.05:.12;this.cam.near!==g&&(this.cam.near=g),p=(i===3?66:62)+c*8+this.nz*7}this.cam.fov+=(p-this.cam.fov)*(n.snap?1:1-Math.exp(-e*4.5)),this.sp=Math.max(0,c-.9)*.7+this.nz*.7}};function em(s,t,e){if(e.c===t.n)e.t==="hit"?s.kick(.4*Math.min(1.6,e.p)):e.t==="boom"?s.kick(1.2):e.t==="land"?s.land(e.p):e.t==="scrape"&&e.p>7&&s.kick(Math.min(.35,e.p*.014));else if((e.t==="boom"||e.t==="burst"&&e.k!=="atis")&&e.x!==void 0){let n=Math.hypot(e.x-t.x,e.z-t.z);n<22&&s.kick(.75*(1-n/22))}}var zc=class{constructor(){this.cam=new mn(40,1.7,.3,2600),this.t=0,this.mode=0,this.id=0,this.p=new q}update(t,e){this.t-=e;let n=t.cars[this.id];if(this.t<=0||!n||n.dead>0&&this.t<4){this.t=6,this.mode=(this.mode+1)%3;let r=[...t.cars].sort((c,u)=>c.pos-u.pos).filter(c=>!(c.dead>0)),a=r.filter(c=>c.human),o=a.length&&Math.random()<.7?a:r.slice(0,5);n=o[Math.random()*o.length|0]||t.cars[0],this.id=t.cars.indexOf(n);let l=Gt(n.s+75,Math.random()<.5?7:-7);this.p.set(l.x,l.y+K(1.2,5.5),l.z),this.a=K(-.5,.5)}let i=this.cam;if(this.mode===0){i.position.copy(this.p);let r=Math.hypot(n.x-this.p.x,n.z-this.p.z);i.fov=Math.max(16,Math.min(62,1100/Math.max(10,r))),i.lookAt(n.x,n.y+.8,n.z),r>120&&(this.t=0)}else if(this.mode===1){let r=n.h+Math.PI+this.a;i.position.set(n.x-Math.sin(r)*9,n.y+2.2,n.z-Math.cos(r)*9),i.fov=52,i.lookAt(n.x,n.y+.9,n.z)}else i.position.set(n.x-Math.sin(n.h)*15,n.y+8.5,n.z-Math.cos(n.h)*15),i.fov=56,i.lookAt(n.x+Math.sin(n.h)*10,n.y,n.z+Math.cos(n.h)*10)}},Oc=class{constructor(t){let e=this.r=new Ya({canvas:t,antialias:!0});e.setPixelRatio(Math.min(2,devicePixelRatio||1)),e.toneMapping=Hr,e.toneMappingExposure=.8,e.shadowMap.enabled=!0,e.shadowMap.type=Es,this.s=new is,this.s.background=new kt("#15171a"),this.s.fog=new _a("#15171a",11,24);let n=zu(e,Ec.sanayi,1024);this.s.environment=Ou(e,n,1).texture,this.s.environmentIntensity=.62;let i=new Fr("#fff1e0",2.6);i.position.set(4,7,3),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16}),i.shadow.bias=-6e-4,i.shadow.radius=5,this.s.add(i),this.cam=new mn(27,1.6,.1,60),this.hlm=new an({color:"#eef3f8"}),this.tl=new an({color:"#b3120f"}),this.a=.7,this.g=null;let r=new ae(new Ws(26,48),new Rn({color:"#2a2c2f",roughness:.42,metalness:.1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.s.add(r);let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,20,64,64,64);l.addColorStop(0,"#fff"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,128,128),this.ug=new ae(new qe(4,6.4),new an({map:new vi(a),blending:Pn,transparent:!0,depthWrite:!1})),this.ug.rotation.x=-Math.PI/2,this.ug.position.y=.01}set(t){let e=Cc(t.car),n=JSON.stringify(t)+e.has0;if(n===this.k)return;if(this.k=n,this.g){this.s.remove(this.g);for(let f of this.ms)f.dispose()}let i=Xu("yuksek",Tn[t.col],t.kap),r=ro("yuksek",null),a=e.has0?0:1,o=Ku(e,a,i,this.hlm,this.tl);this.ms=[i.paint,i.det,i.glass,r];let l=Vu[t.rim|0],c=l<0?e:Cc(l);for(let f=0;f<4;f++){let h=new ae(c.wh[a],r),d=f<2,p=f%2?1:-1,x=d?e.wr:e.wrr;h.rotation.order="YXZ",h.position.set(p*e.tr[d?0:1],x,e.wb[d?0:1]),h.scale.setScalar(x),h.rotation.y=(d?.3:0)+(p>0?0:Math.PI),h.castShadow=!0,o.add(h)}let u=no[t.neon|0][1];this.ug.visible=!!u,u&&this.ug.material.color.set(u==="oto"?Tn[t.col]:u).multiplyScalar(.4),o.add(this.ug),this.s.add(o),this.g=o}draw(t){let e=this.r.domElement,n=e.clientWidth,i=e.clientHeight;if(!n||!i||!this.g)return;(this.w!==n||this.h!==i)&&(this.w=n,this.h=i,this.r.setSize(n,i,!1),this.cam.aspect=n/i,this.cam.updateProjectionMatrix()),this.a+=t*.35;let r=Math.max(9,13.5/this.cam.aspect);this.cam.position.set(Math.sin(this.a)*r,1.9,Math.cos(this.a)*r),this.cam.lookAt(0,.62,0),this.r.render(this.s,this.cam)}};var nm=new URLSearchParams(location.search),im=window.VOLTAJ_AYAR||{},ao=nm.get("mq"),sm=ao?[ao]:im.mqtt||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],Qr=new TextEncoder,ty=new TextDecoder,Bc=s=>{let t=Qr.encode(s);return[t.length>>8,t.length&255,...t]},Gc=(s,t)=>{let e=t.length,n=[];do{let r=e&127;e>>=7,e&&(r|=128),n.push(r)}while(e);let i=new Uint8Array(1+n.length+t.length);return i[0]=s,i.set(n,1),i.set(t,1+n.length),i},ey=self.crypto&&crypto.subtle,Vc=class{constructor(t){this.q=Promise.resolve(),this.last=0,this.ready=ey?(async()=>{let e=await crypto.subtle.importKey("raw",Qr.encode(t),"PBKDF2",!1,["deriveBits"]),n=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:Qr.encode("voltaj-v2"),iterations:6e4,hash:"SHA-256"},e,384));this.topic="voltaj/v2/"+[...n.slice(0,16)].map(i=>i.toString(16).padStart(2,"0")).join(""),this.k=await crypto.subtle.importKey("raw",n.slice(16),"AES-GCM",!1,["encrypt","decrypt"])})():Promise.reject(Error("https")),this.ready.catch(()=>{})}seal(t,e,n){t=Object.assign({},t,{_n:this.last=Math.max(this.last+1,Date.now())}),this.q=this.q.then(async()=>{let i=crypto.getRandomValues(new Uint8Array(12)),r=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:i,additionalData:Qr.encode(e)},this.k,Qr.encode(JSON.stringify(t)))),a=new Uint8Array(12+r.length);a.set(i),a.set(r,12),n(a)}).catch(()=>{})}async open(t,e){if(t.length<29||t.length>6e4)return null;try{return JSON.parse(ty.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12),additionalData:Qr.encode(e)},this.k,t.slice(12))))}catch{return null}}},Hc=class{constructor(t,e,n,i){this.url=t,this.topics=e,this.on=n,this.up=i,this.ok=!1,this.dead=!1,this.open()}open(){if(this.dead)return;let t;try{t=this.w=new WebSocket(this.url,"mqtt")}catch{return}t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>t.send(Gc(16,[...Bc("MQTT"),4,2,0,40,...Bc("vj"+Math.random().toString(36).slice(2,12))])),t.onmessage=e=>{let n=new Uint8Array(e.data),i=new Uint8Array(this.buf.length+n.length);i.set(this.buf),i.set(n,this.buf.length),this.buf=i,this.read()},t.onclose=()=>{this.ok=!1,clearInterval(this.pi),this.up&&this.up(!1),this.dead||setTimeout(()=>this.open(),2500)}}read(){for(;;){let t=this.buf;if(t.length<2)return;let e=1,n=0,i=0,r;do{if(e>=t.length)return;r=t[e++],n|=(r&127)<<i,i+=7}while(r&128);if(t.length<e+n)return;let a=t[0]>>4,o=t.slice(e,e+n);if(this.buf=t.slice(e+n),a===2){if(o[1]!==0)continue;let l=[0,1];for(let c of this.topics)l.push(...Bc(c),0);this.w.send(Gc(130,l)),this.pi=setInterval(()=>{try{this.w.send(Gc(192,[]))}catch{}},25e3)}else if(a===9)this.ok=!0,this.up&&this.up(!0);else if(a===3){let l=o[0]<<8|o[1];this.on(o.slice(2+l),this)}}}pub(t,e){if(!this.ok||this.w.readyState!==1)return;let n=Bc(t),i=new Uint8Array(n.length+e.length);i.set(n),i.set(e,n.length),this.w.send(Gc(48,i))}close(){this.dead=!0;try{this.w.close()}catch{}}},rm={iceServers:im.ice||[{urls:"stun:stun.l.google.com:19302"}]},am=typeof RTCPeerConnection<"u"&&!nm.has("nortc"),om=s=>new Promise(t=>{if(s.iceGatheringState==="complete")return t();let e=setTimeout(t,1800);s.addEventListener("icegatheringstatechange",()=>{s.iceGatheringState==="complete"&&(clearTimeout(e),t())})}),Wc=class{constructor(t,e){this.h=e,this.c=new Map,this.m=[],this.box=new Vc(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=sm.map(n=>new Hc(n,[this.T+"/h"],(i,r)=>this.box.open(i,"h").then(a=>a&&this.recv(a,r)),()=>e.status(this.m.filter(i=>i.ok).length)))},()=>e.status(-1)),setInterval(()=>{let n=Date.now();for(let i of this.c.values())i.q=0,i.on&&n-i.last>4500&&(i.on=!1,e.leave(i))},700)}recv(t,e){if(typeof t._i!="string"||t._i.length>24||typeof t._k!="string")return;let n=this.c.get(t._i);if(!n){if(t.t!=="hi"||this.c.size>60)return;n={id:t._i,key:t._k,on:!1,n:0,q:0},this.c.set(t._i,n)}if(!(n.key!==t._k||!(t._n>n.n))){if(n.n=t._n,n.m=e,t.t==="offer")return this.answer(n,t.sdp);this.msg(n,t)}}msg(t,e){if(!(++t.q>140)){if(t.last=Date.now(),e.t==="hi"){if(t.w&&e._w!==t.w){if(this.relay(t,{t:"baska",w:e._w}),t.r)try{t.r.send(JSON.stringify({t:"baska",w:e._w}))}catch{}t.pc&&(t.pc.close(),t.pc=t.r=t.f=null)}t.w=e._w}else if(e._w&&t.w!==e._w)return;if(e.t==="p"){if(this.send(t,{t:"q",k:e.p}),t.on||!t.known)return;t.on=!0,this.h.back(t);return}e.t==="hi"&&(t.on=!0,t.known=!0),this.h.msg(t,e)}}async answer(t,e){if(!(!am||typeof e!="string"))try{t.pc&&t.pc.close();let n=t.pc=new RTCPeerConnection(rm);n.ondatachannel=i=>{let r=i.channel;r.label!=="r"&&r.label!=="f"||(t[r.label]=r,r.onmessage=a=>{try{this.msg(t,JSON.parse(a.data))}catch{}},r.onclose=()=>{t[r.label]===r&&(t[r.label]=null)})},await n.setRemoteDescription({type:"offer",sdp:e}),await n.setLocalDescription(await n.createAnswer()),await om(n),this.relay(t,{t:"ans",sdp:n.localDescription.sdp})}catch{}}relay(t,e){this.box.seal(e,t.id,n=>t.m&&t.m.pub(this.T+"/p/"+t.id,n))}direct(t){return!!(t.r&&t.r.readyState==="open")}send(t,e,n){let i=n?t.f:t.r;if(i&&i.readyState==="open"){if(n&&i.bufferedAmount>6e4)return;try{i.send(JSON.stringify(e))}catch{}}else n||this.relay(t,e)}},oo=class{constructor(t,e,n,i){this.id=e,this.key=n,this.h=i,this.last=0,this.ping=0,this.m=[],this.n=0,this.w=Math.random().toString(36).slice(2,9),this.box=new Vc(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=sm.map(r=>new Hc(r,[this.T+"/p/"+e],(a,o)=>this.box.open(a,e).then(l=>{!l||!(l._n>this.n)||(this.n=l._n,!this.use&&l.t!=="q"&&(this.use=o),this.on(l))}),a=>{a&&i.up()}))},()=>i.fail()),this.iv=setInterval(()=>{!this.joined||this.off||(this.k=(this.k||0)+1,this.kt=performance.now(),this.send({t:"p",p:this.k}),Date.now()-this.last>4e3&&(this.use=null,i.lost()))},1e3)}stop(){this.off=!0,clearInterval(this.iv),this.pc&&this.pc.close();for(let t of this.m)t.close()}on(t){if(!this.off){if(this.last=Date.now(),t.t==="q"){t.k===this.k&&(this.ping=performance.now()-this.kt);return}if(t.t==="baska"){t.w!==this.w&&(this.stop(),this.h.other());return}if(t.t==="ans"){this.pc&&this.pc.signalingState==="have-local-offer"&&this.pc.setRemoteDescription({type:"answer",sdp:t.sdp}).catch(()=>{});return}this.h.msg(t)}}get direct(){return!!(this.r&&this.r.readyState==="open")}async rtc(){if(!(!am||this.direct||this.busy||this.off)){this.busy=!0;try{this.pc&&this.pc.close();let t=this.pc=new RTCPeerConnection(rm),e=t.createDataChannel("f",{ordered:!1,maxRetransmits:0}),n=t.createDataChannel("r");e.onmessage=n.onmessage=i=>{try{this.on(JSON.parse(i.data))}catch{}},n.onopen=()=>{this.r=n,this.f=e,this.tries=0,this.h.direct(!0)},n.onclose=()=>{this.r===n&&(this.r=this.f=null,this.h.direct(!1),setTimeout(()=>this.rtc(),1200))},await t.setLocalDescription(await t.createOffer()),await om(t),this.relay({t:"offer",sdp:t.localDescription.sdp})}catch{}setTimeout(()=>{this.busy=!1,!this.direct&&(this.tries=(this.tries||0)+1)<4&&this.rtc()},7e3)}}relay(t){this.box.seal(Object.assign({},t,{_i:this.id,_k:this.key,_w:this.w}),"h",e=>{if(this.use)this.use.pub(this.T+"/h",e);else for(let n of this.m)n.pub(this.T+"/h",e)})}send(t,e){let n=e?this.f||this.r:this.r;n&&n.readyState==="open"?n.send(JSON.stringify(t.t==="hi"?Object.assign({_w:this.w},t):t)):this.relay(t)}};var Hi=(s,t,e)=>s<t?t:s>e?e:s,ta=[1100,2e3,3200,4700,6400,8200],lm=[0,1,2,3,0,0,2,3,3,2,0,1],qc=[0,15,25,35.5,47,59,96],Xc=class{constructor(){this.on=!0,this.eng=[],this.v={motor:.6,efekt:.8},this.B=null,this.last={}}get kapali(){return!this.x||this.x.state!=="running"}uyan(){if(this.x&&this.x.state!=="running"&&this.x.state!=="closed")try{let t=this.x.resume();t&&t.catch&&t.catch(()=>{})}catch{}}start(){if(this.x){this.uyan();return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-16,this.out.ratio.value=5,this.g=e.createGain(),this.g.gain.value=this.on?.85:0,this.out.connect(this.g),this.g.connect(e.destination),this.mo=e.createGain(),this.fx=e.createGain(),this.mo.connect(this.out),this.fx.connect(this.out),this.vol(),e.resume&&e.resume(),Wp().then(n=>{let i=new DataView(n),r=i.getUint32(0,!0),a=i.getUint32(4,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,r))),l=8+r;this.B={};for(let c of o){let u=new Int16Array(n,l+c.o*2,c.n),f=e.createBuffer(1,c.n,a),h=f.getChannelData(0);for(let d=0;d<c.n;d++)h[d]=u[d]/32768;this.B[c.k]=f}}).catch(()=>{})}vol(t,e){t!==void 0&&(this.v.motor=t),e!==void 0&&(this.v.efekt=e),this.x&&(this.mo.gain.value=this.v.motor*this.v.motor*1.5,this.fx.gain.value=this.v.efekt*this.v.efekt*1.35)}mute(t){this.on=!t,this.x&&(this.g.gain.value=t?0:.85)}loop(t,e){let n=this.x,i=n.createBufferSource(),r=n.createGain();return i.buffer=this.B[t],i.loop=!0,r.gain.value=0,i.connect(r),r.connect(e),i.start(0,Math.random()*i.buffer.duration*.9),{s:i,g:r}}play(t,e=1,n=1,i=0,r=0){if(!this.B||!this.B[t]||e<.02)return;let a=this.x,o=a.currentTime;if(this.last[t]&&o-this.last[t]<.045)return;this.last[t]=o;let l=a.createBufferSource(),c=a.createGain();l.buffer=this.B[t],l.playbackRate.value=n*(.96+Math.random()*.08),c.gain.value=Math.min(1,e);let u=l;if(r){let f=a.createBiquadFilter();f.type="lowpass",f.frequency.value=r,u.connect(f),u=f}if(i&&a.createStereoPanner){let f=a.createStereoPanner();f.pan.value=Hi(i,-.8,.8),u.connect(f),u=f}u.connect(c),c.connect(this.fx),l.start()}mk(t){let e=this.x,n=lm[t.car||0],i=e.createBiquadFilter(),r=e.createGain();return i.type="lowpass",i.frequency.value=900,i.Q.value=.3,r.gain.value=0,i.connect(r),r.connect(this.mo),{t:n,f:i,g:r,L:ta.map(o=>this.loop("e"+n+"_"+o,i)),sk:this.loop("lastik",this.fx),wi:this.loop("ruzgar",this.fx),ro:this.loop("yol",this.fx),rpm:1100,gear:1,cut:0,ld:0}}kill(t){for(let e of[...t.L,t.sk,t.wi,t.ro]){try{e.s.stop()}catch{}e.g.disconnect()}t.g.disconnect()}engines(t,e=1){if(!this.x||!this.B)return;let n=this.x.currentTime,i=Hi(n-(this.te||n),0,.1);for(this.te=n;this.eng.length>t.length;)this.kill(this.eng.pop());t.forEach((r,a)=>{let o=this.eng[a];(!o||o.t!==lm[r.car||0])&&(o&&this.kill(o),o=this.eng[a]=this.mk(r)),isFinite(o.rpm)||(o.rpm=1100);let l=e/Math.sqrt(t.length),c=Math.max(0,Math.abs(r.v)||0),u=r.dead>0||r.dead===8||!isFinite(r.v),f=o.t===3?8300:o.t===0?7400:6300;!u&&!r.air&&(c>qc[o.gear]*1&&o.gear<6?(o.gear++,o.cut=.13,this.play("vites",.16*l)):o.gear>1&&c<qc[o.gear-1]*.86&&o.gear--);let h=qc[o.gear-1]*.52,d=Hi((c-h)/(qc[o.gear]-h),0,1),p=(r.in&&r.in.g||r.bo||r.nitro>0)&&!(r.in&&r.in.b&&!(r.drift>.3))?1:0,x=1050+(f-1050)*(.24+.76*d)*(o.gear===1?Hi(c/7+.3,.3,1):1);r.air&&p&&(x=f*.97),r.drift>.3&&(x=Math.min(f,x*1.08)),c<1.5&&(x=p?2600:1050),o.cut=Math.max(0,o.cut-i),o.rpm+=(x-o.rpm)*(1-Math.exp(-i*(o.cut>0?22:10))),o.ld+=((o.cut>0?.15:p?1:.28)-o.ld)*(1-Math.exp(-i*14));let g=Hi(o.rpm,900,9e3),m=0;for(;m<4&&g>ta[m+1];)m++;let v=Hi((g-ta[m])/(ta[m+1]-ta[m]),0,1);o.L.forEach((M,E)=>{M.s.playbackRate.setTargetAtTime(Hi(g/ta[E],.45,2.2),n,.02),M.g.gain.setTargetAtTime(E===m?Math.cos(v*1.5708):E===m+1?Math.sin(v*1.5708):0,n,.03)}),o.f.frequency.setTargetAtTime((520+g*.36)*(.55+.75*o.ld),n,.04),o.g.gain.setTargetAtTime(u?0:(.13+.27*o.ld+.06*g/8e3)*l*(r.car===8?.3:1),n,.05);let _=r.drift>.3&&!r.air?Hi(Math.abs(r.vl||0)/17,0,1):r.in&&r.in.b&&c>18&&!r.air?.35:!r.air&&Math.abs(r.vl||0)>3.4?.16:0;o.sk.g.gain.setTargetAtTime(u?0:_*.17*l,n,.07),o.sk.s.playbackRate.setTargetAtTime(.82+_*.16+c/600,n,.08),o.wi.g.gain.setTargetAtTime(u?0:Math.pow(c/65,2)*.13*l*(r.bo||r.nitro>0?1.5:1),n,.1),o.wi.s.playbackRate.setTargetAtTime(.7+c/110,n,.1),o.ro.g.gain.setTargetAtTime(u||r.air?0:Hi(c/60,0,1)*.13*l,n,.05),o.ro.s.playbackRate.setTargetAtTime(.6+c/90,n,.1)})}events(t,e){if(!this.x||!this.B)return;let n=0;for(let i of t){let r=e(i),a=(l,c,u,f)=>this.play(l,c*r*r,u,0,f||(r<.55?1400+r*5e3:0)),o=r>.9;if(i.t==="beep"?this.play("say",.5):i.t==="go"&&this.play("basla",.6),i.t==="kill"&&o&&this.play("al",.5,.7),!(r<.12))switch(i.t){case"boom":a("patla",1),a("patla2",.55,.62),this.play("carp",.5*r*r,.7,0,r<.55?1800:0),setTimeout(()=>{a("kirik",.32,.9),a("carp2",.35,.75)},190),setTimeout(()=>a("carp",.3,.62),620);break;case"burst":i.k==="varil"?a("varil",.9):i.k==="atis"?a("carp2",.4,1.3):a("patla2",.8);break;case"wave":a("dalga",.7);break;case"hit":a(i.p>1.2?"carp":"carp2",.6,i.p>1.2?.85:1),i.p>1.2&&a("kirik",.22,1.1);break;case"scrape":n++<2&&(i.p>9?(a("carp",Math.min(.7,i.p*.03),1.05-Math.min(.35,i.p*.012)),i.p>16&&a("kirik",Math.min(.3,i.p*.011),1.05),a("surt",Math.min(.3,i.p*.014),.8)):a("surt",Math.min(.28,.05+i.p*.02)));break;case"pick":o&&this.play("al",.35);break;case"use":({nitro:()=>a("nitro",.65),gudum:()=>a("fuze",.6),atis:()=>a("atis",.5),kalkan:()=>a("kalkan",.45),tamir:()=>a("tamir",.45),mayin:()=>a("mayin",.5),simsek:()=>a("mayin",.3)}[i.k]||(()=>{}))();break;case"bolt":a("simsek",.75);break;case"zap":a("carp2",.4,1.4);break;case"block":a("kalkan",.4,1.3);break;case"sbreak":i.q||a("kirik",.55);break;case"land":i.p>4&&a("inis",Math.min(.6,i.p*.035));break;case"fall":a("patla2",.5,.6);break;case"near":case"dodge":o&&this.play("gec",.5);break;case"jumpok":break;case"lock":o&&this.play("kilit",.4);break;case"lap":o&&this.play("tur",.4);break;case"fin":o&&this.play("bitis",.6);break;case"cyc":o&&this.play("kilit",.22,1.3)}}}alarm(t){if(!this.x||!this.B)return;let e=this.x.currentTime;t<150&&e>(this.al||0)&&(this.al=e+Hi(t/110,.16,.7),this.play("uyari",.3,t<30?1.25:1))}ambient(t,e){if(!this.x||!this.B)return;let n=this.x.currentTime;if(!this.am){this.am={};for(let i of["deniz","sehir"])this.am[i]=this.loop(i,this.fx)}this.am.deniz.g.gain.setTargetAtTime(t==="sahil"?.09*e:0,n,.8),this.am.sehir.g.gain.setTargetAtTime(t==="sahil"?0:.07*e,n,.8)}};var wt=(s,t,...e)=>{let n=document.createElement(s);t&&(n.className=t);for(let i of e)i!=null&&n.append(i);return n},Ue=(s,t)=>{t=String(t),s._v!==t&&(s._v=t,s.textContent=t)},jc=s=>(s=Math.max(0,s),Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0")+"."+Math.floor(s*10%10)),lo=class{constructor(t=300){let e=1e9,n=-1e9,i=1e9,r=-1e9;for(let d=0;d<he;d++)e=Math.min(e,je[d]),n=Math.max(n,je[d]),i=Math.min(i,Ye[d]),r=Math.max(r,Ye[d]);e-=20,n+=20,i-=20,r+=20,this.x0=e,this.z0=i,this.c=wt("canvas","map");let a=this.k=(t-28)/(n-e);this.c.width=t,this.c.height=Math.round((r-i)*a+28);let o=this.b=document.createElement("canvas");o.width=t,o.height=this.c.height;let l=o.getContext("2d");l.lineJoin="round";let c=()=>{l.beginPath();for(let d=0;d<=he;d+=4){let[p,x]=this.p(je[d%he],Ye[d%he]);d?l.lineTo(p,x):l.moveTo(p,x)}l.closePath()};c(),l.strokeStyle="rgba(14,16,18,.7)",l.lineWidth=12,l.stroke(),c(),l.strokeStyle="#eceef0",l.lineWidth=5,l.stroke(),l.lineWidth=3,l.strokeStyle="#e3bb4f",l.beginPath();let u=0;for(let d=0;d<he;d+=2){let p=Kn[d];if(p!==p||Math.abs(p)<9){u=0;continue}let[x,g]=this.p(je[d]-wn[d]*p,Ye[d]+Sn[d]*p);u++?l.lineTo(x,g):l.moveTo(x,g)}l.stroke();let[f,h]=this.p(je[0],Ye[0]);l.fillStyle="#c8371f",l.fillRect(f-2.5,h-10,5,20)}p(t,e){return[this.c.width-14-(t-this.x0)*this.k,this.c.height-14-(e-this.z0)*this.k]}draw(t,e){let n=this.c.getContext("2d");n.clearRect(0,0,this.c.width,this.c.height),n.drawImage(this.b,0,0);let i=(r,a,o)=>{let[l,c]=this.p(r.x,r.z);n.beginPath(),n.arc(l,c,a,0,7),n.fillStyle=o,n.fill()};for(let r of t)r!==e&&!r.human&&i(r,4.5,Tn[r.col]);for(let r of t)r!==e&&r.human&&(i(r,8,"#fff"),i(r,6,Tn[r.col]));e&&(i(e,10,"#fff"),i(e,7,Tn[e.col]))}},Kc=class{constructor(t={}){let e=this.e={};e.pos=wt("b"),e.of=wt("i"),e.lap=wt("span"),e.time=wt("span"),e.sp=wt("b"),e.hp=wt("i"),e.bo=wt("i"),e.pts=wt("em"),e.sl=[0,1,2].map(()=>wt("div","slot")),e.sl.forEach(n=>{n.im=wt("img"),n.n=wt("u"),n.append(n.im,n.n)}),e.msg=wt("div","msg"),e.warn=wt("div","warn"),e.fl=wt("div","flash"),e.feed=wt("div","feed"),this.map=new lo(t.map||300),this.el=wt("div","hud",e.fl,wt("div","place",e.pos,e.of),wt("div","laps",e.lap,e.time,e.pts),wt("div","slots",...e.sl),wt("div","spd",wt("div","hpb",e.hp),wt("div","hpb bob",e.bo),wt("div","kmh",e.sp,wt("small","","km/s"))),wt("div","mapw",this.map.c),e.feed,e.warn,e.msg,t.name?wt("div","who",t.name):null),t.name&&(this.el.querySelector(".who").style.borderColor=t.col),this.k=0}say(t,e,n=1.4){let i=this.e.msg;i.textContent=t,i.style.color=e||"#fff",i.className="msg",i.offsetWidth,i.className="msg on",this.mt=performance.now()+n*1e3}flash(t){let e=this.e.fl;e.style.boxShadow=`inset 0 0 5em ${t}`,e.className="flash",e.offsetWidth,e.className="flash on"}feed(t,e,n){let i=this.e.feed,r=i.firstChild;if(r&&r._t===t&&performance.now()-r._a<1500){r._n++,r._p+=e,r.lastChild.textContent=(r._n>1?" \xD7"+r._n:"")+(r._p?"  +"+r._p:""),r._a=performance.now();return}let a=wt("div","",wt("b","",t),wt("span","",e?"  +"+e:""));for(a._t=t,a._n=1,a._p=e,a._a=performance.now(),a.style.color=n||"#fff",i.insertBefore(a,i.firstChild);i.children.length>3;)i.removeChild(i.lastChild)}upd(t,e,n){let i=this.e;Ue(i.pos,t.pos),Ue(i.of,"/"+n),Ue(i.lap,t.done?"B\u0130TT\u0130":"TUR "+Math.min(e.laps,Math.max(1,t.lap+1))+"/"+e.laps),Ue(i.time,jc(typeof t.done=="number"&&t.done>1?t.done:e.t)),Ue(i.sp,Math.round(Math.abs(t.v)*3.6)),Ue(i.pts,t.pts+" puan");let r=Math.round(100*Math.max(0,t.hp/Ze[t.car].hp));i.hp._w!==r&&(i.hp._w=r,i.hp.style.width=r+"%",i.hp.style.background=r<30?"#c9382c":r<60?"#dba04a":"#8fd6a5");let a=Math.round(t.boost);i.bo._w!==a&&(i.bo._w=a,i.bo.style.width=a+"%");let o=t.bo?"#fff":"#58a6cf";i.bo._c!==o&&(i.bo._c=o,i.bo.style.background=o),(t.slots||[]).concat([null,null,null]).slice(0,3).forEach((f,h)=>{let d=i.sl[h],p=f?f.t+f.n:"";d._k!==p&&(d._k=p,d.className="slot"+(f?" on":""),f?(d.im.src=tm(f.t),d.style.color=Jn[f.t].col,d.n.textContent=f.t==="atis"?f.n:""):d.n.textContent="")});let l=t.warn?"G\xDCD\xDCM "+Math.round(t.warnD)+" m \xB7 KA\xC7":t.mineD<45?"MAYIN "+Math.round(t.mineD)+" m":"",c=l?"warn on"+(t.warn?"":" my"):"warn";i.warn.className!==c&&(i.warn.className=c),l&&Ue(i.warn,l),this.mt&&performance.now()>this.mt&&(this.mt=0,i.msg.className="msg");let u=i.feed;for(let f of[...u.children])performance.now()-f._a>1900&&u.removeChild(f);this.k++%4===0&&this.map.draw(e.cars,t)}ev(t,e,n){for(let i of t)i.t==="beep"?this.say(i.n,"#fff",.9):i.t==="go"&&this.say("BAS GAZA!","#8fd6a5",1.2),i.t==="hit"&&i.o===e.n&&this.feed("\u0130sabet",0,"#e9edf0"),i.c===e.n&&(i.t==="lap"?this.say(i.n>=n?"SON TUR":"TUR "+i.n,"#fff"):i.t==="fin"?this.say(e.pos+". B\u0130T\u0130RD\u0130N","#e3bb4f",5):i.t==="hit"?this.flash("#c22f26"):i.t==="boom"?this.say("PAR\xC7ALANDIN","#e0604a",1.8):i.t==="fall"?this.say("D\xDC\u015ET\xDCN","#e0604a",1.4):i.t==="kill"?this.feed("Rakip par\xE7aland\u0131",300,"#e0935a"):i.t==="block"?this.flash("#8fcfe0"):i.t==="sbreak"&&!i.q?this.feed("Kalkan k\u0131r\u0131ld\u0131",0,"#8fcfe0"):i.t==="near"?this.feed("Yak\u0131n ge\xE7i\u015F",i.n,"#e3bb4f"):i.t==="drift"?this.feed("Drift",i.n,"#d9c7a0"):i.t==="jumpok"?this.feed(i.k?"Temiz ini\u015F":"U\xE7u\u015F",i.n,"#a9cbd8"):i.t==="dodge"&&this.feed("G\xFCd\xFCmden ka\xE7t\u0131n",100,"#8fd6a5"))}};var ny=[["H\u0131z",s=>(s.top-58)/10],["\u0130vme",s=>(s.acc-19)/15],["Yol tutu\u015F",s=>(s.grip-36)/23],["Z\u0131rh",s=>s.hp/330],["Drift",s=>s.dr/1.65]],Yc=class{constructor(t,e,n,i){this.o=e,this.xp=n,this.on=i;let r=this.cv=wt("canvas","gcv");r.setAttribute("aria-label","Se\xE7ili ara\xE7"),this.nm=wt("b","gn"),this.tg=wt("span","gt"),this.kl=wt("p","gk");let a=(c,u,f)=>{let h=wt("button","",c);return h.type="button",h.setAttribute("aria-label",f),h.onclick=u,h};this.cm=wt("div","gst"),this.list=wt("div","gl",...Ze.map((c,u)=>{let f=wt("button","gc",wt("b","",c.name),wt("span","",c.tag));return f.type="button",f.onclick=()=>this.pick(u),f}));let o=(c,u,f)=>wt("div","gr",wt("small","",f),wt("div","gsw",...u.map((h,d)=>{let p=wt("button");return p.type="button",p._k=c,p._i=d,p.style.background=h==="oto"?"linear-gradient(135deg,#a3161c,#12427e)":h||"#3a4046",p.setAttribute("aria-label",f+" "+(d+1)),p.onclick=()=>{this.o[c]=d,this.draw(1)},p}))),l=(c,u,f)=>{let h=wt("b"),d=wt("div","gr gop",wt("small","",f),wt("div","",a("\u2039",()=>p(-1),"\xD6nceki "+f),h,a("\u203A",()=>p(1),"Sonraki "+f))),p=x=>{this.o[c]=(this.o[c]+x+u.length)%u.length,this.draw(1)};return d._u=()=>{h.textContent=u[this.o[c]]},d};this.ops=[l("kap",Up,"Kaplama"),l("rim",Np,"Jant")],this.sws=[o("col",Tn.slice(0,10),"Renk"),o("neon",no.map(c=>c[1]),"Neon"),o("nit",vc.map(c=>c[1]),"Nitro")],t.replaceChildren(wt("div","gv",r,wt("div","gh",this.nm,this.tg),a("\u2039",()=>this.nav(-1),"\xD6nceki ara\xE7"),a("\u203A",()=>this.nav(1),"Sonraki ara\xE7")),this.kl,this.cm,this.list,...this.sws,...this.ops),t.querySelectorAll(".gv>button")[0].className="gp",t.querySelectorAll(".gv>button")[1].className="gp r",this.see=e.car,this.draw()}open(t){return this.xp()>=Ze[t].xp}nav(t){this.pick((this.see+t+Ze.length)%Ze.length)}pick(t){this.see=t,this.open(t)?(this.o.car=t,this.draw(1)):this.draw()}draw(t){let e=Ze[this.see],n=Ze[this.o.car],i=this.open(this.see);this.nm.textContent=e.name,this.tg.textContent=e.tag,this.kl.textContent=i?"":`Kilitli: ${e.xp.toLocaleString("tr")} puanda a\xE7\u0131l\u0131r. \u015Eu an ${this.xp().toLocaleString("tr")} puan\u0131n var.`,this.cm.replaceChildren(...ny.map(([r,a])=>{let o=Math.max(.04,Math.min(1,a(e))),l=Math.max(.04,Math.min(1,a(n))),c=wt("u"),u=wt("i");return c.style.width=o*100+"%",u.style.left=l*100+"%",wt("div","",wt("small","",r),wt("p","",c,this.see!==this.o.car?u:null))})),[...this.list.children].forEach((r,a)=>{r.className="gc"+(a===this.see?" on":"")+(this.open(a)?"":" kl")});for(let r of this.sws)for(let a of r.lastChild.children)a.classList.toggle("on",this.o[a._k]===a._i);for(let r of this.ops)r._u();t===1&&this.on(this.o)}async start(){if(this.raf||this.go)return;this.go=1;try{if(await Sc(!1),!this.go)return;this.sr||(this.sr=new Oc(this.cv)),Sc(!0).catch(()=>{})}catch{this.cv.style.display="none",this.go=0;return}if(this.go=0,this.raf)return;let t=performance.now(),e=n=>{this.raf=requestAnimationFrame(e),this.sr.set({...this.o,car:this.see}),this.sr.draw(Math.min(.1,(n-t)/1e3)),t=n};this.raf=requestAnimationFrame(e)}stop(){this.go=0,cancelAnimationFrame(this.raf),this.raf=0}},Wi=s=>({car:Math.max(0,Math.min(Ze.length-1,s.car|0)),col:Math.max(0,Math.min(9,s.col|0)),rim:Math.max(0,Math.min(3,s.rim|0)),neon:Math.max(0,Math.min(6,s.neon|0)),kap:Math.max(0,Math.min(5,s.kap|0)),nit:Math.max(0,Math.min(3,s.nit|0))});var Ot=s=>document.getElementById(s),ra=new URLSearchParams(location.search),or=!!window.VOLTAJ_ONIZLEME,iy=/Tizen|Web0S|webOS|SMART-TV|SmartTV|Android TV|BRAVIA|AFT|VIDAA|Hisense|CrKey|GoogleTV|NetCast|HbbTV/i.test(navigator.userAgent),sy=/iPhone|iPad|Android.*Mobile/i.test(navigator.userAgent),Bn={get(s){try{return localStorage.getItem("voltaj."+s)}catch{return null}},set(s,t){try{localStorage.setItem("voltaj."+s,t)}catch{}}},$c="ABCDEFGHJKLMNPRSTUVYZ23456789",Gn="";try{Gn=sessionStorage.getItem("voltaj.oda")||""}catch{}if(Gn.length!==6){Gn="";let s=new Uint32Array(6);(self.crypto||{getRandomValues:t=>{for(let e=0;e<6;e++)t[e]=Math.random()*1e9}}).getRandomValues(s);for(let t of s)Gn+=$c[t%$c.length];try{sessionStorage.setItem("voltaj.oda",Gn)}catch{}}var Qt={pist:Math.max(0,Math.min(2,+(ra.get("pist")||Bn.get("pist")||0)))|0,bots:8,diff:"orta",laps:3,gfx:ra.get("gfx")||Bn.get("gfx")||"oto"},pf=()=>{let[s,t]=(Bn.get("autoq6")||"").split("|");return s&&Date.now()-t<1728e5?s:iy||sy?"orta":"yuksek"},ym=()=>Bn.set("autoq6",(Ti==="yuksek"?"orta":"dusuk")+"|"+Date.now()),nn,Ti,hi=1,fe=[],De=null,ge="lobi",Xi=[],Ki=[],er=[],Ai=new zc,Fe=new Xc,hf=0,yn={},uf=0,nf=0,sf=0,Zc=[],ji=0,Zn=[],ff=!1,Zt=null,$e=[];window.V={get aud(){return Fe},get sim(){return De},get players(){return fe},get mode(){return ge},cfg:Qt,get world(){return nn},get scale(){return hi},get quality(){return Ti},get G(){return Zt},get tvs(){return $e},get views(){return Xi}};function nr(){let s=Qt.gfx==="oto"?pf():Qt.gfx;if(nn&&s===Ti)return;Ti=s;let t=Ot("c"),e=wt("canvas");if(e.id="c",t.replaceWith(e),nn)try{nn.r.dispose(),nn.r.forceContextLoss()}catch{}hi=s==="yuksek"?1:s==="orta"?.85:.7;try{nn=new Uc(e,s)}catch(n){throw Ot("hata").style.display="flex",n}fo()}function fo(){let s=Math.min(devicePixelRatio||1,2),t=innerWidth*s,e=innerHeight*s,n=Math.min(1,1920/t,1080/e);nn&&nn.resize(t*n,e*n,hi),Ki.forEach(i=>mf(i))}addEventListener("resize",fo);var mf=s=>{let t=s.r;s.el.style.left=t[0]*100+"%",s.el.style.bottom=t[1]*100+"%",s.el.style.width=t[2]*100+"%",s.el.style.height=t[3]*100+"%",s.el.style.fontSize=Math.min(innerHeight*t[3],innerWidth*t[2]*.62)*(t[2]*t[3]<.3?.031:t[2]*t[3]<.6?.0285:.0245)+"px"},cm=()=>new URL("kol.html",location.href.split(/[?#]/)[0]).href+(ao?"?mq="+encodeURIComponent(ao)+(ra.has("nortc")?"&nortc":""):"")+"#"+(Zt&&Zt.n?Zt.room+"."+Zt.n:Gn);function Qc(){if(or)return;let s=Uf(0,"M");s.addData(cm()),s.make();let t=s.getModuleCount(),e=Ot("qr"),n=8;e.width=e.height=(t+4)*n;let i=e.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,e.width,e.height),i.fillStyle="#05060f";for(let r=0;r<t;r++)for(let a=0;a<t;a++)s.isDark(r,a)&&i.fillRect((a+2)*n,(r+2)*n,n,n);Ot("kod").textContent=Zt?Zt.room:Gn,Ot("adres").textContent=cm().replace(/^https?:\/\//,"").replace(/[?#].*/,"")}var _m=()=>{for(let s=0;s<10;s++)if(!fe.some(t=>t.col===s))return s;return 0},Yi=()=>fe.filter(s=>s.on),ry=s=>s===0||$e.some(t=>t.n===s&&t.c.on),ir=s=>Yi().filter(t=>t.tv===s),Mm=s=>!!s.c&&(s.tv<0||!!s.ph||!ry(s.tv)||ir(s.tv).length>4),po=()=>12-Math.max(1,Yi().length),rf=s=>s>4?"yay\u0131n g\xF6r\xFCnt\xFCs\xFC, herkes arabas\u0131n\u0131 telefonunda g\xF6r\xFCr":s===4||s===3?"d\xF6rde b\xF6l\xFCn\xFCr":s===2?"ikiye b\xF6l\xFCn\xFCr":s?"tam ekran":"yay\u0131n g\xF6r\xFCnt\xFCs\xFC";function hm(s,t){let e=s.some(n=>n[4]!==0);Ot("liste").replaceChildren(...s.map(n=>{let i=wt("i");return i.style.background=Tn[n[2]],wt("li",n[3]?"":"kop",i,wt("b","",n[0]),wt("span","",Ze[n[1]].name+(n[4]<0?" \xB7 telefon":e?" \xB7 TV "+(n[4]+1):"")))}));for(let n=s.length;n<t;n++)Ot("liste").append(wt("li","bos",wt("i"),wt("span","","Bo\u015F yer")))}var Sm=()=>fe.map(s=>[s.name,s.car,s.col,s.on?1:0,s.tv]);function um(s,t){Ue(Ot("v-bot"),t),Ue(Ot("v-zor"),{kolay:"Kolay",orta:"Orta",zor:"Zor"}[s.diff]),Ue(Ot("v-tur"),s.laps);for(let e in ui)document.querySelectorAll("[data-v="+e+"]").forEach(n=>Ue(n,ui[e]?ui[e]*10+"%":"Kapal\u0131"));Ue(Ot("v-pist"),Za[s.pist].name),Ue(Ot("pistb"),Za[s.pist].info),Ue(Ot("v-gfx"),{oto:"Otomatik",yuksek:"Y\xFCksek",orta:"Orta",dusuk:"D\xFC\u015F\xFCk"}[Qt.gfx])}function An(){for(let e of fe)e.car===void 0&&(e.car=0);if(Zt){um(Qt,Qt.bots),hm(Zt.pl||[],4);let e=(Zt.pl||[]).filter(n=>n[3]&&n[4]===Zt.n).length;Ue(Ot("say"),Zt.n?"TV "+(Zt.n+1):"Ba\u011Flan\u0131yor"),Ue(Ot("duzen"),Zt.n?"Bu TV: "+(e?e+" oyuncu, "+rf(e):"hen\xFCz oyuncu yok. Bu ekrandaki QR ile kat\u0131lan burada g\xF6r\xFCn\xFCr")+". Yar\u0131\u015F\u0131 ilk kat\u0131lan oyuncu ba\u015Flat\u0131r.":"Ana TV aran\u0131yor\u2026");return}hm(Sm(),Math.min(10,Math.max(4,fe.length+1))),Ue(Ot("say"),fe.length?fe.length+" oyuncu haz\u0131r":or?"Klavyeyle kat\u0131l":"Oyuncu bekleniyor"),um(Qt,Math.min(Qt.bots,po())),Ot("basla").disabled=!Yi().length;let s=$e.filter(e=>e.c.on),t=ir(0).length;Ue(Ot("duzen"),s.length?[0,...s.map(e=>e.n)].map(e=>"TV "+(e+1)+": "+rf(ir(e).length)).join(" \xB7 "):t>1?"Ekran "+rf(t):""),Ot("klv").textContent=fe.some(e=>e.id==="kb")?"Klavyeden ayr\u0131l":"Klavyeyle kat\u0131l",gf()}function gf(){if(!Ae||Zt)return;let s=fe.find(n=>n.on&&n.c),t={pist:Qt.pist,bots:Math.min(Qt.bots,po()),diff:Qt.diff,laps:Qt.laps},e=[0,...$e.filter(n=>n.c.on).map(n=>n.n)];for(let n of fe)n.c&&n.on&&Ae.send(n.c,{t:"lob",me:{n:fe.indexOf(n)+1,name:n.name,tv:n.tv,ph:n.ph?1:0,...Wi(n)},cap:n===s,mode:ge,cfg:t,tvs:e,pl:fe.map(i=>[i.name,i.car,i.col,i.on?1:0])});for(let n of $e)n.c.on&&Ae.send(n.c,{t:"tlob",n:n.n,mode:ge,cfg:t,pl:Sm()})}var ui={};for(let s of["motor","efekt"]){let t=Bn.get("ses."+s);ui[s]=t===null?s==="motor"?6:8:+t}Fe.vol(ui.motor/10,ui.efekt/10);function wm(s,t){if(ui[s]!==void 0&&(ui[s]=Math.max(0,Math.min(10,ui[s]+t)),Bn.set("ses."+s,ui[s]),Fe.vol(ui.motor/10,ui.efekt/10)),s==="bot"&&(Qt.bots=Math.max(0,Math.min(po(),Math.min(Qt.bots,po())+t))),s==="zor"){let e=["kolay","orta","zor"];Qt.diff=e[(e.indexOf(Qt.diff)+t+3)%3]}if(s==="pist"&&(Qt.pist=(Qt.pist+t+3)%3,Bn.set("pist",Qt.pist),ge==="lobi"&&rr()),s==="tur"&&(Qt.laps=Math.max(1,Math.min(9,Qt.laps+t))),s==="gfx"){let e=["oto","yuksek","orta","dusuk"];Qt.gfx=e[(e.indexOf(Qt.gfx)+t+4)%4],Bn.set("gfx",Qt.gfx),Bn.set("autoq5",""),wc(Qt.gfx==="oto"?pf():Qt.gfx).then(()=>{ge==="lobi"&&(nr(),rr(),An())})}An()}document.querySelectorAll("[data-s]").forEach(s=>s.onclick=()=>{Fe.start();let[t,e]=s.dataset.s.split(",");wm(t,+e)});Ot("klv").onclick=()=>{Fe.start();let s=fe.findIndex(t=>t.id==="kb");s>=0?fe.splice(s,1):fe.length<10&&Tm(),An()};var ia;try{ia=Wi(JSON.parse(Bn.get("kb")||'{"col":1}'))}catch{ia=Wi({col:1})}var bf=()=>+(Bn.get("xp")||0);function Tm(){let s=fe.find(t=>t.id==="kb");return s||(Ze[ia.car].xp>bf()&&(ia.car=0),s={id:"kb",name:"Klavye",on:!0,tv:0,in:{st:0,g:0,b:0,n:0},...ia},fe.some(t=>t.col===s.col)&&(s.col=_m()),fe.push(s)),s}var ho=null;Ot("kbcar").onclick=()=>{if(Fe.start(),fe.length>=10&&!fe.some(t=>t.id==="kb"))return;let s=Tm();ho=new Yc(Ot("garaj-i"),ia=Wi(s),bf,t=>{let e=fe.find(n=>n.id==="kb");if(e){let n=e.col;Object.assign(e,Wi(t)),fe.some(i=>i!==e&&i.col===e.col)&&(e.col=t.col=n,ho.draw()),Bn.set("kb",JSON.stringify(Wi(e)))}An()}),document.body.classList.add("garajda"),ho.start(),An()};Ot("garaj-k").onclick=()=>{document.body.classList.remove("garajda"),ho&&ho.stop(),Ot("basla").focus()};Ot("basla").onclick=()=>{Fe.start(),yf()};for(let s of["pointerdown","keydown","touchstart"])addEventListener(s,()=>Fe.start(),{passive:!0});setInterval(()=>{Fe.uyan(),Ot("sesac").classList.toggle("on",Fe.on&&Fe.kapali&&!or)},1500);document.addEventListener("visibilitychange",()=>{document.hidden||Fe.uyan()});Ot("ses").onclick=()=>{Fe.start(),Fe.mute(Fe.on),Ot("ses").textContent=Fe.on?"Ses a\xE7\u0131k":"Ses kapal\u0131"};Ot("tam").onclick=()=>{let s=document,t=s.documentElement;try{s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}catch{}};Ot("tekrar").onclick=()=>yf();Ot("lobiye").onclick=()=>ar();Ot("devam").onclick=()=>{Fe.start(),Zt?Zt.net.send({t:"durdur",on:0}):sr(!1)};Ot("cik").onclick=()=>{if(Zt)return uo();sr(!1),ar()};var Jc=0,jn=!1,ks="";function sr(s,t){s=!!s&&ge==="yaris";let e=s!==jn;if(jn=s,ks=s&&t||"",Am(),!(!e||!Ae||Zt)){for(let n of Yi())n.c&&Ae.send(n.c,{t:"dur",on:s?1:0,ad:ks});for(let n of $e)n.c.on&&Ae.send(n.c,{t:"dur",on:s?1:0,ad:ks})}}function Am(){Ot("dur").classList.toggle("on",jn),Ue(Ot("durm"),ks?ks+" oyunu durdurdu":"Oyun durdu"),jn&&(Fe.engines([]),Ot("devam").focus())}function rr(){De=new eo([],{bots:10,diff:"orta",laps:99,track:Qt.pist}),nn.load(Qt.pist);for(let s=0;s<300;s++)De.step(1/30);De.ev=[],nn.setCars(De.cars),Xi=[{cam:Ai.cam,rect:[0,0,1,1]}],Ai.t=0}function ar(){jn&&sr(!1),jn=!1,Ot("dur").classList.remove("on"),ge="lobi",document.body.className="lobi"+(Zt?" uye":""),Ot("huds").replaceChildren(),Ki=[],fe=fe.filter(s=>s.on),Zn=[],Qt.gfx==="oto"&&nr(),rr(),An(),Ot("basla").focus()}var fm={1:[[0,0,1,1]],2:[[0,.5,1,.5],[0,0,1,.5]],3:[[0,.5,.5,.5],[.5,.5,.5,.5],[0,0,.5,.5]],4:[[0,.5,.5,.5],[.5,.5,.5,.5],[0,0,.5,.5],[.5,0,.5,.5]]};function xf(s){ff=s.length>4,Zn=ff?[]:s;let t=Zn.length;Ot("huds").replaceChildren(),Ki=[],er=[],Xi=[],qi=null,Zn.forEach((e,n)=>{let i=new Kc({name:t>1?e.name:null,col:Tn[e.col],map:t>1?230:300});i.r=fm[t][n],Ot("huds").append(i.el),Ki.push(i),mf(i);let r=new Fc;er.push({ch:r,p:e});let a={cam:r.cam,rect:fm[t][n],own:e.sc.n};Xi.push(a),r.vw=a}),t===3&&(Xi.push({cam:Ai.cam,rect:[.5,0,.5,.5]}),dm([.5,0,.5,.5],!0)),t||(Xi.push({cam:Ai.cam,rect:[0,0,1,1]}),dm([0,0,1,1])),Ai.t=0}var Em=()=>De.cars.map(s=>({n:s.n,...Wi(s),col:s.col,name:s.name,human:s.human,num:s.num||0})),sa=s=>s.sc&&s.rc===ji,Rm=s=>ir(s.n).filter(sa).map(t=>[t.sc.n,t.name,t.col,eh(t),t.back?1:0]),vf=s=>({t:"start",view:s.vw=Mm(s),cars:Em(),me:s.sc.n,laps:Qt.laps,track:Qt.pist,no:ji}),df=s=>{Ae.send(s.c,{t:"start",cars:Em(),laps:Qt.laps,track:Qt.pist,own:Rm(s),no:ji}),jn&&Ae.send(s.c,{t:"dur",on:1,ad:ks})};function Qs(){if(ge!=="yaris"||Zt)return;let s=ir(0).filter(sa);(ff!==s.length>4||Zn.length!==(s.length>4?0:s.length)||Zn.some((t,e)=>t!==s[e]))&&xf(s);for(let t of Yi())t.c&&sa(t)&&t.vw!==Mm(t)&&Ae.send(t.c,vf(t));for(let t of $e)t.c.on&&Ae.send(t.c,{t:"own",own:Rm(t)})}function yf(){let s=Yi();if(!(!s.length||Zt)){ge="yaris",document.body.className="yaris",sr(!1),ji++,uf=0,De=new eo(s.map(t=>({id:t.id,name:t.name,...Wi(t)})),{track:Qt.pist,bots:Math.min(Qt.bots,po()),diff:Qt.diff,laps:Qt.laps}),s.forEach(t=>{t.sc=De.car(t.id),t.sc.in=t.in={st:0,g:0,b:0,n:0},t.sc.num=s.length>1?s.indexOf(t)+1:0,t.rc=ji}),nn.load(Qt.pist),nn.setCars(De.cars),xf(ir(0)),Zc=[],Fe.start();for(let t of s)t.c&&Ae.send(t.c,vf(t));for(let t of $e)t.c.on&&df(t);gf()}}var qi=null;function dm(s,t){let e=wt("ol"),n=new lo(320),i=wt("b"),r=wt("div","hud tv"+(t?" kck":""),wt("div","tabl",i,e),wt("div","mapw",n.c));qi={ol:e,mp:n,lap:i,el:r,r:s,small:t},Ot("huds").append(r),Ki.push({el:r,r:s,board:1}),mf(Ki[Ki.length-1])}function ay(s){s.order=s.order&&!Zt?s.order:[...s.cars].sort((n,i)=>n.pos-i.pos);let t=s.order[0];Ue(qi.lap,"TUR "+Math.min(Qt.laps,Math.max(1,t.lap+1))+"/"+Qt.laps);let e=s.order.map(n=>n.n+(n.dead?"x":"")).join();e!==qi.k&&(qi.k=e,qi.ol.replaceChildren(...s.order.map(n=>{let i=wt("i");return i.style.background=Tn[n.col],wt("li",(n.human?"ins":"")+(n.dead?" olu":""),wt("em","",n.pos),i,wt("span","",n.name))}))),qi.mp.draw(s.cars)}var oy=()=>De.order.map(s=>[s.pos,s.name,s.col,s.car,s.kills,s.pts,s.done?jc(s.done):"bitiremedi",s.human?1:0]);function Cm(s){Ot("sonuc-l").replaceChildren(...s.map(t=>{let e=wt("i");return e.style.background=Tn[t[2]],wt("li",t[7]?"ins":"",wt("em","",t[0]),e,wt("b","",t[1]),wt("span","",Ze[t[3]].name),wt("u","",t[4]+" vuru\u015F"),wt("u","",t[5]+" puan"),wt("s","",t[6]))}))}function ly(){if(De.cars.every(n=>!n.human||n.done))for(let n=0;n<1500&&!De.cars.every(i=>i.done);n++)De.step(1/30),De.ev=[];let s=oy();Cm(s);let t=fe.find(n=>n.id==="kb");if(t&&t.sc&&t.rc===ji){let n=bf(),i=n+t.sc.pts;Bn.set("xp",i);let r=Ze.filter(a=>a.xp>n&&a.xp<=i);Ue(Ot("kazanc"),`+${t.sc.pts} puan, toplam ${i.toLocaleString("tr")}`+(r.length?". A\xE7\u0131lan ara\xE7: "+r.map(a=>a.name).join(", "):""))}else Ue(Ot("kazanc"),"");document.body.className="sonuc",ge="sonuc";let e=De.order.map(n=>[n.name,n.col,n.done?jc(n.done):"\u2014",n.human?1:0,n.n]);for(let n of Yi())n.c&&Ae.send(n.c,{t:"res",res:e,pos:n.sc?n.sc.pos:0,pts:n.sc&&n.rc===ji?n.sc.pts:0,id:Gn+ji+Math.round(De.t*100)});for(let n of $e)n.c.on&&Ae.send(n.c,{t:"res",R:s});gf(),Ot("tekrar").focus()}var eh=s=>s.view===void 0?s.view=s.id==="kb"?+(Bn.get("kamera")||0):0:s.view,pm=s=>{let t=$e.find(e=>e.n===s.tv&&e.c.on);t&&s.sc&&Ae.send(t.c,{t:"cam",n:s.sc.n,v:eh(s),b:s.back?1:0})},tr=(s,t)=>{if(t==="v"){s.view=(eh(s)+1)%5,s.id==="kb"&&Bn.set("kamera",s.view);let e=er.findIndex(n=>n.p===s);e>=0?(er[e].snap=1,Ki[e].say(ef[s.view],"#fff",.8)):pm(s);return}if(t==="r"||t==="R0"){s.back=t==="r";let e=er.find(n=>n.p===s);e?e.snap=1:pm(s);return}ge!=="yaris"||!s.sc||s.rc!==ji||jn||(t==="f"?De.use(s.sc):t==="b"?De.use(s.sc,!0):t==="c"&&De.cycle(s.sc))};addEventListener("keydown",s=>{let t=s.key;if(document.body.classList.contains("garajda")&&t==="Escape"){Ot("garaj-k").click();return}let e=fe.find(n=>n.id==="kb");if(Ot("tvw").classList.contains("on")){if(t==="Escape")nh(!1);else if(t==="Backspace"){th("<"),s.preventDefault();return}else if(/^[a-z0-9]$/i.test(t)){th(t.toUpperCase());return}}if(Zt&&ge==="yaris"){if(t==="Escape"||t==="Backspace"||s.keyCode===461||s.keyCode===10009){Zt.net.send({t:"durdur",on:jn?0:1}),s.preventDefault();return}if(!jn)return}if(ge==="yaris"&&!jn){if(t==="Escape"||t==="Backspace"||s.keyCode===461||s.keyCode===10009){sr(!0,e?e.name:""),s.preventDefault();return}!yn[t]&&e&&(t===" "&&tr(e,"f"),(t==="x"||t==="X")&&tr(e,"b"),(t==="c"||t==="C"||t==="e")&&tr(e,"c"),(t==="v"||t==="V")&&tr(e,"v"),(t==="r"||t==="R")&&tr(e,"r")),yn[t]=1,/^Arrow| /.test(t)&&s.preventDefault();return}if(/^Arrow/.test(t)){let n=Ot("tvw").classList.contains("on")?Ot("tvw"):document,i=[...n.querySelectorAll("button")].filter(d=>d.offsetParent&&!d.disabled),r=document.activeElement;if(!i.includes(r)){i[0]&&i[0].focus(),s.preventDefault();return}let a=d=>{let p=d.getBoundingClientRect();return[p.left+p.width/2,p.top+p.height/2]},[o,l]=a(r),c=t==="ArrowLeft"||t==="ArrowRight",u=t==="ArrowRight"||t==="ArrowDown"?1:-1,f=null,h=1e9;for(let d of i){if(d===r)continue;let[p,x]=a(d),g=(c?p-o:x-l)*u,m=Math.abs(c?x-l:p-o);if(g<4)continue;let v=g+m*(c?4:1.4);v<h&&(h=v,f=d)}if(!f){let d=i.indexOf(r)+u;f=i[d]}f&&f.focus(),s.preventDefault()}});addEventListener("keyup",s=>{if(yn[s.key]=0,s.key==="r"||s.key==="R"){let t=fe.find(e=>e.id==="kb");t&&tr(t,"R0")}});addEventListener("blur",()=>{yn={}});var cy=s=>String(s||"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,12)||"Oyuncu",af=s=>fe.find(t=>t.id===s.id),Ae=or?null:new Wc(Gn,{status:s=>{Ue(Ot("ag"),s<0?"Telefon ba\u011Flant\u0131s\u0131 i\xE7in adres https olmal\u0131":s?"Ba\u011Flant\u0131 haz\u0131r":"Ba\u011Flant\u0131 kuruluyor\u2026"),Ot("ag").className=s>0?"ok":""},leave(s){if($e.find(n=>n.c===s)){An(),Qs();return}let e=af(s);e&&(e.on=!1,e.sc&&(e.sc.away=!0),ge==="lobi"?An():Qs())},back(s){let t=$e.find(n=>n.c===s);if(t){An(),ge==="yaris"&&df(t),Qs();return}let e=af(s);e&&(e.on=!0,e.sc&&(e.sc.away=!1),gm(e),An())},msg(s,t){if(t.t==="hi"&&t.cagir){if(ge==="yaris"||typeof t.cagir!="string")return Ae.send(s,{t:"mesgul"});Ae.send(s,{t:"tamam"});let n=t.cagir.toUpperCase().replace(/[^A-Z0-9]/g,"");n.length===6&&n!==Gn&&!(Zt&&Zt.room===n)&&setTimeout(()=>_f(n),250);return}if(Zt){t.t==="hi"&&Zt.n&&Ae.send(s,{t:"tasi",room:Zt.room,tv:Zt.n});return}if(t.t==="hi"&&t.tv===1&&t.ekran){let n=$e.find(i=>i.id===s.id);if(!n){for(let r=$e.length-1;r>=0;r--)!$e[r].c.on&&$e.length>2&&$e.splice(r,1);let i=[1,2,3].find(r=>!$e.some(a=>a.n===r));if(!i)return Ae.send(s,{t:"dolu"});n={id:s.id,n:i,c:s},$e.push(n)}n.c=s,An(),ge==="yaris"&&df(n),Qs();return}let e=af(s);if(t.t==="hi"){let n=!e;if(!e){if(fe.length>=10){let i=ge==="lobi"&&fe.findIndex(r=>!r.on);if(i!==!1&&i>=0)fe.splice(i,1);else return Ae.send(s,{t:"dolu"})}e={id:s.id,c:s,in:{st:0,g:0,b:0,n:0}},fe.push(e),e.col=-1}if((n||t.tasindi)&&(e.tv=[1,2,3].includes(t.tv)&&$e.some(i=>i.n===t.tv)?t.tv:t.tv===-1?-1:0,e.ph=t.ph?1:0),e.c=s,e.on=!0,e.sq=0,e.sc&&(e.sc.away=!1),e.name=cy(t.name),ge!=="yaris"||e.car===void 0){let i=Wi(t),r=i.col,a=e.col;Ze[i.car].xp>(+t.xp||0)&&(i.car=0),Object.assign(e,i),e.col=fe.some(o=>o!==e&&o.col===r)?a>=0?a:_m():r}gm(e),An(),Qs();return}if(t.t==="durdur"&&(e||$e.some(n=>n.c===s))){ge==="yaris"&&sr(!!t.on,e?e.name:"TV "+(($e.find(n=>n.c===s)||{n:0}).n+1));return}if(e){if(t.t==="ayril"){if(s.on=!1,s.known=!1,e.on=!1,e.sc&&(e.sc.away=!0),!Yi().length){fe=[],ge!=="lobi"?ar():An();return}jn&&sr(!1),ge==="lobi"&&fe.splice(fe.indexOf(e),1),An(),Qs();return}if(t.t==="ek"){(t.tv===-1||t.tv===0||$e.some(n=>n.n===t.tv))&&(e.tv=t.tv),e.ph=t.ph?1:0,An(),Qs();return}if(t.t==="tvekle"&&typeof t.kod=="string")return uy(e,t.kod);if(t.t==="in"){if(!Array.isArray(t.v)||t.v[4]<=e.sq)return;e.sq=+t.v[4]||0;let n=+t.v[0];e.in.st=Math.max(-1,Math.min(1,isFinite(n)?n:0)),e.in.g=t.v[1]?1:0,e.in.b=t.v[2]?1:0,e.in.n=t.v[3]?1:0}else t.t==="a"&&"fbcvrR0".includes(t.k)?tr(e,t.k):fe.find(n=>n.on&&n.c)===e&&(t.t==="set"&&ge!=="yaris"&&["bot","zor","tur","pist"].includes(t.k)?wm(t.k,t.d>0?1:-1):t.t==="go"&&ge!=="yaris"?yf():t.t==="lob"&&ge!=="lobi"&&ar())}}});or&&(Ot("tvb").style.display="none");var hy=new Set($c);function uy(s,t){t=t.toUpperCase().replace(/[^A-Z0-9]/g,"");let e=o=>s.c&&Ae.send(s.c,{t:"bilgi",m:o});if(t.length!==6||t===Gn)return e("Di\u011Fer TV ekran\u0131ndaki 6 haneli kodu yaz.");let n=!1;e("TV aran\u0131yor\u2026");let i=new oo(t,"c"+Math.random().toString(36).slice(2,12),Math.random().toString(36).slice(2),{up(){i.send({t:"hi",cagir:Gn})},lost(){},other(){},fail(){},direct(){},msg(o){n||(n=!0,e(o.t==="tamam"?"TV ba\u011Flan\u0131yor.":"O TV \u015Fu an yar\u0131\u015Fta. Bitince yeniden dene."),setTimeout(()=>i.stop(),600))}}),r=0,a=setInterval(()=>{if(n)return clearInterval(a);++r>7?(clearInterval(a),i.stop(),e("Bu kodla a\xE7\u0131k bir TV bulunamad\u0131.")):i.send({t:"hi",cagir:Gn})},1200)}var Ds="",Pm=()=>{Ot("tvk").textContent=(Ds+"\xB7\xB7\xB7\xB7\xB7\xB7").slice(0,6),Ot("tvo").disabled=Ds.length!==6};function th(s){s==="<"?Ds=Ds.slice(0,-1):Ds.length<6&&hy.has(s)&&(Ds+=s),Pm()}function nh(s){if(Ot("tvw").classList.toggle("on",s),s){Ds="",Pm(),Ue(Ot("tvkod"),Gn);let t=Ot("tvt").firstChild;t&&t.focus()}else Ot("basla").focus()}Ot("tvt").replaceChildren(...[...$c].map(s=>{let t=wt("button","",s);return t.onclick=()=>th(s),t}),(()=>{let s=wt("button","sil","Sil");return s.onclick=()=>th("<"),s})());Ot("tvb").onclick=()=>{Fe.start(),Zt?uo():nh(!0)};Ot("tvx").onclick=()=>nh(!1);Ot("tvo").onclick=()=>{let s=Ds;nh(!1),s!==Gn&&_f(s)};var na=(s,t)=>{try{return t===null?sessionStorage.removeItem(s):t!==void 0&&sessionStorage.setItem(s,t),sessionStorage.getItem(s)}catch{return null}};function uo(){Zt&&Zt.net.stop(),na("voltaj.uye",null),Zt=null,document.body.classList.remove("uye","kopuk"),Qc(),Ot("tvb").textContent="Ba\u015Fka TV ile oyna",ar()}function _f(s){Zt&&Zt.net.stop();let t=na("voltaj.tvid");t||(t=na("voltaj.tvid","e"+Math.random().toString(36).slice(2,13)));let e=fe.filter(o=>o.on&&o.c);Zt={room:s,n:0,pl:[],R:null,ev:[],hud:{},own:[]};let n=Zt,i=()=>n.net.send({t:"hi",tv:1,ekran:1});na("voltaj.uye",s),ge==="yaris"&&ar(),fe=[],n.net=new oo(s,t,t+"k"+(na("voltaj.oda")||""),{up:i,lost(){document.body.classList.add("kopuk"),i()},other(){uo()},fail(){},direct(){},msg(o){if(n===Zt){if(document.body.classList.remove("kopuk"),o.t==="dolu"){uo(),Ue(Ot("duzen"),"O odada en \xE7ok 4 TV olabilir.");return}if(o.t==="tlob"){let l=!n.n;if(n.n=o.n,n.pl=o.pl,n.net.joined||(n.net.joined=!0,n.net.rtc()),l){Qc();for(let u of e)Ae.send(u.c,{t:"tasi",room:s,tv:n.n})}let c=Qt.pist;Object.assign(Qt,{pist:o.cfg.pist,bots:o.cfg.bots,diff:o.cfg.diff,laps:o.cfg.laps}),o.mode==="lobi"&&(ge!=="lobi"||c!==Qt.pist)&&(n.R=null,ar()),An();return}if(o.t==="start"){Qt.laps=o.laps,ge="yaris",document.body.className="yaris uye",Qt.gfx==="oto"&&nr(),nn.load(o.track),n.R=De=new xc(o.cars,o.track),De.laps=o.laps,nn.setCars(o.cars),n.hud={},n.ev=[],mm(o.own);return}if(o.t==="own"){n.R&&mm(o.own);return}if(o.t==="dur"){jn=!!o.on&&ge==="yaris",ks=o.ad||"",Am();return}if(o.t==="cam"){let l=Zn.find(c=>c.sc.n===o.n);if(l){let c=Zn.indexOf(l);l.view!==o.v&&Ki[c].say(ef[o.v],"#fff",.8),l.view=o.v,l.back=!!o.b,er[c].snap=1}return}if(o.t==="s"){n.R&&n.R.push(o.s,performance.now());return}if(o.t==="e"){for(let l of o.e)n.ev.push(l);return}if(o.t==="H"){for(let[l,c]of o.a)n.hud[l]=c;return}if(o.t==="res"){Cm(o.R),Ue(Ot("kazanc"),""),ge="sonuc",n.R=null,document.body.className="sonuc uye",Fe.engines([]);return}}}});let r=0,a=setInterval(()=>{if(n!==Zt||n.n)return clearInterval(a);++r>12?(clearInterval(a),uo(),Ue(Ot("duzen"),"Bu kodla a\xE7\u0131k bir TV bulunamad\u0131.")):i()},1100);document.body.classList.add("uye"),Ot("tvb").textContent="Kendi oyunuma d\xF6n",Qc(),An()}function mm(s){let t=s.map(e=>e[0]).join()+"|"+s.length;Zt.own.k===t&&Zn.length||(xf(s.map(([e,n,i,r,a])=>({sc:Zt.R.cars[e],name:n,col:i,view:r,back:!!a,id:"g"+e}))),Zt.own.k=t)}function fy(s){for(let t of Zn){let e=t.sc,n=Zt.hud[e.n];e.pts=0,e.boost=0,e.slots=[],e.warn=0,e.mineD=99,n&&(e.pts=n.pt,e.boost=n.b,e.warn=n.w,e.warnD=n.wd,e.mineD=n.mi||99,e.lock=n.k,e.lockT=n.kt,e.done=n.f?n.dn||1:0,e.slots=n.s.map(i=>({t:i.slice(0,-1),n:+i.slice(-1)})))}}function gm(s){ge==="yaris"&&s.sc&&s.rc===ji&&(Ae.send(s.c,vf(s)),jn&&Ae.send(s.c,{t:"dur",on:1,ad:ks}))}var bm=s=>({p:s.pos,l:Math.min(Qt.laps,Math.max(1,s.lap+1)),hp:Math.round(100*s.hp/s.spec.hp),b:Math.round(s.boost),wd:s.warn?Math.round(s.warnD):0,mi:s.mineD<45?Math.round(s.mineD):0,k:s.lock,kt:Math.round(s.lockT*10)/10,pt:s.pts,s:s.slots.map(t=>t.t+t.n),w:s.warn?1:0,d:s.dead>0?1:0,f:s.done?1:0,dn:s.done?Math.round(s.done*10)/10:0,v:Math.round(Math.abs(s.v)*3.6),n:De.cars.length});function dy(s,t){for(let o of t){let l={};for(let c in o)l[c]=typeof o[c]=="number"?Math.round(o[c]*10)/10:o[c];Zc.push(l)}nf+=s,sf+=s;let e=$e.filter(o=>o.c.on);if(sf>.066){sf=0,Jc++;for(let o of Yi())o.c&&sa(o)&&(Ae.direct(o.c)?Jc%2===0:Jc%5===0)&&Ae.send(o.c,{t:"h",...bm(o.sc)});for(let o of e)if(Ae.direct(o.c)||Jc%3===0){let l=ir(o.n).filter(sa).map(c=>[c.sc.n,bm(c.sc)]);l.length&&l.length<5&&Ae.send(o.c,{t:"H",a:l},Ae.direct(o.c))}}if(nf<=.033)return;nf=0;let n=Zc;Zc=[];let i=null,r=o=>{i=i||Op(De),Ae.direct(o)?(Ae.send(o,{t:"s",s:i},!0),n.length&&Ae.send(o,{t:"e",e:n})):(o.eq=(o.eq||[]).concat(n).slice(-60),(o.sk=(o.sk||0)+1)%4===0&&(Ae.send(o,{t:"s",s:i}),o.eq.length&&(Ae.send(o,{t:"e",e:o.eq}),o.eq=[])))};for(let o of e)r(o.c);let a=n.filter(o=>o.c!==void 0&&/^(hit|boom|near|jumpok|dtier|block|fall|land)$/.test(o.t));for(let o of Yi())if(o.c&&sa(o)){if(o.vw)r(o.c);else if(a.length){let l=a.filter(c=>c.c===o.sc.n);l.length&&Ae.send(o.c,{t:"e",e:l})}}}var ea=0,co=0,of=0,lf=0,xm=0,Im=0;function py(s){if(performance.now()<Im){ea=co=0;return}if(ea+=s,co++,ea<1.6)return;let t=ea/co*1e3;ea=co=0,!(Qt.gfx!=="oto"||document.hidden)&&(t>21?(lf=0,(++of>=2||t>32)&&(of=0,hi>.44?(hi=Math.max(.42,hi*.84),fo()):Ti!=="dusuk"&&++xm>3&&(xm=0,ym(),ge==="lobi"&&(nr(),rr())))):(of=0,t<17.6&&hi<(Ti==="yuksek"?1:.85)&&++lf>9&&(lf=0,hi=Math.min(1,hi*1.1),fo())))}var my=()=>{let s=nn.r.getContext(),t=new Uint8Array(4),e=()=>{nn.draw(Xi),s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,t)};Ai.update(De,.01),nn.S=De,nn.update(De,.01),e(),e();let n=[];for(let i=0;i<7;i++){let r=performance.now();e(),n.push(performance.now()-r)}return n.sort((i,r)=>i-r)[3]},vm=0;function Lm(){if(!(Qt.gfx!=="oto"||ra.has("dur")))for(let s=0;s<3;s++){let t;try{t=my()}catch{return}if(V.olcum=(V.olcum||[]).concat([[Ti,Math.round(t*10)/10]]),t>(Ti==="yuksek"?17:27)&&Ti!=="dusuk"){ym(),nr(),rr();continue}if(Ti==="dusuk"&&t<10&&s===0&&!vm){vm=1,wc("orta").then(()=>{ge!=="lobi"||Ti!=="dusuk"||(Bn.set("autoq6","orta|"+Date.now()),nr(),rr(),Lm())}).catch(()=>{});return}t>12.5&&(hi=Math.max(.45,Math.min(hi,hi*Math.sqrt(12.5/t))),fo());return}}function Dm(s){requestAnimationFrame(Dm);let t=(s-hf)/1e3||0;hf=s,t>.25&&(ea=co=0,Im=s+1500),py(Math.min(.1,t)),km(Math.min(.1,t))}function km(s){if(jn){Fe.engines([]);return}let t=fe.find(i=>i.id==="kb");if(t&&t.sc&&ge==="yaris"){let i=yn.ArrowLeft||yn.a||yn.A,r=yn.ArrowRight||yn.d||yn.D,a=(r?1:0)-(i?1:0);t.in.st=a,t.in.g=yn.ArrowUp||yn.w||yn.W?1:0,t.in.b=yn.ArrowDown||yn.s||yn.S?1:0,t.in.n=yn.Shift||yn.n||yn.N?1:0}let e,n;if(Zt&&ge==="yaris"){if(e=Zt.R&&Zt.R.sample(performance.now()),!e)return;fy(e),n=Zt.ev,Zt.ev=[]}else{if(Zt&&ge==="sonuc")return;{let i=Math.max(1,Math.ceil(s/.0168));for(let r=0;r<i;r++)De.step(s/i);n=De.ev,De.ev=[],e=De.view()}}if(nn.S=e,nn.events(n),nn.update(e,s),ge==="yaris"){Ae&&!Zt&&dy(s,n);let i=Zn.map(r=>r.sc);for(let r of er){let a=r.p.sc,o=Zt?r.p.view|0:eh(r.p);for(let l of n)em(r.ch,a,l);r.ch.update(a,s,{wide:Zn.length===2,mode:o,geo:nn.geo[a.car],back:r.p.back,snap:r.snap}),r.snap=0,r.ch.vw.mode=o,r.ch.vw.back=!!r.p.back,r.ch.vw.camH=r.ch.h,r.ch.vw.sp=r.ch.sp}Ki.forEach((r,a)=>{r.board||(r.ev(n,i[a],Qt.laps),r.upd(i[a],e,e.cars.length))}),qi&&(qi.f=(qi.f||0)+1)%6===0&&ay(e),Fe.events(n,r=>{if(!i.length){let o=e.cars[Ai.id];return o&&r.x!==void 0?Math.max(0,.85*(1-Math.hypot(r.x-o.x,r.z-o.z)/90)):r.c===void 0?.5:.3}let a=0;for(let o of i){if(r.c===o.n)return 1;r.x!==void 0&&(a=Math.max(a,1-Math.hypot(r.x-o.x,r.z-o.z)/80))}return a*.7}),i.length?Fe.engines(i):Fe.engines([e.cars[Ai.id]].filter(Boolean),.55);{let r=i.filter(a=>a.warn).map(a=>a.warnD);r.length&&Fe.alarm(Math.min(...r))}!Zt&&De.over&&(uf+=s,uf>2.6&&ly())}else Fe.engines([]);Fe.ambient(Ft.theme,ge==="yaris"?1:.7),(ge!=="yaris"||!Zn.length||Zn.length===3)&&Ai.update(e,s),ge!=="yaris"&&Xi[0].cam!==Ai.cam&&(Xi=[{cam:Ai.cam,rect:[0,0,1,1]}]),nn.draw(Xi)}window.V.tick=km;or&&(document.body.dataset.p=1);var gy=async()=>{let s=Qt.gfx==="oto"?pf():Qt.gfx;try{await wc(s,t=>{Ot("yukc").style.width=Math.round(t*100)+"%"})}catch(t){Ot("hata").textContent="Oyun dosyalar\u0131 y\xFCklenemedi ("+t.message+"). Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.",Ot("hata").style.display="flex";return}nr(),Qc(),rr(),Lm(),An();{let t=(ra.get("oda")||na("voltaj.uye")||"").toUpperCase().replace(/[^A-Z0-9]/g,"");Ae&&t.length===6&&t!==Gn&&_f(t)}Ot("yuk").remove(),Ot(or?"klv":"basla").focus(),ra.has("dur")||requestAnimationFrame(t=>{hf=t,requestAnimationFrame(Dm)})},cf=()=>setTimeout(gy,30);document.fonts&&document.fonts.load?Promise.race([document.fonts.load('800 40px "Barlow Condensed"'),new Promise(s=>setTimeout(s,1800))]).then(cf,cf):cf();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
