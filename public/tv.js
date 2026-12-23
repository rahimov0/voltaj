(()=>{typeof globalThis>"u"&&(self.globalThis=self);if(!Array.prototype.at){let s=function(t){return t=Math.trunc(t)||0,t<0&&(t+=this.length),this[t]};for(let t of[Array,String,Float32Array,Uint16Array,Uint32Array])Object.defineProperty(t.prototype,"at",{value:s,writable:!0,configurable:!0})}self.queueMicrotask||(self.queueMicrotask=s=>Promise.resolve().then(s));Object.fromEntries||(Object.fromEntries=s=>{let t={};for(let[e,n]of s)t[e]=n;return t});Array.prototype.flat||Object.defineProperty(Array.prototype,"flat",{value:function(){return[].concat(...this)}});Element.prototype.replaceChildren||(Element.prototype.replaceChildren=function(...s){for(;this.firstChild;)this.removeChild(this.firstChild);this.append(...s)});var Js=function(s,t){let i=s,r=Jr[t],a=null,o=0,l=null,c=[],f={},h=function(b,_){o=i*4+17,a=(function(w){let y=new Array(w);for(let E=0;E<w;E+=1){y[E]=new Array(w);for(let I=0;I<w;I+=1)y[E][I]=null}return y})(o),u(0,0),u(o-7,0),u(0,o-7),x(),p(),m(b,_),i>=7&&g(b),l==null&&(l=S(i,r,c)),v(l,_)},u=function(b,_){for(let w=-1;w<=7;w+=1)if(!(b+w<=-1||o<=b+w))for(let y=-1;y<=7;y+=1)_+y<=-1||o<=_+y||(0<=w&&w<=6&&(y==0||y==6)||0<=y&&y<=6&&(w==0||w==6)||2<=w&&w<=4&&2<=y&&y<=4?a[b+w][_+y]=!0:a[b+w][_+y]=!1)},d=function(){let b=0,_=0;for(let w=0;w<8;w+=1){h(!0,w);let y=ls.getLostPoint(f);(w==0||b>y)&&(b=y,_=w)}return _},p=function(){for(let b=8;b<o-8;b+=1)a[b][6]==null&&(a[b][6]=b%2==0);for(let b=8;b<o-8;b+=1)a[6][b]==null&&(a[6][b]=b%2==0)},x=function(){let b=ls.getPatternPosition(i);for(let _=0;_<b.length;_+=1)for(let w=0;w<b.length;w+=1){let y=b[_],E=b[w];if(a[y][E]==null)for(let I=-2;I<=2;I+=1)for(let A=-2;A<=2;A+=1)I==-2||I==2||A==-2||A==2||I==0&&A==0?a[y+I][E+A]=!0:a[y+I][E+A]=!1}},g=function(b){let _=ls.getBCHTypeNumber(i);for(let w=0;w<18;w+=1){let y=!b&&(_>>w&1)==1;a[Math.floor(w/3)][w%3+o-8-3]=y}for(let w=0;w<18;w+=1){let y=!b&&(_>>w&1)==1;a[w%3+o-8-3][Math.floor(w/3)]=y}},m=function(b,_){let w=r<<3|_,y=ls.getBCHTypeInfo(w);for(let E=0;E<15;E+=1){let I=!b&&(y>>E&1)==1;E<6?a[E][8]=I:E<8?a[E+1][8]=I:a[o-15+E][8]=I}for(let E=0;E<15;E+=1){let I=!b&&(y>>E&1)==1;E<8?a[8][o-E-1]=I:E<9?a[8][15-E-1+1]=I:a[8][15-E-1]=I}a[o-8][8]=!b},v=function(b,_){let w=-1,y=o-1,E=7,I=0,A=ls.getMaskFunction(_);for(let L=o-1;L>0;L-=2)for(L==6&&(L-=1);;){for(let N=0;N<2;N+=1)if(a[y][L-N]==null){let H=!1;I<b.length&&(H=(b[I]>>>E&1)==1),A(y,L-N)&&(H=!H),a[y][L-N]=H,E-=1,E==-1&&(I+=1,E=7)}if(y+=w,y<0||o<=y){y-=w,w=-w;break}}},M=function(b,_){let w=0,y=0,E=0,I=new Array(_.length),A=new Array(_.length);for(let D=0;D<_.length;D+=1){let U=_[D].dataCount,B=_[D].totalCount-U;y=Math.max(y,U),E=Math.max(E,B),I[D]=new Array(U);for(let gt=0;gt<I[D].length;gt+=1)I[D][gt]=255&b.getBuffer()[gt+w];w+=U;let q=ls.getErrorCorrectPolynomial(B),ut=Zr(I[D],q.getLength()-1).mod(q);A[D]=new Array(q.getLength()-1);for(let gt=0;gt<A[D].length;gt+=1){let Z=gt+ut.getLength()-A[D].length;A[D][gt]=Z>=0?ut.getAt(Z):0}}let L=0;for(let D=0;D<_.length;D+=1)L+=_[D].totalCount;let N=new Array(L),H=0;for(let D=0;D<y;D+=1)for(let U=0;U<_.length;U+=1)D<I[U].length&&(N[H]=I[U][D],H+=1);for(let D=0;D<E;D+=1)for(let U=0;U<_.length;U+=1)D<A[U].length&&(N[H]=A[U][D],H+=1);return N},S=function(b,_,w){let y=Tf.getRSBlocks(b,_),E=Af();for(let A=0;A<w.length;A+=1){let L=w[A];E.put(L.getMode(),4),E.put(L.getLength(),ls.getLengthInBits(L.getMode(),b)),L.write(E)}let I=0;for(let A=0;A<y.length;A+=1)I+=y[A].dataCount;if(E.getLengthInBits()>I*8)throw"code length overflow. ("+E.getLengthInBits()+">"+I*8+")";for(E.getLengthInBits()+4<=I*8&&E.put(0,4);E.getLengthInBits()%8!=0;)E.putBit(!1);for(;!(E.getLengthInBits()>=I*8||(E.put(236,8),E.getLengthInBits()>=I*8));)E.put(17,8);return M(E,y)};f.addData=function(b,_){_=_||"Byte";let w=null;switch(_){case"Numeric":w=Tm(b);break;case"Alphanumeric":w=Am(b);break;case"Byte":w=Em(b);break;case"Kanji":w=Rm(b);break;default:throw"mode:"+_}c.push(w),l=null},f.isDark=function(b,_){if(b<0||o<=b||_<0||o<=_)throw b+","+_;return a[b][_]},f.getModuleCount=function(){return o},f.make=function(){if(i<1){let b=1;for(;b<40;b++){let _=Tf.getRSBlocks(b,r),w=Af();for(let E=0;E<c.length;E++){let I=c[E];w.put(I.getMode(),4),w.put(I.getLength(),ls.getLengthInBits(I.getMode(),b)),I.write(w)}let y=0;for(let E=0;E<_.length;E++)y+=_[E].dataCount;if(w.getLengthInBits()<=y*8)break}i=b}h(!1,d())},f.createTableTag=function(b,_){b=b||2,_=typeof _>"u"?b*4:_;let w="";w+='<table style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: "+_+"px;",w+='">',w+="<tbody>";for(let y=0;y<f.getModuleCount();y+=1){w+="<tr>";for(let E=0;E<f.getModuleCount();E+=1)w+='<td style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: 0px;",w+=" width: "+b+"px;",w+=" height: "+b+"px;",w+=" background-color: ",w+=f.isDark(y,E)?"#000000":"#ffffff",w+=";",w+='"/>';w+="</tr>"}return w+="</tbody>",w+="</table>",w},f.createSvgTag=function(b,_,w,y){let E={};typeof arguments[0]=="object"&&(E=arguments[0],b=E.cellSize,_=E.margin,w=E.alt,y=E.title),b=b||2,_=typeof _>"u"?b*4:_,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-description":null,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-title":null;let I=f.getModuleCount()*b+_*2,A,L,N,H,D="",U;for(U="l"+b+",0 0,"+b+" -"+b+",0 0,-"+b+"z ",D+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',D+=E.scalable?"":' width="'+I+'px" height="'+I+'px"',D+=' viewBox="0 0 '+I+" "+I+'" ',D+=' preserveAspectRatio="xMinYMin meet"',D+=y.text||w.text?' role="img" aria-labelledby="'+R([y.id,w.id].join(" ").trim())+'"':"",D+=">",D+=y.text?'<title id="'+R(y.id)+'">'+R(y.text)+"</title>":"",D+=w.text?'<description id="'+R(w.id)+'">'+R(w.text)+"</description>":"",D+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',D+='<path d="',N=0;N<f.getModuleCount();N+=1)for(H=N*b+_,A=0;A<f.getModuleCount();A+=1)f.isDark(N,A)&&(L=A*b+_,D+="M"+L+","+H+U);return D+='" stroke="transparent" fill="black"/>',D+="</svg>",D},f.createDataURL=function(b,_){b=b||2,_=typeof _>"u"?b*4:_;let w=f.getModuleCount()*b+_*2,y=_,E=w-_;return Lm(w,w,function(I,A){if(y<=I&&I<E&&y<=A&&A<E){let L=Math.floor((I-y)/b),N=Math.floor((A-y)/b);return f.isDark(N,L)?0:1}else return 1})},f.createImgTag=function(b,_,w){b=b||2,_=typeof _>"u"?b*4:_;let y=f.getModuleCount()*b+_*2,E="";return E+="<img",E+=' src="',E+=f.createDataURL(b,_),E+='"',E+=' width="',E+=y,E+='"',E+=' height="',E+=y,E+='"',w&&(E+=' alt="',E+=R(w),E+='"'),E+="/>",E};let R=function(b){let _="";for(let w=0;w<b.length;w+=1){let y=b.charAt(w);switch(y){case"<":_+="&lt;";break;case">":_+="&gt;";break;case"&":_+="&amp;";break;case'"':_+="&quot;";break;default:_+=y;break}}return _},T=function(b){b=typeof b>"u"?2:b;let w=f.getModuleCount()*1+b*2,y=b,E=w-b,I,A,L,N,H,D={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},U={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},B="";for(I=0;I<w;I+=2){for(L=Math.floor((I-y)/1),N=Math.floor((I+1-y)/1),A=0;A<w;A+=1)H="\u2588",y<=A&&A<E&&y<=I&&I<E&&f.isDark(L,Math.floor((A-y)/1))&&(H=" "),y<=A&&A<E&&y<=I+1&&I+1<E&&f.isDark(N,Math.floor((A-y)/1))?H+=" ":H+="\u2588",B+=b<1&&I+1>=E?U[H]:D[H];B+=`
`}return w%2&&b>0?B.substring(0,B.length-w-1)+Array(w+1).join("\u2580"):B.substring(0,B.length-1)};return f.createASCII=function(b,_){if(b=b||1,b<2)return T(_);b-=1,_=typeof _>"u"?b*2:_;let w=f.getModuleCount()*b+_*2,y=_,E=w-_,I,A,L,N,H=Array(b+1).join("\u2588\u2588"),D=Array(b+1).join("  "),U="",B="";for(I=0;I<w;I+=1){for(L=Math.floor((I-y)/b),B="",A=0;A<w;A+=1)N=1,y<=A&&A<E&&y<=I&&I<E&&f.isDark(L,Math.floor((A-y)/b))&&(N=0),B+=N?H:D;for(L=0;L<b;L+=1)U+=B+`
`}return U.substring(0,U.length-1)},f.renderTo2dContext=function(b,_){_=_||2;let w=f.getModuleCount();for(let y=0;y<w;y++)for(let E=0;E<w;E++)b.fillStyle=f.isDark(y,E)?"black":"white",b.fillRect(E*_,y*_,_,_)},f};Js.stringToBytes=function(s){let t=[];for(let e=0;e<s.length;e+=1){let n=s.charCodeAt(e);t.push(n&255)}return t};Js.createStringToBytes=function(s,t){let e=(function(){let i=Pm(s),r=function(){let l=i.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=i.read();if(l==-1)break;let c=r(),f=r(),h=r(),u=String.fromCharCode(l<<8|c),d=f<<8|h;o[u]=d,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(i){let r=[];for(let a=0;a<i.length;a+=1){let o=i.charCodeAt(a);if(o<128)r.push(o);else{let l=e[i.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Pn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Jr={L:1,M:0,Q:3,H:2},os={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ls=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,i={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return i.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},i.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},i.getPatternPosition=function(a){return s[a-1]},i.getMaskFunction=function(a){switch(a){case os.PATTERN000:return function(o,l){return(o+l)%2==0};case os.PATTERN001:return function(o,l){return o%2==0};case os.PATTERN010:return function(o,l){return l%3==0};case os.PATTERN011:return function(o,l){return(o+l)%3==0};case os.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case os.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case os.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case os.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},i.getErrorCorrectPolynomial=function(a){let o=Zr([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Zr([1,cs.gexp(l)],0));return o},i.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Pn.MODE_NUMBER:return 10;case Pn.MODE_ALPHA_NUM:return 9;case Pn.MODE_8BIT_BYTE:return 8;case Pn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Pn.MODE_NUMBER:return 12;case Pn.MODE_ALPHA_NUM:return 11;case Pn.MODE_8BIT_BYTE:return 16;case Pn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Pn.MODE_NUMBER:return 14;case Pn.MODE_ALPHA_NUM:return 13;case Pn.MODE_8BIT_BYTE:return 16;case Pn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},i.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let h=0;h<o;h+=1)for(let u=0;u<o;u+=1){let d=0,p=a.isDark(h,u);for(let x=-1;x<=1;x+=1)if(!(h+x<0||o<=h+x))for(let g=-1;g<=1;g+=1)u+g<0||o<=u+g||x==0&&g==0||p==a.isDark(h+x,u+g)&&(d+=1);d>5&&(l+=3+d-5)}for(let h=0;h<o-1;h+=1)for(let u=0;u<o-1;u+=1){let d=0;a.isDark(h,u)&&(d+=1),a.isDark(h+1,u)&&(d+=1),a.isDark(h,u+1)&&(d+=1),a.isDark(h+1,u+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let h=0;h<o;h+=1)for(let u=0;u<o-6;u+=1)a.isDark(h,u)&&!a.isDark(h,u+1)&&a.isDark(h,u+2)&&a.isDark(h,u+3)&&a.isDark(h,u+4)&&!a.isDark(h,u+5)&&a.isDark(h,u+6)&&(l+=40);for(let h=0;h<o;h+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,h)&&!a.isDark(u+1,h)&&a.isDark(u+2,h)&&a.isDark(u+3,h)&&a.isDark(u+4,h)&&!a.isDark(u+5,h)&&a.isDark(u+6,h)&&(l+=40);let c=0;for(let h=0;h<o;h+=1)for(let u=0;u<o;u+=1)a.isDark(u,h)&&(c+=1);let f=Math.abs(100*c/o/o-50)/5;return l+=f*10,l},i})(),cs=(function(){let s=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)s[n]=1<<n;for(let n=8;n<256;n+=1)s[n]=s[n-4]^s[n-5]^s[n-6]^s[n-8];for(let n=0;n<255;n+=1)t[s[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return s[n]},e})(),Zr=function(s,t){if(typeof s.length>"u")throw s.length+"/"+t;let e=(function(){let i=0;for(;i<s.length&&s[i]==0;)i+=1;let r=new Array(s.length-i+t);for(let a=0;a<s.length-i;a+=1)r[a]=s[a+i];return r})(),n={};return n.getAt=function(i){return e[i]},n.getLength=function(){return e.length},n.multiply=function(i){let r=new Array(n.getLength()+i.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<i.getLength();o+=1)r[a+o]^=cs.gexp(cs.glog(n.getAt(a))+cs.glog(i.getAt(o)));return Zr(r,0)},n.mod=function(i){if(n.getLength()-i.getLength()<0)return n;let r=cs.glog(n.getAt(0))-cs.glog(i.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<i.getLength();o+=1)a[o]^=cs.gexp(cs.glog(i.getAt(o))+r);return Zr(a,0).mod(i)},n},Tf=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(i,r){let a={};return a.totalCount=i,a.dataCount=r,a},e={},n=function(i,r){switch(r){case Jr.L:return s[(i-1)*4+0];case Jr.M:return s[(i-1)*4+1];case Jr.Q:return s[(i-1)*4+2];case Jr.H:return s[(i-1)*4+3];default:return}};return e.getRSBlocks=function(i,r){let a=n(i,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+i+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let f=a[c*3+0],h=a[c*3+1],u=a[c*3+2];for(let d=0;d<f;d+=1)l.push(t(h,u))}return l},e})(),Af=function(){let s=[],t=0,e={};return e.getBuffer=function(){return s},e.getAt=function(n){let i=Math.floor(n/8);return(s[i]>>>7-n%8&1)==1},e.put=function(n,i){for(let r=0;r<i;r+=1)e.putBit((n>>>i-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let i=Math.floor(t/8);s.length<=i&&s.push(0),n&&(s[i]|=128>>>t%8),t+=1},e},Tm=function(s){let t=Pn.MODE_NUMBER,e=s,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(i(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(i(o.substring(l,l+1)),4):o.length-l==2&&a.put(i(o.substring(l,l+2)),7))};let i=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},Am=function(s){let t=Pn.MODE_ALPHA_NUM,e=s,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(i(a.charAt(o))*45+i(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(i(a.charAt(o)),6)};let i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Em=function(s){let t=Pn.MODE_8BIT_BYTE,e=s,n=Js.stringToBytes(s),i={};return i.getMode=function(){return t},i.getLength=function(r){return n.length},i.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},i},Rm=function(s){let t=Pn.MODE_KANJI,e=s,n=Js.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let i=n(s),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(i.length/2)},r.write=function(a){let o=i,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Ef=function(){let s=[],t={};return t.writeByte=function(e){s.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,i){n=n||0,i=i||e.length;for(let r=0;r<i;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return s},t.toString=function(){let e="";e+="[";for(let n=0;n<s.length;n+=1)n>0&&(e+=","),e+=s[n];return e+="]",e},t},Cm=function(){let s=0,t=0,e=0,n="",i={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return i.writeByte=function(o){for(s=s<<8|o&255,t+=8,e+=1;t>=6;)r(s>>>t-6),t-=6},i.flush=function(){if(t>0&&(r(s<<6-t),s=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},i.toString=function(){return n},i},Pm=function(s){let t=s,e=0,n=0,i=0,r={};r.read=function(){for(;i<8;){if(e>=t.length){if(i==0)return-1;throw"unexpected end of file./"+i}let l=t.charAt(e);if(e+=1,l=="=")return i=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),i+=6}let o=n>>>i-8&255;return i-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},Im=function(s,t){let e=s,n=t,i=new Array(s*t),r={};r.setPixel=function(c,f,h){i[f*e+c]=h},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let f=2,h=o(f);c.writeByte(f);let u=0;for(;h.length-u>255;)c.writeByte(255),c.writeBytes(h,u,255),u+=255;c.writeByte(h.length-u),c.writeBytes(h,u,h.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let f=c,h=0,u=0,d={};return d.write=function(p,x){if(p>>>x)throw"length over";for(;h+x>=8;)f.writeByte(255&(p<<h|u)),x-=8-h,p>>>=8-h,u=0,h=0;u=p<<h|u,h=h+x},d.flush=function(){h>0&&f.writeByte(u)},d},o=function(c){let f=1<<c,h=(1<<c)+1,u=c+1,d=l();for(let v=0;v<f;v+=1)d.add(String.fromCharCode(v));d.add(String.fromCharCode(f)),d.add(String.fromCharCode(h));let p=Ef(),x=a(p);x.write(f,u);let g=0,m=String.fromCharCode(i[g]);for(g+=1;g<i.length;){let v=String.fromCharCode(i[g]);g+=1,d.contains(m+v)?m=m+v:(x.write(d.indexOf(m),u),d.size()<4095&&(d.size()==1<<u&&(u+=1),d.add(m+v)),m=v)}return x.write(d.indexOf(m),u),x.write(h,u),x.flush(),p.toByteArray()},l=function(){let c={},f=0,h={};return h.add=function(u){if(h.contains(u))throw"dup key:"+u;c[u]=f,f+=1},h.size=function(){return f},h.indexOf=function(u){return c[u]},h.contains=function(u){return typeof c[u]<"u"},h};return r},Lm=function(s,t,e){let n=Im(s,t);for(let o=0;o<t;o+=1)for(let l=0;l<s;l+=1)n.setPixel(l,o,e(l,o));let i=Ef();n.write(i);let r=Cm(),a=i.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Rf=Js,$1=Js.stringToBytes;var od=0,kh=1,ld=2;var vs=1,cd=2,Tr=3,Zn=0,Tn=1,Ae=2,ts=0,Ar=1,Wn=2,Nh=3,Uh=4,Er=5;var Os=100,hd=101,ud=102,fd=103,dd=104,pd=200,Rr=201,md=202,gd=203,Fh=204,Bs=205,bd=206,xd=207,vd=208,yd=209,_d=210,Md=211,Sd=212,wd=213,Td=214,Bo=0,zo=1,Go=2,dr=3,Vo=4,Ho=5,Wo=6,qo=7,bl=0,Ad=1,Ed=2,$n=0,Oh=1,Bh=2,zh=3,Cr=4,Gh=5,Vh=6,Hh=7;var Wh=300,es=301,ys=302,Ea=303,Ra=304,ji=1e3,wi=1001,Xo=1002,Ke=1003,xl=1004;var qh=1005;var vn=1006,Rd=1007;var zs=1008;var qn=1009,Xh=1010,Kh=1011,Pr=1012,vl=1013,bi=1014,Bn=1015,en=1016,yl=1017,_l=1018,Gs=1020,jh=35902,Yh=35899,Jh=1021,Zh=1022,xi=1023,Ti=1026,Ii=1027,Ml=1028,Sl=1029,_s=1030,wl=1031;var Tl=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,Al=35840,El=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37488,kl=37489,Da=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,Gl=37813,Vl=37814,Hl=37815,Wl=37816,ql=37817,Xl=37818,Kl=37819,jl=37820,Yl=37821,Jl=36492,Zl=36494,$l=36495,Ql=36283,tc=36284,ka=36285,ec=36286;var sa=2300,Ko=2301,Uo=2302,Ah=2303,Eh=2400,Rh=2401,Ch=2402;var Cd=3200;var Na=0,Pd=1,Qn="",Sn="srgb",ra="srgb-linear",aa="linear",Ie="srgb";var Fo=7680;var Id=519,Ld=512,Dd=513,kd=514,$h=515,Nd=516,Ud=517,Qh=518,tu=519,Fd=35044,Vs=35048;var eu="300 es",ni=2e3,pr=2001;function Dm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var km={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(km.Float16Array=Float16Array);function Nm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Od(){let s=mr("canvas");return s.style.display="block",s}var Cf={},gr=null;function nu(...s){let t="THREE."+s.shift();gr?gr("log",t,...s):console.log(t,...s)}function Bd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function te(...s){s=Bd(s);let t="THREE."+s.shift();if(gr)gr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=Bd(s);let t="THREE."+s.shift();if(gr)gr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ii(...s){let t=s.join(" ");t in Cf||(Cf[t]=!0,te(...s))}function zd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gd={[Bo]:Bo,[Go]:Wo,[Vo]:Vo,[dr]:Ho,[zo]:zo,[Wo]:Go,[qo]:qo,[Ho]:dr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qc=Math.PI/180,jo=180/Math.PI;function Ua(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function de(s,t,e){return Math.max(t,Math.min(e,s))}function Um(s,t){return(s%t+t)%t}function th(s,t,e){return(1-e)*s+e*t}function nc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function iu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Om(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var cu=class cu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cu.prototype.isVector2=!0;var Wt=cu,Ei=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],f=n[i+2],h=n[i+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==u||c!==d||f!==p){let g=l*u+c*d+f*p+h*x;g<0&&(u=-u,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+u*o,c=c*m+d*o,f=f*m+p*o,h=h*m+x*o}else{l=l*m+u*o,c=c*m+d*o,f=f*m+p*o,h=h*m+x*o;let v=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=v,c*=v,f*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],f=n[i+3],h=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*h+l*d-c*u,t[e+1]=l*p+f*u+c*h-o*d,t[e+2]=c*p+f*d+o*u-l*h,t[e+3]=f*p-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(i/2),h=o(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+i*c-r*l,this._y=i*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-i*o,this._w=a*f-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hu=class hu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),f=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=i+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hu.prototype.isVector3=!0;var W=hu,eh=new W,Pf=new Ei,uu=class uu{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],M=i[4],S=i[7],R=i[2],T=i[5],b=i[8];return r[0]=a*x+o*v+l*R,r[3]=a*g+o*M+l*T,r[6]=a*m+o*S+l*b,r[1]=c*x+f*v+h*R,r[4]=c*g+f*M+h*T,r[7]=c*m+f*S+h*b,r[2]=u*x+d*v+p*R,r[5]=u*g+d*M+p*T,r[8]=u*m+d*S+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,p=e*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(i*c-f*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(f*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uu.prototype.isMatrix3=!0;var se=uu,nh=new se,If=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bm(){let s={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qn?aa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ra]:{primaries:t,whitePoint:n,transfer:aa,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),s}var _e=Bm();function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zs,Yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=mr("canvas")),Zs.width=t.width,Zs.height=t.height;let i=Zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zm=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ua(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ih(i[a].image)):r.push(ih(i[a]))}else r=ih(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ih(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Gm=0,sh=new W,Dn=class s extends Ai{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=wi,i=wi,r=vn,a=zs,o=xi,l=qn,c=s.DEFAULT_ANISOTROPY,f=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ua(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Wh;Dn.DEFAULT_ANISOTROPY=1;var fu=class fu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,S=(d+1)/2,R=(m+1)/2,T=(f+u)/4,b=(h+x)/4,_=(p+g)/4;return M>S&&M>R?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=b/n):S>R?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=T/i,r=_/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=b/r,i=_/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(h-x)/v,this.z=(u-f)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fu.prototype.isVector4=!0;var De=fu,Jo=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new br(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oa=class extends Dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var gl=class gl{constructor(t,e,n,i,r,a,o,l,c,f,h,u,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,f,h,u,d,p,x,g)}set(t,e,n,i,r,a,o,l,c,f,h,u,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),a=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,p=o*f,x=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,p=c*f,x=c*h;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,p=c*f,x=c*h;e[0]=u-x*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*h,p=o*f,x=o*h;e[0]=l*f,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*h,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*f,e[4]=x-u*h,e[8]=p*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+p,e[10]=u-x*h}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+x,e[5]=a*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*f,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vm,t,Hm)}lookAt(t,e,n){let i=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),hs.crossVectors(n,Kn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),hs.crossVectors(n,Kn)),hs.normalize(),lo.crossVectors(Kn,hs),i[0]=hs.x,i[4]=lo.x,i[8]=Kn.x,i[1]=hs.y,i[5]=lo.y,i[9]=Kn.y,i[2]=hs.z,i[6]=lo.z,i[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],M=n[7],S=n[11],R=n[15],T=i[0],b=i[4],_=i[8],w=i[12],y=i[1],E=i[5],I=i[9],A=i[13],L=i[2],N=i[6],H=i[10],D=i[14],U=i[3],B=i[7],q=i[11],ct=i[15];return r[0]=a*T+o*y+l*L+c*U,r[4]=a*b+o*E+l*N+c*B,r[8]=a*_+o*I+l*H+c*q,r[12]=a*w+o*A+l*D+c*ct,r[1]=f*T+h*y+u*L+d*U,r[5]=f*b+h*E+u*N+d*B,r[9]=f*_+h*I+u*H+d*q,r[13]=f*w+h*A+u*D+d*ct,r[2]=p*T+x*y+g*L+m*U,r[6]=p*b+x*E+g*N+m*B,r[10]=p*_+x*I+g*H+m*q,r[14]=p*w+x*A+g*D+m*ct,r[3]=v*T+M*y+S*L+R*U,r[7]=v*b+M*E+S*N+R*B,r[11]=v*_+M*I+S*H+R*q,r[15]=v*w+M*A+S*D+R*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*d-c*u,M=o*d-c*h,S=o*u-l*h,R=a*d-c*f,T=a*u-l*f,b=a*h-o*f;return e*(x*v-g*M+m*S)-n*(p*v-g*R+m*T)+i*(p*M-x*R+m*b)-r*(p*S-x*T+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-n*a,M=e*l-i*a,S=e*c-r*a,R=n*l-i*o,T=n*c-r*o,b=i*c-r*l,_=f*x-h*p,w=f*g-u*p,y=f*m-d*p,E=h*g-u*x,I=h*m-d*x,A=u*m-d*g,L=v*A-M*I+S*E+R*y-T*w+b*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return t[0]=(o*A-l*I+c*E)*N,t[1]=(i*I-n*A-r*E)*N,t[2]=(x*b-g*T+m*R)*N,t[3]=(u*T-h*b-d*R)*N,t[4]=(l*y-a*A-c*w)*N,t[5]=(e*A-i*y+r*w)*N,t[6]=(g*S-p*b-m*M)*N,t[7]=(f*b-u*S+d*M)*N,t[8]=(a*I-o*y+c*_)*N,t[9]=(n*y-e*I-r*_)*N,t[10]=(p*T-x*S+m*v)*N,t[11]=(h*S-f*T-d*v)*N,t[12]=(o*w-a*E-l*_)*N,t[13]=(e*E-n*w+i*_)*N,t[14]=(x*M-p*R-g*v)*N,t[15]=(f*R-h*M+u*v)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,f*o+n,f*l-i*a,0,c*l-i*o,f*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,p=r*h,x=a*f,g=a*h,m=o*h,v=l*c,M=l*f,S=l*h,R=n.x,T=n.y,b=n.z;return i[0]=(1-(x+m))*R,i[1]=(d+S)*R,i[2]=(p-M)*R,i[3]=0,i[4]=(d-S)*T,i[5]=(1-(u+m))*T,i[6]=(g+v)*T,i[7]=0,i[8]=(p+M)*b,i[9]=(g-v)*b,i[10]=(1-(u+x))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=$s.set(i[0],i[1],i[2]).length(),o=$s.set(i[4],i[5],i[6]).length(),l=$s.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,f=1/o,h=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=f,ui.elements[5]*=f,ui.elements[6]*=f,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,e.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=ni,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ni)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===pr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ni,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ni)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===pr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};gl.prototype.isMatrix4=!0;var be=gl,$s=new W,ui=new be,Vm=new W(0,0,0),Hm=new W(1,1,1),hs=new W,lo=new W,Kn=new W,Df=new be,kf=new Ei,si=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],f=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Df,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kf.setFromEuler(this),this.setFromQuaternion(kf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wm=0,Nf=new W,Qs=new Ei,Vi=new be,co=new W,$r=new W,qm=new W,Xm=new Ei,Uf=new W(1,0,0),Ff=new W(0,1,0),Of=new W(0,0,1),Bf={type:"added"},Km={type:"removed"},tr={type:"childadded",child:null},rh={type:"childremoved",child:null},ah=!0,oh=!0,ze=class s extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,e=new si,n=new Ei,i=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new be},normalMatrix:{value:new se}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=ah,this.matrixWorldAutoUpdate=oh,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Uf,t)}rotateY(t){return this.rotateOnAxis(Ff,t)}rotateZ(t){return this.rotateOnAxis(Of,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uf,t)}translateY(t){return this.translateOnAxis(Ff,t)}translateZ(t){return this.translateOnAxis(Of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt($r,co,this.up):Vi.lookAt(co,$r,this.up),this.quaternion.setFromRotationMatrix(Vi),i&&(Vi.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(Vi),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bf),tr.child=t,this.dispatchEvent(tr),tr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Km),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bf),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Xm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oh=t}};ze.DEFAULT_UP=new W(0,1,0);var wn=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},jm={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Is={h:0,s:0,l:0};function lh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=Um(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lh(a,r,t+1/3),this.g=lh(a,r,t),this.b=lh(a,r,t-1/3)}return _e.colorSpaceToWorking(this,i),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=Vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return _e.workingToColorSpace(Ln.copy(this),t),Math.round(de(Ln.r*255,0,255))*65536+Math.round(de(Ln.g*255,0,255))*256+Math.round(de(Ln.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,i=Ln.g,r=Ln.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Sn){_e.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,i=Ln.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Is),fi.s===0&&(fi.h=Is.h),Is.s===0&&(Is.h=fi.h);let n=th(fi.h,Is.h,e),i=th(fi.s,Is.s,e),r=th(fi.l,Is.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Ut;Ut.NAMES=Vd;var ca=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ha=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yi=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new W,Hi=new W,ch=new W,Wi=new W,er=new W,nr=new W,zf=new W,hh=new W,uh=new W,fh=new W,dh=new De,ph=new De,mh=new De,ua=class s{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),di.subVectors(t,e),i.cross(di);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){di.subVectors(i,e),Hi.subVectors(n,e),ch.subVectors(t,e);let a=di.dot(di),o=di.dot(Hi),l=di.dot(ch),c=Hi.dot(Hi),f=Hi.dot(ch),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,p=(a*f-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,n),mh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(dh,r.x),a.addScaledVector(ph,r.y),a.addScaledVector(mh,r.z),a}static isFrontFacing(t,e,n,i){return di.subVectors(n,e),Hi.subVectors(t,e),di.cross(Hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),di.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;er.subVectors(i,n),nr.subVectors(r,n),hh.subVectors(t,n);let l=er.dot(hh),c=nr.dot(hh);if(l<=0&&c<=0)return e.copy(n);uh.subVectors(t,i);let f=er.dot(uh),h=nr.dot(uh);if(f>=0&&h<=f)return e.copy(i);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(er,a);fh.subVectors(t,r);let d=er.dot(fh),p=nr.dot(fh);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(nr,o);let g=f*p-d*h;if(g<=0&&h-f>=0&&d-p>=0)return zf.subVectors(r,i),o=(h-f)/(h-f+(d-p)),e.copy(i).addScaledVector(zf,o);let m=1/(g+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector(er,a).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qr),uo.subVectors(this.max,Qr),ir.subVectors(t.a,Qr),sr.subVectors(t.b,Qr),rr.subVectors(t.c,Qr),!gh(Ym,ir,sr,rr,uo)))return!1;us.subVectors(sr,ir),fs.subVectors(rr,sr),Ls.subVectors(ir,rr);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Ls.z,Ls.y,us.z,0,-us.x,fs.z,0,-fs.x,Ls.z,0,-Ls.x,-us.y,us.x,0,-fs.y,fs.x,0,-Ls.y,Ls.x,0];return gh(e,ir,sr,rr,uo)?(fo.crossVectors(us,fs),e=[fo.x,fo.y,fo.z],gh(e,ir,sr,rr,uo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new W,new W,new W,new W,new W,new W,new W,new W],pi=new W,ho=new Ri,ir=new W,sr=new W,rr=new W,us=new W,fs=new W,Ls=new W,Qr=new W,uo=new W,fo=new W,Ds=new W,Ym=[1,0,0,0,1,0,0,0,1];function gh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ds.fromArray(s,r);let o=i.x*Math.abs(Ds.x)+i.y*Math.abs(Ds.y)+i.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),f=n.dot(Ds);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var an=new W,po=new Wt,Jm=0,Be=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fd,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?iu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Om(t,this.array)}};var vr=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zm=new Ri,ta=new W,bh=new W,ps=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ta,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(bh)),this.expandByPoint(ta.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$m=0,ei=new be,xh=new ze,ar=new W,jn=new Ri,ea=new Ri,Mi=new W,mo=new W,go=new W,He=class s extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dm(t)?yr:vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,jn.min),go.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(mo.addVectors(jn.min,ea.min),go.addVectors(jn.max,ea.max),jn.expandByPoint(mo),jn.expandByPoint(go)):(jn.expandByPoint(ea.min),jn.expandByPoint(ea.max))}jn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Mi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Mi.fromBufferAttribute(o,c),l&&(ar.fromBufferAttribute(t,c),Mi.add(ar)),i=Math.max(i,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new W,l[w]=new W;let f=new W,h=new W,u=new W,d=new Wt,p=new Wt,x=new Wt,g=new W,m=new W;function v(w,y,E){c[w]=c[y]=c[E]=1,f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,E),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,y),x.fromBufferAttribute(r,E),h.sub(f),u.sub(f),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(I),o[w].add(g),o[y].add(g),o[E].add(g),l[w].add(m),l[y].add(m),l[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,y=M.length;w<y;++w){let E=M[w],I=E.start,A=E.count;for(let L=I,N=Math.min(t.count,I+A);L<N;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let S=new W,R=new W,T=new W,b=new W;function _(w){T.fromBufferAttribute(i,w),b.copy(T);let y=o[w];S.copy(y),S.sub(T.multiplyScalar(T.dot(y))).normalize(),S.lengthSq()===0&&(Math.abs(b.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(b,S).normalize()),R.crossVectors(b,y);let I=R.dot(l[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,I)}for(let w=0,y=n.count;w<y;++w)c[w]&&_(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new W,r=new W,a=new W,o=new W,l=new W,c=new W,f=new W,h=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(i,r),f.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(i,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let m=0;m<f;m++)u[p++]=c[d++]}return new Be(u,f,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vh=new W,Qm=new W,t0=new se,mi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=vh.subVectors(n,e).cross(Qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(vh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||t0.getNormalMatrix(t),i=this.coplanarPoint(vh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},e0=0,Ji=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Ua(),this.name="",this.type="Material",this.blending=Ar,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Bs,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bo=new W,Gf=new W,fa=class extends ze{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){bo.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(bo);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){bo.setFromMatrixPosition(t.matrixWorld),Gf.setFromMatrixPosition(this.matrixWorld);let n=bo.distanceTo(Gf)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Xi=new W,yh=new W,xo=new W,vo=new W,$o=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yh.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),vo.copy(this.origin).sub(yh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xo),o=vo.dot(this.direction),l=-vo.dot(xo),c=vo.lengthSq(),f=Math.abs(1-a*a),h,u,d,p;if(f>0)if(h=a*l-o,u=a*o-l,p=r*f,h>=0)if(u>=-p)if(u<=p){let x=1/f;h*=x,u*=x,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(yh).addScaledVector(xo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,S=Math.abs(l),R=Math.abs(c),T=Math.abs(f),b,_,w,y,E,I,A,L,N,H,D,U;if(S>=R&&S>=T?(w=l,I=h,N=p,U=m,l>=0?(b=c,_=f,y=u,E=d,A=x,L=g,H=v,D=M):(b=f,_=c,y=d,E=u,A=g,L=x,H=M,D=v)):R>=T?(w=c,I=u,N=x,U=v,c>=0?(b=f,_=l,y=d,E=h,A=g,L=p,H=M,D=m):(b=l,_=f,y=h,E=d,A=p,L=g,H=m,D=M)):(w=f,I=d,N=g,U=M,f>=0?(b=l,_=c,y=h,E=u,A=p,L=x,H=m,D=v):(b=c,_=l,y=u,E=h,A=x,L=p,H=v,D=m)),w===0)return null;let B=b/w,q=_/w,ct=1/w,ut=y-B*I,gt=E-q*I,Z=A-B*N,bt=L-q*N,xt=H-B*U,wt=D-q*U,ht=xt*bt-wt*Z,O=ut*wt-gt*xt,Q=Z*gt-bt*ut;if(i){if(ht<0||O<0||Q<0)return null}else if((ht<0||O<0||Q<0)&&(ht>0||O>0||Q>0))return null;let X=ht+O+Q;if(X===0)return null;let G=ct*(ht*I+O*N+Q*U);return(X>0?G<0:G>0)?null:this.at(G/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vf=new be,ks=new $o,yo=new ps,Hf=new W,_o=new W,Mo=new W,So=new W,Wf=new W,qf=new W,Xf=new W,wo=new Wt,To=new Wt,Ao=new Wt,_h=new De,Eo=new De,Kf=new W,Ro=new W,oe=class extends ze{constructor(t=new He,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Eo.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(_h.fromBufferAttribute(a[c],e),o?Eo.addScaledVector(_h,h):Eo.addScaledVector(_h.sub(n),h))}n.add(Eo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(yo.containsPoint(ks.origin)===!1&&(ks.intersectSphere(yo,Hf)===null||ks.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(Vf.copy(r).invert(),ks.copy(t.ray).applyMatrix4(Vf),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,R=M;S<R;S+=3){let T=o.getX(S),b=o.getX(S+1),_=o.getX(S+2);i=Co(this,m,t,n,c,f,h,T,b,_),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),M=o.getX(g+1),S=o.getX(g+2);i=Co(this,a,t,n,c,f,h,v,M,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,R=M;S<R;S+=3){let T=S,b=S+1,_=S+2;i=Co(this,m,t,n,c,f,h,T,b,_),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,M=g+1,S=g+2;i=Co(this,a,t,n,c,f,h,v,M,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function n0(s,t,e,n,i,r,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Zn,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ro);return c<e.near||c>e.far?null:{distance:c,point:Ro.clone(),object:s}}function Co(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,_o),s.getVertexAttribute("position",l,Mo),s.getVertexAttribute("position",c,So);let f=n0(s,t,e,n,_o,Mo,So,Kf);if(f){let h=new W;ua.getBarycoord(Kf,_o,Mo,So,h),i&&(s.getVertexAttribute("uv",o,wo),s.getVertexAttribute("uv",l,To),s.getVertexAttribute("uv",c,Ao),f.uv=new Wt().addScaledVector(wo,h.x).addScaledVector(To,h.y).addScaledVector(Ao,h.z)),r&&(s.getVertexAttribute("uv1",o,wo),s.getVertexAttribute("uv1",l,To),s.getVertexAttribute("uv1",c,Ao),f.uv1=new Wt().addScaledVector(wo,h.x).addScaledVector(To,h.y).addScaledVector(Ao,h.z)),a&&(s.getVertexAttribute("normal",o,Wf),s.getVertexAttribute("normal",l,qf),s.getVertexAttribute("normal",c,Xf),f.normal=new W().addScaledVector(Wf,h.x).addScaledVector(qf,h.y).addScaledVector(Xf,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};ua.getNormal(_o,Mo,So,u.normal),f.face=u,f.barycoord=h}return f}var da=class extends Dn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ke,f=Ke,h,u){super(null,a,o,l,c,f,i,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends Be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new be,jf=new be,Po=[],Yf=new Ri,i0=new be,na=new oe,ia=new ps,Hn=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,i0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),Yf.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(Yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),ia.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),t.ray.intersectsSphere(ia)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,or),jf.multiplyMatrices(n,or),na.matrixWorld=jf,na.raycast(t,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=r,l.object=this,e.push(l)}Po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new da(new Float32Array(i*this.count),i,this.count,Ml,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ns=new ps,s0=new Wt(.5,.5),Io=new W,ms=class{constructor(t=new mi,e=new mi,n=new mi,i=new mi,r=new mi,a=new mi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],M=r[13],S=r[14],R=r[15];if(i[0].setComponents(c-a,d-f,m-p,R-v).normalize(),i[1].setComponents(c+a,d+f,m+p,R+v).normalize(),i[2].setComponents(c+o,d+h,m+x,R+M).normalize(),i[3].setComponents(c-o,d-h,m-x,R-M).normalize(),n)i[4].setComponents(l,u,g,S).normalize(),i[5].setComponents(c-l,d-u,m-g,R-S).normalize();else if(i[4].setComponents(c-l,d-u,m-g,R-S).normalize(),e===ni)i[5].setComponents(c+l,d+u,m+g,R+S).normalize();else if(e===pr)i[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=s0.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Io.x=i.normal.x>0?t.max.x:t.min.x,Io.y=i.normal.y>0?t.max.y:t.min.y,Io.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new be,Qo=class s{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ms),n[i].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ms),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var pa=class extends Dn{constructor(t=[],e=es,n,i,r,a,o,l,c,f){super(t,e,n,i,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gi=class extends Dn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Dn{constructor(t,e,n=bi,i,r,a,o=Ke,l=Ke,c,f=Ti,h=1){if(f!==Ti&&f!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,i,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ma=class extends Zi{constructor(t,e=bi,n=es,i,r,a=Ke,o=Ke,l,c=Ti){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},tn=class s extends He{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(h,2));function p(x,g,m,v,M,S,R,T,b,_,w){let y=S/b,E=R/_,I=S/2,A=R/2,L=T/2,N=b+1,H=_+1,D=0,U=0,B=new W;for(let q=0;q<H;q++){let ct=q*E-A;for(let ut=0;ut<N;ut++){let gt=ut*y-I;B[x]=gt*v,B[g]=ct*M,B[m]=L,c.push(B.x,B.y,B.z),B[x]=0,B[g]=0,B[m]=T>0?1:-1,f.push(B.x,B.y,B.z),h.push(ut/b),h.push(1-q/_),D+=1}}for(let q=0;q<_;q++)for(let ct=0;ct<b;ct++){let ut=u+ct+N*q,gt=u+ct+N*(q+1),Z=u+(ct+1)+N*(q+1),bt=u+(ct+1)+N*q;l.push(ut,gt,bt),l.push(gt,Z,bt),U+=6}o.addGroup(d,U,w),d+=U,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Us=class s extends He{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new W,f=new Wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=n+h/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Le=class s extends He{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let f=[],h=[],u=[],d=[],p=0,x=[],g=n/2,m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2));function v(){let S=new W,R=new W,T=0,b=(e-t)/n;for(let _=0;_<=r;_++){let w=[],y=_/r,E=y*(e-t)+t;for(let I=0;I<=i;I++){let A=I/i,L=A*l+o,N=Math.sin(L),H=Math.cos(L);R.x=E*N,R.y=-y*n+g,R.z=E*H,h.push(R.x,R.y,R.z),S.set(N,b,H).normalize(),u.push(S.x,S.y,S.z),d.push(A,1-y),w.push(p++)}x.push(w)}for(let _=0;_<i;_++)for(let w=0;w<r;w++){let y=x[w][_],E=x[w+1][_],I=x[w+1][_+1],A=x[w][_+1];(t>0||w!==0)&&(f.push(y,E,A),T+=3),(e>0||w!==r-1)&&(f.push(E,I,A),T+=3)}c.addGroup(m,T,0),m+=T}function M(S){let R=p,T=new Wt,b=new W,_=0,w=S===!0?t:e,y=S===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,g*y,0),u.push(0,y,0),d.push(.5,.5),p++;let E=p;for(let I=0;I<=i;I++){let L=I/i*l+o,N=Math.cos(L),H=Math.sin(L);b.x=w*H,b.y=g*y,b.z=w*N,h.push(b.x,b.y,b.z),u.push(0,y,0),T.x=N*.5+.5,T.y=H*.5*y+.5,d.push(T.x,T.y),p++}for(let I=0;I<i;I++){let A=R+I,L=E+I;S===!0?f.push(L,L+1,A):f.push(L+1,L,A),_+=3}c.addGroup(m,_,S===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class s extends Le{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tl=class s extends He{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),f(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new W,S=new W,R=new W;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],S),d(e[T+2],R),l(M,S,R,v)}function l(v,M,S,R){let T=R+1,b=[];for(let _=0;_<=T;_++){b[_]=[];let w=v.clone().lerp(S,_/T),y=M.clone().lerp(S,_/T),E=T-_;for(let I=0;I<=E;I++)I===0&&_===T?b[_][I]=w:b[_][I]=w.clone().lerp(y,I/E)}for(let _=0;_<T;_++)for(let w=0;w<2*(T-_)-1;w++){let y=Math.floor(w/2);w%2===0?(u(b[_][y+1]),u(b[_+1][y]),u(b[_][y])):(u(b[_][y+1]),u(b[_+1][y+1]),u(b[_+1][y]))}}function c(v){let M=new W;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(v),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function f(){let v=new W;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let S=g(v)/2/Math.PI+.5,R=m(v)/Math.PI+.5;a.push(S,1-R)}p(),h()}function h(){for(let v=0;v<a.length;v+=6){let M=a[v+0],S=a[v+2],R=a[v+4],T=Math.max(M,S,R),b=Math.min(M,S,R);T>.9&&b<.1&&(M<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,M){let S=v*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function p(){let v=new W,M=new W,S=new W,R=new W,T=new Wt,b=new Wt,_=new Wt;for(let w=0,y=0;w<r.length;w+=9,y+=6){v.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),T.set(a[y+0],a[y+1]),b.set(a[y+2],a[y+3]),_.set(a[y+4],a[y+5]),R.copy(v).add(M).add(S).divideScalar(3);let E=g(R);x(T,y+0,v,E),x(b,y+2,M,E),x(_,y+4,S,E)}}function x(v,M,S,R){R<0&&v.x===1&&(a[M]=v.x-1),S.x===0&&S.z===0&&(a[M]=R/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var el=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let f=n[i],u=n[i+1]-f,d=(a-f)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Wt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,i=[],r=[],a=[],o=new W,l=new be;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,f=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(de(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function su(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,d*=f,i(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Zf=new W,$f=new W,Mh=new su,Sh=new su,wh=new su,ba=class extends el{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new W){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=i[(o-1)%r]:($f.subVectors(i[0],i[1]).add(i[0]),c=$f);let h=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?f=i[(o+2)%r]:(Zf.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=Zf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Mh.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,p,x,g),Sh.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,p,x,g),wh.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,p,x,g)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),Sh.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),wh.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return n.set(Mh.calc(l),Sh.calc(l),wh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new W().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var xa=class s extends tl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ye=class s extends He{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,f=l+1,h=t/o,u=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<f;m++){let v=m*u-a;for(let M=0;M<c;M++){let S=M*h-r;p.push(S,-v,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let M=v+c*m,S=v+c*(m+1),R=v+1+c*(m+1),T=v+1+c*m;d.push(M,S,T),d.push(S,R,T)}this.setIndex(d),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Pi=class s extends He{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new W,u=new W,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],M=m/n,S=a+M*o,R=t*Math.cos(S),T=Math.sqrt(t*t-R*R),b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let _=0;_<=e;_++){let w=_/e,y=i+w*r;h.x=-T*Math.cos(y),h.y=R,h.z=T*Math.sin(y),p.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),g.push(w+b,1-M),v.push(c++)}f.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let M=f[m][v+1],S=f[m][v],R=f[m+1][v],T=f[m+1][v+1];(m!==0||a>0)&&d.push(M,S,T),(m!==n-1||l<Math.PI)&&d.push(S,R,T)}this.setIndex(d),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Hs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Qf(i))i.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Qf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function kn(s){let t={};for(let e=0;e<s.length;e++){let n=Hs(s[e]);for(let i in n)t[i]=n[i]}return t}function Qf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function r0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ru(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Ws={clone:Hs,merge:kn},a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=r0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new De().fromArray(i.value);break;case"m3":this.uniforms[n].value=new se().fromArray(i.value);break;case"m4":this.uniforms[n].value=new be().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nl=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},On=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},va=class extends On{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Yn=class extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},il=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Lo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var gs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends gs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,o=2*e-n;break;case Ch:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:a=t,l=2*n-e;break;case Ch:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*x+.5*p,S=d*g-d*x;for(let R=0;R!==o;++R)r[R]=m*a[f+R]+v*a[c+R]+M*a[l+R]+S*a[h+R];return r}},al=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(i-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},ol=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ll=class extends gs{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let p=(n-e)/(i-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*u+p*2,v=h[m],M=h[m+1],S=t*u+p*2,R=f[S],T=f[S+1],b=c0(n,e,v,R,i);r[p]=Hd(b,x,M,T,g)}return r}};function Hd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function l0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function c0(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Hd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=l0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Lo(t.settings)&&(n.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break;case Ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Lo(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Lo(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Nm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Lo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function td(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function ed(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ko;var bs=class extends Jn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=sa;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}};cl.prototype.ValueTypeName="color";var hl=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}};hl.prototype.ValueTypeName="number";var ul=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let f=c+o;c!==f;c+=4)Ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},ya=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Jn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=sa;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}};fl.prototype.ValueTypeName="vector";var Oo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(nd(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!nd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function nd(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var dl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&i.onStart!==void 0&&i.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,i.onProgress!==void 0&&i.onProgress(f,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wd=new dl,_r=class{constructor(t){this.manager=t!==void 0?t:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_r.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=new WeakMap,pl=class extends _r{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Oo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=cr.get(a);h===void 0&&(h=[],cr.set(a,h)),h.push({onLoad:e,onError:i})}return a}let o=mr("img");function l(){f(),e&&e(this);let h=cr.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}cr.delete(this),r.manager.itemEnd(t)}function c(h){f(),i&&i(h),Oo.remove(`image:${t}`);let u=cr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(h)}cr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Oo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var _a=class extends _r{constructor(t){super(t)}load(t,e,n,i){let r=new Dn,a=new pl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Mr=class extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ma=class extends Mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Th=new be,id=new W,sd=new W,Sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;id.setFromMatrixPosition(t.matrixWorld),e.position.copy(id),sd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===pr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Do=new W,ko=new Ei,Si=new W,wa=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Do,ko,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,ko,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Do,ko,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,ko,Si.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ds=new W,rd=new Wt,ad=new Wt,xn=class extends wa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(Qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,rd,ad),e.subVectors(ad,rd)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ph=class extends Sa{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Ta=class extends Mr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qi=class extends wa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ih=class extends Sa{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends Mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fs=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var hr=-90,ur=1,wr=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new xn(hr,ur,t,e);i.layers=this.layers,this.add(i);let r=new xn(hr,ur,t,e);r.layers=this.layers,this.add(r);let a=new xn(hr,ur,t,e);a.layers=this.layers,this.add(a);let o=new xn(hr,ur,t,e);o.layers=this.layers,this.add(o);let l=new xn(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new xn(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ml=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Aa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=h0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function h0(){this._document.hidden===!1&&this.reset()}var au="\\[\\]\\.:\\/",u0=new RegExp("["+au+"]","g"),ou="[^"+au+"]",f0="[^"+au.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",ou),p0=/(WCOD+)?/.source.replace("WCOD",f0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),b0=new RegExp("^"+d0+p0+m0+g0+"$"),x0=["material","materials","bones","map"],No=["__proto__","constructor","prototype"],Lh=class{constructor(t,e,n){let i=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(t){let e=b0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);x0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(No.includes(n)||No.includes(e.objectIndex)||No.includes(i)||No.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Lh;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=new Float32Array(1);var du=class du{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};du.prototype.isMatrix2=!0;var Dh=du;function lu(s,t,e,n){let i=v0(n);switch(e){case Jh:return s*t;case Ml:return s*t/i.components*i.byteLength;case Sl:return s*t/i.components*i.byteLength;case _s:return s*t*2/i.components*i.byteLength;case wl:return s*t*2/i.components*i.byteLength;case Zh:return s*t*3/i.components*i.byteLength;case xi:return s*t*4/i.components*i.byteLength;case Tl:return s*t*4/i.components*i.byteLength;case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ia:case La:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:case Cl:return Math.max(s,16)*Math.max(t,8)/4;case Al:case Rl:return Math.max(s,8)*Math.max(t,8)/2;case Pl:case Il:case Dl:case kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Da:case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Zl:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ql:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ka:case ec:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v0(s){switch(s){case qn:case Xh:return{byteLength:1,components:1};case Pr:case Kh:case en:return{byteLength:2,components:1};case yl:case _l:return{byteLength:2,components:4};case bi:case vl:case Bn:return{byteLength:4,components:1};case jh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function E0(s){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,u=f.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,f,h),l.onUploadCallback();let p;if(f instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=s.HALF_FLOAT;else if(f instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=s.SHORT;else if(f instanceof Uint32Array)p=s.UNSIGNED_INT;else if(f instanceof Int32Array)p=s.INT;else if(f instanceof Int8Array)p=s.BYTE;else if(f instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let h=c.array,u=c.updateRanges;if(s.bindBuffer(f,l),u.length===0)s.bufferSubData(f,0,h);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];s.bufferSubData(f,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vg=`#ifdef USE_ANISOTROPY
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,Tg=`uniform sampler2D dfgLUT;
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
}`,Ag=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ib=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ab=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ub=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fb=`float getShadowMask() {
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
}`,db=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pb=`#ifdef USE_SKINNING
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
#endif`,mb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gb=`#ifdef USE_SKINNING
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
#endif`,bb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_b=`#ifdef USE_TRANSMISSION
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
#endif`,Mb=`#ifdef USE_TRANSMISSION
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
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rb=`uniform sampler2D t2D;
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
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`uniform float backgroundBlurriness;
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`#include <common>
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
}`,kb=`#if DEPTH_PACKING == 3200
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
}`,Nb=`#define DISTANCE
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
}`,Ub=`#define DISTANCE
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`uniform float scale;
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
}`,zb=`uniform vec3 diffuse;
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
}`,Gb=`#include <common>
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
}`,Vb=`uniform vec3 diffuse;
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
}`,Hb=`#define LAMBERT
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
}`,Wb=`#define LAMBERT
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
}`,qb=`#define MATCAP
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
}`,Xb=`#define MATCAP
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
}`,Kb=`#define NORMAL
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
}`,jb=`#define NORMAL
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
}`,Yb=`#define PHONG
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
}`,Jb=`#define PHONG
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
}`,Zb=`#define STANDARD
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
}`,$b=`#define STANDARD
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
}`,Qb=`#define TOON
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
}`,tx=`#define TOON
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
}`,ex=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:R0,alphahash_pars_fragment:C0,alphamap_fragment:P0,alphamap_pars_fragment:I0,alphatest_fragment:L0,alphatest_pars_fragment:D0,aomap_fragment:k0,aomap_pars_fragment:N0,batching_pars_vertex:U0,batching_vertex:F0,begin_vertex:O0,beginnormal_vertex:B0,bsdfs:z0,iridescence_fragment:G0,bumpmap_pars_fragment:V0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:X0,color_fragment:K0,color_pars_fragment:j0,color_pars_vertex:Y0,color_vertex:J0,common:Z0,defaultnormal_vertex:$0,displacementmap_pars_vertex:Q0,displacementmap_vertex:tg,emissivemap_fragment:eg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:ag,envmap_pars_fragment:og,envmap_pars_vertex:lg,envmap_physical_pars_fragment:vg,envmap_vertex:cg,fog_vertex:hg,fog_pars_vertex:ug,fog_fragment:fg,fog_pars_fragment:dg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:bg,lights_pars_begin:xg,lights_toon_fragment:yg,lights_toon_pars_fragment:_g,lights_phong_fragment:Mg,lights_phong_pars_fragment:Sg,lights_physical_fragment:wg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ag,lights_fragment_maps:Eg,lights_fragment_end:Rg,lightprobes_pars_fragment:Cg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Dg,map_fragment:kg,map_pars_fragment:Ng,map_particle_fragment:Ug,map_particle_pars_fragment:Fg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Bg,morphinstance_vertex:zg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Wg,normal_fragment_begin:qg,normal_fragment_maps:Xg,normal_pars_fragment:Kg,normal_pars_vertex:jg,normal_vertex:Yg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:tb,opaque_fragment:eb,packing:nb,premultiplied_alpha_fragment:ib,project_vertex:sb,dithering_fragment:rb,dithering_pars_fragment:ab,roughnessmap_fragment:ob,roughnessmap_pars_fragment:lb,shadowmap_pars_fragment:cb,shadowmap_pars_vertex:hb,shadowmap_vertex:ub,shadowmask_pars_fragment:fb,skinbase_vertex:db,skinning_pars_vertex:pb,skinning_vertex:mb,skinnormal_vertex:gb,specularmap_fragment:bb,specularmap_pars_fragment:xb,tonemapping_fragment:vb,tonemapping_pars_fragment:yb,transmission_fragment:_b,transmission_pars_fragment:Mb,uv_pars_fragment:Sb,uv_pars_vertex:wb,uv_vertex:Tb,worldpos_vertex:Ab,background_vert:Eb,background_frag:Rb,backgroundCube_vert:Cb,backgroundCube_frag:Pb,cube_vert:Ib,cube_frag:Lb,depth_vert:Db,depth_frag:kb,distance_vert:Nb,distance_frag:Ub,equirect_vert:Fb,equirect_frag:Ob,linedashed_vert:Bb,linedashed_frag:zb,meshbasic_vert:Gb,meshbasic_frag:Vb,meshlambert_vert:Hb,meshlambert_frag:Wb,meshmatcap_vert:qb,meshmatcap_frag:Xb,meshnormal_vert:Kb,meshnormal_frag:jb,meshphong_vert:Yb,meshphong_frag:Jb,meshphysical_vert:Zb,meshphysical_frag:$b,meshtoon_vert:Qb,meshtoon_frag:tx,points_vert:ex,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ax},Ba=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new tn(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:ts});r.uniforms.tEquirect.value=e;let a=new oe(i,r),o=e.minFilter;return e.minFilter===zs&&(e.minFilter=vn),new wr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},rc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wr(1,10,null),this._boxMesh=new oe(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===es||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ac(s,t,e){return new Ba(s,{minFilter:zs,generateMipmaps:t,type:en,colorSpace:ra,depthBuffer:e})}function Dr(s,t,e){return new Re({name:s,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Tn,blending:ts,depthTest:!1,depthWrite:!1})}function qd(s){return Dr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xd(s){return Dr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ox=256,Kd=256,lx=512,gu=class{constructor(t){this._cubeMapGenerator=new rc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(nc(6/r),16),ox),o=Math.min(2*a,Kd),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ac(a,!1,!1),n.texture.minFilter=vn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=cx());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===es||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nc(i),Kd),lx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function cx(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Di={basic:{uniforms:kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:kn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:kn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:kn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:kn([Dt.points,Dt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:kn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:kn([Dt.common,Dt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:kn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:kn([Dt.sprite,Dt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:kn([Dt.common,Dt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:kn([Dt.lights,Dt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Di.physical={uniforms:kn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var ic={r:0,b:0,g:0},hx=new be,dp=new se;dp.set(-1,0,0,0,1,0,0,0,1);function ux(s,t,e,n,i,r){let a=new Ut(0),o=i===!0?0:1,l,c,f=null,h=0,u=null,d=new WeakMap,p=null;function x(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let b=T.mapping;(b===es||b===ys||b===Ea||b===Ra)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(R):T=t.get(T)}return T}function g(R){let T=R.background,b=d.get(R);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(R,b));let _=R.backgroundBlurriness;if(b.texture!==T||b.version!==T.pmremVersion||b.blurriness!==_){let w=T.image;if(!(w&&(T.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;p===null&&(p=new gu(s)),b.renderTarget=p.fromTexture(T,_,b.renderTarget),b.texture!==T&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),T.addEventListener("dispose",b.onTextureDispose),b.texture=T),b.version=T.pmremVersion,b.blurriness=_}return b.renderTarget.texture}function m(R){let T=!1,b=x(R);b===null?M(a,o):b&&b.isColor&&(M(b,1),T=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(R,T){let b=x(T);b&&b.isCubeTexture?(c===void 0&&(c=new oe(new tn(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Hs(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dp),c.material.toneMapped=_e.getTransfer(b.colorSpace)!==Ie,(f!==b||h!==b.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,f=b,h=b.version,u=s.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new oe(new Ye(2,2),new Re({name:"BackgroundMaterial",uniforms:Hs(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=_e.getTransfer(b.colorSpace)!==Ie,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||h!==b.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,f=b,h=b.version,u=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function M(R,T){R.getRGB(ic,ru(s)),e.buffers.color.setClear(ic.r,ic.g,ic.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,M(a,o)},render:m,addToRenderList:v,dispose:S}}function fx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(E,I,A,L,N){let H=!1,D=h(E,L,A,I);r!==D&&(r=D,c(r.object)),H=d(E,L,A,N),H&&p(E,L,A,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(E,I,A,L),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function c(E){return s.bindVertexArray(E)}function f(E){return s.deleteVertexArray(E)}function h(E,I,A,L){let N=L.wireframe===!0,H=n[I.id];H===void 0&&(H={},n[I.id]=H);let D=E.isInstancedMesh===!0?E.id:0,U=H[D];U===void 0&&(U={},H[D]=U);let B=U[A.id];B===void 0&&(B={},U[A.id]=B);let q=B[N];return q===void 0&&(q=u(l()),B[N]=q),q}function u(E){let I=[],A=[],L=[];for(let N=0;N<e;N++)I[N]=0,A[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:A,attributeDivisors:L,object:E,attributes:{},index:null}}function d(E,I,A,L){let N=r.attributes,H=I.attributes,D=0,U=A.getAttributes();for(let B in U)if(U[B].location>=0){let ct=N[B],ut=H[B];if(ut===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(ut=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(ut=E.instanceColor)),ct===void 0||ct.attribute!==ut||ut&&ct.data!==ut.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function p(E,I,A,L){let N={},H=I.attributes,D=0,U=A.getAttributes();for(let B in U)if(U[B].location>=0){let ct=H[B];ct===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(ct=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(ct=E.instanceColor));let ut={};ut.attribute=ct,ct&&ct.data&&(ut.data=ct.data),N[B]=ut,D++}r.attributes=N,r.attributesNum=D,r.index=L}function x(){let E=r.newAttributes;for(let I=0,A=E.length;I<A;I++)E[I]=0}function g(E){m(E,0)}function m(E,I){let A=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;A[E]=1,L[E]===0&&(s.enableVertexAttribArray(E),L[E]=1),N[E]!==I&&(s.vertexAttribDivisor(E,I),N[E]=I)}function v(){let E=r.newAttributes,I=r.enabledAttributes;for(let A=0,L=I.length;A<L;A++)I[A]!==E[A]&&(s.disableVertexAttribArray(A),I[A]=0)}function M(E,I,A,L,N,H,D){D===!0?s.vertexAttribIPointer(E,I,A,N,H):s.vertexAttribPointer(E,I,A,L,N,H)}function S(E,I,A,L){x();let N=L.attributes,H=A.getAttributes(),D=I.defaultAttributeValues;for(let U in H){let B=H[U];if(B.location>=0){let q=N[U];if(q===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(q=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(q=E.instanceColor)),q!==void 0){let ct=q.normalized,ut=q.itemSize,gt=t.get(q);if(gt===void 0)continue;let Z=gt.buffer,bt=gt.type,xt=gt.bytesPerElement,wt=bt===s.INT||bt===s.UNSIGNED_INT||q.gpuType===vl;if(q.isInterleavedBufferAttribute){let ht=q.data,O=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Q=q.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let X=0;X<B.locationSize;X++)m(B.location+X,ht.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let X=0;X<B.locationSize;X++)g(B.location+X);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let X=0;X<B.locationSize;X++)M(B.location+X,ut/B.locationSize,bt,ct,O*xt,(Q+ut/B.locationSize*X)*xt,wt)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<B.locationSize;ht++)m(B.location+ht,q.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<B.locationSize;ht++)g(B.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ht=0;ht<B.locationSize;ht++)M(B.location+ht,ut/B.locationSize,bt,ct,ut*xt,ut/B.locationSize*ht*xt,wt)}}else if(D!==void 0){let ct=D[U];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(B.location,ct);break;case 3:s.vertexAttrib3fv(B.location,ct);break;case 4:s.vertexAttrib4fv(B.location,ct);break;default:s.vertexAttrib1fv(B.location,ct)}}}}v()}function R(){w();for(let E in n){let I=n[E];for(let A in I){let L=I[A];for(let N in L){let H=L[N];for(let D in H)f(H[D].object),delete H[D];delete L[N]}}delete n[E]}}function T(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let A in I){let L=I[A];for(let N in L){let H=L[N];for(let D in H)f(H[D].object),delete H[D];delete L[N]}}delete n[E.id]}function b(E){for(let I in n){let A=n[I];for(let L in A){let N=A[L];if(N[E.id]===void 0)continue;let H=N[E.id];for(let D in H)f(H[D].object),delete H[D];delete N[E.id]}}}function _(E){for(let I in n){let A=n[I],L=E.isInstancedMesh===!0?E.id:0,N=A[L];if(N!==void 0){for(let H in N){let D=N[H];for(let U in D)f(D[U].object),delete D[U];delete N[H]}delete A[L],Object.keys(A).length===0&&delete n[I]}}}function w(){y(),a=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function dx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(s.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function px(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==xi&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let _=b===en&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==qn&&b!==Bn&&!_&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(te("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:R,samples:T}}function mx(s){let t=this,e=null,n=0,i=!1,r=!1,a=new mi,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?f(null):c();else{let v=r?0:n,M=v*4,S=m.clippingState||null;l.value=S,S=f(p,u,M,d);for(let R=0;R!==M;++R)S[R]=e[R];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,S=d;M!==x;++M,S+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var jd=256,gx=3,bx=20,pp=256,mp=16,xx=3,vx=new W,yx=new Ut,Lr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=vx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(yx));let g=new wr(n,i,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jd,nc(t))}_fromTexture(t,e){t.mapping===es||t.mapping===ys?this._setSize(t.image.length===0?jd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ac(t,!1,!1),n=Math.log2(t)-gx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=Mx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/mp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-xx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(pp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function _x(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pp}u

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
	`)}function Mx(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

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
	`)}function Sx(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bx}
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
	`)}function wx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ea||d===Ra)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Ba(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ea||d===Ra,x=d===es||d===ys;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Lr(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Lr(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===Ea?u.mapping=es:d===Ra&&(u.mapping=ys),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function Tx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ii("WebGLRenderer: "+n+" extension not supported."),i}}}function Ax(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,M=g.count>=65535?yr:vr,S=new M(Math.ceil(v/3)*6,1),R=S.array;if(x!==null){let b=x.array;m=x.version;for(let _=0,w=0;_<v;_+=3){let y=b[_+0],E=b[_+1],I=b[_+2];R[w++]=y,R[w++]=E,R[w++]=E,R[w++]=I,R[w++]=I,R[w++]=y}}else{m=g.version;for(let b=0,_=0;b<v;b+=3){let w=b+0,y=b+1,E=b+2;R[_++]=w,R[_++]=y,R[_++]=y,R[_++]=E,R[_++]=E,R[_++]=w}}S.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,S)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function Ex(s,t,e){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){s.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,h*a,d),e.update(u,n,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Rx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Cx(s,t,e){let n=new WeakMap,i=new De;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==h){let w=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let S=o.attributes.position.count*M,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*R*4*h),b=new oa(T,S,R,h);b.type=Bn,b.needsUpdate=!0;let _=M*4;for(let y=0;y<h;y++){let E=g[y],I=m[y],A=v[y],L=S*R*4*y;for(let N=0;N<E.count;N++){let H=N*_;d===!0&&(i.fromBufferAttribute(E,N),T[L+H+0]=i.x,T[L+H+1]=i.y,T[L+H+2]=i.z,T[L+H+3]=0),p===!0&&(i.fromBufferAttribute(I,N),T[L+H+4]=i.x,T[L+H+5]=i.y,T[L+H+6]=i.z,T[L+H+7]=0),x===!0&&(i.fromBufferAttribute(A,N),T[L+H+8]=i.x,T[L+H+9]=i.y,T[L+H+10]=i.z,T[L+H+11]=A.itemSize===4?i.w:1)}}u={count:h,texture:b,size:new Wt(S,R)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Px(s,t,e,n,i){let r=new WeakMap;function a(c){let f=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Ix={[Oh]:"LINEAR_TONE_MAPPING",[Bh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[Cr]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function Lx(s,t,e,n,i,r){let a=new je(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new He;f.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new xe([0,2,0,0,2,0],2));let h=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(f,h),d=new Qi(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,M=[],S=!1,R=performance.now();this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let _=0;_<M.length;_++){let w=M[_];w.setSize&&w.setSize(T,b)}},this.setEffects=function(T){M=T,S=M.length>0&&M[0].isRenderPass===!0;let b=a.width,_=a.height;M.length>0&&o===null&&(o=new je(b,_,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new je(b,_,{type:en,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&M.some(y=>y.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Zi(b,_),r===!0&&(c.format=Ii,c.type=Gs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let y=0;y<M.length;y++){let E=M[y];E.setSize&&E.setSize(b,_),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(T,b){if(g||T.toneMapping===$n&&M.length===0)return!1;if(v=b,b!==null){let _=b.width,w=b.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return S===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=$n,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=m,g=!0;let b=performance.now(),_=(b-R)/1e3;R=b;let w=a,y=o;for(let E=0;E<M.length;E++){let I=M[E];I.enabled!==!1&&(I.render(T,y,w,_),I.needsSwap!==!1&&(w=y,y=y===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,h.defines={},_e.getTransfer(p)===Ie&&(h.defines.SRGB_TRANSFER="");let E=Ix[x];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,T.setRenderTarget(v),T.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var gp=new Dn,bp=new Zi(1,1),xp=new ma(1),vp=new oa,yp=new Zo,_p=new pa,Yd=[],Jd=[],Zd=new Float32Array(16),$d=new Float32Array(9),Qd=new Float32Array(4);function kr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Yd[i];if(r===void 0&&(r=new Float32Array(i),Yd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function un(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function fn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function oc(s,t){let e=Jd[t];e===void 0&&(e=new Int32Array(t),Jd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Dx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;s.uniform2fv(this.addr,t),fn(e,t)}}function Nx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;s.uniform3fv(this.addr,t),fn(e,t)}}function Ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;s.uniform4fv(this.addr,t),fn(e,t)}}function Fx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Qd.set(n),s.uniformMatrix2fv(this.addr,!1,Qd),fn(e,n)}}function Ox(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;$d.set(n),s.uniformMatrix3fv(this.addr,!1,$d),fn(e,n)}}function Bx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Zd.set(n),s.uniformMatrix4fv(this.addr,!1,Zd),fn(e,n)}}function zx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;s.uniform2iv(this.addr,t),fn(e,t)}}function Vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;s.uniform3iv(this.addr,t),fn(e,t)}}function Hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;s.uniform4iv(this.addr,t),fn(e,t)}}function Wx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;s.uniform2uiv(this.addr,t),fn(e,t)}}function Xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;s.uniform3uiv(this.addr,t),fn(e,t)}}function Kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;s.uniform4uiv(this.addr,t),fn(e,t)}}function lc(s){return s.version===0&&(s.compareFunction=tu,s.needsUpdate=!0),s}function jx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=lc(bp):r=gp,e.setTexture2D(t||r,i)}function Yx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||yp,i)}function Jx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=lc(xp):r=_p,e.setTextureCube(t||r,i)}function Zx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||vp,i)}function $x(s){switch(s){case 5126:return Dx;case 35664:return kx;case 35665:return Nx;case 35666:return Ux;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Hx;case 5125:return Wx;case 36294:return qx;case 36295:return Xx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Zx}}function Qx(s,t){s.uniform1fv(this.addr,t)}function tv(s,t){let e=kr(t,this.size,2);s.uniform2fv(this.addr,e)}function ev(s,t){let e=kr(t,this.size,3);s.uniform3fv(this.addr,e)}function nv(s,t){let e=kr(t,this.size,4);s.uniform4fv(this.addr,e)}function iv(s,t){let e=kr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function sv(s,t){let e=kr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function rv(s,t){let e=kr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function av(s,t){s.uniform1iv(this.addr,t)}function ov(s,t){s.uniform2iv(this.addr,t)}function lv(s,t){s.uniform3iv(this.addr,t)}function cv(s,t){s.uniform4iv(this.addr,t)}function hv(s,t){s.uniform1uiv(this.addr,t)}function uv(s,t){s.uniform2uiv(this.addr,t)}function fv(s,t){s.uniform3uiv(this.addr,t)}function dv(s,t){s.uniform4uiv(this.addr,t)}function pv(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=lc(bp):a=gp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function mv(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||yp,r[a])}function gv(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=lc(xp):a=_p;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function bv(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||vp,r[a])}function xv(s){switch(s){case 5126:return Qx;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return hv;case 36294:return uv;case 36295:return fv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return bv}}var bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$x(e.type)}},xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xv(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function tp(s,t){s.seq.push(t),s.map[t.id]=t}function vv(s,t,e){let n=s.name,i=n.length;for(pu.lastIndex=0;;){let r=pu.exec(n),a=pu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){tp(e,c===void 0?new bu(o,s,t):new xu(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new vu(o),tp(e,h)),e=h}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);vv(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function ep(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var yv=37297,_v=0;function Mv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var np=new se;function Sv(s){_e._getMatrix(np,_e.workingColorSpace,s);let t=`mat3( ${np.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(s)){case aa:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ip(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mv(s.getShaderSource(t),o)}else return r}function wv(s,t){let e=Sv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tv={[Oh]:"Linear",[Bh]:"Reinhard",[zh]:"Cineon",[Cr]:"ACESFilmic",[Vh]:"AgX",[Hh]:"Neutral",[Gh]:"Custom"};function Av(s,t){let e=Tv[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sc=new W;function Ev(){_e.getLuminanceCoefficients(sc);let s=sc.x.toFixed(4),t=sc.y.toFixed(4),e=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function Cv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Oa(s){return s!==""}function sp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(s){return s.replace(Iv,Lv)}function Lv(s,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yu(e)}var Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(s){return s.replace(Dv,kv)}function kv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function op(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Nv={[vs]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function Uv(s){return Nv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fv={[ys]:"ENVMAP_MODE_REFRACTION"};function Ov(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Fv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bv={[bl]:"ENVMAP_BLENDING_MULTIPLY",[Ad]:"ENVMAP_BLENDING_MIX",[Ed]:"ENVMAP_BLENDING_ADD"};function zv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bv[s.combine]||"ENVMAP_BLENDING_NONE"}function Gv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Uv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Ov(e),h=zv(e),u=Rv(e),d=Cv(r),p=i.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(x=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?fe.tonemapping_pars_fragment:"",e.toneMapping!==$n?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,wv("linearToOutputTexel",e.outputColorSpace),Ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=yu(a),a=sp(a,e),a=rp(a,e),o=yu(o),o=sp(o,e),o=rp(o,e),a=ap(a),o=ap(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,M=m+g+o,S=ep(i,i.VERTEX_SHADER,v),R=ep(i,i.FRAGMENT_SHADER,M);i.attachShader(p,S),i.attachShader(p,R),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(y){if(s.debug.checkShaderErrors){let E=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(S)||"",A=i.getShaderInfoLog(R)||"",L=E.trim(),N=I.trim(),H=A.trim(),D=!0,U=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,S,R);else{let B=ip(i,S,"vertex"),q=ip(i,R,"fragment");Qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+L+`
`+B+`
`+q)}else L!==""?te("WebGLProgram: Program Info Log:",L):(N===""||H==="")&&(U=!1);U&&(y.diagnostics={runnable:D,programLog:L,vertexShader:{log:N,prefix:x},fragmentShader:{log:H,prefix:g}})}i.deleteShader(S),i.deleteShader(R),b=new Ir(i,p),_=Pv(i,p)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(p,yv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_v++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=R,this}var Vv=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mu(t),e.set(t,n)),n}},Mu=class{constructor(t){this.id=Vv++,this.code=t,this.usedTimes=0}};function Hv(s){return s===_s||s===Da||s===ka}function Wv(s,t,e,n,i,r){let a=new la,o=new _u,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,_,w,y,E,I){let A=y.fog,L=E.geometry,N=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?y.environment:null,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,D=t.get(b.envMap||N,H),U=u[b.type],B=n.precision;b.precision!==null&&(B=n.getMaxPrecision(b.precision),B!==b.precision&&te("WebGLProgram.getParameters:",b.precision,"not supported, using",B,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ct=q!==void 0?q.length:0,ut=0;L.morphAttributes.position!==void 0&&(ut=1),L.morphAttributes.normal!==void 0&&(ut=2),L.morphAttributes.color!==void 0&&(ut=3);let gt,Z,bt,xt;if(U){let Lt=Di[U];gt=Lt.vertexShader,Z=Lt.fragmentShader}else{gt=b.vertexShader,Z=b.fragmentShader;let Lt=o.getVertexShaderStage(b),ue=o.getFragmentShaderStage(b);o.update(b,Lt,ue),bt=Lt.id,xt=ue.id}let wt=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),O=E.isInstancedMesh===!0,Q=E.isBatchedMesh===!0,X=!!b.map,G=!!b.matcap,st=!!D,at=st&&D.isPMREMTexture===!0,ft=!!b.aoMap,et=!!b.lightMap,J=!!b.bumpMap&&b.wireframe===!1,ot=!!b.normalMap,Pt=!!b.displacementMap,Nt=!!b.emissiveMap,zt=!!b.metalnessMap,Jt=!!b.roughnessMap,ie=b.anisotropy>0,z=b.clearcoat>0,ge=b.diffuseRoughness>0,ae=b.dispersion>0,he=b.retroreflectivity>0,yt=b.iridescence>0,Fe=b.sheen>0,Ht=b.transmission>0,re=ie&&!!b.anisotropyMap,k=z&&!!b.clearcoatMap,C=z&&!!b.clearcoatNormalMap,K=z&&!!b.clearcoatRoughnessMap,dt=ge&&!!b.diffuseRoughnessMap,lt=yt&&!!b.iridescenceMap,Mt=yt&&!!b.iridescenceThicknessMap,Tt=Fe&&!!b.sheenColorMap,it=Fe&&!!b.sheenRoughnessMap,rt=!!b.specularMap,St=!!b.specularColorMap,Bt=!!b.specularIntensityMap,F=Ht&&!!b.transmissionMap,nt=Ht&&!!b.thicknessMap,pt=!!b.gradientMap,vt=!!b.alphaMap,Ct=b.alphaTest>0,It=!!b.alphaHash,$t=!!b.extensions,mt=$n;b.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(mt=s.toneMapping);let ce=at?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,jt={shaderID:U,shaderType:b.type,shaderName:b.name,vertexShader:gt,fragmentShader:Z,defines:b.defines,customVertexShaderID:bt,customFragmentShaderID:xt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:B,batching:Q,batchingColor:Q&&E._colorsTexture!==null,instancing:O,instancingColor:O&&E.instanceColor!==null,instancingMorph:O&&E.morphTexture!==null,outputColorSpace:wt===null?s.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:X,matcap:G,envMap:st,envMapMode:st&&D.mapping,envMapPMREM:at,envMapMaxLod:at?ce.length-1:null,envMapSize:at?ce[0].width:null,aoMap:ft,lightMap:et,bumpMap:J,normalMap:ot,displacementMap:Pt,emissiveMap:Nt,normalMapObjectSpace:ot&&b.normalMapType===Pd,normalMapTangentSpace:ot&&b.normalMapType===Na,packedNormalMap:ot&&b.normalMapType===Na&&Hv(b.normalMap.format),metalnessMap:zt,roughnessMap:Jt,anisotropy:ie,anisotropyMap:re,clearcoat:z,clearcoatMap:k,clearcoatNormalMap:C,clearcoatRoughnessMap:K,diffuseRoughness:ge,diffuseRoughnessMap:dt,dispersion:ae,retroreflection:he,iridescence:yt,iridescenceMap:lt,iridescenceThicknessMap:Mt,sheen:Fe,sheenColorMap:Tt,sheenRoughnessMap:it,specularMap:rt,specularColorMap:St,specularIntensityMap:Bt,transmission:Ht,transmissionMap:F,thicknessMap:nt,gradientMap:pt,opaque:b.transparent===!1&&b.blending===Ar&&b.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ct,alphaHash:It,combine:b.combine,mapUv:X&&d(b.map.channel),aoMapUv:ft&&d(b.aoMap.channel),lightMapUv:et&&d(b.lightMap.channel),bumpMapUv:J&&d(b.bumpMap.channel),normalMapUv:ot&&d(b.normalMap.channel),displacementMapUv:Pt&&d(b.displacementMap.channel),emissiveMapUv:Nt&&d(b.emissiveMap.channel),metalnessMapUv:zt&&d(b.metalnessMap.channel),roughnessMapUv:Jt&&d(b.roughnessMap.channel),anisotropyMapUv:re&&d(b.anisotropyMap.channel),clearcoatMapUv:k&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(b.sheenRoughnessMap.channel),specularMapUv:rt&&d(b.specularMap.channel),specularColorMapUv:St&&d(b.specularColorMap.channel),specularIntensityMapUv:Bt&&d(b.specularIntensityMap.channel),transmissionMapUv:F&&d(b.transmissionMap.channel),thicknessMapUv:nt&&d(b.thicknessMap.channel),alphaMapUv:vt&&d(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ot||ie),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!L.attributes.uv&&(X||vt),fog:!!A,useFog:b.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&ot===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ht,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ut,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:mt,decodeVideoTexture:X&&b.map.isVideoTexture===!0&&_e.getTransfer(b.map.colorSpace)===Ie,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&_e.getTransfer(b.emissiveMap.colorSpace)===Ie,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ae,flipSided:b.side===Tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$t&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&b.extensions.multiDraw===!0||Q)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function x(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let w in b.defines)_.push(w),_.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(g(_,b),m(_,b)),_.push(b.customProgramCacheKey),_.join()}function g(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapPMREM),b.push(_.envMapMaxLod),b.push(_.envMapSize),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.diffuseRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.numSunLights),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numSunLightShadows),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbeGrids),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function m(b,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let _=u[b.type],w;if(_){let y=Di[_];w=Ws.clone(y.uniforms)}else w=b.uniforms;return w}function M(b,_){let w=f.get(_);return w!==void 0?++w.usedTimes:(w=new Gv(s,_,b,i),c.push(w),f.set(_,w)),w}function S(b){if(--b.usedTimes===0){let _=c.indexOf(b);c[_]=c[c.length-1],c.pop(),f.delete(b.cacheKey),b.destroy()}}function R(b){o.remove(b)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:T}}function qv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Xv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function lp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,g,m){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=g,v.group=m),t++,v}function l(u,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let M=o(u,d,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(u,d,p,x,g,m){let v=o(u,d,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function f(u,d){e.length>1&&e.sort(u||Xv),n.length>1&&n.sort(d||lp),i.length>1&&i.sort(d||lp)}function h(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:f}}function Kv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new cp,s.set(n,[a])):i>=r.length?(a=new cp,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function jv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Ut};break;case"SpotLight":e={position:new W,direction:new W,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=e,e}}}function Yv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Jv=0;function Zv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $v(s){let t=new jv,e=Yv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,r=new be,a=new be;function o(c){let f=0,h=0,u=0,d=0,p=0,x=0,g=0,m=0,v=0,M=0,S=0,R=0,T=0,b=0,_=0,w=0;c.sort(Zv);for(let E=0,I=c.length;E<I;E++){let A=c[E],L=A.color,N=A.intensity,H=A.distance,D=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===_s?D=A.shadow.map.texture:D=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)f+=L.r*N,h+=L.g*N,u+=L.b*N;else if(A.isSunLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,q=e.get(A);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=D;let ct=B.getViewportCount();for(let ut=0;ut<ct;ut++)n.sunShadowMatrix[x+ut]=B.getMatrix(ut),n.sunShadowCascade[x+ut]=B._cascadeData[ut];x+=ct,p++}n.sun[d]=U,d++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,q=e.get(A);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=D,n.directionalShadowMatrix[g]=A.shadow.matrix,R++}n.directional[g]=U,g++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(L).multiplyScalar(N),U.distance=H,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[v]=U;let B=A.shadow;if(A.map&&(n.spotLightMap[_]=A.map,_++,B.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[v]=B.matrix,A.castShadow){let q=e.get(A);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=D,b++}v++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(L).multiplyScalar(N),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[M]=U,M++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let B=A.shadow,q=e.get(A);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=A.shadow.matrix,T++}n.point[m]=U,m++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(N),U.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[S]=U,S++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let y=n.hash;(y.sunLength!==d||y.directionalLength!==g||y.pointLength!==m||y.spotLength!==v||y.rectAreaLength!==M||y.hemiLength!==S||y.numSunShadows!==p||y.numDirectionalShadows!==R||y.numPointShadows!==T||y.numSpotShadows!==b||y.numSpotMaps!==_)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+_-w,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=w,y.sunLength=d,y.directionalLength=g,y.pointLength=m,y.spotLength=v,y.rectAreaLength=M,y.hemiLength=S,y.numSunShadows=p,y.numDirectionalShadows=R,y.numPointShadows=T,y.numSpotShadows=b,y.numSpotMaps=_,n.version=Jv++)}function l(c,f){let h=0,u=0,d=0,p=0,x=0,g=0,m=f.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let S=c[v];if(S.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),h++}else if(S.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(m),u++}else if(S.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function hp(s){let t=new $v(s),e=[],n=[],i=[];function r(h){f.camera=h,e.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),i.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new hp(s),t.set(i,[o])):r>=a.length?(o=new hp(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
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
}`,n1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],i1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],up=new be,Fa=new W,mu=new W;function s1(s,t,e){let n=new ms,i=new Wt,r=new Wt,a=new De,o=new il,l=new sl,c={},f=e.maxTextureSize,h={[Zn]:Tn,[Tn]:Zn,[Ae]:Ae},u=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:t1,fragmentShader:e1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let m=this.type;this.render=function(T,b,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===cd&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);let w=s.getRenderTarget(),y=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),I=s.state;I.setBlending(ts),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let A=m!==this.type;A&&b.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=T.length;L<N;L++){let H=T[L],D=H.shadow;if(D===void 0){te("WebGLShadowMap:",H,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let U=D.getFrameExtents();i.multiply(U),r.copy(D.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/U.x),i.x=r.x*U.x,D.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/U.y),i.y=r.y*U.y,D.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=B,D.map===null||A===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Tr){if(H.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new je(i.x,i.y,{format:_s,type:en,minFilter:vn,magFilter:vn,generateMipmaps:!1}),D.map.texture.name=H.name+".shadowMap",D.map.depthTexture=new Zi(i.x,i.y,Bn),D.map.depthTexture.name=H.name+".shadowMapDepth",D.map.depthTexture.format=Ti,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ke,D.map.depthTexture.magFilter=Ke}else H.isPointLight?(D.map=new Ba(i.x),D.map.depthTexture=new ma(i.x,bi)):(D.map=new je(i.x,i.y),D.map.depthTexture=new Zi(i.x,i.y,bi)),D.map.depthTexture.name=H.name+".shadowMap",D.map.depthTexture.format=Ti,this.type===vs?(D.map.depthTexture.compareFunction=B?Qh:$h,D.map.depthTexture.minFilter=vn,D.map.depthTexture.magFilter=vn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ke,D.map.depthTexture.magFilter=Ke);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==i.x||D.map.height!==i.y)&&D.map.setSize(i.x,i.y);let q=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();H.isPointLight!==!0&&D.updateMatrices(H,_);let ct=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:_.layers;for(let ut=0;ut<q;ut++){let gt=D.getCamera(ut);if(H.isPointLight){let Z=D.camera,bt=D.matrix,xt=H.distance||Z.far;xt!==Z.far&&(Z.far=xt,Z.updateProjectionMatrix()),Fa.setFromMatrixPosition(H.matrixWorld),Z.position.copy(Fa),mu.copy(Z.position),mu.add(n1[ut]),Z.up.copy(i1[ut]),Z.lookAt(mu),Z.updateMatrixWorld(),bt.makeTranslation(-Fa.x,-Fa.y,-Fa.z),up.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),D._frustum.setFromProjectionMatrix(up,Z.coordinateSystem,Z.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,ut),s.clear();else{ut===0&&(s.setRenderTarget(D.map),s.clear());let Z=D.getViewport(ut);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(a)}n=D.getFrustum(ut),S(b,_,gt,H,ct,this.type)}D.isPointLightShadow!==!0&&this.type===Tr&&v(D,_),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,y,E)};function v(T,b){let _=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new je(i.x,i.y,{format:_s,type:en}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(b,null,_,u,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(b,null,_,d,x,null)}function M(T,b,_,w){let y=null,E=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)y=E;else if(y=_.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let I=y.uuid,A=b.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let N=L[A];N===void 0&&(N=y.clone(),L[A]=N,b.addEventListener("dispose",R)),y=N}if(y.visible=b.visible,y.wireframe=b.wireframe,w===Tr?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:h[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,_.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=s.properties.get(y);I.light=_}return y}function S(T,b,_,w,y,E){if(T.visible===!1)return;if(T.layers.test(y)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Tr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let L=t.update(T),N=T.material;if(Array.isArray(N)){let H=L.groups;for(let D=0,U=H.length;D<U;D++){let B=H[D],q=N[B.materialIndex];if(q&&q.visible){let ct=M(T,q,w,E);T.onBeforeShadow(s,T,b,_,L,ct,B),s.renderBufferDirect(_,null,L,ct,T,B),T.onAfterShadow(s,T,b,_,L,ct,B)}}}else if(N.visible){let H=M(T,N,w,E);T.onBeforeShadow(s,T,b,_,L,H,null),s.renderBufferDirect(_,null,L,H,T,null),T.onAfterShadow(s,T,b,_,L,H,null)}}let A=T.children;for(let L=0,N=A.length;L<N;L++)S(A[L],b,_,w,y,E)}function R(T){T.target.removeEventListener("dispose",R);for(let _ in c){let w=c[_],y=T.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}function r1(s,t){function e(){let F=!1,nt=new De,pt=null,vt=new De(0,0,0,0);return{setMask:function(Ct){pt!==Ct&&!F&&(s.colorMask(Ct,Ct,Ct,Ct),pt=Ct)},setLocked:function(Ct){F=Ct},setClear:function(Ct,It,$t,mt,ce){ce===!0&&(Ct*=mt,It*=mt,$t*=mt),nt.set(Ct,It,$t,mt),vt.equals(nt)===!1&&(s.clearColor(Ct,It,$t,mt),vt.copy(nt))},reset:function(){F=!1,pt=null,vt.set(-1,0,0,0)}}}function n(){let F=!1,nt=!1,pt=null,vt=null,Ct=null;return{setReversed:function(It){if(nt!==It){let $t=t.get("EXT_clip_control");It?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),nt=It;let mt=Ct;Ct=null,this.setClear(mt)}},getReversed:function(){return nt},setTest:function(It){It?ht(s.DEPTH_TEST):O(s.DEPTH_TEST)},setMask:function(It){pt!==It&&!F&&(s.depthMask(It),pt=It)},setFunc:function(It){if(nt&&(It=Gd[It]),vt!==It){switch(It){case Bo:s.depthFunc(s.NEVER);break;case zo:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case dr:s.depthFunc(s.LEQUAL);break;case Vo:s.depthFunc(s.EQUAL);break;case Ho:s.depthFunc(s.GEQUAL);break;case Wo:s.depthFunc(s.GREATER);break;case qo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=It}},setLocked:function(It){F=It},setClear:function(It){Ct!==It&&(Ct=It,nt&&(It=1-It),s.clearDepth(It))},reset:function(){F=!1,pt=null,vt=null,Ct=null,nt=!1}}}function i(){let F=!1,nt=null,pt=null,vt=null,Ct=null,It=null,$t=null,mt=null,ce=null;return{setTest:function(jt){F||(jt?ht(s.STENCIL_TEST):O(s.STENCIL_TEST))},setMask:function(jt){nt!==jt&&!F&&(s.stencilMask(jt),nt=jt)},setFunc:function(jt,Lt,ue){(pt!==jt||vt!==Lt||Ct!==ue)&&(s.stencilFunc(jt,Lt,ue),pt=jt,vt=Lt,Ct=ue)},setOp:function(jt,Lt,ue){(It!==jt||$t!==Lt||mt!==ue)&&(s.stencilOp(jt,Lt,ue),It=jt,$t=Lt,mt=ue)},setLocked:function(jt){F=jt},setClear:function(jt){ce!==jt&&(s.clearStencil(jt),ce=jt)},reset:function(){F=!1,nt=null,pt=null,vt=null,Ct=null,It=null,$t=null,mt=null,ce=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,f={},h={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,S=null,R=null,T=null,b=null,_=new Ut(0,0,0),w=0,y=!1,E=null,I=null,A=null,L=null,N=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,U=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(B)[1]),D=U>=1):B.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),D=U>=2);let q=null,ct={},ut=s.getParameter(s.SCISSOR_BOX),gt=s.getParameter(s.VIEWPORT),Z=new De().fromArray(ut),bt=new De().fromArray(gt);function xt(F,nt,pt,vt){let Ct=new Uint8Array(4),It=s.createTexture();s.bindTexture(F,It),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<pt;$t++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(nt+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return It}let wt={};wt[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),wt[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),wt[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),a.setFunc(dr),ot(!1),Pt(kh),ht(s.CULL_FACE),et(ts);function ht(F){f[F]!==!0&&(s.enable(F),f[F]=!0)}function O(F){f[F]!==!1&&(s.disable(F),f[F]=!1)}function Q(F,nt){return F===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===nt&&u[s.READ_FRAMEBUFFER]===nt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,nt),u[s.DRAW_FRAMEBUFFER]=nt,u[s.READ_FRAMEBUFFER]=nt,!0):u[F]===nt?!1:(s.bindFramebuffer(F,nt),u[F]=nt,!0)}function X(F){return F===s.FRAMEBUFFER&&(F=s.DRAW_FRAMEBUFFER),u[F]||null}function G(F,nt){let pt=p,vt=!1;if(F){pt=d.get(nt),pt===void 0&&(pt=[],d.set(nt,pt));let Ct=F.textures;if(pt.length!==Ct.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let It=0,$t=Ct.length;It<$t;It++)pt[It]=s.COLOR_ATTACHMENT0+It;pt.length=Ct.length,vt=!0}}else pt[0]!==s.BACK&&(pt[0]=s.BACK,vt=!0);vt&&s.drawBuffers(pt)}function st(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let at={[Os]:s.FUNC_ADD,[hd]:s.FUNC_SUBTRACT,[ud]:s.FUNC_REVERSE_SUBTRACT};at[fd]=s.MIN,at[dd]=s.MAX;let ft={[pd]:s.ZERO,[Rr]:s.ONE,[md]:s.SRC_COLOR,[Fh]:s.SRC_ALPHA,[_d]:s.SRC_ALPHA_SATURATE,[vd]:s.DST_COLOR,[bd]:s.DST_ALPHA,[gd]:s.ONE_MINUS_SRC_COLOR,[Bs]:s.ONE_MINUS_SRC_ALPHA,[yd]:s.ONE_MINUS_DST_COLOR,[xd]:s.ONE_MINUS_DST_ALPHA,[Md]:s.CONSTANT_COLOR,[Sd]:s.ONE_MINUS_CONSTANT_COLOR,[wd]:s.CONSTANT_ALPHA,[Td]:s.ONE_MINUS_CONSTANT_ALPHA};function et(F,nt,pt,vt,Ct,It,$t,mt,ce,jt){if(F===ts){g===!0&&(O(s.BLEND),g=!1);return}if(g===!1&&(ht(s.BLEND),g=!0),F!==Er){if(F!==m||jt!==y){if((v!==Os||R!==Os)&&(s.blendEquation(s.FUNC_ADD),v=Os,R=Os),jt)switch(F){case Ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wn:s.blendFunc(s.ONE,s.ONE);break;case Nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Nh:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",F);break}M=null,S=null,T=null,b=null,_.set(0,0,0),w=0,m=F,y=jt}return}Ct=Ct||nt,It=It||pt,$t=$t||vt,(nt!==v||Ct!==R)&&(s.blendEquationSeparate(at[nt],at[Ct]),v=nt,R=Ct),(pt!==M||vt!==S||It!==T||$t!==b)&&(s.blendFuncSeparate(ft[pt],ft[vt],ft[It],ft[$t]),M=pt,S=vt,T=It,b=$t),(mt.equals(_)===!1||ce!==w)&&(s.blendColor(mt.r,mt.g,mt.b,ce),_.copy(mt),w=ce),m=F,y=!1}function J(F,nt){F.side===Ae?O(s.CULL_FACE):ht(s.CULL_FACE);let pt=F.side===Tn;nt&&(pt=!pt),ot(pt),F.blending===Ar&&F.transparent===!1?et(ts):et(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let vt=F.stencilWrite;o.setTest(vt),vt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):O(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(F){E!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),E=F)}function Pt(F){F!==od?(ht(s.CULL_FACE),F!==I&&(F===kh?s.cullFace(s.BACK):F===ld?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):O(s.CULL_FACE),I=F}function Nt(F){F!==A&&(D&&s.lineWidth(F),A=F)}function zt(F,nt,pt){F?(ht(s.POLYGON_OFFSET_FILL),(L!==nt||N!==pt)&&(L=nt,N=pt,a.getReversed()&&(nt=-nt,pt=-pt),s.polygonOffset(nt,pt))):O(s.POLYGON_OFFSET_FILL)}function Jt(F){F?ht(s.SCISSOR_TEST):O(s.SCISSOR_TEST)}function ie(F){F===void 0&&(F=s.TEXTURE0+H-1),q!==F&&(s.activeTexture(F),q=F)}function z(F,nt,pt){pt===void 0&&(q===null?pt=s.TEXTURE0+H-1:pt=q);let vt=ct[pt];vt===void 0&&(vt={type:void 0,texture:void 0},ct[pt]=vt),(vt.type!==F||vt.texture!==nt)&&(q!==pt&&(s.activeTexture(pt),q=pt),s.bindTexture(F,nt||wt[F]),vt.type=F,vt.texture=nt)}function ge(){let F=ct[q];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ae(){try{s.compressedTexImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function he(){try{s.compressedTexImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function yt(){try{s.texSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Fe(){try{s.texSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Ht(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function re(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function k(){try{s.texStorage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function C(){try{s.texStorage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function K(){try{s.texImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function dt(){try{s.texImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function lt(F){return h[F]!==void 0?h[F]:s.getParameter(F)}function Mt(F,nt){h[F]!==nt&&(s.pixelStorei(F,nt),h[F]=nt)}function Tt(F){Z.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function it(F){bt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),bt.copy(F))}function rt(F,nt){let pt=c.get(nt);pt===void 0&&(pt=new WeakMap,c.set(nt,pt));let vt=pt.get(F);vt===void 0&&(vt=s.getUniformBlockIndex(nt,F.name),s.uniformBlockBinding(nt,vt,vt),pt.set(F,vt))}function St(F,nt,pt){let Ct=c.get(nt).get(F);l[Ct]!==pt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ct,pt),l[Ct]=pt)}function Bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),f={},h={},q=null,ct={},u={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,S=null,R=null,T=null,b=null,_=new Ut(0,0,0),w=0,y=!1,E=null,I=null,A=null,L=null,N=null,Z.set(0,0,s.canvas.width,s.canvas.height),bt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:O,bindFramebuffer:Q,getBoundFramebuffer:X,drawBuffers:G,useProgram:st,setBlending:et,setMaterial:J,setFlipSided:ot,setCullFace:Pt,setLineWidth:Nt,setPolygonOffset:zt,setScissorTest:Jt,activeTexture:ie,bindTexture:z,unbindTexture:ge,compressedTexImage2D:ae,compressedTexImage3D:he,texImage2D:K,texImage3D:dt,pixelStorei:Mt,getParameter:lt,updateUBOMapping:rt,uniformBlockBinding:St,texStorage2D:k,texStorage3D:C,texSubImage2D:yt,texSubImage3D:Fe,compressedTexSubImage2D:Ht,compressedTexSubImage3D:re,scissor:Tt,viewport:it,reset:Bt}}function a1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,f=new WeakMap,h=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(k=>p.delete(k)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,C){return g?new OffscreenCanvas(k,C):mr("canvas")}function v(k,C,K){let dt=1,lt=re(k);if((lt.width>K||lt.height>K)&&(dt=K/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Mt=Math.floor(dt*lt.width),Tt=Math.floor(dt*lt.height);u===void 0&&(u=m(Mt,Tt));let it=C?m(Mt,Tt):u;return it.width=Mt,it.height=Tt,it.getContext("2d").drawImage(k,0,0,Mt,Tt),te("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Mt+"x"+Tt+")."),it}else return"data"in k&&te("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),k;return k}function M(k){return k.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function S(k){s.generateMipmap(k)}function R(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(k,C,K,dt,lt,Mt=!1){if(k!==null){if(s[k]!==void 0)return s[k];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Tt;dt&&(Tt=t.get("EXT_texture_norm16"),Tt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=C;if(C===s.RED&&(K===s.FLOAT&&(it=s.R32F),K===s.HALF_FLOAT&&(it=s.R16F),K===s.UNSIGNED_BYTE&&(it=s.R8),K===s.UNSIGNED_SHORT&&Tt&&(it=Tt.R16_EXT),K===s.SHORT&&Tt&&(it=Tt.R16_SNORM_EXT)),C===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(it=s.R8UI),K===s.UNSIGNED_SHORT&&(it=s.R16UI),K===s.UNSIGNED_INT&&(it=s.R32UI),K===s.BYTE&&(it=s.R8I),K===s.SHORT&&(it=s.R16I),K===s.INT&&(it=s.R32I)),C===s.RG&&(K===s.FLOAT&&(it=s.RG32F),K===s.HALF_FLOAT&&(it=s.RG16F),K===s.UNSIGNED_BYTE&&(it=s.RG8),K===s.UNSIGNED_SHORT&&Tt&&(it=Tt.RG16_EXT),K===s.SHORT&&Tt&&(it=Tt.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(it=s.RG8UI),K===s.UNSIGNED_SHORT&&(it=s.RG16UI),K===s.UNSIGNED_INT&&(it=s.RG32UI),K===s.BYTE&&(it=s.RG8I),K===s.SHORT&&(it=s.RG16I),K===s.INT&&(it=s.RG32I)),C===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(it=s.RGB8UI),K===s.UNSIGNED_SHORT&&(it=s.RGB16UI),K===s.UNSIGNED_INT&&(it=s.RGB32UI),K===s.BYTE&&(it=s.RGB8I),K===s.SHORT&&(it=s.RGB16I),K===s.INT&&(it=s.RGB32I)),C===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),K===s.UNSIGNED_INT&&(it=s.RGBA32UI),K===s.BYTE&&(it=s.RGBA8I),K===s.SHORT&&(it=s.RGBA16I),K===s.INT&&(it=s.RGBA32I)),C===s.RGB&&(K===s.UNSIGNED_SHORT&&Tt&&(it=Tt.RGB16_EXT),K===s.SHORT&&Tt&&(it=Tt.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),C===s.RGBA){let rt=Mt?aa:_e.getTransfer(lt);K===s.FLOAT&&(it=s.RGBA32F),K===s.HALF_FLOAT&&(it=s.RGBA16F),K===s.UNSIGNED_BYTE&&(it=rt===Ie?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&Tt&&(it=Tt.RGBA16_EXT),K===s.SHORT&&Tt&&(it=Tt.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function b(k,C){let K;return k?C===null||C===bi||C===Gs?K=s.DEPTH24_STENCIL8:C===Bn?K=s.DEPTH32F_STENCIL8:C===Pr&&(K=s.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===bi||C===Gs?K=s.DEPTH_COMPONENT24:C===Bn?K=s.DEPTH_COMPONENT32F:C===Pr&&(K=s.DEPTH_COMPONENT16),K}function _(k,C){return M(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ke&&k.minFilter!==vn?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function w(k){let C=new WeakRef(k);n.get(k).__ref=C,p.add(C),x.register(k,C,C)}function y(k){let C=n.get(k).__ref;C!==void 0&&(p.delete(C),x.unregister(C))}function E(k){A(k.target)}function I(k){L(k.target)}function A(k){k.removeEventListener("dispose",E),y(k),H(k),k.isVideoTexture&&f.delete(k),k.isHTMLTexture&&h.delete(k)}function L(k){k.removeEventListener("dispose",I),y(k),U(k)}function N(){for(let k of p){let C=k.deref();C!==void 0&&(C.isRenderTarget===!0?L(C):A(C))}p.clear(),h.clear()}function H(k){let C=n.get(k);if(C.__webglInit===void 0)return;let K=k.source,dt=d.get(K);if(dt){let lt=dt[C.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&D(k),Object.keys(dt).length===0&&d.delete(K)}n.remove(k)}function D(k){let C=n.get(k);s.deleteTexture(C.__webglTexture);let K=k.source,dt=d.get(K);delete dt[C.__cacheKey],a.memory.textures--}function U(k){let C=n.get(k);C.__depthDisposeCallback&&C.__depthDisposeCallback();let K=k.depthTexture;if(K&&K.renderTarget===k&&A(K),k.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(C.__webglFramebuffer[lt]))for(let Mt=0;Mt<C.__webglFramebuffer[lt].length;Mt++)s.deleteFramebuffer(C.__webglFramebuffer[lt][Mt]);else s.deleteFramebuffer(C.__webglFramebuffer[lt]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[lt])}else{if(Array.isArray(C.__webglFramebuffer))for(let lt=0;lt<C.__webglFramebuffer.length;lt++)s.deleteFramebuffer(C.__webglFramebuffer[lt]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let lt=0;lt<C.__webglColorRenderbuffer.length;lt++)C.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[lt]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let dt=k.textures;for(let lt=0,Mt=dt.length;lt<Mt;lt++){let Tt=n.get(dt[lt]);Tt.__webglTexture&&(s.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(dt[lt])}n.remove(k)}let B=0;function q(){B=0}function ct(){return B}function ut(k){B=k}function gt(){let k=B;return k>=i.maxTextures&&te("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,k}function Z(k){let C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.mipmapsAutoUpdate),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function bt(k,C){let K=n.get(k);if(k.isVideoTexture&&Fe(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&K.__version!==k.version){let dt=k.image;if(dt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{et(K,k,C);return}}else k.isExternalTexture&&(K.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+C)}function xt(k,C){let K=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&K.__version!==k.version){et(K,k,C);return}else k.isExternalTexture&&(K.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+C)}function wt(k,C){let K=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&K.__version!==k.version){et(K,k,C);return}e.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+C)}function ht(k,C){let K=n.get(k);if(k.version>0&&K.__version!==k.version){J(K,k,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+C)}let O={[ji]:s.REPEAT,[wi]:s.CLAMP_TO_EDGE,[Xo]:s.MIRRORED_REPEAT},Q={[Ke]:s.NEAREST,[xl]:s.NEAREST_MIPMAP_NEAREST,[qh]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[Rd]:s.LINEAR_MIPMAP_NEAREST,[zs]:s.LINEAR_MIPMAP_LINEAR},X={[Ld]:s.NEVER,[tu]:s.ALWAYS,[Dd]:s.LESS,[$h]:s.LEQUAL,[kd]:s.EQUAL,[Qh]:s.GEQUAL,[Nd]:s.GREATER,[Ud]:s.NOTEQUAL};function G(k,C){let K=C.magFilter,dt=C.minFilter;if(C.type===Bn&&C.format!==Ti&&C.format!==Ii&&t.has("OES_texture_float_linear")===!1&&((K!==Ke||dt!==Ke&&dt!==xl)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ke,dt=dt!==Ke&&dt!==vn&&C.mipmaps.length>0?xl:Ke),s.texParameteri(k,s.TEXTURE_WRAP_S,O[C.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,O[C.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,O[C.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,Q[K]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,Q[dt]),C.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,X[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ke||C.minFilter!==qh&&C.minFilter!==zs||C.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(k,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function st(k,C){let K=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",E),w(C));let dt=C.source,lt=d.get(dt);lt===void 0&&(lt={},d.set(dt,lt));let Mt=Z(C);if(Mt!==k.__cacheKey){lt[Mt]===void 0&&(lt[Mt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,K=!0),lt[Mt].usedTimes++;let Tt=lt[k.__cacheKey];Tt!==void 0&&(lt[k.__cacheKey].usedTimes--,Tt.usedTimes===0&&D(C)),k.__cacheKey=Mt,k.__webglTexture=lt[Mt].texture}return K}function at(k,C,K){return Math.floor(Math.floor(k/K)/C)}function ft(k,C,K,dt){let Mt=k.updateRanges;if(Mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,K,dt,C.data);else{Mt.sort((Bt,F)=>Bt.start-F.start);let Tt=0;for(let Bt=1;Bt<Mt.length;Bt++){let F=Mt[Tt],nt=Mt[Bt],pt=F.start+F.count,vt=at(nt.start,C.width,4),Ct=at(F.start,C.width,4);nt.start<=pt+1&&vt===Ct&&at(nt.start+nt.count-1,C.width,4)===vt?F.count=Math.max(F.count,nt.start+nt.count-F.start):(++Tt,Mt[Tt]=nt)}Mt.length=Tt+1;let it=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),St=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Bt=0,F=Mt.length;Bt<F;Bt++){let nt=Mt[Bt],pt=Math.floor(nt.start/4),vt=Math.ceil(nt.count/4),Ct=pt%C.width,It=Math.floor(pt/C.width),$t=vt,mt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,It),e.texSubImage2D(s.TEXTURE_2D,0,Ct,It,$t,mt,K,dt,C.data)}k.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,St)}}function et(k,C,K){let dt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(dt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(dt=s.TEXTURE_3D);let lt=st(k,C),Mt=C.source;e.bindTexture(dt,k.__webglTexture,s.TEXTURE0+K);let Tt=n.get(Mt);if(Mt.version!==Tt.__version||lt===!0){if(e.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let mt=_e.getPrimaries(_e.workingColorSpace),ce=C.colorSpace===Qn?null:_e.getPrimaries(C.colorSpace),jt=C.colorSpace===Qn||mt===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let rt=v(C.image,!1,i.maxTextureSize);rt=Ht(C,rt);let St=r.convert(C.format,C.colorSpace),Bt=r.convert(C.type),F=T(C.internalFormat,St,Bt,C.normalized,C.colorSpace,C.isVideoTexture);G(dt,C);let nt,pt=C.mipmaps,vt=C.isVideoTexture!==!0,Ct=Tt.__version===void 0||lt===!0,It=Mt.dataReady,$t=_(C,rt);if(C.isDepthTexture)F=b(C.format===Ii,C.type),Ct&&(vt?e.texStorage2D(s.TEXTURE_2D,1,F,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,F,rt.width,rt.height,0,St,Bt,null));else if(C.isDataTexture)if(pt.length>0){vt&&Ct&&e.texStorage2D(s.TEXTURE_2D,$t,F,pt[0].width,pt[0].height);for(let mt=0,ce=pt.length;mt<ce;mt++)nt=pt[mt],vt?It&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,nt.width,nt.height,St,Bt,nt.data):e.texImage2D(s.TEXTURE_2D,mt,F,nt.width,nt.height,0,St,Bt,nt.data);C.generateMipmaps=!1}else vt?(Ct&&e.texStorage2D(s.TEXTURE_2D,$t,F,rt.width,rt.height),It&&ft(C,rt,St,Bt)):e.texImage2D(s.TEXTURE_2D,0,F,rt.width,rt.height,0,St,Bt,rt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){vt&&Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,F,pt[0].width,pt[0].height,rt.depth);for(let mt=0,ce=pt.length;mt<ce;mt++)if(nt=pt[mt],C.format!==xi)if(St!==null)if(vt){if(It)if(C.layerUpdates.size>0){let jt=lu(nt.width,nt.height,C.format,C.type);for(let Lt of C.layerUpdates){let ue=nt.data.subarray(Lt*jt/nt.data.BYTES_PER_ELEMENT,(Lt+1)*jt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,Lt,nt.width,nt.height,1,St,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,rt.depth,St,nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,F,nt.width,nt.height,rt.depth,0,nt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?It&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,rt.depth,St,Bt,nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,F,nt.width,nt.height,rt.depth,0,St,Bt,nt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{vt&&Ct&&e.texStorage2D(s.TEXTURE_2D,$t,F,pt[0].width,pt[0].height);for(let mt=0,ce=pt.length;mt<ce;mt++)nt=pt[mt],C.format!==xi?St!==null?vt?It&&e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,nt.width,nt.height,St,nt.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,F,nt.width,nt.height,0,nt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?It&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,nt.width,nt.height,St,Bt,nt.data):e.texImage2D(s.TEXTURE_2D,mt,F,nt.width,nt.height,0,St,Bt,nt.data)}else if(C.isDataArrayTexture)if(vt){if(Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,F,rt.width,rt.height,rt.depth),It)if(C.layerUpdates.size>0){let mt=lu(rt.width,rt.height,C.format,C.type);for(let ce of C.layerUpdates){let jt=rt.data.subarray(ce*mt/rt.data.BYTES_PER_ELEMENT,(ce+1)*mt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,rt.width,rt.height,1,St,Bt,jt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,Bt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,F,rt.width,rt.height,rt.depth,0,St,Bt,rt.data);else if(C.isData3DTexture)vt?(Ct&&e.texStorage3D(s.TEXTURE_3D,$t,F,rt.width,rt.height,rt.depth),It&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,Bt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,F,rt.width,rt.height,rt.depth,0,St,Bt,rt.data);else if(C.isFramebufferTexture){if(Ct)if(vt)e.texStorage2D(s.TEXTURE_2D,$t,F,rt.width,rt.height);else{let mt=rt.width,ce=rt.height;for(let jt=0;jt<$t;jt++)e.texImage2D(s.TEXTURE_2D,jt,F,mt,ce,0,St,Bt,null),mt>>=1,ce>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let mt=s.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==mt){mt.appendChild(rt),h.add(C),mt.onpaint=ue=>{let rn=ue.changedElements;for(let ci of h)rn.includes(ci.image)&&(ci.needsUpdate=!0)},mt.requestPaint();return}let ce;try{ce=mt.getElementImageDefaultSize(rt)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;mt.requestPaint();return}let jt=Math.ceil(ce.width),Lt=Math.ceil(ce.height);if(jt===0||Lt===0)return;(Ct||k.__width!==jt||k.__height!==Lt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,jt,Lt,0,s.RGBA,s.UNSIGNED_BYTE,null),k.__width=jt,k.__height=Lt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,rt,{width:jt,height:Lt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(vt&&Ct){let mt=re(pt[0]);e.texStorage2D(s.TEXTURE_2D,$t,F,mt.width,mt.height)}for(let mt=0,ce=pt.length;mt<ce;mt++)nt=pt[mt],vt?It&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,St,Bt,nt):e.texImage2D(s.TEXTURE_2D,mt,F,St,Bt,nt);C.generateMipmaps=!1}else if(vt){if(Ct){let mt=re(rt);e.texStorage2D(s.TEXTURE_2D,$t,F,mt.width,mt.height)}It&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,Bt,rt)}else e.texImage2D(s.TEXTURE_2D,0,F,St,Bt,rt);M(C)&&C.mipmapsAutoUpdate===!0&&S(dt),Tt.__version=Mt.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function J(k,C,K){if(C.image.length!==6)return;let dt=st(k,C),lt=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+K);let Mt=n.get(lt);if(lt.version!==Mt.__version||dt===!0){e.activeTexture(s.TEXTURE0+K);let Tt=_e.getPrimaries(_e.workingColorSpace),it=C.colorSpace===Qn?null:_e.getPrimaries(C.colorSpace),rt=C.colorSpace===Qn||Tt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let St=C.isCompressedTexture||C.image[0].isCompressedTexture,Bt=C.image[0]&&C.image[0].isDataTexture,F=[];for(let Lt=0;Lt<6;Lt++)!St&&!Bt?F[Lt]=v(C.image[Lt],!0,i.maxCubemapSize):F[Lt]=Bt?C.image[Lt].image:C.image[Lt],F[Lt]=Ht(C,F[Lt]);let nt=F[0],pt=r.convert(C.format,C.colorSpace),vt=r.convert(C.type),Ct=T(C.internalFormat,pt,vt,C.normalized,C.colorSpace),It=C.isVideoTexture!==!0,$t=Mt.__version===void 0||dt===!0,mt=lt.dataReady,ce=_(C,nt);G(s.TEXTURE_CUBE_MAP,C);let jt;if(C.isDepthTexture){if(Ct=b(C.format===Ii,C.type),$t)if(It)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ct,nt.width,nt.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Ct,nt.width,nt.height,0,pt,vt,null)}else if(St){It&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,Ct,nt.width,nt.height);for(let Lt=0;Lt<6;Lt++){jt=F[Lt].mipmaps;for(let ue=0;ue<jt.length;ue++){let rn=jt[ue];C.format!==xi?pt!==null?It?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue,0,0,rn.width,rn.height,pt,rn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue,Ct,rn.width,rn.height,0,rn.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue,0,0,rn.width,rn.height,pt,vt,rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue,Ct,rn.width,rn.height,0,pt,vt,rn.data)}}}else{if(jt=C.mipmaps,It&&$t){jt.length>0&&ce++;let Lt=re(F[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,Ct,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(Bt){It?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,F[Lt].width,F[Lt].height,pt,vt,F[Lt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Ct,F[Lt].width,F[Lt].height,0,pt,vt,F[Lt].data);for(let ue=0;ue<jt.length;ue++){let ci=jt[ue].image[Lt].image;It?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue+1,0,0,ci.width,ci.height,pt,vt,ci.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue+1,Ct,ci.width,ci.height,0,pt,vt,ci.data)}}else{It?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,pt,vt,F[Lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Ct,pt,vt,F[Lt]);for(let ue=0;ue<jt.length;ue++){let rn=jt[ue];It?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue+1,0,0,pt,vt,rn.image[Lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue+1,Ct,pt,vt,rn.image[Lt])}}}M(C)&&C.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),Mt.__version=lt.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function ot(k,C,K,dt,lt,Mt){let Tt=r.convert(K.format,K.colorSpace),it=r.convert(K.type),rt=T(K.internalFormat,Tt,it,K.normalized,K.colorSpace),St=n.get(C),Bt=n.get(K);if(Bt.__renderTarget=C,!St.__hasExternalTextures){let F=Math.max(1,C.width>>Mt),nt=Math.max(1,C.height>>Mt);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,Mt,rt,F,nt,C.depth,0,Tt,it,null):e.texImage2D(lt,Mt,rt,F,nt,0,Tt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,k),yt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,lt,Bt.__webglTexture,0,he(C)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,dt,lt,Bt.__webglTexture,Mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(k,C,K){if(s.bindRenderbuffer(s.RENDERBUFFER,k),C.depthBuffer){let dt=C.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,Mt=b(C.stencilBuffer,lt),Tt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he(C),Mt,C.width,C.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,he(C),Mt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,k)}else{let dt=C.textures;for(let lt=0;lt<dt.length;lt++){let Mt=dt[lt],Tt=r.convert(Mt.format,Mt.colorSpace),it=r.convert(Mt.type),rt=T(Mt.internalFormat,Tt,it,Mt.normalized,Mt.colorSpace);yt(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he(C),rt,C.width,C.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,he(C),rt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,rt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(k,C,K){let dt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(C.depthTexture);lt.__renderTarget=C;let Mt=dt?C.depthTexture.image[0]:C.depthTexture.image;(!lt.__webglTexture||Mt.width!==C.width||Mt.height!==C.height)&&(Mt.width=C.width,Mt.height=C.height,C.depthTexture.needsUpdate=!0),dt?ht(C.depthTexture,0):bt(C.depthTexture,0);let Tt=lt.__webglTexture,it=he(C),rt=dt?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,St=C.depthTexture.format===Ii?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ti)yt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,St,rt,Tt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,St,rt,Tt,0);else if(C.depthTexture.format===Ii)yt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,St,rt,Tt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,St,rt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(k){let C=n.get(k),K=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){let dt=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),dt){let lt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),C.__depthDisposeCallback=lt}C.__boundDepthTexture=dt}if(k.depthTexture&&!C.__autoAllocateDepthBuffer)if(K)for(let dt=0;dt<6;dt++)Nt(C.__webglFramebuffer[dt],k,dt);else k.texture.mipmaps.length>0?Nt(C.__webglFramebuffer[0],k,0):Nt(C.__webglFramebuffer,k,0);else if(K){C.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[dt]),C.__webglDepthbuffer[dt]===void 0)C.__webglDepthbuffer[dt]=s.createRenderbuffer(),Pt(C.__webglDepthbuffer[dt],k,!1);else{let lt=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=C.__webglDepthbuffer[dt];s.bindRenderbuffer(s.RENDERBUFFER,Mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,Mt)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Pt(C.__webglDepthbuffer,k,!1);else{let lt=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,Mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(k,C,K){let dt=n.get(k);C!==void 0&&ot(dt.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&zt(k)}function ie(k){let C=k.texture,K=n.get(k),dt=n.get(C);k.addEventListener("dispose",I),w(k);let lt=k.textures,Mt=k.isWebGLCubeRenderTarget===!0,Tt=lt.length>1;if(Tt||(dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture()),dt.__version=C.version,a.memory.textures++),Mt){K.__webglFramebuffer=[];for(let it=0;it<6;it++)if(C.mipmaps.length>0){K.__webglFramebuffer[it]=[];for(let rt=0;rt<C.mipmaps.length;rt++)K.__webglFramebuffer[it][rt]=s.createFramebuffer()}else K.__webglFramebuffer[it]=s.createFramebuffer()}else{if(C.mipmaps.length>0){K.__webglFramebuffer=[];for(let it=0;it<C.mipmaps.length;it++)K.__webglFramebuffer[it]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let it=0,rt=lt.length;it<rt;it++){let St=n.get(lt[it]);St.__webglTexture===void 0&&(St.__webglTexture=s.createTexture(),a.memory.textures++)}if(k.samples>0&&yt(k)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let it=0;it<lt.length;it++){let rt=lt[it];K.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[it]);let St=r.convert(rt.format,rt.colorSpace),Bt=r.convert(rt.type),F=T(rt.internalFormat,St,Bt,rt.normalized,rt.colorSpace,k.isXRRenderTarget===!0),nt=he(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,F,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,K.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),Pt(K.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(s.TEXTURE_CUBE_MAP,dt.__webglTexture),G(s.TEXTURE_CUBE_MAP,C);for(let it=0;it<6;it++)if(C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)ot(K.__webglFramebuffer[it][rt],k,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else ot(K.__webglFramebuffer[it],k,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);M(C)?S(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let it=0,rt=lt.length;it<rt;it++){let St=lt[it],Bt=n.get(St),F=s.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(F=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(F,Bt.__webglTexture),G(F,St),ot(K.__webglFramebuffer,k,St,s.COLOR_ATTACHMENT0+it,F,0),M(St)&&S(F)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(it=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,dt.__webglTexture),G(it,C),C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)ot(K.__webglFramebuffer[rt],k,C,s.COLOR_ATTACHMENT0,it,rt);else ot(K.__webglFramebuffer,k,C,s.COLOR_ATTACHMENT0,it,0);M(C)?S(it):C.mipmaps.length>0&&s.texParameteri(it,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&zt(k)}function z(k){let C=k.textures;for(let K=0,dt=C.length;K<dt;K++){let lt=C[K];if(M(lt)&&lt.mipmapsAutoUpdate===!0){let Mt=R(k),Tt=n.get(lt).__webglTexture;e.bindTexture(Mt,Tt),S(Mt),e.unbindTexture()}}}let ge=[];function ae(k){if(k.samples>0){if(yt(k)===!1){let C=k.textures,K=k.width,dt=k.height,lt=s.COLOR_BUFFER_BIT,Mt=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(k),it=C.length>1;if(it)for(let St=0;St<C.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<C.length;St++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let Bt=n.get(C[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Bt,0)}s.blitFramebuffer(0,0,K,dt,0,0,K,dt,lt,s.NEAREST),l===!0&&(ge.length=0,ge.push(s.COLOR_ATTACHMENT0+St),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&ge.push(Mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let St=0;St<C.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let Bt=n.get(C[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,Bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let C=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function he(k){return Math.min(i.maxSamples,k.samples)}function yt(k){let C=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Fe(k){let C=a.render.frame;f.get(k)!==C&&(f.set(k,C),k.update())}function Ht(k,C){let K=k.colorSpace,dt=k.format,lt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||K!==ra&&K!==Qn&&(_e.getTransfer(K)===Ie?(dt!==xi||lt!==qn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",K)),C}function re(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=q,this.getTextureUnits=ct,this.setTextureUnits=ut,this.setTexture2D=bt,this.setTexture2DArray=xt,this.setTexture3D=wt,this.setTextureCube=ht,this.rebindTextures=Jt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=yt,this.dispose=N}function o1(s,t){function e(n,i=Qn){let r,a=_e.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===yl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return s.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return s.BYTE;if(n===Kh)return s.SHORT;if(n===Pr)return s.UNSIGNED_SHORT;if(n===vl)return s.INT;if(n===bi)return s.UNSIGNED_INT;if(n===Bn)return s.FLOAT;if(n===en)return s.HALF_FLOAT;if(n===Jh)return s.ALPHA;if(n===Zh)return s.RGB;if(n===xi)return s.RGBA;if(n===Ti)return s.DEPTH_COMPONENT;if(n===Ii)return s.DEPTH_STENCIL;if(n===Ml)return s.RED;if(n===Sl)return s.RED_INTEGER;if(n===_s)return s.RG;if(n===wl)return s.RG_INTEGER;if(n===Tl)return s.RGBA_INTEGER;if(n===Ca||n===Pa||n===Ia||n===La)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===kl||n===Da||n===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Gl||n===Vl||n===Hl||n===Wl||n===ql||n===Xl||n===Kl||n===jl||n===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Zl||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===tc||n===ka||n===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Re({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends Ai{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Su,m={},v=e.getContextAttributes(),M=null,S=null,R=[],T=[],b=new Wt,_=null,w=null,y=new xn;y.viewport=new De;let E=new xn;E.viewport=new De;let I=[y,E],A=new ml,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let bt=R[Z];return bt===void 0&&(bt=new xr,R[Z]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(Z){let bt=R[Z];return bt===void 0&&(bt=new xr,R[Z]=bt),bt.getGripSpace()},this.getHand=function(Z){let bt=R[Z];return bt===void 0&&(bt=new xr,R[Z]=bt),bt.getHandSpace()};function H(Z){let bt=T.indexOf(Z.inputSource);if(bt===-1)return;let xt=R[bt];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,c||a),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",U);for(let Z=0;Z<R.length;Z++){let bt=T[Z];bt!==null&&(T[Z]=null,R[Z].disconnect(bt))}L=null,N=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(M),d=null,u=null,h=null,i=null,S=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(b.width,b.height,!1),w!==null){let Z=w.camera;Z.fov=w.fov,Z.zoom=w.zoom,Z.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",D),i.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,wt=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=v.stencil?Ii:Ti,wt=v.stencil?Gs:bi);let O={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(O),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new je(u.textureWidth,u.textureHeight,{format:xi,type:qn,depthTexture:new Zi(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new je(d.framebufferWidth,d.framebufferHeight,{format:xi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),gt.setContext(i),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(Z){for(let bt=0;bt<Z.removed.length;bt++){let xt=Z.removed[bt],wt=T.indexOf(xt);wt>=0&&(T[wt]=null,R[wt].disconnect(xt))}for(let bt=0;bt<Z.added.length;bt++){let xt=Z.added[bt],wt=T.indexOf(xt);if(wt===-1){for(let O=0;O<R.length;O++)if(O>=T.length){T.push(xt),wt=O;break}else if(T[O]===null){T[O]=xt,wt=O;break}if(wt===-1)break}let ht=R[wt];ht&&ht.connect(xt)}}function B(Z,bt){bt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(bt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let bt=Z.near,xt=Z.far;g.texture!==null&&(g.depthNear>0&&(bt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),A.near=E.near=y.near=bt,A.far=E.far=y.far=xt,(L!==A.near||N!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,N=A.far),A.layers.mask=Z.layers.mask|6,y.layers.mask=A.layers.mask&-5,E.layers.mask=A.layers.mask&-3;let wt=Z.parent,ht=A.cameras;B(A,wt);for(let O=0;O<ht.length;O++)B(ht[O],wt);A.projectionMatrix.copy(y.projectionMatrix),A.projectionMatrixInverse.copy(y.projectionMatrixInverse),w===null&&Z.isPerspectiveCamera&&(w={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,A,wt)};function q(Z,bt,xt){xt===null?Z.matrix.copy(bt.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(bt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(bt.projectionMatrix),Z.projectionMatrixInverse.copy(bt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=jo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(Z){return m[Z]};let ct=null;function ut(Z,bt){if(f=bt.getViewerPose(c||a),p=bt,f!==null){let xt=f.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let wt=!1;xt.length!==A.cameras.length&&(A.cameras.length=0,wt=!0);for(let X=0;X<xt.length;X++){let G=xt[X],st=null;if(d!==null)st=d.getViewport(G);else{let ft=h.getViewSubImage(u,G);st=ft.viewport,X===0&&(t.setRenderTargetTextures(S,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(S))}let at=I[X];at===void 0&&(at=new xn,at.layers.enable(X),at.viewport=new De,I[X]=at),at.matrix.fromArray(G.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(G.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(st.x,st.y,st.width,st.height),X===0&&(A.matrix.copy(at.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),wt===!0&&A.cameras.push(at)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let X=h.getDepthInformation(xt[0]);X&&X.isValid&&X.texture&&g.init(X,i.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let X=0;X<xt.length;X++){let G=xt[X].camera;if(G){let st=m[G];st||(st=new ga,m[G]=st);let at=h.getCameraImage(G);st.sourceTexture=at}}}}for(let xt=0;xt<R.length;xt++){let wt=T[xt],ht=R[xt];wt!==null&&ht!==void 0&&ht.update(wt,bt,c||a)}ct&&ct(Z,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),p=null}let gt=new fp;gt.setAnimationLoop(ut),this.setAnimationLoop=function(Z){ct=Z},this.dispose=function(){}}},h1=new be,Mp=new se;Mp.set(-1,0,0,0,1,0,0,0,1);function u1(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ru(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,M,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,S=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Mp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function f1(s,t,e,n){let i={},r={};function a(v,M){let S=M.program;n.uniformBlockBinding(v,S,i[v.id])}function o(v,M){let S=i[v.id];S===void 0&&(p(v),S=l(v),i[v.id]=S,v.addEventListener("dispose",g));let R=M.program;n.updateUBOMapping(v,R);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let M=s.createBuffer(),S=v.__size,R=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,S,R),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],S=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,b=S.length;T<b;T++){let _=S[T];if(Array.isArray(_))for(let w=0,y=_.length;w<y;w++)f(_[w],T,w,R);else f(_,T,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,M,S,R){if(u(v,M,S,R)===!0){let T=v.__offset,b=v.value;if(Array.isArray(b)){let _=0;for(let w=0;w<b.length;w++){let y=b[w],E=x(y,!0);h(y,v.__data,_),_+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function h(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function u(v,M,S,R){let T=v.value,b=M+"_"+S;if(Array.isArray(T)){R[b]===void 0&&(R[b]=[]);let _=R[b],w=!1;for(let y=0;y<T.length;y++)d(T[y],_,y)===!0&&(w=!0);return w}return d(T,R,b)}function d(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{let R=M[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){let M=v.uniforms,S=0,R=16;for(let b=0,_=M.length;b<_;b++){let w=Array.isArray(M[b])?M[b]:[M[b]];for(let y=0,E=w.length;y<E;y++){let I=w[y],A=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(M[b])||Array.isArray(I.value),N=S;for(let D=0,U=A.length;D<U;D++){let B=A[D],q=x(B,L),ct=S%R,ut=ct%q.boundary,gt=ct+ut;S+=ut,gt!==0&&R-gt<q.storage&&(S+=R-gt),D===0&&(N=S),S+=q.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((S-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let T=S%R;return T>0&&(S+=R-T),v.__size=S,v.__cache={},this}function x(v,M){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):te("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let M=v.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:m}}var d1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function p1(){return Li===null&&(Li=new da(d1,16,16,_s,en),Li.name="DFG_LUT",Li.minFilter=vn,Li.magFilter=vn,Li.wrapS=wi,Li.wrapT=wi,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var za=class{constructor(t={}){let{canvas:e=Od(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([Tl,wl,Sl]),m=new Set([qn,bi,Pr,Gs,yl,_l]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,b=[],_=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1,I=null,A=null,L=null,N=null;this._outputColorSpace=Sn;let H=0,D=0,U=null,B=-1,q=null,ct=new De,ut=new De,gt=null,Z=new Ut(0),bt=0,xt=e.width,wt=e.height,ht=1,O=null,Q=null,X=new De(0,0,xt,wt),G=new De(0,0,xt,wt),st=!1,at=new ms,ft=new Qo,et=!1,J=!1,ot=new be,Pt=new W,Nt=new De,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function ie(){return U===null?ht:1}let z=n;function ge(P,V){return e.getContext(P,V)}let ae,he,yt,Fe,Ht,re,k,C,K,dt,lt,Mt,Tt,it,rt,St,Bt,F,nt,pt,vt,Ct,It;try{let P={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),z===null){let V="webgl2";if(z=ge(V,P),z===null)throw ge(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(P){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Qt("WebGLRenderer: "+P.message),P}function $t(){ae=new Tx(z),ae.init(),vt=new o1(z,ae),he=new px(z,ae,t,vt),yt=new r1(z,ae),he.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),A=z.createFramebuffer(),L=z.createFramebuffer(),N=z.createFramebuffer(),Fe=new Rx(z),Ht=new qv,re=new a1(z,ae,yt,Ht,he,vt,Fe),k=new wx(y),C=new E0(z),Ct=new fx(z,C),K=new Ax(z,C,Fe,Ct),dt=new Px(z,K,C,Ct,Fe),F=new Cx(z,he,re),rt=new mx(Ht),lt=new Wv(y,k,ae,he,Ct,rt),Mt=new u1(y,Ht),Tt=new Kv,it=new Qv(ae),Bt=new ux(y,k,yt,dt,p,l),St=new s1(y,dt,he),It=new f1(z,Fe,he,yt),nt=new dx(z,ae,Fe),pt=new Ex(z,ae,Fe),Fe.programs=lt.programs,y.capabilities=he,y.extensions=ae,y.properties=Ht,y.renderLists=Tt,y.shadowMap=St,y.state=yt,y.info=Fe}x!==qn&&(w=new Lx(x,e.width,e.height,o,i,r));let mt=new wu(y,z);this.xr=mt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=ae.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ae.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(P){P===void 0||P===ht||(ht=P,this.setSize(xt,wt,!1))},this.getSize=function(P){return P.set(xt,wt)},this.setSize=function(P,V,$=!0){if(mt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=P,wt=V,e.width=Math.floor(P*ht),e.height=Math.floor(V*ht),$===!0&&(e.style.width=P+"px",e.style.height=V+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(xt*ht,wt*ht).floor()},this.setDrawingBufferSize=function(P,V,$){xt=P,wt=V,ht=$,e.width=Math.floor(P*$),e.height=Math.floor(V*$),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.setEffects=function(P){if(x===qn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let V=0;V<P.length;V++)if(P[V].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ct)},this.getViewport=function(P){return P.copy(X)},this.setViewport=function(P,V,$,j){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,V,$,j),yt.viewport(ct.copy(X).multiplyScalar(ie()).round())},this.getScissor=function(P){return P.copy(G)},this.setScissor=function(P,V,$,j){P.isVector4?G.set(P.x,P.y,P.z,P.w):G.set(P,V,$,j),yt.scissor(ut.copy(G).multiplyScalar(ie()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(P){yt.setScissorTest(st=P)},this.setOpaqueSort=function(P){O=P},this.setTransparentSort=function(P){Q=P},this.getClearColor=function(P){return P.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,$=!0){let j=0;if(P){let Y=!1;if(U!==null){let At=U.texture.format;Y=g.has(At)}if(Y){let At=U.texture.type,Gt=m.has(At),Et=Bt.getClearColor(),kt=Bt.getClearAlpha(),Yt=Et.r,ne=Et.g,ye=Et.b;Gt?(v[0]=Yt,v[1]=ne,v[2]=ye,v[3]=kt,z.clearBufferuiv(z.COLOR,0,v)):(M[0]=Yt,M[1]=ne,M[2]=ye,M[3]=kt,z.clearBufferiv(z.COLOR,0,M))}else j|=z.COLOR_BUFFER_BIT}V&&(j|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),w!==null&&w.dispose(),Bt.dispose(),Tt.dispose(),it.dispose(),re.dispose(),Ht.dispose(),k.dispose(),dt.dispose(),K.dispose(),Ct.dispose(),It.dispose(),lt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",mf),mt.removeEventListener("sessionend",gf),Rs.stop()};function ce(P){P.preventDefault(),nu("WebGLRenderer: Context Lost."),E=!0}function jt(){nu("WebGLRenderer: Context Restored."),E=!1;let P=Fe.autoReset,V=St.enabled,$=St.autoUpdate,j=St.needsUpdate,Y=St.type;$t(),Fe.autoReset=P,St.enabled=V,St.autoUpdate=$,St.needsUpdate=j,St.type=Y}function Lt(P){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ue(P){let V=P.target;V.removeEventListener("dispose",ue),rn(V)}function rn(P){ci(P),Ht.remove(P)}function ci(P){let V=Ht.get(P).programs;V!==void 0&&(V.forEach(function($){lt.releaseProgram($)}),(P.isShaderMaterial||P.isNodeMaterial)&&lt.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,$,j,Y,At){V===null&&(V=zt);let Gt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Et=Mm(P,V,$,j,Y);yt.setMaterial(j,Gt);let kt=$.index,Yt=1;if(j.wireframe===!0){if(kt=K.getWireframeAttribute($),kt===void 0)return;Yt=2}let ne=$.drawRange,ye=$.attributes.position,Kt=ne.start*Yt,pe=(ne.start+ne.count)*Yt;At!==null&&(Kt=Math.max(Kt,At.start*Yt),pe=Math.min(pe,(At.start+At.count)*Yt)),kt!==null?(Kt=Math.max(Kt,0),pe=Math.min(pe,kt.count)):ye!=null&&(Kt=Math.max(Kt,0),pe=Math.min(pe,ye.count));let Qe=pe-Kt;if(Qe<0||Qe===1/0)return;Ct.setup(Y,j,Et,$,kt);let Oe,Ne=nt;if(kt!==null&&(Oe=C.get(kt),Ne=pt,Ne.setIndex(Oe)),Y.isMesh)j.wireframe===!0?(yt.setLineWidth(j.wireframeLinewidth*ie()),Ne.setMode(z.LINES)):Ne.setMode(z.TRIANGLES);else if(Y.isLine){let Rn=j.linewidth;Rn===void 0&&(Rn=1),yt.setLineWidth(Rn*ie()),Y.isLineSegments?Ne.setMode(z.LINES):Y.isLineLoop?Ne.setMode(z.LINE_LOOP):Ne.setMode(z.LINE_STRIP)}else Y.isPoints?Ne.setMode(z.POINTS):Y.isSprite&&Ne.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Ne.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Rn=Y._multiDrawStarts,Vt=Y._multiDrawCounts,Fn=Y._multiDrawCount,Ee=kt?C.get(kt).bytesPerElement:1,Cs=Ht.get(j).currentProgram.getUniforms();for(let Cn=0;Cn<Fn;Cn++)Cs.setValue(z,"_gl_DrawID",Cn),Ne.render(Rn[Cn]/Ee,Vt[Cn])}else if(Y.isInstancedMesh)Ne.renderInstances(Kt,Qe,Y.count);else if($.isInstancedBufferGeometry){let Rn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Vt=Math.min($.instanceCount,Rn);Ne.renderInstances(Kt,Qe,Vt)}else Ne.render(Kt,Qe)};function pf(P,V,$,j){I!==null&&P.isNodeMaterial&&I.setObject(j,P),et===!0&&rt.setState(P,$,!1),P.transparent===!0&&P.side===Ae&&P.forceSinglePass===!1?(P.side=Tn,P.needsUpdate=!0,Yr(P,V,j),P.side=Zn,P.needsUpdate=!0,Yr(P,V,j),P.side=Ae):Yr(P,V,j)}this.compile=function(P,V,$=null){$===null&&($=P),I!==null&&I.renderStart(P,V,$),T=it.get($),T.init(V),_.push(T),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),P!==$&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),J=this.localClippingEnabled,et=rt.init(this.clippingPlanes,J),et===!0&&rt.setGlobalState(this.clippingPlanes,V),I!==null&&St.render(T.state.shadowsArray,$,V);let j=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let At=Y.material;if(At)if(Array.isArray(At))for(let Gt=0;Gt<At.length;Gt++){let Et=At[Gt];pf(Et,$,V,Y),j.add(Et)}else pf(At,$,V,Y),j.add(At)}),T=_.pop(),I!==null&&I.renderEnd(),j},this.compileAsync=function(P,V,$=null){let j=this.compile(P,V,$);return new Promise(Y=>{function At(){if(j.forEach(function(Gt){let kt=Ht.get(Gt).currentProgram;(kt===void 0||kt.isReady())&&j.delete(Gt)}),j.size===0){Y(P);return}setTimeout(At,10)}ae.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Zc=null;function ym(P){Zc&&Zc(P)}function mf(){Rs.stop()}function gf(){Rs.start()}let Rs=new fp;Rs.setAnimationLoop(ym),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(P){Zc=P,mt.setAnimationLoop(P),P===null?Rs.stop():Rs.start()},mt.addEventListener("sessionstart",mf),mt.addEventListener("sessionend",gf),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(P,V);let $=mt.enabled===!0&&mt.isPresenting===!0,j=w!==null&&(U===null||$)&&w.begin(y,U);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(V),V=mt.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,V,U),T=it.get(P,_.length),T.init(V),T.state.textureUnits=re.getTextureUnits(),_.push(T),ot.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ft.setFromArrayCamera(V):at.setFromProjectionMatrix(ot,ni,V.reversedDepth),J=this.localClippingEnabled,et=rt.init(this.clippingPlanes,J),R=Tt.get(P,b.length),R.init(),b.push(R),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Gt=y.xr.getDepthSensingMesh();Gt!==null&&$c(Gt,V,-1/0,y.sortObjects)}$c(P,V,0,y.sortObjects),R.finish(),I!==null&&I.updateLights(T.state.lightsArray),y.sortObjects===!0&&R.sort(O,Q),Jt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Jt&&Bt.addToRenderList(R,P),this.info.autoReset===!0&&this.info.reset(),et===!0&&rt.beginShadows();let Y=T.state.shadowsArray;if(St.render(Y,P,V),et===!0&&rt.endShadows(),(j&&w.hasRenderPass())===!1){let Gt=R.opaque,Et=R.transmissive;if(T.setupLights(),V.isArrayCamera){let kt=V.cameras;if(Et.length>0)for(let Yt=0,ne=kt.length;Yt<ne;Yt++){let ye=kt[Yt];xf(Gt,Et,P,ye)}Jt&&Bt.render(P);for(let Yt=0,ne=kt.length;Yt<ne;Yt++){let ye=kt[Yt];bf(R,P,ye,ye.viewport)}}else Et.length>0&&xf(Gt,Et,P,V),Jt&&Bt.render(P),bf(R,P,V)}U!==null&&D===0&&(re.updateMultisampleRenderTarget(U),re.updateRenderTargetMipmap(U)),j&&w.end(y),P.isScene===!0&&P.onAfterRender(y,P,V),Ct.resetDefaultState(),B=-1,q=null,_.pop(),_.length>0?(T=_[_.length-1],re.setTextureUnits(T.state.textureUnits),et===!0&&rt.setGlobalState(y.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?R=b[b.length-1]:R=null,I!==null&&I.renderEnd()};function $c(P,V,$,j){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){let Gt=V.isArrayCamera?ft:at;if(!P.frustumCulled||P.intersectsFrustum(Gt)){j&&Nt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ot);let Et=dt.update(P),kt=P.material;kt.visible&&R.push(P,Et,kt,$,Nt.z,null,V)}}else if(P.isMesh||P.isLine||P.isPoints){let Gt=V.isArrayCamera?ft:at;if(!P.frustumCulled||P.intersectsFrustum(Gt)){let Et=dt.update(P),kt=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Nt.copy(P.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Nt.copy(Et.boundingSphere.center)),Nt.applyMatrix4(P.matrixWorld).applyMatrix4(ot)),Array.isArray(kt)){let Yt=Et.groups;for(let ne=0,ye=Yt.length;ne<ye;ne++){let Kt=Yt[ne],pe=kt[Kt.materialIndex];pe&&pe.visible&&R.push(P,Et,pe,$,Nt.z,Kt,V)}}else kt.visible&&R.push(P,Et,kt,$,Nt.z,null,V)}}}let At=P.children;for(let Gt=0,Et=At.length;Gt<Et;Gt++)$c(At[Gt],V,$,j)}function bf(P,V,$,j){let{opaque:Y,transmissive:At,transparent:Gt}=P;T.setupLightsView($),et===!0&&rt.setGlobalState(y.clippingPlanes,$),j&&yt.viewport(ct.copy(j)),Y.length>0&&ao(Y,V,$),At.length>0&&ao(At,V,$),Gt.length>0&&ao(Gt,V,$),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function xf(P,V,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){let Kt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new je(1,1,{generateMipmaps:!0,type:Kt?en:qn,minFilter:zs,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let At=T.state.transmissionRenderTarget[j.id],Gt=j.viewport||ct;At.setSize(Gt.z*y.transmissionResolutionScale,Gt.w*y.transmissionResolutionScale);let Et=y.getRenderTarget(),kt=y.getActiveCubeFace(),Yt=y.getActiveMipmapLevel();y.setRenderTarget(At),y.getClearColor(Z),bt=y.getClearAlpha(),bt<1&&y.setClearColor(16777215,.5),y.clear(),Jt&&Bt.render($);let ne=y.toneMapping;y.toneMapping=$n;let ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),et===!0&&rt.setGlobalState(y.clippingPlanes,j),ao(P,$,j),re.updateMultisampleRenderTarget(At),re.updateRenderTargetMipmap(At),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let pe=0,Qe=V.length;pe<Qe;pe++){let Oe=V[pe],{object:Ne,geometry:Rn,material:Vt,group:Fn}=Oe;if(Vt.side===Ae&&Ne.layers.test(j.layers)){let Ee=Vt.side;Vt.side=Tn,Vt.needsUpdate=!0,vf(Ne,$,j,Rn,Vt,Fn),Vt.side=Ee,Vt.needsUpdate=!0,Kt=!0}}Kt===!0&&(re.updateMultisampleRenderTarget(At),re.updateRenderTargetMipmap(At))}y.setRenderTarget(Et,kt,Yt),y.setClearColor(Z,bt),ye!==void 0&&(j.viewport=ye),y.toneMapping=ne}function ao(P,V,$){let j=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,At=P.length;Y<At;Y++){let Gt=P[Y],{object:Et,geometry:kt,group:Yt}=Gt,ne=Gt.material;ne.allowOverride===!0&&j!==null&&(ne=j),Et.layers.test($.layers)&&vf(Et,V,$,kt,ne,Yt)}}function vf(P,V,$,j,Y,At){I!==null&&Y.isNodeMaterial&&I.setObject(P,Y),P.onBeforeRender(y,V,$,j,Y,At),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(y,V,$,j,P,At),Y.transparent===!0&&Y.side===Ae&&Y.forceSinglePass===!1?(Y.side=Tn,Y.needsUpdate=!0,y.renderBufferDirect($,V,j,Y,P,At),Y.side=Zn,Y.needsUpdate=!0,y.renderBufferDirect($,V,j,Y,P,At),Y.side=Ae):y.renderBufferDirect($,V,j,Y,P,At),P.onAfterRender(y,V,$,j,Y,At)}function yf(P){let V=0;for(let $ of P)$.texture!==null&&V++;return V}function Yr(P,V,$){V.isScene!==!0&&(V=zt);let j=Ht.get(P),Y=T.state.lights,At=T.state.shadowsArray,Gt=Y.state.version,Et=lt.getParameters(P,Y.state,At,V,$,T.state.lightProbeGridArray),kt=lt.getProgramCacheKey(Et),Yt=j.programs;j.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?V.environment:null,j.fog=V.fog;let ne=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;j.envMap=k.get(P.envMap||j.environment,ne),j.envMapRotation=j.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Yt===void 0&&(P.addEventListener("dispose",ue),Yt=new Map,j.programs=Yt,j.programVariants=new Map);let ye=Yt.get(kt);if(ye!==void 0){if(j.currentProgram===ye&&j.lightsStateVersion===Gt)return Mf(P,Et),ye}else Et.uniforms=lt.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,$,Et),P.onBeforeCompile(Et,y),ye=lt.acquireProgram(Et,kt),Yt.set(kt,ye),j.uniforms=Et.uniforms;let Kt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Kt.clippingPlanes=rt.uniform),Mf(P,Et),j.needsLights=wm(P),j.lightsStateVersion=Gt,j.needsLights&&(Kt.ambientLightColor.value=Y.state.ambient,Kt.sunLights.value=Y.state.sun,Kt.sunLightShadows.value=Y.state.sunShadow,Kt.directionalLights.value=Y.state.directional,Kt.directionalLightShadows.value=Y.state.directionalShadow,Kt.spotLights.value=Y.state.spot,Kt.spotLightShadows.value=Y.state.spotShadow,Kt.rectAreaLights.value=Y.state.rectArea,Kt.ltc_1.value=Y.state.rectAreaLTC1,Kt.ltc_2.value=Y.state.rectAreaLTC2,Kt.pointLights.value=Y.state.point,Kt.pointLightShadows.value=Y.state.pointShadow,Kt.hemisphereLights.value=Y.state.hemi,Kt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Kt.sunShadowCascade.value=Y.state.sunShadowCascade,Kt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Kt.spotLightMatrix.value=Y.state.spotLightMatrix,Kt.spotLightMap.value=Y.state.spotLightMap,Kt.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.numLightProbeGrids=yf(T.state.lightProbeGridArray),j.currentProgram=ye,j.uniformsList=null,ye}function _m(P,V,$,j,Y){let At=Ht.get(P),Gt=At.currentProgram.id+","+j+","+Y,Et=At.programVariants.get(Gt);return Et===void 0?(Et=Yr(P,V,$),At.programVariants.set(Gt,Et)):(At.currentProgram=Et,At.uniformsList=null,At.outputColorSpace=j,At.toneMapping=Y),Et}function _f(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=Ir.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Mf(P,V){let $=Ht.get(P);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Mm(P,V,$,j,Y){V.isScene!==!0&&(V=zt),re.resetTextureUnits();let At=V.fog,Gt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?V.environment:null,Et=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:_e.workingColorSpace,kt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Yt=k.get(j.envMap||Gt,kt),ne=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ye=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Kt=!!$.morphAttributes.position,pe=!!$.morphAttributes.normal,Qe=!!$.morphAttributes.color,Oe=$n;j.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Oe=y.toneMapping);let Ne=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Rn=Ne!==void 0?Ne.length:0,Vt=Ht.get(j),Fn=T.state.lights;if(et===!0&&(J===!0||P!==q)){let Ge=P===q&&j.id===B;rt.setState(j,P,Ge)}let Ee=!1,Cs=!1;j.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Fn.state.version||Y.isBatchedMesh&&Vt.batching===!1||!Y.isBatchedMesh&&Vt.batching===!0||Y.isBatchedMesh&&Vt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Vt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Vt.instancing===!1||!Y.isInstancedMesh&&Vt.instancing===!0||Y.isSkinnedMesh&&Vt.skinning===!1||!Y.isSkinnedMesh&&Vt.skinning===!0||Y.isInstancedMesh&&Vt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Vt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Vt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Vt.instancingMorph===!1&&Y.morphTexture!==null||Vt.envMap!==Yt||j.fog===!0&&Vt.fog!==At||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==rt.numPlanes||Vt.numIntersection!==rt.numIntersection)||Vt.vertexAlphas!==ne||Vt.vertexTangents!==ye||Vt.morphTargets!==Kt||Vt.morphNormals!==pe||Vt.morphColors!==Qe||Vt.morphTargetsCount!==Rn||Vt.numLightProbeGrids!==yf(T.state.lightProbeGridArray)?Ee=!0:(Vt.outputColorSpace!==Et||Vt.toneMapping!==Oe)&&(Cs=!0):(Ee=!0,Vt.__version=j.version);let Cn=Vt.currentProgram;(Ee===!0||Cs===!0)&&(Cn=Cs===!0?_m(j,V,Y,Et,Oe):Yr(j,V,Y),I&&j.isNodeMaterial&&I.onUpdateProgram(j,Cn,Vt));let oo=!1,as=!1,Ps=!1,we=Cn.getUniforms(),bn=Vt.uniforms;if(yt.useProgram(Cn.program)&&(oo=!0,as=!0,Ps=!0),j.id!==B&&(B=j.id,as=!0),oo||q!==P){yt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),we.setValue(z,"projectionMatrix",P.projectionMatrix),we.setValue(z,"viewMatrix",P.matrixWorldInverse);let cn=we.map.cameraPosition;cn!==void 0&&cn.setValue(z,Pt.setFromMatrixPosition(P.matrixWorld)),he.logarithmicDepthBuffer&&we.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&we.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),q!==P&&(q=P,as=!0,Ps=!0)}if(Vt.needsLights&&(Fn.state.sunShadowMap.length>0&&we.setValue(z,"sunShadowMap",Fn.state.sunShadowMap,re),Fn.state.directionalShadowMap.length>0&&we.setValue(z,"directionalShadowMap",Fn.state.directionalShadowMap,re),Fn.state.spotShadowMap.length>0&&we.setValue(z,"spotShadowMap",Fn.state.spotShadowMap,re),Fn.state.pointShadowMap.length>0&&we.setValue(z,"pointShadowMap",Fn.state.pointShadowMap,re)),Y.isSkinnedMesh){we.setOptional(z,Y,"bindMatrix"),we.setOptional(z,Y,"bindMatrixInverse");let Ge=Y.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),we.setValue(z,"boneTexture",Ge.boneTexture,re))}Y.isBatchedMesh&&(we.setOptional(z,Y,"batchingTexture"),we.setValue(z,"batchingTexture",Y._matricesTexture,re),we.setOptional(z,Y,"batchingIdTexture"),we.setValue(z,"batchingIdTexture",Y._indirectTexture,re),we.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&we.setValue(z,"batchingColorTexture",Y._colorsTexture,re));let hi=$.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&F.update(Y,$,Cn),(as||Vt.receiveShadow!==Y.receiveShadow)&&(Vt.receiveShadow=Y.receiveShadow,we.setValue(z,"receiveShadow",Y.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&V.environment!==null&&(bn.envMapIntensity.value=V.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=p1()),as){if(we.setValue(z,"toneMappingExposure",y.toneMappingExposure),Vt.needsLights&&Sm(bn,Ps),At&&j.fog===!0&&Mt.refreshFogUniforms(bn,At),Mt.refreshMaterialUniforms(bn,j,ht,wt,T.state.transmissionRenderTarget[P.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Ge=S,cn=0;for(let _i of T.state.lightProbeGridArray)_i.texture!==null&&(Ge.textures[cn]=_i.texture,Ge.min[cn]=_i.boundingBox.min,Ge.max[cn]=_i.boundingBox.max,Ge.resolution[cn]=_i.resolution,Ge.intensity[cn]=_i.intensity,cn++);for(let _i in Ge)Ge[_i].length=cn;bn.probesSH.value=Ge.textures,bn.probesMin.value=Ge.min,bn.probesMax.value=Ge.max,bn.probesResolution.value=Ge.resolution,bn.probesIntensity.value=Ge.intensity}Ir.upload(z,_f(Vt),bn,re)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ir.upload(z,_f(Vt),bn,re),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&we.setValue(z,"center",Y.center),we.setValue(z,"modelViewMatrix",Y.modelViewMatrix),we.setValue(z,"normalMatrix",Y.normalMatrix),we.setValue(z,"modelMatrix",Y.matrixWorld),j.uniformsGroups!==void 0){let Ge=j.uniformsGroups;for(let cn=0,_i=Ge.length;cn<_i;cn++){let wf=Ge[cn];It.update(wf,Cn),It.bind(wf,Cn)}}return Cn}function Sm(P,V){P.ambientLightColor.needsUpdate=V,P.sunLights.needsUpdate=V,P.sunLightShadows.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function wm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,V,$){let j=Ht.get(P);j.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ht.get(P.texture).__webglTexture=V,Ht.get(P.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){let $=Ht.get(P);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,$=0){U=P,H=V,D=$;let j=null,Y=!1,At=!1;if(P){let Et=Ht.get(P);if(Et.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(z.FRAMEBUFFER,Et.__webglFramebuffer),ct.copy(P.viewport),ut.copy(P.scissor),gt=P.scissorTest,yt.viewport(ct),yt.scissor(ut),yt.setScissorTest(gt),B=-1;return}else if(Et.__webglFramebuffer===void 0)re.setupRenderTarget(P);else if(Et.__hasExternalTextures)re.rebindTextures(P,Ht.get(P.texture).__webglTexture,Ht.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ne=P.depthTexture;if(Et.__boundDepthTexture!==ne){if(ne!==null&&Ht.has(ne)&&(P.width!==ne.image.width||P.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(P)}}let kt=P.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(At=!0);let Yt=Ht.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Yt[V])?j=Yt[V][$]:j=Yt[V],Y=!0):P.samples>0&&re.useMultisampledRTT(P)===!1?j=Ht.get(P).__webglMultisampledFramebuffer:Array.isArray(Yt)?j=Yt[$]:j=Yt,ct.copy(P.viewport),ut.copy(P.scissor),gt=P.scissorTest}else ct.copy(X).multiplyScalar(ht).round(),ut.copy(G).multiplyScalar(ht).round(),gt=st;if($!==0&&(j=A),yt.bindFramebuffer(z.FRAMEBUFFER,j)&&yt.drawBuffers(P,j),yt.viewport(ct),yt.scissor(ut),yt.setScissorTest(gt),Y){let Et=Ht.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Et.__webglTexture,$)}else if(At){let Et=V;for(let kt=0;kt<P.textures.length;kt++){let Yt=Ht.get(P.textures[kt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+kt,Yt.__webglTexture,$,Et)}}else if(P!==null&&$!==0){let Et=Ht.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Et.__webglTexture,$)}B=-1};function Sf(P){let V=Ht.get(P);return(V.__readFormat!==P.format||V.__readType!==P.type)&&(V.__readFormat=P.format,V.__readType=P.type,V.__formatReadable=he.textureFormatReadable(P.format),V.__typeReadable=he.textureTypeReadable(P.type)),V}this.readRenderTargetPixels=function(P,V,$,j,Y,At,Gt,Et=0){if(!(P&&P.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Gt!==void 0&&(kt=kt[Gt]),Array.isArray(kt)&&(kt=kt[0]),kt){let Yt=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,kt);try{let ne=P.textures[Et],ye=ne.format,Kt=ne.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Et);let pe=Sf(ne);if(pe.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-j&&$>=0&&$<=P.height-Y&&z.readPixels(V,$,j,Y,vt.convert(ye),vt.convert(Kt),At)}finally{yt.bindFramebuffer(z.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(P,V,$,j,Y,At,Gt,Et=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Gt!==void 0&&(kt=kt[Gt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(V>=0&&V<=P.width-j&&$>=0&&$<=P.height-Y){let Yt=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,kt);let ne=P.textures[Et],ye=ne.format,Kt=ne.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Et);let pe=Sf(ne);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Qe),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),z.readPixels(V,$,j,Y,vt.convert(ye),vt.convert(Kt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(z.READ_FRAMEBUFFER,Yt);let Oe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await zd(z,Oe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Qe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Qe),z.deleteSync(Oe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,$=0){let j=Math.pow(2,-$),Y=Math.floor(P.image.width*j),At=Math.floor(P.image.height*j),Gt=V!==null?V.x:0,Et=V!==null?V.y:0;re.setTexture2D(P,0),yt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Gt,Et,Y,At),yt.unbindTexture()},this.copyTextureToTexture=function(P,V,$=null,j=null,Y=0,At=0){let Gt,Et,kt,Yt,ne,ye,Kt,pe,Qe,Oe=P.isCompressedTexture?P.mipmaps[At]:P.image;if($!==null)Gt=$.max.x-$.min.x,Et=$.max.y-$.min.y,kt=$.isBox3?$.max.z-$.min.z:1,Yt=$.min.x,ne=$.min.y,ye=$.isBox3?$.min.z:0;else{let we=Math.pow(2,-Y);Gt=Math.floor(P.width*we),Et=Math.floor(P.height*we),P.isDataArrayTexture?kt=Oe.depth:P.isData3DTexture?kt=Math.floor(Oe.depth*we):kt=1,Yt=0,ne=0,ye=0}j!==null?(Kt=j.x,pe=j.y,Qe=j.z):(Kt=0,pe=0,Qe=0);let Ne=vt.convert(V.format),Rn=vt.convert(V.type),Vt;V.isData3DTexture?(re.setTexture3D(V,0),Vt=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(re.setTexture2DArray(V,0),Vt=z.TEXTURE_2D_ARRAY):(re.setTexture2D(V,0),Vt=z.TEXTURE_2D),yt.activeTexture(z.TEXTURE0),yt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),yt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),yt.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let Fn=yt.getParameter(z.UNPACK_ROW_LENGTH),Ee=yt.getParameter(z.UNPACK_IMAGE_HEIGHT),Cs=yt.getParameter(z.UNPACK_SKIP_PIXELS),Cn=yt.getParameter(z.UNPACK_SKIP_ROWS),oo=yt.getParameter(z.UNPACK_SKIP_IMAGES);yt.pixelStorei(z.UNPACK_ROW_LENGTH,Oe.width),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Oe.height),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,Yt),yt.pixelStorei(z.UNPACK_SKIP_ROWS,ne),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,ye);let as=P.isDataArrayTexture||P.isData3DTexture,Ps=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){let we=Ht.get(P),bn=Ht.get(V),hi=Ht.get(we.__renderTarget),Ge=Ht.get(bn.__renderTarget);yt.bindFramebuffer(z.READ_FRAMEBUFFER,hi.__webglFramebuffer),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let cn=0;cn<kt;cn++)as&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(P).__webglTexture,Y,ye+cn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(V).__webglTexture,At,Qe+cn)),z.blitFramebuffer(Yt,ne,Yt+Gt,ne+Et,Kt,pe,Kt+Gt,pe+Et,z.DEPTH_BUFFER_BIT,z.NEAREST);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||Ht.has(P)){let we=Ht.get(P),bn=Ht.get(V);yt.bindFramebuffer(z.READ_FRAMEBUFFER,L),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let hi=0;hi<kt;hi++)as?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.__webglTexture,Y,ye+hi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,we.__webglTexture,Y),Ps?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bn.__webglTexture,At,Qe+hi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bn.__webglTexture,At),Y!==0?z.blitFramebuffer(Yt,ne,Yt+Gt,ne+Et,Kt,pe,Kt+Gt,pe+Et,z.COLOR_BUFFER_BIT,z.NEAREST):Ps?z.copyTexSubImage3D(Vt,At,Kt,pe,Qe+hi,Yt,ne,Gt,Et):z.copyTexSubImage2D(Vt,At,Kt,pe,Yt,ne,Gt,Et);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ps?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Vt,At,Kt,pe,Qe,Gt,Et,kt,Ne,Rn,Oe.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Vt,At,Kt,pe,Qe,Oe.width,Oe.height,kt,Ne,Oe.data):z.texSubImage3D(Vt,At,Kt,pe,Qe,Gt,Et,kt,Ne,Rn,Oe):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,Kt,pe,Gt,Et,Ne,Rn,Oe.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,Kt,pe,Oe.width,Oe.height,Ne,Oe.data):z.texSubImage2D(z.TEXTURE_2D,At,Kt,pe,Gt,Et,Ne,Rn,Oe);yt.pixelStorei(z.UNPACK_ROW_LENGTH,Fn),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,Cs),yt.pixelStorei(z.UNPACK_SKIP_ROWS,Cn),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,oo),At===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&z.generateMipmap(Vt),yt.unbindTexture()},this.initRenderTarget=function(P){Ht.get(P).__webglFramebuffer===void 0&&re.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?re.setTextureCube(P,0):P.isData3DTexture?re.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?re.setTexture2DArray(P,0):re.setTexture2D(P,0),yt.unbindTexture()},this.resetState=function(){H=0,D=0,U=null,yt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Va=[{id:"neon",name:"Metropol",info:"G\xFCn bat\u0131m\u0131nda \u015Fehir. T\xFCnel, geni\u015F bulvar, rampalar. Dengeli.",theme:"neon",shift:.045,P:[[-250,0,-205],[-60,0,-212],[130,0,-210],[270,2,-195],[345,6,-125],[320,10,-30],[215,12,12],[178,9,90],[250,5,165],[235,2,255],[110,0,280],[10,3,205],[-60,7,105],[-150,8,115],[-200,5,225],[-310,1,245],[-385,0,130],[-375,0,-90],[-335,0,-180]],w:[[0,11],[260,12.5],[360,11],[1560,11],[1650,13],[2120,13],[2210,11]],tunnel:[1890,2060],alt:{a:392,b:712,o:31,w:5.6,ease:88},ramps:[{s:205,l:17,d:-5.5,w:4,h:2.3},{s:548,l:15,d:31,w:4.2,h:2.3,alt:1},{s:1262,l:15,d:4.5,w:4.2,h:2.1},{s:1745,l:19,d:0,w:4.6,h:2.9}],solids:[{k:"blok",s:905,d:0,w:1.4,l:3.2},{k:"blok",s:1090,d:-6.6,w:1.4,l:3.2},{k:"varil",s:1480,d:3},{k:"varil",s:1484,d:-4}],hazards:[],rows:[120,330,820,985,1160,1400,1600,1850,2085,2290]},{id:"sahil",name:"Coastal Run",info:"A\xE7\u0131k havada sahil yolu. Uzun d\xFCzl\xFCkler, k\xF6pr\xFCler. Y\u0131k\u0131k k\xF6pr\xFC kestirme ama riskli.",theme:"sahil",shift:.03,P:[[-430,4,-250],[-200,4,-262],[60,4,-258],[300,5,-250],[440,8,-190],[470,14,-60],[410,20,50],[300,24,85],[215,21,160],[250,14,260],[170,9,335],[20,7,330],[-120,8,262],[-190,12,150],[-290,14,95],[-400,11,150],[-500,7,120],[-545,5,0],[-530,4,-150]],w:[[0,12.5],[640,12.5],[760,10],[1160,10],[1300,12],[1800,12],[1900,10.5],[2400,10.5],[2520,12.5]],bridges:[[300,560],[1470,1700]],alt:{a:1890,b:2215,o:-36,w:6,ease:92,gap:[2052,2102]},ramps:[{s:2033,l:19,d:-36,w:5.6,h:1.9,alt:1},{s:455,l:19,d:6.5,w:4.6,h:2.8},{s:1610,l:18,d:-5,w:4.6,h:2.7}],solids:[{k:"blok",s:880,d:5.2,w:1.3,l:3},{k:"blok",s:1250,d:-4,w:1.3,l:3}],hazards:[{k:"yag",s:1075,d:-3.5,r:4},{k:"yag",s:2440,d:4,r:4.2}],rows:[140,360,700,960,1330,1520,1800,1985,2330,2560]},{id:"sanayi",name:"Industrial Zone",info:"Kapal\u0131 havada liman ve fabrikalar. Dar ge\xE7itler, alevler, variller. Kestirme \xE7ok, hata affetmez.",theme:"sanayi",shift:.04,P:[[-190,0,-190],[-40,0,-196],[110,0,-190],[205,1,-150],[222,3,-55],[150,5,5],[60,5,20],[25,4,90],[95,2,140],[205,1,165],[215,0,255],[110,0,295],[-30,0,285],[-115,2,225],[-130,4,130],[-205,4,75],[-300,2,95],[-355,0,20],[-335,0,-95],[-280,0,-170]],w:[[0,10.5],[210,10.5],[290,9],[520,9],[600,10],[700,8.2],[830,8.2],[920,10],[1180,10],[1260,9.2],[1420,9.2],[1500,9.6],[1750,10.5]],alt:{a:948,b:1238,o:28,w:5.4,ease:76},ramps:[{s:150,l:15,d:5,w:3.8,h:2.2},{s:1085,l:15,d:28,w:4.4,h:2.3,alt:1},{s:1585,l:17,d:-4,w:4.2,h:2.6}],solids:[{k:"konteyner",s:372,d:-5.4,w:1.4,l:6.2},{k:"konteyner",s:462,d:5.4,w:1.4,l:6.2},{k:"konteyner",s:1375,d:-5.4,w:1.4,l:6.2},{k:"varil",s:655,d:3},{k:"varil",s:660,d:-3.6},{k:"varil",s:1010,d:0},{k:"varil",s:1160,d:-5},{k:"varil",s:1164,d:5},{k:"varil",s:1700,d:0},{k:"varil",s:1703,d:4.5},{k:"blok",s:1505,d:3.5,w:1.4,l:3}],hazards:[{k:"alev",s:765,d:-3.6,r:3.1,t:0},{k:"alev",s:800,d:3.6,r:3.1,t:2.1},{k:"alev",s:1120,d:3.5,r:3.6,t:1},{k:"yag",s:565,d:-2.5,r:3.8},{k:"yag",s:1460,d:2.5,r:3.6}],rows:[105,300,540,720,880,1055,1290,1440,1650,1790]}],Ft=null,Me=0,le=0,Te=2,We,zn,qe,yn,_n,Je,cc,Ce,Gn,Tu=-1,Ms=s=>(s%le+le)%le,m1=(s,t)=>{if(t<s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<s[e][0]){let n=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return s[e-1][1]+(s[e][1]-s[e-1][1])*n*n*(3-2*n)}return s[s.length-1][1]},Sp=s=>(s=s<0?0:s>1?1:s,s*s*s*(s*(s*6-15)+10)),Ze=s=>{let t=Ft.alt;return!t||s<t.a||s>t.b?NaN:t.o*Sp((s-t.a)/t.ease)*Sp((t.b-s)/t.ease)};function Nr(s){if(s=Va[s]?s:0,s===Tu)return Ft;Tu=s,Ft=Va[s];let t=new ba(Ft.P.map(i=>new W(i[0],i[1],i[2])),!0,"centripetal");t.arcLengthDivisions=4e3,Me=t.getLength(),le=Math.floor(Me/2),Te=Me/le;let e=()=>new Float32Array(le);We=e(),zn=e(),qe=e(),yn=e(),_n=e(),Je=e(),cc=e(),Ce=e(),Gn=e();for(let i=0;i<le;i++){let r=t.getPointAt((i/le+Ft.shift)%1);We[i]=r.x,zn[i]=r.y,qe[i]=r.z}for(let i=0;i<le;i++){let r=Ms(i-1),a=Ms(i+1),o=We[a]-We[r],l=qe[a]-qe[r],c=Math.hypot(o,l);yn[i]=o/c,_n[i]=l/c,cc[i]=(zn[a]-zn[r])/(2*Te),Ce[i]=m1(Ft.w,i*Te),Gn[i]=Ze(i*Te)}let n=e();for(let i=0;i<le;i++){let r=Ms(i-2),a=Ms(i+2);n[i]=(yn[r]*_n[a]-_n[r]*yn[a])/(4*Te)}for(let i=0;i<le;i++){let r=0;for(let a=-4;a<=4;a++)r+=n[Ms(i+a)];Je[i]=r/9}return Ft}var wp=()=>Tu,ve=s=>Math.floor(on(s)/Te)%le,on=s=>(s%Me+Me)%Me;function vi(s,t,e){e=e||{};let n=on(s)/Te,i=Math.floor(n)%le,r=n-Math.floor(n),a=Ce[i]+(Ce[(i+1)%le]-Ce[i])*r,o=Ze(on(s));if(e.lo=-a,e.hi=a,e.alt=0,e.split=!1,o===o){let l=Ft.alt.w,c=o-l,f=o+l;if(c<=a&&f>=-a)e.lo=Math.min(-a,c),e.hi=Math.max(a,f);else{e.split=!0;let h=o>0?(a+c)/2:(-a+f)/2;(o>0?t>h:t<h)&&(e.lo=c,e.hi=f,e.alt=1)}}return e}var g1=(s,t,e)=>{let n=on(t-s.s);return n<=s.l&&Math.abs(e-s.d)<=s.w?n/s.l:-1};function Ss(s,t,e){for(let i of Ft.ramps){let r=g1(i,s,t);if(r>=0)return e+i.h*r*r*(1.55-.55*r)}let n=Ft.alt&&Ft.alt.gap;return n&&s>n[0]&&s<n[1]&&vi(s,t).alt?e-60:e}function qt(s,t,e){e=e||{},s=on(s);let n=s/Te,i=Math.floor(n)%le,r=(i+1)%le,a=n-Math.floor(n),o=We[i]+(We[r]-We[i])*a,l=qe[i]+(qe[r]-qe[i])*a,c=yn[i]+(yn[r]-yn[i])*a,f=_n[i]+(_n[r]-_n[i])*a,h=Math.hypot(c,f);return c/=h,f/=h,e.y=zn[i]+(zn[r]-zn[i])*a,e.tx=c,e.tz=f,e.x=o-f*(t||0),e.z=l+c*(t||0),e.h=Math.atan2(c,f),e.k=Je[i],e.sl=cc[i],e}function Ha(s,t,e,n){let i=0,r=1e18;if(e<0)for(let M=0;M<le;M++){let S=(We[M]-s)**2+(qe[M]-t)**2;S<r&&(r=S,i=M)}else for(let M=-16;M<=16;M++){let S=Ms(e+M),R=(We[S]-s)**2+(qe[S]-t)**2;R<r&&(r=R,i=S)}let a=s-We[i],o=t-qe[i],l=a*yn[i]+o*_n[i],c=-a*_n[i]+o*yn[i],f=1/Math.max(.3,1-Je[i]*c),h=l*f;n.i=i,n.s=on(i*Te+h);let u=h>0?Ms(i+1):Ms(i-1),d=Math.min(1,Math.abs(h)/Te),p=yn[i]+(yn[u]-yn[i])*d,x=_n[i]+(_n[u]-_n[i])*d,g=Math.hypot(p,x);p/=g,x/=g;let m=We[i]+(We[u]-We[i])*d,v=qe[i]+(qe[u]-qe[i])*d;return n.d=-(s-m)*x+(t-v)*p,n.y=zn[i]+(zn[u]-zn[i])*d,n.tx=p,n.tz=x,n.k=Je[i],n.sl=cc[i],n}function An(s,t){let e=1e18,n=0;for(let r=0;r<le;r+=2){let a=(We[r]-s)**2+(qe[r]-t)**2;a<e&&(e=a,n=r)}let i=Math.sqrt(e)-Ce[n];if(Ft.alt)for(let r=Math.floor(Ft.alt.a/Te);r<Ft.alt.b/Te;r+=2){let a=Gn[r];if(a!==a)continue;let o=Math.hypot(We[r]-_n[r]*a-s,qe[r]+yn[r]*a-t)-Ft.alt.w;o<i&&(i=o)}return i}Nr(0);var Xe=[{id:"kor",name:"Kor GT",tag:"Dengeli",top:63,acc:25,grip:49,mass:1,hp:180,turn:9,dr:1,xp:0},{id:"boz",name:"Bozk\u0131r V8",tag:"H\u0131zl\u0131 kalk\u0131\u015F",top:62.5,acc:30,grip:44,mass:1.2,hp:198,turn:7.6,dr:1.25,xp:0},{id:"kale",name:"Kale 4x4",tag:"Dayan\u0131kl\u0131",top:61,acc:25,grip:55,mass:1.6,hp:261,turn:7.2,dr:.85,xp:0},{id:"sim",name:"Simge R",tag:"H\u0131zl\u0131 ve k\u0131r\u0131lgan",top:65.5,acc:24,grip:50,mass:.85,hp:148,turn:10,dr:.9,xp:0},{id:"cita",name:"\xC7\u0131ta RS",tag:"Viraj ustas\u0131",top:61,acc:29,grip:55,mass:.8,hp:158,turn:11.5,dr:1,xp:2500},{id:"tul",name:"Tulpar",tag:"Drift ustas\u0131",top:63.5,acc:26,grip:46,mass:1,hp:176,turn:9.6,dr:1.6,xp:6e3},{id:"bal",name:"Balaban",tag:"Tank gibi",top:61.5,acc:23,grip:44,mass:2,hp:324,turn:6.6,dr:.75,xp:11e3},{id:"met",name:"Meteor LM",tag:"En h\u0131zl\u0131",top:67,acc:23.5,grip:52,mass:.75,hp:126,turn:10.5,dr:.8,xp:18e3},{id:"vol",name:"Volta E",tag:"An\u0131nda tork",top:62,acc:33,grip:49,mass:1.25,hp:180,turn:9,dr:.9,xp:4e3},{id:"vez",name:"Vezir",tag:"A\u011F\u0131r ve dengeli",top:63,acc:25,grip:50,mass:1.35,hp:216,turn:7.8,dr:1.05,xp:0},{id:"fin",name:"F\u0131nd\u0131k",tag:"Minik ve \xE7evik",top:59.5,acc:31,grip:58,mass:.6,hp:133,turn:13,dr:1.1,xp:1200},{id:"sal",name:"Saltanat",tag:"Uzun ve heybetli",top:62,acc:24,grip:46,mass:1.8,hp:288,turn:6.8,dr:1.35,xp:9e3}],ti={gudum:{name:"G\xFCd\xFCm",col:"#f2503f"},dalga:{name:"Dalga",col:"#a878e8"},atis:{name:"At\u0131\u015F",col:"#f0a83c"},simsek:{name:"\u015Eim\u015Fek",col:"#4f9be8"},mayin:{name:"May\u0131n",col:"#e85fae"},nitro:{name:"Nitro",col:"#5fd487"},kalkan:{name:"Kalkan",col:"#6fd3e6"},tamir:{name:"Tamir",col:"#f3f6ff"}},qs=Object.keys(ti),Mn=["#a3161c","#12427e","#c98a12","#1f5b3a","#d5d8da","#b8450f","#3f2c66","#15606b","#7d7f83","#6d7a1f","#16181c","#7a5230"],Ep=["Orijinal","Spor","Be\u015F kol","Aero"],Ka=[["Kapal\u0131",null],["Ara\xE7 rengi","oto"],["Buz","#5fe6ff"],["K\u0131rm\u0131z\u0131","#ff3a2a"],["Ye\u015Fil","#7fe04a"],["Turuncu","#ff8a2a"],["Mor","#8f6bff"]],Rp=["D\xFCz","Yar\u0131\u015F \u015Feridi","\u0130ki renk","\xC7apraz","Petek","Y\u0131rt\u0131k"],uc=[["Ye\u015Fil","#46ff86"],["Mavi","#3da2ff"],["Alev","#ff8a2a"],["Pembe","#ff4fc0"]],b1=["Poyraz","\u015Eahin","Lodos","Tufan","Bora","Kaya","Demir","Ate\u015F","Y\u0131ld\u0131z","Karan","Efe","Alaz"],Tp=["gudum","gudum","gudum","atis","atis","atis","dalga","dalga","mayin","mayin","mayin","nitro","nitro","kalkan","kalkan","tamir","tamir","simsek"],$e=(s,t,e)=>s<t?t:s>e?e:s,Wa=(s,t)=>s+Math.random()*(t-s),ln=(s,t)=>{let e=on(s-t);return e>Me/2?e-Me:e},qa=s=>Math.atan2(Math.sin(s),Math.cos(s)),Cp=()=>Tp[Math.random()*Tp.length|0],Au=27;function Pp(){let s=[],t=(e,n,i)=>{let r=qt(e,n);s.push({s:e,d:n,x:r.x,y:r.y+(i||0),z:r.z,type:Cp(),cd:0})};for(let e of Ft.rows){let n=Ce[ve(e)]-3.6,i=Ze(e);for(let r=0;r<4;r++)t(e,-n+r*n*2/3);i===i&&Math.abs(i)>16&&t(e,i)}for(let e of Ft.ramps)t(on(e.s+e.l+16),e.alt?Ze(on(e.s+e.l+16)):e.d,3.6);return s}var Ap={kolay:{corner:.7,cap:.87,react:.34,noise:2.2,fire:2.8,boost:.25,drift:0,alt:.15,dodge:.12,smart:.3},orta:{corner:.81,cap:.955,react:.18,noise:.8,fire:1.4,boost:.7,drift:.22,alt:.4,dodge:.5,smart:.7},zor:{corner:.9,cap:1.01,react:.09,noise:.2,fire:.6,boost:1,drift:.6,alt:.6,dodge:.85,smart:1}},Xa=class{constructor(t,{bots:e=8,diff:n="orta",laps:i=3,track:r=0}={}){Nr(r),this.track=r,this.laps=i,this.diff=Ap[n]||Ap.orta,this.t=-4.2,this.over=!1,this.ev=[],this.shots=[],this.mines=[],this.domes=[],this.waves=[],this.nid=1,this.cars=[],this.firstDone=0,this.stat={};let a=new Set(t.map(h=>h.col)),o=Mn.map((h,u)=>u).filter(h=>!a.has(h)),l=[...b1].sort(()=>Math.random()-.5),c=h=>Math.random()*h|0,f=[];for(let h=0;h<e;h++)f.push({id:"b"+h,name:l[h%12],car:c(12),col:o.length?o.splice(c(o.length),1)[0]:h%12,rim:c(4),neon:0,kap:Math.random()<.55?0:c(6),nit:c(4),bot:!0});if([...f,...t].forEach((h,u)=>{let d=Xe[h.car]||Xe[0],p=Me-10-u*7,x=u%2?4.2:-4.2,g=qt(p,x);this.cars.push({n:u,id:h.id,name:h.name,car:h.car,col:h.col,rim:h.rim|0,neon:h.neon|0,kap:h.kap|0,nit:h.nit|0,bot:!!h.bot,human:!h.bot,spec:d,x:g.x,y:g.y,z:g.z,ry:g.y,h:g.h,v:0,vl:0,yaw:0,s:p,d:x,i:-1,lap:-1,hp:d.hp,slots:[],in:{st:0,g:0,b:0,n:0},nitro:0,shield:0,shHp:0,shock:0,spin:0,dead:0,ghost:0,air:!1,airT:0,vy:0,sus:0,susV:0,pitch:0,roll:0,stuck:0,done:0,pos:u+1,wrecks:0,kills:0,lapT:0,best:0,axl:0,warn:0,warnD:0,lastHit:null,boost:25,bo:!1,drift:0,dd:0,dT:0,dP:0,oil:0,cd:0,lockT:0,lock:-1,mineD:99,pts:0,rel:{},hz:0,tg:x,tgT:0,fireT:Wa(2,6),jink:0,sti:0,seen:{},alt:!1,altL:-9,skill:Wa(.985,1.015),st:{nm:0,air:0,drift:0,hits:0}})}),this.pads=Pp(),this.solids=Ft.solids.map(h=>{let u=qt(h.s,h.d);return{...h,x:u.x,y:u.y,z:u.z,h:u.h,off:0}}),this.hz=Ft.hazards.map(h=>{let u=qt(h.s,h.d);return{...h,x:u.x,y:u.y,z:u.z,on:h.k!=="alev"}}),this.KA=new Float32Array(le),Ft.alt)for(let h=Math.floor(Ft.alt.a/Te)+4;h<Ft.alt.b/Te-4;h++){let u=g=>qt(h*Te+g,Ze(h*Te+g)||0),d=u(-6),p=u(0),x=u(6);this.KA[h]=-qa(Math.atan2(x.x-p.x,x.z-p.z)-Math.atan2(p.x-d.x,p.z-d.z))/Math.max(3,(Math.hypot(x.x-p.x,x.z-p.z)+Math.hypot(p.x-d.x,p.z-d.z))/2)}this.rank()}prog(t){return t.lap*Me+t.s}car(t){return this.cars.find(e=>e.id===t)}emit(t,e){this.ev.push(Object.assign({t},e))}gain(t,e,n){t.done||(t.boost=Math.min(100,t.boost+e),t.pts+=n|0)}rank(){let t=[...this.cars].sort((e,n)=>e.done&&n.done?e.done-n.done:e.done?-1:n.done?1:this.prog(n)-this.prog(e));t.forEach((e,n)=>e.pos=n+1),this.order=t}cycle(t){t.slots.length>1&&(t.slots.push(t.slots.shift()),t.lockT=0,this.emit("cyc",{c:t.n}))}hurt(t,e,n,i,r){if(t.dead||t.ghost>0||t.done||t.shield>0&&(t.shHp-=e,this.t-(t.blk||-9)>.12&&this.emit("block",{c:t.n,x:t.x,y:t.y,z:t.z}),t.blk=this.t,t.shHp>0||(t.shield=0,e=-t.shHp,this.emit("sbreak",{c:t.n,x:t.x,y:t.y,z:t.z}),e<3)))return!1;t.hp-=e,n&&(t.lastHit=n);let a=r||"carpma",o=this.stat[a]=this.stat[a]||{n:0,d:0,k:0};return o.n++,o.d+=e,this.emit("hit",{c:t.n,x:t.x,y:t.y+1,z:t.z,p:i||1,o:n&&n!==t?n.n:-1}),n&&n!==t&&(n.st.hits++,this.gain(n,3,Math.round(e)*2)),t.hp<=0&&(t.hp=0,o.k++,this.wreck(t,n)),!0}wreck(t,e){let n=t.v*.9;t.dead=2.3,t.wrecks++,t.v*=.3,t.nitro=0,t.shield=0,t.drift=0,t.bo=!1,this.emit("boom",{c:t.n,x:t.x,y:t.y+1,z:t.z,vx:Math.sin(t.h)*n,vz:Math.cos(t.h)*n}),e&&e!==t&&(e.kills++,this.gain(e,20,300),this.emit("kill",{c:e.n,o:t.n}))}blast(t,e,n,i,r,a,o,l){for(let c of this.cars){if(c.dead||Math.abs(c.y-e)>4)continue;let f=c.x-t,h=c.z-n,u=Math.hypot(f,h);if(u>i)continue;let d=1-.6*u/i;this.hurt(c,r*d,a===c?null:a,1.6*d,o)&&!c.dead&&(this.shove(c,f/(u||1),h/(u||1),l*d/c.spec.mass),c.v*=1-.4*d,c.spin=Math.max(c.spin,.75*d),c.yaw+=(Math.random()<.5?2.6:-2.6)*d,!c.air&&d>.5&&(c.air=!0,c.airT=0,c.hop=1,c.vy=5.5*d/Math.sqrt(c.spec.mass),c.y+=.05))}for(let c of this.solids)c.k==="varil"&&!c.off&&Math.hypot(c.x-t,c.z-n)<i+1.8&&this.barrel(c,a)}barrel(t,e){t.off||(t.off=14,this.emit("burst",{x:t.x,y:t.y+1,z:t.z,k:"varil"}),this.blast(t.x,t.y,t.z,7.5,26,e,"varil",16))}use(t,e){if(this.t<0||t.dead||t.done||t.cd>0||!t.slots.length)return!1;let n=t.slots[0],i=Math.sin(t.h),r=Math.cos(t.h),a=n.t,o=!1;if(t.cd=a==="atis"?.17:.32,a==="gudum"){let l=null;if(!e)t.lock>=0&&t.lockT>.5&&(l=this.cars[t.lock]);else{let c=110;for(let f of this.cars){if(f===t||f.dead||f.done)continue;let h=ln(t.s,f.s);h>2&&h<c&&(c=h,l=f)}}this.shots.push({id:this.nid++,k:a,own:t,tgt:l,dir:e?-1:1,s:on(t.s+(e?-3:3)),d:t.d,vd:0,sp:e?48:Math.max(86,t.v+30),life:e?3:5,x:t.x,y:t.y+1,z:t.z})}else if(a==="atis"){let l=e?-1:1;this.shots.push({id:this.nid++,k:a,own:t,x:t.x+i*3*l,y:t.y+.8,z:t.z+r*3*l,vx:i*(l*115+t.v*.6),vz:r*(l*115+t.v*.6),i:t.i,life:1.5}),n.n--,o=n.n>0}else if(a==="dalga")this.waves.push({c:t,r:1,hit:new Set([t])}),this.emit("wave",{c:t.n,x:t.x,y:t.y,z:t.z});else if(a==="simsek"){let l=new Set,c=this.order.find(d=>!d.done&&d!==t)||t,f=this.prog(c)>this.prog(t)?on(c.s+64+c.v*.75):on(t.s-26),h=Ce[ve(f)];[-.62,0,.62].forEach((d,p)=>{let x=on(f+(p%2?15:0)),g=qt(x,d*h);this.domes.push({id:this.nid++,own:t,s:x,d:d*h,x:g.x,y:g.y,z:g.z,life:4.6,arm:.65,hit:l})});let u=qt(f,0);this.emit("storm",{c:t.n,x:u.x,y:u.y,z:u.z})}else if(a==="mayin"){let l=on(t.s+(e?-5.5:46)),c=vi(l,t.d),f=$e(t.d,c.lo+1.5,c.hi-1.5),h=qt(l,f);this.mines.push({id:this.nid++,own:t,s:l,d:f,x:h.x,y:h.y,z:h.z,life:40,arm:.45}),this.mines.length>24&&this.mines.shift()}else a==="nitro"?(t.nitro=2,t.v+=9):a==="kalkan"?(t.shield=6.5,t.shHp=60):a==="tamir"&&(t.hp=Math.min(t.spec.hp,t.hp+t.spec.hp*.55),t.shock=0);return this.emit("use",{c:t.n,k:a,x:t.x,y:t.y,z:t.z,b:e?1:0}),o||(t.slots.shift(),t.lockT=0),!0}shove(t,e,n,i){let r=Math.sin(t.h),a=Math.cos(t.h);t.v+=(e*r+n*a)*i,t.vl+=(-e*a+n*r)*i}bot(t,e){let n=t.in,i=this.diff,r=t.spec,a=Ft.alt;t.tgT-=e,t.jink-=e,a&&t.altL!==t.lap&&ln(a.a,t.s)<45&&ln(a.a,t.s)>0&&(t.altL=t.lap,t.alt=Math.random()<i.alt*(a.gap?t.hp>r.hp*.35?.8:.4:1)),a&&(t.s>a.b||t.s<a.a-60)&&(t.alt=!1);let o=11+t.v*.42,l=on(t.s+o),c=S=>{let R=Ze(S);if(t.alt&&R===R)return R;let T=Ce[ve(S)]-2.2;return $e(Je[ve(S+22)]*270,-T,T)};if(t.tgT<=0){t.tgT=i.react*Wa(.8,1.3);let S=vi(l,t.alt?Ze(l)||t.d:$e(t.d,-Ce[ve(l)],Ce[ve(l)])),R=S.lo+2.2,T=S.hi-2.2,b=c(l),_=1e9,w=t.tg;for(let E=0;E<=10;E++){let I=R+(T-R)*E/10,A=Math.abs(I-b)*(t.alt?.9:.24)+Math.abs(I-t.d)*.16;for(let L of this.solids){if(L.off)continue;let N=ln(L.s,t.s);N>-2&&N<100&&Math.abs(I-L.d)<(L.w||1)+1.9&&(A+=(L.k==="varil"?16:44)*(1.05-N/110))}for(let L of this.hz){let N=ln(L.s,t.s);N>0&&N<75&&Math.abs(I-L.d)<L.r+.8&&(A+=(L.k==="alev"?11:6)*i.smart)}for(let L of this.mines){let N=ln(L.s,t.s);N>0&&N<70&&Math.abs(I-L.d)<3.6&&this.see(t,L)&&(A+=18)}for(let L of this.domes){let N=ln(L.s,t.s);N>0&&N<95&&L.own!==t&&Math.abs(I-L.d)<5.2&&this.see(t,L)&&(A+=20)}for(let L of Ft.ramps){let N=ln(L.s+L.l,t.s);if(N>0&&N<90&&!L.alt){let H=Math.abs(I-L.d);H>L.w-1.3&&H<L.w+1.5?A+=9:H<L.w-1.3&&(A-=2.2*i.smart)}}for(let L of this.cars){if(L===t||L.dead||Math.abs(L.d-t.d)>14)continue;let N=ln(L.s,t.s);N>2&&N<20?Math.abs(I-L.d)<2.5&&(A+=L.v<t.v+2?10*(1-N/24):-1.2*i.smart):Math.abs(N)<4.5&&(L.d-t.d)*(I-L.d)>0&&(A+=7)}if(t.slots.length<3)for(let L of this.pads){if(L.cd>0||L.y-qt(L.s,0).y>2)continue;let N=ln(L.s,t.s);N>9&&N<105&&Math.abs(I-L.d)<1.4&&(A-=5.5*(1.1-N/120))}A<_&&(_=A,w=I)}t.tg=w+Wa(-1,1)*i.noise;let y=this.shots.find(E=>E.tgt===t&&Math.abs(ln(E.s,t.s))<30);y&&!t.seen["s"+y.id]&&(t.seen["s"+y.id]=1,Math.random()<i.dodge&&!this.useKind(t,["kalkan","dalga"])&&(t.jink=.62,t.jd=t.d>0?-1:1))}let f=vi(l,t.alt&&Ze(l)||t.tg),h=$e(t.alt&&Ze(l)===Ze(l)?Ze(l)+$e(t.tg-Ze(l),-2,2):t.tg,f.lo+1.9,f.hi-1.9),u=qt(l,h),d=t.dd?0:Math.atan2(t.vl,Math.max(8,t.v)),p=qa(Math.atan2(u.x-t.x,u.z-t.z)-t.h+d),x=t.alt&&Ze(t.s)===Ze(t.s)?this.KA[ve(t.s+t.v*.12)]:Je[ve(t.s+t.v*.12)];n.st=$e(-p*(t.dd?3.3:Math.max(2.4,2.3/o*t.v*t.v/r.grip*1.25))-(t.dd?0:(t.yaw-x*t.v)*.12),-1,1),t.jink>0&&(n.st=t.jd);let g=r.top*i.cap*t.skill+(t.bo||t.nitro>0?30:0),m=r.grip*i.corner;for(let S=0;S<110;S+=8){let R=on(t.s+S),T=ve(R),b=Math.abs(t.alt&&Ze(R)===Ze(R)?this.KA[T]:Je[T]);b>.002&&(g=Math.min(g,Math.sqrt(m/b+48*S)))}t.alt&&a&&a.gap&&ln(a.gap[0],t.s)>0&&ln(a.gap[0],t.s)<75&&(g=99);let v=Math.abs(Je[ve(t.s+12)]);n.g=t.v<g?1:0,n.b=t.v>g+4?1:0,t.bdr=!1,v>.0135&&t.v>36&&i.drift&&!t.alt&&(t.wd!==ve(t.s/60)&&(t.wd=ve(t.s/60),t.wdr=Math.random()<i.drift),t.wdr&&Math.abs(n.st)>.45&&n.st*Je[ve(t.s+12)]>0&&(n.b=1,n.g=1,t.bdr=!0));let M=!0;for(let S=0;S<100;S+=14)Math.abs(Je[ve(t.s+S)])>.0065&&(M=!1);n.n=t.boost>(t.bo?2:40)&&(M||t.alt&&a.gap&&t.s<a.gap[0]&&t.s>a.gap[0]-90&&t.v<50)&&!t.air&&Math.sin(this.t*.2+t.n*2.1)<i.boost*2-1?1:0,t.fireT-=e,t.fireT<=0&&t.slots.length&&this.t>3.5&&(t.fireT=Wa(.7,1.3)*i.fire,this.botFire(t))}see(t,e){let n="o"+e.id;return t.seen[n]===void 0&&(t.seen[n]=Math.random()<.25+.75*this.diff.dodge),t.seen[n]}useKind(t,e){for(let n=0;n<t.slots.length;n++)if(e.includes(t.slots[n].t)){for(;!e.includes(t.slots[0].t);)t.slots.push(t.slots.shift());return this.use(t)}return!1}botFire(t){let e=this.diff,n=999,i=999,r=0,a=!1,o=!1;for(let f of this.cars){if(f===t||f.dead||f.done||f.ghost>0)continue;let h=ln(f.s,t.s),u=Math.hypot(f.x-t.x,f.z-t.z);h>0?n=Math.min(n,h):(i=Math.min(i,-h),-h<40&&Math.abs(f.d-t.d)<2.6&&(o=!0)),u<13&&r++,h>4&&h<62&&Math.abs(qa(Math.atan2(f.x-t.x,f.z-t.z)-t.h))*u<(e.smart>.6?1.7:3)&&(a=!0)}let l=this.shots.some(f=>f.tgt===t),c=t.slots.length;for(let f=0;f<c;f++){let h=t.slots[0].t,u=!1,d=!1;if(h==="gudum")if(n<170){if(t.lockT>.55||e.smart<.5&&n<70)u=!0;else if(n<150&&t.lock>=0){t.fireT=.2;return}}else i<60&&(u=!0,d=!0);else h==="atis"?a?(u=!0,t.fireT=.2):o&&i<30&&e.smart>.6?(u=d=!0,t.fireT=.25):n<70&&e.smart>.6&&(t.fireT=Math.min(t.fireT,.15)):h==="dalga"?u=r>(e.smart>.8&&c<3?1:0)||l:h==="mayin"?(u=i<(o?55:28),d=!0):h==="nitro"?u=Math.abs(Je[ve(t.s+20)])<.005&&Math.abs(Je[ve(t.s+70)])<.009&&!t.air:h==="kalkan"?u=l||e.smart>.6&&r>2:h==="tamir"?u=t.hp<t.spec.hp*(e.smart>.6?.5:.75):h==="simsek"&&(u=t.pos>1||i<50);if(u){this.use(t,d);return}c>1&&t.slots.push(t.slots.shift())}c===3&&Math.random()<.18*(1.4-e.smart)&&this.use(t,t.slots[0].t==="mayin")}move(t,e,n){let i=t.spec,r=t.in,a=t.oil>0;{let A=r.st,L=A-t.sti,N=A*t.sti<0?15:Math.abs(A)<Math.abs(t.sti)?11:7.5-Math.max(0,t.v)*.035;t.sti+=$e(L,-N*e,N*e)}let o=t.sti,l=i.top,c=t.v;t.done&&(l*=.6),t.shock>0&&(l*=.5),t.slip=0;for(let A of this.cars)if(A!==t&&!A.dead){let L=ln(A.s,t.s);L>4&&L<26&&Math.abs(A.d-t.d)<1.9&&(t.slip=1)}t.slip&&(l*=1.04,t.boost=Math.min(100,t.boost+4*e)),t.bo=!!r.n&&t.boost>0&&t.v>4&&!t.done&&t.shock<=0,t.bo&&(t.boost=Math.max(0,t.boost-27*e),l*=1.17),t.nitro>0&&(l*=1.33);let f=t.spin>0?.3:1,h=Math.abs(t.v),u=t.nitro>0||t.bo?1:r.g*f,d=r.b&&Math.abs(r.st)>.25&&t.v>17&&!t.air&&t.spin<=0&&!(t.bot||t.away||t.done)||t.bdr&&r.b&&t.v>17&&!t.air&&t.spin<=0&&Math.abs(r.st)>.25;if(!t.dd&&d&&(t.dd=Math.sign(r.st),t.dT=0,t.dP=0),t.dd&&(!r.b||t.v<13||t.spin>0||t.air&&t.airT>.25)){if(t.dT>.5){let A=Math.round(t.dP*4);this.gain(t,0,A),t.st.drift+=t.dT,t.v+=Math.min(5,Math.abs(t.vl)*.35),this.emit("drift",{c:t.n,n:A})}t.dd=0}t.drift+=((t.dd?1:0)-t.drift)*Math.min(1,e*8);let p=Math.atan2(t.vl,Math.max(6,h));if(t.dd&&!t.air){t.dT+=e;let A=Math.min(1,Math.abs(p)/.34)*Math.min(1.1,t.v/50)*i.dr;t.dP+=A*25*e,t.boost=Math.min(100,t.boost+A*25*e);let L=t.dT>2?2:t.dT>.9?1:0;L>(t.dK||0)&&this.emit("dtier",{c:t.n,n:L}),t.dK=L}else t.dK=0;t.air?(t.nitro>0||t.bo)&&(t.v+=4*e):(u>0&&t.v<l&&(t.v+=i.acc*(t.nitro>0?1.7:t.bo?1.45:1)*u*(t.dd?.75:1)*Math.max(.05,1-Math.pow(Math.max(0,t.v)/l,2.2))*e),r.b&&!t.dd?t.v-=(t.v>0?44:17)*(a?.35:1)*e:t.dd?t.v-=5.5*e:!r.g&&!t.bo&&(t.v-=7*e),t.v-=Math.sign(t.v)*Math.abs(t.vl)*.22*e),t.v>l&&(t.v-=(t.v-l)*1.5*e),t.v=Math.max(r.b&&!r.g?-13:t.v<0?Math.min(0,t.v+22*e):0,t.v),t.axl+=((t.v-c)/e-t.axl)*Math.min(1,e*9);let x=i.grip*(a?.42:1)*(t.spin>0?.55:1)*(r.b&&!t.dd?.86:1);if(t.air){let A=o*.42;t.yaw+=(A-t.yaw)*Math.min(1,e*2.5),t.vl+=o*7*e;let L=-t.yaw*e-(t._e&&t._e.alt?this.KA[t.i]:t.k/Math.max(.4,1-t.k*t.d))*t.v*.92*e;t.h+=L,t.vl-=t.v*t.yaw*e}else if(t.dd){let A=Math.hypot(t.v,t.vl),L=o*t.dd,N=x*Math.max(.1,.6+.44*L),H=Math.atan2(-t.vl,Math.max(3,t.v)),D=t.dd*(.31+.17*L),U=(D-H)*(1-Math.exp(-e*i.turn*.52));H+=U,t.yaw=t.dd*N/Math.max(9,A)+U/e,t.h-=t.yaw*e,t.v=A*Math.cos(H),t.vl=-A*Math.sin(H)}else{let A=o;if(t.human&&!t.away&&t.v>12&&t.spin<=0){let ht=t._e&&t._e.alt?this.KA[t.i]:t.k||0;A=$e(A+ht*t.v*t.v/i.grip*.5*(1-Math.min(1,Math.abs(o)*1.15)),-1,1)}let L=1.32,N=1.38,H=1.15+.42*i.mass,D=.152-.0056*Math.min(13,i.turn),U=Math.max(3,h),B=t.v<0?-1:1,q=$e(-t.axl*.004,-.09,.13),ct=x*.5*(1+q),ut=x*.5*(1.3-q)*(t.spin>0?.42:1),gt=.6/(1+U*.05)+.045,Z=e>.02?5:4,bt=e/Z,xt=ht=>{let O=Math.abs(ht);return O<1?ht*(1.5-.5*ht*ht):Math.sign(ht)*Math.max(.8,1-.14*(O-1))},wt=$e((h-4)/7,0,1);for(let ht=0;ht<Z;ht++){let O=Math.atan2(t.vl+L*t.yaw,U),Q=$e(O+A*D*(1-wt*.02),-gt,gt),X=ct*xt((Q-O)/D),G=-ut*xt(Math.atan2(t.vl-N*t.yaw,U)/(D*.8)),st=t.vl+(X+G-t.v*t.yaw)*bt,at=t.yaw+((L*X*1.16-N*G)/H-t.yaw*(t.spin>0?.5:5))*bt,ft=t.v*Math.tan(A*gt)/(L+N);t.yaw=ft+(at-ft)*wt,t.vl=N*ft+(st-N*ft)*wt,t.h-=t.yaw*bt}}a&&(t.yaw+=Math.sin(this.t*13+t.n)*2.2*e);let g=Math.sin(t.h),m=Math.cos(t.h),v=t.s,M=t.d,S=t.y;t.x+=(g*t.v-m*t.vl)*e,t.z+=(m*t.v+g*t.vl)*e;let R=Ha(t.x,t.z,t.i,this._p=this._p||{});t.i=R.i,t.s=R.s,t.d=R.d,t.ry=R.y,t.tx=R.tx,t.tz=R.tz,t.k=R.k,t.sl=R.sl;let T=qa(Math.atan2(t.tx,t.tz)-t.h);t.human&&Math.abs(o)<.06&&t.v>10&&!t.air&&!t.dd&&Math.abs(T)<.14&&Ze(t.s)!==Ze(t.s)&&(t.h+=T*.55*e);for(let A of Ft.ramps){let L=on(t.s-A.s);if(L<=A.l&&Math.abs(t.d-A.d)<A.w+.9){let N=t.ry+A.h*(L/A.l)**2;if(Math.abs(M-A.d)>A.w&&t.y<N-.6){let H=Math.sign(M-A.d),D=A.d+H*(A.w+.95);this.wall(t,-H,Math.abs(D-t.d),D,T,g,m)}}}let b=vi(t.s,M+(t.d-M),this._e=this._e||{}),_=b.lo+1.15,w=b.hi-1.15;t.d<_?this.wall(t,-1,_-t.d,_,T,g,m):t.d>w&&this.wall(t,1,t.d-w,w,T,g,m),this.obstacles(t,g,m,T,e);let y=Ss(t.s,t.d,t.ry);if(t.air){if(t.airT+=e,t.vy-=Au*e,t.y+=t.vy*e,t.y<=y&&t.y>y-1.1){let A=Math.max(0,-t.vy+t.sl*t.v);t.air=!1,t.y=y,t.vy=0,t.susV-=A*.32;let L=this.prog(t)-t.airS;if(this.emit("land",{c:t.n,x:t.x,y:t.y,z:t.z,p:A,a:t.airT}),t.airT>.55&&!t.hop&&L<200){let N=Math.abs(p)<.3&&t.spin<=0;this.gain(t,t.airT*(N?20:10),Math.round(t.airT*(N?180:80))),t.st.air++,this.emit("jumpok",{c:t.n,n:Math.round(t.airT*(N?180:80)),k:N?1:0})}t.hop=0,A>17&&(t.v*=.93)}else if(t.y<t.ry-6||t.y<t.ry-1.1&&y>t.ry-1&&(t.v*=1-3*e)<0)return this.fall(t),!1}else{let A=t.y+t.vy*e-.5*Au*e*e;A>y+.035||y<t.y-.45?(t.air=!0,t.airT=0,t.airS=this.prog(t),t.y=Math.max(A,y),t.vy-=Au*e,t.vy>5&&this.emit("jump",{c:t.n,x:t.x,y:t.y,z:t.z})):(t.vy+=($e((y-t.y)/e,-30,30)-t.vy)*.5,t.y=y)}let E=t.air?Math.atan2(t.vy,Math.max(12,h))*.75:Math.atan2(t.vy,Math.max(8,h));t.pitch+=(-E-t.pitch)*Math.min(1,e*(t.air?3.2:14)),t.susV+=(-150*t.sus-13*t.susV)*e,t.sus=$e(t.sus+t.susV*e,-.3,.18),t.roll+=($e((t.yaw*t.v*.003+(t.dd?t.dd*.045:0))*(1.25-.12*i.grip/10+.35*i.mass),-.15,.15)-t.roll)*Math.min(1,e*6.5);let I=t.s-v;if(I<-Me/2){if(t.lap++,t.lap>0){let A=this.t-t.lapT;(!t.best||A<t.best)&&(t.best=A)}if(t.lapT=this.t,t.lap>=this.laps&&!t.done){this.rank(),t.done=this.t;let A=t.pos;t.pts+=[1e3,800,650,520,420,340,280,230,190,160,130,100][A-1]||100,this.firstDone||(this.firstDone=this.t),this.emit("fin",{c:t.n})}else t.lap>0&&this.emit("lap",{c:t.n,n:t.lap+1})}else I>Me/2&&t.lap--;return!0}fall(t){this.emit("fall",{c:t.n,x:t.x,y:t.ry-3,z:t.z}),t.dead=1.5,t.wrecks++,t.v=0,t.fell=1,t.dd=0,t.bo=!1,t.nitro=0,t.air=!1}wall(t,e,n,i,r,a,o){let l=-t.tz,c=t.tx,f=a*t.v-o*t.vl,h=o*t.v+a*t.vl,u=(f*l+h*c)*e;t.x-=l*e*n,t.z-=c*e*n,t.d=i,!(u<=0)&&(Math.abs(r)<1.35?(t.h+=r*Math.min(1,.09+u*.012),t.v=Math.max(0,t.v-u*.27),t.vl*=.2):(t.v*=.5,t.vl=0),t.x-=l*e*u*.011,t.z-=c*e*u*.011,t.dd&&u>12&&(t.dd=0),u>3&&this.emit("scrape",{c:t.n,x:t.x+l*e*1.1,y:t.y+.5,z:t.z+c*e*1.1,p:u}),u>21&&this.hurt(t,(u-12)*.55,null,.7,"duvar"))}obstacles(t,e,n,i,r){t.hz-=r,t.oil-=r;for(let a of this.solids){if(a.off)continue;let o=ln(t.s,a.s);if(Math.abs(o)>9||t.y>a.y+(a.k==="konteyner"?2.7:1.3))continue;let l=t.d-a.d;if(a.k==="varil"){Math.abs(o)<2.7&&Math.abs(l)<1.75&&(t.v*=.72,this.barrel(a,null));continue}let c=a.w+1.02-Math.abs(l),f=a.l/2+2.15-Math.abs(o);if(c>-1.5&&c<=0&&f>0&&t.v>46&&this.t-(t.nmS||0)>2&&(t.nmS=this.t,this.gain(t,8,40),this.emit("near",{c:t.n,n:40})),c<=0||f<=0)continue;let h=Math.sign(l)||1;if(c<f*.75||c<.7)this.wall(t,-h,c,t.d+h*c,i,e,n);else{let u=Math.sign(o)||-1;t.x+=t.tx*u*f,t.z+=t.tz*u*f;let d=Math.abs(t.v);d>5&&(this.emit("scrape",{c:t.n,x:t.x-t.tx*u*2,y:t.y+.7,z:t.z-t.tz*u*2,p:d}),this.hurt(t,d*.62,null,1.8,"engel")),t.v*=-.28,t.x+=-t.tz*h*.25,t.z+=t.tx*h*.25}}for(let a of this.hz)Math.hypot(t.x-a.x,t.z-a.z)>a.r+.6||t.y>a.y+(a.k==="alev"?3:.5)||(a.k==="yag"?(t.oil<=0&&this.emit("slip",{c:t.n,x:t.x,y:t.y,z:t.z}),t.oil=.35):a.on&&t.hz<=0&&(t.hz=.22,this.hurt(t,8,null,.4,"alev")))}step(t){let e=this.t;if(this.t+=t,e<0){let r=Math.ceil(e),a=Math.ceil(this.t);(r!==a&&a>-3&&a<=0||this.t>=0)&&this.emit(this.t>=0?"go":"beep",{n:-a+0})}let n=this.t>=0;for(let r of this.hz)r.k==="alev"&&(r.on=(this.t+100+r.t)%4.2<2);for(let r of this.solids)r.off&&(r.off=Math.max(0,r.off-t));for(let r of this.cars){if(r.warn=0,r.warnD=999,r.cd-=t,r.ghost>0&&(r.ghost-=t),r.dead>0){if(r.dead-=t,r.v*=1-2*t,r.dead>0)continue;r.dead=0,r.hp=r.fell?Math.max(r.hp,r.spec.hp*.5):r.spec.hp;let a=Ft.alt&&Ft.alt.gap;a&&r.s>a[0]-26&&r.s<a[1]+6&&vi(r.s,r.d).alt&&(r.s=a[1]+7),r.fell=0;let o=vi(r.s,r.d),l=o.alt?Ze(r.s):$e(r.d,o.lo+3,o.hi-3),c=qt(r.s,l);r.x=c.x,r.z=c.z,r.y=Ss(r.s,l,c.y),r.ry=c.y,r.h=c.h,r.i=ve(r.s),r.d=l,r.v=25,r.vl=r.vy=r.yaw=r.spin=r.shock=0,r.air=!1,r.ghost=2,this.emit("spawn",{c:r.n,x:r.x,y:r.y,z:r.z})}if(!n){r.i<0&&(Ha(r.x,r.z,-1,r),r.ry=r.y);continue}if(r.i<0&&(Ha(r.x,r.z,-1,r),r.ry=r.y),(r.bot||r.done||r.away)&&this.bot(r,t),r.nitro=Math.max(0,r.nitro-t),r.shield>0&&(r.shield-=t,r.shield<=0&&(r.shield=0,this.emit("sbreak",{c:r.n,x:r.x,y:r.y,z:r.z,q:1}))),r.shock=Math.max(0,r.shock-t),r.spin=Math.max(0,r.spin-t),!!this.move(r,t)){if(Math.abs(r.v)<2&&this.t>3){if(r.stuck+=t,r.stuck>(r.human&&!r.away?3.5:1.8)){r.stuck=0;let a=vi(r.s,r.d),o=a.alt?Ze(r.s):0,l=on(r.s+9),c=qt(l,o);r.x=c.x,r.z=c.z,r.h=c.h,r.v=16,r.vl=0,r.ghost=1.5,r.y=Ss(l,o,c.y),r.i=ve(l)}}else r.stuck=0;if(r.slots.length&&r.slots[0].t==="gudum"){let a=190,o=-1;for(let l of this.cars){if(l===r||l.dead||l.done||l.ghost>0)continue;let c=ln(l.s,r.s);c>4&&c<a&&Math.abs(l.d-r.d)<9+c*.12&&(a=c,o=l.n)}if(o!==r.lock)r.lock=o,r.lockT=0;else if(o>=0){let l=r.lockT;r.lockT+=t,l<=.5&&r.lockT>.5&&this.emit("lock",{c:r.n,o})}}else r.lock=-1,r.lockT=0;if(!r.done&&r.slots.length<3){for(let a of this.pads)if(a.cd<=0&&Math.abs(a.x-r.x)<3&&Math.abs(a.z-r.z)<3&&Math.abs(a.y-r.y)<2.5&&(a.x-r.x)**2+(a.z-r.z)**2<6.8){r.slots.push({t:a.type,n:a.type==="atis"?3:1}),this.emit("pick",{c:r.n,k:a.type,x:a.x,y:a.y+1.4,z:a.z}),a.cd=2.6,a.type=Cp();break}}r.mineD=99;for(let a of this.mines){let o=ln(a.s,r.s);o>0&&o<60&&Math.abs(a.d-r.d)<3.4&&(r.mineD=Math.min(r.mineD,o))}}}for(let r of this.pads)r.cd>0&&(r.cd-=t);this.contacts(),this.weapons(t),this.rank();let i=this.cars.filter(r=>r.human);!this.over&&this.firstDone&&(i.length&&i.every(r=>r.done)||this.t-this.firstDone>40||this.cars.every(r=>r.done))&&(this.over=!0,this.emit("over",{}))}contacts(){let t=this.cars;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let i=t[e],r=t[n];if(i.dead||r.dead)continue;let a=r.x-i.x,o=r.z-i.z,l=a*a+o*o;if(l>400){i.rel[n]=0;continue}let c=Math.sin(i.h),f=Math.cos(i.h),h=a*c+o*f,u=-a*f+o*c,d=n,p=i.rel[d]||0,x=h>0?1:-1;if(p&&p!==x&&this.t>2&&Math.abs(i.y-r.y)<1.5){let U=x<0?i:r,B=U.v-(U===i?r:i).v,q=Math.abs(u);q>2.02&&q<3.9&&B>4.5&&this.t-(U.tch||-9)>.6&&this.t-(U.nm||-9)>.8&&(U.nm=this.t,U.st.nm++,this.gain(U,13,75),this.emit("near",{c:U.n,n:75}))}if(i.rel[d]=x,i.ghost>0||r.ghost>0||l>22||Math.abs(i.y-r.y)>1.5)continue;let g=4.5-Math.abs(h),m=2.02-Math.abs(u);if(g<=0||m<=0)continue;i.tch=r.tch=this.t;let v,M,S;if(m<g*.7){let U=Math.sign(u)||1;v=-f*U,M=c*U,S=m}else{let U=Math.sign(h)||1;v=c*U,M=f*U,S=g}let R=i.spec.mass*(i.bo||i.nitro>0?1.25:1),T=r.spec.mass*(r.bo||r.nitro>0?1.25:1),b=R+T;i.x-=v*S*T/b,i.z-=M*S*T/b,r.x+=v*S*R/b,r.z+=M*S*R/b;let _=U=>[Math.sin(U.h)*U.v-Math.cos(U.h)*U.vl,Math.cos(U.h)*U.v+Math.sin(U.h)*U.vl],w=_(i),y=_(r),E=(w[0]-y[0])*v+(w[1]-y[1])*M;if(E<=0)continue;let I=E*1.3,A=I*T/b,L=I*R/b;this.shove(i,-v,-M,A),this.shove(r,v,M,L);let N=a*.5,H=o*.5,D=H*v-N*M;if(i.yaw=$e(i.yaw+D*A*.05,-2,2),r.yaw=$e(r.yaw+D*L*.05,-2,2),E>2.5&&(this.emit("scrape",{c:i.n,o:r.n,x:(i.x+r.x)/2,y:i.y+.6,z:(i.z+r.z)/2,p:E}),E>11)){let U=w[0]*v+w[1]*M,B=-(y[0]*v+y[1]*M),q=(E-9)*.9;this.hurt(i,q*T/b,B>U?r:null,.7,"carpma"),this.hurt(r,q*R/b,U>=B?i:null,.7,"carpma")}}}weapons(t){this.waves=this.waves.filter(n=>{let i=n.c;n.r+=44*t;for(let r of this.cars){if(n.hit.has(r)||r.dead)continue;let a=r.x-i.x,o=r.z-i.z,l=Math.hypot(a,o);l<n.r&&Math.abs(r.y-i.y)<5&&(n.hit.add(r),this.hurt(r,18,i,1.5,"dalga")&&!r.dead&&(this.shove(r,a/(l||1),o/(l||1),27*(1-l/26)/r.spec.mass),r.spin=.55,r.v*=.86))}this.shots=this.shots.filter(r=>r.own===i||Math.hypot(r.x-i.x,r.z-i.z)>n.r||(this.emit("spark",{x:r.x,y:r.y,z:r.z}),!1));for(let r of this.mines)r.own!==i&&Math.hypot(r.x-i.x,r.z-i.z)<n.r&&(r.life=0);return n.r<18&&!i.dead});let e=this.shots;for(let n of e)if(n.k==="atis")for(let i of e)i.k==="gudum"&&i.own!==n.own&&i.life>0&&Math.hypot(i.x-n.x,i.z-n.z)<3&&(i.life=n.life=0,this.emit("burst",{x:i.x,y:i.y,z:i.z,k:"gudum"}));this.shots=e.filter(n=>{if(n.life-=t,n.life<=0)return!1;if(n.k==="gudum"){let i=n.tgt,r=i&&!i.dead?ln(i.s,n.s)*n.dir:-99,a=0;i&&r>-1.5?(a=r<13?n.vd:$e((i.d-n.d)*3.4,-9,9),i.warn=1,i.warnD=Math.min(i.warnD,Math.abs(r))):i&&(n.tgt=null,n.life=Math.min(n.life,.9),i.dead||(this.emit("dodge",{c:i.n}),this.gain(i,10,100))),n.vd+=$e(a-n.vd,-20*t,20*t),n.d+=n.vd*t,n.s=on(n.s+n.dir*n.sp*t);let o=vi(n.s,n.d,{}),l=qt(n.s,n.d);if(n.d<o.lo||n.d>o.hi)return i&&!i.dead&&r>0&&this.emit("dodge",{c:i.n}),this.emit("burst",{x:l.x,y:l.y+1,z:l.z,k:"atis"}),!1;let c=Math.max(Ss(n.s,n.d,l.y),l.y)+.9;n.y+=((i&&r<30&&r>-1?i.y+.8:c)-n.y)*Math.min(1,t*9),n.x=l.x,n.z=l.z}else{n.x+=n.vx*t,n.z+=n.vz*t;let i=Ha(n.x,n.z,n.i,{}),r=vi(i.s,i.d,{});n.i=i.i,n.s=i.s,n.d=i.d;let a=Math.max(Ss(i.s,i.d,i.y),i.y)+.8;if(n.y+=$e(a-n.y,-16*t,40*t),i.d<r.lo||i.d>r.hi)return this.emit("spark",{x:n.x,y:n.y,z:n.z}),!1}for(let i of this.mines)if(i.life>0&&Math.hypot(i.x-n.x,i.z-n.z)<2.4)return this.mine(i),!1;for(let i of this.solids)if(!i.off&&Math.abs(ln(i.s,n.s))<(i.l||2)/2+1&&Math.abs(i.d-n.d)<(i.w||.8)+.35&&n.y<i.y+2.6)return i.k==="varil"?this.barrel(i,n.own):this.emit("burst",{x:n.x,y:n.y,z:n.z,k:n.k}),!1;for(let i of this.cars){if(i.dead||i===n.own)continue;let r=Math.hypot(i.x-n.x,i.z-n.z),a=n.k==="gudum";if(r<(a?2.45:2.35)&&Math.abs(i.y+.8-n.y)<2.4)return this.emit("burst",{x:i.x,y:i.y+1,z:i.z,k:n.k}),this.hurt(i,a?32:12,n.own,a?2:.8,n.k)&&!i.dead&&(a?(i.v*=.5,i.spin=.85,i.yaw+=Math.random()<.5?3:-3):i.v*=.9),!1}return!0}),this.mines=this.mines.filter(n=>{if(n.life<=0)return!1;if(n.life-=t,n.arm-=t,n.arm<=0){for(let i of this.cars)if(!i.dead&&!(i.ghost>0)&&Math.abs(i.y-n.y)<1.6&&Math.hypot(i.x-n.x,i.z-n.z)<2.7)return this.mine(n),!1}return n.life>0}),this.domes=this.domes.filter(n=>{n.life-=t;let i=n.arm;if(n.arm-=t,i>0&&n.arm<=0&&this.emit("bolt",{x:n.x,y:n.y,z:n.z}),n.life<=0)return!1;if(n.arm<=0)for(let r of this.cars)!r.dead&&r!==n.own&&!n.hit.has(r)&&Math.abs(r.y-n.y)<4&&Math.hypot(r.x-n.x,r.z-n.z)<4.6&&(n.hit.add(r),this.emit("zap",{c:r.n,x:r.x,y:r.y+1,z:r.z}),this.hurt(r,13,n.own,1.2,"simsek")&&(r.shock=1.5));return!0})}mine(t){t.gone||(t.gone=1,t.life=0,this.emit("burst",{x:t.x,y:t.y+.6,z:t.z,k:"mayin"}),this.blast(t.x,t.y,t.z,5.4,30,t.own,"mayin",9))}view(){return this}},nn=s=>Math.round(s*100)/100;function Ip(s){return[nn(s.t),s.cars.map(t=>[nn(t.x),nn(t.y),nn(t.z),Math.round(t.h*1e3)/1e3,nn(t.v),nn(t.pitch),nn(t.roll),nn(t.in.st),Math.round(t.hp),(t.nitro>0?1:0)|(t.shield>0?2:0)|(t.shock>0?4:0)|(t.dead>0?8:0)|(t.ghost>0?16:0)|(t.drift>.3?32:0)|(t.in.b&&!t.dd?64:0)|(t.done?128:0)|(t.bo?256:0)|(t.air?512:0),t.pos,t.lap,nn(t.s),nn(t.vl),nn(t.sus),nn(t.ry)]),s.shots.map(t=>[t.id,t.k==="gudum"?0:1,nn(t.x),nn(t.y),nn(t.z)]),s.mines.map(t=>[t.id,nn(t.x),nn(t.y),nn(t.z)]),s.domes.map(t=>[t.id,nn(t.x),nn(t.y),nn(t.z),t.arm>0?1:0]),s.pads.map(t=>t.cd>0?"-":qs.indexOf(t.type)).join(""),s.solids.map(t=>t.off?1:0).join(""),s.hz.map(t=>t.on?1:0).join("")]}var hc=class{constructor(t,e){Nr(e|0),this.b=[],this.pads=Pp(),this.solids=Ft.solids.map(n=>{let i=qt(n.s,n.d);return{...n,x:i.x,y:i.y,z:i.z,h:i.h,off:0}}),this.hz=Ft.hazards.map(n=>{let i=qt(n.s,n.d);return{...n,x:i.x,y:i.y,z:i.z,on:!0}}),this.cars=t.map(n=>({...n,in:{st:0,b:0},x:0,y:0,z:0,ry:0,h:0,v:0,vl:0,sus:0,pitch:0,roll:0,hp:100,s:0,pos:1,lap:0,lock:-1,lockT:0})),this.off=null,this.jit=.02,this.iv=.033,this.shots=[],this.mines=[],this.domes=[]}push(t,e){let n=this.b;if(n.length&&t[0]<=n[n.length-1][0])return;let i=e/1e3-t[0];this.off===null&&(this.off=i),this.off=Math.min(i,this.off+8e-4),this.jit+=(i-this.off-this.jit)*.06,n.length&&(this.iv+=(Math.min(.3,t[0]-n[n.length-1][0])-this.iv)*.1),n.push(t),n.length>20&&n.shift()}sample(t){let e=this.b;if(!e.length)return null;let n=t/1e3-this.off-$e(.012+this.iv+this.jit*1.6,.05,.5),i=e.length-1;for(;i>0&&e[i][0]>n;)i--;let r=e[i],a=e[Math.min(i+1,e.length-1)],o=a===r?0:$e((n-r[0])/(a[0]-r[0]),0,1),l=a===r?$e(n-r[0],0,.14):0;this.cars.forEach((f,h)=>{let u=r[1][h],d=a[1][h],p=Math.abs(u[0]-d[0])+Math.abs(u[2]-d[2])>25?1:o,x=m=>u[m]+(d[m]-u[m])*p;f.h=u[3]+qa(d[3]-u[3])*p,f.v=x(4),f.vl=x(13),f.x=x(0)+(Math.sin(f.h)*f.v-Math.cos(f.h)*f.vl)*l,f.y=x(1),f.z=x(2)+(Math.cos(f.h)*f.v+Math.sin(f.h)*f.vl)*l,f.pitch=x(5),f.roll=x(6),f.in.st=x(7),f.hp=d[8];let g=d[9];f.nitro=g&1,f.shield=g&2,f.shock=g&4,f.dead=g&8,f.ghost=g&16,f.drift=g&32?1:0,f.in.b=g&64?1:0,f.done=g&128,f.bo=!!(g&256),f.air=!!(g&512),f.pos=d[10],f.lap=d[11],f.s=d[12],f.sus=x(14),f.ry=x(15)});let c=f=>a[f].map(h=>[h,r[f].find(u=>u[0]===h[0])||h]);return this.shots=c(2).map(([f,h])=>({id:f[0],k:f[1]?"atis":"gudum",x:h[2]+(f[2]-h[2])*o,y:h[3]+(f[3]-h[3])*o,z:h[4]+(f[4]-h[4])*o})),this.mines=a[3].map(f=>({x:f[1],y:f[2],z:f[3]})),this.domes=a[4].map(f=>({x:f[1],y:f[2],z:f[3],arm:f[4]})),[...a[5]].forEach((f,h)=>{let u=this.pads[h];u&&(u.cd=f==="-"?1:0,f!=="-"&&(u.type=qs[+f]))}),[...a[6]].forEach((f,h)=>this.solids[h].off=+f),[...a[7]].forEach((f,h)=>this.hz[h].on=f==="1"),this.t=n,this}};var Ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},x1=new Qi(-1,1,1,-1,0,1),Eu=class extends He{constructor(){super(),this.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xe([0,2,0,0,2,0],2))}},v1=new Eu,ws=class{constructor(t){this._mesh=new oe(v1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,x1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var fc=class extends ri{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Re?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ws.clone(t.uniforms),this.material=new Re({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ws(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ja=class extends ri{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},dc=class extends ri{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var pc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Wt);this._width=n.width,this._height=n.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:en}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fc(Ur),this.copyPass.material.blending=ts,this.timer=new Aa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ja!==void 0&&(a instanceof ja?n=!0:a instanceof dc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Lp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fr=class s extends ri{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Wt(t.x,t.y):new Wt(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,a,{type:en,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let h=new je(r,a,{type:en,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new je(r,a,{type:en,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Lp;this.highPassUniforms=Ws.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Re({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Wt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ws.clone(Ur.uniforms),this.blendMaterial=new Re({uniforms:this.copyUniforms,vertexShader:Ur.vertexShader,fragmentShader:Ur.fragmentShader,premultipliedAlpha:!0,blending:Wn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new hn,this._fsQuad=new ws(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Wt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new Re({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Wt(.5,.5)},direction:{value:new Wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Re({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Fr.BlurDirectionX=new Wt(1,0);Fr.BlurDirectionY=new Wt(0,1);function Or(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new He;l.morphTargetsRelative=o;let c=0;for(let f=0;f<s.length;++f){let h=s[f],u=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(e){let f=0,h=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+f);f+=s[u].attributes.position.count}l.setIndex(h)}for(let f in r){let h=Dp(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(let f in a){let h=a[f][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){let d=[];for(let x=0;x<a[f].length;++x)d.push(a[f][x][u]);let p=Dp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function Dp(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let f=s[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=f.isInterleavedBufferAttribute?Bn:f.gpuType;if(i===-1&&(i=h),i!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new Be(a,e,n),l=0;for(let c=0;c<s.length;++c){let f=s[c];if(f.isInterleavedBufferAttribute){let h=l/e;for(let u=0,d=f.count;u<d;u++)for(let p=0;p<e;p++){let x=f.getComponent(u,p);o.setComponent(u+h,p,x)}}else a.set(f.array,l);l+=f.count*e}return i!==void 0&&(o.gpuType=i),o}var y1=new Float64Array(1),NS=new Int32Array(y1.buffer);var Ru=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(e)?o(t):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),M=0;M<m.length;++M){var S=m.charCodeAt(M);v[M]=S>96?S-97:S>64?S-39:S+4}for(var R=0,M=0;M<m.length;++M)v[R++]=v[M]<60?n[v[M]]:(v[M]-60)*64+v[++M];return v.buffer.slice(0,R)}function l(m,v,M,S,R,T,b){var _=m.exports.sbrk,w=S+3&-4,y=_(w*R),E=_(T.length),I=new Uint8Array(m.exports.memory.buffer);I.set(T,E);var A=v(y,S,R,E,T.length);if(A==0&&b&&b(y,w,R),M.set(I.subarray(y,y+S*R)),_(y-_(0)),A!=0)throw new Error("Malformed buffer data: "+A)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(M){var S=M.data;v.pending-=S.count,v.requests[S.id][S.action](S.value),delete v.requests[S.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),M=new Blob([v],{type:"text/javascript"}),S=URL.createObjectURL(M),R=h.length;R<m;++R)h[R]=d(S);for(var R=m;R<h.length;++R)h[R].object.postMessage({});h.length=m,URL.revokeObjectURL(S)}function x(m,v,M,S,R){for(var T=h[0],b=1;b<h.length;++b)h[b].pending<T.pending&&(T=h[b]);return new Promise(function(_,w){var y=new Uint8Array(M),E=++u;T.pending+=m,T.requests[E]={resolve:_,reject:w},T.object.postMessage({id:E,count:m,size:v,source:y,mode:S,filter:R},[y.buffer])})}function g(m){var v=m.data;self.ready.then(function(M){if(!v.id)return self.close();try{var S=new Uint8Array(v.count*v.size);l(M,M.exports[v.mode],S,v.count,v.size,v.source,M.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:S},[S.buffer])}catch(R){self.postMessage({id:v.id,count:v.count,action:"reject",value:R})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,M,S,R){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,M,S,r.exports[c[R]])},decodeIndexBuffer:function(m,v,M,S){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,M,S)},decodeIndexSequence:function(m,v,M,S){l(r,r.exports.meshopt_decodeIndexSequence,m,v,M,S)},decodeGltfBuffer:function(m,v,M,S,R,T){l(r,r.exports[f[R]],m,v,M,S,r.exports[c[T]])},decodeGltfBufferAsync:function(m,v,M,S,R){return h.length>0?x(m,v,M,f[S],c[R]):a.then(function(){var T=new Uint8Array(m*v);return l(r,r.exports[f[S]],T,m,v,M,r.exports[c[R]]),T})}}})();var Np="v/",Br={},Cu=s=>Br[s]=Br[s]||fetch(Np+s).then(t=>{if(!t.ok)throw Error(s+" "+t.status);return t.arrayBuffer()}),En={tex:{},car:null},kp=s=>Ru.ready.then(()=>{let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,t))),n=8+t+(4-(8+t)%4)%4,i=Ru,r=a=>new Uint8Array(s,n+a[0],a[1]);En.car=En.car||{meta:e.meta,m:e.meta.map(()=>({}))};for(let a of e.L){let o=new Int16Array(a.v*4),l=new Int8Array(a.v*4),c=new Uint8Array(a.v*4),f=a.v>65535?new Uint32Array(a.i):new Uint16Array(a.i),h=m=>new Uint8Array(m.buffer);i.decodeVertexBuffer(h(o),a.v,8,r(a.p)),i.decodeVertexBuffer(h(l),a.v,4,r(a.n)),i.decodeVertexBuffer(c,a.v,4,r(a.c)),i.decodeIndexBuffer(h(f),a.i,a.v>65535?4:2,r(a.x));let u=new Float32Array(a.v*3),d=new Float32Array(a.v*3),p=new Float32Array(a.v*4),x=new Uint8Array(a.v*4);for(let m=0;m<a.v;m++){for(let v=0;v<3;v++)u[m*3+v]=o[m*4+v]/1e4,d[m*3+v]=l[m*4+v]/127,p[m*4+v]=(c[m*4+v]/255)**2;p[m*4+3]=c[m*4+3]/255,x[m*4]=l[m*4+3]*2,x[m*4+1]=c[m*4+3]}let g=En.car.m[a.m];(g[a.g]=g[a.g]||[])[a.l]={p:u,n:d,c:p,r:x,i:f}}return En.car}),mc=(s=!0)=>{let t=Br.car_=Br.car_||Cu("araclar.bin").then(kp);return s?Br.car0=Br.car0||t.then(()=>Cu("araclar0.bin")).then(kp):t},Up=()=>Cu("ses.bin"),_1=["asfalt","beton","c0","c1","c2","c3","c4","c5","dukkan","cim","kaya"],M1=["asfalt_n","c0_n","c1_n","c2_n","c3_n","c4_n","c5_n","c0_o","c1_o","c2_o","c3_o","c4_o","c5_o","dukkan_o","dukkan_n","kaya_n"];function Pu(s,t){let e=[..._1.map(r=>[r,"jpg",1]),["yaprak","png",1],["palmiye","png",1],["patlama","jpg",0],...s==="dusuk"?[]:M1.map(r=>[r,"jpg",0])].filter(r=>!En.tex[r[0]]),n=0,i=new _a;return Promise.all([mc(s!=="dusuk"),...e.map(([r,a,o])=>new Promise((l,c)=>i.load(Np+r+"."+a,f=>{f.wrapS=f.wrapT=ji,f.colorSpace=o?Sn:Qn,f.anisotropy=s==="dusuk"?2:8,En.tex[r]=f,t&&t(++n/e.length),l()},void 0,()=>c(Error(r)))))])}var bc=7,Xt=()=>(bc=(bc*1664525+1013904223)%4294967296,bc/4294967296),Rt=(s,t)=>s+Xt()*(t-s),ki=(s,t,e)=>(e=(e-s)/(t-s),e=e<0?0:e>1?1:e,e*e*(3-2*e)),ai=(s,t,e)=>{let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d"),s,t),n},oi=(s,t={})=>{let e=new gi(s);return e.colorSpace=Sn,t.rep&&(e.wrapS=e.wrapT=ji),e.anisotropy=t.an||8,e},ns=(s,t,e,n,i)=>{let r=new He;return r.setAttribute("position",new xe(s,3)),t&&r.setAttribute("uv",new xe(t,2)),e&&r.setAttribute("color",new xe(e,3)),i&&r.setAttribute("normal",new xe(i,3)),n&&r.setIndex(n),r},xc={neon:{fog:"#b79a86",fd:.00165,sun:[[-.78,.3,-.55],"#ffc58c",4.3],hemi:["#8fa3c4","#8a7462",1],sky:{z:[.1,.19,.38],h:[.86,.6,.4],g:[.17,.145,.125],cl:.46,cs:1.5,cc:[1,.78,.6]},env:1.35,wet:.12,lamp:1,exp:1,bloom:.16,road:"#ffffff",night:.55,sat:.94},sahil:{fog:"#b4c9d8",fd:9e-4,sun:[[-.62,.72,-.42],"#fff0dc",4.6],hemi:["#a9c6e8","#8a7c62",.7],sky:{z:[.055,.17,.43],h:[.6,.74,.86],g:[.22,.2,.16],cl:.42,cs:1.15,cc:[1,.98,.95]},env:.95,wet:0,lamp:0,exp:.7,bloom:.1,road:"#fbf6ee",night:0,sat:.97},sanayi:{fog:"#a3a9aa",fd:.0024,sun:[[.55,.55,.36],"#fff1df",1.9],hemi:["#b9c2c8","#6f6a62",.95],sky:{z:[.3,.34,.38],h:[.66,.67,.66],g:[.2,.19,.175],cl:.66,cs:.8,cc:[.95,.95,.96]},env:.95,wet:.85,lamp:.6,exp:.78,bloom:.13,road:"#f2f1ee",night:.35,sat:.86}},is=(s,t)=>{let e=Gn[s],n=Ce[s];return e===e&&Math.sign(e)===t?Math.max(n,Math.abs(e)+Ft.alt.w):n},gc=s=>{let t=Gn[s];return t===t&&Math.abs(t)-Ft.alt.w>Ce[s]};function Ni(s,t=0,e=le,n=20,i,r){let a=[],o=[],l=[],c=[],f=typeof s=="function"?s:()=>s,h=f(t%le).length;for(let d=t;d<=e;d++){let p=d%le,x=d*Te;for(let[g,m,v]of f(p))a.push(We[p]-_n[p]*g,zn[p]+m,qe[p]+yn[p]*g),o.push(v||0,x/n),r&&c.push(r(p))}for(let d=0;d<e-t;d++)if(!(i&&!(i((d+t)%le)&&i((d+t+1)%le))))for(let p=0;p<h-1;p++){let x=d*h+p,g=x+h;l.push(x,x+1,g,x+1,g+1,g)}let u=ns(a,o,null,l);return r&&u.setAttribute("hw",new xe(c,1)),u.computeVertexNormals(),u}var S1=`varying vec2 vUv;uniform vec3 sd,sc,z0,h0,g0,cc;uniform float cl,cs;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<7;i++){s+=a*ns(p);p=m*p*2.03+7.1;a*=.5;}return s;}
float dn(vec2 p){float c=fb(p+fb(p*1.7)*.35);return smoothstep(1.-cl-.12,1.-cl+.26,c);}
void main(){float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.14159265;vec3 n=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));float y=max(n.y,0.),d=max(dot(n,sd),0.);
 vec3 c=mix(h0,z0,1.-exp(-y*4.2));c=mix(c,z0*.82,smoothstep(.35,1.,y));float lo=pow(1.-y,7.);c+=sc*(pow(d,5.)*.10*lo+pow(d,24.)*.13+pow(d,220.)*.55);
 if(n.y>.004){vec2 p=n.xz/(n.y+.10)*.62*cs+3.7;float a=dn(p);if(a>.002){vec2 l=normalize(sd.xz+1e-4)*.085;float s=dn(p+l)*.6+dn(p+l*2.3)*.4;float li=exp(-s*1.6);vec3 q=mix(z0*1.1+h0*.38,cc*(.62+.5*sc/max(sc.x,.01)),li);q+=sc*pow(d,10.)*.25*(1.-a);q=mix(q,c,exp(-y*9.)*.75);c=mix(c,q,a*smoothstep(.0,.09,n.y)*.93);}}
 if(n.y<0.)c=mix(h0*.72,g0,smoothstep(0.,-.12,n.y));gl_FragColor=vec4(c,1.);}`;function Iu(s,t,e=3072){let n=t.sky,i=new W(...t.sun[0]).normalize(),r=new Ut(t.sun[1]).multiplyScalar(t.sun[2]*.55),a=d=>new W(...d),o=new Re({uniforms:{sd:{value:i},sc:{value:new W(r.r,r.g,r.b)},z0:{value:a(n.z)},h0:{value:a(n.h)},g0:{value:a(n.g)},cc:{value:a(n.cc)},cl:{value:n.cl},cs:{value:n.cs}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:S1,depthTest:!1,depthWrite:!1}),l=new je(e,e/2,{type:en,minFilter:vn,magFilter:vn,depthBuffer:!1});l.texture.wrapS=ji;let c=new oe(new Ye(2,2),o),f=new Yi;f.add(c),c.frustumCulled=!1;let h=s.getRenderTarget(),u=s.toneMapping;return s.toneMapping=$n,s.setRenderTarget(l),s.render(f,new Qi(-1,1,1,-1,0,1)),s.setRenderTarget(h),s.toneMapping=u,o.dispose(),c.geometry.dispose(),l}var Fp=s=>{let t=new oe(new Pi(1500,40,20),new Re({side:Tn,depthWrite:!1,uniforms:{t:{value:s}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D t;void main(){vec3 n=normalize(v);gl_FragColor=vec4(textureLod(t,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5),0.).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return t.renderOrder=-10,t};function Lu(s,t,e){let n=new Yi;if(n.add(Fp(t.texture)),e)for(let[o,l,c,f,h]of[[0,60,0,60,26],[60,30,20,10,50],[-60,30,-20,10,50]]){let u=new oe(new Ye(f,h),new hn({color:new Ut(5,5,5),side:Ae}));u.position.set(o,l,c),u.lookAt(0,0,0),n.add(u)}let i=new Lr(s),r=s.toneMapping;s.toneMapping=$n;let a=i.fromScene(n,0,.1,2e3);return s.toneMapping=r,i.dispose(),a}function w1(s,t){let e=s!=="dusuk",n=s==="yuksek",i=En.tex,r=o=>{let l={};return o.map&&(l.map=o.map),l.color=o.color||"#ffffff",o.vc&&(l.vertexColors=!0),o.side&&(l.side=o.side),o.at&&(l.alphaTest=o.at),e?(l.roughness=o.r===void 0?.9:o.r,l.metalness=o.m||0,o.n&&(l.normalMap=o.n,l.normalScale=new Wt(o.ns||1,o.ns||1)),o.o&&(l.roughnessMap=l.metalnessMap=o.o,l.roughness=l.metalness=1),new On(l)):new Yn(l)};return{S:r,facade:o=>{let l=r({map:i[o],n:n?i[o+"_n"]:null,o:i[o+"_o"],vc:1});return e&&(l.envMapIntensity=1.15,l.onBeforeCompile=c=>{c.uniforms.uL={value:t.night},c.fragmentShader=`uniform float uL;
`+c.fragmentShader.replace("#include <emissivemap_fragment>","{float e=texture2D(roughnessMap,vRoughnessMapUv).r;vec2 c=floor(vRoughnessMapUv*8.);float r=fract(sin(dot(c,vec2(12.9,78.2)))*4375.5);totalEmissiveRadiance+="+(o==="dukkan"?"e*diffuseColor.rgb*(.25+uL*2.6)":"e*uL*(.3+.7*r)*step(.45,r)*mix(vec3(1.,.66,.34),vec3(1.,.86,.66),fract(r*7.))*.8")+";}").replace("uniform float uL;","uniform float uL;")},l.customProgramCacheKey=()=>"cephe"+t.night+(o==="dukkan")),l},std:e,hi:n}}function T1(s,t,e){let n=s.S({map:En.tex.asfalt,n:s.std?En.tex.asfalt_n:null,ns:.55,r:.92,color:t.road});return s.std&&(n.envMapIntensity=1),n.onBeforeCompile=i=>{i.uniforms.uW={value:s.std?t.wet:0},i.vertexShader=`attribute float hw;varying float vW;varying vec2 vQ;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW=hw;vQ=uv;`),i.fragmentShader=`varying float vW;varying vec2 vQ;uniform float uW;float pud=0.;float vh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
`+i.fragmentShader.replace("#include <map_fragment>",`vec2 q=vQ;vec3 a1=texture2D(map,q/4.1).rgb;vec3 a2=texture2D(map,vec2(q.y,q.x)/29.+.37).rgb;vec3 a3=texture2D(map,q/11.3+.13).rgb;float mac=clamp((a2.r/.045-1.)*2.4,-1.4,1.4);vec3 col=a1*2.35*(1.+mac*.16+(a3.r/.045-1.)*.5);
   float ad=abs(q.x),lane=vW*2./3.,lx=abs(mod(q.x+vW,lane)-lane*.5);float tr=exp(-pow((lx-.82)/.3,2.));col*=1.-.2*tr;
   float pt=step(.86,fract(sin(floor(q.y/9.)*17.3+floor((q.x+vW)/lane)*5.1)*43.7));col*=1.-.2*pt*step(.3,lx/lane*2.);
   float dash=smoothstep(.085,.06,abs(ad-lane*.5))*step(fract(q.y/11.),.36);float ed=smoothstep(.095,.07,abs(ad-(vW-.62)));float wr=smoothstep(.05,.6,.66+mac*.22+(a1.r/.045-1.)*.7);float ln=max(dash,ed)*wr;col=mix(col,vec3(.56,.55,.51),ln*.86);
   float pn=vn(q*vec2(.3,.085))*.62+vn(q*vec2(.9,.3)+9.)*.28+tr*.1+(a1.r/.045-1.)*.05;pud=smoothstep(.98-uW*.36,1.03-uW*.33,pn)*step(.5,uW);col*=mix(1.,.55,max(pud,uW*.55));diffuseColor.rgb*=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.94,.7,uW)-tr*.07,.04,pud);roughnessFactor=mix(roughnessFactor,.6,ln*.5*(1.-pud));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(mix(normal,nonPerturbedNormal,pud*.97));`)},n.customProgramCacheKey=()=>"yol"+e,n}function Op(s,t){bc=7,vc.length=0;let e=new wn,n=xc[Ft.theme],i=Ft.theme==="neon",r=Ft.theme==="sahil",a=Ft.theme==="sanayi",o=[],l=[],c=[],f=[],h=w1(s,n),{S:u,std:d}=h,p=En.tex,x=(O,Q,X=3)=>{if(!O.length)return;let G=O.length>1?Or(O.map(at=>at.index?at.toNonIndexed():at)):O[0],st=new oe(G,Q);return st.castShadow=!!(X&1)&&s!=="orta",st.receiveShadow=!!(X&2),e.add(st),st},g=(O,Q,X,G,st,at,ft,et,J)=>{let ot=new tn(Q,X,G);if(J){let Pt=ot.attributes.uv,Nt=ot.attributes.position,zt=ot.attributes.normal;for(let Jt=0;Jt<Pt.count;Jt++){let ie=Math.abs(zt.getX(Jt))>.5?Nt.getZ(Jt):Nt.getX(Jt),z=Math.abs(zt.getY(Jt))>.5?Nt.getZ(Jt):Nt.getY(Jt);Pt.setXY(Jt,ie/J,z/J)}}return et&&ot.rotateY(et),ot.translate(st,at,ft),O.push(ot),ot},m=O=>is(ve(O),1),v=O=>is(ve(O),-1),M=(O,Q)=>Q>0?m(O):-v(O),S=Fp(t.texture);e.add(S);let b=[Ni(O=>{let Q=Ce[O]+.25;return[-1,-.5,0,.5,1].map(X=>[X*Q,0,X*Q])},0,le,1,null,O=>Ce[O])],_=T1(h,n,s);if(Ft.alt){let O=Ft.alt,Q=Math.ceil(O.a/Te),X=Math.floor(O.b/Te),G=O.gap,st=at=>!G||at*Te<G[0]||at*Te>G[1];if(b.push(Ni(at=>{let ft=Gn[at]||0,et=O.w+.25;return[[ft-et,-.03,-et],[ft,-.03,0],[ft+et,-.03,et]]},Q,X,1,st,()=>O.w)),G){let at=[];for(let ft of G){let et=qt(ft,Ze(ft));g(at,O.w*2,1.6,1,et.x,et.y-.85,et.z,et.h,4)}x(at,u({map:p.beton,color:"#8d8478"}))}}{let O=new oe(Or(b),_);O.receiveShadow=!0,e.add(O)}let w=[];for(let O of[1,-1])w.push(Ni(Q=>[[O>0?Ce[Q]-.62:-Ce[Q]-.05,.012,0],[O>0?Ce[Q]+.05:-Ce[Q]+.62,.05,1]].map((X,G)=>O>0?X:[X[0],G?.012:.05,X[2]]),0,le,3.2,Q=>Math.abs(Je[Q])>.0085&&!(gc(Q)||Gn[Q]===Gn[Q]&&Math.abs(Gn[Q])>3)));x(w,u({map:oi(ai(32,64,O=>{O.fillStyle="#a52a22",O.fillRect(0,0,32,32),O.fillStyle="#d6d2c8",O.fillRect(0,32,32,32),O.globalAlpha=.16;for(let Q=0;Q<90;Q++)O.fillStyle=Xt()<.7?"#111":"#fff",O.fillRect(Xt()*32,Xt()*64,Rt(1,7),1.4)}),{rep:1}),r:.8}),2);let y=[],E=[],I=[],A=(O,Q,X,G)=>{let st=at=>ft=>at.map(([et,J,ot])=>[O(ft)+Q*et,J,ot]).sort((et,J)=>et[0]-J[0]);r?(E.push(Ni(st([[.32,.42,0],[.25,.5,.1],[.33,.58,.2],[.25,.68,.3],[.32,.76,.4]]),0,le,4,X)),y.push(Ni(st([[.1,-.02,0],[.18,.12,.06],[.62,.12,.2],[.66,-1.2,.6]]),0,le,4,X))):(y.push(Ni(st([[.2,0,0],[.36,.26,.08],[.44,.92,.25],[.66,.92,.31]]),0,le,4,X)),y.push(Ni(st([[.66,.92,.31],[.95,-1.4,.9]]),0,le,4,X)))};if(A(O=>is(O,1),1),A(O=>-is(O,-1),-1),Ft.alt){let O=Math.sign(Ft.alt.o);A(Q=>O*Ce[Q],O,gc),A(Q=>Gn[Q]===Gn[Q]?Gn[Q]-O*Ft.alt.w:0,-O,gc)}if(x(y,u({map:p.beton,color:a?"#a9a59a":"#c9c2b4",side:Ae,r:.9})),r){x(E,u({color:"#b9bec2",r:.38,m:.75,side:Ae}));for(let O=2;O<Me;O+=4)for(let Q of[1,-1]){let X=qt(O,M(O,Q)+Q*.42);g(I,.09,.85,.12,X.x,X.y+.35,X.z,X.h)}x(I,u({color:"#8b8f92",r:.5,m:.6}))}let L=[["VOLTAJ","#12161c","#e9ecef"],["LODOS TIRES","#c8a21a","#15161a"],["MARTI OIL","#e8e6df","#a8281e"],["KIVILCIM","#1d3d63","#f0f2f4"],["BOZKIR MOTOR","#7d1f1a","#f3efe6"],["ANKA F\u0130LO","#24483a","#e8eee6"],["POYRAZ","#e6e8ea","#1c3f77"],["GECE FM","#2a2a2f","#e4b23c"]],N=oi(ai(1024,512,O=>L.forEach(([Q,X,G],st)=>{let at=st%2*512,ft=(st>>1)*128;O.fillStyle=X,O.fillRect(at,ft,512,128),O.fillStyle=G,O.textAlign="center",O.textBaseline="middle";let et=82;do O.font=`700 ${et}px "Barlow Condensed","Arial Narrow",sans-serif`,et-=4;while(O.measureText(Q).width>440);O.fillText(Q,at+256,ft+68),O.globalAlpha=.1;for(let J=0;J<60;J++)O.fillStyle=Xt()<.5?"#000":"#fff",O.fillRect(at+Xt()*512,ft+Xt()*128,Rt(2,40),Rt(1,3));O.globalAlpha=1}))),H=[],D=Ft.tunnel||[-99,-99],U=O=>O>D[0]-14&&O<D[1]+14,B=0,q=(O,Q)=>{let X=O.attributes.uv;for(let G=0;G<X.count;G++)X.setXY(G,Q%2*.5+X.getX(G)*.5,1-((Q>>1)+1)*.25+X.getY(G)*.25);return O};for(let O=0;O<Me;O+=5){let Q=Je[ve(O)],X=O<60||O>Me-70;if(!(Math.abs(Q)>.009||X)||U(O)||r&&!X&&Math.abs(Q)<.013)continue;let G=Q>0?-1:1,st=M(O+2.5,G)+G*.42,at=qt(O+.15,M(O,G)+G*.42),ft=qt(O+4.85,M(O+5,G)+G*.42),et=r?.8:.94,J=.92,ot=Math.floor(O/5)%8,Pt=G>0?[0,2,1,1,2,3]:[0,1,2,1,3,2],Nt=G>0?[1,0,0,0,1,1,0,1]:[0,0,1,0,0,1,1,1],zt=ns([at.x,at.y+et,at.z,ft.x,ft.y+et,ft.z,at.x,at.y+et+J,at.z,ft.x,ft.y+et+J,ft.z],Nt,null,Pt);zt.computeVertexNormals(),H.push(q(zt,ot))}if(H.length&&x(H,u({map:N,r:.6,side:Ae})),!r){let O=[],Q=[],X=ft=>{let et=ft*Te;return Math.floor(et/210)%3!==1&&!U(et)&&Math.abs(Je[ft])<.0135};for(let ft of[1,-1]){O.push(Ni(et=>[[M(et*Te,ft)+ft*.6,.9,0],[M(et*Te,ft)+ft*.6,3.1,2.2]].sort((J,ot)=>J[2]-ot[2]),0,le,1,X));for(let et=0;et<Me;et+=4)if(X(ve(et))){let J=qt(et,M(et,ft)+ft*.64);g(Q,.07,2.4,.07,J.x,J.y+2,J.z,J.h)}}let G=oi(ai(64,64,ft=>{ft.clearRect(0,0,64,64),ft.strokeStyle="#aab0b2",ft.lineWidth=4,ft.beginPath(),ft.moveTo(0,0),ft.lineTo(64,64),ft.moveTo(64,0),ft.lineTo(0,64),ft.stroke()}),{rep:1});G.repeat.set(5,5);let st=new Yn({map:G,transparent:!0,opacity:.6,side:Ae,depthWrite:!1,color:"#8d9294"}),at=x(O,st,0);at&&(at.renderOrder=3),x(Q,u({color:"#7d8284",r:.5,m:.5}),1)}let ct=(O,Q)=>{let X=1e18,G=0;for(let st=0;st<le;st+=3){let at=(We[st]-O)**2+(qe[st]-Q)**2;at<X&&(X=at,G=st)}return[G,-(O-We[G])*_n[G]+(Q-qe[G])*yn[G]]},ut=(O,Q)=>{let X=(ot,Pt)=>{let Nt=Math.sin(ot*127.1+Pt*311.7)*43758.5;return Nt-Math.floor(Nt)},G=Math.floor(O),st=Math.floor(Q),at=O-G,ft=Q-st,et=at*at*(3-2*at),J=ft*ft*(3-2*ft);return(X(G,st)*(1-et)+X(G+1,st)*et)*(1-J)+(X(G,st+1)*(1-et)+X(G+1,st+1)*et)*J},gt=Ft.alt&&Ft.alt.gap,Z=r?(O,Q)=>{let[X,G]=ct(O,Q),st=X*Te,at=An(O,Q),ft=G>0,et=zn[X]-.55-.5*ki(2,8,at);ft?et+=ki(9,95,at)*(15+46*ut(O/85+3,Q/85)+14*ut(O/28,Q/28)+5*ut(O/11,Q/11)):et+=(-zn[X]-8.4)*ki(8,42,at)+ki(5,20,at)*ut(O/20,Q/20)*2.4;let J=0;for(let ot of Ft.bridges){let Pt=(ot[0]+ot[1])/2,Nt=(ot[1]-ot[0])/2;J=Math.max(J,1-ki(Nt-14,Nt+22,Math.abs(st-Pt)))}if(J>0){let ot=J*(1-ki(70,170,ft?at:0));et=et*(1-ot)-10*ot}return gt&&!ft&&st>gt[0]-10&&st<gt[1]+10&&at<26&&(et=Math.min(et,-9)),et}:(O,Q)=>{let[X]=ct(O,Q),G=An(O,Q);return(zn[X]-.32)*(1-ki(40,170,G))-.1*ki(0,4,G)};{let O=r?[-770,-480,1410,1030]:[-760,-590,1420,1250],Q=r?11:14,X=Math.ceil(O[2]/Q),G=Math.ceil(O[3]/Q),st=[],at=[],ft=[],et=[],J=[];for(let zt=0;zt<=G;zt++)for(let Jt=0;Jt<=X;Jt++){let ie=O[0]+Jt*Q,z=O[1]+zt*Q,ge=Z(ie,z);J.push(ge),st.push(ie,ge,z),at.push(ie,z),ft.push(1,1,1)}for(let zt=0;zt<G;zt++)for(let Jt=0;Jt<X;Jt++){let ie=zt*(X+1)+Jt,z=ie+X+1;r&&Math.max(J[ie],J[ie+1],J[z],J[z+1])<-7||et.push(ie,z,ie+1,ie+1,z,z+1)}let ot=ns(st,at,ft,et);if(ot.computeVertexNormals(),r){let zt=ot.attributes.normal,Jt=ot.attributes.color;for(let ie=0;ie<J.length;ie++){let z=1-zt.getY(ie),ge=st[ie*3],ae=st[ie*3+2],he=ki(.16,.34,z+.12*(ut(ge/14,ae/14)-.5)),yt=ki(2.4,.7,J[ie]+ut(ge/9,ae/9)*1.2)*(1-he);Jt.setXYZ(ie,he,yt,ut(ge/60,ae/60))}}let Pt;if(r)Pt=u({map:p.cim,vc:1,r:.95}),Pt.onBeforeCompile=zt=>{zt.uniforms.uK={value:p.kaya},zt.fragmentShader=`uniform sampler2D uK;
`+zt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 g0=texture2D(map,q/5.).rgb;float gl=dot(g0,vec3(.3,.6,.1))*(.75+4.*texture2D(map,q/61.).g);vec3 gr=mix(vec3(1.55,1.22,.62),vec3(.82,1.02,.46),smoothstep(.25,.75,vColor.b))*gl*1.25;vec3 rk=texture2D(uK,q/13.).rgb*mix(vec3(.92,.85,.76),vec3(.75,.7,.64),texture2D(uK,q/57.).r)*1.15;vec3 sa=vec3(.62,.52,.38)*(.82+.7*texture2D(uK,q/7.).r*.5);float n=texture2D(uK,q/19.).r-.4;vec3 col=mix(gr,sa,smoothstep(.35,.65,vColor.g+n*.5));col=mix(col,rk,smoothstep(.35,.62,vColor.r+n*.6));diffuseColor.rgb*=col;").replace("#include <color_fragment>","")},Pt.customProgramCacheKey=()=>"arazi"+d;else{let zt=a?p.beton:p.asfalt;Pt=u({map:zt,r:.93,color:a?"#8f8a80":"#c9c4bc"}),Pt.onBeforeCompile=Jt=>{Jt.fragmentShader=Jt.fragmentShader.replace("#include <map_fragment>",a?"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*(.35+2.*texture2D(map,q/47.).r);vec2 f=abs(fract(q/6.)-.5);c*=1.-.45*step(.49,max(f.x,f.y));c=mix(c,c*vec3(.55,.5,.42),smoothstep(.27,.36,texture2D(map,q/83.+.3).r));diffuseColor.rgb*=c;":"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*1.9*(.55+10.*texture2D(map,q/41.).r);diffuseColor.rgb*=c;")},Pt.customProgramCacheKey=()=>"zemin"+Ft.theme+d}let Nt=new oe(ot,Pt);if(Nt.receiveShadow=!0,e.add(Nt),!r){let zt=new oe(new Ye(5200,5200),u({color:a?"#5d5a54":"#4b4743"}));zt.rotation.x=-Math.PI/2,zt.position.y=-1.4,e.add(zt)}}if(!r){let O=[],Q=i?5.6:3.6;for(let G of[1,-1])O.push(Ni(st=>[[M(st*Te,G)+G*.8,-.02,0],[M(st*Te,G)+G*(.8+Q),-.02,Q]].sort((at,ft)=>at[0]-ft[0]),0,le,1));let X=oi(ai(256,256,G=>{G.fillStyle="#8b857b",G.fillRect(0,0,256,256);for(let st=0;st<4;st++)for(let at=0;at<4;at++)G.fillStyle=`rgba(${Xt()<.5?"0,0,0":"255,250,240"},${Rt(.02,.12)})`,G.fillRect(at*64,st*64,64,64);G.strokeStyle="rgba(30,28,25,.75)",G.lineWidth=2;for(let st=0;st<=4;st++)G.beginPath(),G.moveTo(st*64,0),G.lineTo(st*64,256),G.moveTo(0,st*64),G.lineTo(256,st*64),G.stroke();for(let st=0;st<700;st++)G.fillStyle=Xt()<.6?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)",G.fillRect(Xt()*256,Xt()*256,2,2)}),{rep:1});X.repeat.set(.42,.42),x(O,u({map:X,r:.88,color:i?"#ffffff":"#b9b3a6"}),2)}let bt=[],xt=[],wt=1;if(!r)for(let O=20;O<Me-10;O+=38){if(wt=-wt,U(O))continue;let Q=M(O,wt),X=qt(O,Q+wt*1.5),G=new Le(.06,.1,8.2,8);G.translate(X.x,X.y+4.1,X.z),bt.push(G);let st=qt(O,Q-wt*1.1);g(bt,2.8,.09,.09,(X.x+st.x)/2,X.y+8.15,(X.z+st.z)/2,X.h),g(bt,.7,.12,.26,st.x,X.y+8.1,st.z,X.h),g(xt,.55,.03,.18,st.x,X.y+8.03,st.z,X.h),n.lamp&&l.push([st.x,X.y+7.95,st.z])}x(bt,u({color:"#4d5255",r:.5,m:.6}),1);{let O=new hn({color:"#ffdca8"});O.color.multiplyScalar(n.lamp?2.2:.8),x(xt,O,0)}{let O=[],Q=[];for(let G of Ft.ramps){let at=[],ft=[],et=[],J=[],ot=[],Pt=[];for(let ie=0;ie<=12;ie++){let z=G.s+G.l*ie/12*.9999,ge=qt(z,G.d-G.w),ae=qt(z,G.d+G.w),he=Ss(z,G.d,ge.y)-ge.y+.02;at.push(ge.x,ge.y+he,ge.z,ae.x,ae.y+he,ae.z),ft.push(0,G.l*ie/12/4,1,G.l*ie/12/4),J.push(ge.x,ge.y+he,ge.z,ge.x,ge.y-.1,ge.z,ae.x,ae.y+he,ae.z,ae.x,ae.y-.1,ae.z);let yt=G.l*ie/12/2;if(Pt.push(yt,he/2,yt,0,yt,he/2,yt,0),ie<12){let Fe=ie*2;et.push(Fe,Fe+1,Fe+2,Fe+1,Fe+3,Fe+2);let Ht=ie*4;ot.push(Ht,Ht+4,Ht+1,Ht+1,Ht+4,Ht+5,Ht+2,Ht+3,Ht+6,Ht+3,Ht+7,Ht+6)}}let Nt=48;ot.push(Nt,Nt+2,Nt+1,Nt+1,Nt+2,Nt+3);let zt=ns(at,ft,null,et);zt.computeVertexNormals(),O.push(zt);let Jt=ns(J,Pt,null,ot);Jt.computeVertexNormals(),Q.push(Jt)}let X=oi(ai(512,256,G=>{G.fillStyle="#5b5e60",G.fillRect(0,0,512,256);for(let st=0;st<1500;st++)G.fillStyle=Xt()<.5?"rgba(0,0,0,.14)":"rgba(255,255,255,.08)",G.fillRect(Xt()*512,Xt()*256,Rt(2,16),1.5);G.fillStyle="#d9a917",G.fillRect(0,0,34,256),G.fillRect(478,0,34,256),G.fillStyle="#17181a";for(let st=-1;st<5;st++)for(let at of[0,478])G.beginPath(),G.moveTo(at,st*64),G.lineTo(at+34,st*64+34),G.lineTo(at+34,st*64+66),G.lineTo(at,st*64+32),G.fill();G.fillStyle="rgba(225,222,210,.75)",G.beginPath(),G.moveTo(256,210),G.lineTo(330,130),G.lineTo(330,90),G.lineTo(256,168),G.lineTo(182,90),G.lineTo(182,130),G.fill(),G.fillStyle="rgba(15,15,15,.45)",G.fillRect(110,0,34,256),G.fillRect(368,0,34,256)}),{rep:1});x(O,u({map:X,r:.62,m:.35,side:Ae})),x(Q,u({color:"#4a4d4f",r:.6,m:.5,side:Ae}))}{let O=[],Q=[[],[],[]],X=new Le(.42,.42,1.12,18),G=oi(ai(256,128,et=>{et.fillStyle="#a3281d",et.fillRect(0,0,256,128),et.fillStyle="rgba(0,0,0,.35)";for(let J of[2,42,84,122])et.fillRect(0,J,256,4);et.fillStyle="#d8b13a",et.fillRect(90,50,70,30),et.fillStyle="#111",et.font="700 22px sans-serif",et.fillText("YAKIT",94,73);for(let J=0;J<200;J++)et.fillStyle="rgba(40,18,8,.22)",et.fillRect(Xt()*256,Xt()*128,Rt(2,14),Rt(1,5))})),st=u({map:G,r:.5,m:.3}),at=oi(ai(256,64,et=>{et.fillStyle="#cfcac0",et.fillRect(0,0,256,64),et.fillStyle="#b3352a";for(let J=0;J<5;J++)et.beginPath(),et.moveTo(J*64,64),et.lineTo(J*64+32,64),et.lineTo(J*64+64,0),et.lineTo(J*64+32,0),et.fill();for(let J=0;J<300;J++)et.fillStyle="rgba(20,18,16,.16)",et.fillRect(Xt()*256,Xt()*64,Rt(2,20),Rt(1,4))}));Ft.solids.forEach((et,J)=>{let ot=qt(et.s,et.d);if(et.k==="varil"){let Pt=new wn;for(let[Nt,zt]of[[-.5,0],[.5,.08],[0,.78],[-.05,-.82]]){let Jt=new oe(X,st);Jt.position.set(Nt,.56,zt),Jt.rotation.y=Nt*9+zt*3,Jt.castShadow=s!=="orta",Jt.receiveShadow=!0,Pt.add(Jt)}Pt.position.set(ot.x,ot.y,ot.z),Pt.rotation.y=J,e.add(Pt),f[J]=Pt}else if(et.k==="blok"){let Pt=new tn(et.w*2,1.05,et.l);Pt.rotateY(ot.h),Pt.translate(ot.x,ot.y+.52,ot.z),O.push(Pt),c.push([ot.x,ot.y+1.35,ot.z])}else{let Pt=new tn(et.w*2,2.6,et.l);Pt.rotateY(ot.h),Pt.translate(ot.x,ot.y+1.3,ot.z),Q[J%3].push(Pt)}}),x(O,u({map:at,r:.7})),Q.forEach((et,J)=>x(et,Bp(u,J)));let ft=[];for(let et of Ft.hazards){let J=qt(et.s,et.d);if(et.k==="yag"){let ot=new Us(et.r,28),Pt=ot.attributes.position;for(let Nt=1;Nt<Pt.count;Nt++){let zt=.82+.2*Math.sin(Nt*1.7)+.1*Math.sin(Nt*3.1);Pt.setXY(Nt,Pt.getX(Nt)*zt,Pt.getY(Nt)*zt)}ot.rotateX(-Math.PI/2),ot.translate(J.x,J.y+.035,J.z),ft.push(ot)}else{let ot=[];g(ot,2.4,.14,2.4,J.x,J.y+.05,J.z,J.h),x(ot,u({color:"#8a6a1c",r:.6,m:.4}));let Pt=[];for(let Nt=-4;Nt<=4;Nt++)g(Pt,1.9,.18,.08,J.x+J.tx*Nt*.22,J.y+.06,J.z+J.tz*Nt*.22,J.h);x(Pt,u({color:"#1a1816",r:.6,m:.5}))}}if(ft.length){let et=new On({color:"#070608",roughness:.06,metalness:.4,transparent:!0,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-3}),J=x(ft,et,2);J.renderOrder=1}}let ht={scene:e,ticks:o,mesh:x,addBox:g,lamps:l,reds:c,S:u,M:h,th:n,H:Z,side:M,inTun:U,adT:N,adUV:q,t:p,q:s,std:d,parked:[]};if(i&&R1(ht),r&&C1(ht),a&&P1(ht),E1(ht,i),Ft.tunnel){let O=Math.round(D[0]/Te),Q=Math.round(D[1]/Te),X=Ce[O]+1.7,G=[],st=0,at,ft;for(let Pt=0;Pt<=16;Pt++){let Nt=Pt/16*Math.PI,zt=-Math.cos(Nt)*X,Jt=Math.pow(Math.sin(Nt),.5)*7.6-.2;Pt&&(st+=Math.hypot(zt-at,Jt-ft)),at=zt,ft=Jt,G.push([zt,Jt,st])}let et=u({map:p.beton,color:"#8f8b82",side:Ae,r:.8});et.onBeforeCompile=Pt=>{Pt.fragmentShader=Pt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 c=texture2D(map,q/5.).rgb*(.55+.8*texture2D(map,q/23.).r);c*=1.-.35*step(.985,fract(q.y/5.));float ti=step(q.x,3.2)+step("+(st-3.2).toFixed(2)+",q.x);vec2 f=abs(fract(q*vec2(2.5,2.5))-.5);c=mix(c,vec3(.55,.56,.54)*(1.-.35*step(.46,max(f.x,f.y))),min(ti,1.));diffuseColor.rgb*=c;").replace("#include <emissivemap_fragment>","{float l="+(st/2).toFixed(2)+";float dd=min(abs(vMapUv.x-l+2.6),abs(vMapUv.x-l-2.6));float on=step(fract(vMapUv.y/6.),.42);totalEmissiveRadiance+=vec3(1.,.86,.66)*(step(dd,.14)*on*5.+diffuseColor.rgb*(.55*exp(-dd*.32)+.16));}")},et.customProgramCacheKey=()=>"tunel"+d;let J=x([Ni(G,O,Q,1)],et,1),ot=[];for(let Pt of D){let Nt=qt(Pt);for(let[zt,Jt,ie,z]of[[9,15,-X-4.4,5.2],[9,15,X+4.4,5.2],[X*2+17.8,5,0,10.2]]){let ge=new tn(zt,Jt,2.4),ae=ge.attributes.uv;for(let he=0;he<ae.count;he++)ae.setXY(he,ae.getX(he)*zt/5,ae.getY(he)*Jt/5);ge.translate(-ie,z,0),ge.rotateY(Nt.h),ge.translate(Nt.x,Nt.y,Nt.z),ot.push(ge)}}x(ot,u({map:p.beton,color:"#a39c90"}))}{let O=oi(ai(128,128,G=>{G.fillStyle="#16181b",G.fillRect(0,0,128,128),G.fillStyle="#e9e6dd",G.beginPath(),G.moveTo(30,14),G.lineTo(66,14),G.lineTo(104,64),G.lineTo(66,114),G.lineTo(30,114),G.lineTo(68,64),G.fill()})),Q=[],X=[];for(let G=0;G<Me;G+=12){let st=Je[ve(G)];if(Math.abs(st)<.0135||U(G))continue;let at=st>0?-1:1,ft=qt(G,M(G,at)+at*.95),et=new Ye(1.15,1.15);if(st<0){let J=et.attributes.uv;for(let ot=0;ot<4;ot++)J.setX(ot,1-J.getX(ot))}et.rotateY(ft.h+Math.PI-at*-.85),et.translate(ft.x,ft.y+2.55,ft.z),Q.push(et),g(X,.07,2.6,.07,ft.x+ft.tx*.05,ft.y+1.2,ft.z+ft.tz*.05)}x(Q,u({map:O,side:Ae,r:.6})),x(X,u({color:"#666a6c"}))}if(Ft.alt){let O=Math.floor(Ft.alt.a/Te);for(;!gc(O);)O++;let Q=Math.sign(Ft.alt.o),X=O*Te+3,G=qt(X,Q*(Ce[O%le]+.7)),st=oi(ai(512,256,J=>{J.fillStyle="#1f5a3c",J.fillRect(0,0,512,256),J.strokeStyle="#e8ece6",J.lineWidth=8,J.strokeRect(10,10,492,236),J.fillStyle="#eef0ea";for(let ot of[0,1])J.save(),J.translate(ot?512:0,0),ot&&J.scale(-1,1),J.beginPath(),J.moveTo(40,128),J.lineTo(130,44),J.lineTo(130,92),J.lineTo(218,92),J.lineTo(218,164),J.lineTo(130,164),J.lineTo(130,212),J.fill(),J.restore()})),at=new Ye(4.2,2.1);at.rotateY(G.h+Math.PI),at.translate(G.x,G.y+3.3,G.z),x([at],u({map:st,side:Ae,r:.6}));let ft=[];for(let J of[-1.4,1.4])g(ft,.12,3.4,.12,G.x-G.tz*J,G.y+1.6,G.z+G.tx*J);let et=[];for(let J=0;J<5;J++){let ot=qt(X-2.2-J*.9,Q*(Ce[O%le]+.35)),Pt=new Le(.42,.42,1,14);Pt.translate(ot.x,ot.y+.5,ot.z),et.push(Pt)}x(ft,u({color:"#6d7072"})),x(et,u({color:"#c9a21d",r:.85})),c.push([G.x,G.y+4.6,G.z])}{let O=Ce[0]+.2,Q=qt(0),X=[],G=(J,ot,Pt,Nt,zt,Jt,ie)=>{let z=new tn(ot,Pt,Nt);return z.translate(-zt,Jt,ie),z.rotateY(Q.h),z.translate(Q.x,Q.y,Q.z),J.push(z),z};for(let J of[1,-1])for(let ot of[-.45,.45])for(let Pt of[-.45,.45])G(X,.11,9.4,.11,J*(O+1.5)+ot,4.4,Pt);for(let J=0;J<9;J+=1)for(let ot of[1,-1])G(X,.95,.07,.07,ot*(O+1.5),J,.45),G(X,.95,.07,.07,ot*(O+1.5),J,-.45),G(X,.07,.07,.95,ot*(O+1.5)+.45,J+.5,0),G(X,.07,.07,.95,ot*(O+1.5)-.45,J+.5,0);for(let J of[7,9.2])for(let ot of[-.45,.45])G(X,O*2+4,.11,.11,0,J,ot);for(let J=-O;J<=O;J+=1.1)G(X,.07,2.2,.07,J,8.1,-.45),G(X,.07,2.2,.07,J,8.1,.45);x(X,u({color:"#33373a",r:.45,m:.7}));let st=oi(ai(2048,192,(J,ot,Pt)=>{J.fillStyle="#e7e5df",J.fillRect(0,0,ot,Pt),J.fillStyle="#15171a";for(let Nt=0;Nt<3;Nt++)for(let zt=0;zt<6;zt++)(zt+Nt)%2&&(J.fillRect(zt*64,Nt*64,64,64),J.fillRect(ot-384+zt*64,Nt*64,64,64));J.font='900 150px "Barlow Condensed","Arial Narrow",sans-serif',J.textAlign="center",J.textBaseline="middle",J.fillText(Ft.name.toUpperCase(),ot/2,Pt/2+8,1150)}));for(let J of[-.52,.52]){let ot=new Ye(O*2+3,2.05);J<0&&ot.rotateY(Math.PI),ot.translate(0,8.1,J),ot.rotateY(Q.h),ot.translate(Q.x,Q.y,Q.z),x([ot],u({map:st,r:.7}))}let at=oi(ai(512,64,J=>{for(let ot=0;ot<4;ot++)for(let Pt=0;Pt<32;Pt++)J.fillStyle=(Pt+ot)%2?"#d9d7d0":"#17181a",J.fillRect(Pt*16,ot*16,16,16)})),ft=new Ye(O*2,2);ft.rotateX(-Math.PI/2),ft.rotateY(Q.h),ft.translate(Q.x,Q.y+.03,Q.z);let et=u({map:at,r:.75});et.polygonOffset=!0,et.polygonOffsetFactor=-1,x([ft],et,2)}return{g:e,lamps:l,reds:c,sky:S,barrels:f,th:n,parked:ht.parked,tick:O=>{for(let Q of o)Q(O)}}}var A1=["#7d3a2c","#345a78","#5d6b52","#8a7a4c","#6b6e70"],Bp=(s,t)=>s({map:oi(ai(512,256,(e,n,i)=>{e.fillStyle=A1[t%5],e.fillRect(0,0,n,i);for(let r=0;r<40;r++){let a=e.createLinearGradient(r*12.8,0,r*12.8+12.8,0);a.addColorStop(0,"rgba(0,0,0,.34)"),a.addColorStop(.3,"rgba(255,255,255,.12)"),a.addColorStop(.55,"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,.3)"),e.fillStyle=a,e.fillRect(r*12.8,10,12.8,i-20)}e.fillStyle="rgba(0,0,0,.4)",e.fillRect(0,0,n,8),e.fillRect(0,i-8,n,8),e.fillStyle="rgba(235,232,222,.7)",e.font='700 54px "Barlow Condensed","Arial Narrow",sans-serif',e.fillText(["ANKA L\u0130NE","POYRAZ","LODOS","MARTI","KARGO 9"][t%5],110,120);for(let r=0;r<170;r++)e.fillStyle=`rgba(${Xt()<.6?"74,38,18":"20,18,16"},${Rt(.08,.35)})`,e.fillRect(Xt()*n,Xt()*i,Rt(2,9),Rt(3,60))})),r:.72,m:.2});function E1(s,t){let{scene:e,side:n,inTun:i,H:r,ticks:a}=s;if(s.q==="dusuk")return;let o=m=>(Ft.bridges||[]).some(v=>m>v[0]-8&&m<v[1]+8),l=[],c=[[-62,74]];for(let m of Ft.ramps)m.alt||c.push([m.s+14,m.s+58]);for(let m=0;m<Me;m+=30)Math.abs(Je[ve(m)])>.013&&Math.abs(Je[ve(m+22)])>.013&&c.push([m-6,m+24]);for(let[m,v]of c)for(let M=m;M<v;M+=.62)for(let S of[1,-1]){let R=(M%Me+Me)%Me;if(i(R)||o(R)||Xt()<(m<0?.18:.55))continue;let T=qt(R+Rt(-.2,.2),n(R,S)+S*(t?Rt(1.15,2.7):Rt(1.7,3.6)));if(An(T.x,T.z)<(t?.9:1.4))continue;let b=t?T.y-.02:r(T.x,T.z);Math.abs(b-T.y)>3||l.push([T.x,b,T.z,Math.atan2(-S*-T.tz,-S*T.tx)])}let f=s.q==="yuksek"?560:260;for(;l.length>f;)l.splice(Xt()*l.length|0,1);if(!l.length)return;let h=m=>{let v=[],M=(b,_)=>{let w=b.attributes.position.count,y=new Float32Array(w*3);for(let E=0;E<w;E++)y.set(_,E*3);b.setAttribute("color",new Be(y,3)),b.deleteAttribute("uv"),v.push(b.index?b.toNonIndexed():b)},S=[.045,.055,.085],R=[.5,.31,.21],T=[1,1,1];for(let b of[-.09,.09])M(new Le(.075,.06,.86,6).translate(b,.43,0),S);M(new Le(.2,.155,.6,8).scale(1,1,.62).translate(0,1.14,0),T),M(new Pi(.112,8,6).scale(.92,1.15,1).translate(0,1.6,0),R),M(new Pi(.12,8,5,0,6.3,0,1.5).translate(0,1.63,-.015),m?[.03,.022,.016]:[.12,.07,.035]);for(let b of[-1,1]){let _=m===2||m===1&&b>0,w=new Le(.045,.04,.58,5).translate(0,-.29,0);w.rotateX(_?-2.75:-.12),w.rotateZ(b*(_?-.28:.12)),w.translate(b*.22,1.38,0),M(w,_?R:T)}return Or(v)},u={value:0},d=s.S({vc:1,r:.9});d.onBeforeCompile=m=>{m.uniforms.uT=u,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3;transformed.y+=max(0.,sin(uT*(5.+fract(ph)*3.)+ph))*.13*step(.45,fract(ph*.37));transformed.x+=sin(uT*2.1+ph)*.03*position.y;`)},d.customProgramCacheKey=()=>"seyirci",a.push(m=>u.value=m);let p=["#b23a2e","#2f5d8a","#e2ddd2","#2b2d31","#d0a13a","#4a7a52","#8b8f94","#7a3f5e","#c96f33","#dfe5ea"],x=new Ut,g=new ze;for(let m of[0,1,2]){let v=l.filter((S,R)=>R%3===m);if(!v.length)continue;let M=new Hn(h(m),d,v.length);v.forEach((S,R)=>{g.position.set(S[0],S[1],S[2]),g.rotation.set(0,S[3]+Rt(-.5,.5),0),g.scale.setScalar(Rt(.9,1.08)),g.updateMatrix(),M.setMatrixAt(R,g.matrix),M.setColorAt(R,x.set(p[Xt()*p.length|0]).multiplyScalar(Rt(.75,1.05)))}),M.castShadow=s.q==="yuksek",M.receiveShadow=!0,M.computeBoundingSphere(),e.add(M)}}function Du(s,t,e=1){let{S:n,t:i,scene:r}=s;if(!t.length)return;let a=[],o=[];{let p=new Le(.07,.17,3.6,7);p.translate(0,1.8,0),a.push(p);for(let x=0;x<4;x++){let g=new Le(.03,.07,1.9,5);g.translate(0,.95,0),g.rotateZ(.55),g.rotateY(x*1.7),g.translate(0,2.9,0),a.push(g)}for(let x=0;x<17;x++){let g=x*2.4,m=x/16,v=3.1+m*3.3,M=1.65*Math.sin(Math.min(1,.28+m*.8)*Math.PI)**.8*(x%3?1:.35),S=2.5+Xt()*.9,R=new Ye(S,S);R.rotateZ(Xt()*6),R.rotateX(Rt(-.9,.5)),R.rotateY(g+Rt(-.6,.6));let T=Math.cos(g)*M,b=Math.sin(g)*M;R.translate(T,v,b);let _=R.attributes.normal,w=R.attributes.position;for(let y=0;y<4;y++){let E=new W(w.getX(y),w.getY(y)-4.2,w.getZ(y)).normalize();_.setXYZ(y,E.x,E.y*.8+.3,E.z)}o.push(R)}}let l=n({map:i.yaprak,at:.45,side:Ae,r:.85}),c=(p,x,g)=>{let m=new Hn(Or(p.map(v=>v.index?v.toNonIndexed():v)),x,t.length);return m.castShadow=g&&s.q!=="orta",m.receiveShadow=!0,m.frustumCulled=!1,r.add(m),m},f=c(a,n({color:"#5b4a3a"}),!0),h=c(o,l,!0),u=new ze,d=new Ut;t.forEach((p,x)=>{u.position.set(p[0],p[1],p[2]),u.rotation.set(0,Xt()*6.3,0),u.scale.setScalar(Rt(.8,1.3)*e*(p[3]||1)),u.updateMatrix(),f.setMatrixAt(x,u.matrix),h.setMatrixAt(x,u.matrix),d.setHSL(Rt(.14,.24),Rt(.25,.5),Rt(.75,.95)).multiplyScalar(1.2),h.setColorAt(x,d)})}function ku(s){let t=[[],[],[],[],[],[]],e=[],n=[],i=[],r=[],a=[["#ffffff","#e6d2c4","#d9c0b2"],["#ffffff","#efe6d6","#ddd6c9"],["#ffffff","#cfd8dc","#e2d8c8"],["#ffffff","#e5ddd0","#cfd0cf"],["#ffffff","#f0d7b4","#e8c9b4","#d7dcc8","#f3e6cf"],["#ffffff","#d8d2c4","#c4ccd0"]],o=new Ut,l=(h,u,d,p,x,g,m,v,M,S,R)=>{let T=Math.hypot(d[0]-u[0],d[1]-u[1]),b=[(d[1]-u[1])/T,0,-(d[0]-u[0])/T],_=Math.max(1,Math.round(T/g*8))/8,w=(x-p)/m,y=[];for(let I=0;I<4;I++)y.push(-b[0],0,-b[2]);let E=[];for(let I of[R,R,1,1])E.push(S.r*I,S.g*I,S.b*I);h.push(ns([u[0],p,u[1],d[0],p,d[1],d[0],x,d[1],u[0],x,u[1]],[v,M,v+_,M,v+_,M+w,v,M+w],E,[0,1,2,0,2,3],y))};return{put:(h,u,d,p,x,g,m,v={})=>{let M=v.y===void 0?s.H(h,u):v.y,S=Math.cos(g),R=Math.sin(g),T=(A,L)=>[h+A*S+L*R,u-A*R+L*S],b=[T(-d/2,p/2),T(d/2,p/2),T(d/2,-p/2),T(-d/2,-p/2)],_=a[m];o.set(_[Xt()*_.length|0]).multiplyScalar(Rt(.86,1.05));let w=v.shop?4.6:0,y=(Xt()*8|0)/8,E=(Xt()*8|0)/8;x=m===5?x:Math.max(1,Math.round((x-w)/3.2))*3.2+w;for(let A=0;A<4;A++){let L=b[A],N=b[(A+1)%4];if(v.shop){l(e,L,N,M-3,M+w,48,w+3,y,-3/(w+3)*1.65,new Ut(1,1,1),.9);let H=e[e.length-1],D=H.attributes.uv,U=Math.hypot(N[0]-L[0],N[1]-L[1]),B=Math.max(1,Math.round(U/6))/8,q=-3/w;D.setXY(0,y,q),D.setXY(1,y+B,q),D.setXY(2,y+B,.995),D.setXY(3,y,.995)}l(t[m],L,N,M+w-(v.shop?0:3),M+x,25.6,25.6,y,E-(v.shop?0:3/25.6),o,v.shop?.85:.6)}let I=(A,L,N,H,D)=>{let U=new tn(A,L,N);U.rotateY(g),U.translate(h,H,u),D.push(U)};if(v.roof){let A=new $i(.7071,1,4);return A.rotateY(Math.PI/4),A.scale(d+1.2,v.roof,p+1.2),A.rotateY(g),A.translate(h,M+x+v.roof/2,u),i.push(A),M+x}if(I(d+.7,.55,p+.7,M+x-.1,n),v.shop&&I(d+.5,.35,p+.5,M+w,n),I(d-.3,.2,p-.3,M+x+.1,r),v.rich){I(d+.08,.9,.3,M+x+.5,[]);for(let[A,L,N,H]of[[0,p/2-.15,d,.3],[0,-p/2+.15,d,.3],[d/2-.15,0,.3,p],[-d/2+.15,0,.3,p]]){let D=T(A,L),U=new tn(N,1,H);U.rotateY(g),U.translate(D[0],M+x+.6,D[1]),n.push(U)}for(let A=0;A<3;A++){let L=T(Rt(-d*.3,d*.3),Rt(-p*.3,p*.3)),N=new tn(Rt(1.5,4),Rt(1.2,3),Rt(1.5,3.5));N.rotateY(g),N.translate(L[0],M+x+1.2,L[1]),r.push(N)}}return M+x},flush:()=>{let{mesh:h,M:u,S:d,t:p}=s;if(t.forEach((x,g)=>h(x,u.facade("c"+g))),e.length){let x=s.std?u.facade("dukkan"):d({map:p.dukkan});s.std&&(x.normalMap=u.hi?p.dukkan_n:null),h(e,x)}h(n,d({map:p.beton,color:"#cfc6b6",r:.85})),h(r,d({color:"#77767a",r:.8})),h(i,d({color:"#a4583c",r:.85}))}}}function R1(s){let{side:t,inTun:e,H:n,mesh:i,S:r,adT:a,adUV:o,addBox:l}=s,{put:c,flush:f}=ku(s),h=[],u=(g,m,v,M,S)=>{let R=Math.cos(S),T=Math.sin(S);for(let[_,w]of[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]){let y=_*v/2,E=w*M/2;if(An(g+y*R+E*T,m-y*T+E*R)<6)return!0}let b=Math.min(v,M)/2;return h.some(_=>{let w=Math.hypot(_[0]-g,_[1]-m);return w<(_[2]+Math.min(v,M))*.52||w<(Math.max(v,M)+_[3])*.36})};for(let g of[1,-1]){let m=6;for(;m<Me-6;){let v=Rt(15,30),M=Rt(14,22),S=m+v/2;if(Ft.tunnel&&S>Ft.tunnel[0]-4-v/2&&S<Ft.tunnel[1]+4+v/2){m+=8;continue}let R=Je[ve(S)],T=qt(S,t(S,g)+g*(6.9+M/2));if(u(T.x,T.z,v*.96,M,T.h+Math.PI/2*0))m+=9;else{let b=Xt()<.2?Rt(34,62):Rt(15,32),_=b>33?Xt()<.6?2:3:[0,1,0,1,3,4][Xt()*6|0],w=c(T.x,T.z,v-.6,M,b,T.h+Math.PI/2,_,{shop:1,rich:1});if(h.push([T.x,T.z,Math.min(v,M),Math.max(v,M)]),Xt()<.13&&b<30){let y=o(new Ye(10,5),Xt()*8|0),E=qt(S,t(S,g)+g*6.6);y.rotateY(T.h+(g>0?1:-1)*Math.PI/2),y.translate(E.x,n(T.x,T.z)+11,E.z),s.bill=s.bill||[],s.bill.push(y)}m+=v+Rt(0,1.4)}}}for(let g=-690;g<=640;g+=30)for(let m=-540;m<=620;m+=30){let v=g+Rt(-6,6),M=m+Rt(-6,6),S=Rt(17,27),R=Rt(17,27),T=An(v,M);if(u(v,M,S,R,0)||Xt()<.06)continue;let b=T<90?Rt(16,40):Rt(24,78)*(Xt()<.15?1.6:1);c(v,M,S,R,b,0,b>48?Xt()<.7?2:3:Xt()*5|0,{rich:T<90}),h.push([v,M,Math.min(S,R),Math.max(S,R)])}for(let g=0;g<70;g++){let m=g/70*6.283+Rt(-.03,.03),v=Rt(800,1080);c(Math.cos(m)*v*1.05,Math.sin(m)*v+30,Rt(36,64),Rt(36,64),Rt(60,190),Rt(0,1.5),Xt()<.6?2:3,{y:-2})}f(),s.bill&&i(s.bill,r({map:a,side:Ae,r:.55}));let d=[];for(let g=9;g<Me;g+=13.5)for(let m of[1,-1]){if(e(g)||Xt()<.25)continue;let v=qt(g+Rt(-2,2),t(g,m)+m*2.6);An(v.x,v.z)>1.9&&d.push([v.x,v.y-.05,v.z,.92])}Du(s,d);for(let g=16;g<Me;g+=7.2)for(let m of[1,-1]){if(s.q==="dusuk"||e(g)||Xt()<.45||Math.abs(Je[ve(g)])>.02)continue;let v=qt(g,t(g,m)+m*4.85);An(v.x,v.z)<3.7||s.parked.push([v.x,v.y-.02,v.z,v.h+(m>0?0:Math.PI),Xt()*8|0,Xt()*6|0])}let p=[],x=[];for(let g=24;g<Me;g+=31)for(let m of[1,-1]){if(e(g))continue;let v=qt(g,t(g,m)+m*1.9);if(!(An(v.x,v.z)<1.4))if(Xt()<.5){let M=new Le(.27,.24,.9,10);M.translate(v.x,v.y+.45,v.z),p.push(M)}else l(x,.45,.07,1.7,v.x,v.y+.46,v.z,v.h),l(p,.4,.44,.07,v.x+v.tx*.7,v.y+.22,v.z+v.tz*.7,v.h),l(p,.4,.44,.07,v.x-v.tx*.7,v.y+.22,v.z-v.tz*.7,v.h)}i(p,r({color:"#3a4442",r:.6,m:.4}),1),i(x,r({color:"#7a5a3c"}),1)}function C1(s){let{mesh:t,S:e,H:n,side:i,t:r,ticks:a,scene:o,addBox:l,th:c,reds:f,adT:h,adUV:u}=s,{put:d,flush:p}=ku(s),x=D=>Ft.bridges.some(U=>D>U[0]-6&&D<U[1]+6),g=new W(...c.sun[0]).normalize(),m=new Re({uniforms:{t:{value:0},sd:{value:g},sk:{value:o.children[0].material.uniforms.t.value},fc:{value:new Ut(c.fog)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t;uniform vec3 sd,fc;uniform sampler2D sk;varying vec3 w;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float wv(vec2 p){float a=0.,k=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){a+=k*ns(p+t*vec2(.35,.22)*(1.+float(i)*.4));p=r*p*1.9;k*=.52;}return a;}
  vec3 sky(vec3 n){return textureLod(sk,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,.005,1.))/3.14159265+.5),0.).rgb;}
  void main(){vec3 v=normalize(w-cameraPosition);float d=length(w-cameraPosition);float e=.6;vec2 p=w.xz*.21;float a=wv(p),b=wv(p+vec2(e*.21,0.)),c=wv(p+vec2(0.,e*.21));float s=1.5*exp(-d*.0022)+.22;vec3 n=normalize(vec3((a-b)*s,1.*e*.5,(a-c)*s));vec3 r=reflect(v,n);r.y=abs(r.y);float f=.02+.98*pow(1.-max(dot(-v,n),0.),5.);vec3 deep=mix(vec3(.008,.06,.095),vec3(.015,.16,.19),smoothstep(.35,.75,a));vec3 col=mix(deep,sky(r),f);col+=vec3(1.,.93,.8)*pow(max(dot(r,sd),0.),420.)*9.;float fo=smoothstep(.72,.86,a+.1*ns(w.xz*1.4));col=mix(col,vec3(.8),fo*.4*exp(-d*.004));col=mix(col,fc,1.-exp(-d*d*.00000055));gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),v=new oe(new Ye(4200,4200),m);v.rotation.x=-Math.PI/2,v.position.y=-2.4,o.add(v),a.push(D=>{m.uniforms.t.value=D});let M=[],S=[];{let D=0;for(let B=0;B<7;B++){let q=new Le(.13-.006*B,.155-.006*B,1.25,9);q.rotateZ(-.03*B),q.translate(D,B*1.2+.6,0),D+=.035*B,M.push(q)}let U=[D,8.35];for(let B=0;B<17;B++){let q=B*2.4,ct=.55-.075*(B*.75),ut=[],gt=[],Z=[],bt=6;for(let ht=0;ht<=bt;ht++){let O=ht/bt,Q=O*3.7,X=Math.sin(ct)*Q-O*O*2*(1+B*.03),G=.72;for(let st of[-1,0,1])ut.push(U[0]+Math.cos(q)*Q*Math.cos(ct)-Math.sin(q)*G*st,U[1]+X-Math.abs(st)*.22,Math.sin(q)*Q*Math.cos(ct)+Math.cos(q)*G*st),gt.push(O*.985+.01,.5+st*.49);if(ht<bt)for(let st of[0,1]){let at=ht*3+st;Z.push(at,at+1,at+3,at+1,at+4,at+3)}}let xt=ns(ut,gt,null,Z);xt.computeVertexNormals();let wt=xt.attributes.normal;for(let ht=0;ht<wt.count;ht++)wt.setY(ht,Math.abs(wt.getY(ht))+.4);S.push(xt)}}let R=[];for(let D=12;D<Me&&R.length<230;D+=Rt(6,13)){if(x(D))continue;let U=Xt()<.6?-1:1,B=qt(D,i(D,U)+U*Rt(2.6,9));if(An(B.x,B.z)<2)continue;let q=n(B.x,B.z);q<-.5||R.push([B.x,q-.1,B.z])}let T=(D,U)=>{let B=new Hn(Or(D.map(q=>q.index?q.toNonIndexed():q)),U,R.length);return B.castShadow=s.q!=="orta",B.receiveShadow=!0,B.frustumCulled=!1,o.add(B),B},b=T(M,e({color:"#8d7a62",r:.95})),_=T(S,e({map:r.palmiye,at:.4,side:Ae,r:.7})),w=new ze;R.forEach((D,U)=>{w.position.set(...D),w.rotation.set(Rt(-.07,.07),Xt()*6.3,Rt(-.07,.07)),w.scale.setScalar(Rt(.8,1.25)),w.updateMatrix(),b.setMatrixAt(U,w.matrix),_.setMatrixAt(U,w.matrix)});let y=[];for(let D=0;D<5200&&y.length<430;D++){let U=Xt()*Me;if(x(U))continue;let B=qt(U,E(U)+Rt(3,85)),q=n(B.x,B.z);An(B.x,B.z)<3.2||q<1.5||q>58||y.push([B.x,q-1.2,B.z,Rt(.55,1.15)])}function E(D){return i(D,1)}Du(s,y,.95);let I=[],A=0;for(let D=0;D<4200&&A<165;D++){let U=Xt()*Me;if(x(U))continue;let B=qt(U,i(U,1)+Rt(13,88)),q=Rt(8,14),ct=Rt(8,12);if(An(B.x,B.z)<11||I.some(gt=>Math.hypot(gt[0]-B.x,gt[1]-B.z)<13))continue;let ut=n(B.x,B.z);ut>50||(A++,I.push([B.x,B.z]),d(B.x,B.z,q,ct,Xt()<.6?6.4:9.6,B.h+Math.PI/2+Rt(-.2,.2),4,Xt()<.72?{y:ut-1.2,roof:Rt(1.8,2.8)}:{y:ut-1.2,rich:1}))}p();let L=[],N=[],H=[];for(let D of Ft.bridges){for(let q=D[0]+10;q<D[1];q+=34){let ct=qt(q,0),ut=Ce[ve(q)];l(L,ut*1.7,1.6,2.6,ct.x,ct.y-1.5,ct.z,ct.h,5);for(let gt of[-.55,.55]){let Z=qt(q,gt*ut);l(L,2.2,Z.y+11,2.2,Z.x,(Z.y-11)/2-1.6,Z.z,Z.h,5)}}let U=D[0]+(D[1]-D[0])*.24,B=D[0]+(D[1]-D[0])*.76;for(let q of[U,B]){for(let ut of[-1,1]){let gt=qt(q,ut*(Ce[ve(q)]+1.9));l(N,1.5,41,2,gt.x,gt.y+9,gt.z,gt.h),f.push([gt.x,gt.y+30,gt.z])}let ct=qt(q,0);for(let ut of[11.5,27])l(N,Ce[ve(q)]*2+4.6,1.5,1.5,ct.x,ct.y+ut,ct.z,ct.h)}for(let q of[-1,1])for(let ct=D[0];ct<D[1];ct+=6){let ut=G=>G<U?1.5+27.5*Math.pow(Math.max(0,G-D[0])/(U-D[0]),1.4):G>B?1.5+27.5*Math.pow(Math.max(0,D[1]-G)/(D[1]-B),1.4):4+25*Math.pow(Math.abs(G-(U+B)/2)/((B-U)/2),2),gt=qt(ct,q*(Ce[ve(ct)]+1.9)),Z=qt(ct+6,q*(Ce[ve(ct+6)]+1.9)),bt=gt.y+ut(ct),xt=Z.y+ut(ct+6),wt=Z.x-gt.x,ht=xt-bt,O=Z.z-gt.z,Q=Math.hypot(wt,ht,O),X=new Le(.16,.16,Q,7);X.rotateX(Math.PI/2),X.rotateX(-Math.asin(ht/Q)),X.rotateY(Math.atan2(wt,O)),X.translate((gt.x+Z.x)/2,(bt+xt)/2,(gt.z+Z.z)/2),H.push(X),l(H,.07,ut(ct)-1,.07,gt.x,gt.y+ut(ct)/2+.5,gt.z)}}t(L,e({map:r.beton,color:"#c7bfb2"})),t(N,e({color:"#8a4a3c",r:.55,m:.25})),t(H,e({color:"#7d5247",r:.5,m:.4}));{let B=[],q=[],ct=new Le(2.3,3.6,30,24);ct.translate(-640,13,-330),B.push(ct);for(let xt of[7,18]){let wt=new Le(3.4-xt*.043,3.52-xt*.043,4.2,24);wt.translate(-640,xt,-330),q.push(wt)}let ut=new $i(2.8,3,20);ut.translate(-640,32.4,-330),q.push(ut),t(B,e({color:"#efeae0"})),t(q,e({color:"#a5382b"}));let gt=[];for(let xt=0;xt<34;xt++){let wt=Xt()*Me,ht=xt<6?{x:-640+Rt(-14,14),z:-330+Rt(-10,10)}:qt(wt,-(is(ve(wt),-1)+Rt(26,60))),O=new xa(Rt(3,9),2),Q=O.attributes.position;for(let X=0;X<Q.count;X++){let G=1+.45*(Math.sin(Q.getX(X)*1.3+xt)*Math.cos(Q.getZ(X)*1.1+Q.getY(X)*.9));Q.setXYZ(X,Q.getX(X)*G,Q.getY(X)*G*.6,Q.getZ(X)*G)}O.computeVertexNormals(),O.translate(ht.x,-2.6,ht.z),!(An(ht.x,ht.z)<14)&&gt.push(O)}t(gt,e({map:r.kaya,color:"#b9aa98"}));let Z=[],bt=[];for(let[xt,wt]of[[-120,-400],[90,-440],[-330,-420],[560,-120],[600,120],[-690,60],[330,-410],[-560,-370]]){let ht=ns([xt,1,wt,xt,13,wt,xt+5,2,wt+1.5,xt-.3,1.5,wt,xt-.3,10,wt,xt-4,1.8,wt-.8],null,null,[0,1,2,3,5,4]);ht.computeVertexNormals(),Z.push(ht);let O=new Le(1.1,.3,8,8);O.rotateZ(Math.PI/2),O.scale(1,.8,1),O.translate(xt+.5,-1.7,wt),bt.push(O)}t(Z,e({color:"#f2ede2",side:Ae})),t(bt,e({color:"#e4e4e0",r:.4}))}for(let D=70;D<Me;D+=9){if(x(D)||Xt()<.8)continue;let U=qt(D,i(D,1)+3.1);An(U.x,U.z)<2.4||s.parked.push([U.x,n(U.x,U.z)+.25,U.z,U.h,Xt()*8|0,Xt()*6|0])}}var vc=[];function P1(s){let{mesh:t,S:e,H:n,side:i,t:r,scene:a,addBox:o,lamps:l,reds:c,M:f,std:h}=s,{put:u,flush:d}=ku(s),p=[],x=(w,y,E)=>An(w,y)>E&&!p.some(I=>Math.hypot(I[0]-w,I[1]-y)<I[2]+E*.8),g=[],m=[],v=[],M=[],S=[],R=[];for(let w=0;w<2600&&p.length<74;w++){let y=Rt(-660,540),E=Rt(-490,580),I=Rt(30,64),A=Rt(24,42),L=Rt(11,22),N=Math.hypot(I,A)/2;if(!x(y,E,N+3.5))continue;p.push([y,E,N]);let H=Xt()<.25,D=n(y,E);if(u(y,E,I,A,L,0,H?0:5,{rich:1}),!H&&Xt()<.55){let U=Math.floor(I/8);for(let B=0;B<U;B++){let q=-I/2+B*I/U,ct=q+I/U;g.push(ns([q,L,-A/2,ct,L,-A/2,q,L+3.6,-A/2,q,L,A/2,ct,L,A/2,q,L+3.6,A/2].map((ut,gt)=>ut+[y,D,E][gt%3]),null,null,[0,2,1,3,4,5,2,5,1,1,5,4,0,3,2,2,3,5]))}}if(Xt()<.34){let U=y+Rt(-I*.3,I*.3),B=E+Rt(-A*.3,A*.3),q=Rt(36,64),ct=new Le(1.5,2.6,q,20,1),ut=ct.attributes.uv;for(let gt=0;gt<ut.count;gt++)ut.setXY(gt,ut.getX(gt)*3,ut.getY(gt)*q/6);ct.translate(U,q/2,B),m.push(ct);for(let gt of[.965,.86]){let Z=new Le(1.62+(1-gt)*1.1,1.68+(1-gt)*1.1,2.2,20,1,!0);Z.translate(U,q*gt,B),v.push(Z)}c.push([U,q+1.2,B]),vc.push([U,q,B])}}d();for(let w=0;w<900&&M.length<54;w++){let y=Rt(-560,440),E=Rt(-400,480),I=Rt(4.5,9);if(!x(y,E,I+3.5))continue;p.push([y,E,I]);let A=n(y,E);if(Xt()<.3){let L=new Pi(I,26,18);L.translate(y,A+I+2.4,E),M.push(L);for(let N=0;N<7;N++){let H=N/7*6.283,D=new Le(.22,.22,I+2,7);D.translate(y+Math.cos(H)*I*.86,A+I/2,E+Math.sin(H)*I*.86),R.push(D)}}else{let L=Rt(8,15),N=new Le(I,I,L,30);N.translate(y,A+L/2-.5,E),M.push(N);let H=new $i(I*1.01,I*.22,30);H.translate(y,A+L-.5+I*.11,E),M.push(H)}}t(g.map(w=>(w=w.toNonIndexed(),w.computeVertexNormals(),w)),e({color:"#7b7f80",r:.6,m:.35,side:Ae})),t(m,e({map:r.beton,color:"#b4a79a"})),t(v,e({color:"#9c3b2e",side:Ae})),t(M,e({color:"#b9b8b0",r:.48,m:.35}));let T=[[],[],[],[],[]];for(let w=10;w<Me;w+=8.3){let y=Math.floor(w/84)%2?1:-1;if(Math.floor(w/42)%4===3)continue;let E=qt(w,i(w,y)+y*3.4);if(An(E.x,E.z)<2)continue;let I=1+(Xt()*3|0);for(let A=0;A<I;A++){let L=new tn(2.7,2.65,7.7);L.rotateY(E.h+Rt(-.012,.012)),L.translate(E.x,E.y+1.3+A*2.68,E.z),T[Xt()*5|0].push(L)}}T.forEach((w,y)=>t(w,Bp(e,y)));for(let w of[60,430,740,1010,1330,1560,1860,2040]){let y=ve(w),E=is(y,1)+2,I=is(y,-1)+2,A=qt(w,(E-I)/2),L=E+I;[[.34,7.4],[.24,8.1],[.42,8.9]].forEach(([N,H],D)=>{let U=new Le(N,N,L+9,12);U.rotateZ(Math.PI/2),U.rotateY(A.h),U.translate(A.x+A.tx*(D-1)*.9,A.y+H,A.z+A.tz*(D-1)*.9),S.push(U)});for(let N of[E,-I])for(let H of[-.8,.8]){let D=qt(w+H,N);o(R,.28,10,.28,D.x,D.y+4.4,D.z,A.h)}for(let N of[6.95,8.4])for(let H of[-.8,.8]){let D=qt(w+H,(E-I)/2);o(R,L,.24,.2,D.x,A.y+N,D.z,A.h)}}let b=[];for(let w of[250,1230,1800]){let y=ve(w),E=is(y,1)+7,I=is(y,-1)+7,A=qt(w,(E-I)/2);for(let N of[E,-I])for(let H of[-5,5]){let D=qt(w+H,N);o(b,.9,26,.9,D.x,D.y+11,D.z,A.h)}for(let N of[-5,5]){let H=qt(w+N,(E-I)/2);o(b,E+I+24,1.8,1,H.x,A.y+24.6,H.z,A.h);for(let D=-6;D<=6;D++){let U=qt(w+N,(E-I)/2+D*(E+I)/13);o(b,.2,1.6,.2,U.x,A.y+26.2,U.z,A.h)}o(b,E+I+24,.2,.2,H.x,A.y+27,H.z,A.h)}let L=qt(w,3);o(R,4,2.4,7,L.x,A.y+22.6,L.z,A.h),o(R,.1,9,.1,L.x,A.y+16.5,L.z),c.push([A.x,A.y+28,A.z])}t(S,e({color:"#a59d8b",r:.42,m:.6})),t(R,e({color:"#5e6466",r:.55,m:.5})),t(b,e({color:"#b8842a",r:.6,m:.2}));let _=[];for(let w=0;w<900&&_.length<90;w++){let y=Rt(-560,440),E=Rt(-400,480);An(y,E)>9&&!p.some(I=>Math.hypot(I[0]-y,I[1]-E)<I[2]+2)&&_.push([y,n(y,E)-.1,E,Rt(.8,1.4)])}Du(s,_)}var Ya=[],zp=(s,t,e)=>{if(!s)return null;let n=new He;if(n.setAttribute("position",new Be(s.p,3)),n.setAttribute("normal",new Be(s.n,3)),n.setIndex(new Be(s.i,1)),t==="glass"){let i=e?s.c.slice():s.c;if(e)for(let r=3;r<i.length;r+=4)i[r]=Math.max(i[r],i[r-3]>.1&&i[r-2]<.05?.6:.9);n.setAttribute("color",new Be(i,4))}else if(t!=="paint"){let i=s.p.length/3,r=new Float32Array(i*3);for(let a=0;a<i;a++)r.set(s.c.subarray(a*4,a*4+3),a*3);n.setAttribute("color",new Be(r,3)),n.setAttribute("rm",new Be(s.r,4,!0))}return n},Nu=[-1,5,1,8];function yc(s){typeof s=="string"&&(s=Xe.findIndex(u=>u.id===s));let t=!!En.car.m[s].paint[0];if(Ya[s]&&Ya[s].has0===t)return Ya[s];let e=En.car.m[s],n=En.car.meta[s],i=Ya[s],r={i:s,has0:t,lod:[],wh:[]};for(let u of[0,1,2]){if(i&&i.lod[u]&&!(u===0&&t)){r.lod[u]=i.lod[u],r.wh[u]=i.wh[u];continue}let d=u===0&&!t?1:u,p={};for(let g of["paint","det","int","hl","tl","glass","sw"]){let m=zp(e[g]&&e[g][d],g,d);m&&(p[g]=m)}r.lod[u]=p;let x=e.w0[d];r.wh[u]=zp(x,"det",d)}let a=u=>n.w.find(d=>d[0]===u),o=a("Wheel_FL"),l=a("Wheel_RL"),c=n.bb[0],f=n.bb[1];r.wb=[o[3],l[3]],r.tr=[o[1],l[1]],r.wr=o[2],r.wrr=l[2],r.top=f[1],r.len=f[2]-c[2],r.zf=f[2],r.zb=c[2],r.wd=Math.min(1.02,f[0]-.06);let h=n.sw.t;return r.sw=n.sw,r.hood=[0,n.hy+.25,o[3]-.35],r.eye=[h[0],h[1]+.33,h[2]-.56],r.front=[0,.55,f[2]+.12],r.hl=n.hl,r.tl=n.tl,r.ex=n.ex||[.45,.3,c[2]+.1],r.exc=Math.abs(r.ex[0])<.12,r.back=[c[2],n.tl[1]],r.fr=[n.hl[2],n.hl[1]],Ya[s]=r}var I1=`uniform vec4 uI[6];uniform float uD;varying float vC;
float dh(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,17.7)))*43758.5);}
float dn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z);}
void ezik(inout vec3 p,inout vec3 n){vC=0.;if(uI[0].w+uI[1].w+uI[2].w+uI[3].w+uI[4].w+uI[5].w<.004)return;vec3 q=p,b=vec3(0.);float t=0.;for(int i=0;i<6;i++){vec4 I=uI[i];if(I.w<.004)continue;float k=smoothstep(1.15,.05,distance(q*vec3(1.,1.15,1.),I.xyz*vec3(1.,1.15,1.)))*I.w;if(k<=0.)continue;b+=normalize(vec3(0.,.55,I.z*.45)-I.xyz)*k;t+=k;}
 if(t<=0.)return;vec3 w=vec3(dn(q*6.3),dn(q*6.3+31.),dn(q*6.3+77.))-.5;p+=b*(.95+dn(q*4.7)*.8)+w*t*.55;n=normalize(n+w*min(1.,t*4.2)*1.7);vC=min(1.,t*3.2);}
`,Uu=(s,t="")=>s.replace("#include <common>",`#include <common>
`+I1+t).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 dP=position;ezik(dP,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=dP;"),Gp=()=>({uI:{value:[...Array(6)].map(()=>new De(0,0,0,0))},uD:{value:0},uB:{value:0}}),Vp=`float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`;function Fu(s,t,e,n=Gp()){let i={uK:{value:e||0},uC:{value:new Ut},uH:{value:0},uT:{value:0},...n},r=new Ut(t),a=r.r*.3+r.g*.6+r.b*.1;i.uC.value.set(a>.3?"#14161b":"#dfe2e6");let o={color:r},l=s==="yuksek"?new va({...o,roughness:.42,metalness:.55,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1}):s==="orta"?new On({...o,roughness:.22,metalness:.42,envMapIntensity:1.08}):new Yn(o);return l.onBeforeCompile=c=>{Object.assign(c.uniforms,i),c.vertexShader=Uu(c.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),c.fragmentShader="varying vec3 vP;varying float vC;uniform float uK,uD,uH,uT,uB;uniform vec3 uC;"+Vp+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float k=0.;float ax=abs(vP.x);if(uK>.5&&uK<1.5)k=step(.1,ax)*step(ax,.3);else if(uK<2.5&&uK>1.5)k=step(vP.y,.6);else if(uK<3.5&&uK>2.5)k=step(.0,sin((vP.z*1.+vP.y*1.6)*3.4))*step(vP.z,.6)*step(-1.7,vP.z);else if(uK<4.5&&uK>3.5){vec2 h=vec2(vP.z,vP.y+vP.x*.8)*7.;h.x+=.5*mod(floor(h.y),2.);vec2 f=abs(fract(h)-.5);k=step(max(f.x,f.y),.36)*smoothstep(.9,-1.2,vP.z);}else if(uK>4.5)k=step(.52,nn(vec2(vP.z*2.2+vP.x,vP.y*9.+vP.z*4.)))*step(vP.z,1.1);
  diffuseColor.rgb=mix(diffuseColor.rgb,uC,k);
  float sx=nn(vec2(vP.z*3.,vP.y*46.+vP.x*9.)),sy=nn(vP.zy*13.+vP.x*7.);float dmg=smoothstep(.72,1.02,sx*.5+sy*.42+vC*.4-(1.-uD)*.36)*step(.02,uD+vC)*.72;
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.2,.2,.205),vec3(.085,.08,.078),sy),dmg);float is=clamp(uB*1.25-nn(vP.zx*2.3+vP.y)*.35,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.011,.01),is);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.62,max(dmg,is));`).replace("#include <clearcoat_pars_fragment>","#include <clearcoat_pars_fragment>").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat*=1.-max(dmg,is);
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.35,.6,.8)*uH*(smoothstep(.16,0.,abs(vP.z-3.+uT*6.))*1.5+.05);`)},l.customProgramCacheKey=()=>"boya4"+s,l.u=i,l}function Ja(s,t,e={}){let n=s==="dusuk",i=n?new Yn({vertexColors:!0}):new On({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:e.env||1});return i.onBeforeCompile=r=>{t&&(Object.assign(r.uniforms,t),r.vertexShader=Uu(r.vertexShader)),r.vertexShader=`attribute vec4 rm;varying vec2 vR;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=rm.xy;`).replace("vec3 transformed=dP;","vec3 transformed=dP;vR=rm.xy;"),r.fragmentShader=`varying vec2 vR;uniform float uB;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vR.x,.85,__B);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vR.y*(1.-__B);").replace("#include <color_fragment>",`#include <color_fragment>
`+(n?"diffuseColor.rgb*=1.-vR.y*.35;":"")+"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.012,.011),__B);").replace(/__B/g,t?"uB*.92":"0.")},i.customProgramCacheKey=()=>"det4"+s+(t?1:0),i}function Ou(s,t){let e=s==="dusuk",n=e?new Yn({vertexColors:!0,transparent:!0}):new On({vertexColors:!0,roughness:.03,metalness:0,transparent:!0,envMapIntensity:s==="yuksek"?1.25:1.1,premultipliedAlpha:!0,side:Zn});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.vertexShader=Uu(i.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),i.fragmentShader="varying vec3 vP;uniform float uD,uB;"+Vp+`float cat(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(hh(i+g),hh(i+g+7.));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float cr=0.;if(uD>.3){float w=smoothstep(.3,1.,uD);cr=(1.-smoothstep(.015,.07,cat(vP.zy*vec2(4.,6.)+vP.x*3.)))*step(nn(vP.zy*1.7+vP.x),.25+w*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.6,.62),cr*.8);diffuseColor.a=max(diffuseColor.a,cr*.75);}diffuseColor.rgb*=1.-uB*.8;`).replace("#include <opaque_fragment>",e?"#include <opaque_fragment>":"gl_FragColor=vec4(totalDiffuse*diffuseColor.a+totalSpecular,min(1.,diffuseColor.a+dot(totalSpecular,vec3(.33))));").replace("#include <premultiplied_alpha_fragment>",e?"#include <premultiplied_alpha_fragment>":"")},n.customProgramCacheKey=()=>"cam4"+s,n}var Bu=(s,t,e)=>{let n=Gp(),i=Fu(s,t,e,n);return{dm:n,paint:i,det:Ja(s,n),glass:Ou(s,n)}};function zu(s,t,e,n,i){let r=new wn;for(let[a,o]of[["paint",e.paint],["det",e.det],["int",e.det],["hl",n],["tl",i],["glass",e.glass]]){let l=s.lod[t][a];if(!l)continue;let c=new oe(l,o);c.name=a,c.castShadow=a==="paint"||a==="det",c.receiveShadow=a!=="hl"&&a!=="tl",a==="glass"&&(c.renderOrder=3),r.add(c)}if(t===0&&s.lod[0].sw){let a=new wn,o=new oe(s.lod[0].sw,e.det);a.position.set(...s.sw.t),a.quaternion.set(...s.sw.r),o.name="sw",a.add(o),a.name="swp",r.add(a),r.userData.sw=o}return r}var dn=(s,t)=>s+Math.random()*(t-s),Xs=(s,t)=>{let e=new Ci(new Float32Array(s*t),t);return e.setUsage(Vs),e},Hp=(s,t)=>{for(let e of s)e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0},Wp=()=>{let s=new Fs,t=new Ye(1,1);return s.index=t.index,s.setAttribute("position",t.attributes.position),s.setAttribute("uv",t.attributes.uv),s},_c=class{constructor(t,e){this.n=e,this.L=[];let n=this.g=Wp();this.p=Xs(e,4),this.k=Xs(e,4),this.c=Xs(e,4),this.y=Xs(e,1),n.setAttribute("ip",this.p),n.setAttribute("ik",this.k),n.setAttribute("ic",this.c),n.setAttribute("iy",this.y),this.u={t:{value:En.tex.patlama},sun:{value:new Ut(1,1,1)},amb:{value:new Ut(.4,.4,.4)},fog:{value:new Ut},fd:{value:0}};let i=new Re({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Er,blendSrc:Rr,blendDst:Bs,vertexShader:`attribute vec4 ip,ik,ic;attribute float iy;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;uniform float fd;vec2 cell(float f,vec2 q){return (vec2(mod(f,6.),5.-floor(f/6.))+q)/6.;}
void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);vec2 e=mat2(o,s,-s,o)*position.xy*ip.w;m.xy+=e;sf=(ip.y+e.y-iy)/max(.25,ip.w*.2);gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.38,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}
 vec2 q=uv*.984+.008;if(ik.z<0.)q.x=1.-q.x;float f=clamp(ik.x,0.,35.),i=floor(f);w=f-i;a=cell(i,q);b=cell(min(35.,i+1.),q);h=ik.w;c=ic;c.a*=smoothstep(1.2,5.2,-m.z);fg=1.-exp(-fd*fd*m.z*m.z);}`,fragmentShader:`uniform sampler2D t;uniform vec3 sun,amb,fog;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;void main(){vec3 s=mix(texture2D(t,a).rgb,texture2D(t,b).rgb,w);float al=smoothstep(.04,.96,s.r)*c.a*clamp(sf,0.,1.);if(al<.004)discard;
 vec3 q=c.rgb*(amb+sun*s.b*s.b*.8);q=mix(q,fog,fg);float e=s.g*h;vec3 f=vec3(smoothstep(.1,.5,e)*2.9,smoothstep(.24,.86,e)*2.1,smoothstep(.55,1.15,e)*1.5)*(.35+e);gl_FragColor=vec4((q+f)*al,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new oe(n,i),this.m.frustumCulled=!1,this.m.renderOrder=18,t.add(this.m)}add(t){this.L.length>=this.n&&this.L.shift();let e={x:0,y:0,z:0,vx:0,vy:0,vz:0,L:1,s0:1,s1:2,f0:0,f1:35,rot:0,vr:0,fl:Math.random()<.5?1:-1,r:.3,g:.3,b:.3,a:1,h:1,dr:0,dl:0,gy:-1e4,...t};e.l=0,this.L.push(e)}update(t){let e=this.p.array,n=this.k.array,i=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.dl>0)return a.dl-=t,!0;if(a.l+=t,a.l>=a.L)return!1;if(a.dr){let c=Math.exp(-a.dr*t);a.vx*=c,a.vy*=c,a.vz*=c}a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.rot+=a.vr*t;let o=a.l/a.L,l=r++*4;return e[l]=a.x,e[l+1]=a.y,e[l+2]=a.z,e[l+3]=a.s0+(a.s1-a.s0)*(1-(1-o)*(1-o)),n[l]=a.f0+(a.f1-a.f0)*o,n[l+1]=a.rot,n[l+2]=a.fl,n[l+3]=a.h,this.y.array[r-1]=a.gy,i[l]=a.r,i[l+1]=a.g,i[l+2]=a.b,i[l+3]=a.a*Math.min(1,a.f0>3?o*9:1)*(o>.62?1-(o-.62)/.38:1),!0}),this.g.instanceCount=r,this.m.visible=r>0,Hp([this.p,this.k,this.c,this.y],r)}},Mc=class{constructor(t,e){this.n=e,this.L=[];let n=this.g=Wp();this.a=Xs(e,4),this.b=Xs(e,3),this.c=Xs(e,3),n.setAttribute("ia",this.a),n.setAttribute("ib",this.b),n.setAttribute("ic",this.c);let i=new Re({transparent:!0,depthWrite:!1,blending:Wn,vertexShader:"attribute vec4 ia;attribute vec3 ib,ic;varying vec2 u;varying vec3 c;void main(){vec4 p=viewMatrix*vec4(ia.xyz,1.),q=viewMatrix*vec4(ib,1.);vec2 d=p.xy-q.xy;float l=length(d);d=l>1e-4?d/l:vec2(0.,1.);vec4 m=mix(q,p,uv.y);float w=max(ia.w,-m.z*.0011);m.xy+=vec2(-d.y,d.x)*position.x*w+d*(uv.y-.5)*w;gl_Position=projectionMatrix*m;u=uv;c=ic*(ia.w/w);}",fragmentShader:`varying vec2 u;varying vec3 c;void main(){float a=1.-abs(u.x*2.-1.);gl_FragColor=vec4(c*a*a*(.15+.85*u.y),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new oe(n,i),this.m.frustumCulled=!1,this.m.renderOrder=21,t.add(this.m)}add(t,e,n,i,r,a,o,l,c=.035,f=1){this.L.length>=this.n&&this.L.shift(),this.L.push({x:t,y:e,z:n,vx:i,vy:r,vz:a,l:0,L:o,gy:l,w:c,k:f})}burst(t,e,n,i,r,a,o,l=0,c=0,f=.7){for(let h=0;h<i;h++){let u=dn(0,6.283),d=r*Math.pow(Math.random(),.6);this.add(t,e,n,Math.cos(u)*d+l,dn(.1,1)*a,Math.sin(u)*d+c,dn(.3,1)*f,o,dn(.022,.05),dn(.7,1.4))}}update(t){let e=this.a.array,n=this.b.array,i=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.l+=t,a.l>=a.L)return!1;a.vy-=17*t;let o=Math.exp(-.9*t);a.vx*=o,a.vz*=o,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<a.gy+.03&&a.vy<0&&(a.y=a.gy+.03,a.vy*=-.38,a.vx*=.6,a.vz*=.6);let l=a.l/a.L,c=.028,f=r*3,h=r++*4;e[h]=a.x,e[h+1]=a.y,e[h+2]=a.z,e[h+3]=a.w,n[f]=a.x-a.vx*c,n[f+1]=a.y-a.vy*c,n[f+2]=a.z-a.vz*c;let u=a.k*(1-l*l)*3.4;return i[f]=u*1.5,i[f+1]=u*(.95-.72*l),i[f+2]=u*Math.max(0,.55-.95*l),!0}),this.g.instanceCount=r,this.m.visible=r>0,Hp([this.a,this.b,this.c],r)}},Sc=class{constructor(t,e,n){this.n=e,this.L=[];let i=new tn(1,.09,.7,3,1,2),r=i.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getZ(a);r.setY(a,r.getY(a)+Math.sin(o*4+1)*.12+l*l*.35),r.setX(a,o+Math.sin(l*7+o*3)*.16),r.setZ(a,l+Math.sin(o*5)*.13)}i.computeVertexNormals(),this.m=new Hn(i,n,e),this.m.frustumCulled=!1,this.m.count=0,this.m.setColorAt(0,new Ut(1,1,1)),this.m.castShadow=!0,t.add(this.m),this.o=new ze,this.c=new Ut}add(t,e,n,i,r,a,o,l,c,f=4,h=null){if(this.L.length>=this.n){let d=this.L.shift();d.w=null}let u={x:t,y:e,z:n,vx:i,vy:r,vz:a,s:[o*dn(.6,1.4),o*dn(.7,1.5),o*dn(.4,1.1)],r:dn(.8,1.2)*l.r,g:dn(.8,1.2)*l.g,b:dn(.8,1.2)*l.b,rx:dn(0,6),ry:dn(0,6),wx:dn(-14,14),wy:dn(-9,9),l:f*dn(.7,1.1),gy:c,w:h};return this.L.push(u),u}update(t,e){let n=0,i=this.o;this.L=this.L.filter(r=>{if(r.l-=t,r.l<=0)return!1;r.vy-=20*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t;let a=r.w?r.w.r:.05;if(r.y<r.gy+a&&r.vy<0){r.y=r.gy+a;let l=r.w?.56:.34;r.vy<-1.6?(r.vy*=-l,r.wx*=.7,r.wy=dn(-6,6)):(r.vy=0,r.wx*=Math.exp(-t*(r.w?1:9)),r.wy*=Math.exp(-t*6));let c=Math.exp(-t*(r.w?.5:3.2));r.vx*=c,r.vz*=c}r.rx+=r.wx*t,r.ry+=r.wy*t;let o=Math.min(1,r.l*3);return i.position.set(r.x,r.y,r.z),r.w?(i.rotation.set(r.rx,r.ry,r.vy===0?0:r.wy*.06,"YXZ"),i.scale.setScalar(r.w.r*o),i.updateMatrix(),e(r.w.m,i.matrix),!0):(i.rotation.set(r.rx,r.ry,r.rx*.7),i.scale.set(r.s[0]*o,r.s[1]*o,r.s[2]*o),i.updateMatrix(),this.m.setMatrixAt(n,i.matrix),this.m.setColorAt(n++,this.c.setRGB(r.r,r.g,r.b)),!0)}),this.m.count=n,this.m.visible=n>0,n&&(this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor.needsUpdate=!0)}},wc=class{constructor(t,e=26){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d"),r=i.createImageData(256,256),a=[...Array(64)].map(()=>dn(.55,1));for(let l=0;l<256;l++)for(let c=0;c<256;c++){let f=(c-128)/128,h=(l-128)/128,u=Math.hypot(f,h),d=(Math.atan2(h,f)/6.2832+.5)*64,p=d|0,x=d-p,g=a[p%64]*(1-x)+a[(p+1)%64]*x,m=Math.max(0,1-Math.pow(u/g,1.5))*(.8+.2*Math.random());r.data[(l*256+c)*4+3]=Math.min(255,m*300)}i.putImageData(r,0,0);let o=new Ye(1,1);o.rotateX(-Math.PI/2),this.m=new Hn(o,new hn({map:new gi(n),color:"#0a0908",transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),e),this.m.frustumCulled=!1,this.m.renderOrder=1.3,this.n=e,this.i=0,this.o=new ze,this.clear(),t.add(this.m)}clear(){let t=new be().makeScale(0,0,0);for(let e=0;e<this.n;e++)this.m.setMatrixAt(e,t);this.m.instanceMatrix.needsUpdate=!0}add(t,e,n,i,r=0,a=0){let o=this.o;o.position.set(t,e+.045,n),o.rotation.set(r,a,0,"YXZ"),o.scale.set(i,1,i*dn(.8,1.2)),o.updateMatrix(),this.m.setMatrixAt(this.i=(this.i+1)%this.n,o.matrix),this.m.instanceMatrix.needsUpdate=!0}};var L1={gudum(s){s.beginPath(),s.arc(.12,-.12,.36,0,7),s.fill(),s.lineWidth=.13,s.beginPath(),s.arc(.12,-.12,.62,2,3.9),s.stroke(),s.beginPath(),s.moveTo(-.38,.3),s.lineTo(-.78,.72),s.moveTo(-.1,.48),s.lineTo(-.36,.8),s.moveTo(-.58,.02),s.lineTo(-.84,.26),s.stroke()},dalga(s){s.lineWidth=.15;for(let t of[.3,.56,.82])s.beginPath(),s.arc(0,0,t,-.75,.75),s.stroke(),s.beginPath(),s.arc(0,0,t,Math.PI-.75,Math.PI+.75),s.stroke();s.beginPath(),s.arc(0,0,.13,0,7),s.fill()},atis(s){for(let t of[-.52,0,.52])s.beginPath(),s.moveTo(t,-.78+Math.abs(t)*.5),s.lineTo(t+.19,-.2+Math.abs(t)*.5),s.lineTo(t+.11,.5),s.lineTo(t-.11,.5),s.lineTo(t-.19,-.2+Math.abs(t)*.5),s.fill()},simsek(s){s.beginPath(),s.moveTo(.2,-.86),s.lineTo(-.5,.12),s.lineTo(-.06,.12),s.lineTo(-.24,.86),s.lineTo(.52,-.2),s.lineTo(.06,-.2),s.closePath(),s.fill()},mayin(s){s.beginPath(),s.arc(0,0,.4,0,7),s.fill(),s.lineWidth=.15;for(let t=0;t<8;t++){let e=t*Math.PI/4+.39;s.beginPath(),s.moveTo(Math.cos(e)*.4,Math.sin(e)*.4),s.lineTo(Math.cos(e)*.78,Math.sin(e)*.78),s.stroke()}},nitro(s){s.lineWidth=.2,s.lineJoin="miter";for(let t of[-.5,0,.5])s.beginPath(),s.moveTo(-.56,t+.32),s.lineTo(0,t-.14),s.lineTo(.56,t+.32),s.stroke()},kalkan(s){s.lineWidth=.15,s.beginPath(),s.moveTo(0,-.8),s.lineTo(.66,-.52),s.quadraticCurveTo(.66,.42,0,.84),s.quadraticCurveTo(-.66,.42,-.66,-.52),s.closePath(),s.stroke(),s.beginPath(),s.moveTo(0,-.5),s.lineTo(.36,-.34),s.quadraticCurveTo(.36,.24,0,.5),s.closePath(),s.fill()},tamir(s){s.beginPath(),s.rect(-.2,-.72,.4,1.44),s.rect(-.72,-.2,1.44,.4),s.fill()}};function Vu(s,t,e,n,i,r){s.save(),s.translate(e,n),s.scale(i,i),s.fillStyle=s.strokeStyle=r,s.lineCap="butt",L1[t](s),s.restore()}var Gu={};function qp(s){if(!Gu[s]){let t=document.createElement("canvas");t.width=t.height=96,Vu(t.getContext("2d"),s,48,48,42,ti[s].col),Gu[s]=t.toDataURL()}return Gu[s]}var yi=s=>new Ut(s),D1=(s,t,e)=>s+(t-s)*e,tt=(s,t)=>s+Math.random()*(t-s),k1=yi("#000"),Ui={};for(let s of qs)Ui[s]=yi(ti[s].col);var Hu=class{constructor(t,e){this.n=e;let n=new Fs,i=new Ye(1,1);n.index=i.index,n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv);let r=o=>{let l=new Ci(new Float32Array(e*o),o);return l.setUsage(Vs),l};this.p=r(4),this.c=r(4),this.k=r(3),n.setAttribute("ip",this.p),n.setAttribute("ic",this.c),n.setAttribute("ik",this.k);let a=new Re({uniforms:{t:{value:t},me:{value:-1}},transparent:!0,depthWrite:!1,blending:Er,blendSrc:Rr,blendDst:Bs,vertexShader:"uniform float me;attribute vec4 ip,ic;attribute vec3 ik;varying vec2 u;varying vec4 c;void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);m.xy+=mat2(o,s,-s,o)*position.xy*ip.w;gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.5,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}float i=ik.x;if(ik.z>=0.?abs(ik.z-me)>.5:(ik.z<-1.5&&abs(-ik.z-2.-me)<.5))gl_Position=vec4(9.,9.,9.,1.);u=(vec2(mod(i,8.),3.-floor(i/8.))+uv*.96+.02)/vec2(8.,4.);float f=exp(-pow(max(0.,-m.z)*.0028,2.));c=vec4(ic.rgb*f,ic.a*f);}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec4 c;void main(){vec4 a=texture2D(t,u);gl_FragColor=vec4(c.rgb*a.a,a.a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.m=new oe(n,a),this.m.frustumCulled=!1,this.m.renderOrder=20,this.g=n,this.i=0}begin(){this.i=0}add(t,e,n,i,r,a,o,l,c,f,h=-1){let u=this.i;if(u>=this.n)return;this.i++;let d=this.p.array,p=this.c.array,x=u*4;d[x]=t,d[x+1]=e,d[x+2]=n,d[x+3]=i,p[x]=r,p[x+1]=a,p[x+2]=o,p[x+3]=l;let g=this.k.array;g[u*3]=c,g[u*3+1]=f||0,g[u*3+2]=h}end(){this.g.instanceCount=this.i;for(let t of[this.p,this.c,this.k])t.clearUpdateRanges(),t.addUpdateRange(0,this.i*t.itemSize),t.needsUpdate=!0}};function N1(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d"),e=128,n=(a,o)=>{t.save(),t.translate(a%8*e+64,(a>>3)*e+64),t.beginPath(),t.rect(-63,-63,126,126),t.clip(),o(),t.restore()},i=a=>{let o=t.createRadialGradient(0,0,0,0,0,62);a.forEach(([l,c])=>o.addColorStop(l,`rgba(255,255,255,${c})`)),t.fillStyle=o,t.fillRect(-64,-64,128,128)};n(0,()=>i([[0,1],[.12,.75],[.35,.22],[.7,.05],[1,0]])),n(1,()=>{t.strokeStyle="#fff",t.lineWidth=6,t.beginPath(),t.arc(0,0,54,0,7),t.stroke()}),n(2,()=>i([[0,.7],[.5,.42],[1,0]])),n(3,()=>{i([[0,1],[.08,.6],[.25,.1],[1,0]]);let a=t.createLinearGradient(-62,0,62,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(-62,-2.5,124,5)}),n(5,()=>{t.strokeStyle="#fff",t.lineWidth=7;for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.beginPath(),t.moveTo(-50,-22),t.lineTo(-50,-50),t.lineTo(-22,-50),t.stroke()}),n(6,()=>{t.strokeStyle="#fff",t.lineWidth=8,t.beginPath(),t.moveTo(0,-52),t.lineTo(52,0),t.lineTo(0,52),t.lineTo(-52,0),t.closePath(),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.arc(0,0,9,0,7),t.fill()}),n(4,()=>{let a=t.createLinearGradient(-60,0,60,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"#fff"),t.fillStyle=a,t.fillRect(-60,-4,120,8)}),qs.forEach((a,o)=>n(8+o,()=>{t.beginPath();for(let l=0;l<8;l++){let c=l*Math.PI/4+Math.PI/8;t.lineTo(Math.cos(c)*58,Math.sin(c)*58)}t.closePath(),t.fillStyle="rgba(255,255,255,.13)",t.fill(),t.strokeStyle="#fff",t.lineWidth=5,t.stroke(),Vu(t,a,0,0,37,"#fff")}));for(let a=0;a<12;a++)n(16+a,()=>{t.fillStyle="#fff",t.beginPath(),t.moveTo(-34,-46),t.lineTo(34,-46),t.lineTo(34,12),t.lineTo(0,46),t.lineTo(-34,12),t.fill(),t.globalCompositeOperation="destination-out",t.font='900 52px "Barlow Condensed",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(a+1,0,-14)});let r=new gi(s);return r.colorSpace=Qn,r}var Wu=class extends ri{constructor(){super(),this.u={t:{value:null},toneMappingExposure:{value:1},b:{value:0},sat:{value:1},tm:{value:0},vg:{value:1}},this.q=new ws(new Re({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float b,sat,tm,vg;
#include <tonemapping_pars_fragment>
void main(){vec2 d=u-vec2(.5,.47);float r=dot(d,d);vec3 c=texture2D(t,u).rgb;if(b>.01){float k=b*smoothstep(.03,.34,r)*.075;for(int i=1;i<9;i++)c+=texture2D(t,u-d*k*float(i)/8.).rgb;c/=9.;}
  c=ACESFilmicToneMapping(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c*vec3(.965,1.,1.05),c*vec3(1.03,1.,.965),smoothstep(.05,.75,l));c*=1.-vg*r*.55;c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(u+tm,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;gl_FragColor=vec4(c,1.);}`})),this.needsSwap=!1,this.renderToScreen=!0}render(t,e,n){this.u.t.value=n.texture,this.u.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(null),this.q.render(t)}},qu=class extends ri{constructor(t){super(),this.w=t,this.needsSwap=!1}render(t,e,n){t.setRenderTarget(n),this.w.drawViews(n.width,n.height)}},Tc=(s,t=Ae)=>new Re({uniforms:{c:{value:yi(s)},a:{value:1}},transparent:!0,depthWrite:!1,side:t,blending:Wn,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float g=step(.93,fract(p.y*6.))*.25;gl_FragColor=vec4(c*(f*1.15+.03+g*f*.6)*a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Ac=class{constructor(t,e="yuksek"){this.q=e;let n=e==="yuksek",i=e!=="dusuk",r=this.r=new za({canvas:t,antialias:!n&&i,powerPreference:"high-performance",stencil:!1});r.shadowMap.enabled=i,r.shadowMap.type=vs,r.setPixelRatio(1),r.toneMapping=Cr,r.toneMappingExposure=1.12,r.autoClear=!1;let a=this.s=new Yi;a.fog=new ca("#000",.002),this.std=i,this.ti=-1;let o=N1();this.sp=new Hu(o,2600),a.add(this.sp.m),this.P=[],this.rings=[],this.views=[],this.time=0,this.geo=Xe.map((h,u)=>yc(u)),this.mW=Ja(e,null),this.mHL=new hn({color:"#e6edf5"}),this.cars=[],this.flip=new _c(a,i?460:200),this.spk=new Mc(a,i?700:260),this.deb=new Sc(a,i?170:60,i?new On({color:"#fff",roughness:.45,metalness:.35}):new Yn({color:"#fff"})),this.sc=new wc(a),this.pl=[...Array(n?2:i?1:0)].map(()=>{let h=new Ta("#ff9a48",0,46,1.7);return a.add(h),{l:h,t:0,L:1,p:0}});let l=(h,u)=>{let d=new Ye(1,1);d.rotateX(-Math.PI/2);let p=new Hn(d,new hn(Object.assign({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4},u)),12);return p.frustumCulled=!1,p.renderOrder=2,a.add(p),p},c=(h,u)=>{let d=document.createElement("canvas");return d.width=d.height=128,h(d.getContext("2d")),new gi(d)};this.dSh=l(c(h=>{h.filter="blur(11px)",h.fillStyle="#000",h.fillRect(29,24,70,80)}),{opacity:i?.62:.85}),this.dUG=l(c(h=>{h.fillStyle="#000",h.fillRect(0,0,128,128);let u=h.createRadialGradient(64,64,10,64,64,64);u.addColorStop(0,"#fff"),u.addColorStop(.5,"#555"),u.addColorStop(1,"#000"),h.fillStyle=u,h.fillRect(0,0,128,128)}),{blending:Wn}),this.dHL=l(c(h=>{let u=h.createImageData(128,128);for(let d=0;d<128;d++)for(let p=0;p<128;p++){let x=1-d/127,g=(p-63.5)/64,m=.16+x*.75,v=Math.exp(-Math.pow(g/m,2)*2.6)*Math.pow(1-x,1.3)*Math.min(1,x*9)*1.1,M=(d*128+p)*4;u.data[M]=u.data[M+1]=u.data[M+2]=Math.min(255,v*255),u.data[M+3]=255}h.putImageData(u,0,0)}),{blending:Wn,color:"#2a2a28"}),this.dSh.renderOrder=1.5,this.wm=this.geo.map(h=>[0,1].map(u=>{let d=new Hn(h.wh[u],this.mW,64);return d.frustumCulled=!1,d.castShadow=i,d.receiveShadow=!0,d.count=0,d.visible=!1,a.add(d),d})),this.ry=new be().makeRotationY(Math.PI),this.sun=new Sr("#fff",1),this.hem=new Ma("#fff","#fff",1),a.add(this.sun,this.sun.target,this.hem);{let h=this.sun.shadow,u=n?78:62;h.mapSize.set(n?3072:1536,n?3072:1536),Object.assign(h.camera,{left:-u,right:u,top:u,bottom:-u,near:20,far:420}),h.bias=-4e-4,h.normalBias=.06,this.shK=u}let f=new Pi(1,24,16);this.domeM=Tc(ti.simsek.col,Zn),this.domes=[...Array(12)].map(()=>{let h=new oe(f,this.domeM);return h.visible=!1,h.renderOrder=10,a.add(h),h}),this.sph=f,this.rm=[...Array(10)].map(()=>{let h=new oe(new Le(1,.96,.16,48,1,!0),Tc("#ffffff"));return h.visible=!1,h.renderOrder=11,a.add(h),h});{let h=new Le(.11,.11,.9,10).rotateX(Math.PI/2),u=new $i(.11,.34,10).rotateX(Math.PI/2).translate(0,0,.62),d=[],p=(m,v)=>new oe(m,i?new On({color:v,roughness:.35,metalness:.5}):new Yn({color:v})),x=new tn(.5,.02,.24).translate(0,0,-.38),g=new tn(.02,.5,.24).translate(0,0,-.38);this.ms=[...Array(10)].map(()=>{let m=new wn;return m.add(p(h,"#d9dbdd"),p(u,"#b3261a"),p(x,"#2a2d31"),p(g,"#2a2d31")),m.visible=!1,m.rotation.order="YXZ",a.add(m),m}),this.mi=[...Array(26)].map(()=>{let m=new wn,v=p(new Le(.62,.72,.2,18),"#23262a");m.add(v);let M=p(new Le(.34,.44,.12,16),"#3a3e44");M.position.y=.15,m.add(M);for(let S=0;S<6;S++){let R=p(new Le(.035,.05,.2,6),"#777d84"),T=S/6*6.283;R.position.set(Math.cos(T)*.5,.17,Math.sin(T)*.5),m.add(R)}return m.visible=!1,a.add(m),m}),this.lp={}}this.wave=[...Array(4)].map(()=>{let h=new oe(f,Tc(ti.dalga.col,Zn));return h.visible=!1,h.renderOrder=11,a.add(h),h}),this.wv=[];{let h=this.skN=900,u=new He;u.setAttribute("position",new Be(new Float32Array(h*12),3).setUsage(Vs)),u.setAttribute("al",new Be(new Float32Array(h*4),1).setUsage(Vs));let d=[];for(let p=0;p<h;p++){let x=p*4;d.push(x,x+1,x+2,x+1,x+3,x+2)}u.setIndex(d),this.sk=new oe(u,new Re({transparent:!0,depthWrite:!1,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"})),this.sk.frustumCulled=!1,this.sk.renderOrder=1.2,a.add(this.sk),this.skI=0,this.skL={}}this.bl=[...Array(6)].map(()=>{let h=new He;h.setAttribute("position",new Be(new Float32Array(90),3));let u=[];for(let p=0;p<14;p++)u.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2);h.setIndex(u);let d=new oe(h,new hn({color:new Ut(3,5,9),transparent:!0,blending:Wn,depthWrite:!1,side:Ae,fog:!1}));return d.visible=!1,d.frustumCulled=!1,a.add(d),{m:d,l:0}});{let h=[],u=[];for(let p=0;p<64;p++){let x=p/64*6.283+Math.random()*.08,g=.006+Math.random()*.012,m=.62+Math.random()*.32;for(let[v,M]of[[m,0],[1.7,-g],[1.7,g]])h.push(Math.cos(x+M)*v,Math.sin(x+M)*v,0),u.push(p,v===m?0:1)}let d=new He;d.setAttribute("position",new xe(h,3)),d.setAttribute("q",new xe(u,2)),this.lines=new oe(d,new Re({uniforms:{a:{value:0},t:{value:0},c:{value:new Ut}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Wn,side:Ae,vertexShader:"attribute vec2 q;varying float v;uniform float t;void main(){float n=fract(sin(q.x*12.99+floor(t*22.)*7.3)*4375.5);v=q.y*step(.52,n)*n;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying float v;uniform float a;uniform vec3 c;void main(){gl_FragColor=vec4(c*v*a*.09,1.);}"})),this.lines.frustumCulled=!1,this.lines.renderOrder=60,this.lines.visible=!1,a.add(this.lines)}n&&(this.rt=new je(16,16,{type:en,samples:4}),this.cmp=new pc(r,this.rt),this.cmp.addPass(new qu(this)),this.bloom=new Fr(new Wt(256,256),.15,.5,1.05),this.cmp.addPass(this.bloom),this.fin=new Wu,this.cmp.addPass(this.fin)),this.tc=new Ut,this.ze=new be().makeScale(0,0,0),this.mm=new be,this.o=new ze,this.o.rotation.order="YXZ",this.w=new ze,this.nc=Ka.map(h=>h[1]&&h[1]!=="oto"?yi(h[1]):null),this.tcN=uc.map(h=>yi(h[1])),this.load(wp())}load(t){if(t===this.ti)return;Nr(t),this.ti=t,this.world&&(this.s.remove(this.world.g),this.world.g.traverse(n=>{if(n.isInstancedMesh&&n.dispose(),n.geometry&&n.geometry.dispose(),n.material){for(let i of["map","roughnessMap","normalMap"])n.material[i]&&n.material[i].isCanvasTexture&&n.material[i].dispose();n.material.dispose()}}),this.envT&&this.envT.dispose(),this.skyT.dispose());let e=this.th=xc[Ft.theme];this.s.fog.color.set(e.fog),this.s.fog.density=e.fd,this.skyT=Iu(this.r,e,this.q==="yuksek"?4096:2048),this.envT=this.std?Lu(this.r,this.skyT):null,this.s.environment=this.envT&&this.envT.texture,this.s.environmentIntensity=e.env,this.r.toneMappingExposure=e.exp,this.bloom&&(this.bloom.strength=e.bloom),this.fin&&(this.fin.u.sat.value=e.sat),this.sd=new W(...e.sun[0]).normalize(),this.sun.color.set(e.sun[1]),this.sun.intensity=e.sun[2]*(this.std?1:.8),this.hem.color.set(e.hemi[0]),this.hem.groundColor.set(e.hemi[1]),this.hem.intensity=e.hemi[2]*(this.std?.5:3.6),this.sc.clear(),this.flip.L.length=this.spk.L.length=this.deb.L.length=0;{let n=this.flip.u,i=e.sun[2]*.2;n.sun.value.set(e.sun[1]).multiplyScalar(i*3.1),n.amb.value.set(e.hemi[0]).multiplyScalar(.34*e.env),n.fog.value.set(e.fog),n.fd.value=e.fd}this.world=Op(this.q,this.skyT),this.s.add(this.world.g),this.park(),this.P.length=0,this.sk.geometry.attributes.al.array.fill(0),this.sk.geometry.attributes.al.needsUpdate=!0,this.skL={}}park(){let t=this.world.parked;if(!t.length)return;let e=[9,10,4,8,2,5,3],n=["#c9ccce","#23262a","#6d7378","#5a2320","#24364d","#8b8574"],i=new ze,r=this.world.g,a={};t.forEach((u,d)=>{let p=Math.floor(u[0]/190)+"_"+Math.floor(u[2]/190)+"_"+d%2;(a[p]=a[p]||[]).push(u)});let o=0,l=this.q==="yuksek"?"orta":this.q,c=Fu(l,"#ffffff",0),f=Ja(l,null),h=Ou(l,c.u);for(let u in a){let d=a[u],p=this.geo[e[o++%e.length]],x=(m,v,M,S)=>{let R=new Hn(m.clone(),v,M);return S(R),R.receiveShadow=!0,R.computeBoundingSphere(),r.add(R),R},g=m=>d.forEach((v,M)=>{i.position.set(v[0],v[1],v[2]),i.rotation.set(0,v[3],0),i.scale.setScalar(1),i.updateMatrix(),m.setMatrixAt(M,i.matrix),m.material===c&&m.setColorAt(M,yi(n[v[5]]))});for(let[m,v]of[["paint",c],["det",f],["glass",h]])if(p.lod[2][m]){let M=x(p.lod[2][m],v,d.length,g);M.castShadow=m==="paint"}x(p.wh[2],f,d.length*4,m=>d.forEach((v,M)=>{for(let S=0;S<4;S++){let R=S<2?0:1,T=(S%2?1:-1)*p.tr[R],b=p.wb[R],_=Math.sin(v[3]),w=Math.cos(v[3]);i.position.set(v[0]+w*T+_*b,v[1]+p.wr,v[2]-_*T+w*b),i.rotation.set(0,v[3]+(S%2?0:Math.PI),0),i.scale.setScalar(p.wr),i.updateMatrix(),m.setMatrixAt(M*4+S,i.matrix)}}))}}resize(t,e,n){let i=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));i===this.W&&r===this.H||(this.W=i,this.H=r,this.r.setSize(i,r,!1),this.cmp&&this.cmp.setSize(i,r))}setCars(t){for(let e of this.cars)this.s.remove(e.g),e.mats.forEach(n=>n.dispose());this.P.length=0,this.cars=t.map(e=>{let n=this.geo[e.car],i=new wn;i.rotation.order="YXZ";let r=yi(Mn[e.col]),a=Bu(this.q,Mn[e.col],e.kap),o=new hn({color:"#ff1a2a"}),l=Tc(ti.kalkan.col),c=new fa,f=[0,1,2].map(d=>{let p=zu(n,d,a,this.mHL,o);return c.addLevel(p,[0,20,55][d],.05),p});i.add(c);let h=Nu[e.rim|0],u=new oe(this.sph,l);return u.position.y=.65,u.visible=!1,u.renderOrder=12,i.add(u),this.s.add(i),{g:i,G:n,lod:c,lv:f,car:e.car,wk:null,wm:h<0||h===void 0?e.car:h,wi:[],col:r,tl:o,S:u,sh:l,paint:a.paint,dm:a.dm,mats:[a.paint,a.det,a.glass,o,l],spin:0,ax:0,pv:0,num:e.num||0,neon:(e.neon|0)===1?r:this.nc[e.neon|0],nit:this.tcN[e.nit|0]||this.tcN[0],heal:0}}),this.skL={},this.deb.L.length=0}dent(t,e,n,i,r){let a=this.cars[t],o=this.S&&this.S.cars[t];if(!a||!o||o.shield>0)return;let l=a.G,c=Math.sin(o.h),f=Math.cos(o.h),h=e-o.x,u=i-o.z,d=(M,S,R)=>M<S?S:M>R?R:M,p=h*f-u*c,x=h*c+u*f;p=d(p,-l.wd,l.wd),x=d(x,l.zb+.1,l.zf-.1),Math.abs(p)<l.wd*.7&&Math.abs(x)<l.zf*.7&&(Math.abs(p)/l.wd>Math.abs(x)/l.zf?p=Math.sign(p||1)*l.wd:x=x>0?l.zf-.1:l.zb+.1);let g=d(n-o.y,.45,.85),m=a.dm.uI.value,v=0;for(let M=0;M<6;M++){if(m[M].w>.01&&Math.hypot(m[M].x-p,m[M].z-x)<.75){m[M].w=Math.min(.36,m[M].w+r*.7);return}m[M].w<m[v].w&&(v=M)}m[v].set(p,g,x,Math.min(.34,r))}blast(t,e,n,i,r,a={}){let o=this.flip,l=h=>Math.round(h*(this.std?1:.45)),c=a.vx||0,f=a.vz||0;o.add({gy:i,x:t,y:e+r*.2,z:n,vx:c*.35,vz:f*.35,vy:1.4,L:tt(1.25,1.5),s0:r*1.05,s1:r*1.6,f0:0,f1:34,h:1.28,r:.2,g:.18,b:.17,dr:1.2});for(let h=0;h<l(4);h++){let u=tt(0,6.28),d=tt(.12,.3)*r;o.add({gy:i,x:t+Math.cos(u)*d,y:e+tt(0,.25)*r,z:n+Math.sin(u)*d,vx:c*.4+Math.cos(u)*r*.35,vz:f*.4+Math.sin(u)*r*.35,vy:tt(.5,3),L:tt(.8,1.3),s0:r*.5,s1:r*tt(.8,1.1),f0:1,f1:33,h:1.2,r:.17,g:.155,b:.145,dr:2,rot:tt(-.6,.6),dl:tt(0,.09)})}for(let h=0;h<l(a.sm===void 0?5:a.sm);h++)o.add({gy:i,x:t+tt(-.2,.2)*r,y:e+tt(.1,.4)*r,z:n+tt(-.2,.2)*r,vx:c*.15+tt(-.7,.7),vz:f*.15+tt(-.7,.7),vy:tt(1.2,3),L:tt(2.2,3.8),s0:r*.55,s1:r*tt(1.1,1.7),f0:19,f1:35,h:.5,r:.105,g:.1,b:.097,a:.85,rot:tt(-1,1),vr:tt(-.2,.2),dl:tt(.15,.5)});for(let h=0;h<l(9);h++){let u=h/9*6.28+tt(-.2,.2);o.add({gy:i,x:t+Math.cos(u)*r*.2,y:i+.4,z:n+Math.sin(u)*r*.2,vx:Math.cos(u)*r*1.9,vz:Math.sin(u)*r*1.9,vy:.3,dr:3.4,L:tt(.7,1.1),s0:r*.18,s1:r*.55,f0:24,f1:35,h:0,r:.42,g:.41,b:.4,a:.25,rot:tt(0,6)})}this.spk.burst(t,e+.3,n,l(a.sp||42),r*2.6,r*1.9,i,c*.4,f*.4,1),a.nosc||this.sc.add(t,i,n,r*.72,a.pt||0,a.ph||0),this.flash(t,e+1,n,r*34,.5,"#ff9a48"),this.part(t,e+.4,n,0,0,0,.09,r*.8,r*1.5,2.6,1.9,1.1,0,0)}flash(t,e,n,i,r,a){if(!this.pl.length)return;let o=this.pl[0];for(let l of this.pl)l.t<o.t&&(o=l);o.l.position.set(t,e,n),o.l.color.set(a),o.p=i,o.t=o.L=r}chunks(t,e,n,i,r,a,o,l=0,c=0){let f=this.cars[t],h=this.deb,u=yi("#101114"),d=yi("#a9c0c8");for(let p=0;p<Math.round(r*(this.std?1:.5));p++){let x=tt(0,6.28),g=tt(.25,1)*a;h.add(e,n,i,l+Math.cos(x)*g,tt(1.5,1)*a*.55+tt(0,3),c+Math.sin(x)*g,p%4===3?tt(.05,.12):tt(.14,.42),p%4===3?d:p%2&&f?f.col:u,o,p%4===3?1.6:4.2)}}part(t,e,n,i,r,a,o,l,c,f,h,u,d,p,x){this.P.length>1100&&this.P.shift(),this.P.push({x:t,y:e,z:n,vx:i,vy:r,vz:a,l:o,L:o,s0:l,s1:c,r:f,g:h,b:u,a:d,k:p||0,gr:x&&x.gr||0,dr:x&&x.dr||0,rot:x&&x.rot||0,gy:e-1})}ring(t,e,n,i,r,a){let o=this.rm[(this.ri=(this.ri||0)+1)%10];o.visible=!0,o.position.set(t,e,n),o.material.uniforms.c.value.set(a),this.rings=this.rings.filter(l=>l.m!==o),this.rings.push({m:o,r:i,l:r,L:r})}events(t){for(let e of t){let n=h=>Math.round(h*(this.std?1:.5)),i=e.c!==void 0&&this.cars[e.c];if(i&&e.t==="block"&&(i.blk=1),i&&e.t==="use"&&e.k==="tamir"){i.heal=1;for(let h of i.dm.uI.value)h.w*=.35}(e.t==="bolt"||e.t==="zap")&&this.bolt(e.x,e.y,e.z,e.t==="zap"?9:46);let r=i&&this.S&&this.S.cars[e.c],a=r?r.ry:(e.y||0)-1,o=this.flip,l=r?r.v*.6:0,c=r?Math.sin(r.h)*l:0,f=r?Math.cos(r.h)*l:0;if(e.t==="land"&&e.p>5){for(let h=0;h<n(Math.min(9,e.p*.7));h++){let u=tt(0,6.28),d=tt(2,5);o.add({gy:e.y,x:e.x+Math.cos(u),y:e.y+.3,z:e.z+Math.sin(u),vx:Math.cos(u)*d+c*.5,vz:Math.sin(u)*d+f*.5,vy:tt(.2,1),dr:2,L:tt(.6,1.1),s0:.7,s1:tt(1.8,3),f0:25,f1:35,h:0,r:.62,g:.58,b:.52,a:.4,rot:tt(0,6)})}e.p>12&&this.spk.burst(e.x,e.y+.1,e.z,n(18),7,3,e.y,c,f,.5)}if(e.t==="sbreak"){let h=Ui.kalkan;for(let u=0;u<n(e.q?8:26);u++){let d=tt(0,6.28);this.part(e.x+Math.cos(d)*1.6,e.y+tt(.2,1.6),e.z+Math.sin(d)*1.6,Math.cos(d)*tt(3,11),tt(1,6),Math.sin(d)*tt(3,11),tt(.3,.6),.5,.05,h.r*2,h.g*2,h.b*2,0,3,{gr:12})}}if(e.t==="fall"&&Ft.theme==="sahil")for(let h=0;h<n(24);h++)this.part(e.x+tt(-2,2),-2,e.z+tt(-2,2),tt(-3,3),tt(6,17),tt(-3,3),tt(.7,1.2),1,3,.5,.55,.6,.35,2,{gr:20});if(e.t==="boom"){let h=e.vx||0,u=e.vz||0;if(this.blast(e.x,e.y,e.z,a,8.2,{vx:h,vz:u,sp:60,sm:7,ph:r?r.h:0}),i){this.chunks(e.c,e.x,e.y+.2,e.z,26,10,a,h*.45,u*.45),i.wk={t:0,x:0,y:0,z:0,vx:h*.42,vy:tt(7.5,9.5),vz:u*.42,rx:0,ry:0,rz:0,wx:tt(2.5,4.5)*(Math.random()<.5?1:-1),wy:tt(-1.6,1.6),wz:tt(-3,3)};for(let d=0;d<6;d++)i.dm.uI.value[d].w<.2&&i.dm.uI.value[d].set(tt(-1,1)*i.G.wd,tt(.45,1),tt(i.G.zb,i.G.zf),tt(.18,.32));i.dm.uD.value=1;for(let d=0;d<(this.std?3:1);d++){let p=tt(0,6.28);this.deb.add(e.x,e.y,e.z,h*.6+Math.cos(p)*7,tt(5,11),u*.6+Math.sin(p)*7,1,i.col,a,4.5,{m:i.wm,r:i.G.wr})}}}else if(e.t==="burst"){let h=(e.y||0)-(e.k==="mayin"?.5:.9);if(e.k==="atis"){this.spk.burst(e.x,e.y,e.z,n(16),10,7,h,0,0,.4),o.add({x:e.x,y:e.y,z:e.z,vy:1,L:.4,s0:.8,s1:2.4,f0:3,f1:30,h:1.1,r:.4,g:.38,b:.36,a:.9});for(let u=0;u<2;u++)o.add({x:e.x+tt(-.3,.3),y:e.y,z:e.z+tt(-.3,.3),vy:tt(.6,1.6),L:tt(.6,1),s0:.8,s1:2.6,f0:22,f1:35,h:0,r:.4,g:.38,b:.36,a:.5,rot:tt(0,6)});this.flash(e.x,e.y+.5,e.z,50,.16,"#ffb468")}else{this.blast(e.x,e.y,e.z,h,e.k==="varil"?7.4:e.k==="mayin"?6.2:5.4,{sp:e.k==="varil"?46:34,sm:e.k==="varil"?6:3});let u=Ui[e.k];if(u)this.flash(e.x,e.y+1.2,e.z,120,.22,ti[e.k].col),this.part(e.x,e.y,e.z,0,0,0,.16,4,8,u.r*1.3+.3,u.g*1.3+.3,u.b*1.3+.3,0,0);else{let d=yi("#8c2a16");for(let p=0;p<n(7);p++)this.deb.add(e.x,e.y+.3,e.z,tt(-9,9),tt(5,11),tt(-9,9),tt(.3,.6),d,h,4)}}}else if(e.t==="hit"){if(i&&r){let h=tt(0,6.28);e.p>.6&&this.dent(e.c,e.x+Math.cos(h)*2,e.y,e.z+Math.sin(h)*2,.07+.09*Math.min(1.6,e.p)),this.chunks(e.c,e.x,e.y,e.z,e.p>1.1?9:4,6,a,c,f)}}else if(e.t==="wave"){this.wv.push({c:e.c,r:1});for(let h=0;h<n(16);h++){let u=h/16*6.28;o.add({gy:e.y,x:e.x,y:e.y+.4,z:e.z,vx:Math.cos(u)*32+c,vz:Math.sin(u)*32+f,vy:.5,dr:2.6,L:tt(.6,.9),s0:1,s1:4,f0:25,f1:35,h:0,r:.66,g:.6,b:.74,a:.4,rot:tt(0,6)})}this.flash(e.x,e.y+1.4,e.z,150,.4,ti.dalga.col)}else if(e.t==="scrape"){let h=e.p;if(this.spk.burst(e.x,e.y,e.z,Math.min(n(34),3+h*1.5|0),3+h*.35,2+h*.22,a,c,f,.55),h>4&&(this.dent(e.c,e.x,e.y,e.z,Math.min(.2,h*.0105)),e.o>=0&&this.dent(e.o,e.x,e.y,e.z,Math.min(.2,h*.0105))),h>8){this.chunks(e.c,e.x,e.y+.1,e.z,Math.min(12,h*.45),3+h*.16,a,c*.8,f*.8);for(let u=0;u<n(3);u++)o.add({x:e.x,y:e.y,z:e.z,vx:c*.5+tt(-1,1),vz:f*.5+tt(-1,1),vy:tt(.5,1.5),dr:1.5,L:tt(.6,1.1),s0:.6,s1:tt(1.8,3),f0:24,f1:35,h:0,r:.55,g:.53,b:.5,a:.4,rot:tt(0,6)})}h>15&&this.flash(e.x,e.y+.4,e.z,34,.1,"#ffd9a0")}else if(e.t==="spark")this.spk.burst(e.x,e.y,e.z,n(12),9,7,(e.y||0)-.8,0,0,.4);else if(e.t==="pick"){let h=Ui[e.k];for(let u=0;u<12;u++){let d=u/12*6.28;this.part(e.x,e.y,e.z,Math.cos(d)*7,tt(1,6),Math.sin(d)*7,.3,.25,.04,h.r*1.4,h.g*1.4,h.b*1.4,0,0)}}else if(e.t==="block")this.ring(e.x,e.y+.5,e.z,5,.3,ti.kalkan.col);else if(e.t==="spawn"){if(i){i.wk=null;for(let h of i.dm.uI.value)h.w=0;i.dm.uB.value=0,i.dm.uD.value=0}for(let h=0;h<n(7);h++){let u=h/7*6.28;o.add({gy:e.y,x:e.x,y:e.y+.3,z:e.z,vx:Math.cos(u)*7,vz:Math.sin(u)*7,vy:.4,dr:3,L:.7,s0:.8,s1:2.6,f0:26,f1:35,h:0,r:.8,g:.8,b:.8,a:.32,rot:tt(0,6)})}}else if(e.t==="use"&&e.k==="tamir")for(let h=0;h<16;h++)this.part(e.x+tt(-1.3,1.3),e.y+tt(0,1),e.z+tt(-1.6,1.6),0,tt(4,9),0,.6,.6,.1,1.2,1.5,2,0,0);else if(e.t==="fin"){let h=qt(0);for(let u=0;u<50;u++){let d=yi(Mn[u%10]);this.part(h.x+tt(-9,9)*h.tz,h.y+8,h.z+tt(-9,9)*-h.tx,tt(-4,4),tt(2,7),tt(-4,4),tt(1.4,2.6),.22,.2,d.r*.7,d.g*.7,d.b*.7,.9,2,{gr:6,dr:1.2})}}}}bolt(t,e,n,i,r){let a=this.bl[this.bi=((this.bi||0)+1)%6],o=a.m.geometry.attributes.position,l=o.array,c=0,f=0,h=tt(0,3.14),u=i>20?.32:.12;for(let d=0;d<15;d++){let p=d/14;d<14?(c=tt(-1,1)*i*.055*Math.min(1,(1-p)*3),f=tt(-1,1)*i*.055*Math.min(1,(1-p)*3)):c=f=0;for(let x of[0,1]){let g=(d*2+x)*3,m=(x?1:-1)*u*(1.2-p*.7);l[g]=t+c+Math.cos(h)*m,l[g+1]=e+i*(1-p),l[g+2]=n+f+Math.sin(h)*m}}if(o.needsUpdate=!0,a.l=r?.09:.26,a.m.visible=!0,r){this.spk.burst(t,e+.1,n,3,5,4,e,0,0,.35);return}this.part(t,e+.5,n,0,0,0,.12,3.4,5.5,.8,1.5,2.8,0,0),this.flash(t,e+3,n,i>20?420:90,.3,"#8fc4ff"),i>20&&(this.sc.add(t,e,n,4),this.spk.burst(t,e+.2,n,26,10,8,e,0,0,.7))}skid(t,e,n,i,r,a,o){let l=t*2+e,c=this.skL[l],f=.13,h=[n[0]-o*f,i,n[2]+a*f,n[0]+o*f,i,n[2]-a*f];if(r<=0){this.skL[l]=null;return}if(!(c&&Math.hypot(c.a[0]-h[0],c.a[2]-h[2])<.7)){if(c&&Math.hypot(c.a[0]-h[0],c.a[2]-h[2])<6){let u=this.skI=(this.skI+1)%this.skN,d=this.sk.geometry.attributes.position,p=this.sk.geometry.attributes.al;d.array.set(c.a,u*12),d.array.set(h,u*12+6),p.array.set([c.l,c.l,r,r],u*4),this.skD=1}this.skL[l]={a:h,l:r}}}update(t,e){this.S=t,this.time+=e;for(let o of this.wm)o[0].count=o[1].count=0;for(let o of this.pl)(o.t>0||o.l.intensity>0)&&(o.t=Math.max(0,o.t-e),o.l.intensity=o.p*(o.t/o.L)**2);this.world.tick(this.time),this.lines.material.uniforms.t.value=this.time;let n=this.sp,i=this.o,r=this.w,a=this.time;n.begin();for(let o of this.world.lamps)n.add(o[0],o[1],o[2],1.7,.9*this.th.lamp,.68*this.th.lamp,.4*this.th.lamp,0,0);{let o=(Math.sin(a*3)*.5+.5)**2;for(let l of this.world.reds)n.add(l[0],l[1],l[2],1.3,1.5*o,.09*o,.05*o,0,0)}if(e>0)for(let o of vc)Math.random()<.016*e*60&&this.flip.add({x:o[0],y:o[1],z:o[2],vx:tt(2,4),vy:tt(3.5,5.5),vz:tt(-1,1),L:tt(6,9),s0:6,s1:28,f0:18,f1:35,h:0,r:.7,g:.7,b:.69,a:.5,rot:tt(-1,1)});t.hz.forEach(o=>{o.k==="alev"&&(o.on?(n.add(o.x,o.y+1,o.z,4,.22,.08,.015,0,0),e>0&&Math.random()<e*(this.std?34:14)&&this.flip.add({x:o.x+tt(-.6,.6),y:o.y+.5,z:o.z+tt(-.6,.6),vy:tt(8,12),L:tt(.45,.75),s0:1.6,s1:tt(3.4,4.6),f0:3,f1:27,h:1.35,r:.2,g:.18,b:.17,a:.95,rot:tt(-.7,.7)})):n.add(o.x,o.y+.4,o.z,2.6,.7,.22,.03,0,0))}),this.world.barrels.forEach((o,l)=>{o.visible=!t.solids[l].off}),t.pads.forEach((o,l)=>{if(o.cd>0)return;let c=Ui[o.type],f=o.y+1.25+Math.sin(a*2.1+l)*.1;n.add(o.x,f,o.z,2.5,c.r*.05,c.g*.05,c.b*.05,.62,2),n.add(o.x,f,o.z,1.75,c.r*1.25+.05,c.g*1.25+.05,c.b*1.25+.05,.25,8+qs.indexOf(o.type)),n.add(o.x,o.y+.12,o.z,1.7,c.r*.22,c.g*.22,c.b*.22,0,0)}),t.cars.forEach((o,l)=>{let c=this.cars[l];if(!c)return;let f=o.dead>0,h=f&&c.wk,u=!!h||!f&&!(o.ghost>0&&Math.floor(a*14)%2);c.g.visible=u;let d=c.G,p=o.air?o.ry:o.y,x=Math.max(0,o.y-p),g=Math.sin(o.h),m=Math.cos(o.h);e>0&&(c.ax+=((o.v-c.pv)/e-c.ax)*Math.min(1,e*7),c.pv=o.v);let v=Math.max(-.035,Math.min(.05,-c.ax*.0011));i.position.set(o.x,o.y,o.z),i.rotation.set(o.pitch,o.h,0),i.scale.setScalar(1),i.updateMatrix();let M=this.bm=(this.bm||new be).copy(i.matrix);if(h){h.t+=e,h.vy-=18*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e,h.rx+=h.wx*e,h.ry+=h.wy*e,h.rz+=h.wz*e;let y=.25+.5*Math.abs(Math.sin(h.rz))+.35*(1-Math.abs(Math.cos(h.rz)))+.3*Math.abs(Math.sin(h.rx));h.y<y-.2&&h.vy<0&&(h.y=y-.2,h.vy<-3&&(this.spk.burst(o.x+h.x,o.ry+.1,o.z+h.z,this.std?26:9,8,5,o.ry,h.vx,h.vz,.7),this.chunks(l,o.x+h.x,o.ry+.4,o.z+h.z,5,6,o.ry,h.vx*.6,h.vz*.6)),h.vy*=-.3,h.vx*=.62,h.vz*=.62,h.wx*=.5,h.wy*=.6,h.wz*=.5),c.g.position.set(o.x+h.x,o.ry+h.y,o.z+h.z),c.g.rotation.set(h.rx,o.h+h.ry,h.rz),c.dm.uB.value=Math.min(1,h.t*2.4),c.dm.uD.value=1,e>0&&Math.random()<e*(this.std?26:10)&&this.flip.add({gy:o.ry,x:o.x+h.x+tt(-.7,.7),y:o.ry+h.y+.6,z:o.z+h.z+tt(-.9,.9),vx:h.vx*.4,vz:h.vz*.4,vy:tt(2,4.5),L:tt(.7,1.3),s0:1.5,s1:tt(3.4,5),f0:4,f1:34,h:1.25,r:.085,g:.08,b:.077,a:.92,rot:tt(-.8,.8)})}else{c.g.position.set(o.x,o.y+(o.sus||0)*.55,o.z),c.g.rotation.set(o.pitch+v,o.h,-o.roll);let y=1-o.hp/Xe[o.car].hp;c.dm.uD.value+=(Math.max(0,y*1.05-.1)-c.dm.uD.value)*Math.min(1,e*4+.001),c.dm.uB.value=Math.max(0,y-.72)*.9}c.heal=Math.max(0,c.heal-e*1.4),c.paint.u.uH.value=c.heal>0?1:0,c.paint.u.uT.value=1-c.heal,c.blk=Math.max(0,(c.blk||0)-e*3.5),c.sh.uniforms.a.value=.6+c.blk*1.6,c.spin+=o.v*e/d.wr;{let y=c.lv[0].userData.sw;y&&(y.rotation.z+=(o.in.st*1.7-y.rotation.z)*Math.min(1,e*12))}if(c.tl.color.setRGB(1,.03,.025).multiplyScalar(h?.05:o.in.b?5.5:.9),c.S.visible=o.shield>0,c.S.visible){let y=1+c.blk*.14;c.S.scale.set(1.6*y,d.top*.95*y,d.len*.58*y)}let S=u&&!h?1:0,R=o.air?0:o.pitch,T=S/(1+x*.16);i.position.set(o.x,p+.035,o.z),i.rotation.set(R,o.h,0),i.scale.set(3.5*T,1,d.len*1.36*T),i.updateMatrix(),this.dSh.setMatrixAt(l,i.matrix);let b=o.nitro>0||o.bo?c.nit:o.shock>0?Ui.simsek:o.shield>0?Ui.kalkan:null,_=b||c.neon||k1;if(i.scale.set(4.6*S,1,7*S),i.updateMatrix(),this.dUG.setMatrixAt(l,i.matrix),this.dUG.setColorAt(l,this.tc.copy(_).multiplyScalar((b?.34:.24)*(Ft.theme==="sahil"?.6:1)/(1+x*.35))),i.scale.set(15*S,1,26*S*(o.air?.6:1)),i.position.x+=g*14.6,i.position.z+=m*14.6,i.position.y-=Math.sin(R)*14.6-.02,i.rotation.y=o.h+Math.PI,i.rotation.x=-R,i.updateMatrix(),this.dHL.setMatrixAt(l,Ft.theme==="sahil"?this.ze:i.matrix),c.wi.length=0,u){let y=1e9;for(let I of this.views){let A=I.cam.position;y=Math.min(y,(A.x-o.x)**2+(A.z-o.z)**2)}let E=this.wm[c.wm][y<(this.views.length>2?120:380)?0:1];c.g.updateMatrix();for(let I=0;I<4;I++){if(h&&I!==1)continue;let A=I<2,L=I%2?1:-1,N=A?d.wr:d.wrr;r.position.set(L*d.tr[A?0:1],N-(o.air?.09:0),d.wb[A?0:1]),r.rotation.order="YXZ",r.rotation.set(L>0?c.spin%6.283:-c.spin%6.283,(A?-(o.air?0:Math.atan2(o.vl||0,Math.max(7,Math.abs(o.v)))*.85)-o.in.st*(.46-.3*Math.min(1,Math.abs(o.v)/55)):0)+(L>0?0:Math.PI),0),r.scale.setScalar(N),r.updateMatrix(),this.mm.multiplyMatrices(h?c.g.matrix:M,r.matrix),E.count<64&&(E.setMatrixAt(E.count,this.mm),c.wi.push(E,E.count++))}}if(!u||h)return;let w=(y,E,I)=>[o.x-m*y+g*I,o.y+E-I*Math.sin(o.pitch),o.z+g*y+m*I];for(let y of[1,-1]){let E=w(y*d.tl[0],d.tl[1],d.zb-.05);o.in.b&&n.add(E[0],E[1],E[2],.75,.62,.03,.02,0,0),Ft.theme!=="sahil"&&(E=w(y*d.hl[0],d.hl[1],d.hl[2]+.04),n.add(E[0],E[1],E[2],.62,.34,.36,.36,0,0))}if(c.num&&n.add(o.x,o.y+d.top+1.45,o.z,1,c.col.r*1.2+.12,c.col.g*1.2+.12,c.col.b*1.2+.12,.9,15+c.num,0,-2-l),o.lock>=0&&t.cars[o.lock]&&!(o.dead>0)){let y=t.cars[o.lock],E=Math.min(1,o.lockT/.5),I=3.2+(1-E)*4;n.add(y.x,y.y+.8,y.z,I,2.4,E<1?1.6:.25,E<1?.5:.15,0,E<1?5:6,E<1?a*3:0,l)}if(e>0){let y=e*60;if(o.nitro>0||o.bo)for(let A of d.exc?[0]:[1,-1]){let L=c.nit,N=o.nitro>0?1.25:.85,H=w(A*d.ex[0],d.ex[1],Math.min(d.ex[2],d.zb+.12)-.06);for(let D of[0,.5])this.part(H[0]-g*o.v*e*D,H[1],H[2]-m*o.v*e*D,g*o.v*.82,tt(-.2,.5),m*o.v*.82,.1*N,.36*N,.05,L.r*1.5+.25,L.g*1.5+.25,L.b*1.5+.25,0,0);n.add(H[0],H[1],H[2],.55*N,L.r*1.1+.5,L.g*1.1+.5,L.b*1.1+.5,0,0)}let E=!o.air&&(o.drift>.3?Math.min(1,Math.abs(o.vl||0)/9):o.in.b&&o.v>24?.28:Math.abs(o.vl||0)>4.2?.3:0);for(let A of[0,1]){let L=w((A?1:-1)*d.tr[1],.2,d.wb[1]);if(this.skid(l,A,L,o.y+.028,E*.7,g,m),E>.12&&Math.random()<(this.std?.36:.18)*y*Math.min(1,E+.25)){let N=Ft.theme==="sanayi"?.72:.86;this.flip.add({gy:o.y,x:L[0],y:L[1]+.1,z:L[2],vx:g*o.v*.3+tt(-1,1),vz:m*o.v*.3+tt(-1,1),vy:tt(.5,1.7),dr:1.1,L:tt(.8,1.7),s0:.6,s1:tt(2.2,3.9),f0:24,f1:35,h:0,r:N,g:N*.99,b:N*.97,a:.3*E+.03,rot:tt(0,6),vr:tt(-.6,.6)})}}if(o.shock>0&&Math.random()<.7*y){let A=w(tt(-1,1),tt(.3,1.4),tt(-2,2));this.part(A[0],A[1],A[2],g*o.v+tt(-3,3),tt(-2,3),m*o.v+tt(-3,3),.18,1.5,.4,.5,1.4,3,0,4,{rot:tt(0,6)})}let I=o.hp/Xe[o.car].hp;if(I<.45&&Math.random()<(this.std?.3:.14)*y*(1.2-I)){let A=w(tt(-.3,.3),d.hood[1]-.2,d.wb[0]),L=I<.2;this.flip.add({x:A[0],y:A[1],z:A[2],vx:g*o.v*.62,vz:m*o.v*.62,vy:tt(1,2.4),L:tt(.6,1.1),s0:L?.7:.5,s1:tt(1.8,3),f0:L?5:21,f1:35,h:L?1.2:0,r:.15,g:.145,b:.14,a:L?.9:.5,dr:.8,rot:tt(-1,1)})}}}),e>0&&(this.flip.update(e),this.spk.update(e),this.deb.update(e,(o,l)=>{let c=this.wm[o][1];c.count<64&&c.setMatrixAt(c.count++,l)}));for(let o of this.wm)for(let l of o)l.visible=l.count>0,l.count&&(l.instanceMatrix.needsUpdate=!0);for(let o of[this.dSh,this.dUG,this.dHL])o.count=t.cars.length,o.visible=o.count>0,o.instanceMatrix.needsUpdate=!0;this.skD&&(this.skD=0,this.sk.geometry.attributes.position.needsUpdate=this.sk.geometry.attributes.al.needsUpdate=!0);for(let o of this.bl)o.l>0&&(o.l-=e,o.m.visible=o.l>0&&Math.random()<.8);this.wv=this.wv.filter(o=>{let l=t.cars[o.c];return o.r+=44*e,o.r<18&&l}),this.wave.forEach((o,l)=>{let c=this.wv[l];if(o.visible=!!c,c){let f=t.cars[c.c];o.position.set(f.x,f.y+.3,f.z),o.scale.set(c.r,c.r*.42,c.r),o.material.uniforms.a.value=.55*(1-c.r/19)}}),this.dUG.instanceColor&&(this.dUG.instanceColor.needsUpdate=!0);{let o=0,l={};for(let c of t.shots){let f=Ui[c.k],h=this.lp[c.id]||[c.x,c.y,c.z],u=c.x-h[0],d=c.y-h[1],p=c.z-h[2],x=Math.hypot(u,d,p);if(l[c.id]=[c.x,c.y,c.z],c.k==="gudum"){let g=this.ms[o++];g&&(g.visible=!0,g.position.set(c.x,c.y,c.z),x>.05&&g.rotation.set(-Math.atan2(d,Math.hypot(u,p)),Math.atan2(u,p),a*5));let m=x>.05?u/x:0,v=x>.05?p/x:0;if(n.add(c.x-m*.75,c.y,c.z-v*.75,1.5,1.9,1.05,.4,0,0),n.add(c.x-m*.7,c.y,c.z-v*.7,.55,3.4,2.8,1.9,0,0),e>0)for(let M=0;M<(this.std?2:1);M++){let S=M/2;this.flip.add({x:c.x-u*S-m,y:c.y-d*S+tt(-.06,.06),z:c.z-p*S-v,vx:tt(-.5,.5),vy:tt(.1,.7),vz:tt(-.5,.5),L:tt(.55,.95),s0:.4,s1:tt(1.3,2),f0:M?22:7,f1:35,h:M?0:.9,r:.62,g:.61,b:.6,a:.42,rot:tt(0,6)})}}else if(n.add(c.x,c.y,c.z,1.1,f.r*1.5,f.g*1.5,f.b*1.3,0,0),e>0&&x>.1)for(let g=0;g<2;g++)this.spk.add(c.x-u*g*.5,c.y,c.z-p*g*.5,u/e*.25,tt(-.4,.6),p/e*.25,.12,c.y-2,.07,1.5)}for(this.lp=l;o<this.ms.length;o++)this.ms[o].visible=!1}this.mi.forEach((o,l)=>{let c=t.mines[l];if(o.visible=!!c,!c)return;o.position.set(c.x,c.y+.1,c.z);let f=Ui.mayin,h=Math.sin(a*9+c.x)>.1?1:.12;n.add(c.x,c.y+.42,c.z,.7*h+.2,2.6*h,.22*h,.16*h,0,0),n.add(c.x,c.y+.2,c.z,2.6,.26*h,.03*h,.03*h,0,0),n.add(c.x,c.y+1.7,c.z,.95,f.r*.8,f.g*.8,f.b*.8,.35,8+qs.indexOf("mayin"))}),this.domes.forEach((o,l)=>{let c=t.domes[l];if(o.visible=!!c&&!(c.arm>0),c&&c.arm>0&&n.add(c.x,c.y+.5,c.z,9*(1+c.arm),.3,.9,2,0,1),o.visible){if(o.position.set(c.x,c.y,c.z),o.scale.set(4.6,5.2,4.6),e>0&&Math.random()<e*5){let f=tt(0,6.28),h=tt(.6,3.9);this.bolt(c.x+Math.cos(f)*h,c.y,c.z+Math.sin(f)*h,tt(5,9),1)}if(e>0&&Math.random()<.35){let f=Ui.simsek,h=tt(0,6.28);this.part(c.x+Math.cos(h)*3.4,c.y+tt(.3,4),c.z+Math.sin(h)*3.4,0,0,0,.14,3,1.5,f.r*2,f.g*2.4,f.b*2.6,0,4,{rot:tt(0,6)})}n.add(c.x,c.y+.4,c.z,8,.03,.12,.3,0,0)}}),this.domeM.uniforms.a.value=.2+.1*Math.sin(a*17)*Math.sin(a*41);for(let o of this.P){if(o.l-=e,o.l<=0)continue;if(o.vy-=o.gr*e,o.dr){let h=Math.exp(-o.dr*e);o.vx*=h,o.vy*=h,o.vz*=h}o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e;let l=1-o.l/o.L,c=1-l*l,f=o.k===2&&o.a>0&&o.r<1?o.a*c*1.05:c;n.add(o.x,o.y,o.z,D1(o.s0,o.s1,l),o.r*f,o.g*f,o.b*f,o.a*c,o.k,o.rot)}this.P=this.P.filter(o=>o.l>0),this.rings=this.rings.filter(o=>{if(o.l-=e,o.l<=0)return o.m.visible=!1,!1;let l=1-o.l/o.L,c=1-Math.pow(1-l,3);return o.m.scale.set(o.r*c,8*(1-l)+1,o.r*c),o.m.material.uniforms.a.value=(1-l)*2,!0}),n.end()}drawViews(t,e){let n=this.r;n.setScissorTest(!0);for(let i of this.views){let r=Math.round(i.rect[0]*t),a=Math.round(i.rect[1]*e),o=Math.round(i.rect[2]*t),l=Math.round(i.rect[3]*e),c=n.getRenderTarget();if(c?(c.viewport.set(r,a,o,l),c.scissor.set(r,a,o,l),c.scissorTest=!0,n.setRenderTarget(c)):(n.setViewport(r,a,o,l),n.setScissor(r,a,o,l)),i.cam.aspect!==o/l&&(i.cam.aspect=o/l),i.cam.updateProjectionMatrix(),this.world.sky.position.copy(i.cam.position),this.std){let p=this.views.length<=(this.q==="yuksek"?2:1);this.sun.castShadow!==p&&(this.sun.castShadow=p);let x=new W(0,0,-1).applyQuaternion(i.cam.quaternion);x.y=0,x.normalize().multiplyScalar(this.shK*.62);let g=2*this.shK/this.sun.shadow.mapSize.x,m=this.sun.target.position;m.copy(i.cam.position).add(x),m.x=Math.round(m.x/g/8)*g*8,m.y=Math.round(m.y*2)/2,m.z=Math.round(m.z/g/8)*g*8,this.sun.position.copy(m).addScaledVector(this.sd,210),this.sun.target.updateMatrixWorld()}for(let p of this.cars)for(let x of p.lv)for(let g of x.children)g.name==="glass"&&(g.visible=!(i.mode===3&&this.cars[i.own]===p));let f=i.own!==void 0&&this.cars[i.own],h=f&&i.mode===4&&f.g.visible;h&&this.hideCars([i.own],!0);let u=this.views.length>2?8:this.q==="yuksek"?15:10;for(let p of this.cars)p.lod.levels[1].distance=this.q==="dusuk"?f===p&&this.views.length===1?14:7:u;this.sp.m.material.uniforms.me.value=i.own===void 0?-1:i.own,this.lines.visible=(i.sp||0)>.02,this.lines.material.uniforms.a.value=i.sp||0,this.lines.material.uniforms.c.value.set(i.spc||"#ffffff"),this.sp.m.material.uniformsNeedUpdate=!0,n.clear();let d=[];if(i.own!==void 0&&!(i.mode>1)&&!i.back){let p=i.cam.position,x=this.cars[i.own].g,g=i.camH||0,m=Math.sin(g),v=Math.cos(g);this.cars.forEach((M,S)=>{if(S===i.own||!M.g.visible)return;let R=M.g.position.x-p.x,T=M.g.position.z-p.z,b=R*m+T*v,_=Math.abs(-R*v+T*m);b>-4&&b<4.3&&_<2.1&&d.push(S)}),d.length&&this.hideCars(d,!0)}n.render(this.s,i.cam),d.length&&this.hideCars(d,!1),h&&this.hideCars([i.own],!1),c&&(c.scissorTest=!1,c.viewport.set(0,0,t,e),c.scissor.set(0,0,t,e))}n.setScissorTest(!1),n.getRenderTarget()||n.setViewport(0,0,t,e)}hideCars(t,e){let n=this.zero||(this.zero=new be().makeScale(0,0,0)),i=this.sv=this.sv||{};for(let r of t){let a=this.cars[r];a.g.visible=!e;for(let o=0;o<a.wi.length;o+=2){let l=a.wi[o],c=a.wi[o+1],f=r*8+o;e?(i[f]=i[f]||new be,l.getMatrixAt(c,i[f]),l.setMatrixAt(c,n)):l.setMatrixAt(c,i[f]),l.instanceMatrix.needsUpdate=!0}}}draw(t){if(this.views=t,this.cmp){this.r.info.autoReset=!1,this.r.info.reset();let e=this.fin.u,n=t.length===1&&t[0].sp||0;e.b.value=Math.min(1,n*.9),e.vg.value=t.length===1?1:0,e.tm.value=this.time%1,this.cmp.render()}else this.drawViews(this.W,this.H)}},Xu=["Yak\u0131n takip","Uzak takip","Kaput","\u0130\xE7eriden","Tampon"],Ec=class{constructor(){this.cam=new xn(60,1.7,.3,2600),this.h=null,this.sh=0,this.look=new W,this.dip=0,this.dv=0,this.n=0,this.e=new si(0,0,0,"YXZ"),this.pp=new W,this.lk=0}kick(t){this.sh=Math.min(1.2,this.sh+t)}land(t){this.dv-=Math.min(9,t*.45),t>11&&this.kick(Math.min(.5,(t-9)*.045))}update(t,e,n={}){let i=n.mode|0,r=Math.atan2(t.vl||0,Math.max(10,Math.abs(t.v)));(this.h===null||n.snap)&&(this.h=t.h,this.y=t.y,this.v=t.v,this.sd=0,this.nz=0,this.ph=t.h,this.yr=0);let a=t.h-r*.35-this.h;a=Math.atan2(Math.sin(a),Math.cos(a)),this.h+=a*(1-Math.exp(-e*(t.drift>.3?5.5:9)));let o=t.h-this.ph;o=Math.atan2(Math.sin(o),Math.cos(o)),this.ph=t.h,e>0&&(this.yr+=(o/e-this.yr)*(1-Math.exp(-e*5))),this.y+=(t.y-this.y)*(1-Math.exp(-e*(t.air?8:18))),this.v+=(t.v-this.v)*(1-Math.exp(-e*3.5)),this.sh*=Math.exp(-e*6);let l=t.nitro>0?1:t.bo?.6:0;this.nz+=(l-this.nz)*(1-Math.exp(-e*4)),this.dv+=(-120*this.dip-14*this.dv)*e,this.dip+=this.dv*e,this.n+=e*29;let c=Math.min(1.3,Math.max(0,this.v)/62),f=this.sh*this.sh*.42,h=x=>Math.sin(this.n*x)*Math.cos(this.n*x*.73+x)*f,u=n.geo,d=n.back?Math.PI:0,p;if(i<2||!u||t.dead>0){this.wr=(this.wr||0)+((t.dead>0?1:0)-(this.wr||0))*(1-Math.exp(-e*3));let x=i===1,g=u?Math.max(0,u.top-1.35)*.55:0,m=(x?7.9:5.5)+c*.55+this.nz*.45+g*1.6+this.wr*3.2+(u?Math.max(0,-u.zb-2.3)*.8:0),v=(x?2.75:1.95)+g+(t.air?.25:0)+this.wr*1.1,M=this.h+d,S=Math.sin(M),R=Math.cos(M),T=d?0:Math.max(-1.6,Math.min(1.6,-this.yr*2.1));this.cam.position.set(t.x-S*m+h(1.3),this.y+v+this.dip*.4+h(1.7),t.z-R*m+h(1.1)),this.look.set(t.x+S*8-R*T,this.y+(x?.9:1)+this.dip*.2,t.z+R*8+S*T),this.cam.near!==.3&&(this.cam.near=.3),this.cam.up.set(0,1,0),this.cam.lookAt(this.look),f>.01&&this.cam.rotateZ(h(.9)*.05),p=56+c*9+this.nz*7+(n.wide?4:0)}else{let x=i===2?u.hood:i===3?u.eye:u.front;this.e.set(t.pitch*(i===3?.85:1),t.h,-(t.roll||0)*(i===3?.7:1)),this.pp.set(x[0],x[1]+(t.sus||0)*.4+this.dip*.08,d&&i===4?u.back[0]-.1:x[2]).applyEuler(this.e),this.cam.position.set(t.x+this.pp.x+h(1.3)*.4,t.y+this.pp.y+h(1.7)*.4,t.z+this.pp.z+h(1.1)*.4),this.lk+=((d?0:-this.yr*.22-r*.3)-this.lk)*(1-Math.exp(-e*7)),this.e.set(-t.pitch*(i===3?.85:1)-.035,t.h+Math.PI+d+this.lk,(t.roll||0)*(i===3?.6:.85)),this.cam.quaternion.setFromEuler(this.e);let g=i===3?.05:.12;this.cam.near!==g&&(this.cam.near=g),p=(i===3?66:62)+c*8+this.nz*7}this.cam.fov+=(p-this.cam.fov)*(n.snap?1:1-Math.exp(-e*4.5)),this.sp=Math.max(0,c-.9)*.7+this.nz*.7}};function Xp(s,t,e){if(e.c===t.n)e.t==="hit"?s.kick(.4*Math.min(1.6,e.p)):e.t==="boom"?s.kick(1.2):e.t==="land"?s.land(e.p):e.t==="scrape"&&e.p>7&&s.kick(Math.min(.35,e.p*.014));else if((e.t==="boom"||e.t==="burst"&&e.k!=="atis")&&e.x!==void 0){let n=Math.hypot(e.x-t.x,e.z-t.z);n<22&&s.kick(.75*(1-n/22))}}var Rc=class{constructor(){this.cam=new xn(40,1.7,.3,2600),this.t=0,this.mode=0,this.id=0,this.p=new W}update(t,e){this.t-=e;let n=t.cars[this.id];if(this.t<=0||!n||n.dead>0&&this.t<4){this.t=6,this.mode=(this.mode+1)%3;let r=[...t.cars].sort((c,f)=>c.pos-f.pos).filter(c=>!(c.dead>0)),a=r.filter(c=>c.human),o=a.length&&Math.random()<.7?a:r.slice(0,5);n=o[Math.random()*o.length|0]||t.cars[0],this.id=t.cars.indexOf(n);let l=qt(n.s+75,Math.random()<.5?7:-7);this.p.set(l.x,l.y+tt(1.2,5.5),l.z),this.a=tt(-.5,.5)}let i=this.cam;if(this.mode===0){i.position.copy(this.p);let r=Math.hypot(n.x-this.p.x,n.z-this.p.z);i.fov=Math.max(16,Math.min(62,1100/Math.max(10,r))),i.lookAt(n.x,n.y+.8,n.z),r>120&&(this.t=0)}else if(this.mode===1){let r=n.h+Math.PI+this.a;i.position.set(n.x-Math.sin(r)*9,n.y+2.2,n.z-Math.cos(r)*9),i.fov=52,i.lookAt(n.x,n.y+.9,n.z)}else i.position.set(n.x-Math.sin(n.h)*15,n.y+8.5,n.z-Math.cos(n.h)*15),i.fov=56,i.lookAt(n.x+Math.sin(n.h)*10,n.y,n.z+Math.cos(n.h)*10)}},Cc=class{constructor(t){let e=this.r=new za({canvas:t,antialias:!0});e.setPixelRatio(Math.min(2,devicePixelRatio||1)),e.toneMapping=Cr,e.toneMappingExposure=.8,e.shadowMap.enabled=!0,e.shadowMap.type=vs,this.s=new Yi,this.s.background=new Ut("#15171a"),this.s.fog=new ha("#15171a",11,24);let n=Iu(e,xc.sanayi,1024);this.s.environment=Lu(e,n,1).texture,this.s.environmentIntensity=.62;let i=new Sr("#fff1e0",2.6);i.position.set(4,7,3),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16}),i.shadow.bias=-6e-4,i.shadow.radius=5,this.s.add(i),this.cam=new xn(27,1.6,.1,60),this.hlm=new hn({color:"#eef3f8"}),this.tl=new hn({color:"#b3120f"}),this.a=.7,this.g=null;let r=new oe(new Us(26,48),new On({color:"#2a2c2f",roughness:.42,metalness:.1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.s.add(r);let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,20,64,64,64);l.addColorStop(0,"#fff"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,128,128),this.ug=new oe(new Ye(4,6.4),new hn({map:new gi(a),blending:Wn,transparent:!0,depthWrite:!1})),this.ug.rotation.x=-Math.PI/2,this.ug.position.y=.01}set(t){let e=yc(t.car),n=JSON.stringify(t)+e.has0;if(n===this.k)return;if(this.k=n,this.g){this.s.remove(this.g);for(let h of this.ms)h.dispose()}let i=Bu("yuksek",Mn[t.col],t.kap),r=Ja("yuksek",null),a=e.has0?0:1,o=zu(e,a,i,this.hlm,this.tl);this.ms=[i.paint,i.det,i.glass,r];let l=Nu[t.rim|0],c=l<0?e:yc(l);for(let h=0;h<4;h++){let u=new oe(c.wh[a],r),d=h<2,p=h%2?1:-1,x=d?e.wr:e.wrr;u.rotation.order="YXZ",u.position.set(p*e.tr[d?0:1],x,e.wb[d?0:1]),u.scale.setScalar(x),u.rotation.y=(d?.3:0)+(p>0?0:Math.PI),u.castShadow=!0,o.add(u)}let f=Ka[t.neon|0][1];this.ug.visible=!!f,f&&this.ug.material.color.set(f==="oto"?Mn[t.col]:f).multiplyScalar(.4),o.add(this.ug),this.s.add(o),this.g=o}draw(t){let e=this.r.domElement,n=e.clientWidth,i=e.clientHeight;if(!n||!i||!this.g)return;(this.w!==n||this.h!==i)&&(this.w=n,this.h=i,this.r.setSize(n,i,!1),this.cam.aspect=n/i,this.cam.updateProjectionMatrix()),this.a+=t*.35;let r=Math.max(9,13.5/this.cam.aspect);this.cam.position.set(Math.sin(this.a)*r,1.9,Math.cos(this.a)*r),this.cam.lookAt(0,.62,0),this.r.render(this.s,this.cam)}};var Kp=new URLSearchParams(location.search),jp=window.VOLTAJ_AYAR||{},Za=Kp.get("mq"),Yp=Za?[Za]:jp.mqtt||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],zr=new TextEncoder,U1=new TextDecoder,Pc=s=>{let t=zr.encode(s);return[t.length>>8,t.length&255,...t]},Ic=(s,t)=>{let e=t.length,n=[];do{let r=e&127;e>>=7,e&&(r|=128),n.push(r)}while(e);let i=new Uint8Array(1+n.length+t.length);return i[0]=s,i.set(n,1),i.set(t,1+n.length),i},F1=self.crypto&&crypto.subtle,Lc=class{constructor(t){this.q=Promise.resolve(),this.last=0,this.ready=F1?(async()=>{let e=await crypto.subtle.importKey("raw",zr.encode(t),"PBKDF2",!1,["deriveBits"]),n=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:zr.encode("voltaj-v2"),iterations:6e4,hash:"SHA-256"},e,384));this.topic="voltaj/v2/"+[...n.slice(0,16)].map(i=>i.toString(16).padStart(2,"0")).join(""),this.k=await crypto.subtle.importKey("raw",n.slice(16),"AES-GCM",!1,["encrypt","decrypt"])})():Promise.reject(Error("https")),this.ready.catch(()=>{})}seal(t,e,n){t=Object.assign({},t,{_n:this.last=Math.max(this.last+1,Date.now())}),this.q=this.q.then(async()=>{let i=crypto.getRandomValues(new Uint8Array(12)),r=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:i,additionalData:zr.encode(e)},this.k,zr.encode(JSON.stringify(t)))),a=new Uint8Array(12+r.length);a.set(i),a.set(r,12),n(a)}).catch(()=>{})}async open(t,e){if(t.length<29||t.length>6e4)return null;try{return JSON.parse(U1.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12),additionalData:zr.encode(e)},this.k,t.slice(12))))}catch{return null}}},Dc=class{constructor(t,e,n,i){this.url=t,this.topics=e,this.on=n,this.up=i,this.ok=!1,this.dead=!1,this.open()}open(){if(this.dead)return;let t;try{t=this.w=new WebSocket(this.url,"mqtt")}catch{return}t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>t.send(Ic(16,[...Pc("MQTT"),4,2,0,40,...Pc("vj"+Math.random().toString(36).slice(2,12))])),t.onmessage=e=>{let n=new Uint8Array(e.data),i=new Uint8Array(this.buf.length+n.length);i.set(this.buf),i.set(n,this.buf.length),this.buf=i,this.read()},t.onclose=()=>{this.ok=!1,clearInterval(this.pi),this.up&&this.up(!1),this.dead||setTimeout(()=>this.open(),2500)}}read(){for(;;){let t=this.buf;if(t.length<2)return;let e=1,n=0,i=0,r;do{if(e>=t.length)return;r=t[e++],n|=(r&127)<<i,i+=7}while(r&128);if(t.length<e+n)return;let a=t[0]>>4,o=t.slice(e,e+n);if(this.buf=t.slice(e+n),a===2){if(o[1]!==0)continue;let l=[0,1];for(let c of this.topics)l.push(...Pc(c),0);this.w.send(Ic(130,l)),this.pi=setInterval(()=>{try{this.w.send(Ic(192,[]))}catch{}},25e3)}else if(a===9)this.ok=!0,this.up&&this.up(!0);else if(a===3){let l=o[0]<<8|o[1];this.on(o.slice(2+l),this)}}}pub(t,e){if(!this.ok||this.w.readyState!==1)return;let n=Pc(t),i=new Uint8Array(n.length+e.length);i.set(n),i.set(e,n.length),this.w.send(Ic(48,i))}close(){this.dead=!0;try{this.w.close()}catch{}}},Jp={iceServers:jp.ice||[{urls:"stun:stun.l.google.com:19302"}]},Zp=typeof RTCPeerConnection<"u"&&!Kp.has("nortc"),$p=s=>new Promise(t=>{if(s.iceGatheringState==="complete")return t();let e=setTimeout(t,1800);s.addEventListener("icegatheringstatechange",()=>{s.iceGatheringState==="complete"&&(clearTimeout(e),t())})}),kc=class{constructor(t,e){this.h=e,this.c=new Map,this.m=[],this.box=new Lc(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=Yp.map(n=>new Dc(n,[this.T+"/h"],(i,r)=>this.box.open(i,"h").then(a=>a&&this.recv(a,r)),()=>e.status(this.m.filter(i=>i.ok).length)))},()=>e.status(-1)),setInterval(()=>{let n=Date.now();for(let i of this.c.values())i.q=0,i.on&&n-i.last>4500&&(i.on=!1,e.leave(i))},700)}recv(t,e){if(typeof t._i!="string"||t._i.length>24||typeof t._k!="string")return;let n=this.c.get(t._i);if(!n){if(t.t!=="hi"||this.c.size>60)return;n={id:t._i,key:t._k,on:!1,n:0,q:0},this.c.set(t._i,n)}if(!(n.key!==t._k||!(t._n>n.n))){if(n.n=t._n,n.m=e,t.t==="offer")return this.answer(n,t.sdp);this.msg(n,t)}}msg(t,e){if(!(++t.q>140)){if(t.last=Date.now(),e.t==="hi"){if(t.w&&e._w!==t.w){if(this.relay(t,{t:"baska",w:e._w}),t.r)try{t.r.send(JSON.stringify({t:"baska",w:e._w}))}catch{}t.pc&&(t.pc.close(),t.pc=t.r=t.f=null)}t.w=e._w}else if(e._w&&t.w!==e._w)return;if(e.t==="p"){if(this.send(t,{t:"q",k:e.p}),t.on||!t.known)return;t.on=!0,this.h.back(t);return}e.t==="hi"&&(t.on=!0,t.known=!0),this.h.msg(t,e)}}async answer(t,e){if(!(!Zp||typeof e!="string"))try{t.pc&&t.pc.close();let n=t.pc=new RTCPeerConnection(Jp);n.ondatachannel=i=>{let r=i.channel;r.label!=="r"&&r.label!=="f"||(t[r.label]=r,r.onmessage=a=>{try{this.msg(t,JSON.parse(a.data))}catch{}},r.onclose=()=>{t[r.label]===r&&(t[r.label]=null)})},await n.setRemoteDescription({type:"offer",sdp:e}),await n.setLocalDescription(await n.createAnswer()),await $p(n),this.relay(t,{t:"ans",sdp:n.localDescription.sdp})}catch{}}relay(t,e){this.box.seal(e,t.id,n=>t.m&&t.m.pub(this.T+"/p/"+t.id,n))}direct(t){return!!(t.r&&t.r.readyState==="open")}send(t,e,n){let i=n?t.f:t.r;if(i&&i.readyState==="open"){if(n&&i.bufferedAmount>6e4)return;try{i.send(JSON.stringify(e))}catch{}}else n||this.relay(t,e)}},$a=class{constructor(t,e,n,i){this.id=e,this.key=n,this.h=i,this.last=0,this.ping=0,this.m=[],this.n=0,this.w=Math.random().toString(36).slice(2,9),this.box=new Lc(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=Yp.map(r=>new Dc(r,[this.T+"/p/"+e],(a,o)=>this.box.open(a,e).then(l=>{!l||!(l._n>this.n)||(this.n=l._n,!this.use&&l.t!=="q"&&(this.use=o),this.on(l))}),a=>{a&&i.up()}))},()=>i.fail()),this.iv=setInterval(()=>{!this.joined||this.off||(this.k=(this.k||0)+1,this.kt=performance.now(),this.send({t:"p",p:this.k}),Date.now()-this.last>4e3&&(this.use=null,i.lost()))},1e3)}stop(){this.off=!0,clearInterval(this.iv),this.pc&&this.pc.close();for(let t of this.m)t.close()}on(t){if(!this.off){if(this.last=Date.now(),t.t==="q"){t.k===this.k&&(this.ping=performance.now()-this.kt);return}if(t.t==="baska"){t.w!==this.w&&(this.stop(),this.h.other());return}if(t.t==="ans"){this.pc&&this.pc.signalingState==="have-local-offer"&&this.pc.setRemoteDescription({type:"answer",sdp:t.sdp}).catch(()=>{});return}this.h.msg(t)}}get direct(){return!!(this.r&&this.r.readyState==="open")}async rtc(){if(!(!Zp||this.direct||this.busy||this.off)){this.busy=!0;try{this.pc&&this.pc.close();let t=this.pc=new RTCPeerConnection(Jp),e=t.createDataChannel("f",{ordered:!1,maxRetransmits:0}),n=t.createDataChannel("r");e.onmessage=n.onmessage=i=>{try{this.on(JSON.parse(i.data))}catch{}},n.onopen=()=>{this.r=n,this.f=e,this.tries=0,this.h.direct(!0)},n.onclose=()=>{this.r===n&&(this.r=this.f=null,this.h.direct(!1),setTimeout(()=>this.rtc(),1200))},await t.setLocalDescription(await t.createOffer()),await $p(t),this.relay({t:"offer",sdp:t.localDescription.sdp})}catch{}setTimeout(()=>{this.busy=!1,!this.direct&&(this.tries=(this.tries||0)+1)<4&&this.rtc()},7e3)}}relay(t){this.box.seal(Object.assign({},t,{_i:this.id,_k:this.key,_w:this.w}),"h",e=>{if(this.use)this.use.pub(this.T+"/h",e);else for(let n of this.m)n.pub(this.T+"/h",e)})}send(t,e){let n=e?this.f||this.r:this.r;n&&n.readyState==="open"?n.send(JSON.stringify(t.t==="hi"?Object.assign({_w:this.w},t):t)):this.relay(t)}};var Fi=(s,t,e)=>s<t?t:s>e?e:s,Gr=[1100,2e3,3200,4700,6400,8200],Qp=[0,1,2,3,0,0,2,3,3,2,0,1],Nc=[0,15,25,35.5,47,59,96],Uc=class{constructor(){this.on=!0,this.eng=[],this.v={motor:.6,efekt:.8},this.B=null,this.last={}}start(){if(this.x){this.x.resume&&this.x.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-16,this.out.ratio.value=5,this.g=e.createGain(),this.g.gain.value=this.on?.85:0,this.out.connect(this.g),this.g.connect(e.destination),this.mo=e.createGain(),this.fx=e.createGain(),this.mo.connect(this.out),this.fx.connect(this.out),this.vol(),e.resume&&e.resume(),Up().then(n=>{let i=new DataView(n),r=i.getUint32(0,!0),a=i.getUint32(4,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,r))),l=8+r;this.B={};for(let c of o){let f=new Int16Array(n,l+c.o*2,c.n),h=e.createBuffer(1,c.n,a),u=h.getChannelData(0);for(let d=0;d<c.n;d++)u[d]=f[d]/32768;this.B[c.k]=h}}).catch(()=>{})}vol(t,e){t!==void 0&&(this.v.motor=t),e!==void 0&&(this.v.efekt=e),this.x&&(this.mo.gain.value=this.v.motor*this.v.motor*1.5,this.fx.gain.value=this.v.efekt*this.v.efekt*1.35)}mute(t){this.on=!t,this.x&&(this.g.gain.value=t?0:.85)}loop(t,e){let n=this.x,i=n.createBufferSource(),r=n.createGain();return i.buffer=this.B[t],i.loop=!0,r.gain.value=0,i.connect(r),r.connect(e),i.start(0,Math.random()*i.buffer.duration*.9),{s:i,g:r}}play(t,e=1,n=1,i=0,r=0){if(!this.B||!this.B[t]||e<.02)return;let a=this.x,o=a.currentTime;if(this.last[t]&&o-this.last[t]<.045)return;this.last[t]=o;let l=a.createBufferSource(),c=a.createGain();l.buffer=this.B[t],l.playbackRate.value=n*(.96+Math.random()*.08),c.gain.value=Math.min(1,e);let f=l;if(r){let h=a.createBiquadFilter();h.type="lowpass",h.frequency.value=r,f.connect(h),f=h}if(i&&a.createStereoPanner){let h=a.createStereoPanner();h.pan.value=Fi(i,-.8,.8),f.connect(h),f=h}f.connect(c),c.connect(this.fx),l.start()}mk(t){let e=this.x,n=Qp[t.car||0],i=e.createBiquadFilter(),r=e.createGain();return i.type="lowpass",i.frequency.value=900,i.Q.value=.3,r.gain.value=0,i.connect(r),r.connect(this.mo),{t:n,f:i,g:r,L:Gr.map(o=>this.loop("e"+n+"_"+o,i)),sk:this.loop("lastik",this.fx),wi:this.loop("ruzgar",this.fx),ro:this.loop("yol",this.fx),rpm:1100,gear:1,cut:0,ld:0}}kill(t){for(let e of[...t.L,t.sk,t.wi,t.ro]){try{e.s.stop()}catch{}e.g.disconnect()}t.g.disconnect()}engines(t){if(!this.x||!this.B)return;let e=this.x.currentTime,n=Fi(e-(this.te||e),0,.1);for(this.te=e;this.eng.length>t.length;)this.kill(this.eng.pop());t.forEach((i,r)=>{let a=this.eng[r];(!a||a.t!==Qp[i.car||0])&&(a&&this.kill(a),a=this.eng[r]=this.mk(i));let o=1/Math.sqrt(t.length),l=Math.max(0,Math.abs(i.v)),c=i.dead>0||i.dead===8,f=a.t===3?8300:a.t===0?7400:6300;!c&&!i.air&&(l>Nc[a.gear]*1&&a.gear<6?(a.gear++,a.cut=.13,this.play("vites",.16*o)):a.gear>1&&l<Nc[a.gear-1]*.86&&a.gear--);let h=Nc[a.gear-1]*.52,u=Fi((l-h)/(Nc[a.gear]-h),0,1),d=(i.in&&i.in.g||i.bo||i.nitro>0)&&!(i.in&&i.in.b&&!(i.drift>.3))?1:0,p=1050+(f-1050)*(.24+.76*u)*(a.gear===1?Fi(l/7+.3,.3,1):1);i.air&&d&&(p=f*.97),i.drift>.3&&(p=Math.min(f,p*1.08)),l<1.5&&(p=d?2600:1050),a.cut=Math.max(0,a.cut-n),a.rpm+=(p-a.rpm)*(1-Math.exp(-n*(a.cut>0?22:10))),a.ld+=((a.cut>0?.15:d?1:.28)-a.ld)*(1-Math.exp(-n*14));let x=Fi(a.rpm,900,9e3),g=0;for(;g<4&&x>Gr[g+1];)g++;let m=Fi((x-Gr[g])/(Gr[g+1]-Gr[g]),0,1);a.L.forEach((M,S)=>{M.s.playbackRate.setTargetAtTime(Fi(x/Gr[S],.45,2.2),e,.02),M.g.gain.setTargetAtTime(S===g?Math.cos(m*1.5708):S===g+1?Math.sin(m*1.5708):0,e,.03)}),a.f.frequency.setTargetAtTime((520+x*.36)*(.55+.75*a.ld),e,.04),a.g.gain.setTargetAtTime(c?0:(.13+.27*a.ld+.06*x/8e3)*o*(i.car===8?.3:1),e,.05);let v=i.drift>.3&&!i.air?Fi(Math.abs(i.vl||0)/17,0,1):i.in&&i.in.b&&l>18&&!i.air?.35:!i.air&&Math.abs(i.vl||0)>3.4?.16:0;a.sk.g.gain.setTargetAtTime(c?0:v*.17*o,e,.07),a.sk.s.playbackRate.setTargetAtTime(.82+v*.16+l/600,e,.08),a.wi.g.gain.setTargetAtTime(c?0:Math.pow(l/65,2)*.13*o*(i.bo||i.nitro>0?1.5:1),e,.1),a.wi.s.playbackRate.setTargetAtTime(.7+l/110,e,.1),a.ro.g.gain.setTargetAtTime(c||i.air?0:Fi(l/60,0,1)*.13*o,e,.05),a.ro.s.playbackRate.setTargetAtTime(.6+l/90,e,.1)})}events(t,e){if(!this.x||!this.B)return;let n=0;for(let i of t){let r=e(i),a=(l,c,f,h)=>this.play(l,c*r*r,f,0,h||(r<.55?1400+r*5e3:0)),o=r>.9;if(i.t==="beep"?this.play("say",.5):i.t==="go"&&this.play("basla",.6),i.t==="kill"&&o&&this.play("al",.5,.7),!(r<.12))switch(i.t){case"boom":a("patla",1),a("patla2",.55,.62),this.play("carp",.5*r*r,.7,0,r<.55?1800:0),setTimeout(()=>{a("kirik",.32,.9),a("carp2",.35,.75)},190),setTimeout(()=>a("carp",.3,.62),620);break;case"burst":i.k==="varil"?a("varil",.9):i.k==="atis"?a("carp2",.4,1.3):a("patla2",.8);break;case"wave":a("dalga",.7);break;case"hit":a(i.p>1.2?"carp":"carp2",.6,i.p>1.2?.85:1),i.p>1.2&&a("kirik",.22,1.1);break;case"scrape":n++<2&&(i.p>9?(a("carp",Math.min(.7,i.p*.03),1.05-Math.min(.35,i.p*.012)),i.p>16&&a("kirik",Math.min(.3,i.p*.011),1.05),a("surt",Math.min(.3,i.p*.014),.8)):a("surt",Math.min(.28,.05+i.p*.02)));break;case"pick":o&&this.play("al",.35);break;case"use":({nitro:()=>a("nitro",.65),gudum:()=>a("fuze",.6),atis:()=>a("atis",.5),kalkan:()=>a("kalkan",.45),tamir:()=>a("tamir",.45),mayin:()=>a("mayin",.5),simsek:()=>a("mayin",.3)}[i.k]||(()=>{}))();break;case"bolt":a("simsek",.75);break;case"zap":a("carp2",.4,1.4);break;case"block":a("kalkan",.4,1.3);break;case"sbreak":i.q||a("kirik",.55);break;case"land":i.p>4&&a("inis",Math.min(.6,i.p*.035));break;case"fall":a("patla2",.5,.6);break;case"near":case"dodge":o&&this.play("gec",.5);break;case"jumpok":break;case"lock":o&&this.play("kilit",.4);break;case"lap":o&&this.play("tur",.4);break;case"fin":o&&this.play("bitis",.6);break;case"cyc":o&&this.play("kilit",.22,1.3)}}}alarm(t){if(!this.x||!this.B)return;let e=this.x.currentTime;t<150&&e>(this.al||0)&&(this.al=e+Fi(t/110,.16,.7),this.play("uyari",.3,t<30?1.25:1))}ambient(t,e){if(!this.x||!this.B)return;let n=this.x.currentTime;if(!this.am){this.am={};for(let i of["deniz","sehir"])this.am[i]=this.loop(i,this.fx)}this.am.deniz.g.gain.setTargetAtTime(t==="sahil"?.09*e:0,n,.8),this.am.sehir.g.gain.setTargetAtTime(t==="sahil"?0:.07*e,n,.8)}};var _t=(s,t,...e)=>{let n=document.createElement(s);t&&(n.className=t);for(let i of e)i!=null&&n.append(i);return n},Ue=(s,t)=>{t=String(t),s._v!==t&&(s._v=t,s.textContent=t)},Oc=s=>(s=Math.max(0,s),Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0")+"."+Math.floor(s*10%10)),Qa=class{constructor(t=300){let e=1e9,n=-1e9,i=1e9,r=-1e9;for(let d=0;d<le;d++)e=Math.min(e,We[d]),n=Math.max(n,We[d]),i=Math.min(i,qe[d]),r=Math.max(r,qe[d]);e-=20,n+=20,i-=20,r+=20,this.x0=e,this.z0=i,this.c=_t("canvas","map");let a=this.k=(t-28)/(n-e);this.c.width=t,this.c.height=Math.round((r-i)*a+28);let o=this.b=document.createElement("canvas");o.width=t,o.height=this.c.height;let l=o.getContext("2d");l.lineJoin="round";let c=()=>{l.beginPath();for(let d=0;d<=le;d+=4){let[p,x]=this.p(We[d%le],qe[d%le]);d?l.lineTo(p,x):l.moveTo(p,x)}l.closePath()};c(),l.strokeStyle="rgba(14,16,18,.7)",l.lineWidth=12,l.stroke(),c(),l.strokeStyle="#eceef0",l.lineWidth=5,l.stroke(),l.lineWidth=3,l.strokeStyle="#e3bb4f",l.beginPath();let f=0;for(let d=0;d<le;d+=2){let p=Gn[d];if(p!==p||Math.abs(p)<9){f=0;continue}let[x,g]=this.p(We[d]-_n[d]*p,qe[d]+yn[d]*p);f++?l.lineTo(x,g):l.moveTo(x,g)}l.stroke();let[h,u]=this.p(We[0],qe[0]);l.fillStyle="#c8371f",l.fillRect(h-2.5,u-10,5,20)}p(t,e){return[this.c.width-14-(t-this.x0)*this.k,this.c.height-14-(e-this.z0)*this.k]}draw(t,e){let n=this.c.getContext("2d");n.clearRect(0,0,this.c.width,this.c.height),n.drawImage(this.b,0,0);let i=(r,a,o)=>{let[l,c]=this.p(r.x,r.z);n.beginPath(),n.arc(l,c,a,0,7),n.fillStyle=o,n.fill()};for(let r of t)r!==e&&!r.human&&i(r,4.5,Mn[r.col]);for(let r of t)r!==e&&r.human&&(i(r,8,"#fff"),i(r,6,Mn[r.col]));e&&(i(e,10,"#fff"),i(e,7,Mn[e.col]))}},Fc=class{constructor(t={}){let e=this.e={};e.pos=_t("b"),e.of=_t("i"),e.lap=_t("span"),e.time=_t("span"),e.sp=_t("b"),e.hp=_t("i"),e.bo=_t("i"),e.pts=_t("em"),e.sl=[0,1,2].map(()=>_t("div","slot")),e.sl.forEach(n=>{n.im=_t("img"),n.n=_t("u"),n.append(n.im,n.n)}),e.msg=_t("div","msg"),e.warn=_t("div","warn"),e.fl=_t("div","flash"),e.feed=_t("div","feed"),e.hit=_t("div","hitm"),this.map=new Qa(t.map||300),this.el=_t("div","hud",e.fl,_t("div","place",e.pos,e.of),_t("div","laps",e.lap,e.time,e.pts),_t("div","slots",...e.sl),_t("div","spd",_t("div","hpb",e.hp),_t("div","hpb bob",e.bo),_t("div","kmh",e.sp,_t("small","","km/s"))),_t("div","mapw",this.map.c),e.feed,e.hit,e.warn,e.msg,t.name?_t("div","who",t.name):null),t.name&&(this.el.querySelector(".who").style.borderColor=t.col),this.k=0}say(t,e,n=1.4){let i=this.e.msg;i.textContent=t,i.style.color=e||"#fff",i.className="msg",i.offsetWidth,i.className="msg on",this.mt=performance.now()+n*1e3}flash(t){let e=this.e.fl;e.style.boxShadow=`inset 0 0 5em ${t}`,e.className="flash",e.offsetWidth,e.className="flash on"}feed(t,e,n){let i=this.e.feed,r=i.firstChild;if(r&&r._t===t&&performance.now()-r._a<1500){r._n++,r._p+=e,r.lastChild.textContent=(r._n>1?" \xD7"+r._n:"")+(r._p?"  +"+r._p:""),r._a=performance.now();return}let a=_t("div","",_t("b","",t),_t("span","",e?"  +"+e:""));for(a._t=t,a._n=1,a._p=e,a._a=performance.now(),a.style.color=n||"#fff",i.insertBefore(a,i.firstChild);i.children.length>3;)i.removeChild(i.lastChild)}upd(t,e,n){let i=this.e;Ue(i.pos,t.pos),Ue(i.of,"/"+n),Ue(i.lap,t.done?"B\u0130TT\u0130":"TUR "+Math.min(e.laps,Math.max(1,t.lap+1))+"/"+e.laps),Ue(i.time,Oc(typeof t.done=="number"&&t.done>1?t.done:e.t)),Ue(i.sp,Math.round(Math.abs(t.v)*3.6)),Ue(i.pts,t.pts+" puan");let r=Math.round(100*Math.max(0,t.hp/Xe[t.car].hp));i.hp._w!==r&&(i.hp._w=r,i.hp.style.width=r+"%",i.hp.style.background=r<30?"#c9382c":r<60?"#dba04a":"#8fd6a5");let a=Math.round(t.boost);i.bo._w!==a&&(i.bo._w=a,i.bo.style.width=a+"%");let o=t.bo?"#fff":"#58a6cf";i.bo._c!==o&&(i.bo._c=o,i.bo.style.background=o),(t.slots||[]).concat([null,null,null]).slice(0,3).forEach((h,u)=>{let d=i.sl[u],p=h?h.t+h.n:"";d._k!==p&&(d._k=p,d.className="slot"+(h?" on":""),h?(d.im.src=qp(h.t),d.style.color=ti[h.t].col,d.n.textContent=h.t==="atis"?h.n:""):d.n.textContent="")});let l=t.warn?"G\xDCD\xDCM "+Math.round(t.warnD)+" m \xB7 KA\xC7":t.mineD<45?"MAYIN "+Math.round(t.mineD)+" m":"",c=l?"warn on"+(t.warn?"":" my"):"warn";i.warn.className!==c&&(i.warn.className=c),l&&Ue(i.warn,l),this.mt&&performance.now()>this.mt&&(this.mt=0,i.msg.className="msg");let f=i.feed;for(let h of[...f.children])performance.now()-h._a>1900&&f.removeChild(h);this.k++%4===0&&this.map.draw(e.cars,t)}ev(t,e,n){for(let i of t){if(i.t==="beep"?this.say(i.n,"#fff",.9):i.t==="go"&&this.say("BAS GAZA!","#8fd6a5",1.2),i.t==="hit"&&i.o===e.n){let r=this.e.hit;r.className="hitm",r.offsetWidth,r.className="hitm on"}i.c===e.n&&(i.t==="lap"?this.say(i.n>=n?"SON TUR":"TUR "+i.n,"#fff"):i.t==="fin"?this.say(e.pos+". B\u0130T\u0130RD\u0130N","#e3bb4f",5):i.t==="hit"?this.flash("#c22f26"):i.t==="boom"?this.say("PAR\xC7ALANDIN","#e0604a",1.8):i.t==="fall"?this.say("D\xDC\u015ET\xDCN","#e0604a",1.4):i.t==="kill"?this.feed("Rakip par\xE7aland\u0131",300,"#e0935a"):i.t==="block"?this.flash("#8fcfe0"):i.t==="sbreak"&&!i.q?this.feed("Kalkan k\u0131r\u0131ld\u0131",0,"#8fcfe0"):i.t==="near"?this.feed("Yak\u0131n ge\xE7i\u015F",i.n,"#e3bb4f"):i.t==="drift"?this.feed("Drift",i.n,"#d9c7a0"):i.t==="jumpok"?this.feed(i.k?"Temiz ini\u015F":"U\xE7u\u015F",i.n,"#a9cbd8"):i.t==="dodge"&&this.feed("G\xFCd\xFCmden ka\xE7t\u0131n",100,"#8fd6a5"))}}};var O1=[["H\u0131z",s=>(s.top-58)/10],["\u0130vme",s=>(s.acc-19)/15],["Yol tutu\u015F",s=>(s.grip-36)/23],["Z\u0131rh",s=>s.hp/330],["Drift",s=>s.dr/1.65]],Bc=class{constructor(t,e,n,i){this.o=e,this.xp=n,this.on=i;let r=this.cv=_t("canvas","gcv");r.setAttribute("aria-label","Se\xE7ili ara\xE7"),this.nm=_t("b","gn"),this.tg=_t("span","gt"),this.kl=_t("p","gk");let a=(c,f,h)=>{let u=_t("button","",c);return u.type="button",u.setAttribute("aria-label",h),u.onclick=f,u};this.cm=_t("div","gst"),this.list=_t("div","gl",...Xe.map((c,f)=>{let h=_t("button","gc",_t("b","",c.name),_t("span","",c.tag));return h.type="button",h.onclick=()=>this.pick(f),h}));let o=(c,f,h)=>_t("div","gr",_t("small","",h),_t("div","gsw",...f.map((u,d)=>{let p=_t("button");return p.type="button",p._k=c,p._i=d,p.style.background=u==="oto"?"linear-gradient(135deg,#a3161c,#12427e)":u||"#3a4046",p.setAttribute("aria-label",h+" "+(d+1)),p.onclick=()=>{this.o[c]=d,this.draw(1)},p}))),l=(c,f,h)=>{let u=_t("b"),d=_t("div","gr gop",_t("small","",h),_t("div","",a("\u2039",()=>p(-1),"\xD6nceki "+h),u,a("\u203A",()=>p(1),"Sonraki "+h))),p=x=>{this.o[c]=(this.o[c]+x+f.length)%f.length,this.draw(1)};return d._u=()=>{u.textContent=f[this.o[c]]},d};this.ops=[l("kap",Rp,"Kaplama"),l("rim",Ep,"Jant")],this.sws=[o("col",Mn.slice(0,10),"Renk"),o("neon",Ka.map(c=>c[1]),"Neon"),o("nit",uc.map(c=>c[1]),"Nitro")],t.replaceChildren(_t("div","gv",r,_t("div","gh",this.nm,this.tg),a("\u2039",()=>this.nav(-1),"\xD6nceki ara\xE7"),a("\u203A",()=>this.nav(1),"Sonraki ara\xE7")),this.kl,this.cm,this.list,...this.sws,...this.ops),t.querySelectorAll(".gv>button")[0].className="gp",t.querySelectorAll(".gv>button")[1].className="gp r",this.see=e.car,this.draw()}open(t){return this.xp()>=Xe[t].xp}nav(t){this.pick((this.see+t+Xe.length)%Xe.length)}pick(t){this.see=t,this.open(t)?(this.o.car=t,this.draw(1)):this.draw()}draw(t){let e=Xe[this.see],n=Xe[this.o.car],i=this.open(this.see);this.nm.textContent=e.name,this.tg.textContent=e.tag,this.kl.textContent=i?"":`Kilitli: ${e.xp.toLocaleString("tr")} puanda a\xE7\u0131l\u0131r. \u015Eu an ${this.xp().toLocaleString("tr")} puan\u0131n var.`,this.cm.replaceChildren(...O1.map(([r,a])=>{let o=Math.max(.04,Math.min(1,a(e))),l=Math.max(.04,Math.min(1,a(n))),c=_t("u"),f=_t("i");return c.style.width=o*100+"%",f.style.left=l*100+"%",_t("div","",_t("small","",r),_t("p","",c,this.see!==this.o.car?f:null))})),[...this.list.children].forEach((r,a)=>{r.className="gc"+(a===this.see?" on":"")+(this.open(a)?"":" kl")});for(let r of this.sws)for(let a of r.lastChild.children)a.classList.toggle("on",this.o[a._k]===a._i);for(let r of this.ops)r._u();t===1&&this.on(this.o)}async start(){if(this.raf||this.go)return;this.go=1;try{if(await mc(!1),!this.go)return;this.sr||(this.sr=new Cc(this.cv)),mc(!0).catch(()=>{})}catch{this.cv.style.display="none",this.go=0;return}if(this.go=0,this.raf)return;let t=performance.now(),e=n=>{this.raf=requestAnimationFrame(e),this.sr.set({...this.o,car:this.see}),this.sr.draw(Math.min(.1,(n-t)/1e3)),t=n};this.raf=requestAnimationFrame(e)}stop(){this.go=0,cancelAnimationFrame(this.raf),this.raf=0}},Oi=s=>({car:Math.max(0,Math.min(Xe.length-1,s.car|0)),col:Math.max(0,Math.min(9,s.col|0)),rim:Math.max(0,Math.min(3,s.rim|0)),neon:Math.max(0,Math.min(6,s.neon|0)),kap:Math.max(0,Math.min(5,s.kap|0)),nit:Math.max(0,Math.min(3,s.nit|0))});var Ot=s=>document.getElementById(s),no=new URLSearchParams(location.search),jr=!!window.VOLTAJ_ONIZLEME,B1=/Tizen|Web0S|webOS|SMART-TV|SmartTV|Android TV|BRAVIA|AFT|VIDAA|Hisense|CrKey|GoogleTV|NetCast|HbbTV/i.test(navigator.userAgent),z1=/iPhone|iPad|Android.*Mobile/i.test(navigator.userAgent),Vn={get(s){try{return localStorage.getItem("voltaj."+s)}catch{return null}},set(s,t){try{localStorage.setItem("voltaj."+s,t)}catch{}}},Hc="ABCDEFGHJKLMNPRSTUVYZ23456789",Un="";try{Un=sessionStorage.getItem("voltaj.oda")||""}catch{}if(Un.length!==6){Un="";let s=new Uint32Array(6);(self.crypto||{getRandomValues:t=>{for(let e=0;e<6;e++)t[e]=Math.random()*1e9}}).getRandomValues(s);for(let t of s)Un+=Hc[t%Hc.length];try{sessionStorage.setItem("voltaj.oda",Un)}catch{}}var Zt={pist:Math.max(0,Math.min(2,+(no.get("pist")||Vn.get("pist")||0)))|0,bots:8,diff:"orta",laps:3,gfx:no.get("gfx")||Vn.get("gfx")||"oto"},af=()=>Vn.get("autoq")||(B1||z1?"orta":"yuksek"),gn,Wr,ss=1,me=[],ke=null,Se="lobi",rs=[],zi=[],js=[],As=new Rc,mn=new Uc,ef=0,pn={},nf=0,Ku=0,ju=0,Vc=[],Gi=0,Xn=[],sf=!1,ee=null,sn=[];window.V={get aud(){return mn},get sim(){return ke},get players(){return me},get mode(){return Se},cfg:Zt,get world(){return gn},get scale(){return ss},get quality(){return Wr},get G(){return ee},get tvs(){return sn},get views(){return rs}};function ro(){let s=Zt.gfx==="oto"?af():Zt.gfx;if(gn&&s===Wr)return;Wr=s;let t=Ot("c"),e=_t("canvas");if(e.id="c",t.replaceWith(e),gn)try{gn.r.dispose(),gn.r.forceContextLoss()}catch{}ss=s==="yuksek"?1:s==="orta"?.85:.7;try{gn=new Ac(e,s)}catch(n){throw Ot("hata").style.display="flex",n}Wc()}function Wc(){let s=Math.min(devicePixelRatio||1,2),t=innerWidth*s,e=innerHeight*s,n=Math.min(1,1920/t,1080/e);gn&&gn.resize(t*n,e*n,ss),zi.forEach(i=>of(i))}addEventListener("resize",Wc);var of=s=>{let t=s.r;s.el.style.left=t[0]*100+"%",s.el.style.bottom=t[1]*100+"%",s.el.style.width=t[2]*100+"%",s.el.style.height=t[3]*100+"%",s.el.style.fontSize=Math.min(innerHeight*t[3],innerWidth*t[2]*.62)*(t[2]*t[3]<.3?.031:t[2]*t[3]<.6?.0285:.0245)+"px"},tm=()=>new URL("kol.html",location.href.split(/[?#]/)[0]).href+(Za?"?mq="+encodeURIComponent(Za)+(no.has("nortc")?"&nortc":""):"")+"#"+(ee&&ee.n?ee.room+"."+ee.n:Un);function qc(){if(jr)return;let s=Rf(0,"M");s.addData(tm()),s.make();let t=s.getModuleCount(),e=Ot("qr"),n=8;e.width=e.height=(t+4)*n;let i=e.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,e.width,e.height),i.fillStyle="#05060f";for(let r=0;r<t;r++)for(let a=0;a<t;a++)s.isDark(r,a)&&i.fillRect((a+2)*n,(r+2)*n,n,n);Ot("kod").textContent=ee?ee.room:Un,Ot("adres").textContent=tm().replace(/^https?:\/\//,"").replace(/[?#].*/,"")}var cm=()=>{for(let s=0;s<10;s++)if(!me.some(t=>t.col===s))return s;return 0},Es=()=>me.filter(s=>s.on),G1=s=>s===0||sn.some(t=>t.n===s&&t.c.on),Ys=s=>Es().filter(t=>t.tv===s),hm=s=>!!s.c&&(s.tv<0||!!s.ph||!G1(s.tv)||Ys(s.tv).length>4),io=()=>12-Math.max(1,Es().length),Yu=s=>s>4?"yay\u0131n g\xF6r\xFCnt\xFCs\xFC, herkes arabas\u0131n\u0131 telefonunda g\xF6r\xFCr":s===4||s===3?"d\xF6rde b\xF6l\xFCn\xFCr":s===2?"ikiye b\xF6l\xFCn\xFCr":s?"tam ekran":"yay\u0131n g\xF6r\xFCnt\xFCs\xFC";function em(s,t){let e=s.some(n=>n[4]!==0);Ot("liste").replaceChildren(...s.map(n=>{let i=_t("i");return i.style.background=Mn[n[2]],_t("li",n[3]?"":"kop",i,_t("b","",n[0]),_t("span","",Xe[n[1]].name+(n[4]<0?" \xB7 telefon":e?" \xB7 TV "+(n[4]+1):"")))}));for(let n=s.length;n<t;n++)Ot("liste").append(_t("li","bos",_t("i"),_t("span","","Bo\u015F yer")))}var um=()=>me.map(s=>[s.name,s.car,s.col,s.on?1:0,s.tv]);function nm(s,t){Ue(Ot("v-bot"),t),Ue(Ot("v-zor"),{kolay:"Kolay",orta:"Orta",zor:"Zor"}[s.diff]),Ue(Ot("v-tur"),s.laps);for(let e in li)document.querySelectorAll("[data-v="+e+"]").forEach(n=>Ue(n,li[e]?li[e]*10+"%":"Kapal\u0131"));Ue(Ot("v-pist"),Va[s.pist].name),Ue(Ot("pistb"),Va[s.pist].info),Ue(Ot("v-gfx"),{oto:"Otomatik",yuksek:"Y\xFCksek",orta:"Orta",dusuk:"D\xFC\u015F\xFCk"}[Zt.gfx])}function Nn(){for(let e of me)e.car===void 0&&(e.car=0);if(ee){nm(Zt,Zt.bots),em(ee.pl||[],4);let e=(ee.pl||[]).filter(n=>n[3]&&n[4]===ee.n).length;Ue(Ot("say"),ee.n?"TV "+(ee.n+1):"Ba\u011Flan\u0131yor"),Ue(Ot("duzen"),ee.n?"Bu TV: "+(e?e+" oyuncu, "+Yu(e):"hen\xFCz oyuncu yok. Bu ekrandaki QR ile kat\u0131lan burada g\xF6r\xFCn\xFCr")+". Yar\u0131\u015F\u0131 ilk kat\u0131lan oyuncu ba\u015Flat\u0131r.":"Ana TV aran\u0131yor\u2026");return}em(um(),Math.min(10,Math.max(4,me.length+1))),Ue(Ot("say"),me.length?me.length+" oyuncu haz\u0131r":jr?"Klavyeyle kat\u0131l":"Oyuncu bekleniyor"),nm(Zt,Math.min(Zt.bots,io())),Ot("basla").disabled=!Es().length;let s=sn.filter(e=>e.c.on),t=Ys(0).length;Ue(Ot("duzen"),s.length?[0,...s.map(e=>e.n)].map(e=>"TV "+(e+1)+": "+Yu(Ys(e).length)).join(" \xB7 "):t>1?"Ekran "+Yu(t):""),Ot("klv").textContent=me.some(e=>e.id==="kb")?"Klavyeden ayr\u0131l":"Klavyeyle kat\u0131l",lf()}function lf(){if(!Pe||ee)return;let s=me.find(n=>n.on&&n.c),t={pist:Zt.pist,bots:Math.min(Zt.bots,io()),diff:Zt.diff,laps:Zt.laps},e=[0,...sn.filter(n=>n.c.on).map(n=>n.n)];for(let n of me)n.c&&n.on&&Pe.send(n.c,{t:"lob",me:{n:me.indexOf(n)+1,name:n.name,tv:n.tv,ph:n.ph?1:0,...Oi(n)},cap:n===s,mode:Se,cfg:t,tvs:e,pl:me.map(i=>[i.name,i.car,i.col,i.on?1:0])});for(let n of sn)n.c.on&&Pe.send(n.c,{t:"tlob",n:n.n,mode:Se,cfg:t,pl:um()})}var li={};for(let s of["motor","efekt"]){let t=Vn.get("ses."+s);li[s]=t===null?s==="motor"?6:8:+t}mn.vol(li.motor/10,li.efekt/10);function fm(s,t){if(li[s]!==void 0&&(li[s]=Math.max(0,Math.min(10,li[s]+t)),Vn.set("ses."+s,li[s]),mn.vol(li.motor/10,li.efekt/10)),s==="bot"&&(Zt.bots=Math.max(0,Math.min(io(),Math.min(Zt.bots,io())+t))),s==="zor"){let e=["kolay","orta","zor"];Zt.diff=e[(e.indexOf(Zt.diff)+t+3)%3]}if(s==="pist"&&(Zt.pist=(Zt.pist+t+3)%3,Vn.set("pist",Zt.pist),Se==="lobi"&&so()),s==="tur"&&(Zt.laps=Math.max(1,Math.min(9,Zt.laps+t))),s==="gfx"){let e=["oto","yuksek","orta","dusuk"];Zt.gfx=e[(e.indexOf(Zt.gfx)+t+4)%4],Vn.set("gfx",Zt.gfx),Vn.set("autoq",""),Pu(Zt.gfx==="oto"?af():Zt.gfx).then(()=>{Se==="lobi"&&(ro(),so(),Nn())})}Nn()}document.querySelectorAll("[data-s]").forEach(s=>s.onclick=()=>{mn.start();let[t,e]=s.dataset.s.split(",");fm(t,+e)});Ot("klv").onclick=()=>{mn.start();let s=me.findIndex(t=>t.id==="kb");s>=0?me.splice(s,1):me.length<10&&dm(),Nn()};var qr;try{qr=Oi(JSON.parse(Vn.get("kb")||'{"col":1}'))}catch{qr=Oi({col:1})}var cf=()=>+(Vn.get("xp")||0);function dm(){let s=me.find(t=>t.id==="kb");return s||(Xe[qr.car].xp>cf()&&(qr.car=0),s={id:"kb",name:"Klavye",on:!0,tv:0,in:{st:0,g:0,b:0,n:0},...qr},me.some(t=>t.col===s.col)&&(s.col=cm()),me.push(s)),s}var to=null;Ot("kbcar").onclick=()=>{if(mn.start(),me.length>=10&&!me.some(t=>t.id==="kb"))return;let s=dm();to=new Bc(Ot("garaj-i"),qr=Oi(s),cf,t=>{let e=me.find(n=>n.id==="kb");if(e){let n=e.col;Object.assign(e,Oi(t)),me.some(i=>i!==e&&i.col===e.col)&&(e.col=t.col=n,to.draw()),Vn.set("kb",JSON.stringify(Oi(e)))}Nn()}),document.body.classList.add("garajda"),to.start(),Nn()};Ot("garaj-k").onclick=()=>{document.body.classList.remove("garajda"),to&&to.stop(),Ot("basla").focus()};Ot("basla").onclick=()=>{mn.start(),ff()};Ot("ses").onclick=()=>{mn.start(),mn.mute(mn.on),Ot("ses").textContent=mn.on?"Ses a\xE7\u0131k":"Ses kapal\u0131"};Ot("tam").onclick=()=>{let s=document,t=s.documentElement;try{s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}catch{}};Ot("tekrar").onclick=()=>ff();Ot("lobiye").onclick=()=>Kr();Ot("devam").onclick=()=>jc(!1);Ot("cik").onclick=()=>{jc(!1),Kr()};var zc=0,Kc=!1;function jc(s){Kc=s,Ot("dur").classList.toggle("on",s),s&&Ot("devam").focus()}function so(){ke=new Xa([],{bots:10,diff:"orta",laps:99,track:Zt.pist}),gn.load(Zt.pist);for(let s=0;s<300;s++)ke.step(1/30);ke.ev=[],gn.setCars(ke.cars),rs=[{cam:As.cam,rect:[0,0,1,1]}],As.t=0}function Kr(){Se="lobi",document.body.className="lobi"+(ee?" uye":""),Ot("huds").replaceChildren(),zi=[],me=me.filter(s=>s.on),Xn=[],Zt.gfx==="oto"&&ro(),so(),Nn(),Ot("basla").focus()}var im={1:[[0,0,1,1]],2:[[0,.5,1,.5],[0,0,1,.5]],3:[[0,.5,.5,.5],[.5,.5,.5,.5],[0,0,.5,.5]],4:[[0,.5,.5,.5],[.5,.5,.5,.5],[0,0,.5,.5],[.5,0,.5,.5]]};function hf(s){sf=s.length>4,Xn=sf?[]:s;let t=Xn.length;Ot("huds").replaceChildren(),zi=[],js=[],rs=[],Bi=null,Xn.forEach((e,n)=>{let i=new Fc({name:t>1?e.name:null,col:Mn[e.col],map:t>1?230:300});i.r=im[t][n],Ot("huds").append(i.el),zi.push(i),of(i);let r=new Ec;js.push({ch:r,p:e});let a={cam:r.cam,rect:im[t][n],own:e.sc.n};rs.push(a),r.vw=a}),t===3&&(rs.push({cam:As.cam,rect:[.5,0,.5,.5]}),sm([.5,0,.5,.5],!0)),t||(rs.push({cam:As.cam,rect:[0,0,1,1]}),sm([0,0,1,1])),As.t=0}var pm=()=>ke.cars.map(s=>({n:s.n,...Oi(s),col:s.col,name:s.name,human:s.human,num:s.num||0})),Xr=s=>s.sc&&s.rc===Gi,mm=s=>Ys(s.n).filter(Xr).map(t=>[t.sc.n,t.name,t.col,Yc(t),t.back?1:0]),uf=s=>({t:"start",view:s.vw=hm(s),cars:pm(),me:s.sc.n,laps:Zt.laps,track:Zt.pist,no:Gi}),rf=s=>Pe.send(s.c,{t:"start",cars:pm(),laps:Zt.laps,track:Zt.pist,own:mm(s),no:Gi});function Vr(){if(Se!=="yaris"||ee)return;let s=Ys(0).filter(Xr);(sf!==s.length>4||Xn.length!==(s.length>4?0:s.length)||Xn.some((t,e)=>t!==s[e]))&&hf(s);for(let t of Es())t.c&&Xr(t)&&t.vw!==hm(t)&&Pe.send(t.c,uf(t));for(let t of sn)t.c.on&&Pe.send(t.c,{t:"own",own:mm(t)})}function ff(){let s=Es();if(!(!s.length||ee)){Se="yaris",document.body.className="yaris",jc(!1),Gi++,nf=0,ke=new Xa(s.map(t=>({id:t.id,name:t.name,...Oi(t)})),{track:Zt.pist,bots:Math.min(Zt.bots,io()),diff:Zt.diff,laps:Zt.laps}),s.forEach(t=>{t.sc=ke.car(t.id),t.sc.in=t.in={st:0,g:0,b:0,n:0},t.sc.num=s.length>1?s.indexOf(t)+1:0,t.rc=Gi}),gn.load(Zt.pist),gn.setCars(ke.cars),hf(Ys(0)),Vc=[];for(let t of s)t.c&&Pe.send(t.c,uf(t));for(let t of sn)t.c.on&&rf(t);lf()}}var Bi=null;function sm(s,t){let e=_t("ol"),n=new Qa(320),i=_t("b"),r=_t("div","hud tv"+(t?" kck":""),_t("div","tabl",i,e),_t("div","mapw",n.c));Bi={ol:e,mp:n,lap:i,el:r,r:s,small:t},Ot("huds").append(r),zi.push({el:r,r:s,board:1}),of(zi[zi.length-1])}function V1(s){s.order=s.order&&!ee?s.order:[...s.cars].sort((n,i)=>n.pos-i.pos);let t=s.order[0];Ue(Bi.lap,"TUR "+Math.min(Zt.laps,Math.max(1,t.lap+1))+"/"+Zt.laps);let e=s.order.map(n=>n.n+(n.dead?"x":"")).join();e!==Bi.k&&(Bi.k=e,Bi.ol.replaceChildren(...s.order.map(n=>{let i=_t("i");return i.style.background=Mn[n.col],_t("li",(n.human?"ins":"")+(n.dead?" olu":""),_t("em","",n.pos),i,_t("span","",n.name))}))),Bi.mp.draw(s.cars)}var H1=()=>ke.order.map(s=>[s.pos,s.name,s.col,s.car,s.kills,s.pts,s.done?Oc(s.done):"bitiremedi",s.human?1:0]);function gm(s){Ot("sonuc-l").replaceChildren(...s.map(t=>{let e=_t("i");return e.style.background=Mn[t[2]],_t("li",t[7]?"ins":"",_t("em","",t[0]),e,_t("b","",t[1]),_t("span","",Xe[t[3]].name),_t("u","",t[4]+" vuru\u015F"),_t("u","",t[5]+" puan"),_t("s","",t[6]))}))}function W1(){if(ke.cars.every(n=>!n.human||n.done))for(let n=0;n<1500&&!ke.cars.every(i=>i.done);n++)ke.step(1/30),ke.ev=[];let s=H1();gm(s);let t=me.find(n=>n.id==="kb");if(t&&t.sc&&t.rc===Gi){let n=cf(),i=n+t.sc.pts;Vn.set("xp",i);let r=Xe.filter(a=>a.xp>n&&a.xp<=i);Ue(Ot("kazanc"),`+${t.sc.pts} puan, toplam ${i.toLocaleString("tr")}`+(r.length?". A\xE7\u0131lan ara\xE7: "+r.map(a=>a.name).join(", "):""))}else Ue(Ot("kazanc"),"");document.body.className="sonuc",Se="sonuc";let e=ke.order.map(n=>[n.name,n.col,n.done?Oc(n.done):"\u2014",n.human?1:0,n.n]);for(let n of Es())n.c&&Pe.send(n.c,{t:"res",res:e,pos:n.sc?n.sc.pos:0,pts:n.sc&&n.rc===Gi?n.sc.pts:0,id:Un+Gi+Math.round(ke.t*100)});for(let n of sn)n.c.on&&Pe.send(n.c,{t:"res",R:s});lf(),Ot("tekrar").focus()}var Yc=s=>s.view===void 0?s.view=s.id==="kb"?+(Vn.get("kamera")||0):0:s.view,rm=s=>{let t=sn.find(e=>e.n===s.tv&&e.c.on);t&&s.sc&&Pe.send(t.c,{t:"cam",n:s.sc.n,v:Yc(s),b:s.back?1:0})},Ks=(s,t)=>{if(t==="v"){s.view=(Yc(s)+1)%5,s.id==="kb"&&Vn.set("kamera",s.view);let e=js.findIndex(n=>n.p===s);e>=0?(js[e].snap=1,zi[e].say(Xu[s.view],"#fff",.8)):rm(s);return}if(t==="r"||t==="R0"){s.back=t==="r";let e=js.find(n=>n.p===s);e?e.snap=1:rm(s);return}Se!=="yaris"||!s.sc||s.rc!==Gi||Kc||(t==="f"?ke.use(s.sc):t==="b"?ke.use(s.sc,!0):t==="c"&&ke.cycle(s.sc))};addEventListener("keydown",s=>{let t=s.key;if(document.body.classList.contains("garajda")&&t==="Escape"){Ot("garaj-k").click();return}let e=me.find(n=>n.id==="kb");if(Ot("tvw").classList.contains("on")){if(t==="Escape")Jc(!1);else if(t==="Backspace"){Xc("<"),s.preventDefault();return}else if(/^[a-z0-9]$/i.test(t)){Xc(t.toUpperCase());return}}if(ee&&Se==="yaris"){(t==="Escape"||t==="Backspace"||s.keyCode===461||s.keyCode===10009)&&(eo(),s.preventDefault());return}if(Se==="yaris"&&!Kc){if(t==="Escape"||t==="Backspace"||s.keyCode===461||s.keyCode===10009){jc(!0),s.preventDefault();return}!pn[t]&&e&&(t===" "&&Ks(e,"f"),(t==="x"||t==="X")&&Ks(e,"b"),(t==="c"||t==="C"||t==="e")&&Ks(e,"c"),(t==="v"||t==="V")&&Ks(e,"v"),(t==="r"||t==="R")&&Ks(e,"r")),pn[t]=1,/^Arrow| /.test(t)&&s.preventDefault();return}if(/^Arrow/.test(t)){let n=Ot("tvw").classList.contains("on")?Ot("tvw"):document,i=[...n.querySelectorAll("button")].filter(d=>d.offsetParent&&!d.disabled),r=document.activeElement;if(!i.includes(r)){i[0]&&i[0].focus(),s.preventDefault();return}let a=d=>{let p=d.getBoundingClientRect();return[p.left+p.width/2,p.top+p.height/2]},[o,l]=a(r),c=t==="ArrowLeft"||t==="ArrowRight",f=t==="ArrowRight"||t==="ArrowDown"?1:-1,h=null,u=1e9;for(let d of i){if(d===r)continue;let[p,x]=a(d),g=(c?p-o:x-l)*f,m=Math.abs(c?x-l:p-o);if(g<4)continue;let v=g+m*(c?4:1.4);v<u&&(u=v,h=d)}if(!h){let d=i.indexOf(r)+f;h=i[d]}h&&h.focus(),s.preventDefault()}});addEventListener("keyup",s=>{if(pn[s.key]=0,s.key==="r"||s.key==="R"){let t=me.find(e=>e.id==="kb");t&&Ks(t,"R0")}});addEventListener("blur",()=>{pn={}});var q1=s=>String(s||"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,12)||"Oyuncu",Ju=s=>me.find(t=>t.id===s.id),Pe=jr?null:new kc(Un,{status:s=>{Ue(Ot("ag"),s<0?"Telefon ba\u011Flant\u0131s\u0131 i\xE7in adres https olmal\u0131":s?"Ba\u011Flant\u0131 haz\u0131r":"Ba\u011Flant\u0131 kuruluyor\u2026"),Ot("ag").className=s>0?"ok":""},leave(s){if(sn.find(n=>n.c===s)){Nn(),Vr();return}let e=Ju(s);e&&(e.on=!1,e.sc&&(e.sc.away=!0),Se==="lobi"?Nn():Vr())},back(s){let t=sn.find(n=>n.c===s);if(t){Nn(),Se==="yaris"&&rf(t),Vr();return}let e=Ju(s);e&&(e.on=!0,e.sc&&(e.sc.away=!1),om(e),Nn())},msg(s,t){if(t.t==="hi"&&t.cagir){if(Se==="yaris"||typeof t.cagir!="string")return Pe.send(s,{t:"mesgul"});Pe.send(s,{t:"tamam"});let n=t.cagir.toUpperCase().replace(/[^A-Z0-9]/g,"");n.length===6&&n!==Un&&!(ee&&ee.room===n)&&setTimeout(()=>df(n),250);return}if(ee){t.t==="hi"&&ee.n&&Pe.send(s,{t:"tasi",room:ee.room,tv:ee.n});return}if(t.t==="hi"&&t.tv===1&&t.ekran){let n=sn.find(i=>i.id===s.id);if(!n){for(let r=sn.length-1;r>=0;r--)!sn[r].c.on&&sn.length>2&&sn.splice(r,1);let i=[1,2,3].find(r=>!sn.some(a=>a.n===r));if(!i)return Pe.send(s,{t:"dolu"});n={id:s.id,n:i,c:s},sn.push(n)}n.c=s,Nn(),Se==="yaris"&&rf(n),Vr();return}let e=Ju(s);if(t.t==="hi"){let n=!e;if(!e){if(me.length>=10){let i=Se==="lobi"&&me.findIndex(r=>!r.on);if(i!==!1&&i>=0)me.splice(i,1);else return Pe.send(s,{t:"dolu"})}e={id:s.id,c:s,in:{st:0,g:0,b:0,n:0}},me.push(e),e.col=-1}if((n||t.tasindi)&&(e.tv=[1,2,3].includes(t.tv)&&sn.some(i=>i.n===t.tv)?t.tv:t.tv===-1?-1:0,e.ph=t.ph?1:0),e.c=s,e.on=!0,e.sq=0,e.sc&&(e.sc.away=!1),e.name=q1(t.name),Se!=="yaris"||e.car===void 0){let i=Oi(t),r=i.col,a=e.col;Xe[i.car].xp>(+t.xp||0)&&(i.car=0),Object.assign(e,i),e.col=me.some(o=>o!==e&&o.col===r)?a>=0?a:cm():r}om(e),Nn(),Vr();return}if(e){if(t.t==="ek"){(t.tv===-1||t.tv===0||sn.some(n=>n.n===t.tv))&&(e.tv=t.tv),e.ph=t.ph?1:0,Nn(),Vr();return}if(t.t==="tvekle"&&typeof t.kod=="string")return K1(e,t.kod);if(t.t==="in"){if(!Array.isArray(t.v)||t.v[4]<=e.sq)return;e.sq=+t.v[4]||0;let n=+t.v[0];e.in.st=Math.max(-1,Math.min(1,isFinite(n)?n:0)),e.in.g=t.v[1]?1:0,e.in.b=t.v[2]?1:0,e.in.n=t.v[3]?1:0}else t.t==="a"&&"fbcvrR0".includes(t.k)?Ks(e,t.k):me.find(n=>n.on&&n.c)===e&&(t.t==="set"&&Se!=="yaris"&&["bot","zor","tur","pist"].includes(t.k)?fm(t.k,t.d>0?1:-1):t.t==="go"&&Se!=="yaris"?ff():t.t==="lob"&&Se==="sonuc"&&Kr())}}});jr&&(Ot("tvb").style.display="none");var X1=new Set(Hc);function K1(s,t){t=t.toUpperCase().replace(/[^A-Z0-9]/g,"");let e=o=>s.c&&Pe.send(s.c,{t:"bilgi",m:o});if(t.length!==6||t===Un)return e("Di\u011Fer TV ekran\u0131ndaki 6 haneli kodu yaz.");let n=!1;e("TV aran\u0131yor\u2026");let i=new $a(t,"c"+Math.random().toString(36).slice(2,12),Math.random().toString(36).slice(2),{up(){i.send({t:"hi",cagir:Un})},lost(){},other(){},fail(){},direct(){},msg(o){n||(n=!0,e(o.t==="tamam"?"TV ba\u011Flan\u0131yor.":"O TV \u015Fu an yar\u0131\u015Fta. Bitince yeniden dene."),setTimeout(()=>i.stop(),600))}}),r=0,a=setInterval(()=>{if(n)return clearInterval(a);++r>7?(clearInterval(a),i.stop(),e("Bu kodla a\xE7\u0131k bir TV bulunamad\u0131.")):i.send({t:"hi",cagir:Un})},1200)}var Ts="",bm=()=>{Ot("tvk").textContent=(Ts+"\xB7\xB7\xB7\xB7\xB7\xB7").slice(0,6),Ot("tvo").disabled=Ts.length!==6};function Xc(s){s==="<"?Ts=Ts.slice(0,-1):Ts.length<6&&X1.has(s)&&(Ts+=s),bm()}function Jc(s){if(Ot("tvw").classList.toggle("on",s),s){Ts="",bm(),Ue(Ot("tvkod"),Un);let t=Ot("tvt").firstChild;t&&t.focus()}else Ot("basla").focus()}Ot("tvt").replaceChildren(...[...Hc].map(s=>{let t=_t("button","",s);return t.onclick=()=>Xc(s),t}),(()=>{let s=_t("button","sil","Sil");return s.onclick=()=>Xc("<"),s})());Ot("tvb").onclick=()=>{mn.start(),ee?eo():Jc(!0)};Ot("tvx").onclick=()=>Jc(!1);Ot("tvo").onclick=()=>{let s=Ts;Jc(!1),s!==Un&&df(s)};var Hr=(s,t)=>{try{return t===null?sessionStorage.removeItem(s):t!==void 0&&sessionStorage.setItem(s,t),sessionStorage.getItem(s)}catch{return null}};function eo(){ee&&ee.net.stop(),Hr("voltaj.uye",null),ee=null,document.body.classList.remove("uye","kopuk"),qc(),Ot("tvb").textContent="Ba\u015Fka TV ile oyna",Kr()}function df(s){ee&&ee.net.stop();let t=Hr("voltaj.tvid");t||(t=Hr("voltaj.tvid","e"+Math.random().toString(36).slice(2,13)));let e=me.filter(o=>o.on&&o.c);ee={room:s,n:0,pl:[],R:null,ev:[],hud:{},own:[]};let n=ee,i=()=>n.net.send({t:"hi",tv:1,ekran:1});Hr("voltaj.uye",s),Se==="yaris"&&Kr(),me=[],n.net=new $a(s,t,t+"k"+(Hr("voltaj.oda")||""),{up:i,lost(){document.body.classList.add("kopuk"),i()},other(){eo()},fail(){},direct(){},msg(o){if(n===ee){if(document.body.classList.remove("kopuk"),o.t==="dolu"){eo(),Ue(Ot("duzen"),"O odada en \xE7ok 4 TV olabilir.");return}if(o.t==="tlob"){let l=!n.n;if(n.n=o.n,n.pl=o.pl,n.net.joined||(n.net.joined=!0,n.net.rtc()),l){qc();for(let f of e)Pe.send(f.c,{t:"tasi",room:s,tv:n.n})}let c=Zt.pist;Object.assign(Zt,{pist:o.cfg.pist,bots:o.cfg.bots,diff:o.cfg.diff,laps:o.cfg.laps}),o.mode==="lobi"&&(Se!=="lobi"||c!==Zt.pist)&&(n.R=null,Kr()),Nn();return}if(o.t==="start"){Zt.laps=o.laps,Se="yaris",document.body.className="yaris uye",Zt.gfx==="oto"&&ro(),gn.load(o.track),n.R=ke=new hc(o.cars,o.track),ke.laps=o.laps,gn.setCars(o.cars),n.hud={},n.ev=[],am(o.own);return}if(o.t==="own"){n.R&&am(o.own);return}if(o.t==="cam"){let l=Xn.find(c=>c.sc.n===o.n);if(l){let c=Xn.indexOf(l);l.view!==o.v&&zi[c].say(Xu[o.v],"#fff",.8),l.view=o.v,l.back=!!o.b,js[c].snap=1}return}if(o.t==="s"){n.R&&n.R.push(o.s,performance.now());return}if(o.t==="e"){for(let l of o.e)n.ev.push(l);return}if(o.t==="H"){for(let[l,c]of o.a)n.hud[l]=c;return}if(o.t==="res"){gm(o.R),Ue(Ot("kazanc"),""),Se="sonuc",n.R=null,document.body.className="sonuc uye",mn.engines([]);return}}}});let r=0,a=setInterval(()=>{if(n!==ee||n.n)return clearInterval(a);++r>12?(clearInterval(a),eo(),Ue(Ot("duzen"),"Bu kodla a\xE7\u0131k bir TV bulunamad\u0131.")):i()},1100);document.body.classList.add("uye"),Ot("tvb").textContent="Kendi oyunuma d\xF6n",qc(),Nn()}function am(s){let t=s.map(e=>e[0]).join()+"|"+s.length;ee.own.k===t&&Xn.length||(hf(s.map(([e,n,i,r,a])=>({sc:ee.R.cars[e],name:n,col:i,view:r,back:!!a,id:"g"+e}))),ee.own.k=t)}function j1(s){for(let t of Xn){let e=t.sc,n=ee.hud[e.n];e.pts=0,e.boost=0,e.slots=[],e.warn=0,e.mineD=99,n&&(e.pts=n.pt,e.boost=n.b,e.warn=n.w,e.warnD=n.wd,e.mineD=n.mi||99,e.lock=n.k,e.lockT=n.kt,e.done=n.f?n.dn||1:0,e.slots=n.s.map(i=>({t:i.slice(0,-1),n:+i.slice(-1)})))}}function om(s){Se==="yaris"&&s.sc&&s.rc===Gi&&Pe.send(s.c,uf(s))}var lm=s=>({p:s.pos,l:Math.min(Zt.laps,Math.max(1,s.lap+1)),hp:Math.round(100*s.hp/s.spec.hp),b:Math.round(s.boost),wd:s.warn?Math.round(s.warnD):0,mi:s.mineD<45?Math.round(s.mineD):0,k:s.lock,kt:Math.round(s.lockT*10)/10,pt:s.pts,s:s.slots.map(t=>t.t+t.n),w:s.warn?1:0,d:s.dead>0?1:0,f:s.done?1:0,dn:s.done?Math.round(s.done*10)/10:0,v:Math.round(Math.abs(s.v)*3.6),n:ke.cars.length});function Y1(s,t){for(let o of t){let l={};for(let c in o)l[c]=typeof o[c]=="number"?Math.round(o[c]*10)/10:o[c];Vc.push(l)}Ku+=s,ju+=s;let e=sn.filter(o=>o.c.on);if(ju>.066){ju=0,zc++;for(let o of Es())o.c&&Xr(o)&&(Pe.direct(o.c)?zc%2===0:zc%5===0)&&Pe.send(o.c,{t:"h",...lm(o.sc)});for(let o of e)if(Pe.direct(o.c)||zc%3===0){let l=Ys(o.n).filter(Xr).map(c=>[c.sc.n,lm(c.sc)]);l.length&&l.length<5&&Pe.send(o.c,{t:"H",a:l},Pe.direct(o.c))}}if(Ku<=.033)return;Ku=0;let n=Vc;Vc=[];let i=null,r=o=>{i=i||Ip(ke),Pe.direct(o)?(Pe.send(o,{t:"s",s:i},!0),n.length&&Pe.send(o,{t:"e",e:n})):(o.eq=(o.eq||[]).concat(n).slice(-60),(o.sk=(o.sk||0)+1)%4===0&&(Pe.send(o,{t:"s",s:i}),o.eq.length&&(Pe.send(o,{t:"e",e:o.eq}),o.eq=[])))};for(let o of e)r(o.c);let a=n.filter(o=>o.c!==void 0&&/^(hit|boom|near|jumpok|dtier|block|fall|land)$/.test(o.t));for(let o of Es())if(o.c&&Xr(o)){if(o.vw)r(o.c);else if(a.length){let l=a.filter(c=>c.c===o.sc.n);l.length&&Pe.send(o.c,{t:"e",e:l})}}}var Gc=0,Zu=0,$u=0,Qu=0;function J1(s){if(Gc+=s,Zu++,Gc<1.6)return;let t=Gc/Zu*1e3;Gc=Zu=0,!(Zt.gfx!=="oto"||document.hidden)&&(t>21?(Qu=0,(++$u>=2||t>32)&&($u=0,ss>.52?(ss=Math.max(.5,ss*.84),Wc()):Wr!=="dusuk"&&(Vn.set("autoq",Wr==="yuksek"?"orta":"dusuk"),Se==="lobi"&&(ro(),so())))):($u=0,t<17.6&&ss<(Wr==="yuksek"?1:.85)&&++Qu>9&&(Qu=0,ss=Math.min(1,ss*1.1),Wc())))}function xm(s){requestAnimationFrame(xm);let t=Math.min(.1,(s-ef)/1e3||0);ef=s,vm(t)}function vm(s){if(J1(s),Kc){mn.engines([]);return}let t=me.find(i=>i.id==="kb");if(t&&t.sc&&Se==="yaris"){let i=pn.ArrowLeft||pn.a||pn.A,r=pn.ArrowRight||pn.d||pn.D,a=(r?1:0)-(i?1:0);t.in.st=a,t.in.g=pn.ArrowUp||pn.w||pn.W?1:0,t.in.b=pn.ArrowDown||pn.s||pn.S?1:0,t.in.n=pn.Shift||pn.n||pn.N?1:0}let e,n;if(ee&&Se==="yaris"){if(e=ee.R&&ee.R.sample(performance.now()),!e)return;j1(e),n=ee.ev,ee.ev=[]}else{if(ee&&Se==="sonuc")return;{let i=Math.max(1,Math.ceil(s/.0168));for(let r=0;r<i;r++)ke.step(s/i);n=ke.ev,ke.ev=[],e=ke.view()}}if(gn.S=e,gn.events(n),gn.update(e,s),Se==="yaris"){Pe&&!ee&&Y1(s,n);let i=Xn.map(r=>r.sc);for(let r of js){let a=r.p.sc,o=ee?r.p.view|0:Yc(r.p);for(let l of n)Xp(r.ch,a,l);r.ch.update(a,s,{wide:Xn.length===2,mode:o,geo:gn.geo[a.car],back:r.p.back,snap:r.snap}),r.snap=0,r.ch.vw.mode=o,r.ch.vw.back=!!r.p.back,r.ch.vw.camH=r.ch.h,r.ch.vw.sp=r.ch.sp}zi.forEach((r,a)=>{r.board||(r.ev(n,i[a],Zt.laps),r.upd(i[a],e,e.cars.length))}),Bi&&(Bi.f=(Bi.f||0)+1)%6===0&&V1(e),mn.events(n,r=>{if(!i.length)return .5;let a=0;for(let o of i){if(r.c===o.n)return 1;r.x!==void 0&&(a=Math.max(a,1-Math.hypot(r.x-o.x,r.z-o.z)/80))}return a*.7}),mn.engines(i);{let r=i.filter(a=>a.warn).map(a=>a.warnD);r.length&&mn.alarm(Math.min(...r))}!ee&&ke.over&&(nf+=s,nf>2.6&&W1())}else mn.engines([]);mn.ambient(Ft.theme,Se==="yaris"?1:.7),(Se!=="yaris"||!Xn.length||Xn.length===3)&&As.update(e,s),Se!=="yaris"&&rs[0].cam!==As.cam&&(rs=[{cam:As.cam,rect:[0,0,1,1]}]),gn.draw(rs)}window.V.tick=vm;jr&&(document.body.dataset.p=1);var Z1=async()=>{let s=Zt.gfx==="oto"?af():Zt.gfx;try{await Pu(s,t=>{Ot("yukc").style.width=Math.round(t*100)+"%"})}catch(t){Ot("hata").textContent="Oyun dosyalar\u0131 y\xFCklenemedi ("+t.message+"). Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.",Ot("hata").style.display="flex";return}ro(),qc(),so(),Nn();{let t=(no.get("oda")||Hr("voltaj.uye")||"").toUpperCase().replace(/[^A-Z0-9]/g,"");Pe&&t.length===6&&t!==Un&&df(t)}Ot("yuk").remove(),Ot(jr?"klv":"basla").focus(),no.has("dur")||requestAnimationFrame(t=>{ef=t,requestAnimationFrame(xm)})},tf=()=>setTimeout(Z1,30);document.fonts&&document.fonts.load?Promise.race([document.fonts.load('800 40px "Barlow Condensed"'),new Promise(s=>setTimeout(s,1800))]).then(tf,tf):tf();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
