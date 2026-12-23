(()=>{typeof globalThis>"u"&&(self.globalThis=self);if(!Array.prototype.at){let s=function(t){return t=Math.trunc(t)||0,t<0&&(t+=this.length),this[t]};for(let t of[Array,String,Float32Array,Uint16Array,Uint32Array])Object.defineProperty(t.prototype,"at",{value:s,writable:!0,configurable:!0})}self.queueMicrotask||(self.queueMicrotask=s=>Promise.resolve().then(s));Object.fromEntries||(Object.fromEntries=s=>{let t={};for(let[e,n]of s)t[e]=n;return t});Array.prototype.flat||Object.defineProperty(Array.prototype,"flat",{value:function(){return[].concat(...this)}});Element.prototype.replaceChildren||(Element.prototype.replaceChildren=function(...s){for(;this.firstChild;)this.removeChild(this.firstChild);this.append(...s)});var $s=function(s,t){let i=s,r=ea[t],a=null,l=0,o=null,c=[],h={},f=function(g,y){l=i*4+17,a=(function(w){let _=new Array(w);for(let R=0;R<w;R+=1){_[R]=new Array(w);for(let I=0;I<w;I+=1)_[R][I]=null}return _})(l),u(0,0),u(l-7,0),u(0,l-7),x(),p(),m(g,y),i>=7&&b(g),o==null&&(o=S(i,r,c)),v(o,y)},u=function(g,y){for(let w=-1;w<=7;w+=1)if(!(g+w<=-1||l<=g+w))for(let _=-1;_<=7;_+=1)y+_<=-1||l<=y+_||(0<=w&&w<=6&&(_==0||_==6)||0<=_&&_<=6&&(w==0||w==6)||2<=w&&w<=4&&2<=_&&_<=4?a[g+w][y+_]=!0:a[g+w][y+_]=!1)},d=function(){let g=0,y=0;for(let w=0;w<8;w+=1){f(!0,w);let _=us.getLostPoint(h);(w==0||g>_)&&(g=_,y=w)}return y},p=function(){for(let g=8;g<l-8;g+=1)a[g][6]==null&&(a[g][6]=g%2==0);for(let g=8;g<l-8;g+=1)a[6][g]==null&&(a[6][g]=g%2==0)},x=function(){let g=us.getPatternPosition(i);for(let y=0;y<g.length;y+=1)for(let w=0;w<g.length;w+=1){let _=g[y],R=g[w];if(a[_][R]==null)for(let I=-2;I<=2;I+=1)for(let T=-2;T<=2;T+=1)I==-2||I==2||T==-2||T==2||I==0&&T==0?a[_+I][R+T]=!0:a[_+I][R+T]=!1}},b=function(g){let y=us.getBCHTypeNumber(i);for(let w=0;w<18;w+=1){let _=!g&&(y>>w&1)==1;a[Math.floor(w/3)][w%3+l-8-3]=_}for(let w=0;w<18;w+=1){let _=!g&&(y>>w&1)==1;a[w%3+l-8-3][Math.floor(w/3)]=_}},m=function(g,y){let w=r<<3|y,_=us.getBCHTypeInfo(w);for(let R=0;R<15;R+=1){let I=!g&&(_>>R&1)==1;R<6?a[R][8]=I:R<8?a[R+1][8]=I:a[l-15+R][8]=I}for(let R=0;R<15;R+=1){let I=!g&&(_>>R&1)==1;R<8?a[8][l-R-1]=I:R<9?a[8][15-R-1+1]=I:a[8][15-R-1]=I}a[l-8][8]=!g},v=function(g,y){let w=-1,_=l-1,R=7,I=0,T=us.getMaskFunction(y);for(let L=l-1;L>0;L-=2)for(L==6&&(L-=1);;){for(let N=0;N<2;N+=1)if(a[_][L-N]==null){let z=!1;I<g.length&&(z=(g[I]>>>R&1)==1),T(_,L-N)&&(z=!z),a[_][L-N]=z,R-=1,R==-1&&(I+=1,R=7)}if(_+=w,_<0||l<=_){_-=w,w=-w;break}}},M=function(g,y){let w=0,_=0,R=0,I=new Array(y.length),T=new Array(y.length);for(let D=0;D<y.length;D+=1){let U=y[D].dataCount,O=y[D].totalCount-U;_=Math.max(_,U),R=Math.max(R,O),I[D]=new Array(U);for(let bt=0;bt<I[D].length;bt+=1)I[D][bt]=255&g.getBuffer()[bt+w];w+=U;let X=us.getErrorCorrectPolynomial(O),ft=na(I[D],X.getLength()-1).mod(X);T[D]=new Array(X.getLength()-1);for(let bt=0;bt<T[D].length;bt+=1){let $=bt+ft.getLength()-T[D].length;T[D][bt]=$>=0?ft.getAt($):0}}let L=0;for(let D=0;D<y.length;D+=1)L+=y[D].totalCount;let N=new Array(L),z=0;for(let D=0;D<_;D+=1)for(let U=0;U<y.length;U+=1)D<I[U].length&&(N[z]=I[U][D],z+=1);for(let D=0;D<R;D+=1)for(let U=0;U<y.length;U+=1)D<T[U].length&&(N[z]=T[U][D],z+=1);return N},S=function(g,y,w){let _=Af.getRSBlocks(g,y),R=Ef();for(let T=0;T<w.length;T+=1){let L=w[T];R.put(L.getMode(),4),R.put(L.getLength(),us.getLengthInBits(L.getMode(),g)),L.write(R)}let I=0;for(let T=0;T<_.length;T+=1)I+=_[T].dataCount;if(R.getLengthInBits()>I*8)throw"code length overflow. ("+R.getLengthInBits()+">"+I*8+")";for(R.getLengthInBits()+4<=I*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=I*8||(R.put(236,8),R.getLengthInBits()>=I*8));)R.put(17,8);return M(R,_)};h.addData=function(g,y){y=y||"Byte";let w=null;switch(y){case"Numeric":w=Em(g);break;case"Alphanumeric":w=Rm(g);break;case"Byte":w=Cm(g);break;case"Kanji":w=Pm(g);break;default:throw"mode:"+y}c.push(w),o=null},h.isDark=function(g,y){if(g<0||l<=g||y<0||l<=y)throw g+","+y;return a[g][y]},h.getModuleCount=function(){return l},h.make=function(){if(i<1){let g=1;for(;g<40;g++){let y=Af.getRSBlocks(g,r),w=Ef();for(let R=0;R<c.length;R++){let I=c[R];w.put(I.getMode(),4),w.put(I.getLength(),us.getLengthInBits(I.getMode(),g)),I.write(w)}let _=0;for(let R=0;R<y.length;R++)_+=y[R].dataCount;if(w.getLengthInBits()<=_*8)break}i=g}f(!1,d())},h.createTableTag=function(g,y){g=g||2,y=typeof y>"u"?g*4:y;let w="";w+='<table style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: "+y+"px;",w+='">',w+="<tbody>";for(let _=0;_<h.getModuleCount();_+=1){w+="<tr>";for(let R=0;R<h.getModuleCount();R+=1)w+='<td style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: 0px;",w+=" width: "+g+"px;",w+=" height: "+g+"px;",w+=" background-color: ",w+=h.isDark(_,R)?"#000000":"#ffffff",w+=";",w+='"/>';w+="</tr>"}return w+="</tbody>",w+="</table>",w},h.createSvgTag=function(g,y,w,_){let R={};typeof arguments[0]=="object"&&(R=arguments[0],g=R.cellSize,y=R.margin,w=R.alt,_=R.title),g=g||2,y=typeof y>"u"?g*4:y,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-description":null,_=typeof _=="string"?{text:_}:_||{},_.text=_.text||null,_.id=_.text?_.id||"qrcode-title":null;let I=h.getModuleCount()*g+y*2,T,L,N,z,D="",U;for(U="l"+g+",0 0,"+g+" -"+g+",0 0,-"+g+"z ",D+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',D+=R.scalable?"":' width="'+I+'px" height="'+I+'px"',D+=' viewBox="0 0 '+I+" "+I+'" ',D+=' preserveAspectRatio="xMinYMin meet"',D+=_.text||w.text?' role="img" aria-labelledby="'+E([_.id,w.id].join(" ").trim())+'"':"",D+=">",D+=_.text?'<title id="'+E(_.id)+'">'+E(_.text)+"</title>":"",D+=w.text?'<description id="'+E(w.id)+'">'+E(w.text)+"</description>":"",D+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',D+='<path d="',N=0;N<h.getModuleCount();N+=1)for(z=N*g+y,T=0;T<h.getModuleCount();T+=1)h.isDark(N,T)&&(L=T*g+y,D+="M"+L+","+z+U);return D+='" stroke="transparent" fill="black"/>',D+="</svg>",D},h.createDataURL=function(g,y){g=g||2,y=typeof y>"u"?g*4:y;let w=h.getModuleCount()*g+y*2,_=y,R=w-y;return km(w,w,function(I,T){if(_<=I&&I<R&&_<=T&&T<R){let L=Math.floor((I-_)/g),N=Math.floor((T-_)/g);return h.isDark(N,L)?0:1}else return 1})},h.createImgTag=function(g,y,w){g=g||2,y=typeof y>"u"?g*4:y;let _=h.getModuleCount()*g+y*2,R="";return R+="<img",R+=' src="',R+=h.createDataURL(g,y),R+='"',R+=' width="',R+=_,R+='"',R+=' height="',R+=_,R+='"',w&&(R+=' alt="',R+=E(w),R+='"'),R+="/>",R};let E=function(g){let y="";for(let w=0;w<g.length;w+=1){let _=g.charAt(w);switch(_){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=_;break}}return y},A=function(g){g=typeof g>"u"?2:g;let w=h.getModuleCount()*1+g*2,_=g,R=w-g,I,T,L,N,z,D={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},U={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},O="";for(I=0;I<w;I+=2){for(L=Math.floor((I-_)/1),N=Math.floor((I+1-_)/1),T=0;T<w;T+=1)z="\u2588",_<=T&&T<R&&_<=I&&I<R&&h.isDark(L,Math.floor((T-_)/1))&&(z=" "),_<=T&&T<R&&_<=I+1&&I+1<R&&h.isDark(N,Math.floor((T-_)/1))?z+=" ":z+="\u2588",O+=g<1&&I+1>=R?U[z]:D[z];O+=`
`}return w%2&&g>0?O.substring(0,O.length-w-1)+Array(w+1).join("\u2580"):O.substring(0,O.length-1)};return h.createASCII=function(g,y){if(g=g||1,g<2)return A(y);g-=1,y=typeof y>"u"?g*2:y;let w=h.getModuleCount()*g+y*2,_=y,R=w-y,I,T,L,N,z=Array(g+1).join("\u2588\u2588"),D=Array(g+1).join("  "),U="",O="";for(I=0;I<w;I+=1){for(L=Math.floor((I-_)/g),O="",T=0;T<w;T+=1)N=1,_<=T&&T<R&&_<=I&&I<R&&h.isDark(L,Math.floor((T-_)/g))&&(N=0),O+=N?z:D;for(L=0;L<g;L+=1)U+=O+`
`}return U.substring(0,U.length-1)},h.renderTo2dContext=function(g,y){y=y||2;let w=h.getModuleCount();for(let _=0;_<w;_++)for(let R=0;R<w;R++)g.fillStyle=h.isDark(_,R)?"black":"white",g.fillRect(R*y,_*y,y,y)},h};$s.stringToBytes=function(s){let t=[];for(let e=0;e<s.length;e+=1){let n=s.charCodeAt(e);t.push(n&255)}return t};$s.createStringToBytes=function(s,t){let e=(function(){let i=Lm(s),r=function(){let o=i.read();if(o==-1)throw"eof";return o},a=0,l={};for(;;){let o=i.read();if(o==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(o<<8|c),d=h<<8|f;l[u]=d,a+=1}if(a!=t)throw a+" != "+t;return l})(),n=63;return function(i){let r=[];for(let a=0;a<i.length;a+=1){let l=i.charCodeAt(a);if(l<128)r.push(l);else{let o=e[i.charAt(a)];typeof o=="number"?(o&255)==o?r.push(o):(r.push(o>>>8),r.push(o&255)):r.push(n)}}return r}};var In={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ea={L:1,M:0,Q:3,H:2},hs={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},us=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,i={},r=function(a){let l=0;for(;a!=0;)l+=1,a>>>=1;return l};return i.getBCHTypeInfo=function(a){let l=a<<10;for(;r(l)-r(t)>=0;)l^=t<<r(l)-r(t);return(a<<10|l)^n},i.getBCHTypeNumber=function(a){let l=a<<12;for(;r(l)-r(e)>=0;)l^=e<<r(l)-r(e);return a<<12|l},i.getPatternPosition=function(a){return s[a-1]},i.getMaskFunction=function(a){switch(a){case hs.PATTERN000:return function(l,o){return(l+o)%2==0};case hs.PATTERN001:return function(l,o){return l%2==0};case hs.PATTERN010:return function(l,o){return o%3==0};case hs.PATTERN011:return function(l,o){return(l+o)%3==0};case hs.PATTERN100:return function(l,o){return(Math.floor(l/2)+Math.floor(o/3))%2==0};case hs.PATTERN101:return function(l,o){return l*o%2+l*o%3==0};case hs.PATTERN110:return function(l,o){return(l*o%2+l*o%3)%2==0};case hs.PATTERN111:return function(l,o){return(l*o%3+(l+o)%2)%2==0};default:throw"bad maskPattern:"+a}},i.getErrorCorrectPolynomial=function(a){let l=na([1],0);for(let o=0;o<a;o+=1)l=l.multiply(na([1,fs.gexp(o)],0));return l},i.getLengthInBits=function(a,l){if(1<=l&&l<10)switch(a){case In.MODE_NUMBER:return 10;case In.MODE_ALPHA_NUM:return 9;case In.MODE_8BIT_BYTE:return 8;case In.MODE_KANJI:return 8;default:throw"mode:"+a}else if(l<27)switch(a){case In.MODE_NUMBER:return 12;case In.MODE_ALPHA_NUM:return 11;case In.MODE_8BIT_BYTE:return 16;case In.MODE_KANJI:return 10;default:throw"mode:"+a}else if(l<41)switch(a){case In.MODE_NUMBER:return 14;case In.MODE_ALPHA_NUM:return 13;case In.MODE_8BIT_BYTE:return 16;case In.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+l},i.getLostPoint=function(a){let l=a.getModuleCount(),o=0;for(let f=0;f<l;f+=1)for(let u=0;u<l;u+=1){let d=0,p=a.isDark(f,u);for(let x=-1;x<=1;x+=1)if(!(f+x<0||l<=f+x))for(let b=-1;b<=1;b+=1)u+b<0||l<=u+b||x==0&&b==0||p==a.isDark(f+x,u+b)&&(d+=1);d>5&&(o+=3+d-5)}for(let f=0;f<l-1;f+=1)for(let u=0;u<l-1;u+=1){let d=0;a.isDark(f,u)&&(d+=1),a.isDark(f+1,u)&&(d+=1),a.isDark(f,u+1)&&(d+=1),a.isDark(f+1,u+1)&&(d+=1),(d==0||d==4)&&(o+=3)}for(let f=0;f<l;f+=1)for(let u=0;u<l-6;u+=1)a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6)&&(o+=40);for(let f=0;f<l;f+=1)for(let u=0;u<l-6;u+=1)a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f)&&(o+=40);let c=0;for(let f=0;f<l;f+=1)for(let u=0;u<l;u+=1)a.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/l/l-50)/5;return o+=h*10,o},i})(),fs=(function(){let s=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)s[n]=1<<n;for(let n=8;n<256;n+=1)s[n]=s[n-4]^s[n-5]^s[n-6]^s[n-8];for(let n=0;n<255;n+=1)t[s[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return s[n]},e})(),na=function(s,t){if(typeof s.length>"u")throw s.length+"/"+t;let e=(function(){let i=0;for(;i<s.length&&s[i]==0;)i+=1;let r=new Array(s.length-i+t);for(let a=0;a<s.length-i;a+=1)r[a]=s[a+i];return r})(),n={};return n.getAt=function(i){return e[i]},n.getLength=function(){return e.length},n.multiply=function(i){let r=new Array(n.getLength()+i.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let l=0;l<i.getLength();l+=1)r[a+l]^=fs.gexp(fs.glog(n.getAt(a))+fs.glog(i.getAt(l)));return na(r,0)},n.mod=function(i){if(n.getLength()-i.getLength()<0)return n;let r=fs.glog(n.getAt(0))-fs.glog(i.getAt(0)),a=new Array(n.getLength());for(let l=0;l<n.getLength();l+=1)a[l]=n.getAt(l);for(let l=0;l<i.getLength();l+=1)a[l]^=fs.gexp(fs.glog(i.getAt(l))+r);return na(a,0).mod(i)},n},Af=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(i,r){let a={};return a.totalCount=i,a.dataCount=r,a},e={},n=function(i,r){switch(r){case ea.L:return s[(i-1)*4+0];case ea.M:return s[(i-1)*4+1];case ea.Q:return s[(i-1)*4+2];case ea.H:return s[(i-1)*4+3];default:return}};return e.getRSBlocks=function(i,r){let a=n(i,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+i+"/errorCorrectionLevel:"+r;let l=a.length/3,o=[];for(let c=0;c<l;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let d=0;d<h;d+=1)o.push(t(f,u))}return o},e})(),Ef=function(){let s=[],t=0,e={};return e.getBuffer=function(){return s},e.getAt=function(n){let i=Math.floor(n/8);return(s[i]>>>7-n%8&1)==1},e.put=function(n,i){for(let r=0;r<i;r+=1)e.putBit((n>>>i-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let i=Math.floor(t/8);s.length<=i&&s.push(0),n&&(s[i]|=128>>>t%8),t+=1},e},Em=function(s){let t=In.MODE_NUMBER,e=s,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let l=e,o=0;for(;o+2<l.length;)a.put(i(l.substring(o,o+3)),10),o+=3;o<l.length&&(l.length-o==1?a.put(i(l.substring(o,o+1)),4):l.length-o==2&&a.put(i(l.substring(o,o+2)),7))};let i=function(a){let l=0;for(let o=0;o<a.length;o+=1)l=l*10+r(a.charAt(o));return l},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},Rm=function(s){let t=In.MODE_ALPHA_NUM,e=s,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,l=0;for(;l+1<a.length;)r.put(i(a.charAt(l))*45+i(a.charAt(l+1)),11),l+=2;l<a.length&&r.put(i(a.charAt(l)),6)};let i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Cm=function(s){let t=In.MODE_8BIT_BYTE,e=s,n=$s.stringToBytes(s),i={};return i.getMode=function(){return t},i.getLength=function(r){return n.length},i.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},i},Pm=function(s){let t=In.MODE_KANJI,e=s,n=$s.stringToBytes;(function(a,l){let o=n(a);if(o.length!=2||(o[0]<<8|o[1])!=l)throw"sjis not supported."})("\u53CB",38726);let i=n(s),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(i.length/2)},r.write=function(a){let l=i,o=0;for(;o+1<l.length;){let c=(255&l[o])<<8|255&l[o+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(o+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),o+=2}if(o<l.length)throw"illegal char at "+(o+1)},r},Rf=function(){let s=[],t={};return t.writeByte=function(e){s.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,i){n=n||0,i=i||e.length;for(let r=0;r<i;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return s},t.toString=function(){let e="";e+="[";for(let n=0;n<s.length;n+=1)n>0&&(e+=","),e+=s[n];return e+="]",e},t},Im=function(){let s=0,t=0,e=0,n="",i={},r=function(l){n+=String.fromCharCode(a(l&63))},a=function(l){if(l<0)throw"n:"+l;if(l<26)return 65+l;if(l<52)return 97+(l-26);if(l<62)return 48+(l-52);if(l==62)return 43;if(l==63)return 47;throw"n:"+l};return i.writeByte=function(l){for(s=s<<8|l&255,t+=8,e+=1;t>=6;)r(s>>>t-6),t-=6},i.flush=function(){if(t>0&&(r(s<<6-t),s=0,t=0),e%3!=0){let l=3-e%3;for(let o=0;o<l;o+=1)n+="="}},i.toString=function(){return n},i},Lm=function(s){let t=s,e=0,n=0,i=0,r={};r.read=function(){for(;i<8;){if(e>=t.length){if(i==0)return-1;throw"unexpected end of file./"+i}let o=t.charAt(e);if(e+=1,o=="=")return i=0,-1;if(o.match(/^\s$/))continue;n=n<<6|a(o.charCodeAt(0)),i+=6}let l=n>>>i-8&255;return i-=8,l};let a=function(l){if(65<=l&&l<=90)return l-65;if(97<=l&&l<=122)return l-97+26;if(48<=l&&l<=57)return l-48+52;if(l==43)return 62;if(l==47)return 63;throw"c:"+l};return r},Dm=function(s,t){let e=s,n=t,i=new Array(s*t),r={};r.setPixel=function(c,h,f){i[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,f=l(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,d={};return d.write=function(p,x){if(p>>>x)throw"length over";for(;f+x>=8;)h.writeByte(255&(p<<f|u)),x-=8-f,p>>>=8-f,u=0,f=0;u=p<<f|u,f=f+x},d.flush=function(){f>0&&h.writeByte(u)},d},l=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,d=o();for(let v=0;v<h;v+=1)d.add(String.fromCharCode(v));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(f));let p=Rf(),x=a(p);x.write(h,u);let b=0,m=String.fromCharCode(i[b]);for(b+=1;b<i.length;){let v=String.fromCharCode(i[b]);b+=1,d.contains(m+v)?m=m+v:(x.write(d.indexOf(m),u),d.size()<4095&&(d.size()==1<<u&&(u+=1),d.add(m+v)),m=v)}return x.write(d.indexOf(m),u),x.write(f,u),x.flush(),p.toByteArray()},o=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},km=function(s,t,e){let n=Dm(s,t);for(let l=0;l<t;l+=1)for(let o=0;o<s;o+=1)n.setPixel(o,l,e(o,l));let i=Rf();n.write(i);let r=Im(),a=i.toByteArray();for(let l=0;l<a.length;l+=1)r.writeByte(a[l]);return r.flush(),"data:image/gif;base64,"+r},Cf=$s,ny=$s.stringToBytes;var ld=0,Uh=1,cd=2;var Ms=1,hd=2,Er=3,$n=0,An=1,Ee=2,ss=0,Rr=1,qn=2,Fh=3,Oh=4,Cr=5;var zs=100,ud=101,fd=102,dd=103,pd=104,md=200,Pr=201,gd=202,bd=203,Bh=204,Gs=205,xd=206,vd=207,yd=208,_d=209,Md=210,Sd=211,wd=212,Td=213,Ad=214,Ho=0,Wo=1,qo=2,mr=3,Xo=4,Ko=5,jo=6,Yo=7,_l=0,Ed=1,Rd=2,Qn=0,zh=1,Gh=2,Vh=3,Ir=4,Hh=5,Wh=6,qh=7;var Xh=300,rs=301,Ss=302,La=303,Da=304,$i=1e3,Ai=1001,Jo=1002,je=1003,Ml=1004;var Kh=1005;var yn=1006,Cd=1007;var Vs=1008;var Xn=1009,jh=1010,Yh=1011,Lr=1012,Sl=1013,vi=1014,Gn=1015,sn=1016,wl=1017,Tl=1018,Hs=1020,Jh=35902,Zh=35899,$h=1021,Qh=1022,yi=1023,Ei=1026,Di=1027,Al=1028,El=1029,ws=1030,Rl=1031;var Cl=1033,ka=33776,Na=33777,Ua=33778,Fa=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,kl=36196,Nl=37492,Ul=37496,Fl=37488,Ol=37489,Oa=37490,Bl=37491,zl=37808,Gl=37809,Vl=37810,Hl=37811,Wl=37812,ql=37813,Xl=37814,Kl=37815,jl=37816,Yl=37817,Jl=37818,Zl=37819,$l=37820,Ql=37821,tc=36492,ec=36494,nc=36495,ic=36283,sc=36284,Ba=36285,rc=36286;var ca=2300,Zo=2301,zo=2302,Rh=2303,Ch=2400,Ph=2401,Ih=2402;var Pd=3200;var za=0,Id=1,ti="",wn="srgb",ha="srgb-linear",ua="linear",De="srgb";var Go=7680;var Ld=519,Dd=512,kd=513,Nd=514,tu=515,Ud=516,Fd=517,eu=518,nu=519,Od=35044,Ws=35048;var iu="300 es",ii=2e3,gr=2001;function Nm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Um={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Um.Float16Array=Float16Array);function Fm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bd(){let s=br("canvas");return s.style.display="block",s}var Pf={},xr=null;function su(...s){let t="THREE."+s.shift();xr?xr("log",t,...s):console.log(t,...s)}function zd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ee(...s){s=zd(s);let t="THREE."+s.shift();if(xr)xr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function te(...s){s=zd(s);let t="THREE."+s.shift();if(xr)xr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function si(...s){let t=s.join(" ");t in Pf||(Pf[t]=!0,ee(...s))}function Gd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vd={[Ho]:Ho,[qo]:jo,[Xo]:Xo,[mr]:Ko,[Wo]:Wo,[jo]:qo,[Yo]:Yo,[Ko]:mr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eh=Math.PI/180,$o=180/Math.PI;function Ga(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function pe(s,t,e){return Math.max(t,Math.min(e,s))}function Om(s,t){return(s%t+t)%t}function nh(s,t,e){return(1-e)*s+e*t}function ac(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ru(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function zm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var uu=class uu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uu.prototype.isVector2=!0;var qt=uu,Ci=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,l){let o=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||o!==u||c!==d||h!==p){let b=o*u+c*d+h*p+f*x;b<0&&(u=-u,d=-d,p=-p,x=-x,b=-b);let m=1-l;if(b<.9995){let v=Math.acos(b),M=Math.sin(v);m=Math.sin(m*v)/M,l=Math.sin(l*v)/M,o=o*m+u*l,c=c*m+d*l,h=h*m+p*l,f=f*m+x*l}else{o=o*m+u*l,c=c*m+d*l,h=h*m+p*l,f=f*m+x*l;let v=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=v,c*=v,h*=v,f*=v}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let l=n[i],o=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=l*p+h*f+o*d-c*u,t[e+1]=o*p+h*u+c*f-l*d,t[e+2]=c*p+h*d+l*u-o*f,t[e+3]=h*p-l*f-o*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(i/2),f=l(r/2),u=o(n/2),d=o(i/2),p=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>l&&n>f){let d=2*Math.sqrt(1+n-l-f);this._w=(h-o)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(l>f){let d=2*Math.sqrt(1+l-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+f-n-l);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+i*c-r*o,this._y=i*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-i*l,this._w=a*h-n*l-i*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,i=-i,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fu=class fu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*i-l*n),h=2*(l*e-r*i),f=2*(r*n-a*e);return this.x=e+o*c+a*f-l*h,this.y=n+o*h+l*c-r*f,this.z=i+o*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=i*o-r*l,this.y=r*a-n*o,this.z=n*l-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ih.copy(this).projectOnVector(t),this.sub(ih)}reflect(t){return this.sub(ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fu.prototype.isVector3=!0;var q=fu,ih=new q,If=new Ci,du=class du{constructor(t,e,n,i,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,o,c)}set(t,e,n,i,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],b=i[3],m=i[6],v=i[1],M=i[4],S=i[7],E=i[2],A=i[5],g=i[8];return r[0]=a*x+l*v+o*E,r[3]=a*b+l*M+o*A,r[6]=a*m+l*S+o*g,r[1]=c*x+h*v+f*E,r[4]=c*b+h*M+f*A,r[7]=c*m+h*S+f*g,r[2]=u*x+d*v+p*E,r[5]=u*b+d*M+p*A,r[8]=u*m+d*S+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+i*r*c-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=h*a-l*c,u=l*o-h*r,d=c*r-a*o,p=e*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(l*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*o)*x,t[5]=(i*r-l*e)*x,t[6]=d*x,t[7]=(n*o-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-i*c,i*o,-i*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};du.prototype.isMatrix3=!0;var re=du,sh=new re,Lf=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Df=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let s={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ti?ua:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ha]:{primaries:t,whitePoint:n,transfer:ua,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:De,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),s}var Me=Gm();function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Qs,Qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qs===void 0&&(Qs=br("canvas")),Qs.width=t.width,Qs.height=t.height;let i=Qs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vm=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ga(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?r.push(rh(i[a].image)):r.push(rh(i[a]))}else r=rh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function rh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Hm=0,ah=new q,kn=class s extends Ri{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ai,i=Ai,r=yn,a=Vs,l=yi,o=Xn,c=s.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ga(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $i:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $i:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Xh;kn.DEFAULT_ANISOTROPY=1;var pu=class pu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,o=t.elements,c=o[0],h=o[4],f=o[8],u=o[1],d=o[5],p=o[9],x=o[2],b=o[6],m=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-b)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+b)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,S=(d+1)/2,E=(m+1)/2,A=(h+u)/4,g=(f+x)/4,y=(p+b)/4;return M>S&&M>E?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=A/n,r=g/n):S>E?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=A/i,r=y/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=g/r,i=y/r),this.set(n,i,r,e),this}let v=Math.sqrt((b-p)*(b-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(b-p)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pu.prototype.isVector4=!0;var Ne=pu,tl=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fa=class extends kn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends kn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var yl=class yl{constructor(t,e,n,i,r,a,l,o,c,h,f,u,d,p,x,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,o,c,h,f,u,d,p,x,b)}set(t,e,n,i,r,a,l,o,c,h,f,u,d,p,x,b){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=l*h,x=l*f;e[0]=o*h,e[4]=-o*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=p+d*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,d=o*f,p=c*h,x=c*f;e[0]=u+x*l,e[4]=p*l-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=d*l-p,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,d=o*f,p=c*h,x=c*f;e[0]=u-x*l,e[4]=-a*f,e[8]=p+d*l,e[1]=d+p*l,e[5]=a*h,e[9]=x-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=l*h,x=l*f;e[0]=o*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=o*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,d=a*c,p=l*o,x=l*c;e[0]=o*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*o,d=a*c,p=l*o,x=l*c;e[0]=o*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=l*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wm,t,qm)}lookAt(t,e,n){let i=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),ds.crossVectors(n,jn),ds.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),ds.crossVectors(n,jn)),ds.normalize(),fo.crossVectors(jn,ds),i[0]=ds.x,i[4]=fo.x,i[8]=jn.x,i[1]=ds.y,i[5]=fo.y,i[9]=jn.y,i[2]=ds.z,i[6]=fo.z,i[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],b=n[10],m=n[14],v=n[3],M=n[7],S=n[11],E=n[15],A=i[0],g=i[4],y=i[8],w=i[12],_=i[1],R=i[5],I=i[9],T=i[13],L=i[2],N=i[6],z=i[10],D=i[14],U=i[3],O=i[7],X=i[11],ht=i[15];return r[0]=a*A+l*_+o*L+c*U,r[4]=a*g+l*R+o*N+c*O,r[8]=a*y+l*I+o*z+c*X,r[12]=a*w+l*T+o*D+c*ht,r[1]=h*A+f*_+u*L+d*U,r[5]=h*g+f*R+u*N+d*O,r[9]=h*y+f*I+u*z+d*X,r[13]=h*w+f*T+u*D+d*ht,r[2]=p*A+x*_+b*L+m*U,r[6]=p*g+x*R+b*N+m*O,r[10]=p*y+x*I+b*z+m*X,r[14]=p*w+x*T+b*D+m*ht,r[3]=v*A+M*_+S*L+E*U,r[7]=v*g+M*R+S*N+E*O,r[11]=v*y+M*I+S*z+E*X,r[15]=v*w+M*T+S*D+E*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],b=t[11],m=t[15],v=o*d-c*u,M=l*d-c*f,S=l*u-o*f,E=a*d-c*h,A=a*u-o*h,g=a*f-l*h;return e*(x*v-b*M+m*S)-n*(p*v-b*E+m*A)+i*(p*M-x*E+m*g)-r*(p*S-x*A+b*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+i*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],b=t[14],m=t[15],v=e*l-n*a,M=e*o-i*a,S=e*c-r*a,E=n*o-i*l,A=n*c-r*l,g=i*c-r*o,y=h*x-f*p,w=h*b-u*p,_=h*m-d*p,R=f*b-u*x,I=f*m-d*x,T=u*m-d*b,L=v*T-M*I+S*R+E*_-A*w+g*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return t[0]=(l*T-o*I+c*R)*N,t[1]=(i*I-n*T-r*R)*N,t[2]=(x*g-b*A+m*E)*N,t[3]=(u*A-f*g-d*E)*N,t[4]=(o*_-a*T-c*w)*N,t[5]=(e*T-i*_+r*w)*N,t[6]=(b*S-p*g-m*M)*N,t[7]=(h*g-u*S+d*M)*N,t[8]=(a*I-l*_+c*y)*N,t[9]=(n*_-e*I-r*y)*N,t[10]=(p*A-x*S+m*v)*N,t[11]=(f*S-h*A-d*v)*N,t[12]=(l*w-a*R-o*y)*N,t[13]=(e*R-n*w+i*y)*N,t[14]=(x*M-p*E-b*v)*N,t[15]=(h*E-f*M+u*v)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+n,h*o-i*a,0,c*o-i*l,h*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,f=l+l,u=r*c,d=r*h,p=r*f,x=a*h,b=a*f,m=l*f,v=o*c,M=o*h,S=o*f,E=n.x,A=n.y,g=n.z;return i[0]=(1-(x+m))*E,i[1]=(d+S)*E,i[2]=(p-M)*E,i[3]=0,i[4]=(d-S)*A,i[5]=(1-(u+m))*A,i[6]=(b+v)*A,i[7]=0,i[8]=(p+M)*g,i[9]=(b-v)*g,i[10]=(1-(u+x))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=tr.set(i[0],i[1],i[2]).length(),l=tr.set(i[4],i[5],i[6]).length(),o=tr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/l,f=1/o;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,e.setFromRotationMatrix(di),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,i,r,a,l=ii,o=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(o)p=r/(a-r),x=a*r/(a-r);else if(l===ii)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===gr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,l=ii,o=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(o)p=1/(a-r),x=a/(a-r);else if(l===ii)p=-2/(a-r),x=-(a+r)/(a-r);else if(l===gr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};yl.prototype.isMatrix4=!0;var xe=yl,tr=new q,di=new xe,Wm=new q(0,0,0),qm=new q(1,1,1),ds=new q,fo=new q,jn=new q,kf=new xe,Nf=new Ci,ri=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],l=i[8],o=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xm=0,Uf=new q,er=new Ci,Xi=new xe,po=new q,ia=new q,Km=new q,jm=new Ci,Ff=new q(1,0,0),Of=new q(0,1,0),Bf=new q(0,0,1),zf={type:"added"},Ym={type:"removed"},nr={type:"childadded",child:null},oh={type:"childremoved",child:null},lh=!0,ch=!0,Ge=class s extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new q,e=new ri,n=new Ci,i=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new re}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=lh,this.matrixWorldAutoUpdate=ch,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Ff,t)}rotateY(t){return this.rotateOnAxis(Of,t)}rotateZ(t){return this.rotateOnAxis(Bf,t)}translateOnAxis(t,e){return Uf.copy(t).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ff,t)}translateY(t){return this.translateOnAxis(Of,t)}translateZ(t){return this.translateOnAxis(Bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?po.copy(t):po.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(ia,po,this.up):Xi.lookAt(po,ia,this.up),this.quaternion.setFromRotationMatrix(Xi),i&&(Xi.extractRotation(i.matrixWorld),er.setFromRotationMatrix(Xi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zf),nr.child=t,this.dispatchEvent(nr),nr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ym),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zf),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,Km),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));i.material=l}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch=t}};Ge.DEFAULT_UP=new q(0,1,0);var Tn=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let b=e.getJointPose(x,n),m=this._getHandJoint(c,x);b!==null&&(m.matrix.fromArray(b.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=b.radius),m.visible=b!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function hh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=Om(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hh(a,r,t+1/3),this.g=hh(a,r,t),this.b=hh(a,r,t-1/3)}return Me.colorSpaceToWorking(this,i),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=Hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return Me.workingToColorSpace(Dn.copy(this),t),Math.round(pe(Dn.r*255,0,255))*65536+Math.round(pe(Dn.g*255,0,255))*256+Math.round(pe(Dn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,i=Dn.g,r=Dn.b,a=Math.max(n,i,r),l=Math.min(n,i,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case n:o=(i-r)/f+(i<r?6:0);break;case i:o=(r-n)/f+2;break;case r:o=(n-i)/f+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=wn){Me.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,i=Dn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Ds),pi.s===0&&(pi.h=Ds.h),Ds.s===0&&(Ds.h=pi.h);let n=nh(pi.h,Ds.h,e),i=nh(pi.s,Ds.s,e),r=nh(pi.l,Ds.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Ft;Ft.NAMES=Hd;var pa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ma=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qi=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new q,Ki=new q,uh=new q,ji=new q,ir=new q,sr=new q,Gf=new q,fh=new q,dh=new q,ph=new q,mh=new Ne,gh=new Ne,bh=new Ne,ga=class s{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mi.subVectors(t,e),i.cross(mi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){mi.subVectors(i,e),Ki.subVectors(n,e),uh.subVectors(t,e);let a=mi.dot(mi),l=mi.dot(Ki),o=mi.dot(uh),c=Ki.dot(Ki),h=Ki.dot(uh),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*o-l*h)*u,p=(a*h-l*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,n,i,r,a,l,o){return this.getBarycoord(t,e,n,i,ji)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ji.x),o.addScaledVector(a,ji.y),o.addScaledVector(l,ji.z),o)}static getInterpolatedAttribute(t,e,n,i,r,a){return mh.setScalar(0),gh.setScalar(0),bh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,n),bh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(mh,r.x),a.addScaledVector(gh,r.y),a.addScaledVector(bh,r.z),a}static isFrontFacing(t,e,n,i){return mi.subVectors(n,e),Ki.subVectors(t,e),mi.cross(Ki).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),mi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,l;ir.subVectors(i,n),sr.subVectors(r,n),fh.subVectors(t,n);let o=ir.dot(fh),c=sr.dot(fh);if(o<=0&&c<=0)return e.copy(n);dh.subVectors(t,i);let h=ir.dot(dh),f=sr.dot(dh);if(h>=0&&f<=h)return e.copy(i);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(ir,a);ph.subVectors(t,r);let d=ir.dot(ph),p=sr.dot(ph);if(p>=0&&d<=p)return e.copy(r);let x=d*c-o*p;if(x<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(sr,l);let b=h*p-d*f;if(b<=0&&f-h>=0&&d-p>=0)return Gf.subVectors(r,i),l=(f-h)/(f-h+(d-p)),e.copy(i).addScaledVector(Gf,l);let m=1/(b+x+u);return a=x*m,l=u*m,e.copy(n).addScaledVector(ir,a).addScaledVector(sr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(sa),go.subVectors(this.max,sa),rr.subVectors(t.a,sa),ar.subVectors(t.b,sa),or.subVectors(t.c,sa),!xh(Zm,rr,ar,or,go)))return!1;ps.subVectors(ar,rr),ms.subVectors(or,ar),ks.subVectors(rr,or);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-ks.z,ks.y,ps.z,0,-ps.x,ms.z,0,-ms.x,ks.z,0,-ks.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-ks.y,ks.x,0];return xh(e,rr,ar,or,go)?(bo.crossVectors(ps,ms),e=[bo.x,bo.y,bo.z],xh(e,rr,ar,or,go)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new q,new q,new q,new q,new q,new q,new q,new q],gi=new q,mo=new Pi,rr=new q,ar=new q,or=new q,ps=new q,ms=new q,ks=new q,sa=new q,go=new q,bo=new q,Ns=new q,Zm=[1,0,0,0,1,0,0,0,1];function xh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ns.fromArray(s,r);let l=i.x*Math.abs(Ns.x)+i.y*Math.abs(Ns.y)+i.z*Math.abs(Ns.z),o=t.dot(Ns),c=e.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var ln=new q,xo=new qt,$m=0,ze=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$m++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Od,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?ru(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zm(t,this.array)}};var _r=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mr=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qm=new Pi,ra=new q,vh=new q,bs=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ra.subVectors(t,this.center);let e=ra.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ra,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ra.copy(t.center).add(vh)),this.expandByPoint(ra.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},t0=0,ni=new xe,yh=new Ge,lr=new q,Yn=new Pi,aa=new Pi,wi=new q,vo=new q,yo=new q,We=class s extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nm(t)?Mr:_r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,Yn.min),yo.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];aa.setFromBufferAttribute(l),this.morphTargetsRelative?(vo.addVectors(Yn.min,aa.min),yo.addVectors(Yn.max,aa.max),Yn.expandByPoint(vo),Yn.expandByPoint(yo)):(Yn.expandByPoint(aa.min),Yn.expandByPoint(aa.max))}Yn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)wi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(wi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)wi.fromBufferAttribute(l,c),o&&(lr.fromBufferAttribute(t,c),wi.add(lr)),i=Math.max(i,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)l[w]=new q,o[w]=new q;let h=new q,f=new q,u=new q,d=new qt,p=new qt,x=new qt,b=new q,m=new q;function v(w,_,R){c[w]=c[_]=c[R]=1,h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,_),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,_),x.fromBufferAttribute(r,R),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(b.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(I),l[w].add(b),l[_].add(b),l[R].add(b),o[w].add(m),o[_].add(m),o[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,_=M.length;w<_;++w){let R=M[w],I=R.start,T=R.count;for(let L=I,N=Math.min(t.count,I+T);L<N;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let S=new q,E=new q,A=new q,g=new q;function y(w){A.fromBufferAttribute(i,w),g.copy(A);let _=l[w];S.copy(_),S.sub(A.multiplyScalar(A.dot(_))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),E.crossVectors(g,_);let I=E.dot(o[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,I)}for(let w=0,_=n.count;w<_;++w)c[w]&&y(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new q,r=new q,a=new q,l=new q,o=new q,c=new q,h=new q,f=new q;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),b=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,b),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,b),l.add(h),o.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wi.fromBufferAttribute(t,e),wi.normalize(),t.setXYZ(e,wi.x,wi.y,wi.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),d=0,p=0;for(let x=0,b=o.length;x<b;x++){l.isInterleavedBufferAttribute?d=o[x]*l.data.stride+l.offset:d=o[x]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new ze(u,h,f)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let i={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[o]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _h=new q,e0=new q,n0=new re,bi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=_h.subVectors(n,e).cross(e0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(_h),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||n0.getNormalMatrix(t),i=this.coplanarPoint(_h).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},i0=0,ts=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ga(),this.name="",this.type="Material",this.blending=Rr,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=Gs,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _o=new q,Vf=new q,ba=class extends Ge{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){_o.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(_o);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){_o.setFromMatrixPosition(t.matrixWorld),Vf.setFromMatrixPosition(this.matrixWorld);let n=_o.distanceTo(Vf)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,l=a*(1-Math.min(e[i].hysteresis,1));n>l&&(e[i].object.visible=!0,this._transitionProgress=(n-l)/(a-l),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Ji=new q,Mh=new q,Mo=new q,So=new q,nl=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Mh.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),So.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mo),l=So.dot(this.direction),o=-So.dot(Mo),c=So.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*o-l,u=a*l-o,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u<=-p?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Mh).addScaledVector(Mo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let n=Ji.dot(this.direction),i=Ji.dot(Ji)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,b=e.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,S=Math.abs(o),E=Math.abs(c),A=Math.abs(h),g,y,w,_,R,I,T,L,N,z,D,U;if(S>=E&&S>=A?(w=o,I=f,N=p,U=m,o>=0?(g=c,y=h,_=u,R=d,T=x,L=b,z=v,D=M):(g=h,y=c,_=d,R=u,T=b,L=x,z=M,D=v)):E>=A?(w=c,I=u,N=x,U=v,c>=0?(g=h,y=o,_=d,R=f,T=b,L=p,z=M,D=m):(g=o,y=h,_=f,R=d,T=p,L=b,z=m,D=M)):(w=h,I=d,N=b,U=M,h>=0?(g=o,y=c,_=f,R=u,T=p,L=x,z=m,D=v):(g=c,y=o,_=u,R=f,T=x,L=p,z=v,D=m)),w===0)return null;let O=g/w,X=y/w,ht=1/w,ft=_-O*I,bt=R-X*I,$=T-O*N,xt=L-X*N,vt=z-O*U,Tt=D-X*U,ut=vt*xt-Tt*$,B=ft*Tt-bt*vt,tt=$*bt-xt*ft;if(i){if(ut<0||B<0||tt<0)return null}else if((ut<0||B<0||tt<0)&&(ut>0||B>0||tt>0))return null;let K=ut+B+tt;if(K===0)return null;let H=ht*(ut*I+B*N+tt*U);return(K>0?H<0:H>0)?null:this.at(H/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hf=new xe,Us=new nl,wo=new bs,Wf=new q,To=new q,Ao=new q,Eo=new q,qf=new q,Xf=new q,Kf=new q,Ro=new qt,Co=new qt,Po=new qt,Sh=new Ne,Io=new Ne,jf=new q,Lo=new q,le=class extends Ge{constructor(t=new We,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],l=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Io.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(Sh.fromBufferAttribute(a[c],e),l?Io.addScaledVector(Sh,f):Io.addScaledVector(Sh.sub(n),f))}n.add(Io)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(wo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(wo,Wf)===null||Us.origin.distanceToSquared(Wf)>(t.far-t.near)**2))&&(Hf.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Hf),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let b=u[p],m=a[b.materialIndex],v=Math.max(b.start,d.start),M=Math.min(l.count,Math.min(b.start+b.count,d.start+d.count));for(let S=v,E=M;S<E;S+=3){let A=l.getX(S),g=l.getX(S+1),y=l.getX(S+2);i=Do(this,m,t,n,c,h,f,A,g,y),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=b.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let b=p,m=x;b<m;b+=3){let v=l.getX(b),M=l.getX(b+1),S=l.getX(b+2);i=Do(this,a,t,n,c,h,f,v,M,S),i&&(i.faceIndex=Math.floor(b/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let b=u[p],m=a[b.materialIndex],v=Math.max(b.start,d.start),M=Math.min(o.count,Math.min(b.start+b.count,d.start+d.count));for(let S=v,E=M;S<E;S+=3){let A=S,g=S+1,y=S+2;i=Do(this,m,t,n,c,h,f,A,g,y),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=b.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let b=p,m=x;b<m;b+=3){let v=b,M=b+1,S=b+2;i=Do(this,a,t,n,c,h,f,v,M,S),i&&(i.faceIndex=Math.floor(b/3),e.push(i))}}}};function s0(s,t,e,n,i,r,a,l){let o;if(t.side===An?o=n.intersectTriangle(a,r,i,!0,l):o=n.intersectTriangle(i,r,a,t.side===$n,l),o===null)return null;Lo.copy(l),Lo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:s}}function Do(s,t,e,n,i,r,a,l,o,c){s.getVertexAttribute("position",l,To),s.getVertexAttribute("position",o,Ao),s.getVertexAttribute("position",c,Eo);let h=s0(s,t,e,n,To,Ao,Eo,jf);if(h){let f=new q;ga.getBarycoord(jf,To,Ao,Eo,f),i&&(s.getVertexAttribute("uv",l,Ro),s.getVertexAttribute("uv",o,Co),s.getVertexAttribute("uv",c,Po),h.uv=new qt().addScaledVector(Ro,f.x).addScaledVector(Co,f.y).addScaledVector(Po,f.z)),r&&(s.getVertexAttribute("uv1",l,Ro),s.getVertexAttribute("uv1",o,Co),s.getVertexAttribute("uv1",c,Po),h.uv1=new qt().addScaledVector(Ro,f.x).addScaledVector(Co,f.y).addScaledVector(Po,f.z)),a&&(s.getVertexAttribute("normal",l,qf),s.getVertexAttribute("normal",o,Xf),s.getVertexAttribute("normal",c,Kf),h.normal=new q().addScaledVector(qf,f.x).addScaledVector(Xf,f.y).addScaledVector(Kf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new q,materialIndex:0};ga.getNormal(To,Ao,Eo,u.normal),h.face=u,h.barycoord=f}return h}var xa=class extends kn{constructor(t=null,e=1,n=1,i,r,a,l,o,c=je,h=je,f,u){super(null,a,l,o,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class extends ze{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new xe,Yf=new xe,ko=[],Jf=new Pi,r0=new xe,oa=new le,la=new bs,Wn=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,r0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Jf.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(Jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),la.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(la)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=i[a+l]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),t.ray.intersectsSphere(la)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cr),Yf.multiplyMatrices(n,cr),oa.matrixWorld=Yf,oa.raycast(t,ko);for(let a=0,l=ko.length;a<l;a++){let o=ko[a];o.instanceId=r,o.object=this,e.push(o)}ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xa(new Float32Array(i*this.count),i,this.count,Al,Gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fs=new bs,a0=new qt(.5,.5),No=new q,xs=class{constructor(t=new bi,e=new bi,n=new bi,i=new bi,r=new bi,a=new bi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){let i=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],b=r[10],m=r[11],v=r[12],M=r[13],S=r[14],E=r[15];if(i[0].setComponents(c-a,d-h,m-p,E-v).normalize(),i[1].setComponents(c+a,d+h,m+p,E+v).normalize(),i[2].setComponents(c+l,d+f,m+x,E+M).normalize(),i[3].setComponents(c-l,d-f,m-x,E-M).normalize(),n)i[4].setComponents(o,u,b,S).normalize(),i[5].setComponents(c-o,d-u,m-b,E-S).normalize();else if(i[4].setComponents(c-o,d-u,m-b,E-S).normalize(),e===ii)i[5].setComponents(c+o,d+u,m+b,E+S).normalize();else if(e===gr)i[5].setComponents(o,u,b,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=a0.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(No.x=i.normal.x>0?t.max.x:t.min.x,No.y=i.normal.y>0?t.max.y:t.min.y,No.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new xe,il=class s{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new xs),n[i].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new xs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var va=class extends kn{constructor(t=[],e=rs,n,i,r,a,l,o,c,h){super(t,e,n,i,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xi=class extends kn{constructor(t,e,n,i,r,a,l,o,c){super(t,e,n,i,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends kn{constructor(t,e,n=vi,i,r,a,l=je,o=je,c,h=Ei,f=1){if(h!==Ei&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends es{constructor(t,e=vi,n=rs,i,r,a=je,l=je,o,c=Ei){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_a=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class s extends We{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let l=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(f,2));function p(x,b,m,v,M,S,E,A,g,y,w){let _=S/g,R=E/y,I=S/2,T=E/2,L=A/2,N=g+1,z=y+1,D=0,U=0,O=new q;for(let X=0;X<z;X++){let ht=X*R-T;for(let ft=0;ft<N;ft++){let bt=ft*_-I;O[x]=bt*v,O[b]=ht*M,O[m]=L,c.push(O.x,O.y,O.z),O[x]=0,O[b]=0,O[m]=A>0?1:-1,h.push(O.x,O.y,O.z),f.push(ft/g),f.push(1-X/y),D+=1}}for(let X=0;X<y;X++)for(let ht=0;ht<g;ht++){let ft=u+ht+N*X,bt=u+ht+N*(X+1),$=u+(ht+1)+N*(X+1),xt=u+(ht+1)+N*X;o.push(ft,bt,xt),o.push(bt,$,xt),U+=6}l.addGroup(d,U,w),d+=U,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Os=class s extends We{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],l=[],o=[],c=new q,h=new qt;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,o.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class s extends We{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],b=n/2,m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ve(f,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(d,2));function v(){let S=new q,E=new q,A=0,g=(e-t)/n;for(let y=0;y<=r;y++){let w=[],_=y/r,R=_*(e-t)+t;for(let I=0;I<=i;I++){let T=I/i,L=T*o+l,N=Math.sin(L),z=Math.cos(L);E.x=R*N,E.y=-_*n+b,E.z=R*z,f.push(E.x,E.y,E.z),S.set(N,g,z).normalize(),u.push(S.x,S.y,S.z),d.push(T,1-_),w.push(p++)}x.push(w)}for(let y=0;y<i;y++)for(let w=0;w<r;w++){let _=x[w][y],R=x[w+1][y],I=x[w+1][y+1],T=x[w][y+1];(t>0||w!==0)&&(h.push(_,R,T),A+=3),(e>0||w!==r-1)&&(h.push(R,I,T),A+=3)}c.addGroup(m,A,0),m+=A}function M(S){let E=p,A=new qt,g=new q,y=0,w=S===!0?t:e,_=S===!0?1:-1;for(let I=1;I<=i;I++)f.push(0,b*_,0),u.push(0,_,0),d.push(.5,.5),p++;let R=p;for(let I=0;I<=i;I++){let L=I/i*o+l,N=Math.cos(L),z=Math.sin(L);g.x=w*z,g.y=b*_,g.z=w*N,f.push(g.x,g.y,g.z),u.push(0,_,0),A.x=N*.5+.5,A.y=z*.5*_+.5,d.push(A.x,A.y),p++}for(let I=0;I<i;I++){let T=E+I,L=R+I;S===!0?h.push(L,L+1,T):h.push(L+1,L,T),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ns=class s extends ke{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,i,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sl=class s extends We{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];l(i),c(n),h(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let M=new q,S=new q,E=new q;for(let A=0;A<e.length;A+=3)d(e[A+0],M),d(e[A+1],S),d(e[A+2],E),o(M,S,E,v)}function o(v,M,S,E){let A=E+1,g=[];for(let y=0;y<=A;y++){g[y]=[];let w=v.clone().lerp(S,y/A),_=M.clone().lerp(S,y/A),R=A-y;for(let I=0;I<=R;I++)I===0&&y===A?g[y][I]=w:g[y][I]=w.clone().lerp(_,I/R)}for(let y=0;y<A;y++)for(let w=0;w<2*(A-y)-1;w++){let _=Math.floor(w/2);w%2===0?(u(g[y][_+1]),u(g[y+1][_]),u(g[y][_])):(u(g[y][_+1]),u(g[y+1][_+1]),u(g[y+1][_]))}}function c(v){let M=new q;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(v),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){let v=new q;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let S=b(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(S,1-E)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let M=a[v+0],S=a[v+2],E=a[v+4],A=Math.max(M,S,E),g=Math.min(M,S,E);A>.9&&g<.1&&(M<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,M){let S=v*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function p(){let v=new q,M=new q,S=new q,E=new q,A=new qt,g=new qt,y=new qt;for(let w=0,_=0;w<r.length;w+=9,_+=6){v.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),A.set(a[_+0],a[_+1]),g.set(a[_+2],a[_+3]),y.set(a[_+4],a[_+5]),E.copy(v).add(M).add(S).divideScalar(3);let R=b(E);x(A,_+0,v,R),x(g,_+2,M,R),x(y,_+4,S,R)}}function x(v,M,S,E){E<0&&v.x===1&&(a[M]=v.x-1),S.x===0&&S.z===0&&(a[M]=E/2/Math.PI+.5)}function b(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var rl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(i=Math.floor(l+(o-l)/2),c=n[i]-a,c<0)l=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),l=this.getPoint(r),o=e||(a.isVector2?new qt:new q);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,i=[],r=[],a=[],l=new q,o=new xe;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],l),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(i[d-1],i[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(pe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(pe(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function au(){let s=0,t=0,e=0,n=0;function i(r,a,l,o){s=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){i(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,f){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,d=(l-a)/h-(o-a)/(h+f)+(o-l)/f;u*=h,d*=h,i(a,l,u,d)},calc:function(r){let a=r*r,l=a*r;return s+t*r+e*a+n*l}}}var $f=new q,Qf=new q,wh=new au,Th=new au,Ah=new au,Ma=class extends rl{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new q){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=i[(l-1)%r]:(Qf.subVectors(i[0],i[1]).add(i[0]),c=Qf);let f=i[l%r],u=i[(l+1)%r];if(this.closed||l+2<r?h=i[(l+2)%r]:($f.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=$f),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),b<1e-4&&(b=x),wh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,b),Th.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,b),Ah.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,b)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Th.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ah.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(wh.calc(o),Th.calc(o),Ah.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new q().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Sa=class s extends sl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Je=class s extends We{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(i),c=l+1,h=o+1,f=t/l,u=e/o,d=[],p=[],x=[],b=[];for(let m=0;m<h;m++){let v=m*u-a;for(let M=0;M<c;M++){let S=M*f-r;p.push(S,-v,0),x.push(0,0,1),b.push(M/l),b.push(1-m/o)}}for(let m=0;m<o;m++)for(let v=0;v<l;v++){let M=v+c*m,S=v+c*(m+1),E=v+1+c*(m+1),A=v+1+c*m;d.push(M,S,A),d.push(S,E,A)}this.setIndex(d),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Li=class s extends We{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new q,u=new q,d=[],p=[],x=[],b=[];for(let m=0;m<=n;m++){let v=[],M=m/n,S=a+M*l,E=t*Math.cos(S),A=Math.sqrt(t*t-E*E),g=0;m===0&&a===0?g=.5/e:m===n&&o===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let w=y/e,_=i+w*r;f.x=-A*Math.cos(_),f.y=E,f.z=A*Math.sin(_),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),b.push(w+g,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let M=h[m][v+1],S=h[m][v],E=h[m+1][v],A=h[m+1][v+1];(m!==0||a>0)&&d.push(M,S,A),(m!==n-1||o<Math.PI)&&d.push(S,E,A)}this.setIndex(d),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function qs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(td(i))i.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(td(i[0])){let r=[];for(let a=0,l=i.length;a<l;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Nn(s){let t={};for(let e=0;e<s.length;e++){let n=qs(s[e]);for(let i in n)t[i]=n[i]}return t}function td(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function o0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ou(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Xs={clone:qs,merge:Nn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(i.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new q().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zn=class extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wa=class extends zn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Jn=class extends ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=_l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ol=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Uo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var vs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let l=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends vs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,l=i[r],o=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,l=2*e-n;break;case Ih:r=i.length-2,l=e+i[r]-i[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Ph:a=t,o=2*n-e;break;case Ih:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,b=x*p,m=-u*b+2*u*x-u*p,v=(1+u)*b+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-d)*b+(1.5+d)*x+.5*p,S=d*b-d*x;for(let E=0;E!==l;++E)r[E]=m*a[h+E]+v*a[c+E]+M*a[o+E]+S*a[f+E];return r}},hl=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},ul=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends vs{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(i-e),x=1-p;for(let b=0;b!==l;++b)r[b]=a[c+b]*x+a[o+b]*p;return r}let u=l*2,d=t-1;for(let p=0;p!==l;++p){let x=a[c+p],b=a[o+p],m=d*u+p*2,v=f[m],M=f[m+1],S=t*u+p*2,E=h[S],A=h[S+1],g=u0(n,e,v,E,i);r[p]=Wd(g,x,M,A,b)}return r}};function Wd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function h0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function u0(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let l=Wd(r,t,e,n,i)-s;if(Math.abs(l)<1e-10)break;let o=h0(r,t,e,n,i);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Zn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Uo(t.settings)&&(n.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ca:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Uo(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Uo(this.settings)&&(nd(this.settings.inTangents,t),nd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){te("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){te("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(i!==void 0&&Fm(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zo,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(i)o=!0;else{let f=l*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Uo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ed(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function nd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Zo;var ys=class extends Zn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ca;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}};dl.prototype.ValueTypeName="color";var pl=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}};pl.prototype.ValueTypeName="number";var ml=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(i-e),c=t*l;for(let h=c+l;c!==h;c+=4)Ci.slerpFlat(r,0,a,c-l,a,c,o);return r}},Ta=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Zn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ca;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}};gl.prototype.ValueTypeName="vector";var Vo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(id(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!id(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function id(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var bl=class{constructor(t,e,n){let i=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qd=new bl,Sr=class{constructor(t){this.manager=t!==void 0?t:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=new WeakMap,xl=class extends Sr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Vo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=ur.get(a);f===void 0&&(f=[],ur.set(a,f)),f.push({onLoad:e,onError:i})}return a}let l=br("img");function o(){h(),e&&e(this);let f=ur.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}ur.delete(this),r.manager.itemEnd(t)}function c(f){h(),i&&i(f),Vo.remove(`image:${t}`);let u=ur.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}ur.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Vo.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Aa=class extends Sr{constructor(t){super(t)}load(t,e,n,i){let r=new kn,a=new xl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},wr=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ea=class extends wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Eh=new xe,sd=new q,rd=new q,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(sd),rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,l=i?i.w/r.y:1,o=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===gr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fo=new q,Oo=new Ci,Ti=new q,Ca=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fo,Oo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fo,Oo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,Ti.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},gs=new q,ad=new qt,od=new qt,fn=class extends Ca{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,ad,od),e.subVectors(od,ad)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/o,e-=a.offsetY*n/c,i*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lh=class extends Ra{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},Pa=class extends wr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},is=class extends Ca{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,l=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dh=class extends Ra{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var fr=-90,dr=1,Ar=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new fn(fr,dr,t,e);i.layers=this.layers,this.add(i);let r=new fn(fr,dr,t,e);r.layers=this.layers,this.add(r);let a=new fn(fr,dr,t,e);a.layers=this.layers,this.add(a);let l=new fn(fr,dr,t,e);l.layers=this.layers,this.add(l);let o=new fn(fr,dr,t,e);o.layers=this.layers,this.add(o);let c=new fn(fr,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;t.isWebGLRenderer===!0?b=t.state.buffers.depth.getReversed():b=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,i),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,i),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vl=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ia=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=f0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function f0(){this._document.hidden===!1&&this.reset()}var lu="\\[\\]\\.:\\/",d0=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",p0="[^"+lu.replace("\\.","")+"]",m0=/((?:WC+[\/:])*)/.source.replace("WC",cu),g0=/(WCOD+)?/.source.replace("WCOD",p0),b0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),v0=new RegExp("^"+m0+g0+b0+x0+"$"),y0=["material","materials","bones","map"],Bo=["__proto__","constructor","prototype"],kh=class{constructor(t,e,n){let i=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(t){let e=v0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bo.includes(n)||Bo.includes(e.objectIndex)||Bo.includes(i)||Bo.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=kh;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sy=new Float32Array(1);var mu=class mu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};mu.prototype.isMatrix2=!0;var Nh=mu;function hu(s,t,e,n){let i=_0(n);switch(e){case $h:return s*t;case Al:return s*t/i.components*i.byteLength;case El:return s*t/i.components*i.byteLength;case ws:return s*t*2/i.components*i.byteLength;case Rl:return s*t*2/i.components*i.byteLength;case Qh:return s*t*3/i.components*i.byteLength;case yi:return s*t*4/i.components*i.byteLength;case Cl:return s*t*4/i.components*i.byteLength;case ka:case Na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Il:case Dl:return Math.max(s,16)*Math.max(t,8)/4;case Pl:case Ll:return Math.max(s,8)*Math.max(t,8)/2;case kl:case Nl:case Fl:case Ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ul:case Oa:case Bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case tc:case ec:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ic:case sc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ba:case rc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _0(s){switch(s){case Xn:case jh:return{byteLength:1,components:1};case Lr:case Yh:case sn:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case vi:case Sl:case Gn:return{byteLength:4,components:1};case Jh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function C0(s){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),o.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let x=u[d],b=u[p];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++d,u[d]=b)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let b=u[p];s.bufferSubData(h,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,F0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_g=`#ifdef USE_ANISOTROPY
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Eg=`uniform sampler2D dfgLUT;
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
}`,Rg=`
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ib=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ob=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,db=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pb=`float getShadowMask() {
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
}`,mb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gb=`#ifdef USE_SKINNING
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
#endif`,bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xb=`#ifdef USE_SKINNING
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
#endif`,vb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_b=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sb=`#ifdef USE_TRANSMISSION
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
#endif`,wb=`#ifdef USE_TRANSMISSION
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pb=`uniform sampler2D t2D;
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lb=`uniform float backgroundBlurriness;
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
}`,Db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nb=`#include <common>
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
}`,Ub=`#if DEPTH_PACKING == 3200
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
}`,Fb=`#define DISTANCE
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
}`,Ob=`#define DISTANCE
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
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`uniform float scale;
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
}`,Vb=`uniform vec3 diffuse;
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
}`,Hb=`#include <common>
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
}`,Wb=`uniform vec3 diffuse;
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
}`,qb=`#define LAMBERT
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
}`,Xb=`#define LAMBERT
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
}`,Kb=`#define MATCAP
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
}`,jb=`#define MATCAP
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
}`,Yb=`#define NORMAL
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
}`,Jb=`#define NORMAL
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
}`,Zb=`#define PHONG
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
}`,$b=`#define PHONG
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
}`,Qb=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:P0,alphahash_pars_fragment:I0,alphamap_fragment:L0,alphamap_pars_fragment:D0,alphatest_fragment:k0,alphatest_pars_fragment:N0,aomap_fragment:U0,aomap_pars_fragment:F0,batching_pars_vertex:O0,batching_vertex:B0,begin_vertex:z0,beginnormal_vertex:G0,bsdfs:V0,iridescence_fragment:H0,bumpmap_pars_fragment:W0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:j0,color_fragment:Y0,color_pars_fragment:J0,color_pars_vertex:Z0,color_vertex:$0,common:Q0,defaultnormal_vertex:tg,displacementmap_pars_vertex:eg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:lg,envmap_pars_fragment:cg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:_g,envmap_vertex:ug,fog_vertex:fg,fog_pars_vertex:dg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:bg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:vg,lights_pars_begin:yg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:wg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Eg,lights_fragment_begin:Rg,lights_fragment_maps:Cg,lights_fragment_end:Pg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:Ng,map_fragment:Ug,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Vg,morphcolor_vertex:Hg,morphnormal_vertex:Wg,morphtarget_pars_vertex:qg,morphtarget_vertex:Xg,normal_fragment_begin:Kg,normal_fragment_maps:jg,normal_pars_fragment:Yg,normal_pars_vertex:Jg,normal_vertex:Zg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:tb,clearcoat_pars_fragment:eb,iridescence_pars_fragment:nb,opaque_fragment:ib,packing:sb,premultiplied_alpha_fragment:rb,project_vertex:ab,dithering_fragment:ob,dithering_pars_fragment:lb,roughnessmap_fragment:cb,roughnessmap_pars_fragment:hb,shadowmap_pars_fragment:ub,shadowmap_pars_vertex:fb,shadowmap_vertex:db,shadowmask_pars_fragment:pb,skinbase_vertex:mb,skinning_pars_vertex:gb,skinning_vertex:bb,skinnormal_vertex:xb,specularmap_fragment:vb,specularmap_pars_fragment:yb,tonemapping_fragment:_b,tonemapping_pars_fragment:Mb,transmission_fragment:Sb,transmission_pars_fragment:wb,uv_pars_fragment:Tb,uv_pars_vertex:Ab,uv_vertex:Eb,worldpos_vertex:Rb,background_vert:Cb,background_frag:Pb,backgroundCube_vert:Ib,backgroundCube_frag:Lb,cube_vert:Db,cube_frag:kb,depth_vert:Nb,depth_frag:Ub,distance_vert:Fb,distance_frag:Ob,equirect_vert:Bb,equirect_frag:zb,linedashed_vert:Gb,linedashed_frag:Vb,meshbasic_vert:Hb,meshbasic_frag:Wb,meshlambert_vert:qb,meshlambert_frag:Xb,meshmatcap_vert:Kb,meshmatcap_frag:jb,meshnormal_vert:Yb,meshnormal_frag:Jb,meshphong_vert:Zb,meshphong_frag:$b,meshphysical_vert:Qb,meshphysical_frag:tx,meshtoon_vert:ex,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ax,sprite_vert:ox,sprite_frag:lx},Wa=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new va(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nn(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:ss});r.uniforms.tEquirect.value=e;let a=new le(i,r),l=e.minFilter;return e.minFilter===Vs&&(e.minFilter=yn),new Ar(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new le(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===rs||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(s,t,e){return new Wa(s,{minFilter:Vs,generateMipmaps:t,type:sn,colorSpace:ha,depthBuffer:e})}function Nr(s,t,e){return new Ce({name:s,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:An,blending:ss,depthTest:!1,depthWrite:!1})}function Xd(s){return Nr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kd(s){return Nr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cx=256,jd=256,hx=512,xu=class{constructor(t){this._cubeMapGenerator=new cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(ac(6/r),16),cx),l=Math.min(2*a,jd),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hc(a,!1,!1),n.texture.minFilter=yn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ux());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===rs||t.mapping===Ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ac(i),jd),hx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ux(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Ni={basic:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Nn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Nn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Nn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Nn([kt.points,kt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Nn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Nn([kt.common,kt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Nn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Nn([kt.sprite,kt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Nn([kt.common,kt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Nn([kt.lights,kt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ni.physical={uniforms:Nn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var oc={r:0,b:0,g:0},fx=new xe,pp=new re;pp.set(-1,0,0,0,1,0,0,0,1);function dx(s,t,e,n,i,r){let a=new Ft(0),l=i===!0?0:1,o,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let g=A.mapping;(g===rs||g===Ss||g===La||g===Da)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=b(E):A=t.get(A)}return A}function b(E){let A=E.background,g=d.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(E,g));let y=E.backgroundBlurriness;if(g.texture!==A||g.version!==A.pmremVersion||g.blurriness!==y){let w=A.image;if(!(w&&(A.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;p===null&&(p=new xu(s)),g.renderTarget=p.fromTexture(A,y,g.renderTarget),g.texture!==A&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),A.addEventListener("dispose",g.onTextureDispose),g.texture=A),g.version=A.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function m(E){let A=!1,g=x(E);g===null?M(a,l):g&&g.isColor&&(M(g,1),A=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,A){let g=x(A);g&&g.isCubeTexture?(c===void 0&&(c=new le(new nn(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:qs(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(A.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pp),c.material.toneMapped=Me.getTransfer(g.colorSpace)!==De,(h!==g||f!==g.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new le(new Je(2,2),new Ce({name:"BackgroundMaterial",uniforms:qs(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.toneMapped=Me.getTransfer(g.colorSpace)!==De,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==s.toneMapping)&&(o.material.needsUpdate=!0,h=g,f=g.version,u=s.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function M(E,A){E.getRGB(oc,ou(s)),e.buffers.color.setClear(oc.r,oc.g,oc.b,A,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),l=A,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,M(a,l)},render:m,addToRenderList:v,dispose:S}}function px(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function l(R,I,T,L,N){let z=!1,D=f(R,L,T,I);r!==D&&(r=D,c(r.object)),z=d(R,L,T,N),z&&p(R,L,T,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,S(R,I,T,L),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function o(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function f(R,I,T,L){let N=L.wireframe===!0,z=n[I.id];z===void 0&&(z={},n[I.id]=z);let D=R.isInstancedMesh===!0?R.id:0,U=z[D];U===void 0&&(U={},z[D]=U);let O=U[T.id];O===void 0&&(O={},U[T.id]=O);let X=O[N];return X===void 0&&(X=u(o()),O[N]=X),X}function u(R){let I=[],T=[],L=[];for(let N=0;N<e;N++)I[N]=0,T[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:T,attributeDivisors:L,object:R,attributes:{},index:null}}function d(R,I,T,L){let N=r.attributes,z=I.attributes,D=0,U=T.getAttributes();for(let O in U)if(U[O].location>=0){let ht=N[O],ft=z[O];if(ft===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(ft=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(ft=R.instanceColor)),ht===void 0||ht.attribute!==ft||ft&&ht.data!==ft.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function p(R,I,T,L){let N={},z=I.attributes,D=0,U=T.getAttributes();for(let O in U)if(U[O].location>=0){let ht=z[O];ht===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(ht=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(ht=R.instanceColor));let ft={};ft.attribute=ht,ht&&ht.data&&(ft.data=ht.data),N[O]=ft,D++}r.attributes=N,r.attributesNum=D,r.index=L}function x(){let R=r.newAttributes;for(let I=0,T=R.length;I<T;I++)R[I]=0}function b(R){m(R,0)}function m(R,I){let T=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;T[R]=1,L[R]===0&&(s.enableVertexAttribArray(R),L[R]=1),N[R]!==I&&(s.vertexAttribDivisor(R,I),N[R]=I)}function v(){let R=r.newAttributes,I=r.enabledAttributes;for(let T=0,L=I.length;T<L;T++)I[T]!==R[T]&&(s.disableVertexAttribArray(T),I[T]=0)}function M(R,I,T,L,N,z,D){D===!0?s.vertexAttribIPointer(R,I,T,N,z):s.vertexAttribPointer(R,I,T,L,N,z)}function S(R,I,T,L){x();let N=L.attributes,z=T.getAttributes(),D=I.defaultAttributeValues;for(let U in z){let O=z[U];if(O.location>=0){let X=N[U];if(X===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let ht=X.normalized,ft=X.itemSize,bt=t.get(X);if(bt===void 0)continue;let $=bt.buffer,xt=bt.type,vt=bt.bytesPerElement,Tt=xt===s.INT||xt===s.UNSIGNED_INT||X.gpuType===Sl;if(X.isInterleavedBufferAttribute){let ut=X.data,B=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,tt=X.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)m(O.location+K,ut.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let K=0;K<O.locationSize;K++)b(O.location+K);s.bindBuffer(s.ARRAY_BUFFER,$);for(let K=0;K<O.locationSize;K++)M(O.location+K,ft/O.locationSize,xt,ht,B*vt,(tt+ft/O.locationSize*K)*vt,Tt)}else{if(X.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)m(O.location+ut,X.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ut=0;ut<O.locationSize;ut++)b(O.location+ut);s.bindBuffer(s.ARRAY_BUFFER,$);for(let ut=0;ut<O.locationSize;ut++)M(O.location+ut,ft/O.locationSize,xt,ht,ft*vt,ft/O.locationSize*ut*vt,Tt)}}else if(D!==void 0){let ht=D[U];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(O.location,ht);break;case 3:s.vertexAttrib3fv(O.location,ht);break;case 4:s.vertexAttrib4fv(O.location,ht);break;default:s.vertexAttrib1fv(O.location,ht)}}}}v()}function E(){w();for(let R in n){let I=n[R];for(let T in I){let L=I[T];for(let N in L){let z=L[N];for(let D in z)h(z[D].object),delete z[D];delete L[N]}}delete n[R]}}function A(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let T in I){let L=I[T];for(let N in L){let z=L[N];for(let D in z)h(z[D].object),delete z[D];delete L[N]}}delete n[R.id]}function g(R){for(let I in n){let T=n[I];for(let L in T){let N=T[L];if(N[R.id]===void 0)continue;let z=N[R.id];for(let D in z)h(z[D].object),delete z[D];delete N[R.id]}}}function y(R){for(let I in n){let T=n[I],L=R.isInstancedMesh===!0?R.id:0,N=T[L];if(N!==void 0){for(let z in N){let D=N[z];for(let U in D)h(D[U].object),delete D[U];delete N[z]}delete T[L],Object.keys(T).length===0&&delete n[I]}}}function w(){_(),a=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:w,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:b,disableUnusedAttributes:v}}function mx(s,t,e){let n;function i(o){n=o}function r(o,c){s.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(s.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function gx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(g){return!(g!==yi&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let y=g===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Xn&&g!==Gn&&!y&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),b=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:b,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:E,samples:A}}function bx(s){let t=this,e=null,n=0,i=!1,r=!1,a=new bi,l=new re,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,b=f.clipShadows,m=s.get(f);if(!i||p===null||p.length===0||r&&!b)r?h(null):c();else{let v=r?0:n,M=v*4,S=m.clippingState||null;o.value=S,S=h(p,u,M,d);for(let E=0;E!==M;++E)S[E]=e[E];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,b=null;if(x!==0){if(b=o.value,p!==!0||b===null){let m=d+x*4,v=u.matrixWorldInverse;l.getNormalMatrix(v),(b===null||b.length<m)&&(b=new Float32Array(m));for(let M=0,S=d;M!==x;++M,S+=4)a.copy(f[M]).applyMatrix4(v,l),a.normal.toArray(b,S),b[S+3]=a.constant}o.value=b,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,b}}var Yd=256,xx=3,vx=20,mp=256,gp=16,yx=3,_x=new q,Mx=new Ft,kr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:l=_x}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(Mx));let b=new Ar(n,i,h);return b.position.copy(l),b.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yd,ac(t))}_fromTexture(t,e){t.mapping===rs||t.mapping===Ss?this._setSize(t.image.length===0?Yd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hc(t,!1,!1),n=Math.log2(t)-xx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sx(),this._integrationMaterial=wx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gp);for(let a=0;a<=n;a++){let l=s.lodToRoughness(a,n);if(a>n-yx)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(mp*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Sx(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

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
	`)}function wx(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gp}},`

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
	`)}function Tx(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vx}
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
	`)}function Ax(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===La||d===Da)if(t.has(u)){let p=t.get(u).texture;return l(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Wa(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===La||d===Da,x=d===rs||d===Ss;if(p||x){let b=e.get(u),m=b!==void 0?b.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new kr(s)),b=p?n.fromEquirectangular(u,b):n.fromCubemap(u,b),b.texture.pmremVersion=u.pmremVersion,e.set(u,b),b.texture;if(b!==void 0)return b.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&o(v)?(n===null&&(n=new kr(s)),b=p?n.fromEquirectangular(u):n.fromCubemap(u),b.texture.pmremVersion=u.pmremVersion,e.set(u,b),u.addEventListener("dispose",h),b.texture):null}}}return u}function l(u,d){return d===La?u.mapping=rs:d===Da&&(u.mapping=Ss),u}function o(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Ex(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&si("WebGLRenderer: "+n+" extension not supported."),i}}}function Rx(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(let b in p.attributes)t.remove(p.attributes[b]);p.removeEventListener("dispose",l),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",l),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let b in x)t.update(x[b],s.ARRAY_BUFFER)}function f(p){let x=p.index,b=p.attributes.position,m=0;if(b===void 0)return;let v=x!==null?x.count:b.count-1,M=b.count>=65535?Mr:_r,S=new M(Math.ceil(v/3)*6,1),E=S.array;if(x!==null){let g=x.array;m=x.version;for(let y=0,w=0;y<v;y+=3){let _=g[y+0],R=g[y+1],I=g[y+2];E[w++]=_,E[w++]=R,E[w++]=R,E[w++]=I,E[w++]=I,E[w++]=_}}else{m=b.version;for(let g=0,y=0;g<v;g+=3){let w=g+0,_=g+1,R=g+2;E[y++]=w,E[y++]=_,E[y++]=_,E[y++]=R,E[y++]=R,E[y++]=w}}S.version=m;let A=r.get(p);A&&t.remove(A),r.set(p,S)}function u(p){let x=r.get(p);if(x){let b=p.index;b!==null&&x.version<b.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Cx(s,t,e){let n;function i(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){s.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let b=0;b<d;b++)x+=u[b];e.update(x,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Px(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=l*(r/3);break;case s.LINES:e.lines+=l*(r/2);break;case s.LINE_STRIP:e.lines+=l*(r-1);break;case s.LINE_LOOP:e.lines+=l*r;break;case s.POINTS:e.points+=l*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ix(s,t,e){let n=new WeakMap,i=new Ne;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let w=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,b=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let S=l.attributes.position.count*M,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*E*4*f),g=new fa(A,S,E,f);g.type=Gn,g.needsUpdate=!0;let y=M*4;for(let _=0;_<f;_++){let R=b[_],I=m[_],T=v[_],L=S*E*4*_;for(let N=0;N<R.count;N++){let z=N*y;d===!0&&(i.fromBufferAttribute(R,N),A[L+z+0]=i.x,A[L+z+1]=i.y,A[L+z+2]=i.z,A[L+z+3]=0),p===!0&&(i.fromBufferAttribute(I,N),A[L+z+4]=i.x,A[L+z+5]=i.y,A[L+z+6]=i.z,A[L+z+7]=0),x===!0&&(i.fromBufferAttribute(T,N),A[L+z+8]=i.x,A[L+z+9]=i.y,A[L+z+10]=i.z,A[L+z+11]=T.itemSize===4?i.w:1)}}u={count:f,texture:g,size:new qt(S,E)},n.set(l,u),l.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Lx(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Dx={[zh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[Ir]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};function kx(s,t,e,n,i,r){let a=new Ye(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new We;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));let f=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new le(h,f),d=new is(-1,1,1,-1,0,1),p=null,x=null,b=!1,m,v=null,M=[],S=!1,E=performance.now();this.setSize=function(A,g){a.setSize(A,g),l!==null&&l.setSize(A,g),o!==null&&o.setSize(A,g);for(let y=0;y<M.length;y++){let w=M[y];w.setSize&&w.setSize(A,g)}},this.setEffects=function(A){M=A,S=M.length>0&&M[0].isRenderPass===!0;let g=a.width,y=a.height;M.length>0&&l===null&&(l=new Ye(g,y,{type:sn,depthBuffer:!1,stencilBuffer:!1}),o=new Ye(g,y,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&M.some(_=>_.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new es(g,y),r===!0&&(c.format=Di,c.type=Hs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let _=0;_<M.length;_++){let R=M[_];R.setSize&&R.setSize(g,y),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,g){if(b||A.toneMapping===Qn&&M.length===0)return!1;if(v=g,g!==null){let y=g.width,w=g.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return S===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Qn,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=m,b=!0;let g=performance.now(),y=(g-E)/1e3;E=g;let w=a,_=l;for(let R=0;R<M.length;R++){let I=M[R];I.enabled!==!1&&(I.render(A,_,w,y),I.needsSwap!==!1&&(w=_,_=_===l?o:l))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,f.defines={},Me.getTransfer(p)===De&&(f.defines.SRGB_TRANSFER="");let R=Dx[x];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,A.setRenderTarget(v),A.render(u,d),v=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var bp=new kn,xp=new es(1,1),vp=new ya(1),yp=new fa,_p=new el,Mp=new va,Jd=[],Zd=[],$d=new Float32Array(16),Qd=new Float32Array(9),tp=new Float32Array(4);function Ur(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Jd[i];if(r===void 0&&(r=new Float32Array(i),Jd[i]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,s[a].toArray(r,l)}return r}function pn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function mn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function uc(s,t){let e=Zd[t];e===void 0&&(e=new Int32Array(t),Zd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Nx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;s.uniform2fv(this.addr,t),mn(e,t)}}function Fx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;s.uniform3fv(this.addr,t),mn(e,t)}}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;s.uniform4fv(this.addr,t),mn(e,t)}}function Bx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;tp.set(n),s.uniformMatrix2fv(this.addr,!1,tp),mn(e,n)}}function zx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Qd.set(n),s.uniformMatrix3fv(this.addr,!1,Qd),mn(e,n)}}function Gx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;$d.set(n),s.uniformMatrix4fv(this.addr,!1,$d),mn(e,n)}}function Vx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;s.uniform2iv(this.addr,t),mn(e,t)}}function Wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;s.uniform3iv(this.addr,t),mn(e,t)}}function qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;s.uniform4iv(this.addr,t),mn(e,t)}}function Xx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;s.uniform2uiv(this.addr,t),mn(e,t)}}function jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;s.uniform3uiv(this.addr,t),mn(e,t)}}function Yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;s.uniform4uiv(this.addr,t),mn(e,t)}}function fc(s){return s.version===0&&(s.compareFunction=nu,s.needsUpdate=!0),s}function Jx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=fc(xp):r=bp,e.setTexture2D(t||r,i)}function Zx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||_p,i)}function $x(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=fc(vp):r=Mp,e.setTextureCube(t||r,i)}function Qx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yp,i)}function tv(s){switch(s){case 5126:return Nx;case 35664:return Ux;case 35665:return Fx;case 35666:return Ox;case 35674:return Bx;case 35675:return zx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Hx;case 35668:case 35672:return Wx;case 35669:case 35673:return qx;case 5125:return Xx;case 36294:return Kx;case 36295:return jx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Qx}}function ev(s,t){s.uniform1fv(this.addr,t)}function nv(s,t){let e=Ur(t,this.size,2);s.uniform2fv(this.addr,e)}function iv(s,t){let e=Ur(t,this.size,3);s.uniform3fv(this.addr,e)}function sv(s,t){let e=Ur(t,this.size,4);s.uniform4fv(this.addr,e)}function rv(s,t){let e=Ur(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function av(s,t){let e=Ur(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ov(s,t){let e=Ur(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function lv(s,t){s.uniform1iv(this.addr,t)}function cv(s,t){s.uniform2iv(this.addr,t)}function hv(s,t){s.uniform3iv(this.addr,t)}function uv(s,t){s.uniform4iv(this.addr,t)}function fv(s,t){s.uniform1uiv(this.addr,t)}function dv(s,t){s.uniform2uiv(this.addr,t)}function pv(s,t){s.uniform3uiv(this.addr,t)}function mv(s,t){s.uniform4uiv(this.addr,t)}function gv(s,t,e){let n=this.cache,i=t.length,r=uc(e,i);pn(n,r)||(s.uniform1iv(this.addr,r),mn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=fc(xp):a=bp;for(let l=0;l!==i;++l)e.setTexture2D(t[l]||a,r[l])}function bv(s,t,e){let n=this.cache,i=t.length,r=uc(e,i);pn(n,r)||(s.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||_p,r[a])}function xv(s,t,e){let n=this.cache,i=t.length,r=uc(e,i);pn(n,r)||(s.uniform1iv(this.addr,r),mn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=fc(vp):a=Mp;for(let l=0;l!==i;++l)e.setTextureCube(t[l]||a,r[l])}function vv(s,t,e){let n=this.cache,i=t.length,r=uc(e,i);pn(n,r)||(s.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||yp,r[a])}function yv(s){switch(s){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return av;case 35676:return ov;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return fv;case 36294:return dv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return vv}}var vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tv(e.type)}},yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yv(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let l=i[r];l.setValue(t,e[l.id],n)}}},gu=/(\w+)(\])?(\[|\.)?/g;function ep(s,t){s.seq.push(t),s.map[t.id]=t}function _v(s,t,e){let n=s.name,i=n.length;for(gu.lastIndex=0;;){let r=gu.exec(n),a=gu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===i){ep(e,c===void 0?new vu(l,s,t):new yu(l,s,t));break}else{let f=e.map[l];f===void 0&&(f=new _u(l),ep(e,f)),e=f}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);_v(l,o,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function np(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Mv=37297,Sv=0;function wv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var ip=new re;function Tv(s){Me._getMatrix(ip,Me.workingColorSpace,s);let t=`mat3( ${ip.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case ua:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function sp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wv(s.getShaderSource(t),l)}else return r}function Av(s,t){let e=Tv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ev={[zh]:"Linear",[Gh]:"Reinhard",[Vh]:"Cineon",[Ir]:"ACESFilmic",[Wh]:"AgX",[qh]:"Neutral",[Hh]:"Custom"};function Rv(s,t){let e=Ev[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lc=new q;function Cv(){Me.getLuminanceCoefficients(lc);let s=lc.x.toFixed(4),t=lc.y.toFixed(4),e=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function Iv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:l}}return e}function Ha(s){return s!==""}function rp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ap(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(s){return s.replace(Dv,kv)}function kv(s,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mu(e)}var Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(s){return s.replace(Nv,Uv)}function Uv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function lp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Fv={[Ms]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function Ov(s){return Fv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bv={[Ss]:"ENVMAP_MODE_REFRACTION"};function zv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Bv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[_l]:"ENVMAP_BLENDING_MULTIPLY",[Ed]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};function Vv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[s.combine]||"ENVMAP_BLENDING_NONE"}function Hv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Ov(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zv(e),f=Vv(e),u=Pv(e),d=Iv(r),p=i.createProgram(),x,b,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ha).join(`
`),x.length>0&&(x+=`
`),b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ha).join(`
`),b.length>0&&(b+=`
`)):(x=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),b=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?de.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Rv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Av("linearToOutputTexel",e.outputColorSpace),Cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),a=Mu(a),a=rp(a,e),a=ap(a,e),l=Mu(l),l=rp(l,e),l=ap(l,e),a=op(a),l=op(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,b=["#define varying in",e.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let v=m+x+a,M=m+b+l,S=np(i,i.VERTEX_SHADER,v),E=np(i,i.FRAGMENT_SHADER,M);i.attachShader(p,S),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function A(_){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(S)||"",T=i.getShaderInfoLog(E)||"",L=R.trim(),N=I.trim(),z=T.trim(),D=!0,U=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,S,E);else{let O=sp(i,S,"vertex"),X=sp(i,E,"fragment");te("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+L+`
`+O+`
`+X)}else L!==""?ee("WebGLProgram: Program Info Log:",L):(N===""||z==="")&&(U=!1);U&&(_.diagnostics={runnable:D,programLog:L,vertexShader:{log:N,prefix:x},fragmentShader:{log:z,prefix:b}})}i.deleteShader(S),i.deleteShader(E),g=new Dr(i,p),y=Lv(i,p)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(p,Mv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}var Wv=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wu(t),e.set(t,n)),n}},wu=class{constructor(t){this.id=Wv++,this.code=t,this.usedTimes=0}};function qv(s){return s===ws||s===Oa||s===Ba}function Xv(s,t,e,n,i,r){let a=new da,l=new Su,o=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return o.add(g),g===0?"uv":`uv${g}`}function p(g,y,w,_,R,I){let T=_.fog,L=R.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?_.environment:null,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,D=t.get(g.envMap||N,z),U=u[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&ee("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let X=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ht=X!==void 0?X.length:0,ft=0;L.morphAttributes.position!==void 0&&(ft=1),L.morphAttributes.normal!==void 0&&(ft=2),L.morphAttributes.color!==void 0&&(ft=3);let bt,$,xt,vt;if(U){let Dt=Ni[U];bt=Dt.vertexShader,$=Dt.fragmentShader}else{bt=g.vertexShader,$=g.fragmentShader;let Dt=l.getVertexShaderStage(g),fe=l.getFragmentShaderStage(g);l.update(g,Dt,fe),xt=Dt.id,vt=fe.id}let Tt=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),B=R.isInstancedMesh===!0,tt=R.isBatchedMesh===!0,K=!!g.map,H=!!g.matcap,rt=!!D,ot=rt&&D.isPMREMTexture===!0,dt=!!g.aoMap,nt=!!g.lightMap,Z=!!g.bumpMap&&g.wireframe===!1,lt=!!g.normalMap,It=!!g.displacementMap,Ut=!!g.emissiveMap,Gt=!!g.metalnessMap,Zt=!!g.roughnessMap,se=g.anisotropy>0,G=g.clearcoat>0,be=g.diffuseRoughness>0,oe=g.dispersion>0,ue=g.retroreflectivity>0,_t=g.iridescence>0,Oe=g.sheen>0,Wt=g.transmission>0,ae=se&&!!g.anisotropyMap,k=G&&!!g.clearcoatMap,C=G&&!!g.clearcoatNormalMap,j=G&&!!g.clearcoatRoughnessMap,pt=be&&!!g.diffuseRoughnessMap,ct=_t&&!!g.iridescenceMap,St=_t&&!!g.iridescenceThicknessMap,At=Oe&&!!g.sheenColorMap,st=Oe&&!!g.sheenRoughnessMap,at=!!g.specularMap,wt=!!g.specularColorMap,zt=!!g.specularIntensityMap,F=Wt&&!!g.transmissionMap,it=Wt&&!!g.thicknessMap,mt=!!g.gradientMap,yt=!!g.alphaMap,Pt=g.alphaTest>0,Lt=!!g.alphaHash,Qt=!!g.extensions,gt=Qn;g.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(gt=s.toneMapping);let he=ot?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Yt={shaderID:U,shaderType:g.type,shaderName:g.name,vertexShader:bt,fragmentShader:$,defines:g.defines,customVertexShaderID:xt,customFragmentShaderID:vt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:tt,batchingColor:tt&&R._colorsTexture!==null,instancing:B,instancingColor:B&&R.instanceColor!==null,instancingMorph:B&&R.morphTexture!==null,outputColorSpace:Tt===null?s.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:K,matcap:H,envMap:rt,envMapMode:rt&&D.mapping,envMapPMREM:ot,envMapMaxLod:ot?he.length-1:null,envMapSize:ot?he[0].width:null,aoMap:dt,lightMap:nt,bumpMap:Z,normalMap:lt,displacementMap:It,emissiveMap:Ut,normalMapObjectSpace:lt&&g.normalMapType===Id,normalMapTangentSpace:lt&&g.normalMapType===za,packedNormalMap:lt&&g.normalMapType===za&&qv(g.normalMap.format),metalnessMap:Gt,roughnessMap:Zt,anisotropy:se,anisotropyMap:ae,clearcoat:G,clearcoatMap:k,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:be,diffuseRoughnessMap:pt,dispersion:oe,retroreflection:ue,iridescence:_t,iridescenceMap:ct,iridescenceThicknessMap:St,sheen:Oe,sheenColorMap:At,sheenRoughnessMap:st,specularMap:at,specularColorMap:wt,specularIntensityMap:zt,transmission:Wt,transmissionMap:F,thicknessMap:it,gradientMap:mt,opaque:g.transparent===!1&&g.blending===Rr&&g.alphaToCoverage===!1,alphaMap:yt,alphaTest:Pt,alphaHash:Lt,combine:g.combine,mapUv:K&&d(g.map.channel),aoMapUv:dt&&d(g.aoMap.channel),lightMapUv:nt&&d(g.lightMap.channel),bumpMapUv:Z&&d(g.bumpMap.channel),normalMapUv:lt&&d(g.normalMap.channel),displacementMapUv:It&&d(g.displacementMap.channel),emissiveMapUv:Ut&&d(g.emissiveMap.channel),metalnessMapUv:Gt&&d(g.metalnessMap.channel),roughnessMapUv:Zt&&d(g.roughnessMap.channel),anisotropyMapUv:ae&&d(g.anisotropyMap.channel),clearcoatMapUv:k&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:St&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:st&&d(g.sheenRoughnessMap.channel),specularMapUv:at&&d(g.specularMap.channel),specularColorMapUv:wt&&d(g.specularColorMap.channel),specularIntensityMapUv:zt&&d(g.specularIntensityMap.channel),transmissionMapUv:F&&d(g.transmissionMap.channel),thicknessMapUv:it&&d(g.thicknessMap.channel),alphaMapUv:yt&&d(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(lt||se),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(K||yt),fog:!!T,useFog:g.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&lt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:ft,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,decodeVideoTexture:K&&g.map.isVideoTexture===!0&&Me.getTransfer(g.map.colorSpace)===De,decodeVideoTextureEmissive:Ut&&g.emissiveMap.isVideoTexture===!0&&Me.getTransfer(g.emissiveMap.colorSpace)===De,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ee,flipSided:g.side===An,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&g.extensions.multiDraw===!0||tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Yt.vertexUv1s=o.has(1),Yt.vertexUv2s=o.has(2),Yt.vertexUv3s=o.has(3),o.clear(),Yt}function x(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let w in g.defines)y.push(w),y.push(g.defines[w]);return g.isRawShaderMaterial===!1&&(b(y,g),m(y,g)),y.push(g.customProgramCacheKey),y.join()}function b(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function m(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let y=u[g.type],w;if(y){let _=Ni[y];w=Xs.clone(_.uniforms)}else w=g.uniforms;return w}function M(g,y){let w=h.get(y);return w!==void 0?++w.usedTimes:(w=new Hv(s,y,g,i),c.push(w),h.set(y,w)),w}function S(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){l.remove(g)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:A}}function Kv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function n(a){s.delete(a)}function i(a,l,o){s.get(a)[l]=o}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function jv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function cp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function hp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,p,x,b,m){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:b,group:m},s[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=b,v.group=m),t++,v}function o(u,d,p,x,b,m,v){v.reversedDepth===!0&&(b=-b);let M=l(u,d,p,x,b,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(u,d,p,x,b,m){let v=l(u,d,p,x,b,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||jv),n.length>1&&n.sort(d||cp),i.length>1&&i.sort(d||cp)}function f(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:f,sort:h}}function Yv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new hp,s.set(n,[a])):i>=r.length?(a=new hp,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Jv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Ft};break;case"SpotLight":e={position:new q,direction:new q,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new q,halfWidth:new q,halfHeight:new q};break}return s[t.id]=e,e}}}function Zv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var $v=0;function Qv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function t1(s){let t=new Jv,e=Zv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,r=new xe,a=new xe;function l(c){let h=0,f=0,u=0,d=0,p=0,x=0,b=0,m=0,v=0,M=0,S=0,E=0,A=0,g=0,y=0,w=0;c.sort(Qv);for(let R=0,I=c.length;R<I;R++){let T=c[R],L=T.color,N=T.intensity,z=T.distance,D=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===ws?D=T.shadow.map.texture:D=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=L.r*N,f+=L.g*N,u+=L.b*N;else if(T.isSunLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,X=e.get(T);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=D;let ht=O.getViewportCount();for(let ft=0;ft<ht;ft++)n.sunShadowMatrix[x+ft]=O.getMatrix(ft),n.sunShadowCascade[x+ft]=O._cascadeData[ft];x+=ht,p++}n.sun[d]=U,d++}else if(T.isDirectionalLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,X=e.get(T);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.directionalShadow[b]=X,n.directionalShadowMap[b]=D,n.directionalShadowMatrix[b]=T.shadow.matrix,E++}n.directional[b]=U,b++}else if(T.isSpotLight){let U=t.get(T);U.position.setFromMatrixPosition(T.matrixWorld),U.color.copy(L).multiplyScalar(N),U.distance=z,U.coneCos=Math.cos(T.angle),U.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),U.decay=T.decay,n.spot[v]=U;let O=T.shadow;if(T.map&&(n.spotLightMap[y]=T.map,y++,O.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[v]=O.matrix,T.castShadow){let X=e.get(T);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=D,g++}v++}else if(T.isRectAreaLight){let U=t.get(T);U.color.copy(L).multiplyScalar(N),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),n.rectArea[M]=U,M++}else if(T.isPointLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),U.distance=T.distance,U.decay=T.decay,T.castShadow){let O=T.shadow,X=e.get(T);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,X.shadowCameraNear=O.camera.near,X.shadowCameraFar=O.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=T.shadow.matrix,A++}n.point[m]=U,m++}else if(T.isHemisphereLight){let U=t.get(T);U.skyColor.copy(T.color).multiplyScalar(N),U.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[S]=U,S++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let _=n.hash;(_.sunLength!==d||_.directionalLength!==b||_.pointLength!==m||_.spotLength!==v||_.rectAreaLength!==M||_.hemiLength!==S||_.numSunShadows!==p||_.numDirectionalShadows!==E||_.numPointShadows!==A||_.numSpotShadows!==g||_.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=b,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,_.sunLength=d,_.directionalLength=b,_.pointLength=m,_.spotLength=v,_.rectAreaLength=M,_.hemiLength=S,_.numSunShadows=p,_.numDirectionalShadows=E,_.numPointShadows=A,_.numSpotShadows=g,_.numSpotMaps=y,n.version=$v++)}function o(c,h){let f=0,u=0,d=0,p=0,x=0,b=0,m=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let S=c[v];if(S.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),u++}else if(S.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let E=n.hemi[b];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),b++}}}return{setup:l,setupView:o,state:n}}function up(s){let t=new t1(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function l(f){n.push(f)}function o(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function e1(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),l;return a===void 0?(l=new up(s),t.set(i,[l])):r>=a.length?(l=new up(s),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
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
}`,s1=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],r1=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],fp=new xe,Va=new q,bu=new q;function a1(s,t,e){let n=new xs,i=new qt,r=new qt,a=new Ne,l=new ol,o=new ll,c={},h=e.maxTextureSize,f={[$n]:An,[An]:$n,[Ee]:Ee},u=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:n1,fragmentShader:i1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(p,u),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ms;let m=this.type;this.render=function(A,g,y){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||A.length===0)return;this.type===hd&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ms);let w=s.getRenderTarget(),_=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),I=s.state;I.setBlending(ss),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let T=m!==this.type;T&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=A.length;L<N;L++){let z=A[L],D=z.shadow;if(D===void 0){ee("WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let U=D.getFrameExtents();i.multiply(U),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/U.x),i.x=r.x*U.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/U.y),i.y=r.y*U.y,D.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=O,D.map===null||T===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Er){if(z.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Ye(i.x,i.y,{format:ws,type:sn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),D.map.texture.name=z.name+".shadowMap",D.map.depthTexture=new es(i.x,i.y,Gn),D.map.depthTexture.name=z.name+".shadowMapDepth",D.map.depthTexture.format=Ei,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=je,D.map.depthTexture.magFilter=je}else z.isPointLight?(D.map=new Wa(i.x),D.map.depthTexture=new ya(i.x,vi)):(D.map=new Ye(i.x,i.y),D.map.depthTexture=new es(i.x,i.y,vi)),D.map.depthTexture.name=z.name+".shadowMap",D.map.depthTexture.format=Ei,this.type===Ms?(D.map.depthTexture.compareFunction=O?eu:tu,D.map.depthTexture.minFilter=yn,D.map.depthTexture.magFilter=yn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=je,D.map.depthTexture.magFilter=je);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==i.x||D.map.height!==i.y)&&D.map.setSize(i.x,i.y);let X=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();z.isPointLight!==!0&&D.updateMatrices(z,y);let ht=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:y.layers;for(let ft=0;ft<X;ft++){let bt=D.getCamera(ft);if(z.isPointLight){let $=D.camera,xt=D.matrix,vt=z.distance||$.far;vt!==$.far&&($.far=vt,$.updateProjectionMatrix()),Va.setFromMatrixPosition(z.matrixWorld),$.position.copy(Va),bu.copy($.position),bu.add(s1[ft]),$.up.copy(r1[ft]),$.lookAt(bu),$.updateMatrixWorld(),xt.makeTranslation(-Va.x,-Va.y,-Va.z),fp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),D._frustum.setFromProjectionMatrix(fp,$.coordinateSystem,$.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,ft),s.clear();else{ft===0&&(s.setRenderTarget(D.map),s.clear());let $=D.getViewport(ft);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),I.viewport(a)}n=D.getFrustum(ft),S(g,y,bt,z,ht,this.type)}D.isPointLightShadow!==!0&&this.type===Er&&v(D,y),D.needsUpdate=!1}m=this.type,b.needsUpdate=!1,s.setRenderTarget(w,_,R)};function v(A,g){let y=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ye(i.x,i.y,{format:ws,type:sn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(g,null,y,u,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(g,null,y,d,x,null)}function M(A,g,y,w){let _=null,R=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)_=R;else if(_=y.isPointLight===!0?o:l,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let I=_.uuid,T=g.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let N=L[T];N===void 0&&(N=_.clone(),L[T]=N,g.addEventListener("dispose",E)),_=N}if(_.visible=g.visible,_.wireframe=g.wireframe,w===Er?_.side=g.shadowSide!==null?g.shadowSide:g.side:_.side=g.shadowSide!==null?g.shadowSide:f[g.side],_.alphaMap=g.alphaMap,_.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,_.map=g.map,_.clipShadows=g.clipShadows,_.clippingPlanes=g.clippingPlanes,_.clipIntersection=g.clipIntersection,_.displacementMap=g.displacementMap,_.displacementScale=g.displacementScale,_.displacementBias=g.displacementBias,_.wireframeLinewidth=g.wireframeLinewidth,_.linewidth=g.linewidth,y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let I=s.properties.get(_);I.light=y}return _}function S(A,g,y,w,_,R){if(A.visible===!1)return;if(A.layers.test(_)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&R===Er)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let L=t.update(A),N=A.material;if(Array.isArray(N)){let z=L.groups;for(let D=0,U=z.length;D<U;D++){let O=z[D],X=N[O.materialIndex];if(X&&X.visible){let ht=M(A,X,w,R);A.onBeforeShadow(s,A,g,y,L,ht,O),s.renderBufferDirect(y,null,L,ht,A,O),A.onAfterShadow(s,A,g,y,L,ht,O)}}}else if(N.visible){let z=M(A,N,w,R);A.onBeforeShadow(s,A,g,y,L,z,null),s.renderBufferDirect(y,null,L,z,A,null),A.onAfterShadow(s,A,g,y,L,z,null)}}let T=A.children;for(let L=0,N=T.length;L<N;L++)S(T[L],g,y,w,_,R)}function E(A){A.target.removeEventListener("dispose",E);for(let y in c){let w=c[y],_=A.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}function o1(s,t){function e(){let F=!1,it=new Ne,mt=null,yt=new Ne(0,0,0,0);return{setMask:function(Pt){mt!==Pt&&!F&&(s.colorMask(Pt,Pt,Pt,Pt),mt=Pt)},setLocked:function(Pt){F=Pt},setClear:function(Pt,Lt,Qt,gt,he){he===!0&&(Pt*=gt,Lt*=gt,Qt*=gt),it.set(Pt,Lt,Qt,gt),yt.equals(it)===!1&&(s.clearColor(Pt,Lt,Qt,gt),yt.copy(it))},reset:function(){F=!1,mt=null,yt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,mt=null,yt=null,Pt=null;return{setReversed:function(Lt){if(it!==Lt){let Qt=t.get("EXT_clip_control");Lt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),it=Lt;let gt=Pt;Pt=null,this.setClear(gt)}},getReversed:function(){return it},setTest:function(Lt){Lt?ut(s.DEPTH_TEST):B(s.DEPTH_TEST)},setMask:function(Lt){mt!==Lt&&!F&&(s.depthMask(Lt),mt=Lt)},setFunc:function(Lt){if(it&&(Lt=Vd[Lt]),yt!==Lt){switch(Lt){case Ho:s.depthFunc(s.NEVER);break;case Wo:s.depthFunc(s.ALWAYS);break;case qo:s.depthFunc(s.LESS);break;case mr:s.depthFunc(s.LEQUAL);break;case Xo:s.depthFunc(s.EQUAL);break;case Ko:s.depthFunc(s.GEQUAL);break;case jo:s.depthFunc(s.GREATER);break;case Yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=Lt}},setLocked:function(Lt){F=Lt},setClear:function(Lt){Pt!==Lt&&(Pt=Lt,it&&(Lt=1-Lt),s.clearDepth(Lt))},reset:function(){F=!1,mt=null,yt=null,Pt=null,it=!1}}}function i(){let F=!1,it=null,mt=null,yt=null,Pt=null,Lt=null,Qt=null,gt=null,he=null;return{setTest:function(Yt){F||(Yt?ut(s.STENCIL_TEST):B(s.STENCIL_TEST))},setMask:function(Yt){it!==Yt&&!F&&(s.stencilMask(Yt),it=Yt)},setFunc:function(Yt,Dt,fe){(mt!==Yt||yt!==Dt||Pt!==fe)&&(s.stencilFunc(Yt,Dt,fe),mt=Yt,yt=Dt,Pt=fe)},setOp:function(Yt,Dt,fe){(Lt!==Yt||Qt!==Dt||gt!==fe)&&(s.stencilOp(Yt,Dt,fe),Lt=Yt,Qt=Dt,gt=fe)},setLocked:function(Yt){F=Yt},setClear:function(Yt){he!==Yt&&(s.clearStencil(Yt),he=Yt)},reset:function(){F=!1,it=null,mt=null,yt=null,Pt=null,Lt=null,Qt=null,gt=null,he=null}}}let r=new e,a=new n,l=new i,o={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,b=!1,m=null,v=null,M=null,S=null,E=null,A=null,g=null,y=new Ft(0,0,0),w=0,_=!1,R=null,I=null,T=null,L=null,N=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,U=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=U>=1):O.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=U>=2);let X=null,ht={},ft=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),$=new Ne().fromArray(ft),xt=new Ne().fromArray(bt);function vt(F,it,mt,yt){let Pt=new Uint8Array(4),Lt=s.createTexture();s.bindTexture(F,Lt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<mt;Qt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,Pt):s.texImage2D(it+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pt);return Lt}let Tt={};Tt[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),Tt[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Tt[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ut(s.DEPTH_TEST),a.setFunc(mr),lt(!1),It(Uh),ut(s.CULL_FACE),nt(ss);function ut(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function B(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function tt(F,it){return F===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===it&&u[s.READ_FRAMEBUFFER]===it?!1:(s.bindFramebuffer(s.FRAMEBUFFER,it),u[s.DRAW_FRAMEBUFFER]=it,u[s.READ_FRAMEBUFFER]=it,!0):u[F]===it?!1:(s.bindFramebuffer(F,it),u[F]=it,!0)}function K(F){return F===s.FRAMEBUFFER&&(F=s.DRAW_FRAMEBUFFER),u[F]||null}function H(F,it){let mt=p,yt=!1;if(F){mt=d.get(it),mt===void 0&&(mt=[],d.set(it,mt));let Pt=F.textures;if(mt.length!==Pt.length||mt[0]!==s.COLOR_ATTACHMENT0){for(let Lt=0,Qt=Pt.length;Lt<Qt;Lt++)mt[Lt]=s.COLOR_ATTACHMENT0+Lt;mt.length=Pt.length,yt=!0}}else mt[0]!==s.BACK&&(mt[0]=s.BACK,yt=!0);yt&&s.drawBuffers(mt)}function rt(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let ot={[zs]:s.FUNC_ADD,[ud]:s.FUNC_SUBTRACT,[fd]:s.FUNC_REVERSE_SUBTRACT};ot[dd]=s.MIN,ot[pd]=s.MAX;let dt={[md]:s.ZERO,[Pr]:s.ONE,[gd]:s.SRC_COLOR,[Bh]:s.SRC_ALPHA,[Md]:s.SRC_ALPHA_SATURATE,[yd]:s.DST_COLOR,[xd]:s.DST_ALPHA,[bd]:s.ONE_MINUS_SRC_COLOR,[Gs]:s.ONE_MINUS_SRC_ALPHA,[_d]:s.ONE_MINUS_DST_COLOR,[vd]:s.ONE_MINUS_DST_ALPHA,[Sd]:s.CONSTANT_COLOR,[wd]:s.ONE_MINUS_CONSTANT_COLOR,[Td]:s.CONSTANT_ALPHA,[Ad]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(F,it,mt,yt,Pt,Lt,Qt,gt,he,Yt){if(F===ss){b===!0&&(B(s.BLEND),b=!1);return}if(b===!1&&(ut(s.BLEND),b=!0),F!==Cr){if(F!==m||Yt!==_){if((v!==zs||E!==zs)&&(s.blendEquation(s.FUNC_ADD),v=zs,E=zs),Yt)switch(F){case Rr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qn:s.blendFunc(s.ONE,s.ONE);break;case Fh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Oh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:te("WebGLState: Invalid blending: ",F);break}else switch(F){case Rr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Fh:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",F);break}M=null,S=null,A=null,g=null,y.set(0,0,0),w=0,m=F,_=Yt}return}Pt=Pt||it,Lt=Lt||mt,Qt=Qt||yt,(it!==v||Pt!==E)&&(s.blendEquationSeparate(ot[it],ot[Pt]),v=it,E=Pt),(mt!==M||yt!==S||Lt!==A||Qt!==g)&&(s.blendFuncSeparate(dt[mt],dt[yt],dt[Lt],dt[Qt]),M=mt,S=yt,A=Lt,g=Qt),(gt.equals(y)===!1||he!==w)&&(s.blendColor(gt.r,gt.g,gt.b,he),y.copy(gt),w=he),m=F,_=!1}function Z(F,it){F.side===Ee?B(s.CULL_FACE):ut(s.CULL_FACE);let mt=F.side===An;it&&(mt=!mt),lt(mt),F.blending===Rr&&F.transparent===!1?nt(ss):nt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let yt=F.stencilWrite;l.setTest(yt),yt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Gt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):B(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(F){R!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),R=F)}function It(F){F!==ld?(ut(s.CULL_FACE),F!==I&&(F===Uh?s.cullFace(s.BACK):F===cd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):B(s.CULL_FACE),I=F}function Ut(F){F!==T&&(D&&s.lineWidth(F),T=F)}function Gt(F,it,mt){F?(ut(s.POLYGON_OFFSET_FILL),(L!==it||N!==mt)&&(L=it,N=mt,a.getReversed()&&(it=-it,mt=-mt),s.polygonOffset(it,mt))):B(s.POLYGON_OFFSET_FILL)}function Zt(F){F?ut(s.SCISSOR_TEST):B(s.SCISSOR_TEST)}function se(F){F===void 0&&(F=s.TEXTURE0+z-1),X!==F&&(s.activeTexture(F),X=F)}function G(F,it,mt){mt===void 0&&(X===null?mt=s.TEXTURE0+z-1:mt=X);let yt=ht[mt];yt===void 0&&(yt={type:void 0,texture:void 0},ht[mt]=yt),(yt.type!==F||yt.texture!==it)&&(X!==mt&&(s.activeTexture(mt),X=mt),s.bindTexture(F,it||Tt[F]),yt.type=F,yt.texture=it)}function be(){let F=ht[X];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function oe(){try{s.compressedTexImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function ue(){try{s.compressedTexImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function _t(){try{s.texSubImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function Oe(){try{s.texSubImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function Wt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function ae(){try{s.compressedTexSubImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function k(){try{s.texStorage2D(...arguments)}catch(F){te("WebGLState:",F)}}function C(){try{s.texStorage3D(...arguments)}catch(F){te("WebGLState:",F)}}function j(){try{s.texImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function pt(){try{s.texImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function ct(F){return f[F]!==void 0?f[F]:s.getParameter(F)}function St(F,it){f[F]!==it&&(s.pixelStorei(F,it),f[F]=it)}function At(F){$.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),$.copy(F))}function st(F){xt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),xt.copy(F))}function at(F,it){let mt=c.get(it);mt===void 0&&(mt=new WeakMap,c.set(it,mt));let yt=mt.get(F);yt===void 0&&(yt=s.getUniformBlockIndex(it,F.name),s.uniformBlockBinding(it,yt,yt),mt.set(F,yt))}function wt(F,it,mt){let Pt=c.get(it).get(F);o[Pt]!==mt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Pt,mt),o[Pt]=mt)}function zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,ht={},u={},o={},d=new WeakMap,p=[],x=null,b=!1,m=null,v=null,M=null,S=null,E=null,A=null,g=null,y=new Ft(0,0,0),w=0,_=!1,R=null,I=null,T=null,L=null,N=null,$.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ut,disable:B,bindFramebuffer:tt,getBoundFramebuffer:K,drawBuffers:H,useProgram:rt,setBlending:nt,setMaterial:Z,setFlipSided:lt,setCullFace:It,setLineWidth:Ut,setPolygonOffset:Gt,setScissorTest:Zt,activeTexture:se,bindTexture:G,unbindTexture:be,compressedTexImage2D:oe,compressedTexImage3D:ue,texImage2D:j,texImage3D:pt,pixelStorei:St,getParameter:ct,updateUBOMapping:at,uniformBlockBinding:wt,texStorage2D:k,texStorage3D:C,texSubImage2D:_t,texSubImage3D:Oe,compressedTexSubImage2D:Wt,compressedTexSubImage3D:ae,scissor:At,viewport:st,reset:zt}}function l1(s,t,e,n,i,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(k=>p.delete(k)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,C){return b?new OffscreenCanvas(k,C):br("canvas")}function v(k,C,j){let pt=1,ct=ae(k);if((ct.width>j||ct.height>j)&&(pt=j/Math.max(ct.width,ct.height)),pt<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let St=Math.floor(pt*ct.width),At=Math.floor(pt*ct.height);u===void 0&&(u=m(St,At));let st=C?m(St,At):u;return st.width=St,st.height=At,st.getContext("2d").drawImage(k,0,0,St,At),ee("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+St+"x"+At+")."),st}else return"data"in k&&ee("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),k;return k}function M(k){return k.type===Gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function S(k){s.generateMipmap(k)}function E(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(k,C,j,pt,ct,St=!1){if(k!==null){if(s[k]!==void 0)return s[k];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let At;pt&&(At=t.get("EXT_texture_norm16"),At||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=C;if(C===s.RED&&(j===s.FLOAT&&(st=s.R32F),j===s.HALF_FLOAT&&(st=s.R16F),j===s.UNSIGNED_BYTE&&(st=s.R8),j===s.UNSIGNED_SHORT&&At&&(st=At.R16_EXT),j===s.SHORT&&At&&(st=At.R16_SNORM_EXT)),C===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.R8UI),j===s.UNSIGNED_SHORT&&(st=s.R16UI),j===s.UNSIGNED_INT&&(st=s.R32UI),j===s.BYTE&&(st=s.R8I),j===s.SHORT&&(st=s.R16I),j===s.INT&&(st=s.R32I)),C===s.RG&&(j===s.FLOAT&&(st=s.RG32F),j===s.HALF_FLOAT&&(st=s.RG16F),j===s.UNSIGNED_BYTE&&(st=s.RG8),j===s.UNSIGNED_SHORT&&At&&(st=At.RG16_EXT),j===s.SHORT&&At&&(st=At.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.RG8UI),j===s.UNSIGNED_SHORT&&(st=s.RG16UI),j===s.UNSIGNED_INT&&(st=s.RG32UI),j===s.BYTE&&(st=s.RG8I),j===s.SHORT&&(st=s.RG16I),j===s.INT&&(st=s.RG32I)),C===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.RGB8UI),j===s.UNSIGNED_SHORT&&(st=s.RGB16UI),j===s.UNSIGNED_INT&&(st=s.RGB32UI),j===s.BYTE&&(st=s.RGB8I),j===s.SHORT&&(st=s.RGB16I),j===s.INT&&(st=s.RGB32I)),C===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(st=s.RGBA16UI),j===s.UNSIGNED_INT&&(st=s.RGBA32UI),j===s.BYTE&&(st=s.RGBA8I),j===s.SHORT&&(st=s.RGBA16I),j===s.INT&&(st=s.RGBA32I)),C===s.RGB&&(j===s.UNSIGNED_SHORT&&At&&(st=At.RGB16_EXT),j===s.SHORT&&At&&(st=At.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(st=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(st=s.R11F_G11F_B10F)),C===s.RGBA){let at=St?ua:Me.getTransfer(ct);j===s.FLOAT&&(st=s.RGBA32F),j===s.HALF_FLOAT&&(st=s.RGBA16F),j===s.UNSIGNED_BYTE&&(st=at===De?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&At&&(st=At.RGBA16_EXT),j===s.SHORT&&At&&(st=At.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(st=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(st=s.RGB5_A1)}return(st===s.R16F||st===s.R32F||st===s.RG16F||st===s.RG32F||st===s.RGBA16F||st===s.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function g(k,C){let j;return k?C===null||C===vi||C===Hs?j=s.DEPTH24_STENCIL8:C===Gn?j=s.DEPTH32F_STENCIL8:C===Lr&&(j=s.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===vi||C===Hs?j=s.DEPTH_COMPONENT24:C===Gn?j=s.DEPTH_COMPONENT32F:C===Lr&&(j=s.DEPTH_COMPONENT16),j}function y(k,C){return M(k)===!0||k.isFramebufferTexture&&k.minFilter!==je&&k.minFilter!==yn?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function w(k){let C=new WeakRef(k);n.get(k).__ref=C,p.add(C),x.register(k,C,C)}function _(k){let C=n.get(k).__ref;C!==void 0&&(p.delete(C),x.unregister(C))}function R(k){T(k.target)}function I(k){L(k.target)}function T(k){k.removeEventListener("dispose",R),_(k),z(k),k.isVideoTexture&&h.delete(k),k.isHTMLTexture&&f.delete(k)}function L(k){k.removeEventListener("dispose",I),_(k),U(k)}function N(){for(let k of p){let C=k.deref();C!==void 0&&(C.isRenderTarget===!0?L(C):T(C))}p.clear(),f.clear()}function z(k){let C=n.get(k);if(C.__webglInit===void 0)return;let j=k.source,pt=d.get(j);if(pt){let ct=pt[C.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&D(k),Object.keys(pt).length===0&&d.delete(j)}n.remove(k)}function D(k){let C=n.get(k);s.deleteTexture(C.__webglTexture);let j=k.source,pt=d.get(j);delete pt[C.__cacheKey],a.memory.textures--}function U(k){let C=n.get(k);C.__depthDisposeCallback&&C.__depthDisposeCallback();let j=k.depthTexture;if(j&&j.renderTarget===k&&T(j),k.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(C.__webglFramebuffer[ct]))for(let St=0;St<C.__webglFramebuffer[ct].length;St++)s.deleteFramebuffer(C.__webglFramebuffer[ct][St]);else s.deleteFramebuffer(C.__webglFramebuffer[ct]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ct])}else{if(Array.isArray(C.__webglFramebuffer))for(let ct=0;ct<C.__webglFramebuffer.length;ct++)s.deleteFramebuffer(C.__webglFramebuffer[ct]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ct=0;ct<C.__webglColorRenderbuffer.length;ct++)C.__webglColorRenderbuffer[ct]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ct]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let pt=k.textures;for(let ct=0,St=pt.length;ct<St;ct++){let At=n.get(pt[ct]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(pt[ct])}n.remove(k)}let O=0;function X(){O=0}function ht(){return O}function ft(k){O=k}function bt(){let k=O;return k>=i.maxTextures&&ee("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,k}function $(k){let C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.mipmapsAutoUpdate),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function xt(k,C){let j=n.get(k);if(k.isVideoTexture&&Oe(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&j.__version!==k.version){let pt=k.image;if(pt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(j,k,C);return}}else k.isExternalTexture&&(j.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+C)}function vt(k,C){let j=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&j.__version!==k.version){nt(j,k,C);return}else k.isExternalTexture&&(j.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+C)}function Tt(k,C){let j=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&j.__version!==k.version){nt(j,k,C);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+C)}function ut(k,C){let j=n.get(k);if(k.version>0&&j.__version!==k.version){Z(j,k,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+C)}let B={[$i]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[Jo]:s.MIRRORED_REPEAT},tt={[je]:s.NEAREST,[Ml]:s.NEAREST_MIPMAP_NEAREST,[Kh]:s.NEAREST_MIPMAP_LINEAR,[yn]:s.LINEAR,[Cd]:s.LINEAR_MIPMAP_NEAREST,[Vs]:s.LINEAR_MIPMAP_LINEAR},K={[Dd]:s.NEVER,[nu]:s.ALWAYS,[kd]:s.LESS,[tu]:s.LEQUAL,[Nd]:s.EQUAL,[eu]:s.GEQUAL,[Ud]:s.GREATER,[Fd]:s.NOTEQUAL};function H(k,C){let j=C.magFilter,pt=C.minFilter;if(C.type===Gn&&C.format!==Ei&&C.format!==Di&&t.has("OES_texture_float_linear")===!1&&((j!==je||pt!==je&&pt!==Ml)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=je,pt=pt!==je&&pt!==yn&&C.mipmaps.length>0?Ml:je),s.texParameteri(k,s.TEXTURE_WRAP_S,B[C.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,B[C.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,B[C.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,tt[j]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,tt[pt]),C.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,K[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===je||C.minFilter!==Kh&&C.minFilter!==Vs||C.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");s.texParameterf(k,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function rt(k,C){let j=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",R),w(C));let pt=C.source,ct=d.get(pt);ct===void 0&&(ct={},d.set(pt,ct));let St=$(C);if(St!==k.__cacheKey){ct[St]===void 0&&(ct[St]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ct[St].usedTimes++;let At=ct[k.__cacheKey];At!==void 0&&(ct[k.__cacheKey].usedTimes--,At.usedTimes===0&&D(C)),k.__cacheKey=St,k.__webglTexture=ct[St].texture}return j}function ot(k,C,j){return Math.floor(Math.floor(k/j)/C)}function dt(k,C,j,pt){let St=k.updateRanges;if(St.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,j,pt,C.data);else{St.sort((zt,F)=>zt.start-F.start);let At=0;for(let zt=1;zt<St.length;zt++){let F=St[At],it=St[zt],mt=F.start+F.count,yt=ot(it.start,C.width,4),Pt=ot(F.start,C.width,4);it.start<=mt+1&&yt===Pt&&ot(it.start+it.count-1,C.width,4)===yt?F.count=Math.max(F.count,it.start+it.count-F.start):(++At,St[At]=it)}St.length=At+1;let st=e.getParameter(s.UNPACK_ROW_LENGTH),at=e.getParameter(s.UNPACK_SKIP_PIXELS),wt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let zt=0,F=St.length;zt<F;zt++){let it=St[zt],mt=Math.floor(it.start/4),yt=Math.ceil(it.count/4),Pt=mt%C.width,Lt=Math.floor(mt/C.width),Qt=yt,gt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(s.TEXTURE_2D,0,Pt,Lt,Qt,gt,j,pt,C.data)}k.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,st),e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,wt)}}function nt(k,C,j){let pt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(pt=s.TEXTURE_3D);let ct=rt(k,C),St=C.source;e.bindTexture(pt,k.__webglTexture,s.TEXTURE0+j);let At=n.get(St);if(St.version!==At.__version||ct===!0){if(e.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let gt=Me.getPrimaries(Me.workingColorSpace),he=C.colorSpace===ti?null:Me.getPrimaries(C.colorSpace),Yt=C.colorSpace===ti||gt===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let at=v(C.image,!1,i.maxTextureSize);at=Wt(C,at);let wt=r.convert(C.format,C.colorSpace),zt=r.convert(C.type),F=A(C.internalFormat,wt,zt,C.normalized,C.colorSpace,C.isVideoTexture);H(pt,C);let it,mt=C.mipmaps,yt=C.isVideoTexture!==!0,Pt=At.__version===void 0||ct===!0,Lt=St.dataReady,Qt=y(C,at);if(C.isDepthTexture)F=g(C.format===Di,C.type),Pt&&(yt?e.texStorage2D(s.TEXTURE_2D,1,F,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,F,at.width,at.height,0,wt,zt,null));else if(C.isDataTexture)if(mt.length>0){yt&&Pt&&e.texStorage2D(s.TEXTURE_2D,Qt,F,mt[0].width,mt[0].height);for(let gt=0,he=mt.length;gt<he;gt++)it=mt[gt],yt?Lt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,it.width,it.height,wt,zt,it.data):e.texImage2D(s.TEXTURE_2D,gt,F,it.width,it.height,0,wt,zt,it.data);C.generateMipmaps=!1}else yt?(Pt&&e.texStorage2D(s.TEXTURE_2D,Qt,F,at.width,at.height),Lt&&dt(C,at,wt,zt)):e.texImage2D(s.TEXTURE_2D,0,F,at.width,at.height,0,wt,zt,at.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){yt&&Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,F,mt[0].width,mt[0].height,at.depth);for(let gt=0,he=mt.length;gt<he;gt++)if(it=mt[gt],C.format!==yi)if(wt!==null)if(yt){if(Lt)if(C.layerUpdates.size>0){let Yt=hu(it.width,it.height,C.format,C.type);for(let Dt of C.layerUpdates){let fe=it.data.subarray(Dt*Yt/it.data.BYTES_PER_ELEMENT,(Dt+1)*Yt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,Dt,it.width,it.height,1,wt,fe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,it.width,it.height,at.depth,wt,it.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,F,it.width,it.height,at.depth,0,it.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,it.width,it.height,at.depth,wt,zt,it.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,F,it.width,it.height,at.depth,0,wt,zt,it.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{yt&&Pt&&e.texStorage2D(s.TEXTURE_2D,Qt,F,mt[0].width,mt[0].height);for(let gt=0,he=mt.length;gt<he;gt++)it=mt[gt],C.format!==yi?wt!==null?yt?Lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,it.width,it.height,wt,it.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,F,it.width,it.height,0,it.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Lt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,it.width,it.height,wt,zt,it.data):e.texImage2D(s.TEXTURE_2D,gt,F,it.width,it.height,0,wt,zt,it.data)}else if(C.isDataArrayTexture)if(yt){if(Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,F,at.width,at.height,at.depth),Lt)if(C.layerUpdates.size>0){let gt=hu(at.width,at.height,C.format,C.type);for(let he of C.layerUpdates){let Yt=at.data.subarray(he*gt/at.data.BYTES_PER_ELEMENT,(he+1)*gt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,at.width,at.height,1,wt,zt,Yt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,wt,zt,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,F,at.width,at.height,at.depth,0,wt,zt,at.data);else if(C.isData3DTexture)yt?(Pt&&e.texStorage3D(s.TEXTURE_3D,Qt,F,at.width,at.height,at.depth),Lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,wt,zt,at.data)):e.texImage3D(s.TEXTURE_3D,0,F,at.width,at.height,at.depth,0,wt,zt,at.data);else if(C.isFramebufferTexture){if(Pt)if(yt)e.texStorage2D(s.TEXTURE_2D,Qt,F,at.width,at.height);else{let gt=at.width,he=at.height;for(let Yt=0;Yt<Qt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,F,gt,he,0,wt,zt,null),gt>>=1,he>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let gt=s.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==gt){gt.appendChild(at),f.add(C),gt.onpaint=fe=>{let on=fe.changedElements;for(let ui of f)on.includes(ui.image)&&(ui.needsUpdate=!0)},gt.requestPaint();return}let he;try{he=gt.getElementImageDefaultSize(at)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;gt.requestPaint();return}let Yt=Math.ceil(he.width),Dt=Math.ceil(he.height);if(Yt===0||Dt===0)return;(Pt||k.__width!==Yt||k.__height!==Dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Yt,Dt,0,s.RGBA,s.UNSIGNED_BYTE,null),k.__width=Yt,k.__height=Dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,at,{width:Yt,height:Dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(mt.length>0){if(yt&&Pt){let gt=ae(mt[0]);e.texStorage2D(s.TEXTURE_2D,Qt,F,gt.width,gt.height)}for(let gt=0,he=mt.length;gt<he;gt++)it=mt[gt],yt?Lt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,wt,zt,it):e.texImage2D(s.TEXTURE_2D,gt,F,wt,zt,it);C.generateMipmaps=!1}else if(yt){if(Pt){let gt=ae(at);e.texStorage2D(s.TEXTURE_2D,Qt,F,gt.width,gt.height)}Lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,zt,at)}else e.texImage2D(s.TEXTURE_2D,0,F,wt,zt,at);M(C)&&C.mipmapsAutoUpdate===!0&&S(pt),At.__version=St.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function Z(k,C,j){if(C.image.length!==6)return;let pt=rt(k,C),ct=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+j);let St=n.get(ct);if(ct.version!==St.__version||pt===!0){e.activeTexture(s.TEXTURE0+j);let At=Me.getPrimaries(Me.workingColorSpace),st=C.colorSpace===ti?null:Me.getPrimaries(C.colorSpace),at=C.colorSpace===ti||At===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let wt=C.isCompressedTexture||C.image[0].isCompressedTexture,zt=C.image[0]&&C.image[0].isDataTexture,F=[];for(let Dt=0;Dt<6;Dt++)!wt&&!zt?F[Dt]=v(C.image[Dt],!0,i.maxCubemapSize):F[Dt]=zt?C.image[Dt].image:C.image[Dt],F[Dt]=Wt(C,F[Dt]);let it=F[0],mt=r.convert(C.format,C.colorSpace),yt=r.convert(C.type),Pt=A(C.internalFormat,mt,yt,C.normalized,C.colorSpace),Lt=C.isVideoTexture!==!0,Qt=St.__version===void 0||pt===!0,gt=ct.dataReady,he=y(C,it);H(s.TEXTURE_CUBE_MAP,C);let Yt;if(C.isDepthTexture){if(Pt=g(C.format===Di,C.type),Qt)if(Lt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Pt,it.width,it.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,it.width,it.height,0,mt,yt,null)}else if(wt){Lt&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,he,Pt,it.width,it.height);for(let Dt=0;Dt<6;Dt++){Yt=F[Dt].mipmaps;for(let fe=0;fe<Yt.length;fe++){let on=Yt[fe];C.format!==yi?mt!==null?Lt?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,0,0,on.width,on.height,mt,on.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,Pt,on.width,on.height,0,on.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,0,0,on.width,on.height,mt,yt,on.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,Pt,on.width,on.height,0,mt,yt,on.data)}}}else{if(Yt=C.mipmaps,Lt&&Qt){Yt.length>0&&he++;let Dt=ae(F[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,he,Pt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(zt){Lt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,F[Dt].width,F[Dt].height,mt,yt,F[Dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,F[Dt].width,F[Dt].height,0,mt,yt,F[Dt].data);for(let fe=0;fe<Yt.length;fe++){let ui=Yt[fe].image[Dt].image;Lt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,0,0,ui.width,ui.height,mt,yt,ui.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,Pt,ui.width,ui.height,0,mt,yt,ui.data)}}else{Lt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,mt,yt,F[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,mt,yt,F[Dt]);for(let fe=0;fe<Yt.length;fe++){let on=Yt[fe];Lt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,0,0,mt,yt,on.image[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,Pt,mt,yt,on.image[Dt])}}}M(C)&&C.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),St.__version=ct.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function lt(k,C,j,pt,ct,St){let At=r.convert(j.format,j.colorSpace),st=r.convert(j.type),at=A(j.internalFormat,At,st,j.normalized,j.colorSpace),wt=n.get(C),zt=n.get(j);if(zt.__renderTarget=C,!wt.__hasExternalTextures){let F=Math.max(1,C.width>>St),it=Math.max(1,C.height>>St);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,St,at,F,it,C.depth,0,At,st,null):e.texImage2D(ct,St,at,F,it,0,At,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,k),_t(C)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,ct,zt.__webglTexture,0,ue(C)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,ct,zt.__webglTexture,St),e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(k,C,j){if(s.bindRenderbuffer(s.RENDERBUFFER,k),C.depthBuffer){let pt=C.depthTexture,ct=pt&&pt.isDepthTexture?pt.type:null,St=g(C.stencilBuffer,ct),At=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_t(C)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(C),St,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(C),St,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,St,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,k)}else{let pt=C.textures;for(let ct=0;ct<pt.length;ct++){let St=pt[ct],At=r.convert(St.format,St.colorSpace),st=r.convert(St.type),at=A(St.internalFormat,At,st,St.normalized,St.colorSpace);_t(C)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(C),at,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(C),at,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,at,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(k,C,j){let pt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(C.depthTexture);ct.__renderTarget=C;let St=pt?C.depthTexture.image[0]:C.depthTexture.image;(!ct.__webglTexture||St.width!==C.width||St.height!==C.height)&&(St.width=C.width,St.height=C.height,C.depthTexture.needsUpdate=!0),pt?ut(C.depthTexture,0):xt(C.depthTexture,0);let At=ct.__webglTexture,st=ue(C),at=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,wt=C.depthTexture.format===Di?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ei)_t(C)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,at,At,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,wt,at,At,0);else if(C.depthTexture.format===Di)_t(C)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,at,At,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,wt,at,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(k){let C=n.get(k),j=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){let pt=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),pt){let ct=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,pt.removeEventListener("dispose",ct)};pt.addEventListener("dispose",ct),C.__depthDisposeCallback=ct}C.__boundDepthTexture=pt}if(k.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let pt=0;pt<6;pt++)Ut(C.__webglFramebuffer[pt],k,pt);else k.texture.mipmaps.length>0?Ut(C.__webglFramebuffer[0],k,0):Ut(C.__webglFramebuffer,k,0);else if(j){C.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[pt]),C.__webglDepthbuffer[pt]===void 0)C.__webglDepthbuffer[pt]=s.createRenderbuffer(),It(C.__webglDepthbuffer[pt],k,!1);else{let ct=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=C.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,St)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),It(C.__webglDepthbuffer,k,!1);else{let ct=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,St)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Zt(k,C,j){let pt=n.get(k);C!==void 0&&lt(pt.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Gt(k)}function se(k){let C=k.texture,j=n.get(k),pt=n.get(C);k.addEventListener("dispose",I),w(k);let ct=k.textures,St=k.isWebGLCubeRenderTarget===!0,At=ct.length>1;if(At||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=C.version,a.memory.textures++),St){j.__webglFramebuffer=[];for(let st=0;st<6;st++)if(C.mipmaps.length>0){j.__webglFramebuffer[st]=[];for(let at=0;at<C.mipmaps.length;at++)j.__webglFramebuffer[st][at]=s.createFramebuffer()}else j.__webglFramebuffer[st]=s.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let st=0;st<C.mipmaps.length;st++)j.__webglFramebuffer[st]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(At)for(let st=0,at=ct.length;st<at;st++){let wt=n.get(ct[st]);wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture(),a.memory.textures++)}if(k.samples>0&&_t(k)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let st=0;st<ct.length;st++){let at=ct[st];j.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[st]);let wt=r.convert(at.format,at.colorSpace),zt=r.convert(at.type),F=A(at.internalFormat,wt,zt,at.normalized,at.colorSpace,k.isXRRenderTarget===!0),it=ue(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,F,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,j.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),It(j.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(St){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),H(s.TEXTURE_CUBE_MAP,C);for(let st=0;st<6;st++)if(C.mipmaps.length>0)for(let at=0;at<C.mipmaps.length;at++)lt(j.__webglFramebuffer[st][at],k,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else lt(j.__webglFramebuffer[st],k,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);M(C)?S(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(At){for(let st=0,at=ct.length;st<at;st++){let wt=ct[st],zt=n.get(wt),F=s.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(F=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(F,zt.__webglTexture),H(F,wt),lt(j.__webglFramebuffer,k,wt,s.COLOR_ATTACHMENT0+st,F,0),M(wt)&&S(F)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(st=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,pt.__webglTexture),H(st,C),C.mipmaps.length>0)for(let at=0;at<C.mipmaps.length;at++)lt(j.__webglFramebuffer[at],k,C,s.COLOR_ATTACHMENT0,st,at);else lt(j.__webglFramebuffer,k,C,s.COLOR_ATTACHMENT0,st,0);M(C)?S(st):C.mipmaps.length>0&&s.texParameteri(st,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&Gt(k)}function G(k){let C=k.textures;for(let j=0,pt=C.length;j<pt;j++){let ct=C[j];if(M(ct)&&ct.mipmapsAutoUpdate===!0){let St=E(k),At=n.get(ct).__webglTexture;e.bindTexture(St,At),S(St),e.unbindTexture()}}}let be=[];function oe(k){if(k.samples>0){if(_t(k)===!1){let C=k.textures,j=k.width,pt=k.height,ct=s.COLOR_BUFFER_BIT,St=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(k),st=C.length>1;if(st)for(let wt=0;wt<C.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let wt=0;wt<C.length;wt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let zt=n.get(C[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,zt,0)}s.blitFramebuffer(0,0,j,pt,0,0,j,pt,ct,s.NEAREST),o===!0&&(be.length=0,be.push(s.COLOR_ATTACHMENT0+wt),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&be.push(St),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let wt=0;wt<C.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let zt=n.get(C[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&o){let C=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function ue(k){return Math.min(i.maxSamples,k.samples)}function _t(k){let C=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Oe(k){let C=a.render.frame;h.get(k)!==C&&(h.set(k,C),k.update())}function Wt(k,C){let j=k.colorSpace,pt=k.format,ct=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||j!==ha&&j!==ti&&(Me.getTransfer(j)===De?(pt!==yi||ct!==Xn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",j)),C}function ae(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=X,this.getTextureUnits=ht,this.setTextureUnits=ft,this.setTexture2D=xt,this.setTexture2DArray=vt,this.setTexture3D=Tt,this.setTextureCube=ut,this.rebindTextures=Zt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=_t,this.dispose=N}function c1(s,t){function e(n,i=ti){let r,a=Me.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===wl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return s.BYTE;if(n===Yh)return s.SHORT;if(n===Lr)return s.UNSIGNED_SHORT;if(n===Sl)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===Gn)return s.FLOAT;if(n===sn)return s.HALF_FLOAT;if(n===$h)return s.ALPHA;if(n===Qh)return s.RGB;if(n===yi)return s.RGBA;if(n===Ei)return s.DEPTH_COMPONENT;if(n===Di)return s.DEPTH_STENCIL;if(n===Al)return s.RED;if(n===El)return s.RED_INTEGER;if(n===ws)return s.RG;if(n===Rl)return s.RG_INTEGER;if(n===Cl)return s.RGBA_INTEGER;if(n===ka||n===Na||n===Ua||n===Fa)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Nl||n===Ul||n===Fl||n===Ol||n===Oa||n===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Nl)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return r.COMPRESSED_R11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zl||n===Gl||n===Vl||n===Hl||n===Wl||n===ql||n===Xl||n===Kl||n===jl||n===Yl||n===Jl||n===Zl||n===$l||n===Ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===Ba||n===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:h1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Ri{constructor(t,e){super();let n=this,i=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",b=new Tu,m={},v=e.getContextAttributes(),M=null,S=null,E=[],A=[],g=new qt,y=null,w=null,_=new fn;_.viewport=new Ne;let R=new fn;R.viewport=new Ne;let I=[_,R],T=new vl,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let xt=E[$];return xt===void 0&&(xt=new yr,E[$]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function($){let xt=E[$];return xt===void 0&&(xt=new yr,E[$]=xt),xt.getGripSpace()},this.getHand=function($){let xt=E[$];return xt===void 0&&(xt=new yr,E[$]=xt),xt.getHandSpace()};function z($){let xt=A.indexOf($.inputSource);if(xt===-1)return;let vt=E[xt];vt!==void 0&&(vt.update($.inputSource,$.frame,c||a),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",U);for(let $=0;$<E.length;$++){let xt=A[$];xt!==null&&(A[$]=null,E[$].disconnect(xt))}L=null,N=null,b.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(M),d=null,u=null,f=null,i=null,S=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),w!==null){let $=w.camera;$.fov=w.fov,$.zoom=w.zoom,$.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",D),i.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Tt=null,ut=null;v.depth&&(ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?Di:Ei,Tt=v.stencil?Hs:vi);let B={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(B),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Ye(u.textureWidth,u.textureHeight,{format:yi,type:Xn,depthTexture:new es(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Ye(d.framebufferWidth,d.framebufferHeight,{format:yi,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await i.requestReferenceSpace(l),bt.setContext(i),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function U($){for(let xt=0;xt<$.removed.length;xt++){let vt=$.removed[xt],Tt=A.indexOf(vt);Tt>=0&&(A[Tt]=null,E[Tt].disconnect(vt))}for(let xt=0;xt<$.added.length;xt++){let vt=$.added[xt],Tt=A.indexOf(vt);if(Tt===-1){for(let B=0;B<E.length;B++)if(B>=A.length){A.push(vt),Tt=B;break}else if(A[B]===null){A[B]=vt,Tt=B;break}if(Tt===-1)break}let ut=E[Tt];ut&&ut.connect(vt)}}function O($,xt){xt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(xt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let xt=$.near,vt=$.far;b.texture!==null&&(b.depthNear>0&&(xt=b.depthNear),b.depthFar>0&&(vt=b.depthFar)),T.near=R.near=_.near=xt,T.far=R.far=_.far=vt,(L!==T.near||N!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),L=T.near,N=T.far),T.layers.mask=$.layers.mask|6,_.layers.mask=T.layers.mask&-5,R.layers.mask=T.layers.mask&-3;let Tt=$.parent,ut=T.cameras;O(T,Tt);for(let B=0;B<ut.length;B++)O(ut[B],Tt);T.projectionMatrix.copy(_.projectionMatrix),T.projectionMatrixInverse.copy(_.projectionMatrixInverse),w===null&&$.isPerspectiveCamera&&(w={camera:$,fov:$.fov,zoom:$.zoom}),X($,T,Tt)};function X($,xt,vt){vt===null?$.matrix.copy(xt.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(xt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(xt.projectionMatrix),$.projectionMatrixInverse.copy(xt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=$o*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function($){o=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(T)},this.getCameraTexture=function($){return m[$]};let ht=null;function ft($,xt){if(h=xt.getViewerPose(c||a),p=xt,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Tt=!1;vt.length!==T.cameras.length&&(T.cameras.length=0,Tt=!0);for(let K=0;K<vt.length;K++){let H=vt[K],rt=null;if(d!==null)rt=d.getViewport(H);else{let dt=f.getViewSubImage(u,H);rt=dt.viewport,K===0&&(t.setRenderTargetTextures(S,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(S))}let ot=I[K];ot===void 0&&(ot=new fn,ot.layers.enable(K),ot.viewport=new Ne,I[K]=ot),ot.matrix.fromArray(H.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(H.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(rt.x,rt.y,rt.width,rt.height),K===0&&(T.matrix.copy(ot.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Tt===!0&&T.cameras.push(ot)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let K=f.getDepthInformation(vt[0]);K&&K.isValid&&K.texture&&b.init(K,i.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let K=0;K<vt.length;K++){let H=vt[K].camera;if(H){let rt=m[H];rt||(rt=new _a,m[H]=rt);let ot=f.getCameraImage(H);rt.sourceTexture=ot}}}}for(let vt=0;vt<E.length;vt++){let Tt=A[vt],ut=E[vt];Tt!==null&&ut!==void 0&&ut.update(Tt,xt,c||a)}ht&&ht($,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}let bt=new dp;bt.setAnimationLoop(ft),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}},f1=new xe,Sp=new re;Sp.set(-1,0,0,0,1,0,0,0,1);function d1(s,t){function e(b,m){b.matrixAutoUpdate===!0&&b.updateMatrix(),m.value.copy(b.matrix)}function n(b,m){m.color.getRGB(b.fogColor.value,ou(s)),m.isFog?(b.fogNear.value=m.near,b.fogFar.value=m.far):m.isFogExp2&&(b.fogDensity.value=m.density)}function i(b,m,v,M,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(b,m):m.isMeshLambertMaterial?(r(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(b,m),f(b,m)):m.isMeshPhongMaterial?(r(b,m),h(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(b,m),u(b,m),m.isMeshPhysicalMaterial&&d(b,m,S)):m.isMeshMatcapMaterial?(r(b,m),p(b,m)):m.isMeshDepthMaterial?r(b,m):m.isMeshDistanceMaterial?(r(b,m),x(b,m)):m.isMeshNormalMaterial?r(b,m):m.isLineBasicMaterial?(a(b,m),m.isLineDashedMaterial&&l(b,m)):m.isPointsMaterial?o(b,m,v,M):m.isSpriteMaterial?c(b,m):m.isShadowMaterial?(b.color.value.copy(m.color),b.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(b,m){b.opacity.value=m.opacity,m.color&&b.diffuse.value.copy(m.color),m.emissive&&b.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(b.map.value=m.map,e(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,e(m.alphaMap,b.alphaMapTransform)),m.bumpMap&&(b.bumpMap.value=m.bumpMap,e(m.bumpMap,b.bumpMapTransform),b.bumpScale.value=m.bumpScale,m.side===An&&(b.bumpScale.value*=-1)),m.normalMap&&(b.normalMap.value=m.normalMap,e(m.normalMap,b.normalMapTransform),b.normalScale.value.copy(m.normalScale),m.side===An&&b.normalScale.value.negate()),m.displacementMap&&(b.displacementMap.value=m.displacementMap,e(m.displacementMap,b.displacementMapTransform),b.displacementScale.value=m.displacementScale,b.displacementBias.value=m.displacementBias),m.emissiveMap&&(b.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,b.emissiveMapTransform)),m.specularMap&&(b.specularMap.value=m.specularMap,e(m.specularMap,b.specularMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,S=v.envMapRotation;M&&(b.envMap.value=M,b.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(Sp),b.reflectivity.value=m.reflectivity,b.ior.value=m.ior,b.refractionRatio.value=m.refractionRatio),m.lightMap&&(b.lightMap.value=m.lightMap,b.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,b.lightMapTransform)),m.aoMap&&(b.aoMap.value=m.aoMap,b.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,b.aoMapTransform))}function a(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,m.map&&(b.map.value=m.map,e(m.map,b.mapTransform))}function l(b,m){b.dashSize.value=m.dashSize,b.totalSize.value=m.dashSize+m.gapSize,b.scale.value=m.scale}function o(b,m,v,M){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.size.value=m.size*v,b.scale.value=M*.5,m.map&&(b.map.value=m.map,e(m.map,b.uvTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,e(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function c(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.rotation.value=m.rotation,m.map&&(b.map.value=m.map,e(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,e(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function h(b,m){b.specular.value.copy(m.specular),b.shininess.value=Math.max(m.shininess,1e-4)}function f(b,m){m.gradientMap&&(b.gradientMap.value=m.gradientMap)}function u(b,m){b.metalness.value=m.metalness,m.metalnessMap&&(b.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,b.metalnessMapTransform)),b.roughness.value=m.roughness,m.roughnessMap&&(b.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,b.roughnessMapTransform)),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)}function d(b,m,v){b.ior.value=m.ior,m.diffuseRoughness>0&&(b.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),m.sheen>0&&(b.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),b.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(b.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,b.sheenColorMapTransform)),m.sheenRoughnessMap&&(b.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,b.sheenRoughnessMapTransform))),m.clearcoat>0&&(b.clearcoat.value=m.clearcoat,b.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(b.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,b.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(b.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&b.clearcoatNormalScale.value.negate())),m.dispersion>0&&(b.dispersion.value=m.dispersion),m.retroreflectivity>0&&(b.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(b.iridescence.value=m.iridescence,b.iridescenceIOR.value=m.iridescenceIOR,b.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(b.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,b.iridescenceMapTransform)),m.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),m.transmission>0&&(b.transmission.value=m.transmission,b.transmissionSamplerMap.value=v.texture,b.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(b.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,b.transmissionMapTransform)),b.thickness.value=m.thickness,m.thicknessMap&&(b.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=m.attenuationDistance,b.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(b.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(b.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=m.specularIntensity,b.specularColor.value.copy(m.specularColor),m.specularColorMap&&(b.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,b.specularColorMapTransform)),m.specularIntensityMap&&(b.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,b.specularIntensityMapTransform))}function p(b,m){m.matcap&&(b.matcap.value=m.matcap)}function x(b,m){let v=t.get(m).light;b.referencePosition.value.setFromMatrixPosition(v.matrixWorld),b.nearDistance.value=v.shadow.camera.near,b.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function p1(s,t,e,n){let i={},r={};function a(v,M){let S=M.program;n.uniformBlockBinding(v,S,i[v.id])}function l(v,M){let S=i[v.id];S===void 0&&(p(v),S=o(v),i[v.id]=S,v.addEventListener("dispose",b));let E=M.program;n.updateUBOMapping(v,E);let A=t.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function o(v){let M=s.createBuffer(),S=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,S,E),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],S=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let A=0,g=S.length;A<g;A++){let y=S[A];if(Array.isArray(y))for(let w=0,_=y.length;w<_;w++)h(y[w],A,w,E);else h(y,A,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,S,E){if(u(v,M,S,E)===!0){let A=v.__offset,g=v.value;if(Array.isArray(g)){let y=0;for(let w=0;w<g.length;w++){let _=g[w],R=x(_,!0);f(_,v.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,v.__data)}}function f(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function u(v,M,S,E){let A=v.value,g=M+"_"+S;if(Array.isArray(A)){E[g]===void 0&&(E[g]=[]);let y=E[g],w=!1;for(let _=0;_<A.length;_++)d(A[_],y,_)===!0&&(w=!0);return w}return d(A,E,g)}function d(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{let E=M[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let M=v.uniforms,S=0,E=16;for(let g=0,y=M.length;g<y;g++){let w=Array.isArray(M[g])?M[g]:[M[g]];for(let _=0,R=w.length;_<R;_++){let I=w[_],T=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(M[g])||Array.isArray(I.value),N=S;for(let D=0,U=T.length;D<U;D++){let O=T[D],X=x(O,L),ht=S%E,ft=ht%X.boundary,bt=ht+ft;S+=ft,bt!==0&&E-bt<X.storage&&(S+=E-bt),D===0&&(N=S),S+=X.storage}let z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new z((S-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let A=S%E;return A>0&&(S+=E-A),v.__size=S,v.__cache={},this}function x(v,M){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function b(v){let M=v.target;M.removeEventListener("dispose",b),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:l,dispose:m}}var m1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function g1(){return ki===null&&(ki=new xa(m1,16,16,ws,sn),ki.name="DFG_LUT",ki.minFilter=yn,ki.magFilter=yn,ki.wrapS=Ai,ki.wrapT=Ai,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var qa=class{constructor(t={}){let{canvas:e=Bd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,b=new Set([Cl,Rl,El]),m=new Set([Xn,vi,Lr,Hs,wl,Tl]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,A=null,g=[],y=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1,I=null,T=null,L=null,N=null;this._outputColorSpace=wn;let z=0,D=0,U=null,O=-1,X=null,ht=new Ne,ft=new Ne,bt=null,$=new Ft(0),xt=0,vt=e.width,Tt=e.height,ut=1,B=null,tt=null,K=new Ne(0,0,vt,Tt),H=new Ne(0,0,vt,Tt),rt=!1,ot=new xs,dt=new il,nt=!1,Z=!1,lt=new xe,It=new q,Ut=new Ne,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function se(){return U===null?ut:1}let G=n;function be(P,W){return e.getContext(P,W)}let oe,ue,_t,Oe,Wt,ae,k,C,j,pt,ct,St,At,st,at,wt,zt,F,it,mt,yt,Pt,Lt;try{let P={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),G===null){let W="webgl2";if(G=be(W,P),G===null)throw be(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(P){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),te("WebGLRenderer: "+P.message),P}function Qt(){oe=new Ex(G),oe.init(),yt=new c1(G,oe),ue=new gx(G,oe,t,yt),_t=new o1(G,oe),ue.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),T=G.createFramebuffer(),L=G.createFramebuffer(),N=G.createFramebuffer(),Oe=new Px(G),Wt=new Kv,ae=new l1(G,oe,_t,Wt,ue,yt,Oe),k=new Ax(_),C=new C0(G),Pt=new px(G,C),j=new Rx(G,C,Oe,Pt),pt=new Lx(G,j,C,Pt,Oe),F=new Ix(G,ue,ae),at=new bx(Wt),ct=new Xv(_,k,oe,ue,Pt,at),St=new d1(_,Wt),At=new Yv,st=new e1(oe),zt=new dx(_,k,_t,pt,p,o),wt=new a1(_,pt,ue),Lt=new p1(G,Oe,ue,_t),it=new mx(G,oe,Oe),mt=new Cx(G,oe,Oe),Oe.programs=ct.programs,_.capabilities=ue,_.extensions=oe,_.properties=Wt,_.renderLists=At,_.shadowMap=wt,_.state=_t,_.info=Oe}x!==Xn&&(w=new kx(x,e.width,e.height,l,i,r));let gt=new Au(_,G);this.xr=gt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=oe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=oe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(P){P===void 0||P===ut||(ut=P,this.setSize(vt,Tt,!1))},this.getSize=function(P){return P.set(vt,Tt)},this.setSize=function(P,W,Q=!0){if(gt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=P,Tt=W,e.width=Math.floor(P*ut),e.height=Math.floor(W*ut),Q===!0&&(e.style.width=P+"px",e.style.height=W+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(vt*ut,Tt*ut).floor()},this.setDrawingBufferSize=function(P,W,Q){vt=P,Tt=W,ut=Q,e.width=Math.floor(P*Q),e.height=Math.floor(W*Q),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,P,W)},this.setEffects=function(P){if(x===Xn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let W=0;W<P.length;W++)if(P[W].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ht)},this.getViewport=function(P){return P.copy(K)},this.setViewport=function(P,W,Q,Y){P.isVector4?K.set(P.x,P.y,P.z,P.w):K.set(P,W,Q,Y),_t.viewport(ht.copy(K).multiplyScalar(se()).round())},this.getScissor=function(P){return P.copy(H)},this.setScissor=function(P,W,Q,Y){P.isVector4?H.set(P.x,P.y,P.z,P.w):H.set(P,W,Q,Y),_t.scissor(ft.copy(H).multiplyScalar(se()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(P){_t.setScissorTest(rt=P)},this.setOpaqueSort=function(P){B=P},this.setTransparentSort=function(P){tt=P},this.getClearColor=function(P){return P.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,Q=!0){let Y=0;if(P){let J=!1;if(U!==null){let Et=U.texture.format;J=b.has(Et)}if(J){let Et=U.texture.type,Vt=m.has(Et),Rt=zt.getClearColor(),Nt=zt.getClearAlpha(),Jt=Rt.r,ie=Rt.g,_e=Rt.b;Vt?(v[0]=Jt,v[1]=ie,v[2]=_e,v[3]=Nt,G.clearBufferuiv(G.COLOR,0,v)):(M[0]=Jt,M[1]=ie,M[2]=_e,M[3]=Nt,G.clearBufferiv(G.COLOR,0,M))}else Y|=G.COLOR_BUFFER_BIT}W&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),w!==null&&w.dispose(),zt.dispose(),At.dispose(),st.dispose(),ae.dispose(),Wt.dispose(),k.dispose(),pt.dispose(),j.dispose(),Pt.dispose(),Lt.dispose(),ct.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",gf),gt.removeEventListener("sessionend",bf),Ps.stop()};function he(P){P.preventDefault(),su("WebGLRenderer: Context Lost."),R=!0}function Yt(){su("WebGLRenderer: Context Restored."),R=!1;let P=Oe.autoReset,W=wt.enabled,Q=wt.autoUpdate,Y=wt.needsUpdate,J=wt.type;Qt(),Oe.autoReset=P,wt.enabled=W,wt.autoUpdate=Q,wt.needsUpdate=Y,wt.type=J}function Dt(P){te("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function fe(P){let W=P.target;W.removeEventListener("dispose",fe),on(W)}function on(P){ui(P),Wt.remove(P)}function ui(P){let W=Wt.get(P).programs;W!==void 0&&(W.forEach(function(Q){ct.releaseProgram(Q)}),(P.isShaderMaterial||P.isNodeMaterial)&&ct.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,Q,Y,J,Et){W===null&&(W=Gt);let Vt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Rt=wm(P,W,Q,Y,J);_t.setMaterial(Y,Vt);let Nt=Q.index,Jt=1;if(Y.wireframe===!0){if(Nt=j.getWireframeAttribute(Q),Nt===void 0)return;Jt=2}let ie=Q.drawRange,_e=Q.attributes.position,jt=ie.start*Jt,me=(ie.start+ie.count)*Jt;Et!==null&&(jt=Math.max(jt,Et.start*Jt),me=Math.min(me,(Et.start+Et.count)*Jt)),Nt!==null?(jt=Math.max(jt,0),me=Math.min(me,Nt.count)):_e!=null&&(jt=Math.max(jt,0),me=Math.min(me,_e.count));let en=me-jt;if(en<0||en===1/0)return;Pt.setup(J,Y,Rt,Q,Nt);let Be,Ue=it;if(Nt!==null&&(Be=C.get(Nt),Ue=mt,Ue.setIndex(Be)),J.isMesh)Y.wireframe===!0?(_t.setLineWidth(Y.wireframeLinewidth*se()),Ue.setMode(G.LINES)):Ue.setMode(G.TRIANGLES);else if(J.isLine){let Cn=Y.linewidth;Cn===void 0&&(Cn=1),_t.setLineWidth(Cn*se()),J.isLineSegments?Ue.setMode(G.LINES):J.isLineLoop?Ue.setMode(G.LINE_LOOP):Ue.setMode(G.LINE_STRIP)}else J.isPoints?Ue.setMode(G.POINTS):J.isSprite&&Ue.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Ue.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Cn=J._multiDrawStarts,Ht=J._multiDrawCounts,Bn=J._multiDrawCount,Re=Nt?C.get(Nt).bytesPerElement:1,Is=Wt.get(Y).currentProgram.getUniforms();for(let Pn=0;Pn<Bn;Pn++)Is.setValue(G,"_gl_DrawID",Pn),Ue.render(Cn[Pn]/Re,Ht[Pn])}else if(J.isInstancedMesh)Ue.renderInstances(jt,en,J.count);else if(Q.isInstancedBufferGeometry){let Cn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ht=Math.min(Q.instanceCount,Cn);Ue.renderInstances(jt,en,Ht)}else Ue.render(jt,en)};function mf(P,W,Q,Y){I!==null&&P.isNodeMaterial&&I.setObject(Y,P),nt===!0&&at.setState(P,Q,!1),P.transparent===!0&&P.side===Ee&&P.forceSinglePass===!1?(P.side=An,P.needsUpdate=!0,ta(P,W,Y),P.side=$n,P.needsUpdate=!0,ta(P,W,Y),P.side=Ee):ta(P,W,Y)}this.compile=function(P,W,Q=null){Q===null&&(Q=P),I!==null&&I.renderStart(P,W,Q),A=st.get(Q),A.init(W),y.push(A),Q.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),P!==Q&&P.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),Z=this.localClippingEnabled,nt=at.init(this.clippingPlanes,Z),nt===!0&&at.setGlobalState(this.clippingPlanes,W),I!==null&&wt.render(A.state.shadowsArray,Q,W);let Y=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Et=J.material;if(Et)if(Array.isArray(Et))for(let Vt=0;Vt<Et.length;Vt++){let Rt=Et[Vt];mf(Rt,Q,W,J),Y.add(Rt)}else mf(Et,Q,W,J),Y.add(Et)}),A=y.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(P,W,Q=null){let Y=this.compile(P,W,Q);return new Promise(J=>{function Et(){if(Y.forEach(function(Vt){let Nt=Wt.get(Vt).currentProgram;(Nt===void 0||Nt.isReady())&&Y.delete(Vt)}),Y.size===0){J(P);return}setTimeout(Et,10)}oe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Qc=null;function Mm(P){Qc&&Qc(P)}function gf(){Ps.stop()}function bf(){Ps.start()}let Ps=new dp;Ps.setAnimationLoop(Mm),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(P){Qc=P,gt.setAnimationLoop(P),P===null?Ps.stop():Ps.start()},gt.addEventListener("sessionstart",gf),gt.addEventListener("sessionend",bf),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(P,W);let Q=gt.enabled===!0&&gt.isPresenting===!0,Y=w!==null&&(U===null||Q)&&w.begin(_,U);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(W),W=gt.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,W,U),A=st.get(P,y.length),A.init(W),A.state.textureUnits=ae.getTextureUnits(),y.push(A),lt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?dt.setFromArrayCamera(W):ot.setFromProjectionMatrix(lt,ii,W.reversedDepth),Z=this.localClippingEnabled,nt=at.init(this.clippingPlanes,Z),E=At.get(P,g.length),E.init(),g.push(E),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Vt=_.xr.getDepthSensingMesh();Vt!==null&&th(Vt,W,-1/0,_.sortObjects)}th(P,W,0,_.sortObjects),E.finish(),I!==null&&I.updateLights(A.state.lightsArray),_.sortObjects===!0&&E.sort(B,tt),Zt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Zt&&zt.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),nt===!0&&at.beginShadows();let J=A.state.shadowsArray;if(wt.render(J,P,W),nt===!0&&at.endShadows(),(Y&&w.hasRenderPass())===!1){let Vt=E.opaque,Rt=E.transmissive;if(A.setupLights(),W.isArrayCamera){let Nt=W.cameras;if(Rt.length>0)for(let Jt=0,ie=Nt.length;Jt<ie;Jt++){let _e=Nt[Jt];vf(Vt,Rt,P,_e)}Zt&&zt.render(P);for(let Jt=0,ie=Nt.length;Jt<ie;Jt++){let _e=Nt[Jt];xf(E,P,_e,_e.viewport)}}else Rt.length>0&&vf(Vt,Rt,P,W),Zt&&zt.render(P),xf(E,P,W)}U!==null&&D===0&&(ae.updateMultisampleRenderTarget(U),ae.updateRenderTargetMipmap(U)),Y&&w.end(_),P.isScene===!0&&P.onAfterRender(_,P,W),Pt.resetDefaultState(),O=-1,X=null,y.pop(),y.length>0?(A=y[y.length-1],ae.setTextureUnits(A.state.textureUnits),nt===!0&&at.setGlobalState(_.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,I!==null&&I.renderEnd()};function th(P,W,Q,Y){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)A.pushLight(P),P.castShadow&&A.pushShadow(P);else if(P.isSprite){let Vt=W.isArrayCamera?dt:ot;if(!P.frustumCulled||P.intersectsFrustum(Vt)){Y&&Ut.setFromMatrixPosition(P.matrixWorld).applyMatrix4(lt);let Rt=pt.update(P),Nt=P.material;Nt.visible&&E.push(P,Rt,Nt,Q,Ut.z,null,W)}}else if(P.isMesh||P.isLine||P.isPoints){let Vt=W.isArrayCamera?dt:ot;if(!P.frustumCulled||P.intersectsFrustum(Vt)){let Rt=pt.update(P),Nt=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ut.copy(P.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Ut.copy(Rt.boundingSphere.center)),Ut.applyMatrix4(P.matrixWorld).applyMatrix4(lt)),Array.isArray(Nt)){let Jt=Rt.groups;for(let ie=0,_e=Jt.length;ie<_e;ie++){let jt=Jt[ie],me=Nt[jt.materialIndex];me&&me.visible&&E.push(P,Rt,me,Q,Ut.z,jt,W)}}else Nt.visible&&E.push(P,Rt,Nt,Q,Ut.z,null,W)}}}let Et=P.children;for(let Vt=0,Rt=Et.length;Vt<Rt;Vt++)th(Et[Vt],W,Q,Y)}function xf(P,W,Q,Y){let{opaque:J,transmissive:Et,transparent:Vt}=P;A.setupLightsView(Q),nt===!0&&at.setGlobalState(_.clippingPlanes,Q),Y&&_t.viewport(ht.copy(Y)),J.length>0&&ho(J,W,Q),Et.length>0&&ho(Et,W,Q),Vt.length>0&&ho(Vt,W,Q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function vf(P,W,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Y.id]===void 0){let jt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Y.id]=new Ye(1,1,{generateMipmaps:!0,type:jt?sn:Xn,minFilter:Vs,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Et=A.state.transmissionRenderTarget[Y.id],Vt=Y.viewport||ht;Et.setSize(Vt.z*_.transmissionResolutionScale,Vt.w*_.transmissionResolutionScale);let Rt=_.getRenderTarget(),Nt=_.getActiveCubeFace(),Jt=_.getActiveMipmapLevel();_.setRenderTarget(Et),_.getClearColor($),xt=_.getClearAlpha(),xt<1&&_.setClearColor(16777215,.5),_.clear(),Zt&&zt.render(Q);let ie=_.toneMapping;_.toneMapping=Qn;let _e=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),A.setupLightsView(Y),nt===!0&&at.setGlobalState(_.clippingPlanes,Y),ho(P,Q,Y),ae.updateMultisampleRenderTarget(Et),ae.updateRenderTargetMipmap(Et),oe.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let me=0,en=W.length;me<en;me++){let Be=W[me],{object:Ue,geometry:Cn,material:Ht,group:Bn}=Be;if(Ht.side===Ee&&Ue.layers.test(Y.layers)){let Re=Ht.side;Ht.side=An,Ht.needsUpdate=!0,yf(Ue,Q,Y,Cn,Ht,Bn),Ht.side=Re,Ht.needsUpdate=!0,jt=!0}}jt===!0&&(ae.updateMultisampleRenderTarget(Et),ae.updateRenderTargetMipmap(Et))}_.setRenderTarget(Rt,Nt,Jt),_.setClearColor($,xt),_e!==void 0&&(Y.viewport=_e),_.toneMapping=ie}function ho(P,W,Q){let Y=W.isScene===!0?W.overrideMaterial:null;for(let J=0,Et=P.length;J<Et;J++){let Vt=P[J],{object:Rt,geometry:Nt,group:Jt}=Vt,ie=Vt.material;ie.allowOverride===!0&&Y!==null&&(ie=Y),Rt.layers.test(Q.layers)&&yf(Rt,W,Q,Nt,ie,Jt)}}function yf(P,W,Q,Y,J,Et){I!==null&&J.isNodeMaterial&&I.setObject(P,J),P.onBeforeRender(_,W,Q,Y,J,Et),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(_,W,Q,Y,P,Et),J.transparent===!0&&J.side===Ee&&J.forceSinglePass===!1?(J.side=An,J.needsUpdate=!0,_.renderBufferDirect(Q,W,Y,J,P,Et),J.side=$n,J.needsUpdate=!0,_.renderBufferDirect(Q,W,Y,J,P,Et),J.side=Ee):_.renderBufferDirect(Q,W,Y,J,P,Et),P.onAfterRender(_,W,Q,Y,J,Et)}function _f(P){let W=0;for(let Q of P)Q.texture!==null&&W++;return W}function ta(P,W,Q){W.isScene!==!0&&(W=Gt);let Y=Wt.get(P),J=A.state.lights,Et=A.state.shadowsArray,Vt=J.state.version,Rt=ct.getParameters(P,J.state,Et,W,Q,A.state.lightProbeGridArray),Nt=ct.getProgramCacheKey(Rt),Jt=Y.programs;Y.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,Y.fog=W.fog;let ie=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Y.envMap=k.get(P.envMap||Y.environment,ie),Y.envMapRotation=Y.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Jt===void 0&&(P.addEventListener("dispose",fe),Jt=new Map,Y.programs=Jt,Y.programVariants=new Map);let _e=Jt.get(Nt);if(_e!==void 0){if(Y.currentProgram===_e&&Y.lightsStateVersion===Vt)return Sf(P,Rt),_e}else Rt.uniforms=ct.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,Q,Rt),P.onBeforeCompile(Rt,_),_e=ct.acquireProgram(Rt,Nt),Jt.set(Nt,_e),Y.uniforms=Rt.uniforms;let jt=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(jt.clippingPlanes=at.uniform),Sf(P,Rt),Y.needsLights=Am(P),Y.lightsStateVersion=Vt,Y.needsLights&&(jt.ambientLightColor.value=J.state.ambient,jt.sunLights.value=J.state.sun,jt.sunLightShadows.value=J.state.sunShadow,jt.directionalLights.value=J.state.directional,jt.directionalLightShadows.value=J.state.directionalShadow,jt.spotLights.value=J.state.spot,jt.spotLightShadows.value=J.state.spotShadow,jt.rectAreaLights.value=J.state.rectArea,jt.ltc_1.value=J.state.rectAreaLTC1,jt.ltc_2.value=J.state.rectAreaLTC2,jt.pointLights.value=J.state.point,jt.pointLightShadows.value=J.state.pointShadow,jt.hemisphereLights.value=J.state.hemi,jt.sunShadowMatrix.value=J.state.sunShadowMatrix,jt.sunShadowCascade.value=J.state.sunShadowCascade,jt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,jt.spotLightMatrix.value=J.state.spotLightMatrix,jt.spotLightMap.value=J.state.spotLightMap,jt.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=_f(A.state.lightProbeGridArray),Y.currentProgram=_e,Y.uniformsList=null,_e}function Sm(P,W,Q,Y,J){let Et=Wt.get(P),Vt=Et.currentProgram.id+","+Y+","+J,Rt=Et.programVariants.get(Vt);return Rt===void 0?(Rt=ta(P,W,Q),Et.programVariants.set(Vt,Rt)):(Et.currentProgram=Rt,Et.uniformsList=null,Et.outputColorSpace=Y,Et.toneMapping=J),Rt}function Mf(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Dr.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Sf(P,W){let Q=Wt.get(P);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function wm(P,W,Q,Y,J){W.isScene!==!0&&(W=Gt),ae.resetTextureUnits();let Et=W.fog,Vt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?W.environment:null,Rt=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Me.workingColorSpace,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Jt=k.get(Y.envMap||Vt,Nt),ie=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,_e=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),jt=!!Q.morphAttributes.position,me=!!Q.morphAttributes.normal,en=!!Q.morphAttributes.color,Be=Qn;Y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Be=_.toneMapping);let Ue=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Cn=Ue!==void 0?Ue.length:0,Ht=Wt.get(Y),Bn=A.state.lights;if(nt===!0&&(Z===!0||P!==X)){let Ve=P===X&&Y.id===O;at.setState(Y,P,Ve)}let Re=!1,Is=!1;Y.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Bn.state.version||J.isBatchedMesh&&Ht.batching===!1||!J.isBatchedMesh&&Ht.batching===!0||J.isBatchedMesh&&Ht.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ht.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ht.instancing===!1||!J.isInstancedMesh&&Ht.instancing===!0||J.isSkinnedMesh&&Ht.skinning===!1||!J.isSkinnedMesh&&Ht.skinning===!0||J.isInstancedMesh&&Ht.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ht.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ht.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ht.instancingMorph===!1&&J.morphTexture!==null||Ht.envMap!==Jt||Y.fog===!0&&Ht.fog!==Et||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==at.numPlanes||Ht.numIntersection!==at.numIntersection)||Ht.vertexAlphas!==ie||Ht.vertexTangents!==_e||Ht.morphTargets!==jt||Ht.morphNormals!==me||Ht.morphColors!==en||Ht.morphTargetsCount!==Cn||Ht.numLightProbeGrids!==_f(A.state.lightProbeGridArray)?Re=!0:(Ht.outputColorSpace!==Rt||Ht.toneMapping!==Be)&&(Is=!0):(Re=!0,Ht.__version=Y.version);let Pn=Ht.currentProgram;(Re===!0||Is===!0)&&(Pn=Is===!0?Sm(Y,W,J,Rt,Be):ta(Y,W,J),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,Pn,Ht));let uo=!1,cs=!1,Ls=!1,Te=Pn.getUniforms(),vn=Ht.uniforms;if(_t.useProgram(Pn.program)&&(uo=!0,cs=!0,Ls=!0),Y.id!==O&&(O=Y.id,cs=!0),uo||X!==P){_t.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Te.setValue(G,"projectionMatrix",P.projectionMatrix),Te.setValue(G,"viewMatrix",P.matrixWorldInverse);let un=Te.map.cameraPosition;un!==void 0&&un.setValue(G,It.setFromMatrixPosition(P.matrixWorld)),ue.logarithmicDepthBuffer&&Te.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Te.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),X!==P&&(X=P,cs=!0,Ls=!0)}if(Ht.needsLights&&(Bn.state.sunShadowMap.length>0&&Te.setValue(G,"sunShadowMap",Bn.state.sunShadowMap,ae),Bn.state.directionalShadowMap.length>0&&Te.setValue(G,"directionalShadowMap",Bn.state.directionalShadowMap,ae),Bn.state.spotShadowMap.length>0&&Te.setValue(G,"spotShadowMap",Bn.state.spotShadowMap,ae),Bn.state.pointShadowMap.length>0&&Te.setValue(G,"pointShadowMap",Bn.state.pointShadowMap,ae)),J.isSkinnedMesh){Te.setOptional(G,J,"bindMatrix"),Te.setOptional(G,J,"bindMatrixInverse");let Ve=J.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Te.setValue(G,"boneTexture",Ve.boneTexture,ae))}J.isBatchedMesh&&(Te.setOptional(G,J,"batchingTexture"),Te.setValue(G,"batchingTexture",J._matricesTexture,ae),Te.setOptional(G,J,"batchingIdTexture"),Te.setValue(G,"batchingIdTexture",J._indirectTexture,ae),Te.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&Te.setValue(G,"batchingColorTexture",J._colorsTexture,ae));let fi=Q.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&F.update(J,Q,Pn),(cs||Ht.receiveShadow!==J.receiveShadow)&&(Ht.receiveShadow=J.receiveShadow,Te.setValue(G,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&W.environment!==null&&(vn.envMapIntensity.value=W.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=g1()),cs){if(Te.setValue(G,"toneMappingExposure",_.toneMappingExposure),Ht.needsLights&&Tm(vn,Ls),Et&&Y.fog===!0&&St.refreshFogUniforms(vn,Et),St.refreshMaterialUniforms(vn,Y,ut,Tt,A.state.transmissionRenderTarget[P.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Ve=S,un=0;for(let Si of A.state.lightProbeGridArray)Si.texture!==null&&(Ve.textures[un]=Si.texture,Ve.min[un]=Si.boundingBox.min,Ve.max[un]=Si.boundingBox.max,Ve.resolution[un]=Si.resolution,Ve.intensity[un]=Si.intensity,un++);for(let Si in Ve)Ve[Si].length=un;vn.probesSH.value=Ve.textures,vn.probesMin.value=Ve.min,vn.probesMax.value=Ve.max,vn.probesResolution.value=Ve.resolution,vn.probesIntensity.value=Ve.intensity}Dr.upload(G,Mf(Ht),vn,ae)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Dr.upload(G,Mf(Ht),vn,ae),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Te.setValue(G,"center",J.center),Te.setValue(G,"modelViewMatrix",J.modelViewMatrix),Te.setValue(G,"normalMatrix",J.normalMatrix),Te.setValue(G,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Ve=Y.uniformsGroups;for(let un=0,Si=Ve.length;un<Si;un++){let Tf=Ve[un];Lt.update(Tf,Pn),Lt.bind(Tf,Pn)}}return Pn}function Tm(P,W){P.ambientLightColor.needsUpdate=W,P.sunLights.needsUpdate=W,P.sunLightShadows.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function Am(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,W,Q){let Y=Wt.get(P);Y.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Wt.get(P.texture).__webglTexture=W,Wt.get(P.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let Q=Wt.get(P);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,Q=0){U=P,z=W,D=Q;let Y=null,J=!1,Et=!1;if(P){let Rt=Wt.get(P);if(Rt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(G.FRAMEBUFFER,Rt.__webglFramebuffer),ht.copy(P.viewport),ft.copy(P.scissor),bt=P.scissorTest,_t.viewport(ht),_t.scissor(ft),_t.setScissorTest(bt),O=-1;return}else if(Rt.__webglFramebuffer===void 0)ae.setupRenderTarget(P);else if(Rt.__hasExternalTextures)ae.rebindTextures(P,Wt.get(P.texture).__webglTexture,Wt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ie=P.depthTexture;if(Rt.__boundDepthTexture!==ie){if(ie!==null&&Wt.has(ie)&&(P.width!==ie.image.width||P.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(P)}}let Nt=P.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Et=!0);let Jt=Wt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Jt[W])?Y=Jt[W][Q]:Y=Jt[W],J=!0):P.samples>0&&ae.useMultisampledRTT(P)===!1?Y=Wt.get(P).__webglMultisampledFramebuffer:Array.isArray(Jt)?Y=Jt[Q]:Y=Jt,ht.copy(P.viewport),ft.copy(P.scissor),bt=P.scissorTest}else ht.copy(K).multiplyScalar(ut).round(),ft.copy(H).multiplyScalar(ut).round(),bt=rt;if(Q!==0&&(Y=T),_t.bindFramebuffer(G.FRAMEBUFFER,Y)&&_t.drawBuffers(P,Y),_t.viewport(ht),_t.scissor(ft),_t.setScissorTest(bt),J){let Rt=Wt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,Rt.__webglTexture,Q)}else if(Et){let Rt=W;for(let Nt=0;Nt<P.textures.length;Nt++){let Jt=Wt.get(P.textures[Nt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Nt,Jt.__webglTexture,Q,Rt)}}else if(P!==null&&Q!==0){let Rt=Wt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Rt.__webglTexture,Q)}O=-1};function wf(P){let W=Wt.get(P);return(W.__readFormat!==P.format||W.__readType!==P.type)&&(W.__readFormat=P.format,W.__readType=P.type,W.__formatReadable=ue.textureFormatReadable(P.format),W.__typeReadable=ue.textureTypeReadable(P.type)),W}this.readRenderTargetPixels=function(P,W,Q,Y,J,Et,Vt,Rt=0){if(!(P&&P.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Vt!==void 0&&(Nt=Nt[Vt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Jt=_t.getBoundFramebuffer(G.READ_FRAMEBUFFER);_t.bindFramebuffer(G.READ_FRAMEBUFFER,Nt);try{let ie=P.textures[Rt],_e=ie.format,jt=ie.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Rt);let me=wf(ie);if(me.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-Y&&Q>=0&&Q<=P.height-J&&G.readPixels(W,Q,Y,J,yt.convert(_e),yt.convert(jt),Et)}finally{_t.bindFramebuffer(G.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(P,W,Q,Y,J,Et,Vt,Rt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Vt!==void 0&&(Nt=Nt[Vt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(W>=0&&W<=P.width-Y&&Q>=0&&Q<=P.height-J){let Jt=_t.getBoundFramebuffer(G.READ_FRAMEBUFFER);_t.bindFramebuffer(G.READ_FRAMEBUFFER,Nt);let ie=P.textures[Rt],_e=ie.format,jt=ie.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Rt);let me=wf(ie);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,en),G.bufferData(G.PIXEL_PACK_BUFFER,Et.byteLength,G.STREAM_READ),G.readPixels(W,Q,Y,J,yt.convert(_e),yt.convert(jt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(G.READ_FRAMEBUFFER,Jt);let Be=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Gd(G,Be,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,en),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Et),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(en),G.deleteSync(Be),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,Q=0){let Y=Math.pow(2,-Q),J=Math.floor(P.image.width*Y),Et=Math.floor(P.image.height*Y),Vt=W!==null?W.x:0,Rt=W!==null?W.y:0;ae.setTexture2D(P,0),_t.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Vt,Rt,J,Et),_t.unbindTexture()},this.copyTextureToTexture=function(P,W,Q=null,Y=null,J=0,Et=0){let Vt,Rt,Nt,Jt,ie,_e,jt,me,en,Be=P.isCompressedTexture?P.mipmaps[Et]:P.image;if(Q!==null)Vt=Q.max.x-Q.min.x,Rt=Q.max.y-Q.min.y,Nt=Q.isBox3?Q.max.z-Q.min.z:1,Jt=Q.min.x,ie=Q.min.y,_e=Q.isBox3?Q.min.z:0;else{let Te=Math.pow(2,-J);Vt=Math.floor(P.width*Te),Rt=Math.floor(P.height*Te),P.isDataArrayTexture?Nt=Be.depth:P.isData3DTexture?Nt=Math.floor(Be.depth*Te):Nt=1,Jt=0,ie=0,_e=0}Y!==null?(jt=Y.x,me=Y.y,en=Y.z):(jt=0,me=0,en=0);let Ue=yt.convert(W.format),Cn=yt.convert(W.type),Ht;W.isData3DTexture?(ae.setTexture3D(W,0),Ht=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ae.setTexture2DArray(W,0),Ht=G.TEXTURE_2D_ARRAY):(ae.setTexture2D(W,0),Ht=G.TEXTURE_2D),_t.activeTexture(G.TEXTURE0),_t.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),_t.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),_t.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let Bn=_t.getParameter(G.UNPACK_ROW_LENGTH),Re=_t.getParameter(G.UNPACK_IMAGE_HEIGHT),Is=_t.getParameter(G.UNPACK_SKIP_PIXELS),Pn=_t.getParameter(G.UNPACK_SKIP_ROWS),uo=_t.getParameter(G.UNPACK_SKIP_IMAGES);_t.pixelStorei(G.UNPACK_ROW_LENGTH,Be.width),_t.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Be.height),_t.pixelStorei(G.UNPACK_SKIP_PIXELS,Jt),_t.pixelStorei(G.UNPACK_SKIP_ROWS,ie),_t.pixelStorei(G.UNPACK_SKIP_IMAGES,_e);let cs=P.isDataArrayTexture||P.isData3DTexture,Ls=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let Te=Wt.get(P),vn=Wt.get(W),fi=Wt.get(Te.__renderTarget),Ve=Wt.get(vn.__renderTarget);_t.bindFramebuffer(G.READ_FRAMEBUFFER,fi.__webglFramebuffer),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let un=0;un<Nt;un++)cs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(P).__webglTexture,J,_e+un),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(W).__webglTexture,Et,en+un)),G.blitFramebuffer(Jt,ie,Jt+Vt,ie+Rt,jt,me,jt+Vt,me+Rt,G.DEPTH_BUFFER_BIT,G.NEAREST);_t.bindFramebuffer(G.READ_FRAMEBUFFER,null),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||Wt.has(P)){let Te=Wt.get(P),vn=Wt.get(W);_t.bindFramebuffer(G.READ_FRAMEBUFFER,L),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let fi=0;fi<Nt;fi++)cs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Te.__webglTexture,J,_e+fi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Te.__webglTexture,J),Ls?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,vn.__webglTexture,Et,en+fi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,vn.__webglTexture,Et),J!==0?G.blitFramebuffer(Jt,ie,Jt+Vt,ie+Rt,jt,me,jt+Vt,me+Rt,G.COLOR_BUFFER_BIT,G.NEAREST):Ls?G.copyTexSubImage3D(Ht,Et,jt,me,en+fi,Jt,ie,Vt,Rt):G.copyTexSubImage2D(Ht,Et,jt,me,Jt,ie,Vt,Rt);_t.bindFramebuffer(G.READ_FRAMEBUFFER,null),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ls?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(Ht,Et,jt,me,en,Vt,Rt,Nt,Ue,Cn,Be.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(Ht,Et,jt,me,en,Be.width,Be.height,Nt,Ue,Be.data):G.texSubImage3D(Ht,Et,jt,me,en,Vt,Rt,Nt,Ue,Cn,Be):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Et,jt,me,Vt,Rt,Ue,Cn,Be.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Et,jt,me,Be.width,Be.height,Ue,Be.data):G.texSubImage2D(G.TEXTURE_2D,Et,jt,me,Vt,Rt,Ue,Cn,Be);_t.pixelStorei(G.UNPACK_ROW_LENGTH,Bn),_t.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re),_t.pixelStorei(G.UNPACK_SKIP_PIXELS,Is),_t.pixelStorei(G.UNPACK_SKIP_ROWS,Pn),_t.pixelStorei(G.UNPACK_SKIP_IMAGES,uo),Et===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(Ht),_t.unbindTexture()},this.initRenderTarget=function(P){Wt.get(P).__webglFramebuffer===void 0&&ae.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ae.setTextureCube(P,0):P.isData3DTexture?ae.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ae.setTexture2DArray(P,0):ae.setTexture2D(P,0),_t.unbindTexture()},this.resetState=function(){z=0,D=0,U=null,_t.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Ka=[{id:"neon",name:"Metropol",info:"G\xFCn bat\u0131m\u0131nda \u015Fehir. T\xFCnel, geni\u015F bulvar, rampalar. Dengeli.",theme:"neon",shift:.045,P:[[-250,0,-205],[-60,0,-212],[130,0,-210],[270,2,-195],[345,6,-125],[320,10,-30],[215,12,12],[178,9,90],[250,5,165],[235,2,255],[110,0,280],[10,3,205],[-60,7,105],[-150,8,115],[-200,5,225],[-310,1,245],[-385,0,130],[-375,0,-90],[-335,0,-180]],w:[[0,11],[260,12.5],[360,11],[1560,11],[1650,13],[2120,13],[2210,11]],tunnel:[1890,2060],alt:{a:392,b:712,o:31,w:5.6,ease:88},ramps:[{s:205,l:17,d:-5.5,w:4,h:2.3},{s:548,l:15,d:31,w:4.2,h:2.3,alt:1},{s:1262,l:15,d:4.5,w:4.2,h:2.1},{s:1745,l:19,d:0,w:4.6,h:2.9}],solids:[{k:"blok",s:905,d:0,w:1.4,l:3.2},{k:"blok",s:1090,d:-6.6,w:1.4,l:3.2},{k:"varil",s:1480,d:3},{k:"varil",s:1484,d:-4}],hazards:[],rows:[120,330,820,985,1160,1400,1600,1850,2085,2290]},{id:"sahil",name:"Coastal Run",info:"A\xE7\u0131k havada sahil yolu. Uzun d\xFCzl\xFCkler, k\xF6pr\xFCler. Y\u0131k\u0131k k\xF6pr\xFC kestirme ama riskli.",theme:"sahil",shift:.03,P:[[-430,4,-250],[-200,4,-262],[60,4,-258],[300,5,-250],[440,8,-190],[470,14,-60],[410,20,50],[300,24,85],[215,21,160],[250,14,260],[170,9,335],[20,7,330],[-120,8,262],[-190,12,150],[-290,14,95],[-400,11,150],[-500,7,120],[-545,5,0],[-530,4,-150]],w:[[0,12.5],[640,12.5],[760,10],[1160,10],[1300,12],[1800,12],[1900,10.5],[2400,10.5],[2520,12.5]],bridges:[[300,560],[1470,1700]],alt:{a:1890,b:2215,o:-36,w:6,ease:92,gap:[2052,2102]},ramps:[{s:2033,l:19,d:-36,w:5.6,h:1.9,alt:1},{s:455,l:19,d:6.5,w:4.6,h:2.8},{s:1610,l:18,d:-5,w:4.6,h:2.7}],solids:[{k:"blok",s:880,d:5.2,w:1.3,l:3},{k:"blok",s:1250,d:-4,w:1.3,l:3}],hazards:[{k:"yag",s:1075,d:-3.5,r:4},{k:"yag",s:2440,d:4,r:4.2}],rows:[140,360,700,960,1330,1520,1800,1985,2330,2560]},{id:"sanayi",name:"Industrial Zone",info:"Kapal\u0131 havada liman ve fabrikalar. Dar ge\xE7itler, alevler, variller. Kestirme \xE7ok, hata affetmez.",theme:"sanayi",shift:.04,P:[[-190,0,-190],[-40,0,-196],[110,0,-190],[205,1,-150],[222,3,-55],[150,5,5],[60,5,20],[25,4,90],[95,2,140],[205,1,165],[215,0,255],[110,0,295],[-30,0,285],[-115,2,225],[-130,4,130],[-205,4,75],[-300,2,95],[-355,0,20],[-335,0,-95],[-280,0,-170]],w:[[0,10.5],[210,10.5],[290,9],[520,9],[600,10],[700,8.2],[830,8.2],[920,10],[1180,10],[1260,9.2],[1420,9.2],[1500,9.6],[1750,10.5]],alt:{a:948,b:1238,o:28,w:5.4,ease:76},ramps:[{s:150,l:15,d:5,w:3.8,h:2.2},{s:1085,l:15,d:28,w:4.4,h:2.3,alt:1},{s:1585,l:17,d:-4,w:4.2,h:2.6}],solids:[{k:"konteyner",s:372,d:-5.4,w:1.4,l:6.2},{k:"konteyner",s:462,d:5.4,w:1.4,l:6.2},{k:"konteyner",s:1375,d:-5.4,w:1.4,l:6.2},{k:"varil",s:655,d:3},{k:"varil",s:660,d:-3.6},{k:"varil",s:1010,d:0},{k:"varil",s:1160,d:-5},{k:"varil",s:1164,d:5},{k:"varil",s:1700,d:0},{k:"varil",s:1703,d:4.5},{k:"blok",s:1505,d:3.5,w:1.4,l:3}],hazards:[{k:"alev",s:765,d:-3.6,r:3.1,t:0},{k:"alev",s:800,d:3.6,r:3.1,t:2.1},{k:"alev",s:1120,d:3.5,r:3.6,t:1},{k:"yag",s:565,d:-2.5,r:3.8},{k:"yag",s:1460,d:2.5,r:3.6}],rows:[105,300,540,720,880,1055,1290,1440,1650,1790]}],Ot=null,Se=0,ce=0,Ae=2,qe,Vn,Xe,_n,Mn,Ze,dc,Pe,Hn,Eu=-1,Ts=s=>(s%ce+ce)%ce,b1=(s,t)=>{if(t<s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<s[e][0]){let n=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return s[e-1][1]+(s[e][1]-s[e-1][1])*n*n*(3-2*n)}return s[s.length-1][1]},wp=s=>(s=s<0?0:s>1?1:s,s*s*s*(s*(s*6-15)+10)),$e=s=>{let t=Ot.alt;return!t||s<t.a||s>t.b?NaN:t.o*wp((s-t.a)/t.ease)*wp((t.b-s)/t.ease)};function Fr(s){if(s=Ka[s]?s:0,s===Eu)return Ot;Eu=s,Ot=Ka[s];let t=new Ma(Ot.P.map(i=>new q(i[0],i[1],i[2])),!0,"centripetal");t.arcLengthDivisions=4e3,Se=t.getLength(),ce=Math.floor(Se/2),Ae=Se/ce;let e=()=>new Float32Array(ce);qe=e(),Vn=e(),Xe=e(),_n=e(),Mn=e(),Ze=e(),dc=e(),Pe=e(),Hn=e();for(let i=0;i<ce;i++){let r=t.getPointAt((i/ce+Ot.shift)%1);qe[i]=r.x,Vn[i]=r.y,Xe[i]=r.z}for(let i=0;i<ce;i++){let r=Ts(i-1),a=Ts(i+1),l=qe[a]-qe[r],o=Xe[a]-Xe[r],c=Math.hypot(l,o);_n[i]=l/c,Mn[i]=o/c,dc[i]=(Vn[a]-Vn[r])/(2*Ae),Pe[i]=b1(Ot.w,i*Ae),Hn[i]=$e(i*Ae)}let n=e();for(let i=0;i<ce;i++){let r=Ts(i-2),a=Ts(i+2);n[i]=(_n[r]*Mn[a]-Mn[r]*_n[a])/(4*Ae)}for(let i=0;i<ce;i++){let r=0;for(let a=-4;a<=4;a++)r+=n[Ts(i+a)];Ze[i]=r/9}return Ot}var Tp=()=>Eu,ye=s=>Math.floor(cn(s)/Ae)%ce,cn=s=>(s%Se+Se)%Se;function _i(s,t,e){e=e||{};let n=cn(s)/Ae,i=Math.floor(n)%ce,r=n-Math.floor(n),a=Pe[i]+(Pe[(i+1)%ce]-Pe[i])*r,l=$e(cn(s));if(e.lo=-a,e.hi=a,e.alt=0,e.split=!1,l===l){let o=Ot.alt.w,c=l-o,h=l+o;if(c<=a&&h>=-a)e.lo=Math.min(-a,c),e.hi=Math.max(a,h);else{e.split=!0;let f=l>0?(a+c)/2:(-a+h)/2;(l>0?t>f:t<f)&&(e.lo=c,e.hi=h,e.alt=1)}}return e}var x1=(s,t,e)=>{let n=cn(t-s.s);return n<=s.l&&Math.abs(e-s.d)<=s.w?n/s.l:-1};function As(s,t,e){for(let i of Ot.ramps){let r=x1(i,s,t);if(r>=0)return e+i.h*r*r*(1.55-.55*r)}let n=Ot.alt&&Ot.alt.gap;return n&&s>n[0]&&s<n[1]&&_i(s,t).alt?e-60:e}function Xt(s,t,e){e=e||{},s=cn(s);let n=s/Ae,i=Math.floor(n)%ce,r=(i+1)%ce,a=n-Math.floor(n),l=qe[i]+(qe[r]-qe[i])*a,o=Xe[i]+(Xe[r]-Xe[i])*a,c=_n[i]+(_n[r]-_n[i])*a,h=Mn[i]+(Mn[r]-Mn[i])*a,f=Math.hypot(c,h);return c/=f,h/=f,e.y=Vn[i]+(Vn[r]-Vn[i])*a,e.tx=c,e.tz=h,e.x=l-h*(t||0),e.z=o+c*(t||0),e.h=Math.atan2(c,h),e.k=Ze[i],e.sl=dc[i],e}function ja(s,t,e,n){let i=0,r=1e18;if(e<0)for(let M=0;M<ce;M++){let S=(qe[M]-s)**2+(Xe[M]-t)**2;S<r&&(r=S,i=M)}else for(let M=-16;M<=16;M++){let S=Ts(e+M),E=(qe[S]-s)**2+(Xe[S]-t)**2;E<r&&(r=E,i=S)}let a=s-qe[i],l=t-Xe[i],o=a*_n[i]+l*Mn[i],c=-a*Mn[i]+l*_n[i],h=1/Math.max(.3,1-Ze[i]*c),f=o*h;n.i=i,n.s=cn(i*Ae+f);let u=f>0?Ts(i+1):Ts(i-1),d=Math.min(1,Math.abs(f)/Ae),p=_n[i]+(_n[u]-_n[i])*d,x=Mn[i]+(Mn[u]-Mn[i])*d,b=Math.hypot(p,x);p/=b,x/=b;let m=qe[i]+(qe[u]-qe[i])*d,v=Xe[i]+(Xe[u]-Xe[i])*d;return n.d=-(s-m)*x+(t-v)*p,n.y=Vn[i]+(Vn[u]-Vn[i])*d,n.tx=p,n.tz=x,n.k=Ze[i],n.sl=dc[i],n}function En(s,t){let e=1e18,n=0;for(let r=0;r<ce;r+=2){let a=(qe[r]-s)**2+(Xe[r]-t)**2;a<e&&(e=a,n=r)}let i=Math.sqrt(e)-Pe[n];if(Ot.alt)for(let r=Math.floor(Ot.alt.a/Ae);r<Ot.alt.b/Ae;r+=2){let a=Hn[r];if(a!==a)continue;let l=Math.hypot(qe[r]-Mn[r]*a-s,Xe[r]+_n[r]*a-t)-Ot.alt.w;l<i&&(i=l)}return i}Fr(0);var Ke=[{id:"kor",name:"Kor GT",tag:"Dengeli",top:63,acc:25,grip:49,mass:1,hp:180,turn:9,dr:1,xp:0},{id:"boz",name:"Bozk\u0131r V8",tag:"H\u0131zl\u0131 kalk\u0131\u015F",top:62.5,acc:30,grip:44,mass:1.2,hp:198,turn:7.6,dr:1.25,xp:0},{id:"kale",name:"Kale 4x4",tag:"Dayan\u0131kl\u0131",top:61,acc:25,grip:55,mass:1.6,hp:261,turn:7.2,dr:.85,xp:0},{id:"sim",name:"Simge R",tag:"H\u0131zl\u0131 ve k\u0131r\u0131lgan",top:65.5,acc:24,grip:50,mass:.85,hp:148,turn:10,dr:.9,xp:0},{id:"cita",name:"\xC7\u0131ta RS",tag:"Viraj ustas\u0131",top:61,acc:29,grip:55,mass:.8,hp:158,turn:11.5,dr:1,xp:2500},{id:"tul",name:"Tulpar",tag:"Drift ustas\u0131",top:63.5,acc:26,grip:46,mass:1,hp:176,turn:9.6,dr:1.6,xp:6e3},{id:"bal",name:"Balaban",tag:"Tank gibi",top:61.5,acc:23,grip:44,mass:2,hp:324,turn:6.6,dr:.75,xp:11e3},{id:"met",name:"Meteor LM",tag:"En h\u0131zl\u0131",top:67,acc:23.5,grip:52,mass:.75,hp:126,turn:10.5,dr:.8,xp:18e3},{id:"vol",name:"Volta E",tag:"An\u0131nda tork",top:62,acc:33,grip:49,mass:1.25,hp:180,turn:9,dr:.9,xp:4e3},{id:"vez",name:"Vezir",tag:"A\u011F\u0131r ve dengeli",top:63,acc:25,grip:50,mass:1.35,hp:216,turn:7.8,dr:1.05,xp:0},{id:"fin",name:"F\u0131nd\u0131k",tag:"Minik ve \xE7evik",top:59.5,acc:31,grip:58,mass:.6,hp:133,turn:13,dr:1.1,xp:1200},{id:"sal",name:"Saltanat",tag:"Uzun ve heybetli",top:62,acc:24,grip:46,mass:1.8,hp:288,turn:6.8,dr:1.35,xp:9e3}],ei={gudum:{name:"G\xFCd\xFCm",col:"#f2503f"},dalga:{name:"Dalga",col:"#a878e8"},atis:{name:"At\u0131\u015F",col:"#f0a83c"},simsek:{name:"\u015Eim\u015Fek",col:"#4f9be8"},mayin:{name:"May\u0131n",col:"#e85fae"},nitro:{name:"Nitro",col:"#5fd487"},kalkan:{name:"Kalkan",col:"#6fd3e6"},tamir:{name:"Tamir",col:"#f3f6ff"}},Ks=Object.keys(ei),Sn=["#a3161c","#12427e","#c98a12","#1f5b3a","#d5d8da","#b8450f","#3f2c66","#15606b","#7d7f83","#6d7a1f","#16181c","#7a5230"],Rp=["Orijinal","Spor","Be\u015F kol","Aero"],$a=[["Kapal\u0131",null],["Ara\xE7 rengi","oto"],["Buz","#5fe6ff"],["K\u0131rm\u0131z\u0131","#ff3a2a"],["Ye\u015Fil","#7fe04a"],["Turuncu","#ff8a2a"],["Mor","#8f6bff"]],Cp=["D\xFCz","Yar\u0131\u015F \u015Feridi","\u0130ki renk","\xC7apraz","Petek","Y\u0131rt\u0131k"],mc=[["Ye\u015Fil","#46ff86"],["Mavi","#3da2ff"],["Alev","#ff8a2a"],["Pembe","#ff4fc0"]],v1=["Poyraz","\u015Eahin","Lodos","Tufan","Bora","Kaya","Demir","Ate\u015F","Y\u0131ld\u0131z","Karan","Efe","Alaz"],Ap=["gudum","gudum","gudum","atis","atis","atis","dalga","dalga","mayin","mayin","mayin","nitro","nitro","kalkan","kalkan","tamir","tamir","simsek"],Qe=(s,t,e)=>s<t?t:s>e?e:s,Ya=(s,t)=>s+Math.random()*(t-s),hn=(s,t)=>{let e=cn(s-t);return e>Se/2?e-Se:e},Ja=s=>Math.atan2(Math.sin(s),Math.cos(s)),Pp=()=>Ap[Math.random()*Ap.length|0],Ru=27;function Ip(){let s=[],t=(e,n,i)=>{let r=Xt(e,n);s.push({s:e,d:n,x:r.x,y:r.y+(i||0),z:r.z,type:Pp(),cd:0})};for(let e of Ot.rows){let n=Pe[ye(e)]-3.6,i=$e(e);for(let r=0;r<4;r++)t(e,-n+r*n*2/3);i===i&&Math.abs(i)>16&&t(e,i)}for(let e of Ot.ramps)t(cn(e.s+e.l+16),e.alt?$e(cn(e.s+e.l+16)):e.d,3.6);return s}var Ep={kolay:{corner:.7,cap:.87,react:.34,noise:2.2,fire:2.8,boost:.25,drift:0,alt:.15,dodge:.12,smart:.3},orta:{corner:.81,cap:.955,react:.18,noise:.8,fire:1.4,boost:.7,drift:.22,alt:.4,dodge:.5,smart:.7},zor:{corner:.9,cap:1.01,react:.09,noise:.2,fire:.6,boost:1,drift:.6,alt:.6,dodge:.85,smart:1}},Za=class{constructor(t,{bots:e=8,diff:n="orta",laps:i=3,track:r=0}={}){Fr(r),this.track=r,this.laps=i,this.diff=Ep[n]||Ep.orta,this.t=-4.2,this.over=!1,this.ev=[],this.shots=[],this.mines=[],this.domes=[],this.waves=[],this.nid=1,this.cars=[],this.firstDone=0,this.stat={};let a=new Set(t.map(f=>f.col)),l=Sn.map((f,u)=>u).filter(f=>!a.has(f)),o=[...v1].sort(()=>Math.random()-.5),c=f=>Math.random()*f|0,h=[];for(let f=0;f<e;f++)h.push({id:"b"+f,name:o[f%12],car:c(12),col:l.length?l.splice(c(l.length),1)[0]:f%12,rim:c(4),neon:0,kap:Math.random()<.55?0:c(6),nit:c(4),bot:!0});if([...h,...t].forEach((f,u)=>{let d=Ke[f.car]||Ke[0],p=Se-10-u*7,x=u%2?4.2:-4.2,b=Xt(p,x);this.cars.push({n:u,id:f.id,name:f.name,car:f.car,col:f.col,rim:f.rim|0,neon:f.neon|0,kap:f.kap|0,nit:f.nit|0,bot:!!f.bot,human:!f.bot,spec:d,x:b.x,y:b.y,z:b.z,ry:b.y,h:b.h,v:0,vl:0,yaw:0,s:p,d:x,i:-1,lap:-1,hp:d.hp,slots:[],in:{st:0,g:0,b:0,n:0},nitro:0,shield:0,shHp:0,shock:0,spin:0,dead:0,ghost:0,air:!1,airT:0,vy:0,sus:0,susV:0,pitch:0,roll:0,stuck:0,done:0,pos:u+1,wrecks:0,kills:0,lapT:0,best:0,axl:0,warn:0,warnD:0,lastHit:null,boost:25,bo:!1,drift:0,dd:0,dT:0,dP:0,oil:0,cd:0,lockT:0,lock:-1,mineD:99,pts:0,rel:{},hz:0,tg:x,tgT:0,fireT:Ya(2,6),jink:0,sti:0,seen:{},alt:!1,altL:-9,skill:Ya(.985,1.015),st:{nm:0,air:0,drift:0,hits:0}})}),this.pads=Ip(),this.solids=Ot.solids.map(f=>{let u=Xt(f.s,f.d);return{...f,x:u.x,y:u.y,z:u.z,h:u.h,off:0}}),this.hz=Ot.hazards.map(f=>{let u=Xt(f.s,f.d);return{...f,x:u.x,y:u.y,z:u.z,on:f.k!=="alev"}}),this.KA=new Float32Array(ce),Ot.alt)for(let f=Math.floor(Ot.alt.a/Ae)+4;f<Ot.alt.b/Ae-4;f++){let u=b=>Xt(f*Ae+b,$e(f*Ae+b)||0),d=u(-6),p=u(0),x=u(6);this.KA[f]=-Ja(Math.atan2(x.x-p.x,x.z-p.z)-Math.atan2(p.x-d.x,p.z-d.z))/Math.max(3,(Math.hypot(x.x-p.x,x.z-p.z)+Math.hypot(p.x-d.x,p.z-d.z))/2)}this.rank()}prog(t){return t.lap*Se+t.s}car(t){return this.cars.find(e=>e.id===t)}emit(t,e){this.ev.push(Object.assign({t},e))}gain(t,e,n){t.done||(t.boost=Math.min(100,t.boost+e),t.pts+=n|0)}rank(){let t=[...this.cars].sort((e,n)=>e.done&&n.done?e.done-n.done:e.done?-1:n.done?1:this.prog(n)-this.prog(e));t.forEach((e,n)=>e.pos=n+1),this.order=t}cycle(t){t.slots.length>1&&(t.slots.push(t.slots.shift()),t.lockT=0,this.emit("cyc",{c:t.n}))}hurt(t,e,n,i,r){if(t.dead||t.ghost>0||t.done||t.shield>0&&(t.shHp-=e,this.t-(t.blk||-9)>.12&&this.emit("block",{c:t.n,x:t.x,y:t.y,z:t.z}),t.blk=this.t,t.shHp>0||(t.shield=0,e=-t.shHp,this.emit("sbreak",{c:t.n,x:t.x,y:t.y,z:t.z}),e<3)))return!1;t.hp-=e,n&&(t.lastHit=n);let a=r||"carpma",l=this.stat[a]=this.stat[a]||{n:0,d:0,k:0};return l.n++,l.d+=e,this.emit("hit",{c:t.n,x:t.x,y:t.y+1,z:t.z,p:i||1,o:n&&n!==t?n.n:-1}),n&&n!==t&&(n.st.hits++,this.gain(n,3,Math.round(e)*2)),t.hp<=0&&(t.hp=0,l.k++,this.wreck(t,n)),!0}wreck(t,e){let n=t.v*.9;t.dead=2.3,t.wrecks++,t.v*=.3,t.nitro=0,t.shield=0,t.drift=0,t.bo=!1,this.emit("boom",{c:t.n,x:t.x,y:t.y+1,z:t.z,vx:Math.sin(t.h)*n,vz:Math.cos(t.h)*n}),e&&e!==t&&(e.kills++,this.gain(e,20,300),this.emit("kill",{c:e.n,o:t.n}))}blast(t,e,n,i,r,a,l,o){for(let c of this.cars){if(c.dead||Math.abs(c.y-e)>4)continue;let h=c.x-t,f=c.z-n,u=Math.hypot(h,f);if(u>i)continue;let d=1-.6*u/i;this.hurt(c,r*d,a===c?null:a,1.6*d,l)&&!c.dead&&(this.shove(c,h/(u||1),f/(u||1),o*d/c.spec.mass),c.v*=1-.4*d,c.spin=Math.max(c.spin,.75*d),c.yaw+=(Math.random()<.5?2.6:-2.6)*d,!c.air&&d>.5&&(c.air=!0,c.airT=0,c.hop=1,c.vy=5.5*d/Math.sqrt(c.spec.mass),c.y+=.05))}for(let c of this.solids)c.k==="varil"&&!c.off&&Math.hypot(c.x-t,c.z-n)<i+1.8&&this.barrel(c,a)}barrel(t,e){t.off||(t.off=14,this.emit("burst",{x:t.x,y:t.y+1,z:t.z,k:"varil"}),this.blast(t.x,t.y,t.z,7.5,26,e,"varil",16))}use(t,e){if(this.t<0||t.dead||t.done||t.cd>0||!t.slots.length)return!1;let n=t.slots[0],i=Math.sin(t.h),r=Math.cos(t.h),a=n.t,l=!1;if(t.cd=a==="atis"?.17:.32,a==="gudum"){let o=null;if(!e)t.lock>=0&&t.lockT>.5&&(o=this.cars[t.lock]);else{let c=110;for(let h of this.cars){if(h===t||h.dead||h.done)continue;let f=hn(t.s,h.s);f>2&&f<c&&(c=f,o=h)}}this.shots.push({id:this.nid++,k:a,own:t,tgt:o,dir:e?-1:1,s:cn(t.s+(e?-3:3)),d:t.d,vd:0,sp:e?48:Math.max(86,t.v+30),life:e?3:5,x:t.x,y:t.y+1,z:t.z})}else if(a==="atis"){let o=e?-1:1;this.shots.push({id:this.nid++,k:a,own:t,x:t.x+i*3*o,y:t.y+.8,z:t.z+r*3*o,vx:i*(o*115+t.v*.6),vz:r*(o*115+t.v*.6),i:t.i,life:1.5}),n.n--,l=n.n>0}else if(a==="dalga")this.waves.push({c:t,r:1,hit:new Set([t])}),this.emit("wave",{c:t.n,x:t.x,y:t.y,z:t.z});else if(a==="simsek"){let o=new Set,c=this.order.find(d=>!d.done&&d!==t)||t,h=this.prog(c)>this.prog(t)?cn(c.s+64+c.v*.75):cn(t.s-26),f=Pe[ye(h)];[-.62,0,.62].forEach((d,p)=>{let x=cn(h+(p%2?15:0)),b=Xt(x,d*f);this.domes.push({id:this.nid++,own:t,s:x,d:d*f,x:b.x,y:b.y,z:b.z,life:4.6,arm:.65,hit:o})});let u=Xt(h,0);this.emit("storm",{c:t.n,x:u.x,y:u.y,z:u.z})}else if(a==="mayin"){let o=cn(t.s+(e?-5.5:46)),c=_i(o,t.d),h=Qe(t.d,c.lo+1.5,c.hi-1.5),f=Xt(o,h);this.mines.push({id:this.nid++,own:t,s:o,d:h,x:f.x,y:f.y,z:f.z,life:40,arm:.45}),this.mines.length>24&&this.mines.shift()}else a==="nitro"?(t.nitro=2,t.v+=9):a==="kalkan"?(t.shield=6.5,t.shHp=60):a==="tamir"&&(t.hp=Math.min(t.spec.hp,t.hp+t.spec.hp*.55),t.shock=0);return this.emit("use",{c:t.n,k:a,x:t.x,y:t.y,z:t.z,b:e?1:0}),l||(t.slots.shift(),t.lockT=0),!0}shove(t,e,n,i){let r=Math.sin(t.h),a=Math.cos(t.h);t.v+=(e*r+n*a)*i,t.vl+=(-e*a+n*r)*i}bot(t,e){let n=t.in,i=this.diff,r=t.spec,a=Ot.alt;t.tgT-=e,t.jink-=e,a&&t.altL!==t.lap&&hn(a.a,t.s)<45&&hn(a.a,t.s)>0&&(t.altL=t.lap,t.alt=Math.random()<i.alt*(a.gap?t.hp>r.hp*.35?.8:.4:1)),a&&(t.s>a.b||t.s<a.a-60)&&(t.alt=!1);let l=11+t.v*.42,o=cn(t.s+l),c=S=>{let E=$e(S);if(t.alt&&E===E)return E;let A=Pe[ye(S)]-2.2;return Qe(Ze[ye(S+22)]*270,-A,A)};if(t.tgT<=0){t.tgT=i.react*Ya(.8,1.3);let S=_i(o,t.alt?$e(o)||t.d:Qe(t.d,-Pe[ye(o)],Pe[ye(o)])),E=S.lo+2.2,A=S.hi-2.2,g=c(o),y=1e9,w=t.tg;for(let R=0;R<=10;R++){let I=E+(A-E)*R/10,T=Math.abs(I-g)*(t.alt?.9:.24)+Math.abs(I-t.d)*.16;for(let L of this.solids){if(L.off)continue;let N=hn(L.s,t.s);N>-2&&N<100&&Math.abs(I-L.d)<(L.w||1)+1.9&&(T+=(L.k==="varil"?16:44)*(1.05-N/110))}for(let L of this.hz){let N=hn(L.s,t.s);N>0&&N<75&&Math.abs(I-L.d)<L.r+.8&&(T+=(L.k==="alev"?11:6)*i.smart)}for(let L of this.mines){let N=hn(L.s,t.s);N>0&&N<70&&Math.abs(I-L.d)<3.6&&this.see(t,L)&&(T+=18)}for(let L of this.domes){let N=hn(L.s,t.s);N>0&&N<95&&L.own!==t&&Math.abs(I-L.d)<5.2&&this.see(t,L)&&(T+=20)}for(let L of Ot.ramps){let N=hn(L.s+L.l,t.s);if(N>0&&N<90&&!L.alt){let z=Math.abs(I-L.d);z>L.w-1.3&&z<L.w+1.5?T+=9:z<L.w-1.3&&(T-=2.2*i.smart)}}for(let L of this.cars){if(L===t||L.dead||Math.abs(L.d-t.d)>14)continue;let N=hn(L.s,t.s);N>2&&N<20?Math.abs(I-L.d)<2.5&&(T+=L.v<t.v+2?10*(1-N/24):-1.2*i.smart):Math.abs(N)<4.5&&(L.d-t.d)*(I-L.d)>0&&(T+=7)}if(t.slots.length<3)for(let L of this.pads){if(L.cd>0||L.y-Xt(L.s,0).y>2)continue;let N=hn(L.s,t.s);N>9&&N<105&&Math.abs(I-L.d)<1.4&&(T-=5.5*(1.1-N/120))}T<y&&(y=T,w=I)}t.tg=w+Ya(-1,1)*i.noise;let _=this.shots.find(R=>R.tgt===t&&Math.abs(hn(R.s,t.s))<30);_&&!t.seen["s"+_.id]&&(t.seen["s"+_.id]=1,Math.random()<i.dodge&&!this.useKind(t,["kalkan","dalga"])&&(t.jink=.62,t.jd=t.d>0?-1:1))}let h=_i(o,t.alt&&$e(o)||t.tg),f=Qe(t.alt&&$e(o)===$e(o)?$e(o)+Qe(t.tg-$e(o),-2,2):t.tg,h.lo+1.9,h.hi-1.9),u=Xt(o,f),d=t.dd?0:Math.atan2(t.vl,Math.max(8,t.v)),p=Ja(Math.atan2(u.x-t.x,u.z-t.z)-t.h+d),x=t.alt&&$e(t.s)===$e(t.s)?this.KA[ye(t.s+t.v*.12)]:Ze[ye(t.s+t.v*.12)];n.st=Qe(-p*(t.dd?3.3:Math.max(2.4,2.3/l*t.v*t.v/r.grip*1.25))-(t.dd?0:(t.yaw-x*t.v)*.12),-1,1),t.jink>0&&(n.st=t.jd);let b=r.top*i.cap*t.skill+(t.bo||t.nitro>0?30:0),m=r.grip*i.corner;for(let S=0;S<110;S+=8){let E=cn(t.s+S),A=ye(E),g=Math.abs(t.alt&&$e(E)===$e(E)?this.KA[A]:Ze[A]);g>.002&&(b=Math.min(b,Math.sqrt(m/g+48*S)))}t.alt&&a&&a.gap&&hn(a.gap[0],t.s)>0&&hn(a.gap[0],t.s)<75&&(b=99);let v=Math.abs(Ze[ye(t.s+12)]);n.g=t.v<b?1:0,n.b=t.v>b+4?1:0,t.bdr=!1,v>.0135&&t.v>36&&i.drift&&!t.alt&&(t.wd!==ye(t.s/60)&&(t.wd=ye(t.s/60),t.wdr=Math.random()<i.drift),t.wdr&&Math.abs(n.st)>.45&&n.st*Ze[ye(t.s+12)]>0&&(n.b=1,n.g=1,t.bdr=!0));let M=!0;for(let S=0;S<100;S+=14)Math.abs(Ze[ye(t.s+S)])>.0065&&(M=!1);n.n=t.boost>(t.bo?2:40)&&(M||t.alt&&a.gap&&t.s<a.gap[0]&&t.s>a.gap[0]-90&&t.v<50)&&!t.air&&Math.sin(this.t*.2+t.n*2.1)<i.boost*2-1?1:0,t.fireT-=e,t.fireT<=0&&t.slots.length&&this.t>3.5&&(t.fireT=Ya(.7,1.3)*i.fire,this.botFire(t))}see(t,e){let n="o"+e.id;return t.seen[n]===void 0&&(t.seen[n]=Math.random()<.25+.75*this.diff.dodge),t.seen[n]}useKind(t,e){for(let n=0;n<t.slots.length;n++)if(e.includes(t.slots[n].t)){for(;!e.includes(t.slots[0].t);)t.slots.push(t.slots.shift());return this.use(t)}return!1}botFire(t){let e=this.diff,n=999,i=999,r=0,a=!1,l=!1;for(let h of this.cars){if(h===t||h.dead||h.done||h.ghost>0)continue;let f=hn(h.s,t.s),u=Math.hypot(h.x-t.x,h.z-t.z);f>0?n=Math.min(n,f):(i=Math.min(i,-f),-f<40&&Math.abs(h.d-t.d)<2.6&&(l=!0)),u<13&&r++,f>4&&f<62&&Math.abs(Ja(Math.atan2(h.x-t.x,h.z-t.z)-t.h))*u<(e.smart>.6?1.7:3)&&(a=!0)}let o=this.shots.some(h=>h.tgt===t),c=t.slots.length;for(let h=0;h<c;h++){let f=t.slots[0].t,u=!1,d=!1;if(f==="gudum")if(n<170){if(t.lockT>.55||e.smart<.5&&n<70)u=!0;else if(n<150&&t.lock>=0){t.fireT=.2;return}}else i<60&&(u=!0,d=!0);else f==="atis"?a?(u=!0,t.fireT=.2):l&&i<30&&e.smart>.6?(u=d=!0,t.fireT=.25):n<70&&e.smart>.6&&(t.fireT=Math.min(t.fireT,.15)):f==="dalga"?u=r>(e.smart>.8&&c<3?1:0)||o:f==="mayin"?(u=i<(l?55:28),d=!0):f==="nitro"?u=Math.abs(Ze[ye(t.s+20)])<.005&&Math.abs(Ze[ye(t.s+70)])<.009&&!t.air:f==="kalkan"?u=o||e.smart>.6&&r>2:f==="tamir"?u=t.hp<t.spec.hp*(e.smart>.6?.5:.75):f==="simsek"&&(u=t.pos>1||i<50);if(u){this.use(t,d);return}c>1&&t.slots.push(t.slots.shift())}c===3&&Math.random()<.18*(1.4-e.smart)&&this.use(t,t.slots[0].t==="mayin")}move(t,e,n){let i=t.spec,r=t.in,a=t.oil>0;{let T=r.st,L=T-t.sti,N=T*t.sti<0?15:Math.abs(T)<Math.abs(t.sti)?11:7.5-Math.max(0,t.v)*.035;t.sti+=Qe(L,-N*e,N*e)}let l=t.sti,o=i.top,c=t.v;t.done&&(o*=.6),t.shock>0&&(o*=.5),t.slip=0;for(let T of this.cars)if(T!==t&&!T.dead){let L=hn(T.s,t.s);L>4&&L<26&&Math.abs(T.d-t.d)<1.9&&(t.slip=1)}t.slip&&(o*=1.04,t.boost=Math.min(100,t.boost+4*e)),t.bo=!!r.n&&t.boost>0&&t.v>4&&!t.done&&t.shock<=0,t.bo&&(t.boost=Math.max(0,t.boost-27*e),o*=1.17),t.nitro>0&&(o*=1.33);let h=t.spin>0?.3:1,f=Math.abs(t.v),u=t.nitro>0||t.bo?1:r.g*h,d=r.b&&Math.abs(r.st)>.25&&t.v>17&&!t.air&&t.spin<=0&&!(t.bot||t.away||t.done)||t.bdr&&r.b&&t.v>17&&!t.air&&t.spin<=0&&Math.abs(r.st)>.25;if(!t.dd&&d&&(t.dd=Math.sign(r.st),t.dT=0,t.dP=0),t.dd&&(!r.b||t.v<13||t.spin>0||t.air&&t.airT>.25)){if(t.dT>.5){let T=Math.round(t.dP*4);this.gain(t,0,T),t.st.drift+=t.dT,t.v+=Math.min(5,Math.abs(t.vl)*.35),this.emit("drift",{c:t.n,n:T})}t.dd=0}t.drift+=((t.dd?1:0)-t.drift)*Math.min(1,e*8);let p=Math.atan2(t.vl,Math.max(6,f));if(t.dd&&!t.air){t.dT+=e;let T=Math.min(1,Math.abs(p)/.34)*Math.min(1.1,t.v/50)*i.dr;t.dP+=T*25*e,t.boost=Math.min(100,t.boost+T*25*e);let L=t.dT>2?2:t.dT>.9?1:0;L>(t.dK||0)&&this.emit("dtier",{c:t.n,n:L}),t.dK=L}else t.dK=0;t.air?(t.nitro>0||t.bo)&&(t.v+=4*e):(u>0&&t.v<o&&(t.v+=i.acc*(t.nitro>0?1.7:t.bo?1.45:1)*u*(t.dd?.75:1)*Math.max(.05,1-Math.pow(Math.max(0,t.v)/o,2.2))*e),r.b&&!t.dd?t.v-=(t.v>0?44:17)*(a?.35:1)*e:t.dd?t.v-=5.5*e:!r.g&&!t.bo&&(t.v-=7*e),t.v-=Math.sign(t.v)*Math.abs(t.vl)*.22*e),t.v>o&&(t.v-=(t.v-o)*1.5*e),t.v=Math.max(r.b&&!r.g?-13:t.v<0?Math.min(0,t.v+22*e):0,t.v),t.axl+=((t.v-c)/e-t.axl)*Math.min(1,e*9);let x=i.grip*(a?.42:1)*(t.spin>0?.55:1)*(r.b&&!t.dd?.86:1);if(t.air){let T=l*.42;t.yaw+=(T-t.yaw)*Math.min(1,e*2.5),t.vl+=l*7*e;let L=-t.yaw*e-(t._e&&t._e.alt?this.KA[t.i]:t.k/Math.max(.4,1-t.k*t.d))*t.v*.92*e;t.h+=L,t.vl-=t.v*t.yaw*e}else if(t.dd){let T=Math.hypot(t.v,t.vl),L=l*t.dd,N=x*Math.max(.1,.6+.44*L),z=Math.atan2(-t.vl,Math.max(3,t.v)),D=t.dd*(.31+.17*L),U=(D-z)*(1-Math.exp(-e*i.turn*.52));z+=U,t.yaw=t.dd*N/Math.max(9,T)+U/e,t.h-=t.yaw*e,t.v=T*Math.cos(z),t.vl=-T*Math.sin(z)}else{let T=l;if(t.human&&!t.away&&t.v>12&&t.spin<=0){let ut=t._e&&t._e.alt?this.KA[t.i]:t.k||0;T=Qe(T+ut*t.v*t.v/i.grip*.5*(1-Math.min(1,Math.abs(l)*1.15)),-1,1)}let L=1.32,N=1.38,z=1.15+.42*i.mass,D=.152-.0056*Math.min(13,i.turn),U=Math.max(3,f),O=t.v<0?-1:1,X=Qe(-t.axl*.004,-.09,.13),ht=x*.5*(1+X),ft=x*.5*(1.3-X)*(t.spin>0?.42:1),bt=.6/(1+U*.05)+.045,$=e>.02?5:4,xt=e/$,vt=ut=>{let B=Math.abs(ut);return B<1?ut*(1.5-.5*ut*ut):Math.sign(ut)*Math.max(.8,1-.14*(B-1))},Tt=Qe((f-4)/7,0,1);for(let ut=0;ut<$;ut++){let B=Math.atan2(t.vl+L*t.yaw,U),tt=Qe(B+T*D*(1-Tt*.02),-bt,bt),K=ht*vt((tt-B)/D),H=-ft*vt(Math.atan2(t.vl-N*t.yaw,U)/(D*.8)),rt=t.vl+(K+H-t.v*t.yaw)*xt,ot=t.yaw+((L*K*1.16-N*H)/z-t.yaw*(t.spin>0?.5:5))*xt,dt=t.v*Math.tan(T*bt)/(L+N);t.yaw=dt+(ot-dt)*Tt,t.vl=N*dt+(rt-N*dt)*Tt,t.h-=t.yaw*xt}}a&&(t.yaw+=Math.sin(this.t*13+t.n)*2.2*e);let b=Math.sin(t.h),m=Math.cos(t.h),v=t.s,M=t.d,S=t.y;t.x+=(b*t.v-m*t.vl)*e,t.z+=(m*t.v+b*t.vl)*e;let E=ja(t.x,t.z,t.i,this._p=this._p||{});t.i=E.i,t.s=E.s,t.d=E.d,t.ry=E.y,t.tx=E.tx,t.tz=E.tz,t.k=E.k,t.sl=E.sl;let A=Ja(Math.atan2(t.tx,t.tz)-t.h);t.human&&Math.abs(l)<.06&&t.v>10&&!t.air&&!t.dd&&Math.abs(A)<.14&&$e(t.s)!==$e(t.s)&&(t.h+=A*.55*e);for(let T of Ot.ramps){let L=cn(t.s-T.s);if(L<=T.l&&Math.abs(t.d-T.d)<T.w+.9){let N=t.ry+T.h*(L/T.l)**2;if(Math.abs(M-T.d)>T.w&&t.y<N-.6){let z=Math.sign(M-T.d),D=T.d+z*(T.w+.95);this.wall(t,-z,Math.abs(D-t.d),D,A,b,m)}}}let g=_i(t.s,M+(t.d-M),this._e=this._e||{}),y=g.lo+1.15,w=g.hi-1.15;t.d<y?this.wall(t,-1,y-t.d,y,A,b,m):t.d>w&&this.wall(t,1,t.d-w,w,A,b,m),this.obstacles(t,b,m,A,e);let _=As(t.s,t.d,t.ry);if(t.air){if(t.airT+=e,t.vy-=Ru*e,t.y+=t.vy*e,t.y<=_&&t.y>_-1.1){let T=Math.max(0,-t.vy+t.sl*t.v);t.air=!1,t.y=_,t.vy=0,t.susV-=T*.32;let L=this.prog(t)-t.airS;if(this.emit("land",{c:t.n,x:t.x,y:t.y,z:t.z,p:T,a:t.airT}),t.airT>.55&&!t.hop&&L<200){let N=Math.abs(p)<.3&&t.spin<=0;this.gain(t,t.airT*(N?20:10),Math.round(t.airT*(N?180:80))),t.st.air++,this.emit("jumpok",{c:t.n,n:Math.round(t.airT*(N?180:80)),k:N?1:0})}t.hop=0,T>17&&(t.v*=.93)}else if(t.y<t.ry-6||t.y<t.ry-1.1&&_>t.ry-1&&(t.v*=1-3*e)<0)return this.fall(t),!1}else{let T=t.y+t.vy*e-.5*Ru*e*e;T>_+.035||_<t.y-.45?(t.air=!0,t.airT=0,t.airS=this.prog(t),t.y=Math.max(T,_),t.vy-=Ru*e,t.vy>5&&this.emit("jump",{c:t.n,x:t.x,y:t.y,z:t.z})):(t.vy+=(Qe((_-t.y)/e,-30,30)-t.vy)*.5,t.y=_)}let R=t.air?Math.atan2(t.vy,Math.max(12,f))*.75:Math.atan2(t.vy,Math.max(8,f));t.pitch+=(-R-t.pitch)*Math.min(1,e*(t.air?3.2:14)),t.susV+=(-150*t.sus-13*t.susV)*e,t.sus=Qe(t.sus+t.susV*e,-.3,.18),t.roll+=(Qe((t.yaw*t.v*.003+(t.dd?t.dd*.045:0))*(1.25-.12*i.grip/10+.35*i.mass),-.15,.15)-t.roll)*Math.min(1,e*6.5);let I=t.s-v;if(I<-Se/2){if(t.lap++,t.lap>0){let T=this.t-t.lapT;(!t.best||T<t.best)&&(t.best=T)}if(t.lapT=this.t,t.lap>=this.laps&&!t.done){this.rank(),t.done=this.t;let T=t.pos;t.pts+=[1e3,800,650,520,420,340,280,230,190,160,130,100][T-1]||100,this.firstDone||(this.firstDone=this.t),this.emit("fin",{c:t.n})}else t.lap>0&&this.emit("lap",{c:t.n,n:t.lap+1})}else I>Se/2&&t.lap--;return!0}fall(t){this.emit("fall",{c:t.n,x:t.x,y:t.ry-3,z:t.z}),t.dead=1.5,t.wrecks++,t.v=0,t.fell=1,t.dd=0,t.bo=!1,t.nitro=0,t.air=!1}wall(t,e,n,i,r,a,l){let o=-t.tz,c=t.tx,h=a*t.v-l*t.vl,f=l*t.v+a*t.vl,u=(h*o+f*c)*e;t.x-=o*e*n,t.z-=c*e*n,t.d=i,!(u<=0)&&(Math.abs(r)<1.35?(t.h+=r*Math.min(1,.09+u*.012),t.v=Math.max(0,t.v-u*.27),t.vl*=.2):(t.v*=.5,t.vl=0),t.x-=o*e*u*.011,t.z-=c*e*u*.011,t.dd&&u>12&&(t.dd=0),u>3&&this.emit("scrape",{c:t.n,x:t.x+o*e*1.1,y:t.y+.5,z:t.z+c*e*1.1,p:u}),u>21&&this.hurt(t,(u-12)*.55,null,.7,"duvar"))}obstacles(t,e,n,i,r){t.hz-=r,t.oil-=r;for(let a of this.solids){if(a.off)continue;let l=hn(t.s,a.s);if(Math.abs(l)>9||t.y>a.y+(a.k==="konteyner"?2.7:1.3))continue;let o=t.d-a.d;if(a.k==="varil"){Math.abs(l)<2.7&&Math.abs(o)<1.75&&(t.v*=.72,this.barrel(a,null));continue}let c=a.w+1.02-Math.abs(o),h=a.l/2+2.15-Math.abs(l);if(c>-1.5&&c<=0&&h>0&&t.v>46&&this.t-(t.nmS||0)>2&&(t.nmS=this.t,this.gain(t,8,40),this.emit("near",{c:t.n,n:40})),c<=0||h<=0)continue;let f=Math.sign(o)||1;if(c<h*.75||c<.7)this.wall(t,-f,c,t.d+f*c,i,e,n);else{let u=Math.sign(l)||-1;t.x+=t.tx*u*h,t.z+=t.tz*u*h;let d=Math.abs(t.v);d>5&&(this.emit("scrape",{c:t.n,x:t.x-t.tx*u*2,y:t.y+.7,z:t.z-t.tz*u*2,p:d}),this.hurt(t,d*.62,null,1.8,"engel")),t.v*=-.28,t.x+=-t.tz*f*.25,t.z+=t.tx*f*.25}}for(let a of this.hz)Math.hypot(t.x-a.x,t.z-a.z)>a.r+.6||t.y>a.y+(a.k==="alev"?3:.5)||(a.k==="yag"?(t.oil<=0&&this.emit("slip",{c:t.n,x:t.x,y:t.y,z:t.z}),t.oil=.35):a.on&&t.hz<=0&&(t.hz=.22,this.hurt(t,8,null,.4,"alev")))}step(t){let e=this.t;if(this.t+=t,e<0){let r=Math.ceil(e),a=Math.ceil(this.t);(r!==a&&a>-3&&a<=0||this.t>=0)&&this.emit(this.t>=0?"go":"beep",{n:-a+0})}let n=this.t>=0;for(let r of this.hz)r.k==="alev"&&(r.on=(this.t+100+r.t)%4.2<2);for(let r of this.solids)r.off&&(r.off=Math.max(0,r.off-t));for(let r of this.cars){if(r.warn=0,r.warnD=999,r.cd-=t,r.ghost>0&&(r.ghost-=t),r.dead>0){if(r.dead-=t,r.v*=1-2*t,r.dead>0)continue;r.dead=0,r.hp=r.fell?Math.max(r.hp,r.spec.hp*.5):r.spec.hp;let a=Ot.alt&&Ot.alt.gap;a&&r.s>a[0]-26&&r.s<a[1]+6&&_i(r.s,r.d).alt&&(r.s=a[1]+7),r.fell=0;let l=_i(r.s,r.d),o=l.alt?$e(r.s):Qe(r.d,l.lo+3,l.hi-3),c=Xt(r.s,o);r.x=c.x,r.z=c.z,r.y=As(r.s,o,c.y),r.ry=c.y,r.h=c.h,r.i=ye(r.s),r.d=o,r.v=25,r.vl=r.vy=r.yaw=r.spin=r.shock=0,r.air=!1,r.ghost=2,this.emit("spawn",{c:r.n,x:r.x,y:r.y,z:r.z})}if(!n){r.i<0&&(ja(r.x,r.z,-1,r),r.ry=r.y);continue}if(r.i<0&&(ja(r.x,r.z,-1,r),r.ry=r.y),(r.bot||r.done||r.away)&&this.bot(r,t),r.nitro=Math.max(0,r.nitro-t),r.shield>0&&(r.shield-=t,r.shield<=0&&(r.shield=0,this.emit("sbreak",{c:r.n,x:r.x,y:r.y,z:r.z,q:1}))),r.shock=Math.max(0,r.shock-t),r.spin=Math.max(0,r.spin-t),!!this.move(r,t)){if(Math.abs(r.v)<2&&this.t>3){if(r.stuck+=t,r.stuck>(r.human&&!r.away?3.5:1.8)){r.stuck=0;let a=_i(r.s,r.d),l=a.alt?$e(r.s):0,o=cn(r.s+9),c=Xt(o,l);r.x=c.x,r.z=c.z,r.h=c.h,r.v=16,r.vl=0,r.ghost=1.5,r.y=As(o,l,c.y),r.i=ye(o)}}else r.stuck=0;if(r.slots.length&&r.slots[0].t==="gudum"){let a=190,l=-1;for(let o of this.cars){if(o===r||o.dead||o.done||o.ghost>0)continue;let c=hn(o.s,r.s);c>4&&c<a&&Math.abs(o.d-r.d)<9+c*.12&&(a=c,l=o.n)}if(l!==r.lock)r.lock=l,r.lockT=0;else if(l>=0){let o=r.lockT;r.lockT+=t,o<=.5&&r.lockT>.5&&this.emit("lock",{c:r.n,o:l})}}else r.lock=-1,r.lockT=0;if(!r.done&&r.slots.length<3){for(let a of this.pads)if(a.cd<=0&&Math.abs(a.x-r.x)<3&&Math.abs(a.z-r.z)<3&&Math.abs(a.y-r.y)<2.5&&(a.x-r.x)**2+(a.z-r.z)**2<6.8){r.slots.push({t:a.type,n:a.type==="atis"?3:1}),this.emit("pick",{c:r.n,k:a.type,x:a.x,y:a.y+1.4,z:a.z}),a.cd=2.6,a.type=Pp();break}}r.mineD=99;for(let a of this.mines){let l=hn(a.s,r.s);l>0&&l<60&&Math.abs(a.d-r.d)<3.4&&(r.mineD=Math.min(r.mineD,l))}}}for(let r of this.pads)r.cd>0&&(r.cd-=t);this.contacts(),this.weapons(t),this.rank();let i=this.cars.filter(r=>r.human);!this.over&&this.firstDone&&(i.length&&i.every(r=>r.done)||this.t-this.firstDone>40||this.cars.every(r=>r.done))&&(this.over=!0,this.emit("over",{}))}contacts(){let t=this.cars;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let i=t[e],r=t[n];if(i.dead||r.dead)continue;let a=r.x-i.x,l=r.z-i.z,o=a*a+l*l;if(o>400){i.rel[n]=0;continue}let c=Math.sin(i.h),h=Math.cos(i.h),f=a*c+l*h,u=-a*h+l*c,d=n,p=i.rel[d]||0,x=f>0?1:-1;if(p&&p!==x&&this.t>2&&Math.abs(i.y-r.y)<1.5){let U=x<0?i:r,O=U.v-(U===i?r:i).v,X=Math.abs(u);X>2.02&&X<3.9&&O>4.5&&this.t-(U.tch||-9)>.6&&this.t-(U.nm||-9)>.8&&(U.nm=this.t,U.st.nm++,this.gain(U,13,75),this.emit("near",{c:U.n,n:75}))}if(i.rel[d]=x,i.ghost>0||r.ghost>0||o>22||Math.abs(i.y-r.y)>1.5)continue;let b=4.5-Math.abs(f),m=2.02-Math.abs(u);if(b<=0||m<=0)continue;i.tch=r.tch=this.t;let v,M,S;if(m<b*.7){let U=Math.sign(u)||1;v=-h*U,M=c*U,S=m}else{let U=Math.sign(f)||1;v=c*U,M=h*U,S=b}let E=i.spec.mass*(i.bo||i.nitro>0?1.25:1),A=r.spec.mass*(r.bo||r.nitro>0?1.25:1),g=E+A;i.x-=v*S*A/g,i.z-=M*S*A/g,r.x+=v*S*E/g,r.z+=M*S*E/g;let y=U=>[Math.sin(U.h)*U.v-Math.cos(U.h)*U.vl,Math.cos(U.h)*U.v+Math.sin(U.h)*U.vl],w=y(i),_=y(r),R=(w[0]-_[0])*v+(w[1]-_[1])*M;if(R<=0)continue;let I=R*1.3,T=I*A/g,L=I*E/g;this.shove(i,-v,-M,T),this.shove(r,v,M,L);let N=a*.5,z=l*.5,D=z*v-N*M;if(i.yaw=Qe(i.yaw+D*T*.05,-2,2),r.yaw=Qe(r.yaw+D*L*.05,-2,2),R>2.5&&(this.emit("scrape",{c:i.n,o:r.n,x:(i.x+r.x)/2,y:i.y+.6,z:(i.z+r.z)/2,p:R}),R>11)){let U=w[0]*v+w[1]*M,O=-(_[0]*v+_[1]*M),X=(R-9)*.9;this.hurt(i,X*A/g,O>U?r:null,.7,"carpma"),this.hurt(r,X*E/g,U>=O?i:null,.7,"carpma")}}}weapons(t){this.waves=this.waves.filter(n=>{let i=n.c;n.r+=44*t;for(let r of this.cars){if(n.hit.has(r)||r.dead)continue;let a=r.x-i.x,l=r.z-i.z,o=Math.hypot(a,l);o<n.r&&Math.abs(r.y-i.y)<5&&(n.hit.add(r),this.hurt(r,18,i,1.5,"dalga")&&!r.dead&&(this.shove(r,a/(o||1),l/(o||1),27*(1-o/26)/r.spec.mass),r.spin=.55,r.v*=.86))}this.shots=this.shots.filter(r=>r.own===i||Math.hypot(r.x-i.x,r.z-i.z)>n.r||(this.emit("spark",{x:r.x,y:r.y,z:r.z}),!1));for(let r of this.mines)r.own!==i&&Math.hypot(r.x-i.x,r.z-i.z)<n.r&&(r.life=0);return n.r<18&&!i.dead});let e=this.shots;for(let n of e)if(n.k==="atis")for(let i of e)i.k==="gudum"&&i.own!==n.own&&i.life>0&&Math.hypot(i.x-n.x,i.z-n.z)<3&&(i.life=n.life=0,this.emit("burst",{x:i.x,y:i.y,z:i.z,k:"gudum"}));this.shots=e.filter(n=>{if(n.life-=t,n.life<=0)return!1;if(n.k==="gudum"){let i=n.tgt,r=i&&!i.dead?hn(i.s,n.s)*n.dir:-99,a=0;i&&r>-1.5?(a=r<13?n.vd:Qe((i.d-n.d)*3.4,-9,9),i.warn=1,i.warnD=Math.min(i.warnD,Math.abs(r))):i&&(n.tgt=null,n.life=Math.min(n.life,.9),i.dead||(this.emit("dodge",{c:i.n}),this.gain(i,10,100))),n.vd+=Qe(a-n.vd,-20*t,20*t),n.d+=n.vd*t,n.s=cn(n.s+n.dir*n.sp*t);let l=_i(n.s,n.d,{}),o=Xt(n.s,n.d);if(n.d<l.lo||n.d>l.hi)return i&&!i.dead&&r>0&&this.emit("dodge",{c:i.n}),this.emit("burst",{x:o.x,y:o.y+1,z:o.z,k:"atis"}),!1;let c=Math.max(As(n.s,n.d,o.y),o.y)+.9;n.y+=((i&&r<30&&r>-1?i.y+.8:c)-n.y)*Math.min(1,t*9),n.x=o.x,n.z=o.z}else{n.x+=n.vx*t,n.z+=n.vz*t;let i=ja(n.x,n.z,n.i,{}),r=_i(i.s,i.d,{});n.i=i.i,n.s=i.s,n.d=i.d;let a=Math.max(As(i.s,i.d,i.y),i.y)+.8;if(n.y+=Qe(a-n.y,-16*t,40*t),i.d<r.lo||i.d>r.hi)return this.emit("spark",{x:n.x,y:n.y,z:n.z}),!1}for(let i of this.mines)if(i.life>0&&Math.hypot(i.x-n.x,i.z-n.z)<2.4)return this.mine(i),!1;for(let i of this.solids)if(!i.off&&Math.abs(hn(i.s,n.s))<(i.l||2)/2+1&&Math.abs(i.d-n.d)<(i.w||.8)+.35&&n.y<i.y+2.6)return i.k==="varil"?this.barrel(i,n.own):this.emit("burst",{x:n.x,y:n.y,z:n.z,k:n.k}),!1;for(let i of this.cars){if(i.dead||i===n.own)continue;let r=Math.hypot(i.x-n.x,i.z-n.z),a=n.k==="gudum";if(r<(a?2.45:2.35)&&Math.abs(i.y+.8-n.y)<2.4)return this.emit("burst",{x:i.x,y:i.y+1,z:i.z,k:n.k}),this.hurt(i,a?32:12,n.own,a?2:.8,n.k)&&!i.dead&&(a?(i.v*=.5,i.spin=.85,i.yaw+=Math.random()<.5?3:-3):i.v*=.9),!1}return!0}),this.mines=this.mines.filter(n=>{if(n.life<=0)return!1;if(n.life-=t,n.arm-=t,n.arm<=0){for(let i of this.cars)if(!i.dead&&!(i.ghost>0)&&Math.abs(i.y-n.y)<1.6&&Math.hypot(i.x-n.x,i.z-n.z)<2.7)return this.mine(n),!1}return n.life>0}),this.domes=this.domes.filter(n=>{n.life-=t;let i=n.arm;if(n.arm-=t,i>0&&n.arm<=0&&this.emit("bolt",{x:n.x,y:n.y,z:n.z}),n.life<=0)return!1;if(n.arm<=0)for(let r of this.cars)!r.dead&&r!==n.own&&!n.hit.has(r)&&Math.abs(r.y-n.y)<4&&Math.hypot(r.x-n.x,r.z-n.z)<4.6&&(n.hit.add(r),this.emit("zap",{c:r.n,x:r.x,y:r.y+1,z:r.z}),this.hurt(r,13,n.own,1.2,"simsek")&&(r.shock=1.5));return!0})}mine(t){t.gone||(t.gone=1,t.life=0,this.emit("burst",{x:t.x,y:t.y+.6,z:t.z,k:"mayin"}),this.blast(t.x,t.y,t.z,5.4,30,t.own,"mayin",9))}view(){return this}},rn=s=>Math.round(s*100)/100;function Lp(s){return[rn(s.t),s.cars.map(t=>[rn(t.x),rn(t.y),rn(t.z),Math.round(t.h*1e3)/1e3,rn(t.v),rn(t.pitch),rn(t.roll),rn(t.in.st),Math.round(t.hp),(t.nitro>0?1:0)|(t.shield>0?2:0)|(t.shock>0?4:0)|(t.dead>0?8:0)|(t.ghost>0?16:0)|(t.drift>.3?32:0)|(t.in.b&&!t.dd?64:0)|(t.done?128:0)|(t.bo?256:0)|(t.air?512:0),t.pos,t.lap,rn(t.s),rn(t.vl),rn(t.sus),rn(t.ry)]),s.shots.map(t=>[t.id,t.k==="gudum"?0:1,rn(t.x),rn(t.y),rn(t.z)]),s.mines.map(t=>[t.id,rn(t.x),rn(t.y),rn(t.z)]),s.domes.map(t=>[t.id,rn(t.x),rn(t.y),rn(t.z),t.arm>0?1:0]),s.pads.map(t=>t.cd>0?"-":Ks.indexOf(t.type)).join(""),s.solids.map(t=>t.off?1:0).join(""),s.hz.map(t=>t.on?1:0).join("")]}var pc=class{constructor(t,e){Fr(e|0),this.b=[],this.pads=Ip(),this.solids=Ot.solids.map(n=>{let i=Xt(n.s,n.d);return{...n,x:i.x,y:i.y,z:i.z,h:i.h,off:0}}),this.hz=Ot.hazards.map(n=>{let i=Xt(n.s,n.d);return{...n,x:i.x,y:i.y,z:i.z,on:!0}}),this.cars=t.map(n=>({...n,in:{st:0,b:0},x:0,y:0,z:0,ry:0,h:0,v:0,vl:0,sus:0,pitch:0,roll:0,hp:100,s:0,pos:1,lap:0,lock:-1,lockT:0})),this.off=null,this.jit=.02,this.iv=.033,this.shots=[],this.mines=[],this.domes=[]}push(t,e){let n=this.b;if(n.length&&t[0]<=n[n.length-1][0])return;let i=e/1e3-t[0];this.off===null&&(this.off=i),this.off=Math.min(i,this.off+8e-4),this.jit+=(i-this.off-this.jit)*.06,n.length&&(this.iv+=(Math.min(.3,t[0]-n[n.length-1][0])-this.iv)*.1),n.push(t),n.length>20&&n.shift()}sample(t){let e=this.b;if(!e.length)return null;let n=t/1e3-this.off-Qe(.012+this.iv+this.jit*1.6,.05,.5),i=e.length-1;for(;i>0&&e[i][0]>n;)i--;let r=e[i],a=e[Math.min(i+1,e.length-1)],l=a===r?0:Qe((n-r[0])/(a[0]-r[0]),0,1),o=a===r?Qe(n-r[0],0,.14):0;this.cars.forEach((h,f)=>{let u=r[1][f],d=a[1][f],p=Math.abs(u[0]-d[0])+Math.abs(u[2]-d[2])>25?1:l,x=m=>u[m]+(d[m]-u[m])*p;h.h=u[3]+Ja(d[3]-u[3])*p,h.v=x(4),h.vl=x(13),h.x=x(0)+(Math.sin(h.h)*h.v-Math.cos(h.h)*h.vl)*o,h.y=x(1),h.z=x(2)+(Math.cos(h.h)*h.v+Math.sin(h.h)*h.vl)*o,h.pitch=x(5),h.roll=x(6),h.in.st=x(7),h.hp=d[8];let b=d[9];h.nitro=b&1,h.shield=b&2,h.shock=b&4,h.dead=b&8,h.ghost=b&16,h.drift=b&32?1:0,h.in.b=b&64?1:0,h.done=b&128,h.bo=!!(b&256),h.air=!!(b&512),h.pos=d[10],h.lap=d[11],h.s=d[12],h.sus=x(14),h.ry=x(15)});let c=h=>a[h].map(f=>[f,r[h].find(u=>u[0]===f[0])||f]);return this.shots=c(2).map(([h,f])=>({id:h[0],k:h[1]?"atis":"gudum",x:f[2]+(h[2]-f[2])*l,y:f[3]+(h[3]-f[3])*l,z:f[4]+(h[4]-f[4])*l})),this.mines=a[3].map(h=>({x:h[1],y:h[2],z:h[3]})),this.domes=a[4].map(h=>({x:h[1],y:h[2],z:h[3],arm:h[4]})),[...a[5]].forEach((h,f)=>{let u=this.pads[f];u&&(u.cd=h==="-"?1:0,h!=="-"&&(u.type=Ks[+h]))}),[...a[6]].forEach((h,f)=>this.solids[f].off=+h),[...a[7]].forEach((h,f)=>this.hz[f].on=h==="1"),this.t=n,this}};var Or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},y1=new is(-1,1,1,-1,0,1),Cu=class extends We{constructor(){super(),this.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ve([0,2,0,0,2,0],2))}},_1=new Cu,Es=class{constructor(t){this._mesh=new le(_1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,y1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var gc=class extends ai{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Xs.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Es(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Qa=class extends ai{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},bc=class extends ai{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new qt);this._width=n.width,this._height=n.height,e=new Ye(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gc(Or),this.copyPass.material.blending=ss,this.timer=new Ia}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Qa!==void 0&&(a instanceof Qa?n=!0:a instanceof bc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new qt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Br=class s extends ai{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new qt(t.x,t.y):new qt(256,256),this.clearColor=new Ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ye(r,a,{type:sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Ye(r,a,{type:sn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Ye(r,a,{type:sn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let l=Dp;this.highPassUniforms=Xs.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new qt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xs.clone(Or.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,premultipliedAlpha:!0,blending:qn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ft,this._oldClearAlpha=1,this._basic=new dn,this._fsQuad=new Es(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new qt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[o]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[o]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let l=e[a],o=a+1<t?e[a+1]:0,c=l+o;i.push((a*l+(a+1)*o)/c),r.push(c)}return new Ce({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new qt(.5,.5)},direction:{value:new qt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ce({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Br.BlurDirectionX=new qt(1,0);Br.BlurDirectionY=new qt(0,1);function zr(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},l=s[0].morphTargetsRelative,o=new We;o.morphTargetsRelative=l;let c=0;for(let h=0;h<s.length;++h){let f=s[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=s[u].attributes.position.count}o.setIndex(f)}for(let h in r){let f=kp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let p=kp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function kp(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Gn:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new ze(a,e,n),o=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=o/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);l.setComponent(u+f,p,x)}}else a.set(h.array,o);o+=h.count*e}return i!==void 0&&(l.gpuType=i),l}var M1=new Float64Array(1),BS=new Int32Array(M1.buffer);var Pu=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(e)?l(t):l(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function l(m){for(var v=new Uint8Array(m.length),M=0;M<m.length;++M){var S=m.charCodeAt(M);v[M]=S>96?S-97:S>64?S-39:S+4}for(var E=0,M=0;M<m.length;++M)v[E++]=v[M]<60?n[v[M]]:(v[M]-60)*64+v[++M];return v.buffer.slice(0,E)}function o(m,v,M,S,E,A,g){var y=m.exports.sbrk,w=S+3&-4,_=y(w*E),R=y(A.length),I=new Uint8Array(m.exports.memory.buffer);I.set(A,R);var T=v(_,S,E,R,A.length);if(T==0&&g&&g(_,w,E),M.set(I.subarray(_,_+S*E)),y(_-y(0)),T!=0)throw new Error("Malformed buffer data: "+T)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(M){var S=M.data;v.pending-=S.count,v.requests[S.id][S.action](S.value),delete v.requests[S.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+o.toString()+b.toString(),M=new Blob([v],{type:"text/javascript"}),S=URL.createObjectURL(M),E=f.length;E<m;++E)f[E]=d(S);for(var E=m;E<f.length;++E)f[E].object.postMessage({});f.length=m,URL.revokeObjectURL(S)}function x(m,v,M,S,E){for(var A=f[0],g=1;g<f.length;++g)f[g].pending<A.pending&&(A=f[g]);return new Promise(function(y,w){var _=new Uint8Array(M),R=++u;A.pending+=m,A.requests[R]={resolve:y,reject:w},A.object.postMessage({id:R,count:m,size:v,source:_,mode:S,filter:E},[_.buffer])})}function b(m){var v=m.data;self.ready.then(function(M){if(!v.id)return self.close();try{var S=new Uint8Array(v.count*v.size);o(M,M.exports[v.mode],S,v.count,v.size,v.source,M.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:S},[S.buffer])}catch(E){self.postMessage({id:v.id,count:v.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,M,S,E){o(r,r.exports.meshopt_decodeVertexBuffer,m,v,M,S,r.exports[c[E]])},decodeIndexBuffer:function(m,v,M,S){o(r,r.exports.meshopt_decodeIndexBuffer,m,v,M,S)},decodeIndexSequence:function(m,v,M,S){o(r,r.exports.meshopt_decodeIndexSequence,m,v,M,S)},decodeGltfBuffer:function(m,v,M,S,E,A){o(r,r.exports[h[E]],m,v,M,S,r.exports[c[A]])},decodeGltfBufferAsync:function(m,v,M,S,E){return f.length>0?x(m,v,M,h[S],c[E]):a.then(function(){var A=new Uint8Array(m*v);return o(r,r.exports[h[S]],A,m,v,M,r.exports[c[E]]),A})}}})();var Up="v/",Gr={},Iu=s=>Gr[s]=Gr[s]||fetch(Up+s).then(t=>{if(!t.ok)throw Error(s+" "+t.status);return t.arrayBuffer()}),Rn={tex:{},car:null},Np=s=>Pu.ready.then(()=>{let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,t))),n=8+t+(4-(8+t)%4)%4,i=Pu,r=a=>new Uint8Array(s,n+a[0],a[1]);Rn.car=Rn.car||{meta:e.meta,m:e.meta.map(()=>({}))};for(let a of e.L){let l=new Int16Array(a.v*4),o=new Int8Array(a.v*4),c=new Uint8Array(a.v*4),h=a.v>65535?new Uint32Array(a.i):new Uint16Array(a.i),f=m=>new Uint8Array(m.buffer);i.decodeVertexBuffer(f(l),a.v,8,r(a.p)),i.decodeVertexBuffer(f(o),a.v,4,r(a.n)),i.decodeVertexBuffer(c,a.v,4,r(a.c)),i.decodeIndexBuffer(f(h),a.i,a.v>65535?4:2,r(a.x));let u=new Float32Array(a.v*3),d=new Float32Array(a.v*3),p=new Float32Array(a.v*4),x=new Uint8Array(a.v*4);for(let m=0;m<a.v;m++){for(let v=0;v<3;v++)u[m*3+v]=l[m*4+v]/1e4,d[m*3+v]=o[m*4+v]/127,p[m*4+v]=(c[m*4+v]/255)**2;p[m*4+3]=c[m*4+3]/255,x[m*4]=o[m*4+3]*2,x[m*4+1]=c[m*4+3]}let b=Rn.car.m[a.m];(b[a.g]=b[a.g]||[])[a.l]={p:u,n:d,c:p,r:x,i:h}}return Rn.car}),vc=(s=!0)=>{let t=Gr.car_=Gr.car_||Iu("araclar.bin").then(Np);return s?Gr.car0=Gr.car0||t.then(()=>Iu("araclar0.bin")).then(Np):t},Fp=()=>Iu("ses.bin"),S1=["asfalt","beton","c0","c1","c2","c3","c4","c5","dukkan","cim","kaya"],w1=["asfalt_n","c0_n","c1_n","c2_n","c3_n","c4_n","c5_n","c0_o","c1_o","c2_o","c3_o","c4_o","c5_o","dukkan_o","dukkan_n","kaya_n"];function Lu(s,t){let e=[...S1.map(r=>[r,"jpg",1]),["yaprak","png",1],["palmiye","png",1],["patlama","jpg",0],...s==="dusuk"?[]:w1.filter(r=>s==="yuksek"||!/_n$/.test(r)).map(r=>[r,"jpg",0])].filter(r=>!Rn.tex[r[0]]),n=0,i=new Aa;return Promise.all([vc(s!=="dusuk"),...e.map(([r,a,l])=>new Promise((o,c)=>i.load(Up+r+"."+a,h=>{h.wrapS=h.wrapT=$i,h.colorSpace=l?wn:ti,h.anisotropy=s==="dusuk"?2:s==="orta"?4:8,Rn.tex[r]=h,t&&t(++n/e.length),o()},void 0,()=>c(Error(r)))))])}var _c=7,Kt=()=>(_c=(_c*1664525+1013904223)%4294967296,_c/4294967296),Ct=(s,t)=>s+Kt()*(t-s),Ui=(s,t,e)=>(e=(e-s)/(t-s),e=e<0?0:e>1?1:e,e*e*(3-2*e)),oi=(s,t,e)=>{let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d"),s,t),n},li=(s,t={})=>{let e=new xi(s);return e.colorSpace=wn,t.rep&&(e.wrapS=e.wrapT=$i),e.anisotropy=t.an||8,e},as=(s,t,e,n,i)=>{let r=new We;return r.setAttribute("position",new ve(s,3)),t&&r.setAttribute("uv",new ve(t,2)),e&&r.setAttribute("color",new ve(e,3)),i&&r.setAttribute("normal",new ve(i,3)),n&&r.setIndex(n),r},Mc={neon:{fog:"#b79a86",fd:.00165,sun:[[-.78,.3,-.55],"#ffc58c",4.3],hemi:["#8fa3c4","#8a7462",1],sky:{z:[.1,.19,.38],h:[.86,.6,.4],g:[.17,.145,.125],cl:.46,cs:1.5,cc:[1,.78,.6]},env:1.35,wet:.12,lamp:1,exp:1,bloom:.16,road:"#ffffff",night:.55,sat:.94},sahil:{fog:"#b4c9d8",fd:9e-4,sun:[[-.62,.72,-.42],"#fff0dc",4.6],hemi:["#a9c6e8","#8a7c62",.7],sky:{z:[.055,.17,.43],h:[.6,.74,.86],g:[.22,.2,.16],cl:.42,cs:1.15,cc:[1,.98,.95]},env:.95,wet:0,lamp:0,exp:.7,bloom:.1,road:"#fbf6ee",night:0,sat:.97},sanayi:{fog:"#a3a9aa",fd:.0024,sun:[[.55,.55,.36],"#fff1df",1.9],hemi:["#b9c2c8","#6f6a62",.95],sky:{z:[.3,.34,.38],h:[.66,.67,.66],g:[.2,.19,.175],cl:.66,cs:.8,cc:[.95,.95,.96]},env:.95,wet:.85,lamp:.6,exp:.78,bloom:.13,road:"#f2f1ee",night:.35,sat:.86}},os=(s,t)=>{let e=Hn[s],n=Pe[s];return e===e&&Math.sign(e)===t?Math.max(n,Math.abs(e)+Ot.alt.w):n},yc=s=>{let t=Hn[s];return t===t&&Math.abs(t)-Ot.alt.w>Pe[s]};function Fi(s,t=0,e=ce,n=20,i,r){let a=[],l=[],o=[],c=[],h=typeof s=="function"?s:()=>s,f=h(t%ce).length;for(let d=t;d<=e;d++){let p=d%ce,x=d*Ae;for(let[b,m,v]of h(p))a.push(qe[p]-Mn[p]*b,Vn[p]+m,Xe[p]+_n[p]*b),l.push(v||0,x/n),r&&c.push(r(p))}for(let d=0;d<e-t;d++)if(!(i&&!(i((d+t)%ce)&&i((d+t+1)%ce))))for(let p=0;p<f-1;p++){let x=d*f+p,b=x+f;o.push(x,x+1,b,x+1,b+1,b)}let u=as(a,l,null,o);return r&&u.setAttribute("hw",new ve(c,1)),u.computeVertexNormals(),u}var T1=`varying vec2 vUv;uniform vec3 sd,sc,z0,h0,g0,cc;uniform float cl,cs;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<7;i++){s+=a*ns(p);p=m*p*2.03+7.1;a*=.5;}return s;}
float dn(vec2 p){float c=fb(p+fb(p*1.7)*.35);return smoothstep(1.-cl-.12,1.-cl+.26,c);}
void main(){float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.14159265;vec3 n=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));float y=max(n.y,0.),d=max(dot(n,sd),0.);
 vec3 c=mix(h0,z0,1.-exp(-y*4.2));c=mix(c,z0*.82,smoothstep(.35,1.,y));float lo=pow(1.-y,7.);c+=sc*(pow(d,5.)*.10*lo+pow(d,24.)*.13+pow(d,220.)*.55);
 if(n.y>.004){vec2 p=n.xz/(n.y+.10)*.62*cs+3.7;float a=dn(p);if(a>.002){vec2 l=normalize(sd.xz+1e-4)*.085;float s=dn(p+l)*.6+dn(p+l*2.3)*.4;float li=exp(-s*1.6);vec3 q=mix(z0*1.1+h0*.38,cc*(.62+.5*sc/max(sc.x,.01)),li);q+=sc*pow(d,10.)*.25*(1.-a);q=mix(q,c,exp(-y*9.)*.75);c=mix(c,q,a*smoothstep(.0,.09,n.y)*.93);}}
 if(n.y<0.)c=mix(h0*.72,g0,smoothstep(0.,-.12,n.y));gl_FragColor=vec4(c,1.);}`;function Du(s,t,e=3072){let n=t.sky,i=new q(...t.sun[0]).normalize(),r=new Ft(t.sun[1]).multiplyScalar(t.sun[2]*.55),a=d=>new q(...d),l=new Ce({uniforms:{sd:{value:i},sc:{value:new q(r.r,r.g,r.b)},z0:{value:a(n.z)},h0:{value:a(n.h)},g0:{value:a(n.g)},cc:{value:a(n.cc)},cl:{value:n.cl},cs:{value:n.cs}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:T1,depthTest:!1,depthWrite:!1}),o=new Ye(e,e/2,{type:sn,minFilter:yn,magFilter:yn,depthBuffer:!1});o.texture.wrapS=$i;let c=new le(new Je(2,2),l),h=new Qi;h.add(c),c.frustumCulled=!1;let f=s.getRenderTarget(),u=s.toneMapping;return s.toneMapping=Qn,s.setRenderTarget(o),s.render(h,new is(-1,1,1,-1,0,1)),s.setRenderTarget(f),s.toneMapping=u,l.dispose(),c.geometry.dispose(),o}var Op=s=>{let t=new le(new Li(1500,40,20),new Ce({side:An,depthWrite:!1,uniforms:{t:{value:s}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D t;void main(){vec3 n=normalize(v);gl_FragColor=vec4(textureLod(t,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5),0.).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return t.renderOrder=-10,t};function ku(s,t,e){let n=new Qi;if(n.add(Op(t.texture)),e)for(let[l,o,c,h,f]of[[0,60,0,60,26],[60,30,20,10,50],[-60,30,-20,10,50]]){let u=new le(new Je(h,f),new dn({color:new Ft(5,5,5),side:Ee}));u.position.set(l,o,c),u.lookAt(0,0,0),n.add(u)}let i=new kr(s),r=s.toneMapping;s.toneMapping=Qn;let a=i.fromScene(n,0,.1,2e3);return s.toneMapping=r,i.dispose(),a}function A1(s,t){let e=s!=="dusuk",n=s==="yuksek",i=Rn.tex,r=l=>{let o={};return l.map&&(o.map=l.map),o.color=l.color||"#ffffff",l.vc&&(o.vertexColors=!0),l.side&&(o.side=l.side),l.at&&(o.alphaTest=l.at),e?(o.roughness=l.r===void 0?.9:l.r,o.metalness=l.m||0,l.n&&n&&(o.normalMap=l.n,o.normalScale=new qt(l.ns||1,l.ns||1)),l.o&&(o.roughnessMap=o.metalnessMap=l.o,o.roughness=o.metalness=1),new zn(o)):new Jn(o)};return{S:r,facade:l=>{let o=r({map:i[l],n:n?i[l+"_n"]:null,o:i[l+"_o"],vc:1});return e&&(o.envMapIntensity=1.15,o.onBeforeCompile=c=>{c.uniforms.uL={value:t.night},c.fragmentShader=`uniform float uL;
`+c.fragmentShader.replace("#include <emissivemap_fragment>","{float e=texture2D(roughnessMap,vRoughnessMapUv).r;vec2 c=floor(vRoughnessMapUv*8.);float r=fract(sin(dot(c,vec2(12.9,78.2)))*4375.5);totalEmissiveRadiance+="+(l==="dukkan"?"e*diffuseColor.rgb*(.25+uL*2.6)":"e*uL*(.3+.7*r)*step(.45,r)*mix(vec3(1.,.66,.34),vec3(1.,.86,.66),fract(r*7.))*.8")+";}").replace("uniform float uL;","uniform float uL;")},o.customProgramCacheKey=()=>"cephe"+t.night+(l==="dukkan")),o},std:e,hi:n}}function E1(s,t,e){let n=s.S({map:Rn.tex.asfalt,n:s.std?Rn.tex.asfalt_n:null,ns:.55,r:.92,color:t.road});return s.std&&(n.envMapIntensity=1),n.onBeforeCompile=i=>{i.uniforms.uW={value:s.std?t.wet:0},i.vertexShader=`attribute float hw;varying float vW;varying vec2 vQ;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW=hw;vQ=uv;`),i.fragmentShader=`varying float vW;varying vec2 vQ;uniform float uW;float pud=0.;float vh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
`+i.fragmentShader.replace("#include <map_fragment>",`vec2 q=vQ;vec3 a1=texture2D(map,q/4.1).rgb;vec3 a2=texture2D(map,vec2(q.y,q.x)/29.+.37).rgb;vec3 a3=texture2D(map,q/11.3+.13).rgb;float mac=clamp((a2.r/.045-1.)*2.4,-1.4,1.4);vec3 col=a1*2.35*(1.+mac*.16+(a3.r/.045-1.)*.5);
   float ad=abs(q.x),lane=vW*2./3.,lx=abs(mod(q.x+vW,lane)-lane*.5);float tr=exp(-pow((lx-.82)/.3,2.));col*=1.-.2*tr;
   float pt=step(.86,fract(sin(floor(q.y/9.)*17.3+floor((q.x+vW)/lane)*5.1)*43.7));col*=1.-.2*pt*step(.3,lx/lane*2.);
   float dash=smoothstep(.085,.06,abs(ad-lane*.5))*step(fract(q.y/11.),.36);float ed=smoothstep(.095,.07,abs(ad-(vW-.62)));float wr=smoothstep(.05,.6,.66+mac*.22+(a1.r/.045-1.)*.7);float ln=max(dash,ed)*wr;col=mix(col,vec3(.56,.55,.51),ln*.86);
   float pn=vn(q*vec2(.3,.085))*.62+vn(q*vec2(.9,.3)+9.)*.28+tr*.1+(a1.r/.045-1.)*.05;pud=smoothstep(.98-uW*.36,1.03-uW*.33,pn)*step(.5,uW);col*=mix(1.,.55,max(pud,uW*.55));diffuseColor.rgb*=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.94,.7,uW)-tr*.07,.04,pud);roughnessFactor=mix(roughnessFactor,.6,ln*.5*(1.-pud));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(mix(normal,nonPerturbedNormal,pud*.97));`)},n.customProgramCacheKey=()=>"yol"+e,n}function Bp(s,t){_c=7,Sc.length=0;let e=new Tn,n=Mc[Ot.theme],i=Ot.theme==="neon",r=Ot.theme==="sahil",a=Ot.theme==="sanayi",l=[],o=[],c=[],h=[],f=A1(s,n),{S:u,std:d}=f,p=Rn.tex,x=(B,tt,K=3)=>{if(!B.length)return;let H=B.length>1?zr(B.map(ot=>ot.index?ot.toNonIndexed():ot)):B[0],rt=new le(H,tt);return rt.castShadow=!!(K&1)&&s!=="orta",rt.receiveShadow=!!(K&2),e.add(rt),rt},b=(B,tt,K,H,rt,ot,dt,nt,Z)=>{let lt=new nn(tt,K,H);if(Z){let It=lt.attributes.uv,Ut=lt.attributes.position,Gt=lt.attributes.normal;for(let Zt=0;Zt<It.count;Zt++){let se=Math.abs(Gt.getX(Zt))>.5?Ut.getZ(Zt):Ut.getX(Zt),G=Math.abs(Gt.getY(Zt))>.5?Ut.getZ(Zt):Ut.getY(Zt);It.setXY(Zt,se/Z,G/Z)}}return nt&&lt.rotateY(nt),lt.translate(rt,ot,dt),B.push(lt),lt},m=B=>os(ye(B),1),v=B=>os(ye(B),-1),M=(B,tt)=>tt>0?m(B):-v(B),S=Op(t.texture);e.add(S);let g=[Fi(B=>{let tt=Pe[B]+.25;return[-1,-.5,0,.5,1].map(K=>[K*tt,0,K*tt])},0,ce,1,null,B=>Pe[B])],y=E1(f,n,s);if(Ot.alt){let B=Ot.alt,tt=Math.ceil(B.a/Ae),K=Math.floor(B.b/Ae),H=B.gap,rt=ot=>!H||ot*Ae<H[0]||ot*Ae>H[1];if(g.push(Fi(ot=>{let dt=Hn[ot]||0,nt=B.w+.25;return[[dt-nt,-.03,-nt],[dt,-.03,0],[dt+nt,-.03,nt]]},tt,K,1,rt,()=>B.w)),H){let ot=[];for(let dt of H){let nt=Xt(dt,$e(dt));b(ot,B.w*2,1.6,1,nt.x,nt.y-.85,nt.z,nt.h,4)}x(ot,u({map:p.beton,color:"#8d8478"}))}}{let B=new le(zr(g),y);B.receiveShadow=!0,e.add(B)}let w=[];for(let B of[1,-1])w.push(Fi(tt=>[[B>0?Pe[tt]-.62:-Pe[tt]-.05,.012,0],[B>0?Pe[tt]+.05:-Pe[tt]+.62,.05,1]].map((K,H)=>B>0?K:[K[0],H?.012:.05,K[2]]),0,ce,3.2,tt=>Math.abs(Ze[tt])>.0085&&!(yc(tt)||Hn[tt]===Hn[tt]&&Math.abs(Hn[tt])>3)));x(w,u({map:li(oi(32,64,B=>{B.fillStyle="#a52a22",B.fillRect(0,0,32,32),B.fillStyle="#d6d2c8",B.fillRect(0,32,32,32),B.globalAlpha=.16;for(let tt=0;tt<90;tt++)B.fillStyle=Kt()<.7?"#111":"#fff",B.fillRect(Kt()*32,Kt()*64,Ct(1,7),1.4)}),{rep:1}),r:.8}),2);let _=[],R=[],I=[],T=(B,tt,K,H)=>{let rt=ot=>dt=>ot.map(([nt,Z,lt])=>[B(dt)+tt*nt,Z,lt]).sort((nt,Z)=>nt[0]-Z[0]);r?(R.push(Fi(rt([[.32,.42,0],[.25,.5,.1],[.33,.58,.2],[.25,.68,.3],[.32,.76,.4]]),0,ce,4,K)),_.push(Fi(rt([[.1,-.02,0],[.18,.12,.06],[.62,.12,.2],[.66,-1.2,.6]]),0,ce,4,K))):(_.push(Fi(rt([[.2,0,0],[.36,.26,.08],[.44,.92,.25],[.66,.92,.31]]),0,ce,4,K)),_.push(Fi(rt([[.66,.92,.31],[.95,-1.4,.9]]),0,ce,4,K)))};if(T(B=>os(B,1),1),T(B=>-os(B,-1),-1),Ot.alt){let B=Math.sign(Ot.alt.o);T(tt=>B*Pe[tt],B,yc),T(tt=>Hn[tt]===Hn[tt]?Hn[tt]-B*Ot.alt.w:0,-B,yc)}if(x(_,u({map:p.beton,color:a?"#a9a59a":"#c9c2b4",side:Ee,r:.9})),r){x(R,u({color:"#b9bec2",r:.38,m:.75,side:Ee}));for(let B=2;B<Se;B+=4)for(let tt of[1,-1]){let K=Xt(B,M(B,tt)+tt*.42);b(I,.09,.85,.12,K.x,K.y+.35,K.z,K.h)}x(I,u({color:"#8b8f92",r:.5,m:.6}))}let L=[["VOLTAJ","#12161c","#e9ecef"],["LODOS TIRES","#c8a21a","#15161a"],["MARTI OIL","#e8e6df","#a8281e"],["KIVILCIM","#1d3d63","#f0f2f4"],["BOZKIR MOTOR","#7d1f1a","#f3efe6"],["ANKA F\u0130LO","#24483a","#e8eee6"],["POYRAZ","#e6e8ea","#1c3f77"],["GECE FM","#2a2a2f","#e4b23c"]],N=li(oi(1024,512,B=>L.forEach(([tt,K,H],rt)=>{let ot=rt%2*512,dt=(rt>>1)*128;B.fillStyle=K,B.fillRect(ot,dt,512,128),B.fillStyle=H,B.textAlign="center",B.textBaseline="middle";let nt=82;do B.font=`700 ${nt}px "Barlow Condensed","Arial Narrow",sans-serif`,nt-=4;while(B.measureText(tt).width>440);B.fillText(tt,ot+256,dt+68),B.globalAlpha=.1;for(let Z=0;Z<60;Z++)B.fillStyle=Kt()<.5?"#000":"#fff",B.fillRect(ot+Kt()*512,dt+Kt()*128,Ct(2,40),Ct(1,3));B.globalAlpha=1}))),z=[],D=Ot.tunnel||[-99,-99],U=B=>B>D[0]-14&&B<D[1]+14,O=0,X=(B,tt)=>{let K=B.attributes.uv;for(let H=0;H<K.count;H++)K.setXY(H,tt%2*.5+K.getX(H)*.5,1-((tt>>1)+1)*.25+K.getY(H)*.25);return B};for(let B=0;B<Se;B+=5){let tt=Ze[ye(B)],K=B<60||B>Se-70;if(!(Math.abs(tt)>.009||K)||U(B)||r&&!K&&Math.abs(tt)<.013)continue;let H=tt>0?-1:1,rt=M(B+2.5,H)+H*.42,ot=Xt(B+.15,M(B,H)+H*.42),dt=Xt(B+4.85,M(B+5,H)+H*.42),nt=r?.8:.94,Z=.92,lt=Math.floor(B/5)%8,It=H>0?[0,2,1,1,2,3]:[0,1,2,1,3,2],Ut=H>0?[1,0,0,0,1,1,0,1]:[0,0,1,0,0,1,1,1],Gt=as([ot.x,ot.y+nt,ot.z,dt.x,dt.y+nt,dt.z,ot.x,ot.y+nt+Z,ot.z,dt.x,dt.y+nt+Z,dt.z],Ut,null,It);Gt.computeVertexNormals(),z.push(X(Gt,lt))}if(z.length&&x(z,u({map:N,r:.6,side:Ee})),!r){let B=[],tt=[],K=dt=>{let nt=dt*Ae;return Math.floor(nt/210)%3!==1&&!U(nt)&&Math.abs(Ze[dt])<.0135};for(let dt of[1,-1]){B.push(Fi(nt=>[[M(nt*Ae,dt)+dt*.6,.9,0],[M(nt*Ae,dt)+dt*.6,3.1,2.2]].sort((Z,lt)=>Z[2]-lt[2]),0,ce,1,K));for(let nt=0;nt<Se;nt+=4)if(K(ye(nt))){let Z=Xt(nt,M(nt,dt)+dt*.64);b(tt,.07,2.4,.07,Z.x,Z.y+2,Z.z,Z.h)}}let H=li(oi(64,64,dt=>{dt.clearRect(0,0,64,64),dt.strokeStyle="#aab0b2",dt.lineWidth=4,dt.beginPath(),dt.moveTo(0,0),dt.lineTo(64,64),dt.moveTo(64,0),dt.lineTo(0,64),dt.stroke()}),{rep:1});H.repeat.set(5,5);let rt=new Jn({map:H,transparent:!0,opacity:.6,side:Ee,depthWrite:!1,color:"#8d9294"}),ot=x(B,rt,0);ot&&(ot.renderOrder=3),x(tt,u({color:"#7d8284",r:.5,m:.5}),1)}let ht=(B,tt)=>{let K=1e18,H=0;for(let rt=0;rt<ce;rt+=3){let ot=(qe[rt]-B)**2+(Xe[rt]-tt)**2;ot<K&&(K=ot,H=rt)}return[H,-(B-qe[H])*Mn[H]+(tt-Xe[H])*_n[H]]},ft=(B,tt)=>{let K=(lt,It)=>{let Ut=Math.sin(lt*127.1+It*311.7)*43758.5;return Ut-Math.floor(Ut)},H=Math.floor(B),rt=Math.floor(tt),ot=B-H,dt=tt-rt,nt=ot*ot*(3-2*ot),Z=dt*dt*(3-2*dt);return(K(H,rt)*(1-nt)+K(H+1,rt)*nt)*(1-Z)+(K(H,rt+1)*(1-nt)+K(H+1,rt+1)*nt)*Z},bt=Ot.alt&&Ot.alt.gap,$=r?(B,tt)=>{let[K,H]=ht(B,tt),rt=K*Ae,ot=En(B,tt),dt=H>0,nt=Vn[K]-.55-.5*Ui(2,8,ot);dt?nt+=Ui(9,95,ot)*(15+46*ft(B/85+3,tt/85)+14*ft(B/28,tt/28)+5*ft(B/11,tt/11)):nt+=(-Vn[K]-8.4)*Ui(8,42,ot)+Ui(5,20,ot)*ft(B/20,tt/20)*2.4;let Z=0;for(let lt of Ot.bridges){let It=(lt[0]+lt[1])/2,Ut=(lt[1]-lt[0])/2;Z=Math.max(Z,1-Ui(Ut-14,Ut+22,Math.abs(rt-It)))}if(Z>0){let lt=Z*(1-Ui(70,170,dt?ot:0));nt=nt*(1-lt)-10*lt}return bt&&!dt&&rt>bt[0]-10&&rt<bt[1]+10&&ot<26&&(nt=Math.min(nt,-9)),nt}:(B,tt)=>{let[K]=ht(B,tt),H=En(B,tt);return(Vn[K]-.32)*(1-Ui(40,170,H))-.1*Ui(0,4,H)};{let B=r?[-770,-480,1410,1030]:[-760,-590,1420,1250],tt=r?11:14,K=Math.ceil(B[2]/tt),H=Math.ceil(B[3]/tt),rt=[],ot=[],dt=[],nt=[],Z=[];for(let Gt=0;Gt<=H;Gt++)for(let Zt=0;Zt<=K;Zt++){let se=B[0]+Zt*tt,G=B[1]+Gt*tt,be=$(se,G);Z.push(be),rt.push(se,be,G),ot.push(se,G),dt.push(1,1,1)}for(let Gt=0;Gt<H;Gt++)for(let Zt=0;Zt<K;Zt++){let se=Gt*(K+1)+Zt,G=se+K+1;r&&Math.max(Z[se],Z[se+1],Z[G],Z[G+1])<-7||nt.push(se,G,se+1,se+1,G,G+1)}let lt=as(rt,ot,dt,nt);if(lt.computeVertexNormals(),r){let Gt=lt.attributes.normal,Zt=lt.attributes.color;for(let se=0;se<Z.length;se++){let G=1-Gt.getY(se),be=rt[se*3],oe=rt[se*3+2],ue=Ui(.16,.34,G+.12*(ft(be/14,oe/14)-.5)),_t=Ui(2.4,.7,Z[se]+ft(be/9,oe/9)*1.2)*(1-ue);Zt.setXYZ(se,ue,_t,ft(be/60,oe/60))}}let It;if(r)It=u({map:p.cim,vc:1,r:.95}),It.onBeforeCompile=Gt=>{Gt.uniforms.uK={value:p.kaya},Gt.fragmentShader=`uniform sampler2D uK;
`+Gt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 g0=texture2D(map,q/5.).rgb;float gl=dot(g0,vec3(.3,.6,.1))*(.75+4.*texture2D(map,q/61.).g);vec3 gr=mix(vec3(1.55,1.22,.62),vec3(.82,1.02,.46),smoothstep(.25,.75,vColor.b))*gl*1.25;vec3 rk=texture2D(uK,q/13.).rgb*mix(vec3(.92,.85,.76),vec3(.75,.7,.64),texture2D(uK,q/57.).r)*1.15;vec3 sa=vec3(.62,.52,.38)*(.82+.7*texture2D(uK,q/7.).r*.5);float n=texture2D(uK,q/19.).r-.4;vec3 col=mix(gr,sa,smoothstep(.35,.65,vColor.g+n*.5));col=mix(col,rk,smoothstep(.35,.62,vColor.r+n*.6));diffuseColor.rgb*=col;").replace("#include <color_fragment>","")},It.customProgramCacheKey=()=>"arazi"+d;else{let Gt=a?p.beton:p.asfalt;It=u({map:Gt,r:.93,color:a?"#8f8a80":"#c9c4bc"}),It.onBeforeCompile=Zt=>{Zt.fragmentShader=Zt.fragmentShader.replace("#include <map_fragment>",a?"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*(.35+2.*texture2D(map,q/47.).r);vec2 f=abs(fract(q/6.)-.5);c*=1.-.45*step(.49,max(f.x,f.y));c=mix(c,c*vec3(.55,.5,.42),smoothstep(.27,.36,texture2D(map,q/83.+.3).r));diffuseColor.rgb*=c;":"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*1.9*(.55+10.*texture2D(map,q/41.).r);diffuseColor.rgb*=c;")},It.customProgramCacheKey=()=>"zemin"+Ot.theme+d}let Ut=new le(lt,It);if(Ut.receiveShadow=!0,e.add(Ut),!r){let Gt=new le(new Je(5200,5200),u({color:a?"#5d5a54":"#4b4743"}));Gt.rotation.x=-Math.PI/2,Gt.position.y=-1.4,e.add(Gt)}}if(!r){let B=[],tt=i?5.6:3.6;for(let H of[1,-1])B.push(Fi(rt=>[[M(rt*Ae,H)+H*.8,-.02,0],[M(rt*Ae,H)+H*(.8+tt),-.02,tt]].sort((ot,dt)=>ot[0]-dt[0]),0,ce,1));let K=li(oi(256,256,H=>{H.fillStyle="#8b857b",H.fillRect(0,0,256,256);for(let rt=0;rt<4;rt++)for(let ot=0;ot<4;ot++)H.fillStyle=`rgba(${Kt()<.5?"0,0,0":"255,250,240"},${Ct(.02,.12)})`,H.fillRect(ot*64,rt*64,64,64);H.strokeStyle="rgba(30,28,25,.75)",H.lineWidth=2;for(let rt=0;rt<=4;rt++)H.beginPath(),H.moveTo(rt*64,0),H.lineTo(rt*64,256),H.moveTo(0,rt*64),H.lineTo(256,rt*64),H.stroke();for(let rt=0;rt<700;rt++)H.fillStyle=Kt()<.6?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)",H.fillRect(Kt()*256,Kt()*256,2,2)}),{rep:1});K.repeat.set(.42,.42),x(B,u({map:K,r:.88,color:i?"#ffffff":"#b9b3a6"}),2)}let xt=[],vt=[],Tt=1;if(!r)for(let B=20;B<Se-10;B+=38){if(Tt=-Tt,U(B))continue;let tt=M(B,Tt),K=Xt(B,tt+Tt*1.5),H=new ke(.06,.1,8.2,8);H.translate(K.x,K.y+4.1,K.z),xt.push(H);let rt=Xt(B,tt-Tt*1.1);b(xt,2.8,.09,.09,(K.x+rt.x)/2,K.y+8.15,(K.z+rt.z)/2,K.h),b(xt,.7,.12,.26,rt.x,K.y+8.1,rt.z,K.h),b(vt,.55,.03,.18,rt.x,K.y+8.03,rt.z,K.h),n.lamp&&o.push([rt.x,K.y+7.95,rt.z])}x(xt,u({color:"#4d5255",r:.5,m:.6}),1);{let B=new dn({color:"#ffdca8"});B.color.multiplyScalar(n.lamp?2.2:.8),x(vt,B,0)}{let B=[],tt=[];for(let H of Ot.ramps){let ot=[],dt=[],nt=[],Z=[],lt=[],It=[];for(let se=0;se<=12;se++){let G=H.s+H.l*se/12*.9999,be=Xt(G,H.d-H.w),oe=Xt(G,H.d+H.w),ue=As(G,H.d,be.y)-be.y+.02;ot.push(be.x,be.y+ue,be.z,oe.x,oe.y+ue,oe.z),dt.push(0,H.l*se/12/4,1,H.l*se/12/4),Z.push(be.x,be.y+ue,be.z,be.x,be.y-.1,be.z,oe.x,oe.y+ue,oe.z,oe.x,oe.y-.1,oe.z);let _t=H.l*se/12/2;if(It.push(_t,ue/2,_t,0,_t,ue/2,_t,0),se<12){let Oe=se*2;nt.push(Oe,Oe+1,Oe+2,Oe+1,Oe+3,Oe+2);let Wt=se*4;lt.push(Wt,Wt+4,Wt+1,Wt+1,Wt+4,Wt+5,Wt+2,Wt+3,Wt+6,Wt+3,Wt+7,Wt+6)}}let Ut=48;lt.push(Ut,Ut+2,Ut+1,Ut+1,Ut+2,Ut+3);let Gt=as(ot,dt,null,nt);Gt.computeVertexNormals(),B.push(Gt);let Zt=as(Z,It,null,lt);Zt.computeVertexNormals(),tt.push(Zt)}let K=li(oi(512,256,H=>{H.fillStyle="#5b5e60",H.fillRect(0,0,512,256);for(let rt=0;rt<1500;rt++)H.fillStyle=Kt()<.5?"rgba(0,0,0,.14)":"rgba(255,255,255,.08)",H.fillRect(Kt()*512,Kt()*256,Ct(2,16),1.5);H.fillStyle="#d9a917",H.fillRect(0,0,34,256),H.fillRect(478,0,34,256),H.fillStyle="#17181a";for(let rt=-1;rt<5;rt++)for(let ot of[0,478])H.beginPath(),H.moveTo(ot,rt*64),H.lineTo(ot+34,rt*64+34),H.lineTo(ot+34,rt*64+66),H.lineTo(ot,rt*64+32),H.fill();H.fillStyle="rgba(225,222,210,.75)",H.beginPath(),H.moveTo(256,210),H.lineTo(330,130),H.lineTo(330,90),H.lineTo(256,168),H.lineTo(182,90),H.lineTo(182,130),H.fill(),H.fillStyle="rgba(15,15,15,.45)",H.fillRect(110,0,34,256),H.fillRect(368,0,34,256)}),{rep:1});x(B,u({map:K,r:.62,m:.35,side:Ee})),x(tt,u({color:"#4a4d4f",r:.6,m:.5,side:Ee}))}{let B=[],tt=[[],[],[]],K=new ke(.42,.42,1.12,18),H=li(oi(256,128,nt=>{nt.fillStyle="#a3281d",nt.fillRect(0,0,256,128),nt.fillStyle="rgba(0,0,0,.35)";for(let Z of[2,42,84,122])nt.fillRect(0,Z,256,4);nt.fillStyle="#d8b13a",nt.fillRect(90,50,70,30),nt.fillStyle="#111",nt.font="700 22px sans-serif",nt.fillText("YAKIT",94,73);for(let Z=0;Z<200;Z++)nt.fillStyle="rgba(40,18,8,.22)",nt.fillRect(Kt()*256,Kt()*128,Ct(2,14),Ct(1,5))})),rt=u({map:H,r:.5,m:.3}),ot=li(oi(256,64,nt=>{nt.fillStyle="#cfcac0",nt.fillRect(0,0,256,64),nt.fillStyle="#b3352a";for(let Z=0;Z<5;Z++)nt.beginPath(),nt.moveTo(Z*64,64),nt.lineTo(Z*64+32,64),nt.lineTo(Z*64+64,0),nt.lineTo(Z*64+32,0),nt.fill();for(let Z=0;Z<300;Z++)nt.fillStyle="rgba(20,18,16,.16)",nt.fillRect(Kt()*256,Kt()*64,Ct(2,20),Ct(1,4))}));Ot.solids.forEach((nt,Z)=>{let lt=Xt(nt.s,nt.d);if(nt.k==="varil"){let It=new Tn;for(let[Ut,Gt]of[[-.5,0],[.5,.08],[0,.78],[-.05,-.82]]){let Zt=new le(K,rt);Zt.position.set(Ut,.56,Gt),Zt.rotation.y=Ut*9+Gt*3,Zt.castShadow=s!=="orta",Zt.receiveShadow=!0,It.add(Zt)}It.position.set(lt.x,lt.y,lt.z),It.rotation.y=Z,e.add(It),h[Z]=It}else if(nt.k==="blok"){let It=new nn(nt.w*2,1.05,nt.l);It.rotateY(lt.h),It.translate(lt.x,lt.y+.52,lt.z),B.push(It),c.push([lt.x,lt.y+1.35,lt.z])}else{let It=new nn(nt.w*2,2.6,nt.l);It.rotateY(lt.h),It.translate(lt.x,lt.y+1.3,lt.z),tt[Z%3].push(It)}}),x(B,u({map:ot,r:.7})),tt.forEach((nt,Z)=>x(nt,zp(u,Z)));let dt=[];for(let nt of Ot.hazards){let Z=Xt(nt.s,nt.d);if(nt.k==="yag"){let lt=new Os(nt.r,28),It=lt.attributes.position;for(let Ut=1;Ut<It.count;Ut++){let Gt=.82+.2*Math.sin(Ut*1.7)+.1*Math.sin(Ut*3.1);It.setXY(Ut,It.getX(Ut)*Gt,It.getY(Ut)*Gt)}lt.rotateX(-Math.PI/2),lt.translate(Z.x,Z.y+.035,Z.z),dt.push(lt)}else{let lt=[];b(lt,2.4,.14,2.4,Z.x,Z.y+.05,Z.z,Z.h),x(lt,u({color:"#8a6a1c",r:.6,m:.4}));let It=[];for(let Ut=-4;Ut<=4;Ut++)b(It,1.9,.18,.08,Z.x+Z.tx*Ut*.22,Z.y+.06,Z.z+Z.tz*Ut*.22,Z.h);x(It,u({color:"#1a1816",r:.6,m:.5}))}}if(dt.length){let nt=new zn({color:"#070608",roughness:.06,metalness:.4,transparent:!0,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-3}),Z=x(dt,nt,2);Z.renderOrder=1}}let ut={scene:e,ticks:l,mesh:x,addBox:b,lamps:o,reds:c,S:u,M:f,th:n,H:$,side:M,inTun:U,adT:N,adUV:X,t:p,q:s,std:d,parked:[]};if(i&&P1(ut),r&&I1(ut),a&&L1(ut),C1(ut,i),Ot.tunnel){let B=Math.round(D[0]/Ae),tt=Math.round(D[1]/Ae),K=Pe[B]+1.7,H=[],rt=0,ot,dt;for(let It=0;It<=16;It++){let Ut=It/16*Math.PI,Gt=-Math.cos(Ut)*K,Zt=Math.pow(Math.sin(Ut),.5)*7.6-.2;It&&(rt+=Math.hypot(Gt-ot,Zt-dt)),ot=Gt,dt=Zt,H.push([Gt,Zt,rt])}let nt=u({map:p.beton,color:"#8f8b82",side:Ee,r:.8});nt.onBeforeCompile=It=>{It.fragmentShader=It.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 c=texture2D(map,q/5.).rgb*(.55+.8*texture2D(map,q/23.).r);c*=1.-.35*step(.985,fract(q.y/5.));float ti=step(q.x,3.2)+step("+(rt-3.2).toFixed(2)+",q.x);vec2 f=abs(fract(q*vec2(2.5,2.5))-.5);c=mix(c,vec3(.55,.56,.54)*(1.-.35*step(.46,max(f.x,f.y))),min(ti,1.));diffuseColor.rgb*=c;").replace("#include <emissivemap_fragment>","{float l="+(rt/2).toFixed(2)+";float dd=min(abs(vMapUv.x-l+2.6),abs(vMapUv.x-l-2.6));float on=step(fract(vMapUv.y/6.),.42);totalEmissiveRadiance+=vec3(1.,.86,.66)*(step(dd,.14)*on*5.+diffuseColor.rgb*(.55*exp(-dd*.32)+.16));}")},nt.customProgramCacheKey=()=>"tunel"+d;let Z=x([Fi(H,B,tt,1)],nt,1),lt=[];for(let It of D){let Ut=Xt(It);for(let[Gt,Zt,se,G]of[[9,15,-K-4.4,5.2],[9,15,K+4.4,5.2],[K*2+17.8,5,0,10.2]]){let be=new nn(Gt,Zt,2.4),oe=be.attributes.uv;for(let ue=0;ue<oe.count;ue++)oe.setXY(ue,oe.getX(ue)*Gt/5,oe.getY(ue)*Zt/5);be.translate(-se,G,0),be.rotateY(Ut.h),be.translate(Ut.x,Ut.y,Ut.z),lt.push(be)}}x(lt,u({map:p.beton,color:"#a39c90"}))}{let B=li(oi(128,128,H=>{H.fillStyle="#16181b",H.fillRect(0,0,128,128),H.fillStyle="#e9e6dd",H.beginPath(),H.moveTo(30,14),H.lineTo(66,14),H.lineTo(104,64),H.lineTo(66,114),H.lineTo(30,114),H.lineTo(68,64),H.fill()})),tt=[],K=[];for(let H=0;H<Se;H+=12){let rt=Ze[ye(H)];if(Math.abs(rt)<.0135||U(H))continue;let ot=rt>0?-1:1,dt=Xt(H,M(H,ot)+ot*.95),nt=new Je(1.15,1.15);if(rt<0){let Z=nt.attributes.uv;for(let lt=0;lt<4;lt++)Z.setX(lt,1-Z.getX(lt))}nt.rotateY(dt.h+Math.PI-ot*-.85),nt.translate(dt.x,dt.y+2.55,dt.z),tt.push(nt),b(K,.07,2.6,.07,dt.x+dt.tx*.05,dt.y+1.2,dt.z+dt.tz*.05)}x(tt,u({map:B,side:Ee,r:.6})),x(K,u({color:"#666a6c"}))}if(Ot.alt){let B=Math.floor(Ot.alt.a/Ae);for(;!yc(B);)B++;let tt=Math.sign(Ot.alt.o),K=B*Ae+3,H=Xt(K,tt*(Pe[B%ce]+.7)),rt=li(oi(512,256,Z=>{Z.fillStyle="#1f5a3c",Z.fillRect(0,0,512,256),Z.strokeStyle="#e8ece6",Z.lineWidth=8,Z.strokeRect(10,10,492,236),Z.fillStyle="#eef0ea";for(let lt of[0,1])Z.save(),Z.translate(lt?512:0,0),lt&&Z.scale(-1,1),Z.beginPath(),Z.moveTo(40,128),Z.lineTo(130,44),Z.lineTo(130,92),Z.lineTo(218,92),Z.lineTo(218,164),Z.lineTo(130,164),Z.lineTo(130,212),Z.fill(),Z.restore()})),ot=new Je(4.2,2.1);ot.rotateY(H.h+Math.PI),ot.translate(H.x,H.y+3.3,H.z),x([ot],u({map:rt,side:Ee,r:.6}));let dt=[];for(let Z of[-1.4,1.4])b(dt,.12,3.4,.12,H.x-H.tz*Z,H.y+1.6,H.z+H.tx*Z);let nt=[];for(let Z=0;Z<5;Z++){let lt=Xt(K-2.2-Z*.9,tt*(Pe[B%ce]+.35)),It=new ke(.42,.42,1,14);It.translate(lt.x,lt.y+.5,lt.z),nt.push(It)}x(dt,u({color:"#6d7072"})),x(nt,u({color:"#c9a21d",r:.85})),c.push([H.x,H.y+4.6,H.z])}{let B=Pe[0]+.2,tt=Xt(0),K=[],H=(Z,lt,It,Ut,Gt,Zt,se)=>{let G=new nn(lt,It,Ut);return G.translate(-Gt,Zt,se),G.rotateY(tt.h),G.translate(tt.x,tt.y,tt.z),Z.push(G),G};for(let Z of[1,-1])for(let lt of[-.45,.45])for(let It of[-.45,.45])H(K,.11,9.4,.11,Z*(B+1.5)+lt,4.4,It);for(let Z=0;Z<9;Z+=1)for(let lt of[1,-1])H(K,.95,.07,.07,lt*(B+1.5),Z,.45),H(K,.95,.07,.07,lt*(B+1.5),Z,-.45),H(K,.07,.07,.95,lt*(B+1.5)+.45,Z+.5,0),H(K,.07,.07,.95,lt*(B+1.5)-.45,Z+.5,0);for(let Z of[7,9.2])for(let lt of[-.45,.45])H(K,B*2+4,.11,.11,0,Z,lt);for(let Z=-B;Z<=B;Z+=1.1)H(K,.07,2.2,.07,Z,8.1,-.45),H(K,.07,2.2,.07,Z,8.1,.45);x(K,u({color:"#33373a",r:.45,m:.7}));let rt=li(oi(2048,192,(Z,lt,It)=>{Z.fillStyle="#e7e5df",Z.fillRect(0,0,lt,It),Z.fillStyle="#15171a";for(let Ut=0;Ut<3;Ut++)for(let Gt=0;Gt<6;Gt++)(Gt+Ut)%2&&(Z.fillRect(Gt*64,Ut*64,64,64),Z.fillRect(lt-384+Gt*64,Ut*64,64,64));Z.font='900 150px "Barlow Condensed","Arial Narrow",sans-serif',Z.textAlign="center",Z.textBaseline="middle",Z.fillText(Ot.name.toUpperCase(),lt/2,It/2+8,1150)}));for(let Z of[-.52,.52]){let lt=new Je(B*2+3,2.05);Z<0&&lt.rotateY(Math.PI),lt.translate(0,8.1,Z),lt.rotateY(tt.h),lt.translate(tt.x,tt.y,tt.z),x([lt],u({map:rt,r:.7}))}let ot=li(oi(512,64,Z=>{for(let lt=0;lt<4;lt++)for(let It=0;It<32;It++)Z.fillStyle=(It+lt)%2?"#d9d7d0":"#17181a",Z.fillRect(It*16,lt*16,16,16)})),dt=new Je(B*2,2);dt.rotateX(-Math.PI/2),dt.rotateY(tt.h),dt.translate(tt.x,tt.y+.03,tt.z);let nt=u({map:ot,r:.75});nt.polygonOffset=!0,nt.polygonOffsetFactor=-1,x([dt],nt,2)}return{g:e,lamps:o,reds:c,sky:S,barrels:h,th:n,parked:ut.parked,tick:B=>{for(let tt of l)tt(B)}}}var R1=["#7d3a2c","#345a78","#5d6b52","#8a7a4c","#6b6e70"],zp=(s,t)=>s({map:li(oi(512,256,(e,n,i)=>{e.fillStyle=R1[t%5],e.fillRect(0,0,n,i);for(let r=0;r<40;r++){let a=e.createLinearGradient(r*12.8,0,r*12.8+12.8,0);a.addColorStop(0,"rgba(0,0,0,.34)"),a.addColorStop(.3,"rgba(255,255,255,.12)"),a.addColorStop(.55,"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,.3)"),e.fillStyle=a,e.fillRect(r*12.8,10,12.8,i-20)}e.fillStyle="rgba(0,0,0,.4)",e.fillRect(0,0,n,8),e.fillRect(0,i-8,n,8),e.fillStyle="rgba(235,232,222,.7)",e.font='700 54px "Barlow Condensed","Arial Narrow",sans-serif',e.fillText(["ANKA L\u0130NE","POYRAZ","LODOS","MARTI","KARGO 9"][t%5],110,120);for(let r=0;r<170;r++)e.fillStyle=`rgba(${Kt()<.6?"74,38,18":"20,18,16"},${Ct(.08,.35)})`,e.fillRect(Kt()*n,Kt()*i,Ct(2,9),Ct(3,60))})),r:.72,m:.2});function C1(s,t){let{scene:e,side:n,inTun:i,H:r,ticks:a}=s;if(s.q==="dusuk")return;let l=m=>(Ot.bridges||[]).some(v=>m>v[0]-8&&m<v[1]+8),o=[],c=[[-62,74]];for(let m of Ot.ramps)m.alt||c.push([m.s+14,m.s+58]);for(let m=0;m<Se;m+=30)Math.abs(Ze[ye(m)])>.013&&Math.abs(Ze[ye(m+22)])>.013&&c.push([m-6,m+24]);for(let[m,v]of c)for(let M=m;M<v;M+=.62)for(let S of[1,-1]){let E=(M%Se+Se)%Se;if(i(E)||l(E)||Kt()<(m<0?.18:.55))continue;let A=Xt(E+Ct(-.2,.2),n(E,S)+S*(t?Ct(1.15,2.7):Ct(1.7,3.6)));if(En(A.x,A.z)<(t?.9:1.4))continue;let g=t?A.y-.02:r(A.x,A.z);Math.abs(g-A.y)>3||o.push([A.x,g,A.z,Math.atan2(-S*-A.tz,-S*A.tx)])}let h=s.q==="yuksek"?560:260;for(;o.length>h;)o.splice(Kt()*o.length|0,1);if(!o.length)return;let f=m=>{let v=[],M=(g,y)=>{let w=g.attributes.position.count,_=new Float32Array(w*3);for(let R=0;R<w;R++)_.set(y,R*3);g.setAttribute("color",new ze(_,3)),g.deleteAttribute("uv"),v.push(g.index?g.toNonIndexed():g)},S=[.045,.055,.085],E=[.5,.31,.21],A=[1,1,1];for(let g of[-.09,.09])M(new ke(.075,.06,.86,6).translate(g,.43,0),S);M(new ke(.2,.155,.6,8).scale(1,1,.62).translate(0,1.14,0),A),M(new Li(.112,8,6).scale(.92,1.15,1).translate(0,1.6,0),E),M(new Li(.12,8,5,0,6.3,0,1.5).translate(0,1.63,-.015),m?[.03,.022,.016]:[.12,.07,.035]);for(let g of[-1,1]){let y=m===2||m===1&&g>0,w=new ke(.045,.04,.58,5).translate(0,-.29,0);w.rotateX(y?-2.75:-.12),w.rotateZ(g*(y?-.28:.12)),w.translate(g*.22,1.38,0),M(w,y?E:A)}return zr(v)},u={value:0},d=s.S({vc:1,r:.9});d.onBeforeCompile=m=>{m.uniforms.uT=u,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3;transformed.y+=max(0.,sin(uT*(5.+fract(ph)*3.)+ph))*.13*step(.45,fract(ph*.37));transformed.x+=sin(uT*2.1+ph)*.03*position.y;`)},d.customProgramCacheKey=()=>"seyirci",a.push(m=>u.value=m);let p=["#b23a2e","#2f5d8a","#e2ddd2","#2b2d31","#d0a13a","#4a7a52","#8b8f94","#7a3f5e","#c96f33","#dfe5ea"],x=new Ft,b=new Ge;for(let m of[0,1,2]){let v=o.filter((S,E)=>E%3===m);if(!v.length)continue;let M=new Wn(f(m),d,v.length);v.forEach((S,E)=>{b.position.set(S[0],S[1],S[2]),b.rotation.set(0,S[3]+Ct(-.5,.5),0),b.scale.setScalar(Ct(.9,1.08)),b.updateMatrix(),M.setMatrixAt(E,b.matrix),M.setColorAt(E,x.set(p[Kt()*p.length|0]).multiplyScalar(Ct(.75,1.05)))}),M.castShadow=s.q==="yuksek",M.receiveShadow=!0,M.computeBoundingSphere(),e.add(M)}}function Nu(s,t,e=1){let{S:n,t:i,scene:r}=s;if(!t.length)return;let a=[],l=[];{let p=new ke(.07,.17,3.6,7);p.translate(0,1.8,0),a.push(p);for(let x=0;x<4;x++){let b=new ke(.03,.07,1.9,5);b.translate(0,.95,0),b.rotateZ(.55),b.rotateY(x*1.7),b.translate(0,2.9,0),a.push(b)}for(let x=0;x<17;x++){let b=x*2.4,m=x/16,v=3.1+m*3.3,M=1.65*Math.sin(Math.min(1,.28+m*.8)*Math.PI)**.8*(x%3?1:.35),S=2.5+Kt()*.9,E=new Je(S,S);E.rotateZ(Kt()*6),E.rotateX(Ct(-.9,.5)),E.rotateY(b+Ct(-.6,.6));let A=Math.cos(b)*M,g=Math.sin(b)*M;E.translate(A,v,g);let y=E.attributes.normal,w=E.attributes.position;for(let _=0;_<4;_++){let R=new q(w.getX(_),w.getY(_)-4.2,w.getZ(_)).normalize();y.setXYZ(_,R.x,R.y*.8+.3,R.z)}l.push(E)}}let o=n({map:i.yaprak,at:.45,side:Ee,r:.85}),c=(p,x,b)=>{let m=new Wn(zr(p.map(v=>v.index?v.toNonIndexed():v)),x,t.length);return m.castShadow=b&&s.q!=="orta",m.receiveShadow=!0,m.frustumCulled=!1,r.add(m),m},h=c(a,n({color:"#5b4a3a"}),!0),f=c(l,o,!0),u=new Ge,d=new Ft;t.forEach((p,x)=>{u.position.set(p[0],p[1],p[2]),u.rotation.set(0,Kt()*6.3,0),u.scale.setScalar(Ct(.8,1.3)*e*(p[3]||1)),u.updateMatrix(),h.setMatrixAt(x,u.matrix),f.setMatrixAt(x,u.matrix),d.setHSL(Ct(.14,.24),Ct(.25,.5),Ct(.75,.95)).multiplyScalar(1.2),f.setColorAt(x,d)})}function Uu(s){let t=[[],[],[],[],[],[]],e=[],n=[],i=[],r=[],a=[["#ffffff","#e6d2c4","#d9c0b2"],["#ffffff","#efe6d6","#ddd6c9"],["#ffffff","#cfd8dc","#e2d8c8"],["#ffffff","#e5ddd0","#cfd0cf"],["#ffffff","#f0d7b4","#e8c9b4","#d7dcc8","#f3e6cf"],["#ffffff","#d8d2c4","#c4ccd0"]],l=new Ft,o=(f,u,d,p,x,b,m,v,M,S,E)=>{let A=Math.hypot(d[0]-u[0],d[1]-u[1]),g=[(d[1]-u[1])/A,0,-(d[0]-u[0])/A],y=Math.max(1,Math.round(A/b*8))/8,w=(x-p)/m,_=[];for(let I=0;I<4;I++)_.push(-g[0],0,-g[2]);let R=[];for(let I of[E,E,1,1])R.push(S.r*I,S.g*I,S.b*I);f.push(as([u[0],p,u[1],d[0],p,d[1],d[0],x,d[1],u[0],x,u[1]],[v,M,v+y,M,v+y,M+w,v,M+w],R,[0,1,2,0,2,3],_))};return{put:(f,u,d,p,x,b,m,v={})=>{let M=v.y===void 0?s.H(f,u):v.y,S=Math.cos(b),E=Math.sin(b),A=(T,L)=>[f+T*S+L*E,u-T*E+L*S],g=[A(-d/2,p/2),A(d/2,p/2),A(d/2,-p/2),A(-d/2,-p/2)],y=a[m];l.set(y[Kt()*y.length|0]).multiplyScalar(Ct(.86,1.05));let w=v.shop?4.6:0,_=(Kt()*8|0)/8,R=(Kt()*8|0)/8;x=m===5?x:Math.max(1,Math.round((x-w)/3.2))*3.2+w;for(let T=0;T<4;T++){let L=g[T],N=g[(T+1)%4];if(v.shop){o(e,L,N,M-3,M+w,48,w+3,_,-3/(w+3)*1.65,new Ft(1,1,1),.9);let z=e[e.length-1],D=z.attributes.uv,U=Math.hypot(N[0]-L[0],N[1]-L[1]),O=Math.max(1,Math.round(U/6))/8,X=-3/w;D.setXY(0,_,X),D.setXY(1,_+O,X),D.setXY(2,_+O,.995),D.setXY(3,_,.995)}o(t[m],L,N,M+w-(v.shop?0:3),M+x,25.6,25.6,_,R-(v.shop?0:3/25.6),l,v.shop?.85:.6)}let I=(T,L,N,z,D)=>{let U=new nn(T,L,N);U.rotateY(b),U.translate(f,z,u),D.push(U)};if(v.roof){let T=new ns(.7071,1,4);return T.rotateY(Math.PI/4),T.scale(d+1.2,v.roof,p+1.2),T.rotateY(b),T.translate(f,M+x+v.roof/2,u),i.push(T),M+x}if(I(d+.7,.55,p+.7,M+x-.1,n),v.shop&&I(d+.5,.35,p+.5,M+w,n),I(d-.3,.2,p-.3,M+x+.1,r),v.rich){I(d+.08,.9,.3,M+x+.5,[]);for(let[T,L,N,z]of[[0,p/2-.15,d,.3],[0,-p/2+.15,d,.3],[d/2-.15,0,.3,p],[-d/2+.15,0,.3,p]]){let D=A(T,L),U=new nn(N,1,z);U.rotateY(b),U.translate(D[0],M+x+.6,D[1]),n.push(U)}for(let T=0;T<3;T++){let L=A(Ct(-d*.3,d*.3),Ct(-p*.3,p*.3)),N=new nn(Ct(1.5,4),Ct(1.2,3),Ct(1.5,3.5));N.rotateY(b),N.translate(L[0],M+x+1.2,L[1]),r.push(N)}}return M+x},flush:()=>{let{mesh:f,M:u,S:d,t:p}=s;if(t.forEach((x,b)=>f(x,u.facade("c"+b))),e.length){let x=s.std?u.facade("dukkan"):d({map:p.dukkan});s.std&&(x.normalMap=u.hi?p.dukkan_n:null),f(e,x)}f(n,d({map:p.beton,color:"#cfc6b6",r:.85})),f(r,d({color:"#77767a",r:.8})),f(i,d({color:"#a4583c",r:.85}))}}}function P1(s){let{side:t,inTun:e,H:n,mesh:i,S:r,adT:a,adUV:l,addBox:o}=s,{put:c,flush:h}=Uu(s),f=[],u=(b,m,v,M,S)=>{let E=Math.cos(S),A=Math.sin(S);for(let[y,w]of[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]){let _=y*v/2,R=w*M/2;if(En(b+_*E+R*A,m-_*A+R*E)<6)return!0}let g=Math.min(v,M)/2;return f.some(y=>{let w=Math.hypot(y[0]-b,y[1]-m);return w<(y[2]+Math.min(v,M))*.52||w<(Math.max(v,M)+y[3])*.36})};for(let b of[1,-1]){let m=6;for(;m<Se-6;){let v=Ct(15,30),M=Ct(14,22),S=m+v/2;if(Ot.tunnel&&S>Ot.tunnel[0]-4-v/2&&S<Ot.tunnel[1]+4+v/2){m+=8;continue}let E=Ze[ye(S)],A=Xt(S,t(S,b)+b*(6.9+M/2));if(u(A.x,A.z,v*.96,M,A.h+Math.PI/2*0))m+=9;else{let g=Kt()<.2?Ct(34,62):Ct(15,32),y=g>33?Kt()<.6?2:3:[0,1,0,1,3,4][Kt()*6|0],w=c(A.x,A.z,v-.6,M,g,A.h+Math.PI/2,y,{shop:1,rich:1});if(f.push([A.x,A.z,Math.min(v,M),Math.max(v,M)]),Kt()<.13&&g<30){let _=l(new Je(10,5),Kt()*8|0),R=Xt(S,t(S,b)+b*6.6);_.rotateY(A.h+(b>0?1:-1)*Math.PI/2),_.translate(R.x,n(A.x,A.z)+11,R.z),s.bill=s.bill||[],s.bill.push(_)}m+=v+Ct(0,1.4)}}}for(let b=-690;b<=640;b+=30)for(let m=-540;m<=620;m+=30){let v=b+Ct(-6,6),M=m+Ct(-6,6),S=Ct(17,27),E=Ct(17,27),A=En(v,M);if(u(v,M,S,E,0)||Kt()<.06)continue;let g=A<90?Ct(16,40):Ct(24,78)*(Kt()<.15?1.6:1);c(v,M,S,E,g,0,g>48?Kt()<.7?2:3:Kt()*5|0,{rich:A<90}),f.push([v,M,Math.min(S,E),Math.max(S,E)])}for(let b=0;b<70;b++){let m=b/70*6.283+Ct(-.03,.03),v=Ct(800,1080);c(Math.cos(m)*v*1.05,Math.sin(m)*v+30,Ct(36,64),Ct(36,64),Ct(60,190),Ct(0,1.5),Kt()<.6?2:3,{y:-2})}h(),s.bill&&i(s.bill,r({map:a,side:Ee,r:.55}));let d=[];for(let b=9;b<Se;b+=13.5)for(let m of[1,-1]){if(e(b)||Kt()<.25)continue;let v=Xt(b+Ct(-2,2),t(b,m)+m*2.6);En(v.x,v.z)>1.9&&d.push([v.x,v.y-.05,v.z,.92])}Nu(s,d);for(let b=16;b<Se;b+=7.2)for(let m of[1,-1]){if(s.q==="dusuk"||e(b)||Kt()<.45||Math.abs(Ze[ye(b)])>.02)continue;let v=Xt(b,t(b,m)+m*4.85);En(v.x,v.z)<3.7||s.parked.push([v.x,v.y-.02,v.z,v.h+(m>0?0:Math.PI),Kt()*8|0,Kt()*6|0])}let p=[],x=[];for(let b=24;b<Se;b+=31)for(let m of[1,-1]){if(e(b))continue;let v=Xt(b,t(b,m)+m*1.9);if(!(En(v.x,v.z)<1.4))if(Kt()<.5){let M=new ke(.27,.24,.9,10);M.translate(v.x,v.y+.45,v.z),p.push(M)}else o(x,.45,.07,1.7,v.x,v.y+.46,v.z,v.h),o(p,.4,.44,.07,v.x+v.tx*.7,v.y+.22,v.z+v.tz*.7,v.h),o(p,.4,.44,.07,v.x-v.tx*.7,v.y+.22,v.z-v.tz*.7,v.h)}i(p,r({color:"#3a4442",r:.6,m:.4}),1),i(x,r({color:"#7a5a3c"}),1)}function I1(s){let{mesh:t,S:e,H:n,side:i,t:r,ticks:a,scene:l,addBox:o,th:c,reds:h,adT:f,adUV:u}=s,{put:d,flush:p}=Uu(s),x=D=>Ot.bridges.some(U=>D>U[0]-6&&D<U[1]+6),b=new q(...c.sun[0]).normalize(),m=new Ce({uniforms:{t:{value:0},sd:{value:b},sk:{value:l.children[0].material.uniforms.t.value},fc:{value:new Ft(c.fog)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t;uniform vec3 sd,fc;uniform sampler2D sk;varying vec3 w;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float wv(vec2 p){float a=0.,k=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){a+=k*ns(p+t*vec2(.35,.22)*(1.+float(i)*.4));p=r*p*1.9;k*=.52;}return a;}
  vec3 sky(vec3 n){return textureLod(sk,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,.005,1.))/3.14159265+.5),0.).rgb;}
  void main(){vec3 v=normalize(w-cameraPosition);float d=length(w-cameraPosition);float e=.6;vec2 p=w.xz*.21;float a=wv(p),b=wv(p+vec2(e*.21,0.)),c=wv(p+vec2(0.,e*.21));float s=1.5*exp(-d*.0022)+.22;vec3 n=normalize(vec3((a-b)*s,1.*e*.5,(a-c)*s));vec3 r=reflect(v,n);r.y=abs(r.y);float f=.02+.98*pow(1.-max(dot(-v,n),0.),5.);vec3 deep=mix(vec3(.008,.06,.095),vec3(.015,.16,.19),smoothstep(.35,.75,a));vec3 col=mix(deep,sky(r),f);col+=vec3(1.,.93,.8)*pow(max(dot(r,sd),0.),420.)*9.;float fo=smoothstep(.72,.86,a+.1*ns(w.xz*1.4));col=mix(col,vec3(.8),fo*.4*exp(-d*.004));col=mix(col,fc,1.-exp(-d*d*.00000055));gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),v=new le(new Je(4200,4200),m);v.rotation.x=-Math.PI/2,v.position.y=-2.4,l.add(v),a.push(D=>{m.uniforms.t.value=D});let M=[],S=[];{let D=0;for(let O=0;O<7;O++){let X=new ke(.13-.006*O,.155-.006*O,1.25,9);X.rotateZ(-.03*O),X.translate(D,O*1.2+.6,0),D+=.035*O,M.push(X)}let U=[D,8.35];for(let O=0;O<17;O++){let X=O*2.4,ht=.55-.075*(O*.75),ft=[],bt=[],$=[],xt=6;for(let ut=0;ut<=xt;ut++){let B=ut/xt,tt=B*3.7,K=Math.sin(ht)*tt-B*B*2*(1+O*.03),H=.72;for(let rt of[-1,0,1])ft.push(U[0]+Math.cos(X)*tt*Math.cos(ht)-Math.sin(X)*H*rt,U[1]+K-Math.abs(rt)*.22,Math.sin(X)*tt*Math.cos(ht)+Math.cos(X)*H*rt),bt.push(B*.985+.01,.5+rt*.49);if(ut<xt)for(let rt of[0,1]){let ot=ut*3+rt;$.push(ot,ot+1,ot+3,ot+1,ot+4,ot+3)}}let vt=as(ft,bt,null,$);vt.computeVertexNormals();let Tt=vt.attributes.normal;for(let ut=0;ut<Tt.count;ut++)Tt.setY(ut,Math.abs(Tt.getY(ut))+.4);S.push(vt)}}let E=[];for(let D=12;D<Se&&E.length<230;D+=Ct(6,13)){if(x(D))continue;let U=Kt()<.6?-1:1,O=Xt(D,i(D,U)+U*Ct(2.6,9));if(En(O.x,O.z)<2)continue;let X=n(O.x,O.z);X<-.5||E.push([O.x,X-.1,O.z])}let A=(D,U)=>{let O=new Wn(zr(D.map(X=>X.index?X.toNonIndexed():X)),U,E.length);return O.castShadow=s.q!=="orta",O.receiveShadow=!0,O.frustumCulled=!1,l.add(O),O},g=A(M,e({color:"#8d7a62",r:.95})),y=A(S,e({map:r.palmiye,at:.4,side:Ee,r:.7})),w=new Ge;E.forEach((D,U)=>{w.position.set(...D),w.rotation.set(Ct(-.07,.07),Kt()*6.3,Ct(-.07,.07)),w.scale.setScalar(Ct(.8,1.25)),w.updateMatrix(),g.setMatrixAt(U,w.matrix),y.setMatrixAt(U,w.matrix)});let _=[];for(let D=0;D<5200&&_.length<430;D++){let U=Kt()*Se;if(x(U))continue;let O=Xt(U,R(U)+Ct(3,85)),X=n(O.x,O.z);En(O.x,O.z)<3.2||X<1.5||X>58||_.push([O.x,X-1.2,O.z,Ct(.55,1.15)])}function R(D){return i(D,1)}Nu(s,_,.95);let I=[],T=0;for(let D=0;D<4200&&T<165;D++){let U=Kt()*Se;if(x(U))continue;let O=Xt(U,i(U,1)+Ct(13,88)),X=Ct(8,14),ht=Ct(8,12);if(En(O.x,O.z)<11||I.some(bt=>Math.hypot(bt[0]-O.x,bt[1]-O.z)<13))continue;let ft=n(O.x,O.z);ft>50||(T++,I.push([O.x,O.z]),d(O.x,O.z,X,ht,Kt()<.6?6.4:9.6,O.h+Math.PI/2+Ct(-.2,.2),4,Kt()<.72?{y:ft-1.2,roof:Ct(1.8,2.8)}:{y:ft-1.2,rich:1}))}p();let L=[],N=[],z=[];for(let D of Ot.bridges){for(let X=D[0]+10;X<D[1];X+=34){let ht=Xt(X,0),ft=Pe[ye(X)];o(L,ft*1.7,1.6,2.6,ht.x,ht.y-1.5,ht.z,ht.h,5);for(let bt of[-.55,.55]){let $=Xt(X,bt*ft);o(L,2.2,$.y+11,2.2,$.x,($.y-11)/2-1.6,$.z,$.h,5)}}let U=D[0]+(D[1]-D[0])*.24,O=D[0]+(D[1]-D[0])*.76;for(let X of[U,O]){for(let ft of[-1,1]){let bt=Xt(X,ft*(Pe[ye(X)]+1.9));o(N,1.5,41,2,bt.x,bt.y+9,bt.z,bt.h),h.push([bt.x,bt.y+30,bt.z])}let ht=Xt(X,0);for(let ft of[11.5,27])o(N,Pe[ye(X)]*2+4.6,1.5,1.5,ht.x,ht.y+ft,ht.z,ht.h)}for(let X of[-1,1])for(let ht=D[0];ht<D[1];ht+=6){let ft=H=>H<U?1.5+27.5*Math.pow(Math.max(0,H-D[0])/(U-D[0]),1.4):H>O?1.5+27.5*Math.pow(Math.max(0,D[1]-H)/(D[1]-O),1.4):4+25*Math.pow(Math.abs(H-(U+O)/2)/((O-U)/2),2),bt=Xt(ht,X*(Pe[ye(ht)]+1.9)),$=Xt(ht+6,X*(Pe[ye(ht+6)]+1.9)),xt=bt.y+ft(ht),vt=$.y+ft(ht+6),Tt=$.x-bt.x,ut=vt-xt,B=$.z-bt.z,tt=Math.hypot(Tt,ut,B),K=new ke(.16,.16,tt,7);K.rotateX(Math.PI/2),K.rotateX(-Math.asin(ut/tt)),K.rotateY(Math.atan2(Tt,B)),K.translate((bt.x+$.x)/2,(xt+vt)/2,(bt.z+$.z)/2),z.push(K),o(z,.07,ft(ht)-1,.07,bt.x,bt.y+ft(ht)/2+.5,bt.z)}}t(L,e({map:r.beton,color:"#c7bfb2"})),t(N,e({color:"#8a4a3c",r:.55,m:.25})),t(z,e({color:"#7d5247",r:.5,m:.4}));{let O=[],X=[],ht=new ke(2.3,3.6,30,24);ht.translate(-640,13,-330),O.push(ht);for(let vt of[7,18]){let Tt=new ke(3.4-vt*.043,3.52-vt*.043,4.2,24);Tt.translate(-640,vt,-330),X.push(Tt)}let ft=new ns(2.8,3,20);ft.translate(-640,32.4,-330),X.push(ft),t(O,e({color:"#efeae0"})),t(X,e({color:"#a5382b"}));let bt=[];for(let vt=0;vt<34;vt++){let Tt=Kt()*Se,ut=vt<6?{x:-640+Ct(-14,14),z:-330+Ct(-10,10)}:Xt(Tt,-(os(ye(Tt),-1)+Ct(26,60))),B=new Sa(Ct(3,9),2),tt=B.attributes.position;for(let K=0;K<tt.count;K++){let H=1+.45*(Math.sin(tt.getX(K)*1.3+vt)*Math.cos(tt.getZ(K)*1.1+tt.getY(K)*.9));tt.setXYZ(K,tt.getX(K)*H,tt.getY(K)*H*.6,tt.getZ(K)*H)}B.computeVertexNormals(),B.translate(ut.x,-2.6,ut.z),!(En(ut.x,ut.z)<14)&&bt.push(B)}t(bt,e({map:r.kaya,color:"#b9aa98"}));let $=[],xt=[];for(let[vt,Tt]of[[-120,-400],[90,-440],[-330,-420],[560,-120],[600,120],[-690,60],[330,-410],[-560,-370]]){let ut=as([vt,1,Tt,vt,13,Tt,vt+5,2,Tt+1.5,vt-.3,1.5,Tt,vt-.3,10,Tt,vt-4,1.8,Tt-.8],null,null,[0,1,2,3,5,4]);ut.computeVertexNormals(),$.push(ut);let B=new ke(1.1,.3,8,8);B.rotateZ(Math.PI/2),B.scale(1,.8,1),B.translate(vt+.5,-1.7,Tt),xt.push(B)}t($,e({color:"#f2ede2",side:Ee})),t(xt,e({color:"#e4e4e0",r:.4}))}for(let D=70;D<Se;D+=9){if(x(D)||Kt()<.8)continue;let U=Xt(D,i(D,1)+3.1);En(U.x,U.z)<2.4||s.parked.push([U.x,n(U.x,U.z)+.25,U.z,U.h,Kt()*8|0,Kt()*6|0])}}var Sc=[];function L1(s){let{mesh:t,S:e,H:n,side:i,t:r,scene:a,addBox:l,lamps:o,reds:c,M:h,std:f}=s,{put:u,flush:d}=Uu(s),p=[],x=(w,_,R)=>En(w,_)>R&&!p.some(I=>Math.hypot(I[0]-w,I[1]-_)<I[2]+R*.8),b=[],m=[],v=[],M=[],S=[],E=[];for(let w=0;w<2600&&p.length<74;w++){let _=Ct(-660,540),R=Ct(-490,580),I=Ct(30,64),T=Ct(24,42),L=Ct(11,22),N=Math.hypot(I,T)/2;if(!x(_,R,N+3.5))continue;p.push([_,R,N]);let z=Kt()<.25,D=n(_,R);if(u(_,R,I,T,L,0,z?0:5,{rich:1}),!z&&Kt()<.55){let U=Math.floor(I/8);for(let O=0;O<U;O++){let X=-I/2+O*I/U,ht=X+I/U;b.push(as([X,L,-T/2,ht,L,-T/2,X,L+3.6,-T/2,X,L,T/2,ht,L,T/2,X,L+3.6,T/2].map((ft,bt)=>ft+[_,D,R][bt%3]),null,null,[0,2,1,3,4,5,2,5,1,1,5,4,0,3,2,2,3,5]))}}if(Kt()<.34){let U=_+Ct(-I*.3,I*.3),O=R+Ct(-T*.3,T*.3),X=Ct(36,64),ht=new ke(1.5,2.6,X,20,1),ft=ht.attributes.uv;for(let bt=0;bt<ft.count;bt++)ft.setXY(bt,ft.getX(bt)*3,ft.getY(bt)*X/6);ht.translate(U,X/2,O),m.push(ht);for(let bt of[.965,.86]){let $=new ke(1.62+(1-bt)*1.1,1.68+(1-bt)*1.1,2.2,20,1,!0);$.translate(U,X*bt,O),v.push($)}c.push([U,X+1.2,O]),Sc.push([U,X,O])}}d();for(let w=0;w<900&&M.length<54;w++){let _=Ct(-560,440),R=Ct(-400,480),I=Ct(4.5,9);if(!x(_,R,I+3.5))continue;p.push([_,R,I]);let T=n(_,R);if(Kt()<.3){let L=new Li(I,26,18);L.translate(_,T+I+2.4,R),M.push(L);for(let N=0;N<7;N++){let z=N/7*6.283,D=new ke(.22,.22,I+2,7);D.translate(_+Math.cos(z)*I*.86,T+I/2,R+Math.sin(z)*I*.86),E.push(D)}}else{let L=Ct(8,15),N=new ke(I,I,L,30);N.translate(_,T+L/2-.5,R),M.push(N);let z=new ns(I*1.01,I*.22,30);z.translate(_,T+L-.5+I*.11,R),M.push(z)}}t(b.map(w=>(w=w.toNonIndexed(),w.computeVertexNormals(),w)),e({color:"#7b7f80",r:.6,m:.35,side:Ee})),t(m,e({map:r.beton,color:"#b4a79a"})),t(v,e({color:"#9c3b2e",side:Ee})),t(M,e({color:"#b9b8b0",r:.48,m:.35}));let A=[[],[],[],[],[]];for(let w=10;w<Se;w+=8.3){let _=Math.floor(w/84)%2?1:-1;if(Math.floor(w/42)%4===3)continue;let R=Xt(w,i(w,_)+_*3.4);if(En(R.x,R.z)<2)continue;let I=1+(Kt()*3|0);for(let T=0;T<I;T++){let L=new nn(2.7,2.65,7.7);L.rotateY(R.h+Ct(-.012,.012)),L.translate(R.x,R.y+1.3+T*2.68,R.z),A[Kt()*5|0].push(L)}}A.forEach((w,_)=>t(w,zp(e,_)));for(let w of[60,430,740,1010,1330,1560,1860,2040]){let _=ye(w),R=os(_,1)+2,I=os(_,-1)+2,T=Xt(w,(R-I)/2),L=R+I;[[.34,7.4],[.24,8.1],[.42,8.9]].forEach(([N,z],D)=>{let U=new ke(N,N,L+9,12);U.rotateZ(Math.PI/2),U.rotateY(T.h),U.translate(T.x+T.tx*(D-1)*.9,T.y+z,T.z+T.tz*(D-1)*.9),S.push(U)});for(let N of[R,-I])for(let z of[-.8,.8]){let D=Xt(w+z,N);l(E,.28,10,.28,D.x,D.y+4.4,D.z,T.h)}for(let N of[6.95,8.4])for(let z of[-.8,.8]){let D=Xt(w+z,(R-I)/2);l(E,L,.24,.2,D.x,T.y+N,D.z,T.h)}}let g=[];for(let w of[250,1230,1800]){let _=ye(w),R=os(_,1)+7,I=os(_,-1)+7,T=Xt(w,(R-I)/2);for(let N of[R,-I])for(let z of[-5,5]){let D=Xt(w+z,N);l(g,.9,26,.9,D.x,D.y+11,D.z,T.h)}for(let N of[-5,5]){let z=Xt(w+N,(R-I)/2);l(g,R+I+24,1.8,1,z.x,T.y+24.6,z.z,T.h);for(let D=-6;D<=6;D++){let U=Xt(w+N,(R-I)/2+D*(R+I)/13);l(g,.2,1.6,.2,U.x,T.y+26.2,U.z,T.h)}l(g,R+I+24,.2,.2,z.x,T.y+27,z.z,T.h)}let L=Xt(w,3);l(E,4,2.4,7,L.x,T.y+22.6,L.z,T.h),l(E,.1,9,.1,L.x,T.y+16.5,L.z),c.push([T.x,T.y+28,T.z])}t(S,e({color:"#a59d8b",r:.42,m:.6})),t(E,e({color:"#5e6466",r:.55,m:.5})),t(g,e({color:"#b8842a",r:.6,m:.2}));let y=[];for(let w=0;w<900&&y.length<90;w++){let _=Ct(-560,440),R=Ct(-400,480);En(_,R)>9&&!p.some(I=>Math.hypot(I[0]-_,I[1]-R)<I[2]+2)&&y.push([_,n(_,R)-.1,R,Ct(.8,1.4)])}Nu(s,y)}var to=[],Gp=(s,t,e)=>{if(!s)return null;let n=new We;if(n.setAttribute("position",new ze(s.p,3)),n.setAttribute("normal",new ze(s.n,3)),n.setIndex(new ze(s.i,1)),t==="glass"){let i=e?s.c.slice():s.c;if(e)for(let r=3;r<i.length;r+=4)i[r]=Math.max(i[r],i[r-3]>.1&&i[r-2]<.05?.6:.9);n.setAttribute("color",new ze(i,4))}else if(t!=="paint"){let i=s.p.length/3,r=new Float32Array(i*3);for(let a=0;a<i;a++)r.set(s.c.subarray(a*4,a*4+3),a*3);n.setAttribute("color",new ze(r,3)),n.setAttribute("rm",new ze(s.r,4,!0))}return n},Fu=[-1,5,1,8];function wc(s){typeof s=="string"&&(s=Ke.findIndex(u=>u.id===s));let t=!!Rn.car.m[s].paint[0];if(to[s]&&to[s].has0===t)return to[s];let e=Rn.car.m[s],n=Rn.car.meta[s],i=to[s],r={i:s,has0:t,lod:[],wh:[]};for(let u of[0,1,2]){if(i&&i.lod[u]&&!(u===0&&t)){r.lod[u]=i.lod[u],r.wh[u]=i.wh[u];continue}let d=u===0&&!t?1:u,p={};for(let b of["paint","det","int","hl","tl","glass","sw"]){let m=Gp(e[b]&&e[b][d],b,d);m&&(p[b]=m)}r.lod[u]=p;let x=e.w0[d];r.wh[u]=Gp(x,"det",d)}let a=u=>n.w.find(d=>d[0]===u),l=a("Wheel_FL"),o=a("Wheel_RL"),c=n.bb[0],h=n.bb[1];r.wb=[l[3],o[3]],r.tr=[l[1],o[1]],r.wr=l[2],r.wrr=o[2],r.top=h[1],r.len=h[2]-c[2],r.zf=h[2],r.zb=c[2],r.wd=Math.min(1.02,h[0]-.06);let f=n.sw.t;return r.sw=n.sw,r.hood=[0,n.hy+.25,l[3]-.35],r.eye=[f[0],f[1]+.33,f[2]-.56],r.front=[0,.55,h[2]+.12],r.hl=n.hl,r.tl=n.tl,r.ex=n.ex||[.45,.3,c[2]+.1],r.exc=Math.abs(r.ex[0])<.12,r.back=[c[2],n.tl[1]],r.fr=[n.hl[2],n.hl[1]],to[s]=r}var D1=`uniform vec4 uI[6];uniform float uD;varying float vC;
float dh(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,17.7)))*43758.5);}
float dn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z);}
void ezik(inout vec3 p,inout vec3 n){vC=0.;if(uI[0].w+uI[1].w+uI[2].w+uI[3].w+uI[4].w+uI[5].w<.004)return;vec3 q=p,b=vec3(0.);float t=0.;for(int i=0;i<6;i++){vec4 I=uI[i];if(I.w<.004)continue;float k=smoothstep(1.15,.05,distance(q*vec3(1.,1.15,1.),I.xyz*vec3(1.,1.15,1.)))*I.w;if(k<=0.)continue;b+=normalize(vec3(0.,.55,I.z*.45)-I.xyz)*k;t+=k;}
 if(t<=0.)return;vec3 w=vec3(dn(q*6.3),dn(q*6.3+31.),dn(q*6.3+77.))-.5;p+=b*(.95+dn(q*4.7)*.8)+w*t*.55;n=normalize(n+w*min(1.,t*4.2)*1.7);vC=min(1.,t*3.2);}
`,Ou=(s,t="")=>s.replace("#include <common>",`#include <common>
`+D1+t).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 dP=position;ezik(dP,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=dP;"),Vp=()=>({uI:{value:[...Array(6)].map(()=>new Ne(0,0,0,0))},uD:{value:0},uB:{value:0}}),Hp=`float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`;function Bu(s,t,e,n=Vp()){let i={uK:{value:e||0},uC:{value:new Ft},uH:{value:0},uT:{value:0},...n},r=new Ft(t),a=r.r*.3+r.g*.6+r.b*.1;i.uC.value.set(a>.3?"#14161b":"#dfe2e6");let l={color:r},o=s==="yuksek"?new wa({...l,roughness:.42,metalness:.55,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1}):s==="orta"?new zn({...l,roughness:.22,metalness:.42,envMapIntensity:1.08}):new Jn(l);return o.onBeforeCompile=c=>{Object.assign(c.uniforms,i),c.vertexShader=Ou(c.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),c.fragmentShader="varying vec3 vP;varying float vC;uniform float uK,uD,uH,uT,uB;uniform vec3 uC;"+Hp+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float k=0.;float ax=abs(vP.x);if(uK>.5&&uK<1.5)k=step(.1,ax)*step(ax,.3);else if(uK<2.5&&uK>1.5)k=step(vP.y,.6);else if(uK<3.5&&uK>2.5)k=step(.0,sin((vP.z*1.+vP.y*1.6)*3.4))*step(vP.z,.6)*step(-1.7,vP.z);else if(uK<4.5&&uK>3.5){vec2 h=vec2(vP.z,vP.y+vP.x*.8)*7.;h.x+=.5*mod(floor(h.y),2.);vec2 f=abs(fract(h)-.5);k=step(max(f.x,f.y),.36)*smoothstep(.9,-1.2,vP.z);}else if(uK>4.5)k=step(.52,nn(vec2(vP.z*2.2+vP.x,vP.y*9.+vP.z*4.)))*step(vP.z,1.1);
  diffuseColor.rgb=mix(diffuseColor.rgb,uC,k);
  float sx=nn(vec2(vP.z*3.,vP.y*46.+vP.x*9.)),sy=nn(vP.zy*13.+vP.x*7.);float dmg=smoothstep(.72,1.02,sx*.5+sy*.42+vC*.4-(1.-uD)*.36)*step(.02,uD+vC)*.72;
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.2,.2,.205),vec3(.085,.08,.078),sy),dmg);float is=clamp(uB*1.25-nn(vP.zx*2.3+vP.y)*.35,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.011,.01),is);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.62,max(dmg,is));`).replace("#include <clearcoat_pars_fragment>","#include <clearcoat_pars_fragment>").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat*=1.-max(dmg,is);
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.35,.6,.8)*uH*(smoothstep(.16,0.,abs(vP.z-3.+uT*6.))*1.5+.05);`)},o.customProgramCacheKey=()=>"boya4"+s,o.u=i,o}function eo(s,t,e={}){let n=s==="dusuk",i=n?new Jn({vertexColors:!0}):new zn({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:e.env||1});return i.onBeforeCompile=r=>{t&&(Object.assign(r.uniforms,t),r.vertexShader=Ou(r.vertexShader)),r.vertexShader=`attribute vec4 rm;varying vec2 vR;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=rm.xy;`).replace("vec3 transformed=dP;","vec3 transformed=dP;vR=rm.xy;"),r.fragmentShader=`varying vec2 vR;uniform float uB;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vR.x,.85,__B);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vR.y*(1.-__B);").replace("#include <color_fragment>",`#include <color_fragment>
`+(n?"diffuseColor.rgb*=1.-vR.y*.35;":"")+"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.012,.011),__B);").replace(/__B/g,t?"uB*.92":"0.")},i.customProgramCacheKey=()=>"det4"+s+(t?1:0),i}function zu(s,t){let e=s==="dusuk",n=e?new Jn({vertexColors:!0,transparent:!0}):new zn({vertexColors:!0,roughness:.03,metalness:0,transparent:!0,envMapIntensity:s==="yuksek"?1.25:1.1,premultipliedAlpha:!0,side:$n});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.vertexShader=Ou(i.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),i.fragmentShader="varying vec3 vP;uniform float uD,uB;"+Hp+`float cat(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(hh(i+g),hh(i+g+7.));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float cr=0.;if(uD>.3){float w=smoothstep(.3,1.,uD);cr=(1.-smoothstep(.015,.07,cat(vP.zy*vec2(4.,6.)+vP.x*3.)))*step(nn(vP.zy*1.7+vP.x),.25+w*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.6,.62),cr*.8);diffuseColor.a=max(diffuseColor.a,cr*.75);}diffuseColor.rgb*=1.-uB*.8;`).replace("#include <opaque_fragment>",e?"#include <opaque_fragment>":"gl_FragColor=vec4(totalDiffuse*diffuseColor.a+totalSpecular,min(1.,diffuseColor.a+dot(totalSpecular,vec3(.33))));").replace("#include <premultiplied_alpha_fragment>",e?"#include <premultiplied_alpha_fragment>":"")},n.customProgramCacheKey=()=>"cam4"+s,n}var Gu=(s,t,e)=>{let n=Vp(),i=Bu(s,t,e,n);return{dm:n,paint:i,det:eo(s,n),glass:zu(s,n)}};function Vu(s,t,e,n,i){let r=new Tn;for(let[a,l]of[["paint",e.paint],["det",e.det],["int",e.det],["hl",n],["tl",i],["glass",e.glass]]){let o=s.lod[t][a];if(!o)continue;let c=new le(o,l);c.name=a,c.castShadow=a==="paint"||a==="det",c.receiveShadow=a!=="hl"&&a!=="tl",a==="glass"&&(c.renderOrder=3),r.add(c)}if(t===0&&s.lod[0].sw){let a=new Tn,l=new le(s.lod[0].sw,e.det);a.position.set(...s.sw.t),a.quaternion.set(...s.sw.r),l.name="sw",a.add(l),a.name="swp",r.add(a),r.userData.sw=l}return r}var gn=(s,t)=>s+Math.random()*(t-s),js=(s,t)=>{let e=new Ii(new Float32Array(s*t),t);return e.setUsage(Ws),e},Wp=(s,t)=>{for(let e of s)e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0},qp=()=>{let s=new Bs,t=new Je(1,1);return s.index=t.index,s.setAttribute("position",t.attributes.position),s.setAttribute("uv",t.attributes.uv),s},Tc=class{constructor(t,e){this.n=e,this.L=[];let n=this.g=qp();this.p=js(e,4),this.k=js(e,4),this.c=js(e,4),this.y=js(e,1),n.setAttribute("ip",this.p),n.setAttribute("ik",this.k),n.setAttribute("ic",this.c),n.setAttribute("iy",this.y),this.u={t:{value:Rn.tex.patlama},sun:{value:new Ft(1,1,1)},amb:{value:new Ft(.4,.4,.4)},fog:{value:new Ft},fd:{value:0}};let i=new Ce({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Cr,blendSrc:Pr,blendDst:Gs,vertexShader:`attribute vec4 ip,ik,ic;attribute float iy;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;uniform float fd;vec2 cell(float f,vec2 q){return (vec2(mod(f,6.),5.-floor(f/6.))+q)/6.;}
void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);vec2 e=mat2(o,s,-s,o)*position.xy*ip.w;m.xy+=e;sf=(ip.y+e.y-iy)/max(.25,ip.w*.2);gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.38,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}
 vec2 q=uv*.984+.008;if(ik.z<0.)q.x=1.-q.x;float f=clamp(ik.x,0.,35.),i=floor(f);w=f-i;a=cell(i,q);b=cell(min(35.,i+1.),q);h=ik.w;c=ic;c.a*=smoothstep(1.2,5.2,-m.z);fg=1.-exp(-fd*fd*m.z*m.z);}`,fragmentShader:`uniform sampler2D t;uniform vec3 sun,amb,fog;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;void main(){vec3 s=mix(texture2D(t,a).rgb,texture2D(t,b).rgb,w);float al=smoothstep(.04,.96,s.r)*c.a*clamp(sf,0.,1.);if(al<.004)discard;
 vec3 q=c.rgb*(amb+sun*s.b*s.b*.8);q=mix(q,fog,fg);float e=s.g*h;vec3 f=vec3(smoothstep(.1,.5,e)*2.9,smoothstep(.24,.86,e)*2.1,smoothstep(.55,1.15,e)*1.5)*(.35+e);gl_FragColor=vec4((q+f)*al,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new le(n,i),this.m.frustumCulled=!1,this.m.renderOrder=18,t.add(this.m)}add(t){this.L.length>=this.n&&this.L.shift();let e={x:0,y:0,z:0,vx:0,vy:0,vz:0,L:1,s0:1,s1:2,f0:0,f1:35,rot:0,vr:0,fl:Math.random()<.5?1:-1,r:.3,g:.3,b:.3,a:1,h:1,dr:0,dl:0,gy:-1e4,...t};e.l=0,this.L.push(e)}update(t){let e=this.p.array,n=this.k.array,i=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.dl>0)return a.dl-=t,!0;if(a.l+=t,a.l>=a.L)return!1;if(a.dr){let c=Math.exp(-a.dr*t);a.vx*=c,a.vy*=c,a.vz*=c}a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.rot+=a.vr*t;let l=a.l/a.L,o=r++*4;return e[o]=a.x,e[o+1]=a.y,e[o+2]=a.z,e[o+3]=a.s0+(a.s1-a.s0)*(1-(1-l)*(1-l)),n[o]=a.f0+(a.f1-a.f0)*l,n[o+1]=a.rot,n[o+2]=a.fl,n[o+3]=a.h,this.y.array[r-1]=a.gy,i[o]=a.r,i[o+1]=a.g,i[o+2]=a.b,i[o+3]=a.a*Math.min(1,a.f0>3?l*9:1)*(l>.62?1-(l-.62)/.38:1),!0}),this.g.instanceCount=r,this.m.visible=r>0,Wp([this.p,this.k,this.c,this.y],r)}},Ac=class{constructor(t,e){this.n=e,this.L=[];let n=this.g=qp();this.a=js(e,4),this.b=js(e,3),this.c=js(e,3),n.setAttribute("ia",this.a),n.setAttribute("ib",this.b),n.setAttribute("ic",this.c);let i=new Ce({transparent:!0,depthWrite:!1,blending:qn,vertexShader:"attribute vec4 ia;attribute vec3 ib,ic;varying vec2 u;varying vec3 c;void main(){vec4 p=viewMatrix*vec4(ia.xyz,1.),q=viewMatrix*vec4(ib,1.);vec2 d=p.xy-q.xy;float l=length(d);d=l>1e-4?d/l:vec2(0.,1.);vec4 m=mix(q,p,uv.y);float w=max(ia.w,-m.z*.0011);m.xy+=vec2(-d.y,d.x)*position.x*w+d*(uv.y-.5)*w;gl_Position=projectionMatrix*m;u=uv;c=ic*(ia.w/w);}",fragmentShader:`varying vec2 u;varying vec3 c;void main(){float a=1.-abs(u.x*2.-1.);gl_FragColor=vec4(c*a*a*(.15+.85*u.y),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new le(n,i),this.m.frustumCulled=!1,this.m.renderOrder=21,t.add(this.m)}add(t,e,n,i,r,a,l,o,c=.035,h=1){this.L.length>=this.n&&this.L.shift(),this.L.push({x:t,y:e,z:n,vx:i,vy:r,vz:a,l:0,L:l,gy:o,w:c,k:h})}burst(t,e,n,i,r,a,l,o=0,c=0,h=.7){for(let f=0;f<i;f++){let u=gn(0,6.283),d=r*Math.pow(Math.random(),.6);this.add(t,e,n,Math.cos(u)*d+o,gn(.1,1)*a,Math.sin(u)*d+c,gn(.3,1)*h,l,gn(.022,.05),gn(.7,1.4))}}update(t){let e=this.a.array,n=this.b.array,i=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.l+=t,a.l>=a.L)return!1;a.vy-=17*t;let l=Math.exp(-.9*t);a.vx*=l,a.vz*=l,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<a.gy+.03&&a.vy<0&&(a.y=a.gy+.03,a.vy*=-.38,a.vx*=.6,a.vz*=.6);let o=a.l/a.L,c=.028,h=r*3,f=r++*4;e[f]=a.x,e[f+1]=a.y,e[f+2]=a.z,e[f+3]=a.w,n[h]=a.x-a.vx*c,n[h+1]=a.y-a.vy*c,n[h+2]=a.z-a.vz*c;let u=a.k*(1-o*o)*3.4;return i[h]=u*1.5,i[h+1]=u*(.95-.72*o),i[h+2]=u*Math.max(0,.55-.95*o),!0}),this.g.instanceCount=r,this.m.visible=r>0,Wp([this.a,this.b,this.c],r)}},Ec=class{constructor(t,e,n){this.n=e,this.L=[];let i=new nn(1,.09,.7,3,1,2),r=i.attributes.position;for(let a=0;a<r.count;a++){let l=r.getX(a),o=r.getZ(a);r.setY(a,r.getY(a)+Math.sin(l*4+1)*.12+o*o*.35),r.setX(a,l+Math.sin(o*7+l*3)*.16),r.setZ(a,o+Math.sin(l*5)*.13)}i.computeVertexNormals(),this.m=new Wn(i,n,e),this.m.frustumCulled=!1,this.m.count=0,this.m.setColorAt(0,new Ft(1,1,1)),this.m.castShadow=!0,t.add(this.m),this.o=new Ge,this.c=new Ft}add(t,e,n,i,r,a,l,o,c,h=4,f=null){if(this.L.length>=this.n){let d=this.L.shift();d.w=null}let u={x:t,y:e,z:n,vx:i,vy:r,vz:a,s:[l*gn(.6,1.4),l*gn(.7,1.5),l*gn(.4,1.1)],r:gn(.8,1.2)*o.r,g:gn(.8,1.2)*o.g,b:gn(.8,1.2)*o.b,rx:gn(0,6),ry:gn(0,6),wx:gn(-14,14),wy:gn(-9,9),l:h*gn(.7,1.1),gy:c,w:f};return this.L.push(u),u}update(t,e){let n=0,i=this.o;this.L=this.L.filter(r=>{if(r.l-=t,r.l<=0)return!1;r.vy-=20*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t;let a=r.w?r.w.r:.05;if(r.y<r.gy+a&&r.vy<0){r.y=r.gy+a;let o=r.w?.56:.34;r.vy<-1.6?(r.vy*=-o,r.wx*=.7,r.wy=gn(-6,6)):(r.vy=0,r.wx*=Math.exp(-t*(r.w?1:9)),r.wy*=Math.exp(-t*6));let c=Math.exp(-t*(r.w?.5:3.2));r.vx*=c,r.vz*=c}r.rx+=r.wx*t,r.ry+=r.wy*t;let l=Math.min(1,r.l*3);return i.position.set(r.x,r.y,r.z),r.w?(i.rotation.set(r.rx,r.ry,r.vy===0?0:r.wy*.06,"YXZ"),i.scale.setScalar(r.w.r*l),i.updateMatrix(),e(r.w.m,i.matrix),!0):(i.rotation.set(r.rx,r.ry,r.rx*.7),i.scale.set(r.s[0]*l,r.s[1]*l,r.s[2]*l),i.updateMatrix(),this.m.setMatrixAt(n,i.matrix),this.m.setColorAt(n++,this.c.setRGB(r.r,r.g,r.b)),!0)}),this.m.count=n,this.m.visible=n>0,n&&(this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor.needsUpdate=!0)}},Rc=class{constructor(t,e=26){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d"),r=i.createImageData(256,256),a=[...Array(64)].map(()=>gn(.55,1));for(let o=0;o<256;o++)for(let c=0;c<256;c++){let h=(c-128)/128,f=(o-128)/128,u=Math.hypot(h,f),d=(Math.atan2(f,h)/6.2832+.5)*64,p=d|0,x=d-p,b=a[p%64]*(1-x)+a[(p+1)%64]*x,m=Math.max(0,1-Math.pow(u/b,1.5))*(.8+.2*Math.random());r.data[(o*256+c)*4+3]=Math.min(255,m*300)}i.putImageData(r,0,0);let l=new Je(1,1);l.rotateX(-Math.PI/2),this.m=new Wn(l,new dn({map:new xi(n),color:"#0a0908",transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),e),this.m.frustumCulled=!1,this.m.renderOrder=1.3,this.n=e,this.i=0,this.o=new Ge,this.clear(),t.add(this.m)}clear(){let t=new xe().makeScale(0,0,0);for(let e=0;e<this.n;e++)this.m.setMatrixAt(e,t);this.m.instanceMatrix.needsUpdate=!0}add(t,e,n,i,r=0,a=0){let l=this.o;l.position.set(t,e+.045,n),l.rotation.set(r,a,0,"YXZ"),l.scale.set(i,1,i*gn(.8,1.2)),l.updateMatrix(),this.m.setMatrixAt(this.i=(this.i+1)%this.n,l.matrix),this.m.instanceMatrix.needsUpdate=!0}};var k1={gudum(s){s.beginPath(),s.arc(.12,-.12,.36,0,7),s.fill(),s.lineWidth=.13,s.beginPath(),s.arc(.12,-.12,.62,2,3.9),s.stroke(),s.beginPath(),s.moveTo(-.38,.3),s.lineTo(-.78,.72),s.moveTo(-.1,.48),s.lineTo(-.36,.8),s.moveTo(-.58,.02),s.lineTo(-.84,.26),s.stroke()},dalga(s){s.lineWidth=.15;for(let t of[.3,.56,.82])s.beginPath(),s.arc(0,0,t,-.75,.75),s.stroke(),s.beginPath(),s.arc(0,0,t,Math.PI-.75,Math.PI+.75),s.stroke();s.beginPath(),s.arc(0,0,.13,0,7),s.fill()},atis(s){for(let t of[-.52,0,.52])s.beginPath(),s.moveTo(t,-.78+Math.abs(t)*.5),s.lineTo(t+.19,-.2+Math.abs(t)*.5),s.lineTo(t+.11,.5),s.lineTo(t-.11,.5),s.lineTo(t-.19,-.2+Math.abs(t)*.5),s.fill()},simsek(s){s.beginPath(),s.moveTo(.2,-.86),s.lineTo(-.5,.12),s.lineTo(-.06,.12),s.lineTo(-.24,.86),s.lineTo(.52,-.2),s.lineTo(.06,-.2),s.closePath(),s.fill()},mayin(s){s.beginPath(),s.arc(0,0,.4,0,7),s.fill(),s.lineWidth=.15;for(let t=0;t<8;t++){let e=t*Math.PI/4+.39;s.beginPath(),s.moveTo(Math.cos(e)*.4,Math.sin(e)*.4),s.lineTo(Math.cos(e)*.78,Math.sin(e)*.78),s.stroke()}},nitro(s){s.lineWidth=.2,s.lineJoin="miter";for(let t of[-.5,0,.5])s.beginPath(),s.moveTo(-.56,t+.32),s.lineTo(0,t-.14),s.lineTo(.56,t+.32),s.stroke()},kalkan(s){s.lineWidth=.15,s.beginPath(),s.moveTo(0,-.8),s.lineTo(.66,-.52),s.quadraticCurveTo(.66,.42,0,.84),s.quadraticCurveTo(-.66,.42,-.66,-.52),s.closePath(),s.stroke(),s.beginPath(),s.moveTo(0,-.5),s.lineTo(.36,-.34),s.quadraticCurveTo(.36,.24,0,.5),s.closePath(),s.fill()},tamir(s){s.beginPath(),s.rect(-.2,-.72,.4,1.44),s.rect(-.72,-.2,1.44,.4),s.fill()}};function Wu(s,t,e,n,i,r){s.save(),s.translate(e,n),s.scale(i,i),s.fillStyle=s.strokeStyle=r,s.lineCap="butt",k1[t](s),s.restore()}var Hu={};function Xp(s){if(!Hu[s]){let t=document.createElement("canvas");t.width=t.height=96,Wu(t.getContext("2d"),s,48,48,42,ei[s].col),Hu[s]=t.toDataURL()}return Hu[s]}var Mi=s=>new Ft(s),N1=(s,t,e)=>s+(t-s)*e,et=(s,t)=>s+Math.random()*(t-s),U1=Mi("#000"),Oi={};for(let s of Ks)Oi[s]=Mi(ei[s].col);var qu=class{constructor(t,e){this.n=e;let n=new Bs,i=new Je(1,1);n.index=i.index,n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv);let r=l=>{let o=new Ii(new Float32Array(e*l),l);return o.setUsage(Ws),o};this.p=r(4),this.c=r(4),this.k=r(3),n.setAttribute("ip",this.p),n.setAttribute("ic",this.c),n.setAttribute("ik",this.k);let a=new Ce({uniforms:{t:{value:t},me:{value:-1}},transparent:!0,depthWrite:!1,blending:Cr,blendSrc:Pr,blendDst:Gs,vertexShader:"uniform float me;attribute vec4 ip,ic;attribute vec3 ik;varying vec2 u;varying vec4 c;void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);m.xy+=mat2(o,s,-s,o)*position.xy*ip.w;gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.5,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}float i=ik.x;if(ik.z>=0.?abs(ik.z-me)>.5:(ik.z<-1.5&&abs(-ik.z-2.-me)<.5))gl_Position=vec4(9.,9.,9.,1.);u=(vec2(mod(i,8.),3.-floor(i/8.))+uv*.96+.02)/vec2(8.,4.);float f=exp(-pow(max(0.,-m.z)*.0028,2.));c=vec4(ic.rgb*f,ic.a*f);}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec4 c;void main(){vec4 a=texture2D(t,u);gl_FragColor=vec4(c.rgb*a.a,a.a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.m=new le(n,a),this.m.frustumCulled=!1,this.m.renderOrder=20,this.g=n,this.i=0}begin(){this.i=0}add(t,e,n,i,r,a,l,o,c,h,f=-1){let u=this.i;if(u>=this.n)return;this.i++;let d=this.p.array,p=this.c.array,x=u*4;d[x]=t,d[x+1]=e,d[x+2]=n,d[x+3]=i,p[x]=r,p[x+1]=a,p[x+2]=l,p[x+3]=o;let b=this.k.array;b[u*3]=c,b[u*3+1]=h||0,b[u*3+2]=f}end(){this.g.instanceCount=this.i;for(let t of[this.p,this.c,this.k])t.clearUpdateRanges(),t.addUpdateRange(0,this.i*t.itemSize),t.needsUpdate=!0}};function F1(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d"),e=128,n=(a,l)=>{t.save(),t.translate(a%8*e+64,(a>>3)*e+64),t.beginPath(),t.rect(-63,-63,126,126),t.clip(),l(),t.restore()},i=a=>{let l=t.createRadialGradient(0,0,0,0,0,62);a.forEach(([o,c])=>l.addColorStop(o,`rgba(255,255,255,${c})`)),t.fillStyle=l,t.fillRect(-64,-64,128,128)};n(0,()=>i([[0,1],[.12,.75],[.35,.22],[.7,.05],[1,0]])),n(1,()=>{t.strokeStyle="#fff",t.lineWidth=6,t.beginPath(),t.arc(0,0,54,0,7),t.stroke()}),n(2,()=>i([[0,.7],[.5,.42],[1,0]])),n(3,()=>{i([[0,1],[.08,.6],[.25,.1],[1,0]]);let a=t.createLinearGradient(-62,0,62,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(-62,-2.5,124,5)}),n(5,()=>{t.strokeStyle="#fff",t.lineWidth=7;for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.beginPath(),t.moveTo(-50,-22),t.lineTo(-50,-50),t.lineTo(-22,-50),t.stroke()}),n(6,()=>{t.strokeStyle="#fff",t.lineWidth=8,t.beginPath(),t.moveTo(0,-52),t.lineTo(52,0),t.lineTo(0,52),t.lineTo(-52,0),t.closePath(),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.arc(0,0,9,0,7),t.fill()}),n(4,()=>{let a=t.createLinearGradient(-60,0,60,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"#fff"),t.fillStyle=a,t.fillRect(-60,-4,120,8)}),Ks.forEach((a,l)=>n(8+l,()=>{t.beginPath();for(let o=0;o<8;o++){let c=o*Math.PI/4+Math.PI/8;t.lineTo(Math.cos(c)*58,Math.sin(c)*58)}t.closePath(),t.fillStyle="rgba(255,255,255,.13)",t.fill(),t.strokeStyle="#fff",t.lineWidth=5,t.stroke(),Wu(t,a,0,0,37,"#fff")}));for(let a=0;a<12;a++)n(16+a,()=>{t.fillStyle="#fff",t.beginPath(),t.moveTo(-34,-46),t.lineTo(34,-46),t.lineTo(34,12),t.lineTo(0,46),t.lineTo(-34,12),t.fill(),t.globalCompositeOperation="destination-out",t.font='900 52px "Barlow Condensed",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(a+1,0,-14)});let r=new xi(s);return r.colorSpace=ti,r}var Xu=class extends ai{constructor(){super(),this.u={t:{value:null},toneMappingExposure:{value:1},b:{value:0},sat:{value:1},tm:{value:0},vg:{value:1}},this.q=new Es(new Ce({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float b,sat,tm,vg;
#include <tonemapping_pars_fragment>
void main(){vec2 d=u-vec2(.5,.47);float r=dot(d,d);vec3 c=texture2D(t,u).rgb;if(b>.01){float k=b*smoothstep(.03,.34,r)*.075;for(int i=1;i<9;i++)c+=texture2D(t,u-d*k*float(i)/8.).rgb;c/=9.;}
  c=ACESFilmicToneMapping(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c*vec3(.965,1.,1.05),c*vec3(1.03,1.,.965),smoothstep(.05,.75,l));c*=1.-vg*r*.55;c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(u+tm,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;gl_FragColor=vec4(c,1.);}`})),this.needsSwap=!1,this.renderToScreen=!0}render(t,e,n){this.u.t.value=n.texture,this.u.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(null),this.q.render(t)}},Ku=class extends ai{constructor(t){super(),this.w=t,this.needsSwap=!1}render(t,e,n){t.setRenderTarget(n),this.w.drawViews(n.width,n.height)}},Cc=(s,t=Ee)=>new Ce({uniforms:{c:{value:Mi(s)},a:{value:1}},transparent:!0,depthWrite:!1,side:t,blending:qn,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float g=step(.93,fract(p.y*6.))*.25;gl_FragColor=vec4(c*(f*1.15+.03+g*f*.6)*a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Pc=class{constructor(t,e="yuksek"){this.q=e;let n=e==="yuksek",i=e!=="dusuk",r=this.r=new qa({canvas:t,antialias:!n&&i,powerPreference:"high-performance",stencil:!1});r.shadowMap.enabled=i,r.shadowMap.type=Ms,r.setPixelRatio(1),r.toneMapping=Ir,r.toneMappingExposure=1.12,r.autoClear=!1;let a=this.s=new Qi;a.fog=new pa("#000",.002),this.std=i,this.ti=-1;let l=F1();this.sp=new qu(l,2600),a.add(this.sp.m),this.P=[],this.rings=[],this.views=[],this.time=0,this.geo=Ke.map((f,u)=>wc(u)),this.mW=eo(e,null),this.mHL=new dn({color:"#e6edf5"}),this.cars=[],this.flip=new Tc(a,i?460:200),this.spk=new Ac(a,i?700:260),this.deb=new Ec(a,i?170:60,i?new zn({color:"#fff",roughness:.45,metalness:.35}):new Jn({color:"#fff"})),this.sc=new Rc(a),this.pl=[...Array(n?2:0)].map(()=>{let f=new Pa("#ff9a48",0,46,1.7);return a.add(f),{l:f,t:0,L:1,p:0}});let o=(f,u)=>{let d=new Je(1,1);d.rotateX(-Math.PI/2);let p=new Wn(d,new dn(Object.assign({map:f,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4},u)),12);return p.frustumCulled=!1,p.renderOrder=2,a.add(p),p},c=(f,u)=>{let d=document.createElement("canvas");return d.width=d.height=128,f(d.getContext("2d")),new xi(d)};this.dSh=o(c(f=>{f.filter="blur(11px)",f.fillStyle="#000",f.fillRect(29,24,70,80)}),{opacity:i?.62:.85}),this.dUG=o(c(f=>{f.fillStyle="#000",f.fillRect(0,0,128,128);let u=f.createRadialGradient(64,64,10,64,64,64);u.addColorStop(0,"#fff"),u.addColorStop(.5,"#555"),u.addColorStop(1,"#000"),f.fillStyle=u,f.fillRect(0,0,128,128)}),{blending:qn}),this.dHL=o(c(f=>{let u=f.createImageData(128,128);for(let d=0;d<128;d++)for(let p=0;p<128;p++){let x=1-d/127,b=(p-63.5)/64,m=.16+x*.75,v=Math.exp(-Math.pow(b/m,2)*2.6)*Math.pow(1-x,1.3)*Math.min(1,x*9)*1.1,M=(d*128+p)*4;u.data[M]=u.data[M+1]=u.data[M+2]=Math.min(255,v*255),u.data[M+3]=255}f.putImageData(u,0,0)}),{blending:qn,color:"#2a2a28"}),this.dSh.renderOrder=1.5,this.wm=this.geo.map(f=>[0,1].map(u=>{let d=new Wn(f.wh[u],this.mW,64);return d.frustumCulled=!1,d.castShadow=i,d.receiveShadow=!0,d.count=0,d.visible=!1,a.add(d),d})),this.ry=new xe().makeRotationY(Math.PI),this.sun=new Tr("#fff",1),this.hem=new Ea("#fff","#fff",1),a.add(this.sun,this.sun.target,this.hem);{let f=this.sun.shadow,u=n?78:62;f.mapSize.set(n?3072:1536,n?3072:1536),Object.assign(f.camera,{left:-u,right:u,top:u,bottom:-u,near:20,far:420}),f.bias=-4e-4,f.normalBias=.06,this.shK=u}let h=new Li(1,24,16);this.domeM=Cc(ei.simsek.col,$n),this.domes=[...Array(12)].map(()=>{let f=new le(h,this.domeM);return f.visible=!1,f.renderOrder=10,a.add(f),f}),this.sph=h,this.rm=[...Array(10)].map(()=>{let f=new le(new ke(1,.96,.16,48,1,!0),Cc("#ffffff"));return f.visible=!1,f.renderOrder=11,a.add(f),f});{let f=new ke(.11,.11,.9,10).rotateX(Math.PI/2),u=new ns(.11,.34,10).rotateX(Math.PI/2).translate(0,0,.62),d=[],p=(m,v)=>new le(m,i?new zn({color:v,roughness:.35,metalness:.5}):new Jn({color:v})),x=new nn(.5,.02,.24).translate(0,0,-.38),b=new nn(.02,.5,.24).translate(0,0,-.38);this.ms=[...Array(10)].map(()=>{let m=new Tn;return m.add(p(f,"#d9dbdd"),p(u,"#b3261a"),p(x,"#2a2d31"),p(b,"#2a2d31")),m.visible=!1,m.rotation.order="YXZ",a.add(m),m}),this.mi=[...Array(26)].map(()=>{let m=new Tn,v=p(new ke(.62,.72,.2,18),"#23262a");m.add(v);let M=p(new ke(.34,.44,.12,16),"#3a3e44");M.position.y=.15,m.add(M);for(let S=0;S<6;S++){let E=p(new ke(.035,.05,.2,6),"#777d84"),A=S/6*6.283;E.position.set(Math.cos(A)*.5,.17,Math.sin(A)*.5),m.add(E)}return m.visible=!1,a.add(m),m}),this.lp={}}this.wave=[...Array(4)].map(()=>{let f=new le(h,Cc(ei.dalga.col,$n));return f.visible=!1,f.renderOrder=11,a.add(f),f}),this.wv=[];{let f=this.skN=900,u=new We;u.setAttribute("position",new ze(new Float32Array(f*12),3).setUsage(Ws)),u.setAttribute("al",new ze(new Float32Array(f*4),1).setUsage(Ws));let d=[];for(let p=0;p<f;p++){let x=p*4;d.push(x,x+1,x+2,x+1,x+3,x+2)}u.setIndex(d),this.sk=new le(u,new Ce({transparent:!0,depthWrite:!1,side:Ee,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"})),this.sk.frustumCulled=!1,this.sk.renderOrder=1.2,a.add(this.sk),this.skI=0,this.skL={}}this.bl=[...Array(6)].map(()=>{let f=new We;f.setAttribute("position",new ze(new Float32Array(90),3));let u=[];for(let p=0;p<14;p++)u.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2);f.setIndex(u);let d=new le(f,new dn({color:new Ft(3,5,9),transparent:!0,blending:qn,depthWrite:!1,side:Ee,fog:!1}));return d.visible=!1,d.frustumCulled=!1,a.add(d),{m:d,l:0}});{let f=[],u=[];for(let p=0;p<64;p++){let x=p/64*6.283+Math.random()*.08,b=.006+Math.random()*.012,m=.62+Math.random()*.32;for(let[v,M]of[[m,0],[1.7,-b],[1.7,b]])f.push(Math.cos(x+M)*v,Math.sin(x+M)*v,0),u.push(p,v===m?0:1)}let d=new We;d.setAttribute("position",new ve(f,3)),d.setAttribute("q",new ve(u,2)),this.lines=new le(d,new Ce({uniforms:{a:{value:0},t:{value:0},c:{value:new Ft}},transparent:!0,depthTest:!1,depthWrite:!1,blending:qn,side:Ee,vertexShader:"attribute vec2 q;varying float v;uniform float t;void main(){float n=fract(sin(q.x*12.99+floor(t*22.)*7.3)*4375.5);v=q.y*step(.52,n)*n;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying float v;uniform float a;uniform vec3 c;void main(){gl_FragColor=vec4(c*v*a*.09,1.);}"})),this.lines.frustumCulled=!1,this.lines.renderOrder=60,this.lines.visible=!1,a.add(this.lines)}n&&(this.rt=new Ye(16,16,{type:sn,samples:4}),this.cmp=new xc(r,this.rt),this.cmp.addPass(new Ku(this)),this.bloom=new Br(new qt(256,256),.15,.5,1.05),this.cmp.addPass(this.bloom),this.fin=new Xu,this.cmp.addPass(this.fin)),this.tc=new Ft,this.ze=new xe().makeScale(0,0,0),this.mm=new xe,this.o=new Ge,this.o.rotation.order="YXZ",this.w=new Ge,this.nc=$a.map(f=>f[1]&&f[1]!=="oto"?Mi(f[1]):null),this.tcN=mc.map(f=>Mi(f[1])),this.load(Tp())}load(t){if(t===this.ti)return;Fr(t),this.ti=t,this.world&&(this.s.remove(this.world.g),this.world.g.traverse(n=>{if(n.isInstancedMesh&&n.dispose(),n.geometry&&n.geometry.dispose(),n.material){for(let i of["map","roughnessMap","normalMap"])n.material[i]&&n.material[i].isCanvasTexture&&n.material[i].dispose();n.material.dispose()}}),this.envT&&this.envT.dispose(),this.skyT.dispose());let e=this.th=Mc[Ot.theme];this.s.fog.color.set(e.fog),this.s.fog.density=e.fd,this.skyT=Du(this.r,e,this.q==="yuksek"?4096:2048),this.envT=this.std?ku(this.r,this.skyT):null,this.s.environment=this.envT&&this.envT.texture,this.s.environmentIntensity=e.env,this.r.toneMappingExposure=e.exp,this.bloom&&(this.bloom.strength=e.bloom),this.fin&&(this.fin.u.sat.value=e.sat),this.sd=new q(...e.sun[0]).normalize(),this.sun.color.set(e.sun[1]),this.sun.intensity=e.sun[2]*(this.std?1:.8),this.hem.color.set(e.hemi[0]),this.hem.groundColor.set(e.hemi[1]),this.hem.intensity=e.hemi[2]*(this.std?.5:3.6),this.sc.clear(),this.flip.L.length=this.spk.L.length=this.deb.L.length=0;{let n=this.flip.u,i=e.sun[2]*.2;n.sun.value.set(e.sun[1]).multiplyScalar(i*3.1),n.amb.value.set(e.hemi[0]).multiplyScalar(.34*e.env),n.fog.value.set(e.fog),n.fd.value=e.fd}this.world=Bp(this.q,this.skyT),this.s.add(this.world.g),this.park(),this.P.length=0,this.sk.geometry.attributes.al.array.fill(0),this.sk.geometry.attributes.al.needsUpdate=!0,this.skL={}}park(){let t=this.world.parked;if(!t.length)return;let e=[9,10,4,8,2,5,3],n=["#c9ccce","#23262a","#6d7378","#5a2320","#24364d","#8b8574"],i=new Ge,r=this.world.g,a={};t.forEach((u,d)=>{let p=Math.floor(u[0]/190)+"_"+Math.floor(u[2]/190)+"_"+d%2;(a[p]=a[p]||[]).push(u)});let l=0,o=this.q==="yuksek"?"orta":this.q,c=Bu(o,"#ffffff",0),h=eo(o,null),f=zu(o,c.u);for(let u in a){let d=a[u],p=this.geo[e[l++%e.length]],x=(m,v,M,S)=>{let E=new Wn(m.clone(),v,M);return S(E),E.receiveShadow=!0,E.computeBoundingSphere(),r.add(E),E},b=m=>d.forEach((v,M)=>{i.position.set(v[0],v[1],v[2]),i.rotation.set(0,v[3],0),i.scale.setScalar(1),i.updateMatrix(),m.setMatrixAt(M,i.matrix),m.material===c&&m.setColorAt(M,Mi(n[v[5]]))});for(let[m,v]of[["paint",c],["det",h],["glass",f]])if(p.lod[2][m]){let M=x(p.lod[2][m],v,d.length,b);M.castShadow=m==="paint"}x(p.wh[2],h,d.length*4,m=>d.forEach((v,M)=>{for(let S=0;S<4;S++){let E=S<2?0:1,A=(S%2?1:-1)*p.tr[E],g=p.wb[E],y=Math.sin(v[3]),w=Math.cos(v[3]);i.position.set(v[0]+w*A+y*g,v[1]+p.wr,v[2]-y*A+w*g),i.rotation.set(0,v[3]+(S%2?0:Math.PI),0),i.scale.setScalar(p.wr),i.updateMatrix(),m.setMatrixAt(M*4+S,i.matrix)}}))}}resize(t,e,n){let i=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));i===this.W&&r===this.H||(this.W=i,this.H=r,this.r.setSize(i,r,!1),this.cmp&&this.cmp.setSize(i,r))}setCars(t){for(let e of this.cars)this.s.remove(e.g),e.mats.forEach(n=>n.dispose());this.P.length=0,this.cars=t.map(e=>{let n=this.geo[e.car],i=new Tn;i.rotation.order="YXZ";let r=Mi(Sn[e.col]),a=Gu(this.q,Sn[e.col],e.kap),l=new dn({color:"#ff1a2a"}),o=Cc(ei.kalkan.col),c=new ba,h=[0,1,2].map(d=>{let p=Vu(n,d,a,this.mHL,l);return c.addLevel(p,[0,20,55][d],.05),p});i.add(c);let f=Fu[e.rim|0],u=new le(this.sph,o);return u.position.y=.65,u.visible=!1,u.renderOrder=12,i.add(u),this.s.add(i),{g:i,G:n,lod:c,lv:h,car:e.car,wk:null,wm:f<0||f===void 0?e.car:f,wi:[],col:r,tl:l,S:u,sh:o,paint:a.paint,dm:a.dm,mats:[a.paint,a.det,a.glass,l,o],spin:0,ax:0,pv:0,num:e.num||0,neon:(e.neon|0)===1?r:this.nc[e.neon|0],nit:this.tcN[e.nit|0]||this.tcN[0],heal:0}}),this.skL={},this.deb.L.length=0;try{this.r.compile(this.s,this.cc=this.cc||new fn)}catch{}}dent(t,e,n,i,r){let a=this.cars[t],l=this.S&&this.S.cars[t];if(!a||!l||l.shield>0)return;let o=a.G,c=Math.sin(l.h),h=Math.cos(l.h),f=e-l.x,u=i-l.z,d=(M,S,E)=>M<S?S:M>E?E:M,p=f*h-u*c,x=f*c+u*h;p=d(p,-o.wd,o.wd),x=d(x,o.zb+.1,o.zf-.1),Math.abs(p)<o.wd*.7&&Math.abs(x)<o.zf*.7&&(Math.abs(p)/o.wd>Math.abs(x)/o.zf?p=Math.sign(p||1)*o.wd:x=x>0?o.zf-.1:o.zb+.1);let b=d(n-l.y,.45,.85),m=a.dm.uI.value,v=0;for(let M=0;M<6;M++){if(m[M].w>.01&&Math.hypot(m[M].x-p,m[M].z-x)<.75){m[M].w=Math.min(.36,m[M].w+r*.7);return}m[M].w<m[v].w&&(v=M)}m[v].set(p,b,x,Math.min(.34,r))}blast(t,e,n,i,r,a={}){let l=this.flip,o=f=>Math.round(f*(this.std?1:.45)),c=a.vx||0,h=a.vz||0;l.add({gy:i,x:t,y:e+r*.2,z:n,vx:c*.35,vz:h*.35,vy:1.4,L:et(1.25,1.5),s0:r*1.05,s1:r*1.6,f0:0,f1:34,h:1.28,r:.2,g:.18,b:.17,dr:1.2});for(let f=0;f<o(4);f++){let u=et(0,6.28),d=et(.12,.3)*r;l.add({gy:i,x:t+Math.cos(u)*d,y:e+et(0,.25)*r,z:n+Math.sin(u)*d,vx:c*.4+Math.cos(u)*r*.35,vz:h*.4+Math.sin(u)*r*.35,vy:et(.5,3),L:et(.8,1.3),s0:r*.5,s1:r*et(.8,1.1),f0:1,f1:33,h:1.2,r:.17,g:.155,b:.145,dr:2,rot:et(-.6,.6),dl:et(0,.09)})}for(let f=0;f<o(a.sm===void 0?5:a.sm);f++)l.add({gy:i,x:t+et(-.2,.2)*r,y:e+et(.1,.4)*r,z:n+et(-.2,.2)*r,vx:c*.15+et(-.7,.7),vz:h*.15+et(-.7,.7),vy:et(1.2,3),L:et(2.2,3.8),s0:r*.55,s1:r*et(1.1,1.7),f0:19,f1:35,h:.5,r:.105,g:.1,b:.097,a:.85,rot:et(-1,1),vr:et(-.2,.2),dl:et(.15,.5)});for(let f=0;f<o(9);f++){let u=f/9*6.28+et(-.2,.2);l.add({gy:i,x:t+Math.cos(u)*r*.2,y:i+.4,z:n+Math.sin(u)*r*.2,vx:Math.cos(u)*r*1.9,vz:Math.sin(u)*r*1.9,vy:.3,dr:3.4,L:et(.7,1.1),s0:r*.18,s1:r*.55,f0:24,f1:35,h:0,r:.42,g:.41,b:.4,a:.25,rot:et(0,6)})}this.spk.burst(t,e+.3,n,o(a.sp||42),r*2.6,r*1.9,i,c*.4,h*.4,1),a.nosc||this.sc.add(t,i,n,r*.72,a.pt||0,a.ph||0),this.flash(t,e+1,n,r*34,.5,"#ff9a48"),this.part(t,e+.4,n,0,0,0,.09,r*.8,r*1.5,2.6,1.9,1.1,0,0)}flash(t,e,n,i,r,a){if(!this.pl.length)return;let l=this.pl[0];for(let o of this.pl)o.t<l.t&&(l=o);l.l.position.set(t,e,n),l.l.color.set(a),l.p=i,l.t=l.L=r}chunks(t,e,n,i,r,a,l,o=0,c=0){let h=this.cars[t],f=this.deb,u=Mi("#101114"),d=Mi("#a9c0c8");for(let p=0;p<Math.round(r*(this.std?1:.5));p++){let x=et(0,6.28),b=et(.25,1)*a;f.add(e,n,i,o+Math.cos(x)*b,et(1.5,1)*a*.55+et(0,3),c+Math.sin(x)*b,p%4===3?et(.05,.12):et(.14,.42),p%4===3?d:p%2&&h?h.col:u,l,p%4===3?1.6:4.2)}}part(t,e,n,i,r,a,l,o,c,h,f,u,d,p,x){this.P.length>1100&&this.P.shift(),this.P.push({x:t,y:e,z:n,vx:i,vy:r,vz:a,l,L:l,s0:o,s1:c,r:h,g:f,b:u,a:d,k:p||0,gr:x&&x.gr||0,dr:x&&x.dr||0,rot:x&&x.rot||0,gy:e-1})}ring(t,e,n,i,r,a){let l=this.rm[(this.ri=(this.ri||0)+1)%10];l.visible=!0,l.position.set(t,e,n),l.material.uniforms.c.value.set(a),this.rings=this.rings.filter(o=>o.m!==l),this.rings.push({m:l,r:i,l:r,L:r})}events(t){for(let e of t){let n=f=>Math.round(f*(this.std?1:.5)),i=e.c!==void 0&&this.cars[e.c];if(i&&e.t==="block"&&(i.blk=1),i&&e.t==="use"&&e.k==="tamir"){i.heal=1;for(let f of i.dm.uI.value)f.w*=.35}(e.t==="bolt"||e.t==="zap")&&this.bolt(e.x,e.y,e.z,e.t==="zap"?9:46);let r=i&&this.S&&this.S.cars[e.c],a=r?r.ry:(e.y||0)-1,l=this.flip,o=r?r.v*.6:0,c=r?Math.sin(r.h)*o:0,h=r?Math.cos(r.h)*o:0;if(e.t==="land"&&e.p>5){for(let f=0;f<n(Math.min(9,e.p*.7));f++){let u=et(0,6.28),d=et(2,5);l.add({gy:e.y,x:e.x+Math.cos(u),y:e.y+.3,z:e.z+Math.sin(u),vx:Math.cos(u)*d+c*.5,vz:Math.sin(u)*d+h*.5,vy:et(.2,1),dr:2,L:et(.6,1.1),s0:.7,s1:et(1.8,3),f0:25,f1:35,h:0,r:.62,g:.58,b:.52,a:.4,rot:et(0,6)})}e.p>12&&this.spk.burst(e.x,e.y+.1,e.z,n(18),7,3,e.y,c,h,.5)}if(e.t==="sbreak"){let f=Oi.kalkan;for(let u=0;u<n(e.q?8:26);u++){let d=et(0,6.28);this.part(e.x+Math.cos(d)*1.6,e.y+et(.2,1.6),e.z+Math.sin(d)*1.6,Math.cos(d)*et(3,11),et(1,6),Math.sin(d)*et(3,11),et(.3,.6),.5,.05,f.r*2,f.g*2,f.b*2,0,3,{gr:12})}}if(e.t==="fall"&&Ot.theme==="sahil")for(let f=0;f<n(24);f++)this.part(e.x+et(-2,2),-2,e.z+et(-2,2),et(-3,3),et(6,17),et(-3,3),et(.7,1.2),1,3,.5,.55,.6,.35,2,{gr:20});if(e.t==="boom"){let f=e.vx||0,u=e.vz||0;if(this.blast(e.x,e.y,e.z,a,8.2,{vx:f,vz:u,sp:60,sm:7,ph:r?r.h:0}),i){this.chunks(e.c,e.x,e.y+.2,e.z,26,10,a,f*.45,u*.45),i.wk={t:0,x:0,y:0,z:0,vx:f*.42,vy:et(7.5,9.5),vz:u*.42,rx:0,ry:0,rz:0,wx:et(2.5,4.5)*(Math.random()<.5?1:-1),wy:et(-1.6,1.6),wz:et(-3,3)};for(let d=0;d<6;d++)i.dm.uI.value[d].w<.2&&i.dm.uI.value[d].set(et(-1,1)*i.G.wd,et(.45,1),et(i.G.zb,i.G.zf),et(.18,.32));i.dm.uD.value=1;for(let d=0;d<(this.std?3:1);d++){let p=et(0,6.28);this.deb.add(e.x,e.y,e.z,f*.6+Math.cos(p)*7,et(5,11),u*.6+Math.sin(p)*7,1,i.col,a,4.5,{m:i.wm,r:i.G.wr})}}}else if(e.t==="burst"){let f=(e.y||0)-(e.k==="mayin"?.5:.9);if(e.k==="atis"){this.spk.burst(e.x,e.y,e.z,n(16),10,7,f,0,0,.4),l.add({x:e.x,y:e.y,z:e.z,vy:1,L:.4,s0:.8,s1:2.4,f0:3,f1:30,h:1.1,r:.4,g:.38,b:.36,a:.9});for(let u=0;u<2;u++)l.add({x:e.x+et(-.3,.3),y:e.y,z:e.z+et(-.3,.3),vy:et(.6,1.6),L:et(.6,1),s0:.8,s1:2.6,f0:22,f1:35,h:0,r:.4,g:.38,b:.36,a:.5,rot:et(0,6)});this.flash(e.x,e.y+.5,e.z,50,.16,"#ffb468")}else{this.blast(e.x,e.y,e.z,f,e.k==="varil"?7.4:e.k==="mayin"?6.2:5.4,{sp:e.k==="varil"?46:34,sm:e.k==="varil"?6:3});let u=Oi[e.k];if(u)this.flash(e.x,e.y+1.2,e.z,120,.22,ei[e.k].col),this.part(e.x,e.y,e.z,0,0,0,.16,4,8,u.r*1.3+.3,u.g*1.3+.3,u.b*1.3+.3,0,0);else{let d=Mi("#8c2a16");for(let p=0;p<n(7);p++)this.deb.add(e.x,e.y+.3,e.z,et(-9,9),et(5,11),et(-9,9),et(.3,.6),d,f,4)}}}else if(e.t==="hit"){if(i&&r){let f=et(0,6.28);e.p>.6&&this.dent(e.c,e.x+Math.cos(f)*2,e.y,e.z+Math.sin(f)*2,.07+.09*Math.min(1.6,e.p)),this.chunks(e.c,e.x,e.y,e.z,e.p>1.1?9:4,6,a,c,h)}}else if(e.t==="wave"){this.wv.push({c:e.c,r:1});for(let f=0;f<n(16);f++){let u=f/16*6.28;l.add({gy:e.y,x:e.x,y:e.y+.4,z:e.z,vx:Math.cos(u)*32+c,vz:Math.sin(u)*32+h,vy:.5,dr:2.6,L:et(.6,.9),s0:1,s1:4,f0:25,f1:35,h:0,r:.66,g:.6,b:.74,a:.4,rot:et(0,6)})}this.flash(e.x,e.y+1.4,e.z,150,.4,ei.dalga.col)}else if(e.t==="scrape"){let f=e.p;if(this.spk.burst(e.x,e.y,e.z,Math.min(n(34),3+f*1.5|0),3+f*.35,2+f*.22,a,c,h,.55),f>4&&(this.dent(e.c,e.x,e.y,e.z,Math.min(.2,f*.0105)),e.o>=0&&this.dent(e.o,e.x,e.y,e.z,Math.min(.2,f*.0105))),f>8){this.chunks(e.c,e.x,e.y+.1,e.z,Math.min(12,f*.45),3+f*.16,a,c*.8,h*.8);for(let u=0;u<n(3);u++)l.add({x:e.x,y:e.y,z:e.z,vx:c*.5+et(-1,1),vz:h*.5+et(-1,1),vy:et(.5,1.5),dr:1.5,L:et(.6,1.1),s0:.6,s1:et(1.8,3),f0:24,f1:35,h:0,r:.55,g:.53,b:.5,a:.4,rot:et(0,6)})}f>15&&this.flash(e.x,e.y+.4,e.z,34,.1,"#ffd9a0")}else if(e.t==="spark")this.spk.burst(e.x,e.y,e.z,n(12),9,7,(e.y||0)-.8,0,0,.4);else if(e.t==="pick"){let f=Oi[e.k];for(let u=0;u<12;u++){let d=u/12*6.28;this.part(e.x,e.y,e.z,Math.cos(d)*7,et(1,6),Math.sin(d)*7,.3,.25,.04,f.r*1.4,f.g*1.4,f.b*1.4,0,0)}}else if(e.t==="block")this.ring(e.x,e.y+.5,e.z,5,.3,ei.kalkan.col);else if(e.t==="spawn"){if(i){i.wk=null;for(let f of i.dm.uI.value)f.w=0;i.dm.uB.value=0,i.dm.uD.value=0}for(let f=0;f<n(7);f++){let u=f/7*6.28;l.add({gy:e.y,x:e.x,y:e.y+.3,z:e.z,vx:Math.cos(u)*7,vz:Math.sin(u)*7,vy:.4,dr:3,L:.7,s0:.8,s1:2.6,f0:26,f1:35,h:0,r:.8,g:.8,b:.8,a:.32,rot:et(0,6)})}}else if(e.t==="use"&&e.k==="tamir")for(let f=0;f<16;f++)this.part(e.x+et(-1.3,1.3),e.y+et(0,1),e.z+et(-1.6,1.6),0,et(4,9),0,.6,.6,.1,1.2,1.5,2,0,0);else if(e.t==="fin"){let f=Xt(0);for(let u=0;u<50;u++){let d=Mi(Sn[u%10]);this.part(f.x+et(-9,9)*f.tz,f.y+8,f.z+et(-9,9)*-f.tx,et(-4,4),et(2,7),et(-4,4),et(1.4,2.6),.22,.2,d.r*.7,d.g*.7,d.b*.7,.9,2,{gr:6,dr:1.2})}}}}bolt(t,e,n,i,r){let a=this.bl[this.bi=((this.bi||0)+1)%6],l=a.m.geometry.attributes.position,o=l.array,c=0,h=0,f=et(0,3.14),u=i>20?.32:.12;for(let d=0;d<15;d++){let p=d/14;d<14?(c=et(-1,1)*i*.055*Math.min(1,(1-p)*3),h=et(-1,1)*i*.055*Math.min(1,(1-p)*3)):c=h=0;for(let x of[0,1]){let b=(d*2+x)*3,m=(x?1:-1)*u*(1.2-p*.7);o[b]=t+c+Math.cos(f)*m,o[b+1]=e+i*(1-p),o[b+2]=n+h+Math.sin(f)*m}}if(l.needsUpdate=!0,a.l=r?.09:.26,a.m.visible=!0,r){this.spk.burst(t,e+.1,n,3,5,4,e,0,0,.35);return}this.part(t,e+.5,n,0,0,0,.12,3.4,5.5,.8,1.5,2.8,0,0),this.flash(t,e+3,n,i>20?420:90,.3,"#8fc4ff"),i>20&&(this.sc.add(t,e,n,4),this.spk.burst(t,e+.2,n,26,10,8,e,0,0,.7))}skid(t,e,n,i,r,a,l){let o=t*2+e,c=this.skL[o],h=.13,f=[n[0]-l*h,i,n[2]+a*h,n[0]+l*h,i,n[2]-a*h];if(r<=0){this.skL[o]=null;return}if(!(c&&Math.hypot(c.a[0]-f[0],c.a[2]-f[2])<.7)){if(c&&Math.hypot(c.a[0]-f[0],c.a[2]-f[2])<6){let u=this.skI=(this.skI+1)%this.skN,d=this.sk.geometry.attributes.position,p=this.sk.geometry.attributes.al;d.array.set(c.a,u*12),d.array.set(f,u*12+6),p.array.set([c.l,c.l,r,r],u*4),this.skD=1}this.skL[o]={a:f,l:r}}}update(t,e){this.S=t,this.time+=e;for(let o of this.wm)o[0].count=o[1].count=0;for(let o of this.pl)(o.t>0||o.l.intensity>0)&&(o.t=Math.max(0,o.t-e),o.l.intensity=o.p*(o.t/o.L)**2);this.world.tick(this.time),this.lines.material.uniforms.t.value=this.time;let n=this.sp,i=this.o,r=this.w,a=this.time;n.begin();for(let o of this.world.lamps)n.add(o[0],o[1],o[2],1.7,.9*this.th.lamp,.68*this.th.lamp,.4*this.th.lamp,0,0);{let o=(Math.sin(a*3)*.5+.5)**2;for(let c of this.world.reds)n.add(c[0],c[1],c[2],1.3,1.5*o,.09*o,.05*o,0,0)}if(e>0)for(let o of Sc)Math.random()<.016*e*60&&this.flip.add({x:o[0],y:o[1],z:o[2],vx:et(2,4),vy:et(3.5,5.5),vz:et(-1,1),L:et(6,9),s0:6,s1:28,f0:18,f1:35,h:0,r:.7,g:.7,b:.69,a:.5,rot:et(-1,1)});t.hz.forEach(o=>{o.k==="alev"&&(o.on?(n.add(o.x,o.y+1,o.z,4,.22,.08,.015,0,0),e>0&&Math.random()<e*(this.std?34:14)&&this.flip.add({x:o.x+et(-.6,.6),y:o.y+.5,z:o.z+et(-.6,.6),vy:et(8,12),L:et(.45,.75),s0:1.6,s1:et(3.4,4.6),f0:3,f1:27,h:1.35,r:.2,g:.18,b:.17,a:.95,rot:et(-.7,.7)})):n.add(o.x,o.y+.4,o.z,2.6,.7,.22,.03,0,0))}),this.world.barrels.forEach((o,c)=>{o.visible=!t.solids[c].off}),t.pads.forEach((o,c)=>{if(o.cd>0)return;let h=Oi[o.type],f=o.y+1.25+Math.sin(a*2.1+c)*.1;n.add(o.x,f,o.z,2.5,h.r*.05,h.g*.05,h.b*.05,.62,2),n.add(o.x,f,o.z,1.75,h.r*1.25+.05,h.g*1.25+.05,h.b*1.25+.05,.25,8+Ks.indexOf(o.type)),n.add(o.x,o.y+.12,o.z,1.7,h.r*.22,h.g*.22,h.b*.22,0,0)});let l={};{let o=t.cars.map((c,h)=>{let f=1e9;for(let u of this.views){let d=u.cam.position;f=Math.min(f,(d.x-c.x)**2+(d.z-c.z)**2)}return[f,h]}).sort((c,h)=>c[0]-h[0]);for(let c=0;c<Math.min(o.length,this.q==="yuksek"?6:this.views.length>1?4:3);c++)o[c][0]<3600&&(l[o[c][1]]=1)}t.cars.forEach((o,c)=>{let h=this.cars[c];if(!h)return;let f=o.dead>0,u=f&&h.wk,d=!!u||!f&&!(o.ghost>0&&Math.floor(a*14)%2);h.g.visible=d;let p=h.G,x=o.air?o.ry:o.y,b=Math.max(0,o.y-x),m=Math.sin(o.h),v=Math.cos(o.h);e>0&&(h.ax+=((o.v-h.pv)/e-h.ax)*Math.min(1,e*7),h.pv=o.v);let M=Math.max(-.035,Math.min(.05,-h.ax*.0011));i.position.set(o.x,o.y,o.z),i.rotation.set(o.pitch,o.h,0),i.scale.setScalar(1),i.updateMatrix();let S=this.bm=(this.bm||new xe).copy(i.matrix);if(u){u.t+=e,u.vy-=18*e,u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e,u.rx+=u.wx*e,u.ry+=u.wy*e,u.rz+=u.wz*e;let I=.25+.5*Math.abs(Math.sin(u.rz))+.35*(1-Math.abs(Math.cos(u.rz)))+.3*Math.abs(Math.sin(u.rx));u.y<I-.2&&u.vy<0&&(u.y=I-.2,u.vy<-3&&(this.spk.burst(o.x+u.x,o.ry+.1,o.z+u.z,this.std?26:9,8,5,o.ry,u.vx,u.vz,.7),this.chunks(c,o.x+u.x,o.ry+.4,o.z+u.z,5,6,o.ry,u.vx*.6,u.vz*.6)),u.vy*=-.3,u.vx*=.62,u.vz*=.62,u.wx*=.5,u.wy*=.6,u.wz*=.5),h.g.position.set(o.x+u.x,o.ry+u.y,o.z+u.z),h.g.rotation.set(u.rx,o.h+u.ry,u.rz),h.dm.uB.value=Math.min(1,u.t*2.4),h.dm.uD.value=1,e>0&&Math.random()<e*(this.std?26:10)&&this.flip.add({gy:o.ry,x:o.x+u.x+et(-.7,.7),y:o.ry+u.y+.6,z:o.z+u.z+et(-.9,.9),vx:u.vx*.4,vz:u.vz*.4,vy:et(2,4.5),L:et(.7,1.3),s0:1.5,s1:et(3.4,5),f0:4,f1:34,h:1.25,r:.085,g:.08,b:.077,a:.92,rot:et(-.8,.8)})}else{h.g.position.set(o.x,o.y+(o.sus||0)*.55,o.z),h.g.rotation.set(o.pitch+M,o.h,-o.roll);let I=1-o.hp/Ke[o.car].hp;h.dm.uD.value+=(Math.max(0,I*1.05-.1)-h.dm.uD.value)*Math.min(1,e*4+.001),h.dm.uB.value=Math.max(0,I-.72)*.9}h.heal=Math.max(0,h.heal-e*1.4),h.paint.u.uH.value=h.heal>0?1:0,h.paint.u.uT.value=1-h.heal,h.blk=Math.max(0,(h.blk||0)-e*3.5),h.sh.uniforms.a.value=(this.std?.42:.26)+h.blk*1.2,h.spin+=o.v*e/p.wr;{let I=h.lv[0].userData.sw;I&&(I.rotation.z+=(o.in.st*1.7-I.rotation.z)*Math.min(1,e*12))}if(h.tl.color.setRGB(1,.03,.025).multiplyScalar(u?.05:o.in.b?5.5:.9),h.S.visible=o.shield>0,h.S.visible){let I=1+h.blk*.14;h.S.scale.set(1.6*I,p.top*.95*I,p.len*.58*I)}let E=d&&!u?1:0,A=o.air?0:o.pitch,g=E/(1+b*.16);i.position.set(o.x,x+.035,o.z),i.rotation.set(A,o.h,0),i.scale.set(3.5*g,1,p.len*1.36*g),i.updateMatrix(),this.dSh.setMatrixAt(c,i.matrix);let y=o.nitro>0||o.bo?h.nit:o.shock>0?Oi.simsek:o.shield>0?Oi.kalkan:null,w=y||h.neon||U1;i.scale.set(4.6*E,1,7*E),i.updateMatrix(),this.dUG.setMatrixAt(c,i.matrix),this.dUG.setColorAt(c,this.tc.copy(w).multiplyScalar((y?.34:.24)*(Ot.theme==="sahil"?.6:1)/(1+b*.35)));let _=l[c]?1:0;if(i.scale.set(12*E*_,1,20*E*_*(o.air?.6:1)),i.position.x+=m*11.8,i.position.z+=v*11.8,i.position.y-=Math.sin(A)*11.8-.02,i.rotation.y=o.h+Math.PI,i.rotation.x=-A,i.updateMatrix(),this.dHL.setMatrixAt(c,Ot.theme==="sahil"?this.ze:i.matrix),h.wi.length=0,d){let I=1e9;for(let L of this.views){let N=L.cam.position;I=Math.min(I,(N.x-o.x)**2+(N.z-o.z)**2)}let T=this.wm[h.wm][I<(this.views.length>2?120:380)?0:1];h.g.updateMatrix();for(let L=0;L<4;L++){if(u&&L!==1)continue;let N=L<2,z=L%2?1:-1,D=N?p.wr:p.wrr;r.position.set(z*p.tr[N?0:1],D-(o.air?.09:0),p.wb[N?0:1]),r.rotation.order="YXZ",r.rotation.set(z>0?h.spin%6.283:-h.spin%6.283,(N?-(o.air?0:Math.atan2(o.vl||0,Math.max(7,Math.abs(o.v)))*.85)-o.in.st*(.46-.3*Math.min(1,Math.abs(o.v)/55)):0)+(z>0?0:Math.PI),0),r.scale.setScalar(D),r.updateMatrix(),this.mm.multiplyMatrices(u?h.g.matrix:S,r.matrix),T.count<64&&(T.setMatrixAt(T.count,this.mm),h.wi.push(T,T.count++))}}if(!d||u)return;let R=(I,T,L)=>[o.x-v*I+m*L,o.y+T-L*Math.sin(o.pitch),o.z+m*I+v*L];for(let I of[1,-1]){let T=R(I*p.tl[0],p.tl[1],p.zb-.05);o.in.b&&n.add(T[0],T[1],T[2],.75,.62,.03,.02,0,0),Ot.theme!=="sahil"&&(T=R(I*p.hl[0],p.hl[1],p.hl[2]+.04),n.add(T[0],T[1],T[2],.62,.34,.36,.36,0,0))}if(h.num&&n.add(o.x,o.y+p.top+1.45,o.z,1,h.col.r*1.2+.12,h.col.g*1.2+.12,h.col.b*1.2+.12,.9,15+h.num,0,-2-c),o.lock>=0&&t.cars[o.lock]&&!(o.dead>0)){let I=t.cars[o.lock],T=Math.min(1,o.lockT/.5),L=3.2+(1-T)*4;n.add(I.x,I.y+.8,I.z,L,2.4,T<1?1.6:.25,T<1?.5:.15,0,T<1?5:6,T<1?a*3:0,c)}if(e>0){let I=e*60;if(o.nitro>0||o.bo)for(let N of p.exc?[0]:[1,-1]){let z=h.nit,D=o.nitro>0?1.25:.85,U=R(N*p.ex[0],p.ex[1],Math.min(p.ex[2],p.zb+.12)-.06);for(let O of[0,.5])this.part(U[0]-m*o.v*e*O,U[1],U[2]-v*o.v*e*O,m*o.v*.82,et(-.2,.5),v*o.v*.82,.1*D,.36*D,.05,z.r*1.5+.25,z.g*1.5+.25,z.b*1.5+.25,0,0);n.add(U[0],U[1],U[2],.55*D,z.r*1.1+.5,z.g*1.1+.5,z.b*1.1+.5,0,0)}let T=!o.air&&(o.drift>.3?Math.min(1,Math.abs(o.vl||0)/9):o.in.b&&o.v>24?.28:Math.abs(o.vl||0)>4.2?.3:0);for(let N of[0,1]){let z=R((N?1:-1)*p.tr[1],.2,p.wb[1]);if(this.skid(c,N,z,o.y+.028,T*.7,m,v),T>.12&&Math.random()<(this.std?.36:.18)*I*Math.min(1,T+.25)){let D=Ot.theme==="sanayi"?.72:.86;this.flip.add({gy:o.y,x:z[0],y:z[1]+.1,z:z[2],vx:m*o.v*.3+et(-1,1),vz:v*o.v*.3+et(-1,1),vy:et(.5,1.7),dr:1.1,L:et(.8,1.7),s0:.6,s1:et(2.2,3.9),f0:24,f1:35,h:0,r:D,g:D*.99,b:D*.97,a:.3*T+.03,rot:et(0,6),vr:et(-.6,.6)})}}if(o.shock>0&&Math.random()<.7*I){let N=R(et(-1,1),et(.3,1.4),et(-2,2));this.part(N[0],N[1],N[2],m*o.v+et(-3,3),et(-2,3),v*o.v+et(-3,3),.18,1.5,.4,.5,1.4,3,0,4,{rot:et(0,6)})}let L=o.hp/Ke[o.car].hp;if(L<.45&&Math.random()<(this.std?.3:.14)*I*(1.2-L)){let N=R(et(-.3,.3),p.hood[1]-.2,p.wb[0]),z=L<.2;this.flip.add({x:N[0],y:N[1],z:N[2],vx:m*o.v*.62,vz:v*o.v*.62,vy:et(1,2.4),L:et(.6,1.1),s0:z?.7:.5,s1:et(1.8,3),f0:z?5:21,f1:35,h:z?1.2:0,r:.15,g:.145,b:.14,a:z?.9:.5,dr:.8,rot:et(-1,1)})}}}),e>0&&(this.flip.update(e),this.spk.update(e),this.deb.update(e,(o,c)=>{let h=this.wm[o][1];h.count<64&&h.setMatrixAt(h.count++,c)}));for(let o of this.wm)for(let c of o)c.visible=c.count>0,c.count&&(c.instanceMatrix.needsUpdate=!0);for(let o of[this.dSh,this.dUG,this.dHL])o.count=t.cars.length,o.visible=o.count>0,o.instanceMatrix.needsUpdate=!0;this.skD&&(this.skD=0,this.sk.geometry.attributes.position.needsUpdate=this.sk.geometry.attributes.al.needsUpdate=!0);for(let o of this.bl)o.l>0&&(o.l-=e,o.m.visible=o.l>0&&Math.random()<.8);this.wv=this.wv.filter(o=>{let c=t.cars[o.c];return o.r+=44*e,o.r<18&&c}),this.wave.forEach((o,c)=>{let h=this.wv[c];if(o.visible=!!h,h){let f=t.cars[h.c];o.position.set(f.x,f.y+.3,f.z),o.scale.set(h.r,h.r*.42,h.r),o.material.uniforms.a.value=.55*(1-h.r/19)}}),this.dUG.instanceColor&&(this.dUG.instanceColor.needsUpdate=!0);{let o=0,c={};for(let h of t.shots){let f=Oi[h.k],u=this.lp[h.id]||[h.x,h.y,h.z],d=h.x-u[0],p=h.y-u[1],x=h.z-u[2],b=Math.hypot(d,p,x);if(c[h.id]=[h.x,h.y,h.z],h.k==="gudum"){let m=this.ms[o++];m&&(m.visible=!0,m.position.set(h.x,h.y,h.z),b>.05&&m.rotation.set(-Math.atan2(p,Math.hypot(d,x)),Math.atan2(d,x),a*5));let v=b>.05?d/b:0,M=b>.05?x/b:0;if(n.add(h.x-v*.75,h.y,h.z-M*.75,1.5,1.9,1.05,.4,0,0),n.add(h.x-v*.7,h.y,h.z-M*.7,.55,3.4,2.8,1.9,0,0),e>0)for(let S=0;S<(this.std?2:1);S++){let E=S/2;this.flip.add({x:h.x-d*E-v,y:h.y-p*E+et(-.06,.06),z:h.z-x*E-M,vx:et(-.5,.5),vy:et(.1,.7),vz:et(-.5,.5),L:et(.55,.95),s0:.4,s1:et(1.3,2),f0:S?22:7,f1:35,h:S?0:.9,r:.62,g:.61,b:.6,a:.42,rot:et(0,6)})}}else if(n.add(h.x,h.y,h.z,1.1,f.r*1.5,f.g*1.5,f.b*1.3,0,0),e>0&&b>.1)for(let m=0;m<2;m++)this.spk.add(h.x-d*m*.5,h.y,h.z-x*m*.5,d/e*.25,et(-.4,.6),x/e*.25,.12,h.y-2,.07,1.5)}for(this.lp=c;o<this.ms.length;o++)this.ms[o].visible=!1}this.mi.forEach((o,c)=>{let h=t.mines[c];if(o.visible=!!h,!h)return;o.position.set(h.x,h.y+.1,h.z);let f=Oi.mayin,u=Math.sin(a*9+h.x)>.1?1:.12;n.add(h.x,h.y+.42,h.z,.7*u+.2,2.6*u,.22*u,.16*u,0,0),n.add(h.x,h.y+.2,h.z,2.6,.26*u,.03*u,.03*u,0,0),n.add(h.x,h.y+1.7,h.z,.95,f.r*.8,f.g*.8,f.b*.8,.35,8+Ks.indexOf("mayin"))}),this.domes.forEach((o,c)=>{let h=t.domes[c];if(o.visible=!!h&&!(h.arm>0),h&&h.arm>0&&n.add(h.x,h.y+.5,h.z,9*(1+h.arm),.3,.9,2,0,1),o.visible){if(o.position.set(h.x,h.y,h.z),o.scale.set(4.6,5.2,4.6),e>0&&Math.random()<e*5){let f=et(0,6.28),u=et(.6,3.9);this.bolt(h.x+Math.cos(f)*u,h.y,h.z+Math.sin(f)*u,et(5,9),1)}if(e>0&&Math.random()<.35){let f=Oi.simsek,u=et(0,6.28);this.part(h.x+Math.cos(u)*3.4,h.y+et(.3,4),h.z+Math.sin(u)*3.4,0,0,0,.14,3,1.5,f.r*2,f.g*2.4,f.b*2.6,0,4,{rot:et(0,6)})}n.add(h.x,h.y+.4,h.z,8,.03,.12,.3,0,0)}}),this.domeM.uniforms.a.value=.2+.1*Math.sin(a*17)*Math.sin(a*41);for(let o of this.P){if(o.l-=e,o.l<=0)continue;if(o.vy-=o.gr*e,o.dr){let u=Math.exp(-o.dr*e);o.vx*=u,o.vy*=u,o.vz*=u}o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e;let c=1-o.l/o.L,h=1-c*c,f=o.k===2&&o.a>0&&o.r<1?o.a*h*1.05:h;n.add(o.x,o.y,o.z,N1(o.s0,o.s1,c),o.r*f,o.g*f,o.b*f,o.a*h,o.k,o.rot)}this.P=this.P.filter(o=>o.l>0),this.rings=this.rings.filter(o=>{if(o.l-=e,o.l<=0)return o.m.visible=!1,!1;let c=1-o.l/o.L,h=1-Math.pow(1-c,3);return o.m.scale.set(o.r*h,8*(1-c)+1,o.r*h),o.m.material.uniforms.a.value=(1-c)*2,!0}),n.end()}drawViews(t,e){let n=this.r;n.setScissorTest(!0);for(let i of this.views){let r=Math.round(i.rect[0]*t),a=Math.round(i.rect[1]*e),l=Math.round(i.rect[2]*t),o=Math.round(i.rect[3]*e),c=n.getRenderTarget();if(c?(c.viewport.set(r,a,l,o),c.scissor.set(r,a,l,o),c.scissorTest=!0,n.setRenderTarget(c)):(n.setViewport(r,a,l,o),n.setScissor(r,a,l,o)),i.cam.aspect!==l/o&&(i.cam.aspect=l/o),i.cam.updateProjectionMatrix(),this.world.sky.position.copy(i.cam.position),this.std){let p=this.views.length<=(this.q==="yuksek"?2:1);this.sun.castShadow!==p&&(this.sun.castShadow=p);let x=new q(0,0,-1).applyQuaternion(i.cam.quaternion);x.y=0,x.normalize().multiplyScalar(this.shK*.62);let b=2*this.shK/this.sun.shadow.mapSize.x,m=this.sun.target.position;m.copy(i.cam.position).add(x),m.x=Math.round(m.x/b/8)*b*8,m.y=Math.round(m.y*2)/2,m.z=Math.round(m.z/b/8)*b*8,this.sun.position.copy(m).addScaledVector(this.sd,210),this.sun.target.updateMatrixWorld()}for(let p of this.cars)for(let x of p.lv)for(let b of x.children)b.name==="glass"&&(b.visible=!(i.mode===3&&this.cars[i.own]===p));let h=i.own!==void 0&&this.cars[i.own],f=h&&i.mode===4&&h.g.visible;f&&this.hideCars([i.own],!0);let u=this.views.length>2?8:this.q==="yuksek"?15:10;for(let p of this.cars)p.lod.levels[1].distance=this.q==="dusuk"?h===p&&this.views.length===1?14:7:u;this.sp.m.material.uniforms.me.value=i.own===void 0?-1:i.own,this.lines.visible=(i.sp||0)>.02,this.lines.material.uniforms.a.value=i.sp||0,this.lines.material.uniforms.c.value.set(i.spc||"#ffffff"),this.sp.m.material.uniformsNeedUpdate=!0,n.clear();let d=[];if(i.own!==void 0&&!(i.mode>1)&&!i.back){let p=i.cam.position,x=this.cars[i.own].g,b=i.camH||0,m=Math.sin(b),v=Math.cos(b);this.cars.forEach((M,S)=>{if(S===i.own||!M.g.visible)return;let E=M.g.position.x-p.x,A=M.g.position.z-p.z,g=E*m+A*v,y=Math.abs(-E*v+A*m);g>-4&&g<4.3&&y<2.1&&d.push(S)}),d.length&&this.hideCars(d,!0)}{let p=this.q==="orta"&&this.views.length===1;n.shadowMap.autoUpdate=!p,p&&(this.sf=(this.sf||0)+1)%2&&(n.shadowMap.needsUpdate=!0)}n.render(this.s,i.cam),d.length&&this.hideCars(d,!1),f&&this.hideCars([i.own],!1),c&&(c.scissorTest=!1,c.viewport.set(0,0,t,e),c.scissor.set(0,0,t,e))}n.setScissorTest(!1),n.getRenderTarget()||n.setViewport(0,0,t,e)}hideCars(t,e){let n=this.zero||(this.zero=new xe().makeScale(0,0,0)),i=this.sv=this.sv||{};for(let r of t){let a=this.cars[r];a.g.visible=!e;for(let l=0;l<a.wi.length;l+=2){let o=a.wi[l],c=a.wi[l+1],h=r*8+l;e?(i[h]=i[h]||new xe,o.getMatrixAt(c,i[h]),o.setMatrixAt(c,n)):o.setMatrixAt(c,i[h]),o.instanceMatrix.needsUpdate=!0}}}draw(t){if(this.views=t,this.cmp){this.r.info.autoReset=!1,this.r.info.reset();let e=this.fin.u,n=t.length===1&&t[0].sp||0;e.b.value=Math.min(1,n*.9),e.vg.value=t.length===1?1:0,e.tm.value=this.time%1,this.cmp.render()}else this.drawViews(this.W,this.H)}},ju=["Yak\u0131n takip","Uzak takip","Kaput","\u0130\xE7eriden","Tampon"],Ic=class{constructor(){this.cam=new fn(60,1.7,.3,2600),this.h=null,this.sh=0,this.look=new q,this.dip=0,this.dv=0,this.n=0,this.e=new ri(0,0,0,"YXZ"),this.pp=new q,this.lk=0}kick(t){this.sh=Math.min(1.2,this.sh+t)}land(t){this.dv-=Math.min(9,t*.45),t>11&&this.kick(Math.min(.5,(t-9)*.045))}update(t,e,n={}){let i=n.mode|0,r=Math.atan2(t.vl||0,Math.max(10,Math.abs(t.v)));(this.h===null||n.snap)&&(this.h=t.h,this.y=t.y,this.v=t.v,this.sd=0,this.nz=0,this.ph=t.h,this.yr=0);let a=t.h-r*.35-this.h;a=Math.atan2(Math.sin(a),Math.cos(a)),this.h+=a*(1-Math.exp(-e*(t.drift>.3?5.5:9)));let l=t.h-this.ph;l=Math.atan2(Math.sin(l),Math.cos(l)),this.ph=t.h,e>0&&(this.yr+=(l/e-this.yr)*(1-Math.exp(-e*5))),this.y+=(t.y-this.y)*(1-Math.exp(-e*(t.air?8:18))),this.v+=(t.v-this.v)*(1-Math.exp(-e*3.5)),this.sh*=Math.exp(-e*6);let o=t.nitro>0?1:t.bo?.6:0;this.nz+=(o-this.nz)*(1-Math.exp(-e*4)),this.dv+=(-120*this.dip-14*this.dv)*e,this.dip+=this.dv*e,this.n+=e*29;let c=Math.min(1.3,Math.max(0,this.v)/62),h=this.sh*this.sh*.42,f=x=>Math.sin(this.n*x)*Math.cos(this.n*x*.73+x)*h,u=n.geo,d=n.back?Math.PI:0,p;if(i<2||!u||t.dead>0){this.wr=(this.wr||0)+((t.dead>0?1:0)-(this.wr||0))*(1-Math.exp(-e*3));let x=i===1,b=u?Math.max(0,u.top-1.35)*.55:0,m=(x?7.9:5.5)+c*.55+this.nz*.45+b*1.6+this.wr*3.2+(u?Math.max(0,-u.zb-2.3)*.8:0),v=(x?2.75:1.95)+b+(t.air?.25:0)+this.wr*1.1,M=this.h+d,S=Math.sin(M),E=Math.cos(M),A=d?0:Math.max(-1.6,Math.min(1.6,-this.yr*2.1));this.cam.position.set(t.x-S*m+f(1.3),this.y+v+this.dip*.4+f(1.7),t.z-E*m+f(1.1)),this.look.set(t.x+S*8-E*A,this.y+(x?.9:1)+this.dip*.2,t.z+E*8+S*A),this.cam.near!==.3&&(this.cam.near=.3),this.cam.up.set(0,1,0),this.cam.lookAt(this.look),h>.01&&this.cam.rotateZ(f(.9)*.05),p=56+c*9+this.nz*7+(n.wide?4:0)}else{let x=i===2?u.hood:i===3?u.eye:u.front;this.e.set(t.pitch*(i===3?.85:1),t.h,-(t.roll||0)*(i===3?.7:1)),this.pp.set(x[0],x[1]+(t.sus||0)*.4+this.dip*.08,d&&i===4?u.back[0]-.1:x[2]).applyEuler(this.e),this.cam.position.set(t.x+this.pp.x+f(1.3)*.4,t.y+this.pp.y+f(1.7)*.4,t.z+this.pp.z+f(1.1)*.4),this.lk+=((d?0:-this.yr*.22-r*.3)-this.lk)*(1-Math.exp(-e*7)),this.e.set(-t.pitch*(i===3?.85:1)-.035,t.h+Math.PI+d+this.lk,(t.roll||0)*(i===3?.6:.85)),this.cam.quaternion.setFromEuler(this.e);let b=i===3?.05:.12;this.cam.near!==b&&(this.cam.near=b),p=(i===3?66:62)+c*8+this.nz*7}this.cam.fov+=(p-this.cam.fov)*(n.snap?1:1-Math.exp(-e*4.5)),this.sp=Math.max(0,c-.9)*.7+this.nz*.7}};function Kp(s,t,e){if(e.c===t.n)e.t==="hit"?s.kick(.4*Math.min(1.6,e.p)):e.t==="boom"?s.kick(1.2):e.t==="land"?s.land(e.p):e.t==="scrape"&&e.p>7&&s.kick(Math.min(.35,e.p*.014));else if((e.t==="boom"||e.t==="burst"&&e.k!=="atis")&&e.x!==void 0){let n=Math.hypot(e.x-t.x,e.z-t.z);n<22&&s.kick(.75*(1-n/22))}}var Lc=class{constructor(){this.cam=new fn(40,1.7,.3,2600),this.t=0,this.mode=0,this.id=0,this.p=new q}update(t,e){this.t-=e;let n=t.cars[this.id];if(this.t<=0||!n||n.dead>0&&this.t<4){this.t=6,this.mode=(this.mode+1)%3;let r=[...t.cars].sort((c,h)=>c.pos-h.pos).filter(c=>!(c.dead>0)),a=r.filter(c=>c.human),l=a.length&&Math.random()<.7?a:r.slice(0,5);n=l[Math.random()*l.length|0]||t.cars[0],this.id=t.cars.indexOf(n);let o=Xt(n.s+75,Math.random()<.5?7:-7);this.p.set(o.x,o.y+et(1.2,5.5),o.z),this.a=et(-.5,.5)}let i=this.cam;if(this.mode===0){i.position.copy(this.p);let r=Math.hypot(n.x-this.p.x,n.z-this.p.z);i.fov=Math.max(16,Math.min(62,1100/Math.max(10,r))),i.lookAt(n.x,n.y+.8,n.z),r>120&&(this.t=0)}else if(this.mode===1){let r=n.h+Math.PI+this.a;i.position.set(n.x-Math.sin(r)*9,n.y+2.2,n.z-Math.cos(r)*9),i.fov=52,i.lookAt(n.x,n.y+.9,n.z)}else i.position.set(n.x-Math.sin(n.h)*15,n.y+8.5,n.z-Math.cos(n.h)*15),i.fov=56,i.lookAt(n.x+Math.sin(n.h)*10,n.y,n.z+Math.cos(n.h)*10)}},Dc=class{constructor(t){let e=this.r=new qa({canvas:t,antialias:!0});e.setPixelRatio(Math.min(2,devicePixelRatio||1)),e.toneMapping=Ir,e.toneMappingExposure=.8,e.shadowMap.enabled=!0,e.shadowMap.type=Ms,this.s=new Qi,this.s.background=new Ft("#15171a"),this.s.fog=new ma("#15171a",11,24);let n=Du(e,Mc.sanayi,1024);this.s.environment=ku(e,n,1).texture,this.s.environmentIntensity=.62;let i=new Tr("#fff1e0",2.6);i.position.set(4,7,3),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16}),i.shadow.bias=-6e-4,i.shadow.radius=5,this.s.add(i),this.cam=new fn(27,1.6,.1,60),this.hlm=new dn({color:"#eef3f8"}),this.tl=new dn({color:"#b3120f"}),this.a=.7,this.g=null;let r=new le(new Os(26,48),new zn({color:"#2a2c2f",roughness:.42,metalness:.1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.s.add(r);let a=document.createElement("canvas");a.width=a.height=128;let l=a.getContext("2d"),o=l.createRadialGradient(64,64,20,64,64,64);o.addColorStop(0,"#fff"),o.addColorStop(1,"#000"),l.fillStyle=o,l.fillRect(0,0,128,128),this.ug=new le(new Je(4,6.4),new dn({map:new xi(a),blending:qn,transparent:!0,depthWrite:!1})),this.ug.rotation.x=-Math.PI/2,this.ug.position.y=.01}set(t){let e=wc(t.car),n=JSON.stringify(t)+e.has0;if(n===this.k)return;if(this.k=n,this.g){this.s.remove(this.g);for(let f of this.ms)f.dispose()}let i=Gu("yuksek",Sn[t.col],t.kap),r=eo("yuksek",null),a=e.has0?0:1,l=Vu(e,a,i,this.hlm,this.tl);this.ms=[i.paint,i.det,i.glass,r];let o=Fu[t.rim|0],c=o<0?e:wc(o);for(let f=0;f<4;f++){let u=new le(c.wh[a],r),d=f<2,p=f%2?1:-1,x=d?e.wr:e.wrr;u.rotation.order="YXZ",u.position.set(p*e.tr[d?0:1],x,e.wb[d?0:1]),u.scale.setScalar(x),u.rotation.y=(d?.3:0)+(p>0?0:Math.PI),u.castShadow=!0,l.add(u)}let h=$a[t.neon|0][1];this.ug.visible=!!h,h&&this.ug.material.color.set(h==="oto"?Sn[t.col]:h).multiplyScalar(.4),l.add(this.ug),this.s.add(l),this.g=l}draw(t){let e=this.r.domElement,n=e.clientWidth,i=e.clientHeight;if(!n||!i||!this.g)return;(this.w!==n||this.h!==i)&&(this.w=n,this.h=i,this.r.setSize(n,i,!1),this.cam.aspect=n/i,this.cam.updateProjectionMatrix()),this.a+=t*.35;let r=Math.max(9,13.5/this.cam.aspect);this.cam.position.set(Math.sin(this.a)*r,1.9,Math.cos(this.a)*r),this.cam.lookAt(0,.62,0),this.r.render(this.s,this.cam)}};var jp=new URLSearchParams(location.search),Yp=window.VOLTAJ_AYAR||{},no=jp.get("mq"),Jp=no?[no]:Yp.mqtt||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],Vr=new TextEncoder,O1=new TextDecoder,kc=s=>{let t=Vr.encode(s);return[t.length>>8,t.length&255,...t]},Nc=(s,t)=>{let e=t.length,n=[];do{let r=e&127;e>>=7,e&&(r|=128),n.push(r)}while(e);let i=new Uint8Array(1+n.length+t.length);return i[0]=s,i.set(n,1),i.set(t,1+n.length),i},B1=self.crypto&&crypto.subtle,Uc=class{constructor(t){this.q=Promise.resolve(),this.last=0,this.ready=B1?(async()=>{let e=await crypto.subtle.importKey("raw",Vr.encode(t),"PBKDF2",!1,["deriveBits"]),n=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:Vr.encode("voltaj-v2"),iterations:6e4,hash:"SHA-256"},e,384));this.topic="voltaj/v2/"+[...n.slice(0,16)].map(i=>i.toString(16).padStart(2,"0")).join(""),this.k=await crypto.subtle.importKey("raw",n.slice(16),"AES-GCM",!1,["encrypt","decrypt"])})():Promise.reject(Error("https")),this.ready.catch(()=>{})}seal(t,e,n){t=Object.assign({},t,{_n:this.last=Math.max(this.last+1,Date.now())}),this.q=this.q.then(async()=>{let i=crypto.getRandomValues(new Uint8Array(12)),r=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:i,additionalData:Vr.encode(e)},this.k,Vr.encode(JSON.stringify(t)))),a=new Uint8Array(12+r.length);a.set(i),a.set(r,12),n(a)}).catch(()=>{})}async open(t,e){if(t.length<29||t.length>6e4)return null;try{return JSON.parse(O1.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12),additionalData:Vr.encode(e)},this.k,t.slice(12))))}catch{return null}}},Fc=class{constructor(t,e,n,i){this.url=t,this.topics=e,this.on=n,this.up=i,this.ok=!1,this.dead=!1,this.open()}open(){if(this.dead)return;let t;try{t=this.w=new WebSocket(this.url,"mqtt")}catch{return}t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>t.send(Nc(16,[...kc("MQTT"),4,2,0,40,...kc("vj"+Math.random().toString(36).slice(2,12))])),t.onmessage=e=>{let n=new Uint8Array(e.data),i=new Uint8Array(this.buf.length+n.length);i.set(this.buf),i.set(n,this.buf.length),this.buf=i,this.read()},t.onclose=()=>{this.ok=!1,clearInterval(this.pi),this.up&&this.up(!1),this.dead||setTimeout(()=>this.open(),2500)}}read(){for(;;){let t=this.buf;if(t.length<2)return;let e=1,n=0,i=0,r;do{if(e>=t.length)return;r=t[e++],n|=(r&127)<<i,i+=7}while(r&128);if(t.length<e+n)return;let a=t[0]>>4,l=t.slice(e,e+n);if(this.buf=t.slice(e+n),a===2){if(l[1]!==0)continue;let o=[0,1];for(let c of this.topics)o.push(...kc(c),0);this.w.send(Nc(130,o)),this.pi=setInterval(()=>{try{this.w.send(Nc(192,[]))}catch{}},25e3)}else if(a===9)this.ok=!0,this.up&&this.up(!0);else if(a===3){let o=l[0]<<8|l[1];this.on(l.slice(2+o),this)}}}pub(t,e){if(!this.ok||this.w.readyState!==1)return;let n=kc(t),i=new Uint8Array(n.length+e.length);i.set(n),i.set(e,n.length),this.w.send(Nc(48,i))}close(){this.dead=!0;try{this.w.close()}catch{}}},Zp={iceServers:Yp.ice||[{urls:"stun:stun.l.google.com:19302"}]},$p=typeof RTCPeerConnection<"u"&&!jp.has("nortc"),Qp=s=>new Promise(t=>{if(s.iceGatheringState==="complete")return t();let e=setTimeout(t,1800);s.addEventListener("icegatheringstatechange",()=>{s.iceGatheringState==="complete"&&(clearTimeout(e),t())})}),Oc=class{constructor(t,e){this.h=e,this.c=new Map,this.m=[],this.box=new Uc(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=Jp.map(n=>new Fc(n,[this.T+"/h"],(i,r)=>this.box.open(i,"h").then(a=>a&&this.recv(a,r)),()=>e.status(this.m.filter(i=>i.ok).length)))},()=>e.status(-1)),setInterval(()=>{let n=Date.now();for(let i of this.c.values())i.q=0,i.on&&n-i.last>4500&&(i.on=!1,e.leave(i))},700)}recv(t,e){if(typeof t._i!="string"||t._i.length>24||typeof t._k!="string")return;let n=this.c.get(t._i);if(!n){if(t.t!=="hi"||this.c.size>60)return;n={id:t._i,key:t._k,on:!1,n:0,q:0},this.c.set(t._i,n)}if(!(n.key!==t._k||!(t._n>n.n))){if(n.n=t._n,n.m=e,t.t==="offer")return this.answer(n,t.sdp);this.msg(n,t)}}msg(t,e){if(!(++t.q>140)){if(t.last=Date.now(),e.t==="hi"){if(t.w&&e._w!==t.w){if(this.relay(t,{t:"baska",w:e._w}),t.r)try{t.r.send(JSON.stringify({t:"baska",w:e._w}))}catch{}t.pc&&(t.pc.close(),t.pc=t.r=t.f=null)}t.w=e._w}else if(e._w&&t.w!==e._w)return;if(e.t==="p"){if(this.send(t,{t:"q",k:e.p}),t.on||!t.known)return;t.on=!0,this.h.back(t);return}e.t==="hi"&&(t.on=!0,t.known=!0),this.h.msg(t,e)}}async answer(t,e){if(!(!$p||typeof e!="string"))try{t.pc&&t.pc.close();let n=t.pc=new RTCPeerConnection(Zp);n.ondatachannel=i=>{let r=i.channel;r.label!=="r"&&r.label!=="f"||(t[r.label]=r,r.onmessage=a=>{try{this.msg(t,JSON.parse(a.data))}catch{}},r.onclose=()=>{t[r.label]===r&&(t[r.label]=null)})},await n.setRemoteDescription({type:"offer",sdp:e}),await n.setLocalDescription(await n.createAnswer()),await Qp(n),this.relay(t,{t:"ans",sdp:n.localDescription.sdp})}catch{}}relay(t,e){this.box.seal(e,t.id,n=>t.m&&t.m.pub(this.T+"/p/"+t.id,n))}direct(t){return!!(t.r&&t.r.readyState==="open")}send(t,e,n){let i=n?t.f:t.r;if(i&&i.readyState==="open"){if(n&&i.bufferedAmount>6e4)return;try{i.send(JSON.stringify(e))}catch{}}else n||this.relay(t,e)}},io=class{constructor(t,e,n,i){this.id=e,this.key=n,this.h=i,this.last=0,this.ping=0,this.m=[],this.n=0,this.w=Math.random().toString(36).slice(2,9),this.box=new Uc(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=Jp.map(r=>new Fc(r,[this.T+"/p/"+e],(a,l)=>this.box.open(a,e).then(o=>{!o||!(o._n>this.n)||(this.n=o._n,!this.use&&o.t!=="q"&&(this.use=l),this.on(o))}),a=>{a&&i.up()}))},()=>i.fail()),this.iv=setInterval(()=>{!this.joined||this.off||(this.k=(this.k||0)+1,this.kt=performance.now(),this.send({t:"p",p:this.k}),Date.now()-this.last>4e3&&(this.use=null,i.lost()))},1e3)}stop(){this.off=!0,clearInterval(this.iv),this.pc&&this.pc.close();for(let t of this.m)t.close()}on(t){if(!this.off){if(this.last=Date.now(),t.t==="q"){t.k===this.k&&(this.ping=performance.now()-this.kt);return}if(t.t==="baska"){t.w!==this.w&&(this.stop(),this.h.other());return}if(t.t==="ans"){this.pc&&this.pc.signalingState==="have-local-offer"&&this.pc.setRemoteDescription({type:"answer",sdp:t.sdp}).catch(()=>{});return}this.h.msg(t)}}get direct(){return!!(this.r&&this.r.readyState==="open")}async rtc(){if(!(!$p||this.direct||this.busy||this.off)){this.busy=!0;try{this.pc&&this.pc.close();let t=this.pc=new RTCPeerConnection(Zp),e=t.createDataChannel("f",{ordered:!1,maxRetransmits:0}),n=t.createDataChannel("r");e.onmessage=n.onmessage=i=>{try{this.on(JSON.parse(i.data))}catch{}},n.onopen=()=>{this.r=n,this.f=e,this.tries=0,this.h.direct(!0)},n.onclose=()=>{this.r===n&&(this.r=this.f=null,this.h.direct(!1),setTimeout(()=>this.rtc(),1200))},await t.setLocalDescription(await t.createOffer()),await Qp(t),this.relay({t:"offer",sdp:t.localDescription.sdp})}catch{}setTimeout(()=>{this.busy=!1,!this.direct&&(this.tries=(this.tries||0)+1)<4&&this.rtc()},7e3)}}relay(t){this.box.seal(Object.assign({},t,{_i:this.id,_k:this.key,_w:this.w}),"h",e=>{if(this.use)this.use.pub(this.T+"/h",e);else for(let n of this.m)n.pub(this.T+"/h",e)})}send(t,e){let n=e?this.f||this.r:this.r;n&&n.readyState==="open"?n.send(JSON.stringify(t.t==="hi"?Object.assign({_w:this.w},t):t)):this.relay(t)}};var Bi=(s,t,e)=>s<t?t:s>e?e:s,Hr=[1100,2e3,3200,4700,6400,8200],tm=[0,1,2,3,0,0,2,3,3,2,0,1],Bc=[0,15,25,35.5,47,59,96],zc=class{constructor(){this.on=!0,this.eng=[],this.v={motor:.6,efekt:.8},this.B=null,this.last={}}start(){if(this.x){this.x.resume&&this.x.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-16,this.out.ratio.value=5,this.g=e.createGain(),this.g.gain.value=this.on?.85:0,this.out.connect(this.g),this.g.connect(e.destination),this.mo=e.createGain(),this.fx=e.createGain(),this.mo.connect(this.out),this.fx.connect(this.out),this.vol(),e.resume&&e.resume(),Fp().then(n=>{let i=new DataView(n),r=i.getUint32(0,!0),a=i.getUint32(4,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,r))),o=8+r;this.B={};for(let c of l){let h=new Int16Array(n,o+c.o*2,c.n),f=e.createBuffer(1,c.n,a),u=f.getChannelData(0);for(let d=0;d<c.n;d++)u[d]=h[d]/32768;this.B[c.k]=f}}).catch(()=>{})}vol(t,e){t!==void 0&&(this.v.motor=t),e!==void 0&&(this.v.efekt=e),this.x&&(this.mo.gain.value=this.v.motor*this.v.motor*1.5,this.fx.gain.value=this.v.efekt*this.v.efekt*1.35)}mute(t){this.on=!t,this.x&&(this.g.gain.value=t?0:.85)}loop(t,e){let n=this.x,i=n.createBufferSource(),r=n.createGain();return i.buffer=this.B[t],i.loop=!0,r.gain.value=0,i.connect(r),r.connect(e),i.start(0,Math.random()*i.buffer.duration*.9),{s:i,g:r}}play(t,e=1,n=1,i=0,r=0){if(!this.B||!this.B[t]||e<.02)return;let a=this.x,l=a.currentTime;if(this.last[t]&&l-this.last[t]<.045)return;this.last[t]=l;let o=a.createBufferSource(),c=a.createGain();o.buffer=this.B[t],o.playbackRate.value=n*(.96+Math.random()*.08),c.gain.value=Math.min(1,e);let h=o;if(r){let f=a.createBiquadFilter();f.type="lowpass",f.frequency.value=r,h.connect(f),h=f}if(i&&a.createStereoPanner){let f=a.createStereoPanner();f.pan.value=Bi(i,-.8,.8),h.connect(f),h=f}h.connect(c),c.connect(this.fx),o.start()}mk(t){let e=this.x,n=tm[t.car||0],i=e.createBiquadFilter(),r=e.createGain();return i.type="lowpass",i.frequency.value=900,i.Q.value=.3,r.gain.value=0,i.connect(r),r.connect(this.mo),{t:n,f:i,g:r,L:Hr.map(l=>this.loop("e"+n+"_"+l,i)),sk:this.loop("lastik",this.fx),wi:this.loop("ruzgar",this.fx),ro:this.loop("yol",this.fx),rpm:1100,gear:1,cut:0,ld:0}}kill(t){for(let e of[...t.L,t.sk,t.wi,t.ro]){try{e.s.stop()}catch{}e.g.disconnect()}t.g.disconnect()}engines(t){if(!this.x||!this.B)return;let e=this.x.currentTime,n=Bi(e-(this.te||e),0,.1);for(this.te=e;this.eng.length>t.length;)this.kill(this.eng.pop());t.forEach((i,r)=>{let a=this.eng[r];(!a||a.t!==tm[i.car||0])&&(a&&this.kill(a),a=this.eng[r]=this.mk(i));let l=1/Math.sqrt(t.length),o=Math.max(0,Math.abs(i.v)),c=i.dead>0||i.dead===8,h=a.t===3?8300:a.t===0?7400:6300;!c&&!i.air&&(o>Bc[a.gear]*1&&a.gear<6?(a.gear++,a.cut=.13,this.play("vites",.16*l)):a.gear>1&&o<Bc[a.gear-1]*.86&&a.gear--);let f=Bc[a.gear-1]*.52,u=Bi((o-f)/(Bc[a.gear]-f),0,1),d=(i.in&&i.in.g||i.bo||i.nitro>0)&&!(i.in&&i.in.b&&!(i.drift>.3))?1:0,p=1050+(h-1050)*(.24+.76*u)*(a.gear===1?Bi(o/7+.3,.3,1):1);i.air&&d&&(p=h*.97),i.drift>.3&&(p=Math.min(h,p*1.08)),o<1.5&&(p=d?2600:1050),a.cut=Math.max(0,a.cut-n),a.rpm+=(p-a.rpm)*(1-Math.exp(-n*(a.cut>0?22:10))),a.ld+=((a.cut>0?.15:d?1:.28)-a.ld)*(1-Math.exp(-n*14));let x=Bi(a.rpm,900,9e3),b=0;for(;b<4&&x>Hr[b+1];)b++;let m=Bi((x-Hr[b])/(Hr[b+1]-Hr[b]),0,1);a.L.forEach((M,S)=>{M.s.playbackRate.setTargetAtTime(Bi(x/Hr[S],.45,2.2),e,.02),M.g.gain.setTargetAtTime(S===b?Math.cos(m*1.5708):S===b+1?Math.sin(m*1.5708):0,e,.03)}),a.f.frequency.setTargetAtTime((520+x*.36)*(.55+.75*a.ld),e,.04),a.g.gain.setTargetAtTime(c?0:(.13+.27*a.ld+.06*x/8e3)*l*(i.car===8?.3:1),e,.05);let v=i.drift>.3&&!i.air?Bi(Math.abs(i.vl||0)/17,0,1):i.in&&i.in.b&&o>18&&!i.air?.35:!i.air&&Math.abs(i.vl||0)>3.4?.16:0;a.sk.g.gain.setTargetAtTime(c?0:v*.17*l,e,.07),a.sk.s.playbackRate.setTargetAtTime(.82+v*.16+o/600,e,.08),a.wi.g.gain.setTargetAtTime(c?0:Math.pow(o/65,2)*.13*l*(i.bo||i.nitro>0?1.5:1),e,.1),a.wi.s.playbackRate.setTargetAtTime(.7+o/110,e,.1),a.ro.g.gain.setTargetAtTime(c||i.air?0:Bi(o/60,0,1)*.13*l,e,.05),a.ro.s.playbackRate.setTargetAtTime(.6+o/90,e,.1)})}events(t,e){if(!this.x||!this.B)return;let n=0;for(let i of t){let r=e(i),a=(o,c,h,f)=>this.play(o,c*r*r,h,0,f||(r<.55?1400+r*5e3:0)),l=r>.9;if(i.t==="beep"?this.play("say",.5):i.t==="go"&&this.play("basla",.6),i.t==="kill"&&l&&this.play("al",.5,.7),!(r<.12))switch(i.t){case"boom":a("patla",1),a("patla2",.55,.62),this.play("carp",.5*r*r,.7,0,r<.55?1800:0),setTimeout(()=>{a("kirik",.32,.9),a("carp2",.35,.75)},190),setTimeout(()=>a("carp",.3,.62),620);break;case"burst":i.k==="varil"?a("varil",.9):i.k==="atis"?a("carp2",.4,1.3):a("patla2",.8);break;case"wave":a("dalga",.7);break;case"hit":a(i.p>1.2?"carp":"carp2",.6,i.p>1.2?.85:1),i.p>1.2&&a("kirik",.22,1.1);break;case"scrape":n++<2&&(i.p>9?(a("carp",Math.min(.7,i.p*.03),1.05-Math.min(.35,i.p*.012)),i.p>16&&a("kirik",Math.min(.3,i.p*.011),1.05),a("surt",Math.min(.3,i.p*.014),.8)):a("surt",Math.min(.28,.05+i.p*.02)));break;case"pick":l&&this.play("al",.35);break;case"use":({nitro:()=>a("nitro",.65),gudum:()=>a("fuze",.6),atis:()=>a("atis",.5),kalkan:()=>a("kalkan",.45),tamir:()=>a("tamir",.45),mayin:()=>a("mayin",.5),simsek:()=>a("mayin",.3)}[i.k]||(()=>{}))();break;case"bolt":a("simsek",.75);break;case"zap":a("carp2",.4,1.4);break;case"block":a("kalkan",.4,1.3);break;case"sbreak":i.q||a("kirik",.55);break;case"land":i.p>4&&a("inis",Math.min(.6,i.p*.035));break;case"fall":a("patla2",.5,.6);break;case"near":case"dodge":l&&this.play("gec",.5);break;case"jumpok":break;case"lock":l&&this.play("kilit",.4);break;case"lap":l&&this.play("tur",.4);break;case"fin":l&&this.play("bitis",.6);break;case"cyc":l&&this.play("kilit",.22,1.3)}}}alarm(t){if(!this.x||!this.B)return;let e=this.x.currentTime;t<150&&e>(this.al||0)&&(this.al=e+Bi(t/110,.16,.7),this.play("uyari",.3,t<30?1.25:1))}ambient(t,e){if(!this.x||!this.B)return;let n=this.x.currentTime;if(!this.am){this.am={};for(let i of["deniz","sehir"])this.am[i]=this.loop(i,this.fx)}this.am.deniz.g.gain.setTargetAtTime(t==="sahil"?.09*e:0,n,.8),this.am.sehir.g.gain.setTargetAtTime(t==="sahil"?0:.07*e,n,.8)}};var Mt=(s,t,...e)=>{let n=document.createElement(s);t&&(n.className=t);for(let i of e)i!=null&&n.append(i);return n},Fe=(s,t)=>{t=String(t),s._v!==t&&(s._v=t,s.textContent=t)},Vc=s=>(s=Math.max(0,s),Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0")+"."+Math.floor(s*10%10)),so=class{constructor(t=300){let e=1e9,n=-1e9,i=1e9,r=-1e9;for(let d=0;d<ce;d++)e=Math.min(e,qe[d]),n=Math.max(n,qe[d]),i=Math.min(i,Xe[d]),r=Math.max(r,Xe[d]);e-=20,n+=20,i-=20,r+=20,this.x0=e,this.z0=i,this.c=Mt("canvas","map");let a=this.k=(t-28)/(n-e);this.c.width=t,this.c.height=Math.round((r-i)*a+28);let l=this.b=document.createElement("canvas");l.width=t,l.height=this.c.height;let o=l.getContext("2d");o.lineJoin="round";let c=()=>{o.beginPath();for(let d=0;d<=ce;d+=4){let[p,x]=this.p(qe[d%ce],Xe[d%ce]);d?o.lineTo(p,x):o.moveTo(p,x)}o.closePath()};c(),o.strokeStyle="rgba(14,16,18,.7)",o.lineWidth=12,o.stroke(),c(),o.strokeStyle="#eceef0",o.lineWidth=5,o.stroke(),o.lineWidth=3,o.strokeStyle="#e3bb4f",o.beginPath();let h=0;for(let d=0;d<ce;d+=2){let p=Hn[d];if(p!==p||Math.abs(p)<9){h=0;continue}let[x,b]=this.p(qe[d]-Mn[d]*p,Xe[d]+_n[d]*p);h++?o.lineTo(x,b):o.moveTo(x,b)}o.stroke();let[f,u]=this.p(qe[0],Xe[0]);o.fillStyle="#c8371f",o.fillRect(f-2.5,u-10,5,20)}p(t,e){return[this.c.width-14-(t-this.x0)*this.k,this.c.height-14-(e-this.z0)*this.k]}draw(t,e){let n=this.c.getContext("2d");n.clearRect(0,0,this.c.width,this.c.height),n.drawImage(this.b,0,0);let i=(r,a,l)=>{let[o,c]=this.p(r.x,r.z);n.beginPath(),n.arc(o,c,a,0,7),n.fillStyle=l,n.fill()};for(let r of t)r!==e&&!r.human&&i(r,4.5,Sn[r.col]);for(let r of t)r!==e&&r.human&&(i(r,8,"#fff"),i(r,6,Sn[r.col]));e&&(i(e,10,"#fff"),i(e,7,Sn[e.col]))}},Gc=class{constructor(t={}){let e=this.e={};e.pos=Mt("b"),e.of=Mt("i"),e.lap=Mt("span"),e.time=Mt("span"),e.sp=Mt("b"),e.hp=Mt("i"),e.bo=Mt("i"),e.pts=Mt("em"),e.sl=[0,1,2].map(()=>Mt("div","slot")),e.sl.forEach(n=>{n.im=Mt("img"),n.n=Mt("u"),n.append(n.im,n.n)}),e.msg=Mt("div","msg"),e.warn=Mt("div","warn"),e.fl=Mt("div","flash"),e.feed=Mt("div","feed"),e.hit=Mt("div","hitm"),this.map=new so(t.map||300),this.el=Mt("div","hud",e.fl,Mt("div","place",e.pos,e.of),Mt("div","laps",e.lap,e.time,e.pts),Mt("div","slots",...e.sl),Mt("div","spd",Mt("div","hpb",e.hp),Mt("div","hpb bob",e.bo),Mt("div","kmh",e.sp,Mt("small","","km/s"))),Mt("div","mapw",this.map.c),e.feed,e.hit,e.warn,e.msg,t.name?Mt("div","who",t.name):null),t.name&&(this.el.querySelector(".who").style.borderColor=t.col),this.k=0}say(t,e,n=1.4){let i=this.e.msg;i.textContent=t,i.style.color=e||"#fff",i.className="msg",i.offsetWidth,i.className="msg on",this.mt=performance.now()+n*1e3}flash(t){let e=this.e.fl;e.style.boxShadow=`inset 0 0 5em ${t}`,e.className="flash",e.offsetWidth,e.className="flash on"}feed(t,e,n){let i=this.e.feed,r=i.firstChild;if(r&&r._t===t&&performance.now()-r._a<1500){r._n++,r._p+=e,r.lastChild.textContent=(r._n>1?" \xD7"+r._n:"")+(r._p?"  +"+r._p:""),r._a=performance.now();return}let a=Mt("div","",Mt("b","",t),Mt("span","",e?"  +"+e:""));for(a._t=t,a._n=1,a._p=e,a._a=performance.now(),a.style.color=n||"#fff",i.insertBefore(a,i.firstChild);i.children.length>3;)i.removeChild(i.lastChild)}upd(t,e,n){let i=this.e;Fe(i.pos,t.pos),Fe(i.of,"/"+n),Fe(i.lap,t.done?"B\u0130TT\u0130":"TUR "+Math.min(e.laps,Math.max(1,t.lap+1))+"/"+e.laps),Fe(i.time,Vc(typeof t.done=="number"&&t.done>1?t.done:e.t)),Fe(i.sp,Math.round(Math.abs(t.v)*3.6)),Fe(i.pts,t.pts+" puan");let r=Math.round(100*Math.max(0,t.hp/Ke[t.car].hp));i.hp._w!==r&&(i.hp._w=r,i.hp.style.width=r+"%",i.hp.style.background=r<30?"#c9382c":r<60?"#dba04a":"#8fd6a5");let a=Math.round(t.boost);i.bo._w!==a&&(i.bo._w=a,i.bo.style.width=a+"%");let l=t.bo?"#fff":"#58a6cf";i.bo._c!==l&&(i.bo._c=l,i.bo.style.background=l),(t.slots||[]).concat([null,null,null]).slice(0,3).forEach((f,u)=>{let d=i.sl[u],p=f?f.t+f.n:"";d._k!==p&&(d._k=p,d.className="slot"+(f?" on":""),f?(d.im.src=Xp(f.t),d.style.color=ei[f.t].col,d.n.textContent=f.t==="atis"?f.n:""):d.n.textContent="")});let o=t.warn?"G\xDCD\xDCM "+Math.round(t.warnD)+" m \xB7 KA\xC7":t.mineD<45?"MAYIN "+Math.round(t.mineD)+" m":"",c=o?"warn on"+(t.warn?"":" my"):"warn";i.warn.className!==c&&(i.warn.className=c),o&&Fe(i.warn,o),this.mt&&performance.now()>this.mt&&(this.mt=0,i.msg.className="msg");let h=i.feed;for(let f of[...h.children])performance.now()-f._a>1900&&h.removeChild(f);this.k++%4===0&&this.map.draw(e.cars,t)}ev(t,e,n){for(let i of t){if(i.t==="beep"?this.say(i.n,"#fff",.9):i.t==="go"&&this.say("BAS GAZA!","#8fd6a5",1.2),i.t==="hit"&&i.o===e.n){let r=this.e.hit;r.className="hitm",r.offsetWidth,r.className="hitm on"}i.c===e.n&&(i.t==="lap"?this.say(i.n>=n?"SON TUR":"TUR "+i.n,"#fff"):i.t==="fin"?this.say(e.pos+". B\u0130T\u0130RD\u0130N","#e3bb4f",5):i.t==="hit"?this.flash("#c22f26"):i.t==="boom"?this.say("PAR\xC7ALANDIN","#e0604a",1.8):i.t==="fall"?this.say("D\xDC\u015ET\xDCN","#e0604a",1.4):i.t==="kill"?this.feed("Rakip par\xE7aland\u0131",300,"#e0935a"):i.t==="block"?this.flash("#8fcfe0"):i.t==="sbreak"&&!i.q?this.feed("Kalkan k\u0131r\u0131ld\u0131",0,"#8fcfe0"):i.t==="near"?this.feed("Yak\u0131n ge\xE7i\u015F",i.n,"#e3bb4f"):i.t==="drift"?this.feed("Drift",i.n,"#d9c7a0"):i.t==="jumpok"?this.feed(i.k?"Temiz ini\u015F":"U\xE7u\u015F",i.n,"#a9cbd8"):i.t==="dodge"&&this.feed("G\xFCd\xFCmden ka\xE7t\u0131n",100,"#8fd6a5"))}}};var z1=[["H\u0131z",s=>(s.top-58)/10],["\u0130vme",s=>(s.acc-19)/15],["Yol tutu\u015F",s=>(s.grip-36)/23],["Z\u0131rh",s=>s.hp/330],["Drift",s=>s.dr/1.65]],Hc=class{constructor(t,e,n,i){this.o=e,this.xp=n,this.on=i;let r=this.cv=Mt("canvas","gcv");r.setAttribute("aria-label","Se\xE7ili ara\xE7"),this.nm=Mt("b","gn"),this.tg=Mt("span","gt"),this.kl=Mt("p","gk");let a=(c,h,f)=>{let u=Mt("button","",c);return u.type="button",u.setAttribute("aria-label",f),u.onclick=h,u};this.cm=Mt("div","gst"),this.list=Mt("div","gl",...Ke.map((c,h)=>{let f=Mt("button","gc",Mt("b","",c.name),Mt("span","",c.tag));return f.type="button",f.onclick=()=>this.pick(h),f}));let l=(c,h,f)=>Mt("div","gr",Mt("small","",f),Mt("div","gsw",...h.map((u,d)=>{let p=Mt("button");return p.type="button",p._k=c,p._i=d,p.style.background=u==="oto"?"linear-gradient(135deg,#a3161c,#12427e)":u||"#3a4046",p.setAttribute("aria-label",f+" "+(d+1)),p.onclick=()=>{this.o[c]=d,this.draw(1)},p}))),o=(c,h,f)=>{let u=Mt("b"),d=Mt("div","gr gop",Mt("small","",f),Mt("div","",a("\u2039",()=>p(-1),"\xD6nceki "+f),u,a("\u203A",()=>p(1),"Sonraki "+f))),p=x=>{this.o[c]=(this.o[c]+x+h.length)%h.length,this.draw(1)};return d._u=()=>{u.textContent=h[this.o[c]]},d};this.ops=[o("kap",Cp,"Kaplama"),o("rim",Rp,"Jant")],this.sws=[l("col",Sn.slice(0,10),"Renk"),l("neon",$a.map(c=>c[1]),"Neon"),l("nit",mc.map(c=>c[1]),"Nitro")],t.replaceChildren(Mt("div","gv",r,Mt("div","gh",this.nm,this.tg),a("\u2039",()=>this.nav(-1),"\xD6nceki ara\xE7"),a("\u203A",()=>this.nav(1),"Sonraki ara\xE7")),this.kl,this.cm,this.list,...this.sws,...this.ops),t.querySelectorAll(".gv>button")[0].className="gp",t.querySelectorAll(".gv>button")[1].className="gp r",this.see=e.car,this.draw()}open(t){return this.xp()>=Ke[t].xp}nav(t){this.pick((this.see+t+Ke.length)%Ke.length)}pick(t){this.see=t,this.open(t)?(this.o.car=t,this.draw(1)):this.draw()}draw(t){let e=Ke[this.see],n=Ke[this.o.car],i=this.open(this.see);this.nm.textContent=e.name,this.tg.textContent=e.tag,this.kl.textContent=i?"":`Kilitli: ${e.xp.toLocaleString("tr")} puanda a\xE7\u0131l\u0131r. \u015Eu an ${this.xp().toLocaleString("tr")} puan\u0131n var.`,this.cm.replaceChildren(...z1.map(([r,a])=>{let l=Math.max(.04,Math.min(1,a(e))),o=Math.max(.04,Math.min(1,a(n))),c=Mt("u"),h=Mt("i");return c.style.width=l*100+"%",h.style.left=o*100+"%",Mt("div","",Mt("small","",r),Mt("p","",c,this.see!==this.o.car?h:null))})),[...this.list.children].forEach((r,a)=>{r.className="gc"+(a===this.see?" on":"")+(this.open(a)?"":" kl")});for(let r of this.sws)for(let a of r.lastChild.children)a.classList.toggle("on",this.o[a._k]===a._i);for(let r of this.ops)r._u();t===1&&this.on(this.o)}async start(){if(this.raf||this.go)return;this.go=1;try{if(await vc(!1),!this.go)return;this.sr||(this.sr=new Dc(this.cv)),vc(!0).catch(()=>{})}catch{this.cv.style.display="none",this.go=0;return}if(this.go=0,this.raf)return;let t=performance.now(),e=n=>{this.raf=requestAnimationFrame(e),this.sr.set({...this.o,car:this.see}),this.sr.draw(Math.min(.1,(n-t)/1e3)),t=n};this.raf=requestAnimationFrame(e)}stop(){this.go=0,cancelAnimationFrame(this.raf),this.raf=0}},zi=s=>({car:Math.max(0,Math.min(Ke.length-1,s.car|0)),col:Math.max(0,Math.min(9,s.col|0)),rim:Math.max(0,Math.min(3,s.rim|0)),neon:Math.max(0,Math.min(6,s.neon|0)),kap:Math.max(0,Math.min(5,s.kap|0)),nit:Math.max(0,Math.min(3,s.nit|0))});var Bt=s=>document.getElementById(s),Yr=new URLSearchParams(location.search),$r=!!window.VOLTAJ_ONIZLEME,G1=/Tizen|Web0S|webOS|SMART-TV|SmartTV|Android TV|BRAVIA|AFT|VIDAA|Hisense|CrKey|GoogleTV|NetCast|HbbTV/i.test(navigator.userAgent),V1=/iPhone|iPad|Android.*Mobile/i.test(navigator.userAgent),Fn={get(s){try{return localStorage.getItem("voltaj."+s)}catch{return null}},set(s,t){try{localStorage.setItem("voltaj."+s,t)}catch{}}},Xc="ABCDEFGHJKLMNPRSTUVYZ23456789",On="";try{On=sessionStorage.getItem("voltaj.oda")||""}catch{}if(On.length!==6){On="";let s=new Uint32Array(6);(self.crypto||{getRandomValues:t=>{for(let e=0;e<6;e++)t[e]=Math.random()*1e9}}).getRandomValues(s);for(let t of s)On+=Xc[t%Xc.length];try{sessionStorage.setItem("voltaj.oda",On)}catch{}}var $t={pist:Math.max(0,Math.min(2,+(Yr.get("pist")||Fn.get("pist")||0)))|0,bots:8,diff:"orta",laps:3,gfx:Yr.get("gfx")||Fn.get("gfx")||"oto"},of=()=>Fn.get("autoq4")||(G1||V1?"orta":"yuksek"),tn,Vi,ci=1,ge=[],Le=null,we="lobi",Hi=[],Wi=[],Js=[],ls=new Lc,xn=new zc,nf=0,bn={},sf=0,Yu=0,Ju=0,qc=[],qi=0,Kn=[],rf=!1,ne=null,an=[];window.V={get aud(){return xn},get sim(){return Le},get players(){return ge},get mode(){return we},cfg:$t,get world(){return tn},get scale(){return ci},get quality(){return Vi},get G(){return ne},get tvs(){return an},get views(){return Hi}};function Qr(){let s=$t.gfx==="oto"?of():$t.gfx;if(tn&&s===Vi)return;Vi=s;let t=Bt("c"),e=Mt("canvas");if(e.id="c",t.replaceWith(e),tn)try{tn.r.dispose(),tn.r.forceContextLoss()}catch{}ci=s==="yuksek"?1:s==="orta"?.85:.7;try{tn=new Pc(e,s)}catch(n){throw Bt("hata").style.display="flex",n}lo()}function lo(){let s=Math.min(devicePixelRatio||1,2),t=innerWidth*s,e=innerHeight*s,n=Math.min(1,1920/t,1080/e);tn&&tn.resize(t*n,e*n,ci),Wi.forEach(i=>lf(i))}addEventListener("resize",lo);var lf=s=>{let t=s.r;s.el.style.left=t[0]*100+"%",s.el.style.bottom=t[1]*100+"%",s.el.style.width=t[2]*100+"%",s.el.style.height=t[3]*100+"%",s.el.style.fontSize=Math.min(innerHeight*t[3],innerWidth*t[2]*.62)*(t[2]*t[3]<.3?.031:t[2]*t[3]<.6?.0285:.0245)+"px"},em=()=>new URL("kol.html",location.href.split(/[?#]/)[0]).href+(no?"?mq="+encodeURIComponent(no)+(Yr.has("nortc")?"&nortc":""):"")+"#"+(ne&&ne.n?ne.room+"."+ne.n:On);function Kc(){if($r)return;let s=Cf(0,"M");s.addData(em()),s.make();let t=s.getModuleCount(),e=Bt("qr"),n=8;e.width=e.height=(t+4)*n;let i=e.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,e.width,e.height),i.fillStyle="#05060f";for(let r=0;r<t;r++)for(let a=0;a<t;a++)s.isDark(r,a)&&i.fillRect((a+2)*n,(r+2)*n,n,n);Bt("kod").textContent=ne?ne.room:On,Bt("adres").textContent=em().replace(/^https?:\/\//,"").replace(/[?#].*/,"")}var hm=()=>{for(let s=0;s<10;s++)if(!ge.some(t=>t.col===s))return s;return 0},Cs=()=>ge.filter(s=>s.on),H1=s=>s===0||an.some(t=>t.n===s&&t.c.on),Zs=s=>Cs().filter(t=>t.tv===s),um=s=>!!s.c&&(s.tv<0||!!s.ph||!H1(s.tv)||Zs(s.tv).length>4),co=()=>12-Math.max(1,Cs().length),Zu=s=>s>4?"yay\u0131n g\xF6r\xFCnt\xFCs\xFC, herkes arabas\u0131n\u0131 telefonunda g\xF6r\xFCr":s===4||s===3?"d\xF6rde b\xF6l\xFCn\xFCr":s===2?"ikiye b\xF6l\xFCn\xFCr":s?"tam ekran":"yay\u0131n g\xF6r\xFCnt\xFCs\xFC";function nm(s,t){let e=s.some(n=>n[4]!==0);Bt("liste").replaceChildren(...s.map(n=>{let i=Mt("i");return i.style.background=Sn[n[2]],Mt("li",n[3]?"":"kop",i,Mt("b","",n[0]),Mt("span","",Ke[n[1]].name+(n[4]<0?" \xB7 telefon":e?" \xB7 TV "+(n[4]+1):"")))}));for(let n=s.length;n<t;n++)Bt("liste").append(Mt("li","bos",Mt("i"),Mt("span","","Bo\u015F yer")))}var fm=()=>ge.map(s=>[s.name,s.car,s.col,s.on?1:0,s.tv]);function im(s,t){Fe(Bt("v-bot"),t),Fe(Bt("v-zor"),{kolay:"Kolay",orta:"Orta",zor:"Zor"}[s.diff]),Fe(Bt("v-tur"),s.laps);for(let e in hi)document.querySelectorAll("[data-v="+e+"]").forEach(n=>Fe(n,hi[e]?hi[e]*10+"%":"Kapal\u0131"));Fe(Bt("v-pist"),Ka[s.pist].name),Fe(Bt("pistb"),Ka[s.pist].info),Fe(Bt("v-gfx"),{oto:"Otomatik",yuksek:"Y\xFCksek",orta:"Orta",dusuk:"D\xFC\u015F\xFCk"}[$t.gfx])}function Un(){for(let e of ge)e.car===void 0&&(e.car=0);if(ne){im($t,$t.bots),nm(ne.pl||[],4);let e=(ne.pl||[]).filter(n=>n[3]&&n[4]===ne.n).length;Fe(Bt("say"),ne.n?"TV "+(ne.n+1):"Ba\u011Flan\u0131yor"),Fe(Bt("duzen"),ne.n?"Bu TV: "+(e?e+" oyuncu, "+Zu(e):"hen\xFCz oyuncu yok. Bu ekrandaki QR ile kat\u0131lan burada g\xF6r\xFCn\xFCr")+". Yar\u0131\u015F\u0131 ilk kat\u0131lan oyuncu ba\u015Flat\u0131r.":"Ana TV aran\u0131yor\u2026");return}nm(fm(),Math.min(10,Math.max(4,ge.length+1))),Fe(Bt("say"),ge.length?ge.length+" oyuncu haz\u0131r":$r?"Klavyeyle kat\u0131l":"Oyuncu bekleniyor"),im($t,Math.min($t.bots,co())),Bt("basla").disabled=!Cs().length;let s=an.filter(e=>e.c.on),t=Zs(0).length;Fe(Bt("duzen"),s.length?[0,...s.map(e=>e.n)].map(e=>"TV "+(e+1)+": "+Zu(Zs(e).length)).join(" \xB7 "):t>1?"Ekran "+Zu(t):""),Bt("klv").textContent=ge.some(e=>e.id==="kb")?"Klavyeden ayr\u0131l":"Klavyeyle kat\u0131l",cf()}function cf(){if(!Ie||ne)return;let s=ge.find(n=>n.on&&n.c),t={pist:$t.pist,bots:Math.min($t.bots,co()),diff:$t.diff,laps:$t.laps},e=[0,...an.filter(n=>n.c.on).map(n=>n.n)];for(let n of ge)n.c&&n.on&&Ie.send(n.c,{t:"lob",me:{n:ge.indexOf(n)+1,name:n.name,tv:n.tv,ph:n.ph?1:0,...zi(n)},cap:n===s,mode:we,cfg:t,tvs:e,pl:ge.map(i=>[i.name,i.car,i.col,i.on?1:0])});for(let n of an)n.c.on&&Ie.send(n.c,{t:"tlob",n:n.n,mode:we,cfg:t,pl:fm()})}var hi={};for(let s of["motor","efekt"]){let t=Fn.get("ses."+s);hi[s]=t===null?s==="motor"?6:8:+t}xn.vol(hi.motor/10,hi.efekt/10);function dm(s,t){if(hi[s]!==void 0&&(hi[s]=Math.max(0,Math.min(10,hi[s]+t)),Fn.set("ses."+s,hi[s]),xn.vol(hi.motor/10,hi.efekt/10)),s==="bot"&&($t.bots=Math.max(0,Math.min(co(),Math.min($t.bots,co())+t))),s==="zor"){let e=["kolay","orta","zor"];$t.diff=e[(e.indexOf($t.diff)+t+3)%3]}if(s==="pist"&&($t.pist=($t.pist+t+3)%3,Fn.set("pist",$t.pist),we==="lobi"&&Jr()),s==="tur"&&($t.laps=Math.max(1,Math.min(9,$t.laps+t))),s==="gfx"){let e=["oto","yuksek","orta","dusuk"];$t.gfx=e[(e.indexOf($t.gfx)+t+4)%4],Fn.set("gfx",$t.gfx),Fn.set("autoq4",""),Lu($t.gfx==="oto"?of():$t.gfx).then(()=>{we==="lobi"&&(Qr(),Jr(),Un())})}Un()}document.querySelectorAll("[data-s]").forEach(s=>s.onclick=()=>{xn.start();let[t,e]=s.dataset.s.split(",");dm(t,+e)});Bt("klv").onclick=()=>{xn.start();let s=ge.findIndex(t=>t.id==="kb");s>=0?ge.splice(s,1):ge.length<10&&pm(),Un()};var Kr;try{Kr=zi(JSON.parse(Fn.get("kb")||'{"col":1}'))}catch{Kr=zi({col:1})}var hf=()=>+(Fn.get("xp")||0);function pm(){let s=ge.find(t=>t.id==="kb");return s||(Ke[Kr.car].xp>hf()&&(Kr.car=0),s={id:"kb",name:"Klavye",on:!0,tv:0,in:{st:0,g:0,b:0,n:0},...Kr},ge.some(t=>t.col===s.col)&&(s.col=hm()),ge.push(s)),s}var ao=null;Bt("kbcar").onclick=()=>{if(xn.start(),ge.length>=10&&!ge.some(t=>t.id==="kb"))return;let s=pm();ao=new Hc(Bt("garaj-i"),Kr=zi(s),hf,t=>{let e=ge.find(n=>n.id==="kb");if(e){let n=e.col;Object.assign(e,zi(t)),ge.some(i=>i!==e&&i.col===e.col)&&(e.col=t.col=n,ao.draw()),Fn.set("kb",JSON.stringify(zi(e)))}Un()}),document.body.classList.add("garajda"),ao.start(),Un()};Bt("garaj-k").onclick=()=>{document.body.classList.remove("garajda"),ao&&ao.stop(),Bt("basla").focus()};Bt("basla").onclick=()=>{xn.start(),df()};Bt("ses").onclick=()=>{xn.start(),xn.mute(xn.on),Bt("ses").textContent=xn.on?"Ses a\xE7\u0131k":"Ses kapal\u0131"};Bt("tam").onclick=()=>{let s=document,t=s.documentElement;try{s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}catch{}};Bt("tekrar").onclick=()=>df();Bt("lobiye").onclick=()=>Zr();Bt("devam").onclick=()=>Jc(!1);Bt("cik").onclick=()=>{Jc(!1),Zr()};var Wc=0,Yc=!1;function Jc(s){Yc=s,Bt("dur").classList.toggle("on",s),s&&Bt("devam").focus()}function Jr(){Le=new Za([],{bots:10,diff:"orta",laps:99,track:$t.pist}),tn.load($t.pist);for(let s=0;s<300;s++)Le.step(1/30);Le.ev=[],tn.setCars(Le.cars),Hi=[{cam:ls.cam,rect:[0,0,1,1]}],ls.t=0}function Zr(){we="lobi",document.body.className="lobi"+(ne?" uye":""),Bt("huds").replaceChildren(),Wi=[],ge=ge.filter(s=>s.on),Kn=[],$t.gfx==="oto"&&Qr(),Jr(),Un(),Bt("basla").focus()}var sm={1:[[0,0,1,1]],2:[[0,.5,1,.5],[0,0,1,.5]],3:[[0,.5,.5,.5],[.5,.5,.5,.5],[0,0,.5,.5]],4:[[0,.5,.5,.5],[.5,.5,.5,.5],[0,0,.5,.5],[.5,0,.5,.5]]};function uf(s){rf=s.length>4,Kn=rf?[]:s;let t=Kn.length;Bt("huds").replaceChildren(),Wi=[],Js=[],Hi=[],Gi=null,Kn.forEach((e,n)=>{let i=new Gc({name:t>1?e.name:null,col:Sn[e.col],map:t>1?230:300});i.r=sm[t][n],Bt("huds").append(i.el),Wi.push(i),lf(i);let r=new Ic;Js.push({ch:r,p:e});let a={cam:r.cam,rect:sm[t][n],own:e.sc.n};Hi.push(a),r.vw=a}),t===3&&(Hi.push({cam:ls.cam,rect:[.5,0,.5,.5]}),rm([.5,0,.5,.5],!0)),t||(Hi.push({cam:ls.cam,rect:[0,0,1,1]}),rm([0,0,1,1])),ls.t=0}var mm=()=>Le.cars.map(s=>({n:s.n,...zi(s),col:s.col,name:s.name,human:s.human,num:s.num||0})),jr=s=>s.sc&&s.rc===qi,gm=s=>Zs(s.n).filter(jr).map(t=>[t.sc.n,t.name,t.col,Zc(t),t.back?1:0]),ff=s=>({t:"start",view:s.vw=um(s),cars:mm(),me:s.sc.n,laps:$t.laps,track:$t.pist,no:qi}),af=s=>Ie.send(s.c,{t:"start",cars:mm(),laps:$t.laps,track:$t.pist,own:gm(s),no:qi});function Wr(){if(we!=="yaris"||ne)return;let s=Zs(0).filter(jr);(rf!==s.length>4||Kn.length!==(s.length>4?0:s.length)||Kn.some((t,e)=>t!==s[e]))&&uf(s);for(let t of Cs())t.c&&jr(t)&&t.vw!==um(t)&&Ie.send(t.c,ff(t));for(let t of an)t.c.on&&Ie.send(t.c,{t:"own",own:gm(t)})}function df(){let s=Cs();if(!(!s.length||ne)){we="yaris",document.body.className="yaris",Jc(!1),qi++,sf=0,Le=new Za(s.map(t=>({id:t.id,name:t.name,...zi(t)})),{track:$t.pist,bots:Math.min($t.bots,co()),diff:$t.diff,laps:$t.laps}),s.forEach(t=>{t.sc=Le.car(t.id),t.sc.in=t.in={st:0,g:0,b:0,n:0},t.sc.num=s.length>1?s.indexOf(t)+1:0,t.rc=qi}),tn.load($t.pist),tn.setCars(Le.cars),uf(Zs(0)),qc=[];for(let t of s)t.c&&Ie.send(t.c,ff(t));for(let t of an)t.c.on&&af(t);cf()}}var Gi=null;function rm(s,t){let e=Mt("ol"),n=new so(320),i=Mt("b"),r=Mt("div","hud tv"+(t?" kck":""),Mt("div","tabl",i,e),Mt("div","mapw",n.c));Gi={ol:e,mp:n,lap:i,el:r,r:s,small:t},Bt("huds").append(r),Wi.push({el:r,r:s,board:1}),lf(Wi[Wi.length-1])}function W1(s){s.order=s.order&&!ne?s.order:[...s.cars].sort((n,i)=>n.pos-i.pos);let t=s.order[0];Fe(Gi.lap,"TUR "+Math.min($t.laps,Math.max(1,t.lap+1))+"/"+$t.laps);let e=s.order.map(n=>n.n+(n.dead?"x":"")).join();e!==Gi.k&&(Gi.k=e,Gi.ol.replaceChildren(...s.order.map(n=>{let i=Mt("i");return i.style.background=Sn[n.col],Mt("li",(n.human?"ins":"")+(n.dead?" olu":""),Mt("em","",n.pos),i,Mt("span","",n.name))}))),Gi.mp.draw(s.cars)}var q1=()=>Le.order.map(s=>[s.pos,s.name,s.col,s.car,s.kills,s.pts,s.done?Vc(s.done):"bitiremedi",s.human?1:0]);function bm(s){Bt("sonuc-l").replaceChildren(...s.map(t=>{let e=Mt("i");return e.style.background=Sn[t[2]],Mt("li",t[7]?"ins":"",Mt("em","",t[0]),e,Mt("b","",t[1]),Mt("span","",Ke[t[3]].name),Mt("u","",t[4]+" vuru\u015F"),Mt("u","",t[5]+" puan"),Mt("s","",t[6]))}))}function X1(){if(Le.cars.every(n=>!n.human||n.done))for(let n=0;n<1500&&!Le.cars.every(i=>i.done);n++)Le.step(1/30),Le.ev=[];let s=q1();bm(s);let t=ge.find(n=>n.id==="kb");if(t&&t.sc&&t.rc===qi){let n=hf(),i=n+t.sc.pts;Fn.set("xp",i);let r=Ke.filter(a=>a.xp>n&&a.xp<=i);Fe(Bt("kazanc"),`+${t.sc.pts} puan, toplam ${i.toLocaleString("tr")}`+(r.length?". A\xE7\u0131lan ara\xE7: "+r.map(a=>a.name).join(", "):""))}else Fe(Bt("kazanc"),"");document.body.className="sonuc",we="sonuc";let e=Le.order.map(n=>[n.name,n.col,n.done?Vc(n.done):"\u2014",n.human?1:0,n.n]);for(let n of Cs())n.c&&Ie.send(n.c,{t:"res",res:e,pos:n.sc?n.sc.pos:0,pts:n.sc&&n.rc===qi?n.sc.pts:0,id:On+qi+Math.round(Le.t*100)});for(let n of an)n.c.on&&Ie.send(n.c,{t:"res",R:s});cf(),Bt("tekrar").focus()}var Zc=s=>s.view===void 0?s.view=s.id==="kb"?+(Fn.get("kamera")||0):0:s.view,am=s=>{let t=an.find(e=>e.n===s.tv&&e.c.on);t&&s.sc&&Ie.send(t.c,{t:"cam",n:s.sc.n,v:Zc(s),b:s.back?1:0})},Ys=(s,t)=>{if(t==="v"){s.view=(Zc(s)+1)%5,s.id==="kb"&&Fn.set("kamera",s.view);let e=Js.findIndex(n=>n.p===s);e>=0?(Js[e].snap=1,Wi[e].say(ju[s.view],"#fff",.8)):am(s);return}if(t==="r"||t==="R0"){s.back=t==="r";let e=Js.find(n=>n.p===s);e?e.snap=1:am(s);return}we!=="yaris"||!s.sc||s.rc!==qi||Yc||(t==="f"?Le.use(s.sc):t==="b"?Le.use(s.sc,!0):t==="c"&&Le.cycle(s.sc))};addEventListener("keydown",s=>{let t=s.key;if(document.body.classList.contains("garajda")&&t==="Escape"){Bt("garaj-k").click();return}let e=ge.find(n=>n.id==="kb");if(Bt("tvw").classList.contains("on")){if(t==="Escape")$c(!1);else if(t==="Backspace"){jc("<"),s.preventDefault();return}else if(/^[a-z0-9]$/i.test(t)){jc(t.toUpperCase());return}}if(ne&&we==="yaris"){(t==="Escape"||t==="Backspace"||s.keyCode===461||s.keyCode===10009)&&(oo(),s.preventDefault());return}if(we==="yaris"&&!Yc){if(t==="Escape"||t==="Backspace"||s.keyCode===461||s.keyCode===10009){Jc(!0),s.preventDefault();return}!bn[t]&&e&&(t===" "&&Ys(e,"f"),(t==="x"||t==="X")&&Ys(e,"b"),(t==="c"||t==="C"||t==="e")&&Ys(e,"c"),(t==="v"||t==="V")&&Ys(e,"v"),(t==="r"||t==="R")&&Ys(e,"r")),bn[t]=1,/^Arrow| /.test(t)&&s.preventDefault();return}if(/^Arrow/.test(t)){let n=Bt("tvw").classList.contains("on")?Bt("tvw"):document,i=[...n.querySelectorAll("button")].filter(d=>d.offsetParent&&!d.disabled),r=document.activeElement;if(!i.includes(r)){i[0]&&i[0].focus(),s.preventDefault();return}let a=d=>{let p=d.getBoundingClientRect();return[p.left+p.width/2,p.top+p.height/2]},[l,o]=a(r),c=t==="ArrowLeft"||t==="ArrowRight",h=t==="ArrowRight"||t==="ArrowDown"?1:-1,f=null,u=1e9;for(let d of i){if(d===r)continue;let[p,x]=a(d),b=(c?p-l:x-o)*h,m=Math.abs(c?x-o:p-l);if(b<4)continue;let v=b+m*(c?4:1.4);v<u&&(u=v,f=d)}if(!f){let d=i.indexOf(r)+h;f=i[d]}f&&f.focus(),s.preventDefault()}});addEventListener("keyup",s=>{if(bn[s.key]=0,s.key==="r"||s.key==="R"){let t=ge.find(e=>e.id==="kb");t&&Ys(t,"R0")}});addEventListener("blur",()=>{bn={}});var K1=s=>String(s||"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,12)||"Oyuncu",$u=s=>ge.find(t=>t.id===s.id),Ie=$r?null:new Oc(On,{status:s=>{Fe(Bt("ag"),s<0?"Telefon ba\u011Flant\u0131s\u0131 i\xE7in adres https olmal\u0131":s?"Ba\u011Flant\u0131 haz\u0131r":"Ba\u011Flant\u0131 kuruluyor\u2026"),Bt("ag").className=s>0?"ok":""},leave(s){if(an.find(n=>n.c===s)){Un(),Wr();return}let e=$u(s);e&&(e.on=!1,e.sc&&(e.sc.away=!0),we==="lobi"?Un():Wr())},back(s){let t=an.find(n=>n.c===s);if(t){Un(),we==="yaris"&&af(t),Wr();return}let e=$u(s);e&&(e.on=!0,e.sc&&(e.sc.away=!1),lm(e),Un())},msg(s,t){if(t.t==="hi"&&t.cagir){if(we==="yaris"||typeof t.cagir!="string")return Ie.send(s,{t:"mesgul"});Ie.send(s,{t:"tamam"});let n=t.cagir.toUpperCase().replace(/[^A-Z0-9]/g,"");n.length===6&&n!==On&&!(ne&&ne.room===n)&&setTimeout(()=>pf(n),250);return}if(ne){t.t==="hi"&&ne.n&&Ie.send(s,{t:"tasi",room:ne.room,tv:ne.n});return}if(t.t==="hi"&&t.tv===1&&t.ekran){let n=an.find(i=>i.id===s.id);if(!n){for(let r=an.length-1;r>=0;r--)!an[r].c.on&&an.length>2&&an.splice(r,1);let i=[1,2,3].find(r=>!an.some(a=>a.n===r));if(!i)return Ie.send(s,{t:"dolu"});n={id:s.id,n:i,c:s},an.push(n)}n.c=s,Un(),we==="yaris"&&af(n),Wr();return}let e=$u(s);if(t.t==="hi"){let n=!e;if(!e){if(ge.length>=10){let i=we==="lobi"&&ge.findIndex(r=>!r.on);if(i!==!1&&i>=0)ge.splice(i,1);else return Ie.send(s,{t:"dolu"})}e={id:s.id,c:s,in:{st:0,g:0,b:0,n:0}},ge.push(e),e.col=-1}if((n||t.tasindi)&&(e.tv=[1,2,3].includes(t.tv)&&an.some(i=>i.n===t.tv)?t.tv:t.tv===-1?-1:0,e.ph=t.ph?1:0),e.c=s,e.on=!0,e.sq=0,e.sc&&(e.sc.away=!1),e.name=K1(t.name),we!=="yaris"||e.car===void 0){let i=zi(t),r=i.col,a=e.col;Ke[i.car].xp>(+t.xp||0)&&(i.car=0),Object.assign(e,i),e.col=ge.some(l=>l!==e&&l.col===r)?a>=0?a:hm():r}lm(e),Un(),Wr();return}if(e){if(t.t==="ek"){(t.tv===-1||t.tv===0||an.some(n=>n.n===t.tv))&&(e.tv=t.tv),e.ph=t.ph?1:0,Un(),Wr();return}if(t.t==="tvekle"&&typeof t.kod=="string")return Y1(e,t.kod);if(t.t==="in"){if(!Array.isArray(t.v)||t.v[4]<=e.sq)return;e.sq=+t.v[4]||0;let n=+t.v[0];e.in.st=Math.max(-1,Math.min(1,isFinite(n)?n:0)),e.in.g=t.v[1]?1:0,e.in.b=t.v[2]?1:0,e.in.n=t.v[3]?1:0}else t.t==="a"&&"fbcvrR0".includes(t.k)?Ys(e,t.k):ge.find(n=>n.on&&n.c)===e&&(t.t==="set"&&we!=="yaris"&&["bot","zor","tur","pist"].includes(t.k)?dm(t.k,t.d>0?1:-1):t.t==="go"&&we!=="yaris"?df():t.t==="lob"&&we==="sonuc"&&Zr())}}});$r&&(Bt("tvb").style.display="none");var j1=new Set(Xc);function Y1(s,t){t=t.toUpperCase().replace(/[^A-Z0-9]/g,"");let e=l=>s.c&&Ie.send(s.c,{t:"bilgi",m:l});if(t.length!==6||t===On)return e("Di\u011Fer TV ekran\u0131ndaki 6 haneli kodu yaz.");let n=!1;e("TV aran\u0131yor\u2026");let i=new io(t,"c"+Math.random().toString(36).slice(2,12),Math.random().toString(36).slice(2),{up(){i.send({t:"hi",cagir:On})},lost(){},other(){},fail(){},direct(){},msg(l){n||(n=!0,e(l.t==="tamam"?"TV ba\u011Flan\u0131yor.":"O TV \u015Fu an yar\u0131\u015Fta. Bitince yeniden dene."),setTimeout(()=>i.stop(),600))}}),r=0,a=setInterval(()=>{if(n)return clearInterval(a);++r>7?(clearInterval(a),i.stop(),e("Bu kodla a\xE7\u0131k bir TV bulunamad\u0131.")):i.send({t:"hi",cagir:On})},1200)}var Rs="",xm=()=>{Bt("tvk").textContent=(Rs+"\xB7\xB7\xB7\xB7\xB7\xB7").slice(0,6),Bt("tvo").disabled=Rs.length!==6};function jc(s){s==="<"?Rs=Rs.slice(0,-1):Rs.length<6&&j1.has(s)&&(Rs+=s),xm()}function $c(s){if(Bt("tvw").classList.toggle("on",s),s){Rs="",xm(),Fe(Bt("tvkod"),On);let t=Bt("tvt").firstChild;t&&t.focus()}else Bt("basla").focus()}Bt("tvt").replaceChildren(...[...Xc].map(s=>{let t=Mt("button","",s);return t.onclick=()=>jc(s),t}),(()=>{let s=Mt("button","sil","Sil");return s.onclick=()=>jc("<"),s})());Bt("tvb").onclick=()=>{xn.start(),ne?oo():$c(!0)};Bt("tvx").onclick=()=>$c(!1);Bt("tvo").onclick=()=>{let s=Rs;$c(!1),s!==On&&pf(s)};var Xr=(s,t)=>{try{return t===null?sessionStorage.removeItem(s):t!==void 0&&sessionStorage.setItem(s,t),sessionStorage.getItem(s)}catch{return null}};function oo(){ne&&ne.net.stop(),Xr("voltaj.uye",null),ne=null,document.body.classList.remove("uye","kopuk"),Kc(),Bt("tvb").textContent="Ba\u015Fka TV ile oyna",Zr()}function pf(s){ne&&ne.net.stop();let t=Xr("voltaj.tvid");t||(t=Xr("voltaj.tvid","e"+Math.random().toString(36).slice(2,13)));let e=ge.filter(l=>l.on&&l.c);ne={room:s,n:0,pl:[],R:null,ev:[],hud:{},own:[]};let n=ne,i=()=>n.net.send({t:"hi",tv:1,ekran:1});Xr("voltaj.uye",s),we==="yaris"&&Zr(),ge=[],n.net=new io(s,t,t+"k"+(Xr("voltaj.oda")||""),{up:i,lost(){document.body.classList.add("kopuk"),i()},other(){oo()},fail(){},direct(){},msg(l){if(n===ne){if(document.body.classList.remove("kopuk"),l.t==="dolu"){oo(),Fe(Bt("duzen"),"O odada en \xE7ok 4 TV olabilir.");return}if(l.t==="tlob"){let o=!n.n;if(n.n=l.n,n.pl=l.pl,n.net.joined||(n.net.joined=!0,n.net.rtc()),o){Kc();for(let h of e)Ie.send(h.c,{t:"tasi",room:s,tv:n.n})}let c=$t.pist;Object.assign($t,{pist:l.cfg.pist,bots:l.cfg.bots,diff:l.cfg.diff,laps:l.cfg.laps}),l.mode==="lobi"&&(we!=="lobi"||c!==$t.pist)&&(n.R=null,Zr()),Un();return}if(l.t==="start"){$t.laps=l.laps,we="yaris",document.body.className="yaris uye",$t.gfx==="oto"&&Qr(),tn.load(l.track),n.R=Le=new pc(l.cars,l.track),Le.laps=l.laps,tn.setCars(l.cars),n.hud={},n.ev=[],om(l.own);return}if(l.t==="own"){n.R&&om(l.own);return}if(l.t==="cam"){let o=Kn.find(c=>c.sc.n===l.n);if(o){let c=Kn.indexOf(o);o.view!==l.v&&Wi[c].say(ju[l.v],"#fff",.8),o.view=l.v,o.back=!!l.b,Js[c].snap=1}return}if(l.t==="s"){n.R&&n.R.push(l.s,performance.now());return}if(l.t==="e"){for(let o of l.e)n.ev.push(o);return}if(l.t==="H"){for(let[o,c]of l.a)n.hud[o]=c;return}if(l.t==="res"){bm(l.R),Fe(Bt("kazanc"),""),we="sonuc",n.R=null,document.body.className="sonuc uye",xn.engines([]);return}}}});let r=0,a=setInterval(()=>{if(n!==ne||n.n)return clearInterval(a);++r>12?(clearInterval(a),oo(),Fe(Bt("duzen"),"Bu kodla a\xE7\u0131k bir TV bulunamad\u0131.")):i()},1100);document.body.classList.add("uye"),Bt("tvb").textContent="Kendi oyunuma d\xF6n",Kc(),Un()}function om(s){let t=s.map(e=>e[0]).join()+"|"+s.length;ne.own.k===t&&Kn.length||(uf(s.map(([e,n,i,r,a])=>({sc:ne.R.cars[e],name:n,col:i,view:r,back:!!a,id:"g"+e}))),ne.own.k=t)}function J1(s){for(let t of Kn){let e=t.sc,n=ne.hud[e.n];e.pts=0,e.boost=0,e.slots=[],e.warn=0,e.mineD=99,n&&(e.pts=n.pt,e.boost=n.b,e.warn=n.w,e.warnD=n.wd,e.mineD=n.mi||99,e.lock=n.k,e.lockT=n.kt,e.done=n.f?n.dn||1:0,e.slots=n.s.map(i=>({t:i.slice(0,-1),n:+i.slice(-1)})))}}function lm(s){we==="yaris"&&s.sc&&s.rc===qi&&Ie.send(s.c,ff(s))}var cm=s=>({p:s.pos,l:Math.min($t.laps,Math.max(1,s.lap+1)),hp:Math.round(100*s.hp/s.spec.hp),b:Math.round(s.boost),wd:s.warn?Math.round(s.warnD):0,mi:s.mineD<45?Math.round(s.mineD):0,k:s.lock,kt:Math.round(s.lockT*10)/10,pt:s.pts,s:s.slots.map(t=>t.t+t.n),w:s.warn?1:0,d:s.dead>0?1:0,f:s.done?1:0,dn:s.done?Math.round(s.done*10)/10:0,v:Math.round(Math.abs(s.v)*3.6),n:Le.cars.length});function Z1(s,t){for(let l of t){let o={};for(let c in l)o[c]=typeof l[c]=="number"?Math.round(l[c]*10)/10:l[c];qc.push(o)}Yu+=s,Ju+=s;let e=an.filter(l=>l.c.on);if(Ju>.066){Ju=0,Wc++;for(let l of Cs())l.c&&jr(l)&&(Ie.direct(l.c)?Wc%2===0:Wc%5===0)&&Ie.send(l.c,{t:"h",...cm(l.sc)});for(let l of e)if(Ie.direct(l.c)||Wc%3===0){let o=Zs(l.n).filter(jr).map(c=>[c.sc.n,cm(c.sc)]);o.length&&o.length<5&&Ie.send(l.c,{t:"H",a:o},Ie.direct(l.c))}}if(Yu<=.033)return;Yu=0;let n=qc;qc=[];let i=null,r=l=>{i=i||Lp(Le),Ie.direct(l)?(Ie.send(l,{t:"s",s:i},!0),n.length&&Ie.send(l,{t:"e",e:n})):(l.eq=(l.eq||[]).concat(n).slice(-60),(l.sk=(l.sk||0)+1)%4===0&&(Ie.send(l,{t:"s",s:i}),l.eq.length&&(Ie.send(l,{t:"e",e:l.eq}),l.eq=[])))};for(let l of e)r(l.c);let a=n.filter(l=>l.c!==void 0&&/^(hit|boom|near|jumpok|dtier|block|fall|land)$/.test(l.t));for(let l of Cs())if(l.c&&jr(l)){if(l.vw)r(l.c);else if(a.length){let o=a.filter(c=>c.c===l.sc.n);o.length&&Ie.send(l.c,{t:"e",e:o})}}}var qr=0,ro=0,Qu=0,tf=0,vm=0;function $1(s){if(performance.now()<vm){qr=ro=0;return}if(qr+=s,ro++,qr<1.6)return;let t=qr/ro*1e3;qr=ro=0,!($t.gfx!=="oto"||document.hidden)&&(t>21?(tf=0,(++Qu>=2||t>32)&&(Qu=0,ci>.44?(ci=Math.max(.42,ci*.84),lo()):Vi!=="dusuk"&&(Fn.set("autoq4",Vi==="yuksek"?"orta":"dusuk"),we==="lobi"&&(Qr(),Jr())))):(Qu=0,t<17.6&&ci<(Vi==="yuksek"?1:.85)&&++tf>9&&(tf=0,ci=Math.min(1,ci*1.1),lo())))}var Q1=()=>{let s=tn.r.getContext(),t=new Uint8Array(4),e=()=>{tn.draw(Hi),s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,t)};ls.update(Le,.01),tn.S=Le,tn.update(Le,.01),e(),e();let n=[];for(let i=0;i<7;i++){let r=performance.now();e(),n.push(performance.now()-r)}return n.sort((i,r)=>i-r)[3]};function ty(){if(!($t.gfx!=="oto"||Yr.has("dur")))for(let s=0;s<3;s++){let t;try{t=Q1()}catch{return}if(V.olcum=(V.olcum||[]).concat([[Vi,Math.round(t*10)/10]]),t>(Vi==="yuksek"?17:27)&&Vi!=="dusuk"){Fn.set("autoq4",Vi==="yuksek"?"orta":"dusuk"),Qr(),Jr();continue}t>12.5&&(ci=Math.max(.45,Math.min(ci,ci*Math.sqrt(12.5/t))),lo());return}}function ym(s){requestAnimationFrame(ym);let t=(s-nf)/1e3||0;nf=s,t>.25&&(qr=ro=0,vm=s+1500),_m(Math.min(.1,t))}function _m(s){if($1(s),Yc){xn.engines([]);return}let t=ge.find(i=>i.id==="kb");if(t&&t.sc&&we==="yaris"){let i=bn.ArrowLeft||bn.a||bn.A,r=bn.ArrowRight||bn.d||bn.D,a=(r?1:0)-(i?1:0);t.in.st=a,t.in.g=bn.ArrowUp||bn.w||bn.W?1:0,t.in.b=bn.ArrowDown||bn.s||bn.S?1:0,t.in.n=bn.Shift||bn.n||bn.N?1:0}let e,n;if(ne&&we==="yaris"){if(e=ne.R&&ne.R.sample(performance.now()),!e)return;J1(e),n=ne.ev,ne.ev=[]}else{if(ne&&we==="sonuc")return;{let i=Math.max(1,Math.ceil(s/.0168));for(let r=0;r<i;r++)Le.step(s/i);n=Le.ev,Le.ev=[],e=Le.view()}}if(tn.S=e,tn.events(n),tn.update(e,s),we==="yaris"){Ie&&!ne&&Z1(s,n);let i=Kn.map(r=>r.sc);for(let r of Js){let a=r.p.sc,l=ne?r.p.view|0:Zc(r.p);for(let o of n)Kp(r.ch,a,o);r.ch.update(a,s,{wide:Kn.length===2,mode:l,geo:tn.geo[a.car],back:r.p.back,snap:r.snap}),r.snap=0,r.ch.vw.mode=l,r.ch.vw.back=!!r.p.back,r.ch.vw.camH=r.ch.h,r.ch.vw.sp=r.ch.sp}Wi.forEach((r,a)=>{r.board||(r.ev(n,i[a],$t.laps),r.upd(i[a],e,e.cars.length))}),Gi&&(Gi.f=(Gi.f||0)+1)%6===0&&W1(e),xn.events(n,r=>{if(!i.length)return .5;let a=0;for(let l of i){if(r.c===l.n)return 1;r.x!==void 0&&(a=Math.max(a,1-Math.hypot(r.x-l.x,r.z-l.z)/80))}return a*.7}),xn.engines(i);{let r=i.filter(a=>a.warn).map(a=>a.warnD);r.length&&xn.alarm(Math.min(...r))}!ne&&Le.over&&(sf+=s,sf>2.6&&X1())}else xn.engines([]);xn.ambient(Ot.theme,we==="yaris"?1:.7),(we!=="yaris"||!Kn.length||Kn.length===3)&&ls.update(e,s),we!=="yaris"&&Hi[0].cam!==ls.cam&&(Hi=[{cam:ls.cam,rect:[0,0,1,1]}]),tn.draw(Hi)}window.V.tick=_m;$r&&(document.body.dataset.p=1);var ey=async()=>{let s=$t.gfx==="oto"?of():$t.gfx;try{await Lu(s,t=>{Bt("yukc").style.width=Math.round(t*100)+"%"})}catch(t){Bt("hata").textContent="Oyun dosyalar\u0131 y\xFCklenemedi ("+t.message+"). Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.",Bt("hata").style.display="flex";return}Qr(),Kc(),Jr(),ty(),Un();{let t=(Yr.get("oda")||Xr("voltaj.uye")||"").toUpperCase().replace(/[^A-Z0-9]/g,"");Ie&&t.length===6&&t!==On&&pf(t)}Bt("yuk").remove(),Bt($r?"klv":"basla").focus(),Yr.has("dur")||requestAnimationFrame(t=>{nf=t,requestAnimationFrame(ym)})},ef=()=>setTimeout(ey,30);document.fonts&&document.fonts.load?Promise.race([document.fonts.load('800 40px "Barlow Condensed"'),new Promise(s=>setTimeout(s,1800))]).then(ef,ef):ef();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
