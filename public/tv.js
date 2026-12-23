(()=>{typeof globalThis>"u"&&(self.globalThis=self);if(!Array.prototype.at){let s=function(t){return t=Math.trunc(t)||0,t<0&&(t+=this.length),this[t]};for(let t of[Array,String,Float32Array,Uint16Array,Uint32Array])Object.defineProperty(t.prototype,"at",{value:s,writable:!0,configurable:!0})}self.queueMicrotask||(self.queueMicrotask=s=>Promise.resolve().then(s));Object.fromEntries||(Object.fromEntries=s=>{let t={};for(let[e,n]of s)t[e]=n;return t});Array.prototype.flat||Object.defineProperty(Array.prototype,"flat",{value:function(){return[].concat(...this)}});Element.prototype.replaceChildren||(Element.prototype.replaceChildren=function(...s){for(;this.firstChild;)this.removeChild(this.firstChild);this.append(...s)});var Ys=function(s,t){let i=s,r=qr[t],a=null,o=0,l=null,c=[],f={},h=function(m,y){o=i*4+17,a=(function(b){let M=new Array(b);for(let A=0;A<b;A+=1){M[A]=new Array(b);for(let P=0;P<b;P+=1)M[A][P]=null}return M})(o),u(0,0),u(o-7,0),u(0,o-7),v(),p(),x(m,y),i>=7&&g(m),l==null&&(l=w(i,r,c)),_(l,y)},u=function(m,y){for(let b=-1;b<=7;b+=1)if(!(m+b<=-1||o<=m+b))for(let M=-1;M<=7;M+=1)y+M<=-1||o<=y+M||(0<=b&&b<=6&&(M==0||M==6)||0<=M&&M<=6&&(b==0||b==6)||2<=b&&b<=4&&2<=M&&M<=4?a[m+b][y+M]=!0:a[m+b][y+M]=!1)},d=function(){let m=0,y=0;for(let b=0;b<8;b+=1){h(!0,b);let M=as.getLostPoint(f);(b==0||m>M)&&(m=M,y=b)}return y},p=function(){for(let m=8;m<o-8;m+=1)a[m][6]==null&&(a[m][6]=m%2==0);for(let m=8;m<o-8;m+=1)a[6][m]==null&&(a[6][m]=m%2==0)},v=function(){let m=as.getPatternPosition(i);for(let y=0;y<m.length;y+=1)for(let b=0;b<m.length;b+=1){let M=m[y],A=m[b];if(a[M][A]==null)for(let P=-2;P<=2;P+=1)for(let R=-2;R<=2;R+=1)P==-2||P==2||R==-2||R==2||P==0&&R==0?a[M+P][A+R]=!0:a[M+P][A+R]=!1}},g=function(m){let y=as.getBCHTypeNumber(i);for(let b=0;b<18;b+=1){let M=!m&&(y>>b&1)==1;a[Math.floor(b/3)][b%3+o-8-3]=M}for(let b=0;b<18;b+=1){let M=!m&&(y>>b&1)==1;a[b%3+o-8-3][Math.floor(b/3)]=M}},x=function(m,y){let b=r<<3|y,M=as.getBCHTypeInfo(b);for(let A=0;A<15;A+=1){let P=!m&&(M>>A&1)==1;A<6?a[A][8]=P:A<8?a[A+1][8]=P:a[o-15+A][8]=P}for(let A=0;A<15;A+=1){let P=!m&&(M>>A&1)==1;A<8?a[8][o-A-1]=P:A<9?a[8][15-A-1+1]=P:a[8][15-A-1]=P}a[o-8][8]=!m},_=function(m,y){let b=-1,M=o-1,A=7,P=0,R=as.getMaskFunction(y);for(let D=o-1;D>0;D-=2)for(D==6&&(D-=1);;){for(let U=0;U<2;U+=1)if(a[M][D-U]==null){let X=!1;P<m.length&&(X=(m[P]>>>A&1)==1),R(M,D-U)&&(X=!X),a[M][D-U]=X,A-=1,A==-1&&(P+=1,A=7)}if(M+=b,M<0||o<=M){M-=b,b=-b;break}}},S=function(m,y){let b=0,M=0,A=0,P=new Array(y.length),R=new Array(y.length);for(let L=0;L<y.length;L+=1){let F=y[L].dataCount,k=y[L].totalCount-F;M=Math.max(M,F),A=Math.max(A,k),P[L]=new Array(F);for(let gt=0;gt<P[L].length;gt+=1)P[L][gt]=255&m.getBuffer()[gt+b];b+=F;let Z=as.getErrorCorrectPolynomial(k),ht=Yr(P[L],Z.getLength()-1).mod(Z);R[L]=new Array(Z.getLength()-1);for(let gt=0;gt<R[L].length;gt+=1){let tt=gt+ht.getLength()-R[L].length;R[L][gt]=tt>=0?ht.getAt(tt):0}}let D=0;for(let L=0;L<y.length;L+=1)D+=y[L].totalCount;let U=new Array(D),X=0;for(let L=0;L<M;L+=1)for(let F=0;F<y.length;F+=1)L<P[F].length&&(U[X]=P[F][L],X+=1);for(let L=0;L<A;L+=1)for(let F=0;F<y.length;F+=1)L<R[F].length&&(U[X]=R[F][L],X+=1);return U},w=function(m,y,b){let M=Af.getRSBlocks(m,y),A=Ef();for(let R=0;R<b.length;R+=1){let D=b[R];A.put(D.getMode(),4),A.put(D.getLength(),as.getLengthInBits(D.getMode(),m)),D.write(A)}let P=0;for(let R=0;R<M.length;R+=1)P+=M[R].dataCount;if(A.getLengthInBits()>P*8)throw"code length overflow. ("+A.getLengthInBits()+">"+P*8+")";for(A.getLengthInBits()+4<=P*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=P*8||(A.put(236,8),A.getLengthInBits()>=P*8));)A.put(17,8);return S(A,M)};f.addData=function(m,y){y=y||"Byte";let b=null;switch(y){case"Numeric":b=gm(m);break;case"Alphanumeric":b=xm(m);break;case"Byte":b=_m(m);break;case"Kanji":b=vm(m);break;default:throw"mode:"+y}c.push(b),l=null},f.isDark=function(m,y){if(m<0||o<=m||y<0||o<=y)throw m+","+y;return a[m][y]},f.getModuleCount=function(){return o},f.make=function(){if(i<1){let m=1;for(;m<40;m++){let y=Af.getRSBlocks(m,r),b=Ef();for(let A=0;A<c.length;A++){let P=c[A];b.put(P.getMode(),4),b.put(P.getLength(),as.getLengthInBits(P.getMode(),m)),P.write(b)}let M=0;for(let A=0;A<y.length;A++)M+=y[A].dataCount;if(b.getLengthInBits()<=M*8)break}i=m}h(!1,d())},f.createTableTag=function(m,y){m=m||2,y=typeof y>"u"?m*4:y;let b="";b+='<table style="',b+=" border-width: 0px; border-style: none;",b+=" border-collapse: collapse;",b+=" padding: 0px; margin: "+y+"px;",b+='">',b+="<tbody>";for(let M=0;M<f.getModuleCount();M+=1){b+="<tr>";for(let A=0;A<f.getModuleCount();A+=1)b+='<td style="',b+=" border-width: 0px; border-style: none;",b+=" border-collapse: collapse;",b+=" padding: 0px; margin: 0px;",b+=" width: "+m+"px;",b+=" height: "+m+"px;",b+=" background-color: ",b+=f.isDark(M,A)?"#000000":"#ffffff",b+=";",b+='"/>';b+="</tr>"}return b+="</tbody>",b+="</table>",b},f.createSvgTag=function(m,y,b,M){let A={};typeof arguments[0]=="object"&&(A=arguments[0],m=A.cellSize,y=A.margin,b=A.alt,M=A.title),m=m||2,y=typeof y>"u"?m*4:y,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-description":null,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-title":null;let P=f.getModuleCount()*m+y*2,R,D,U,X,L="",F;for(F="l"+m+",0 0,"+m+" -"+m+",0 0,-"+m+"z ",L+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',L+=A.scalable?"":' width="'+P+'px" height="'+P+'px"',L+=' viewBox="0 0 '+P+" "+P+'" ',L+=' preserveAspectRatio="xMinYMin meet"',L+=M.text||b.text?' role="img" aria-labelledby="'+C([M.id,b.id].join(" ").trim())+'"':"",L+=">",L+=M.text?'<title id="'+C(M.id)+'">'+C(M.text)+"</title>":"",L+=b.text?'<description id="'+C(b.id)+'">'+C(b.text)+"</description>":"",L+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',L+='<path d="',U=0;U<f.getModuleCount();U+=1)for(X=U*m+y,R=0;R<f.getModuleCount();R+=1)f.isDark(U,R)&&(D=R*m+y,L+="M"+D+","+X+F);return L+='" stroke="transparent" fill="black"/>',L+="</svg>",L},f.createDataURL=function(m,y){m=m||2,y=typeof y>"u"?m*4:y;let b=f.getModuleCount()*m+y*2,M=y,A=b-y;return Sm(b,b,function(P,R){if(M<=P&&P<A&&M<=R&&R<A){let D=Math.floor((P-M)/m),U=Math.floor((R-M)/m);return f.isDark(U,D)?0:1}else return 1})},f.createImgTag=function(m,y,b){m=m||2,y=typeof y>"u"?m*4:y;let M=f.getModuleCount()*m+y*2,A="";return A+="<img",A+=' src="',A+=f.createDataURL(m,y),A+='"',A+=' width="',A+=M,A+='"',A+=' height="',A+=M,A+='"',b&&(A+=' alt="',A+=C(b),A+='"'),A+="/>",A};let C=function(m){let y="";for(let b=0;b<m.length;b+=1){let M=m.charAt(b);switch(M){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=M;break}}return y},T=function(m){m=typeof m>"u"?2:m;let b=f.getModuleCount()*1+m*2,M=m,A=b-m,P,R,D,U,X,L={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},F={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},k="";for(P=0;P<b;P+=2){for(D=Math.floor((P-M)/1),U=Math.floor((P+1-M)/1),R=0;R<b;R+=1)X="\u2588",M<=R&&R<A&&M<=P&&P<A&&f.isDark(D,Math.floor((R-M)/1))&&(X=" "),M<=R&&R<A&&M<=P+1&&P+1<A&&f.isDark(U,Math.floor((R-M)/1))?X+=" ":X+="\u2588",k+=m<1&&P+1>=A?F[X]:L[X];k+=`
`}return b%2&&m>0?k.substring(0,k.length-b-1)+Array(b+1).join("\u2580"):k.substring(0,k.length-1)};return f.createASCII=function(m,y){if(m=m||1,m<2)return T(y);m-=1,y=typeof y>"u"?m*2:y;let b=f.getModuleCount()*m+y*2,M=y,A=b-y,P,R,D,U,X=Array(m+1).join("\u2588\u2588"),L=Array(m+1).join("  "),F="",k="";for(P=0;P<b;P+=1){for(D=Math.floor((P-M)/m),k="",R=0;R<b;R+=1)U=1,M<=R&&R<A&&M<=P&&P<A&&f.isDark(D,Math.floor((R-M)/m))&&(U=0),k+=U?X:L;for(D=0;D<m;D+=1)F+=k+`
`}return F.substring(0,F.length-1)},f.renderTo2dContext=function(m,y){y=y||2;let b=f.getModuleCount();for(let M=0;M<b;M++)for(let A=0;A<b;A++)m.fillStyle=f.isDark(M,A)?"black":"white",m.fillRect(A*y,M*y,y,y)},f};Ys.stringToBytes=function(s){let t=[];for(let e=0;e<s.length;e+=1){let n=s.charCodeAt(e);t.push(n&255)}return t};Ys.createStringToBytes=function(s,t){let e=(function(){let i=Mm(s),r=function(){let l=i.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=i.read();if(l==-1)break;let c=r(),f=r(),h=r(),u=String.fromCharCode(l<<8|c),d=f<<8|h;o[u]=d,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(i){let r=[];for(let a=0;a<i.length;a+=1){let o=i.charCodeAt(a);if(o<128)r.push(o);else{let l=e[i.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var bn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},qr={L:1,M:0,Q:3,H:2},rs={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},as=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,i={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return i.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},i.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},i.getPatternPosition=function(a){return s[a-1]},i.getMaskFunction=function(a){switch(a){case rs.PATTERN000:return function(o,l){return(o+l)%2==0};case rs.PATTERN001:return function(o,l){return o%2==0};case rs.PATTERN010:return function(o,l){return l%3==0};case rs.PATTERN011:return function(o,l){return(o+l)%3==0};case rs.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case rs.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case rs.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case rs.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},i.getErrorCorrectPolynomial=function(a){let o=Yr([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Yr([1,os.gexp(l)],0));return o},i.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case bn.MODE_NUMBER:return 10;case bn.MODE_ALPHA_NUM:return 9;case bn.MODE_8BIT_BYTE:return 8;case bn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case bn.MODE_NUMBER:return 12;case bn.MODE_ALPHA_NUM:return 11;case bn.MODE_8BIT_BYTE:return 16;case bn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case bn.MODE_NUMBER:return 14;case bn.MODE_ALPHA_NUM:return 13;case bn.MODE_8BIT_BYTE:return 16;case bn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},i.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let h=0;h<o;h+=1)for(let u=0;u<o;u+=1){let d=0,p=a.isDark(h,u);for(let v=-1;v<=1;v+=1)if(!(h+v<0||o<=h+v))for(let g=-1;g<=1;g+=1)u+g<0||o<=u+g||v==0&&g==0||p==a.isDark(h+v,u+g)&&(d+=1);d>5&&(l+=3+d-5)}for(let h=0;h<o-1;h+=1)for(let u=0;u<o-1;u+=1){let d=0;a.isDark(h,u)&&(d+=1),a.isDark(h+1,u)&&(d+=1),a.isDark(h,u+1)&&(d+=1),a.isDark(h+1,u+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let h=0;h<o;h+=1)for(let u=0;u<o-6;u+=1)a.isDark(h,u)&&!a.isDark(h,u+1)&&a.isDark(h,u+2)&&a.isDark(h,u+3)&&a.isDark(h,u+4)&&!a.isDark(h,u+5)&&a.isDark(h,u+6)&&(l+=40);for(let h=0;h<o;h+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,h)&&!a.isDark(u+1,h)&&a.isDark(u+2,h)&&a.isDark(u+3,h)&&a.isDark(u+4,h)&&!a.isDark(u+5,h)&&a.isDark(u+6,h)&&(l+=40);let c=0;for(let h=0;h<o;h+=1)for(let u=0;u<o;u+=1)a.isDark(u,h)&&(c+=1);let f=Math.abs(100*c/o/o-50)/5;return l+=f*10,l},i})(),os=(function(){let s=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)s[n]=1<<n;for(let n=8;n<256;n+=1)s[n]=s[n-4]^s[n-5]^s[n-6]^s[n-8];for(let n=0;n<255;n+=1)t[s[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return s[n]},e})(),Yr=function(s,t){if(typeof s.length>"u")throw s.length+"/"+t;let e=(function(){let i=0;for(;i<s.length&&s[i]==0;)i+=1;let r=new Array(s.length-i+t);for(let a=0;a<s.length-i;a+=1)r[a]=s[a+i];return r})(),n={};return n.getAt=function(i){return e[i]},n.getLength=function(){return e.length},n.multiply=function(i){let r=new Array(n.getLength()+i.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<i.getLength();o+=1)r[a+o]^=os.gexp(os.glog(n.getAt(a))+os.glog(i.getAt(o)));return Yr(r,0)},n.mod=function(i){if(n.getLength()-i.getLength()<0)return n;let r=os.glog(n.getAt(0))-os.glog(i.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<i.getLength();o+=1)a[o]^=os.gexp(os.glog(i.getAt(o))+r);return Yr(a,0).mod(i)},n},Af=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(i,r){let a={};return a.totalCount=i,a.dataCount=r,a},e={},n=function(i,r){switch(r){case qr.L:return s[(i-1)*4+0];case qr.M:return s[(i-1)*4+1];case qr.Q:return s[(i-1)*4+2];case qr.H:return s[(i-1)*4+3];default:return}};return e.getRSBlocks=function(i,r){let a=n(i,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+i+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let f=a[c*3+0],h=a[c*3+1],u=a[c*3+2];for(let d=0;d<f;d+=1)l.push(t(h,u))}return l},e})(),Ef=function(){let s=[],t=0,e={};return e.getBuffer=function(){return s},e.getAt=function(n){let i=Math.floor(n/8);return(s[i]>>>7-n%8&1)==1},e.put=function(n,i){for(let r=0;r<i;r+=1)e.putBit((n>>>i-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let i=Math.floor(t/8);s.length<=i&&s.push(0),n&&(s[i]|=128>>>t%8),t+=1},e},gm=function(s){let t=bn.MODE_NUMBER,e=s,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(i(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(i(o.substring(l,l+1)),4):o.length-l==2&&a.put(i(o.substring(l,l+2)),7))};let i=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},xm=function(s){let t=bn.MODE_ALPHA_NUM,e=s,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(i(a.charAt(o))*45+i(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(i(a.charAt(o)),6)};let i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},_m=function(s){let t=bn.MODE_8BIT_BYTE,e=s,n=Ys.stringToBytes(s),i={};return i.getMode=function(){return t},i.getLength=function(r){return n.length},i.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},i},vm=function(s){let t=bn.MODE_KANJI,e=s,n=Ys.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let i=n(s),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(i.length/2)},r.write=function(a){let o=i,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Cf=function(){let s=[],t={};return t.writeByte=function(e){s.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,i){n=n||0,i=i||e.length;for(let r=0;r<i;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return s},t.toString=function(){let e="";e+="[";for(let n=0;n<s.length;n+=1)n>0&&(e+=","),e+=s[n];return e+="]",e},t},ym=function(){let s=0,t=0,e=0,n="",i={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return i.writeByte=function(o){for(s=s<<8|o&255,t+=8,e+=1;t>=6;)r(s>>>t-6),t-=6},i.flush=function(){if(t>0&&(r(s<<6-t),s=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},i.toString=function(){return n},i},Mm=function(s){let t=s,e=0,n=0,i=0,r={};r.read=function(){for(;i<8;){if(e>=t.length){if(i==0)return-1;throw"unexpected end of file./"+i}let l=t.charAt(e);if(e+=1,l=="=")return i=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),i+=6}let o=n>>>i-8&255;return i-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},bm=function(s,t){let e=s,n=t,i=new Array(s*t),r={};r.setPixel=function(c,f,h){i[f*e+c]=h},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let f=2,h=o(f);c.writeByte(f);let u=0;for(;h.length-u>255;)c.writeByte(255),c.writeBytes(h,u,255),u+=255;c.writeByte(h.length-u),c.writeBytes(h,u,h.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let f=c,h=0,u=0,d={};return d.write=function(p,v){if(p>>>v)throw"length over";for(;h+v>=8;)f.writeByte(255&(p<<h|u)),v-=8-h,p>>>=8-h,u=0,h=0;u=p<<h|u,h=h+v},d.flush=function(){h>0&&f.writeByte(u)},d},o=function(c){let f=1<<c,h=(1<<c)+1,u=c+1,d=l();for(let _=0;_<f;_+=1)d.add(String.fromCharCode(_));d.add(String.fromCharCode(f)),d.add(String.fromCharCode(h));let p=Cf(),v=a(p);v.write(f,u);let g=0,x=String.fromCharCode(i[g]);for(g+=1;g<i.length;){let _=String.fromCharCode(i[g]);g+=1,d.contains(x+_)?x=x+_:(v.write(d.indexOf(x),u),d.size()<4095&&(d.size()==1<<u&&(u+=1),d.add(x+_)),x=_)}return v.write(d.indexOf(x),u),v.write(h,u),v.flush(),p.toByteArray()},l=function(){let c={},f=0,h={};return h.add=function(u){if(h.contains(u))throw"dup key:"+u;c[u]=f,f+=1},h.size=function(){return f},h.indexOf=function(u){return c[u]},h.contains=function(u){return typeof c[u]<"u"},h};return r},Sm=function(s,t,e){let n=bm(s,t);for(let o=0;o<t;o+=1)for(let l=0;l<s;l+=1)n.setPixel(l,o,e(l,o));let i=Cf();n.write(i);let r=ym(),a=i.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Rf=Ys,gy=Ys.stringToBytes;var fd=0,Gh=1,dd=2;var vs=1,pd=2,Tr=3,mi=0,_n=1,ve=2,Ki=0,Ar=1,ti=2,Vh=3,Hh=4,Rl=5;var zs=100,md=101,gd=102,xd=103,_d=104,vd=200,Pl=201,yd=202,Md=203,Wh=204,Fa=205,bd=206,Sd=207,wd=208,Td=209,Ad=210,Ed=211,Cd=212,Rd=213,Pd=214,qo=0,Yo=1,Zo=2,hr=3,Ko=4,Jo=5,$o=6,jo=7,Il=0,Id=1,Ld=2,Wn=0,Xh=1,qh=2,Yh=3,Er=4,Zh=5,Kh=6,Jh=7;var $h=300,Ji=301,ys=302,Oa=303,Ba=304,Hi=1e3,Si=1001,Qo=1002,Ve=1003,Ll=1004;var jh=1005;var un=1006,Dd=1007;var Gs=1008;var Bn=1009,Qh=1010,tu=1011,Cr=1012,Dl=1013,gi=1014,Ln=1015,Ze=1016,Nl=1017,Ul=1018,Vs=1020,eu=35902,nu=35899,iu=1021,su=1022,xi=1023,wi=1026,Ci=1027,Fl=1028,Ol=1029,Ms=1030,Bl=1031;var kl=1033,ka=33776,za=33777,Ga=33778,Va=33779,zl=35840,Gl=35841,Vl=35842,Hl=35843,Wl=36196,Xl=37492,ql=37496,Yl=37488,Zl=37489,Ha=37490,Kl=37491,Jl=37808,$l=37809,jl=37810,Ql=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,lc=37820,cc=37821,hc=36492,uc=36494,fc=36495,dc=36283,pc=36284,Wa=36285,mc=36286;var ia=2300,tl=2301,Ho=2302,Ph=2303,Ih=2400,Lh=2401,Dh=2402;var Nd=3200;var Xa=0,Ud=1,Xn="",mn="srgb",sa="srgb-linear",ra="linear",Ee="srgb";var Wo=7680;var Fd=519,Od=512,Bd=513,kd=514,ru=515,zd=516,Gd=517,au=518,ou=519,Vd=35044,qa=35048;var lu="300 es",Jn=2e3,ur=2001;function wm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Tm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tm.Float16Array=Float16Array);function Am(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hd(){let s=fr("canvas");return s.style.display="block",s}var Pf={},dr=null;function cu(...s){let t="THREE."+s.shift();dr?dr("log",t,...s):console.log(t,...s)}function Wd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function te(...s){s=Wd(s);let t="THREE."+s.shift();if(dr)dr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function jt(...s){s=Wd(s);let t="THREE."+s.shift();if(dr)dr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function $n(...s){let t=s.join(" ");t in Pf||(Pf[t]=!0,te(...s))}function Xd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qd={[qo]:qo,[Zo]:$o,[Ko]:Ko,[hr]:Jo,[Yo]:Yo,[$o]:Zo,[jo]:jo,[Jo]:hr},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ih=Math.PI/180,el=180/Math.PI;function Rr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[s&255]+Sn[s>>8&255]+Sn[s>>16&255]+Sn[s>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function fe(s,t,e){return Math.max(t,Math.min(e,s))}function Em(s,t){return(s%t+t)%t}function sh(s,t,e){return(1-e)*s+e*t}function gc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function hu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Rm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var gu=class gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gu.prototype.isVector2=!0;var dt=gu,Ai=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],f=n[i+2],h=n[i+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==u||c!==d||f!==p){let g=l*u+c*d+f*p+h*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let x=1-o;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);x=Math.sin(x*_)/S,o=Math.sin(o*_)/S,l=l*x+u*o,c=c*x+d*o,f=f*x+p*o,h=h*x+v*o}else{l=l*x+u*o,c=c*x+d*o,f=f*x+p*o,h=h*x+v*o;let _=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=_,c*=_,f*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],f=n[i+3],h=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*h+l*d-c*u,t[e+1]=l*p+f*u+c*h-o*d,t[e+2]=c*p+f*d+o*u-l*h,t[e+3]=f*p-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(i/2),h=o(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+i*c-r*l,this._y=i*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-i*o,this._w=a*f-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xu=class xu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),f=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=i+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xu.prototype.isVector3=!0;var G=xu,rh=new G,If=new Ai,_u=class _u{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],v=i[0],g=i[3],x=i[6],_=i[1],S=i[4],w=i[7],C=i[2],T=i[5],m=i[8];return r[0]=a*v+o*_+l*C,r[3]=a*g+o*S+l*T,r[6]=a*x+o*w+l*m,r[1]=c*v+f*_+h*C,r[4]=c*g+f*S+h*T,r[7]=c*x+f*w+h*m,r[2]=u*v+d*_+p*C,r[5]=u*g+d*S+p*T,r[8]=u*x+d*w+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,p=e*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(i*c-f*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(f*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_u.prototype.isMatrix3=!0;var se=_u,ah=new se,Lf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Df=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){let s={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?ra:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[sa]:{primaries:t,whitePoint:n,transfer:ra,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),s}var _e=Pm();function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zs,nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=fr("canvas")),Zs.width=t.width,Zs.height=t.height;let i=Zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Im=0,pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(oh(i[a].image)):r.push(oh(i[a]))}else r=oh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function oh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?nl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Lm=0,lh=new G,Tn=class s extends Ti{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Si,i=Si,r=un,a=Gs,o=xi,l=Bn,c=s.DEFAULT_ANISOTROPY,f=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Rr(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=$h;Tn.DEFAULT_ANISOTROPY=1;var vu=class vu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],x=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,w=(d+1)/2,C=(x+1)/2,T=(f+u)/4,m=(h+v)/4,y=(p+g)/4;return S>w&&S>C?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=T/n,r=m/n):w>C?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=T/i,r=y/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=m/r,i=y/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(u-f)/_,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vu.prototype.isVector4=!0;var Ne=vu,il=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new pr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},aa=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Cl=class Cl{constructor(t,e,n,i,r,a,o,l,c,f,h,u,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,f,h,u,d,p,v,g)}set(t,e,n,i,r,a,o,l,c,f,h,u,d,p,v,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=f,x[10]=h,x[14]=u,x[3]=d,x[7]=p,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),a=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,p=o*f,v=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u-v*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*h,p=o*f,v=o*h;e[0]=l*f,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*f,e[4]=v-u*h,e[8]=p*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+p,e[10]=u-v*h}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+v,e[5]=a*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dm,t,Nm)}lookAt(t,e,n){let i=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ls.crossVectors(n,zn),ls.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ls.crossVectors(n,zn)),ls.normalize(),po.crossVectors(zn,ls),i[0]=ls.x,i[4]=po.x,i[8]=zn.x,i[1]=ls.y,i[5]=po.y,i[9]=zn.y,i[2]=ls.z,i[6]=po.z,i[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],x=n[14],_=n[3],S=n[7],w=n[11],C=n[15],T=i[0],m=i[4],y=i[8],b=i[12],M=i[1],A=i[5],P=i[9],R=i[13],D=i[2],U=i[6],X=i[10],L=i[14],F=i[3],k=i[7],Z=i[11],lt=i[15];return r[0]=a*T+o*M+l*D+c*F,r[4]=a*m+o*A+l*U+c*k,r[8]=a*y+o*P+l*X+c*Z,r[12]=a*b+o*R+l*L+c*lt,r[1]=f*T+h*M+u*D+d*F,r[5]=f*m+h*A+u*U+d*k,r[9]=f*y+h*P+u*X+d*Z,r[13]=f*b+h*R+u*L+d*lt,r[2]=p*T+v*M+g*D+x*F,r[6]=p*m+v*A+g*U+x*k,r[10]=p*y+v*P+g*X+x*Z,r[14]=p*b+v*R+g*L+x*lt,r[3]=_*T+S*M+w*D+C*F,r[7]=_*m+S*A+w*U+C*k,r[11]=_*y+S*P+w*X+C*Z,r[15]=_*b+S*R+w*L+C*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],x=t[15],_=l*d-c*u,S=o*d-c*h,w=o*u-l*h,C=a*d-c*f,T=a*u-l*f,m=a*h-o*f;return e*(v*_-g*S+x*w)-n*(p*_-g*C+x*T)+i*(p*S-v*C+x*m)-r*(p*w-v*T+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],x=t[15],_=e*o-n*a,S=e*l-i*a,w=e*c-r*a,C=n*l-i*o,T=n*c-r*o,m=i*c-r*l,y=f*v-h*p,b=f*g-u*p,M=f*x-d*p,A=h*g-u*v,P=h*x-d*v,R=u*x-d*g,D=_*R-S*P+w*A+C*M-T*b+m*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(o*R-l*P+c*A)*U,t[1]=(i*P-n*R-r*A)*U,t[2]=(v*m-g*T+x*C)*U,t[3]=(u*T-h*m-d*C)*U,t[4]=(l*M-a*R-c*b)*U,t[5]=(e*R-i*M+r*b)*U,t[6]=(g*w-p*m-x*S)*U,t[7]=(f*m-u*w+d*S)*U,t[8]=(a*P-o*M+c*y)*U,t[9]=(n*M-e*P-r*y)*U,t[10]=(p*T-v*w+x*_)*U,t[11]=(h*w-f*T-d*_)*U,t[12]=(o*b-a*A-l*y)*U,t[13]=(e*A-n*b+i*y)*U,t[14]=(v*S-p*C-g*_)*U,t[15]=(f*C-h*S+u*_)*U,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,f*o+n,f*l-i*a,0,c*l-i*o,f*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,p=r*h,v=a*f,g=a*h,x=o*h,_=l*c,S=l*f,w=l*h,C=n.x,T=n.y,m=n.z;return i[0]=(1-(v+x))*C,i[1]=(d+w)*C,i[2]=(p-S)*C,i[3]=0,i[4]=(d-w)*T,i[5]=(1-(u+x))*T,i[6]=(g+_)*T,i[7]=0,i[8]=(p+S)*m,i[9]=(g-_)*m,i[10]=(1-(u+v))*m,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ks.set(i[0],i[1],i[2]).length(),o=Ks.set(i[4],i[5],i[6]).length(),l=Ks.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,f=1/o,h=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=f,ci.elements[5]*=f,ci.elements[6]*=f,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,e.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Jn,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Jn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ur)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Jn,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Jn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ur)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Cl.prototype.isMatrix4=!0;var be=Cl,Ks=new G,ci=new be,Dm=new G(0,0,0),Nm=new G(1,1,1),ls=new G,po=new G,zn=new G,Nf=new be,Uf=new Ai,jn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],f=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Um=0,Ff=new G,Js=new Ai,Oi=new be,mo=new G,Zr=new G,Fm=new G,Om=new Ai,Of=new G(1,0,0),Bf=new G(0,1,0),kf=new G(0,0,1),zf={type:"added"},Bm={type:"removed"},$s={type:"childadded",child:null},ch={type:"childremoved",child:null},hh=!0,uh=!0,qe=class s extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new jn,n=new Ai,i=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new be},normalMatrix:{value:new se}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=hh,this.matrixWorldAutoUpdate=uh,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(Of,t)}rotateY(t){return this.rotateOnAxis(Bf,t)}rotateZ(t){return this.rotateOnAxis(kf,t)}translateOnAxis(t,e){return Ff.copy(t).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Of,t)}translateY(t){return this.translateOnAxis(Bf,t)}translateZ(t){return this.translateOnAxis(kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mo.copy(t):mo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Zr,mo,this.up):Oi.lookAt(mo,Zr,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(Oi),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zf),$s.child=t,this.dispatchEvent($s),$s.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bm),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zf),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Om,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh=t}};qe.DEFAULT_UP=new G(0,1,0);var Fn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(km)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Is={h:0,s:0,l:0};function fh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=Em(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fh(a,r,t+1/3),this.g=fh(a,r,t),this.b=fh(a,r,t-1/3)}return _e.colorSpaceToWorking(this,i),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=Yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return _e.workingToColorSpace(wn.copy(this),t),Math.round(fe(wn.r*255,0,255))*65536+Math.round(fe(wn.g*255,0,255))*256+Math.round(fe(wn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(wn.copy(this),e);let n=wn.r,i=wn.g,r=wn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=mn){_e.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,i=wn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Is),hi.s===0&&(hi.h=Is.h),Is.s===0&&(Is.h=hi.h);let n=sh(hi.h,Is.h,e),i=sh(hi.s,Is.s,e),r=sh(hi.l,Is.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Gt;Gt.NAMES=Yd;var la=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ca=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wi=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new G,Bi=new G,dh=new G,ki=new G,js=new G,Qs=new G,Gf=new G,ph=new G,mh=new G,gh=new G,xh=new Ne,_h=new Ne,vh=new Ne,ha=class s{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ui.subVectors(t,e),i.cross(ui);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ui.subVectors(i,e),Bi.subVectors(n,e),dh.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(Bi),l=ui.dot(dh),c=Bi.dot(Bi),f=Bi.dot(dh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,p=(a*f-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return xh.setScalar(0),_h.setScalar(0),vh.setScalar(0),xh.fromBufferAttribute(t,e),_h.fromBufferAttribute(t,n),vh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(xh,r.x),a.addScaledVector(_h,r.y),a.addScaledVector(vh,r.z),a}static isFrontFacing(t,e,n,i){return ui.subVectors(n,e),Bi.subVectors(t,e),ui.cross(Bi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ui.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;js.subVectors(i,n),Qs.subVectors(r,n),ph.subVectors(t,n);let l=js.dot(ph),c=Qs.dot(ph);if(l<=0&&c<=0)return e.copy(n);mh.subVectors(t,i);let f=js.dot(mh),h=Qs.dot(mh);if(f>=0&&h<=f)return e.copy(i);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(js,a);gh.subVectors(t,r);let d=js.dot(gh),p=Qs.dot(gh);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Qs,o);let g=f*p-d*h;if(g<=0&&h-f>=0&&d-p>=0)return Gf.subVectors(r,i),o=(h-f)/(h-f+(d-p)),e.copy(i).addScaledVector(Gf,o);let x=1/(g+v+u);return a=v*x,o=u*x,e.copy(n).addScaledVector(js,a).addScaledVector(Qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Kr),xo.subVectors(this.max,Kr),tr.subVectors(t.a,Kr),er.subVectors(t.b,Kr),nr.subVectors(t.c,Kr),!yh(zm,tr,er,nr,xo)))return!1;cs.subVectors(er,tr),hs.subVectors(nr,er),Ls.subVectors(tr,nr);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Ls.z,Ls.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Ls.z,0,-Ls.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Ls.y,Ls.x,0];return yh(e,tr,er,nr,xo)?(_o.crossVectors(cs,hs),e=[_o.x,_o.y,_o.z],yh(e,tr,er,nr,xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new G,new G,new G,new G,new G,new G,new G,new G],fi=new G,go=new Ei,tr=new G,er=new G,nr=new G,cs=new G,hs=new G,Ls=new G,Kr=new G,xo=new G,_o=new G,Ds=new G,zm=[1,0,0,0,1,0,0,0,1];function yh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ds.fromArray(s,r);let o=i.x*Math.abs(Ds.x)+i.y*Math.abs(Ds.y)+i.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),f=n.dot(Ds);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Qe=new G,vo=new dt,Gm=0,Fe=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vd,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rm(t,this.array)}};var gr=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vm=new Ei,Jr=new G,Mh=new G,fs=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Jr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(Mh)),this.expandByPoint(Jr.copy(t.center).sub(Mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hm=0,Kn=new be,bh=new qe,ir=new G,Gn=new Ei,$r=new Ei,Mi=new G,yo=new G,Mo=new G,Ie=class s extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wm(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,Gn.min),Mo.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(Gn.min,$r.min),Mo.addVectors(Gn.max,$r.max),Gn.expandByPoint(yo),Gn.expandByPoint(Mo)):(Gn.expandByPoint($r.min),Gn.expandByPoint($r.max))}Gn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Mi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Mi.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(t,c),Mi.add(ir)),i=Math.max(i,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let b=0;b<n.count;b++)o[b]=new G,l[b]=new G;let f=new G,h=new G,u=new G,d=new dt,p=new dt,v=new dt,g=new G,x=new G;function _(b,M,A){c[b]=c[M]=c[A]=1,f.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,A),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),v.fromBufferAttribute(r,A),h.sub(f),u.sub(f),p.sub(d),v.sub(d);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(P),x.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(P),o[b].add(g),o[M].add(g),o[A].add(g),l[b].add(x),l[M].add(x),l[A].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let b=0,M=S.length;b<M;++b){let A=S[b],P=A.start,R=A.count;for(let D=P,U=Math.min(t.count,P+R);D<U;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new G,C=new G,T=new G,m=new G;function y(b){T.fromBufferAttribute(i,b),m.copy(T);let M=o[b];w.copy(M),w.sub(T.multiplyScalar(T.dot(M))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),C.crossVectors(m,M);let P=C.dot(l[b])<0?-1:1;a.setXYZW(b,w.x,w.y,w.z,P)}for(let b=0,M=n.count;b<M;++b)c[b]&&y(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new G,r=new G,a=new G,o=new G,l=new G,c=new G,f=new G,h=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(i,r),f.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(i,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let x=0;x<f;x++)u[p++]=c[d++]}return new Fe(u,f,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sh=new G,Wm=new G,Xm=new se,di=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Sh.subVectors(n,e).cross(Wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Sh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xm.getNormalMatrix(t),i=this.coplanarPoint(Sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qm=0,Xi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Ar,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Fa,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bo=new G,Vf=new G,ua=class extends qe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){bo.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(bo);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){bo.setFromMatrixPosition(t.matrixWorld),Vf.setFromMatrixPosition(this.matrixWorld);let n=bo.distanceTo(Vf)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Gi=new G,wh=new G,So=new G,wo=new G,rl=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wh.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(wh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(So),o=wo.dot(this.direction),l=-wo.dot(So),c=wo.lengthSq(),f=Math.abs(1-a*a),h,u,d,p;if(f>0)if(h=a*l-o,u=a*o-l,p=r*f,h>=0)if(u>=-p)if(u<=p){let v=1/f;h*=v,u*=v,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(wh).addScaledVector(So,u),d}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),i=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,x=n.x-a.x,_=n.y-a.y,S=n.z-a.z,w=Math.abs(l),C=Math.abs(c),T=Math.abs(f),m,y,b,M,A,P,R,D,U,X,L,F;if(w>=C&&w>=T?(b=l,P=h,U=p,F=x,l>=0?(m=c,y=f,M=u,A=d,R=v,D=g,X=_,L=S):(m=f,y=c,M=d,A=u,R=g,D=v,X=S,L=_)):C>=T?(b=c,P=u,U=v,F=_,c>=0?(m=f,y=l,M=d,A=h,R=g,D=p,X=S,L=x):(m=l,y=f,M=h,A=d,R=p,D=g,X=x,L=S)):(b=f,P=d,U=g,F=S,f>=0?(m=l,y=c,M=h,A=u,R=p,D=v,X=x,L=_):(m=c,y=l,M=u,A=h,R=v,D=p,X=_,L=x)),b===0)return null;let k=m/b,Z=y/b,lt=1/b,ht=M-k*P,gt=A-Z*P,tt=R-k*U,yt=D-Z*U,Mt=X-k*F,It=L-Z*F,mt=Mt*yt-It*tt,z=ht*It-gt*Mt,nt=tt*gt-yt*ht;if(i){if(mt<0||z<0||nt<0)return null}else if((mt<0||z<0||nt<0)&&(mt>0||z>0||nt>0))return null;let J=mt+z+nt;if(J===0)return null;let V=lt*(mt*P+z*U+nt*F);return(J>0?V<0:V>0)?null:this.at(V/J,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hf=new be,Ns=new rl,To=new fs,Wf=new G,Ao=new G,Eo=new G,Co=new G,Xf=new G,qf=new G,Yf=new G,Ro=new dt,Po=new dt,Io=new dt,Th=new Ne,Lo=new Ne,Zf=new G,Do=new G,me=class extends qe{constructor(t=new Ie,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Lo.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(Th.fromBufferAttribute(a[c],e),o?Lo.addScaledVector(Th,h):Lo.addScaledVector(Th.sub(n),h))}n.add(Lo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(To.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(To,Wf)===null||Ns.origin.distanceToSquared(Wf)>(t.far-t.near)**2))&&(Hf.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(Hf),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],x=a[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let w=_,C=S;w<C;w+=3){let T=o.getX(w),m=o.getX(w+1),y=o.getX(w+2);i=No(this,x,t,n,c,f,h,T,m,y),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,x=v;g<x;g+=3){let _=o.getX(g),S=o.getX(g+1),w=o.getX(g+2);i=No(this,a,t,n,c,f,h,_,S,w),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],x=a[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let w=_,C=S;w<C;w+=3){let T=w,m=w+1,y=w+2;i=No(this,x,t,n,c,f,h,T,m,y),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,x=v;g<x;g+=3){let _=g,S=g+1,w=g+2;i=No(this,a,t,n,c,f,h,_,S,w),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Ym(s,t,e,n,i,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===mi,o),l===null)return null;Do.copy(o),Do.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:s}}function No(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Ao),s.getVertexAttribute("position",l,Eo),s.getVertexAttribute("position",c,Co);let f=Ym(s,t,e,n,Ao,Eo,Co,Zf);if(f){let h=new G;ha.getBarycoord(Zf,Ao,Eo,Co,h),i&&(s.getVertexAttribute("uv",o,Ro),s.getVertexAttribute("uv",l,Po),s.getVertexAttribute("uv",c,Io),f.uv=new dt().addScaledVector(Ro,h.x).addScaledVector(Po,h.y).addScaledVector(Io,h.z)),r&&(s.getVertexAttribute("uv1",o,Ro),s.getVertexAttribute("uv1",l,Po),s.getVertexAttribute("uv1",c,Io),f.uv1=new dt().addScaledVector(Ro,h.x).addScaledVector(Po,h.y).addScaledVector(Io,h.z)),a&&(s.getVertexAttribute("normal",o,Xf),s.getVertexAttribute("normal",l,qf),s.getVertexAttribute("normal",c,Yf),f.normal=new G().addScaledVector(Xf,h.x).addScaledVector(qf,h.y).addScaledVector(Yf,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};ha.getNormal(Ao,Eo,Co,u.normal),f.face=u,f.barycoord=h}return f}var fa=class extends Tn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ve,f=Ve,h,u){super(null,a,o,l,c,f,i,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=class extends Fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new be,Kf=new be,Uo=[],Jf=new Ei,Zm=new be,jr=new me,Qr=new fs,Qn=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Jf.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(Jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Qr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,sr),Kf.multiplyMatrices(n,sr),jr.matrixWorld=Kf,jr.raycast(t,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,e.push(l)}Uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(i*this.count),i,this.count,Fl,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new fs,Km=new dt(.5,.5),Fo=new G,ps=class{constructor(t=new di,e=new di,n=new di,i=new di,r=new di,a=new di){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],x=r[11],_=r[12],S=r[13],w=r[14],C=r[15];if(i[0].setComponents(c-a,d-f,x-p,C-_).normalize(),i[1].setComponents(c+a,d+f,x+p,C+_).normalize(),i[2].setComponents(c+o,d+h,x+v,C+S).normalize(),i[3].setComponents(c-o,d-h,x-v,C-S).normalize(),n)i[4].setComponents(l,u,g,w).normalize(),i[5].setComponents(c-l,d-u,x-g,C-w).normalize();else if(i[4].setComponents(c-l,d-u,x-g,C-w).normalize(),e===Jn)i[5].setComponents(c+l,d+u,x+g,C+w).normalize();else if(e===ur)i[5].setComponents(l,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=Km.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Fo.x=i.normal.x>0?t.max.x:t.min.x,Fo.y=i.normal.y>0?t.max.y:t.min.y,Fo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$f=new be,al=class s{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];$f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ps),n[i].setFromProjectionMatrix($f,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ps),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var da=class extends Tn{constructor(t=[],e=Ji,n,i,r,a,o,l,c,f){super(t,e,n,i,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qi=class extends Tn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends Tn{constructor(t,e,n=gi,i,r,a,o=Ve,l=Ve,c,f=wi,h=1){if(f!==wi&&f!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,i,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends Yi{constructor(t,e=gi,n=Ji,i,r,a=Ve,o=Ve,l,c=wi){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ma=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},tn=class s extends Ie{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(h,2));function p(v,g,x,_,S,w,C,T,m,y,b){let M=w/m,A=C/y,P=w/2,R=C/2,D=T/2,U=m+1,X=y+1,L=0,F=0,k=new G;for(let Z=0;Z<X;Z++){let lt=Z*A-R;for(let ht=0;ht<U;ht++){let gt=ht*M-P;k[v]=gt*_,k[g]=lt*S,k[x]=D,c.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[x]=T>0?1:-1,f.push(k.x,k.y,k.z),h.push(ht/m),h.push(1-Z/y),L+=1}}for(let Z=0;Z<y;Z++)for(let lt=0;lt<m;lt++){let ht=u+lt+U*Z,gt=u+lt+U*(Z+1),tt=u+(lt+1)+U*(Z+1),yt=u+(lt+1)+U*Z;l.push(ht,gt,yt),l.push(gt,tt,yt),F+=6}o.addGroup(d,F,b),d+=F,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Os=class s extends Ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new G,f=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=n+h/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ce=class s extends Ie{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let f=[],h=[],u=[],d=[],p=0,v=[],g=n/2,x=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new oe(h,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(d,2));function _(){let w=new G,C=new G,T=0,m=(e-t)/n;for(let y=0;y<=r;y++){let b=[],M=y/r,A=M*(e-t)+t;for(let P=0;P<=i;P++){let R=P/i,D=R*l+o,U=Math.sin(D),X=Math.cos(D);C.x=A*U,C.y=-M*n+g,C.z=A*X,h.push(C.x,C.y,C.z),w.set(U,m,X).normalize(),u.push(w.x,w.y,w.z),d.push(R,1-M),b.push(p++)}v.push(b)}for(let y=0;y<i;y++)for(let b=0;b<r;b++){let M=v[b][y],A=v[b+1][y],P=v[b+1][y+1],R=v[b][y+1];(t>0||b!==0)&&(f.push(M,A,R),T+=3),(e>0||b!==r-1)&&(f.push(A,P,R),T+=3)}c.addGroup(x,T,0),x+=T}function S(w){let C=p,T=new dt,m=new G,y=0,b=w===!0?t:e,M=w===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,g*M,0),u.push(0,M,0),d.push(.5,.5),p++;let A=p;for(let P=0;P<=i;P++){let D=P/i*l+o,U=Math.cos(D),X=Math.sin(D);m.x=b*X,m.y=g*M,m.z=b*U,h.push(m.x,m.y,m.z),u.push(0,M,0),T.x=U*.5+.5,T.y=X*.5*M+.5,d.push(T.x,T.y),p++}for(let P=0;P<i;P++){let R=C+P,D=A+P;w===!0?f.push(D,D+1,R):f.push(D+1,D,R),y+=3}c.addGroup(x,y,w===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bs=class s extends Ce{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class s extends Ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),f(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new G,w=new G,C=new G;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],w),d(e[T+2],C),l(S,w,C,_)}function l(_,S,w,C){let T=C+1,m=[];for(let y=0;y<=T;y++){m[y]=[];let b=_.clone().lerp(w,y/T),M=S.clone().lerp(w,y/T),A=T-y;for(let P=0;P<=A;P++)P===0&&y===T?m[y][P]=b:m[y][P]=b.clone().lerp(M,P/A)}for(let y=0;y<T;y++)for(let b=0;b<2*(T-y)-1;b++){let M=Math.floor(b/2);b%2===0?(u(m[y][M+1]),u(m[y+1][M]),u(m[y][M])):(u(m[y][M+1]),u(m[y+1][M+1]),u(m[y+1][M]))}}function c(_){let S=new G;for(let w=0;w<r.length;w+=3)S.x=r[w+0],S.y=r[w+1],S.z=r[w+2],S.normalize().multiplyScalar(_),r[w+0]=S.x,r[w+1]=S.y,r[w+2]=S.z}function f(){let _=new G;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let w=g(_)/2/Math.PI+.5,C=x(_)/Math.PI+.5;a.push(w,1-C)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let S=a[_+0],w=a[_+2],C=a[_+4],T=Math.max(S,w,C),m=Math.min(S,w,C);T>.9&&m<.1&&(S<.2&&(a[_+0]+=1),w<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,S){let w=_*3;S.x=t[w+0],S.y=t[w+1],S.z=t[w+2]}function p(){let _=new G,S=new G,w=new G,C=new G,T=new dt,m=new dt,y=new dt;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),w.set(r[b+6],r[b+7],r[b+8]),T.set(a[M+0],a[M+1]),m.set(a[M+2],a[M+3]),y.set(a[M+4],a[M+5]),C.copy(_).add(S).add(w).divideScalar(3);let A=g(C);v(T,M+0,_,A),v(m,M+2,S,A),v(y,M+4,w,A)}}function v(_,S,w,C){C<0&&_.x===1&&(a[S]=_.x-1),w.x===0&&w.z===0&&(a[S]=C/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let f=n[i],u=n[i+1]-f,d=(a-f)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new dt:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,i=[],r=[],a=[],o=new G,l=new be;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,f=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(fe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(fe(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends Vn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ll=class extends _r{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,d*=f,i(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var jf=new G,Qf=new G,Ah=new uu,Eh=new uu,Ch=new uu,vr=class extends Vn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=i[(o-1)%r]:(Qf.subVectors(i[0],i[1]).add(i[0]),c=Qf);let h=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?f=i[(o+2)%r]:(jf.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=jf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Ah.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,p,v,g),Eh.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,p,v,g),Ch.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,p,v,g)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),Eh.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),Ch.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return n.set(Ah.calc(l),Eh.calc(l),Ch.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function td(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Jm(s,t){let e=1-s;return e*e*t}function $m(s,t){return 2*(1-s)*s*t}function jm(s,t){return s*s*t}function ea(s,t,e,n){return Jm(s,t)+$m(s,e)+jm(s,n)}function Qm(s,t){let e=1-s;return e*e*e*t}function t0(s,t){let e=1-s;return 3*e*e*s*t}function e0(s,t){return 3*(1-s)*s*s*t}function n0(s,t){return s*s*s*t}function na(s,t,e,n,i){return Qm(s,t)+t0(s,e)+e0(s,n)+n0(s,i)}var ga=class extends Vn{constructor(t=new dt,e=new dt,n=new dt,i=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new dt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(na(t,i.x,r.x,a.x,o.x),na(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends Vn{constructor(t=new G,e=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(na(t,i.x,r.x,a.x,o.x),na(t,i.y,r.y,a.y,o.y),na(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Vn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Vn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Vn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(t,i.x,r.x,a.x),ea(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Vn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(t,i.x,r.x,a.x),ea(t,i.y,r.y,a.y),ea(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],f=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(td(o,l.x,c.x,f.x,h.x),td(o,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new dt().fromArray(i))}return this}},Nh=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:vr,CubicBezierCurve:ga,CubicBezierCurve3:cl,EllipseCurve:_r,LineCurve:xa,LineCurve3:hl,QuadraticBezierCurve:_a,QuadraticBezierCurve3:ul,SplineCurve:va}),fl=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Nh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ya=class extends fl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xa(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new _a(this.currentPoint.clone(),new dt(t,e),new dt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new ga(this.currentPoint.clone(),new dt(t,e),new dt(n,i),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new va(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new _r(t,e,n,i,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yr=class extends ya{constructor(t){super(t),this.uuid=Rr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ya().fromJSON(i))}return this}};function i0(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Zd(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=l0(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let f=o,h=l;for(let u=e;u<i;u+=e){let d=s[u],p=s[u+1];d<o&&(o=d),p<l&&(l=p),d>f&&(f=d),p>h&&(h=p)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return Ma(r,a,e,o,l,c,0),a}function Zd(s,t,e,n,i){let r;if(i===v0(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=ed(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ed(a/n|0,s[a],s[a+1],r);return r&&Mr(r,r.next)&&(Sa(r),r=r.next),r}function ks(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Mr(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Sa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ma(s,t,e,n,i,r,a){if(!s)return;!a&&r&&d0(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?r0(s,n,i,r):s0(s)){t.push(l.i,s.i,c.i),Sa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=a0(ks(s),t),Ma(s,t,e,n,i,r,2)):a===2&&o0(s,t,e,n,i,r):Ma(ks(s),t,e,n,i,r,1);break}}}function s0(s){let t=s.prev,e=s,n=s.next;if(Ge(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(i,r,a),h=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&ta(i,o,r,l,a,c,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function r0(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ge(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,f=i.y,h=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(f,h,u),v=Math.max(o,l,c),g=Math.max(f,h,u),x=Uh(d,p,t,e,n),_=Uh(v,g,t,e,n),S=s.prevZ,w=s.nextZ;for(;S&&S.z>=x&&w&&w.z<=_;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=g&&S!==i&&S!==a&&ta(o,f,l,h,c,u,S.x,S.y)&&Ge(S.prev,S,S.next)>=0||(S=S.prevZ,w.x>=d&&w.x<=v&&w.y>=p&&w.y<=g&&w!==i&&w!==a&&ta(o,f,l,h,c,u,w.x,w.y)&&Ge(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;S&&S.z>=x;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=g&&S!==i&&S!==a&&ta(o,f,l,h,c,u,S.x,S.y)&&Ge(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;w&&w.z<=_;){if(w.x>=d&&w.x<=v&&w.y>=p&&w.y<=g&&w!==i&&w!==a&&ta(o,f,l,h,c,u,w.x,w.y)&&Ge(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function a0(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Mr(n,i)&&Jd(n,e,e.next,i)&&ba(n,i)&&ba(i,n)&&(t.push(n.i,e.i,i.i),Sa(e),Sa(e.next),e=s=i),e=e.next}while(e!==s);return ks(e)}function o0(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&g0(a,o)){let l=$d(a,o);a=ks(a,a.next),l=ks(l,l.next),Ma(a,t,e,n,i,r,0),Ma(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function l0(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Zd(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(m0(c))}i.sort(c0);for(let r=0;r<i.length;r++)e=h0(i[r],e);return e}function c0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function h0(s,t){let e=u0(s,t);if(!e)return t;let n=$d(e,s);return ks(n,n.next),ks(e,e.next)}function u0(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Mr(s,e))return e;do{if(Mr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Kd(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);ba(e,s)&&(h<f||h===f&&(e.x>a.x||e.x===a.x&&f0(a,e)))&&(a=e,f=h)}e=e.next}while(e!==o);return a}function f0(s,t){return Ge(s.prev,s,t.prev)<0&&Ge(t.next,s,s.next)<0}function d0(s,t,e,n){let i=s;do i.z===0&&(i.z=Uh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,p0(i)}function p0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Uh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function m0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Kd(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function ta(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Kd(s,t,e,n,i,r,a,o)}function g0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!x0(s,t)&&(ba(s,t)&&ba(t,s)&&_0(s,t)&&(Ge(s.prev,s,t.prev)||Ge(s,t.prev,t))||Mr(s,t)&&Ge(s.prev,s,s.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Mr(s,t){return s.x===t.x&&s.y===t.y}function Jd(s,t,e,n){let i=Bo(Ge(s,t,e)),r=Bo(Ge(s,t,n)),a=Bo(Ge(e,n,s)),o=Bo(Ge(e,n,t));return!!(i!==r&&a!==o||i===0&&Oo(s,e,t)||r===0&&Oo(s,n,t)||a===0&&Oo(e,s,n)||o===0&&Oo(e,t,n))}function Oo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Bo(s){return s>0?1:s<0?-1:0}function x0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Jd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ba(s,t){return Ge(s.prev,s,s.next)<0?Ge(s,t,s.next)>=0&&Ge(s,s.prev,t)>=0:Ge(s,t,s.prev)<0||Ge(s,s.next,t)<0}function _0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function $d(s,t){let e=Fh(s.i,s.x,s.y),n=Fh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ed(s,t,e,n){let i=Fh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Sa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Oh=class{static triangulate(t,e,n=2){return i0(t,e,n)}},Fs=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];nd(t),id(n,t);let a=t.length;e.forEach(nd);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,id(n,e[l]);let o=Oh.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function nd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function id(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var wa=class s extends Ie{constructor(t=new yr([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:y0,S,w=!1,C,T,m,y;if(x){S=x.getSpacedPoints(f),w=!0,u=!1;let Y=x.isCatmullRomCurve3?x.closed:!1;C=x.computeFrenetFrames(f,Y),T=new G,m=new G,y=new G}u||(g=0,d=0,p=0,v=0);let b=o.extractPoints(c),M=b.shape,A=b.holes;!Fs.isClockWise(M)&&(M=M.reverse());for(let Y=0,$=A.length;Y<$;Y++){let q=A[Y];Fs.isClockWise(q)&&(A[Y]=q.reverse())}function R(Y){let q=10000000000000001e-36,H=Y[0];for(let K=1;K<=Y.length;K++){let ft=K%Y.length,ut=Y[ft],wt=ut.x-H.x,Dt=ut.y-H.y,zt=wt*wt+Dt*Dt,B=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(H.x),Math.abs(H.y)),ae=q*B*B;if(zt<=ae){Y.splice(ft,1),K--;continue}H=ut}}R(M),A.forEach(R);let D=A.length,U=M;for(let Y=0;Y<D;Y++){let $=A[Y];M=M.concat($)}function X(Y,$,q){return $||jt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector($,q)}let L=M.length;function F(Y,$,q){let H,K,ft,ut=Y.x-$.x,wt=Y.y-$.y,Dt=q.x-Y.x,zt=q.y-Y.y,B=ut*ut+wt*wt,ae=ut*zt-wt*Dt;if(Math.abs(ae)>Number.EPSILON){let Jt=Math.sqrt(B),le=Math.sqrt(Dt*Dt+zt*zt),bt=$.x-wt/Jt,Pe=$.y+ut/Jt,Vt=q.x-zt/le,ie=q.y+Dt/le,N=((Vt-bt)*zt-(ie-Pe)*Dt)/(ut*zt-wt*Dt);H=bt+ut*N-Y.x,K=Pe+wt*N-Y.y;let E=H*H+K*K;if(E<=2)return new dt(H,K);ft=Math.sqrt(E/2)}else{let Jt=!1;ut>Number.EPSILON?Dt>Number.EPSILON&&(Jt=!0):ut<-Number.EPSILON?Dt<-Number.EPSILON&&(Jt=!0):Math.sign(wt)===Math.sign(zt)&&(Jt=!0),Jt?(H=-wt,K=ut,ft=Math.sqrt(B)):(H=ut,K=wt,ft=Math.sqrt(B/2))}return new dt(H/ft,K/ft)}let k=[];for(let Y=0,$=U.length,q=$-1,H=Y+1;Y<$;Y++,q++,H++)q===$&&(q=0),H===$&&(H=0),k[Y]=F(U[Y],U[q],U[H]);let Z=[],lt,ht=k.concat();for(let Y=0,$=D;Y<$;Y++){let q=A[Y];lt=[];for(let H=0,K=q.length,ft=K-1,ut=H+1;H<K;H++,ft++,ut++)ft===K&&(ft=0),ut===K&&(ut=0),lt[H]=F(q[H],q[ft],q[ut]);Z.push(lt),ht=ht.concat(lt)}let gt;if(g===0)gt=Fs.triangulateShape(U,A);else{let Y=[],$=[];for(let q=0;q<g;q++){let H=q/g,K=d*Math.cos(H*Math.PI/2),ft=p*Math.sin(H*Math.PI/2)+v;for(let ut=0,wt=U.length;ut<wt;ut++){let Dt=X(U[ut],k[ut],ft);z(Dt.x,Dt.y,-K),H===0&&Y.push(Dt)}for(let ut=0,wt=D;ut<wt;ut++){let Dt=A[ut];lt=Z[ut];let zt=[];for(let B=0,ae=Dt.length;B<ae;B++){let Jt=X(Dt[B],lt[B],ft);z(Jt.x,Jt.y,-K),H===0&&zt.push(Jt)}H===0&&$.push(zt)}}gt=Fs.triangulateShape(Y,$)}let tt=gt.length,yt=p+v;for(let Y=0;Y<L;Y++){let $=u?X(M[Y],ht[Y],yt):M[Y];w?(m.copy(C.normals[0]).multiplyScalar($.x),T.copy(C.binormals[0]).multiplyScalar($.y),y.copy(S[0]).add(m).add(T),z(y.x,y.y,y.z)):z($.x,$.y,0)}for(let Y=1;Y<=f;Y++)for(let $=0;$<L;$++){let q=u?X(M[$],ht[$],yt):M[$];w?(m.copy(C.normals[Y]).multiplyScalar(q.x),T.copy(C.binormals[Y]).multiplyScalar(q.y),y.copy(S[Y]).add(m).add(T),z(y.x,y.y,y.z)):z(q.x,q.y,h/f*Y)}for(let Y=g-1;Y>=0;Y--){let $=Y/g,q=d*Math.cos($*Math.PI/2),H=p*Math.sin($*Math.PI/2)+v;for(let K=0,ft=U.length;K<ft;K++){let ut=X(U[K],k[K],H);z(ut.x,ut.y,h+q)}for(let K=0,ft=A.length;K<ft;K++){let ut=A[K];lt=Z[K];for(let wt=0,Dt=ut.length;wt<Dt;wt++){let zt=X(ut[wt],lt[wt],H);w?z(zt.x,zt.y+S[f-1].y,S[f-1].x+q):z(zt.x,zt.y,h+q)}}}Mt(),It();function Mt(){let Y=i.length/3;if(u){let $=0,q=L*$;for(let H=0;H<tt;H++){let K=gt[H];nt(K[2]+q,K[1]+q,K[0]+q)}$=f+g*2,q=L*$;for(let H=0;H<tt;H++){let K=gt[H];nt(K[0]+q,K[1]+q,K[2]+q)}}else{for(let $=0;$<tt;$++){let q=gt[$];nt(q[2],q[1],q[0])}for(let $=0;$<tt;$++){let q=gt[$];nt(q[0]+L*f,q[1]+L*f,q[2]+L*f)}}n.addGroup(Y,i.length/3-Y,0)}function It(){let Y=i.length/3,$=0;mt(U,$),$+=U.length;for(let q=0,H=A.length;q<H;q++){let K=A[q];mt(K,$),$+=K.length}n.addGroup(Y,i.length/3-Y,1)}function mt(Y,$){let q=Y.length;for(;--q>=0;){let H=q,K=q-1;K<0&&(K=Y.length-1);for(let ft=0,ut=f+g*2;ft<ut;ft++){let wt=L*ft,Dt=L*(ft+1),zt=$+H+wt,B=$+K+wt,ae=$+K+Dt,Jt=$+H+Dt;J(zt,B,ae,Jt)}}}function z(Y,$,q){l.push(Y),l.push($),l.push(q)}function nt(Y,$,q){V(Y),V($),V(q);let H=i.length/3,K=_.generateTopUV(n,i,H-3,H-2,H-1);st(K[0]),st(K[1]),st(K[2])}function J(Y,$,q,H){V(Y),V($),V(H),V($),V(q),V(H);let K=i.length/3,ft=_.generateSideWallUV(n,i,K-6,K-3,K-2,K-1);st(ft[0]),st(ft[1]),st(ft[3]),st(ft[1]),st(ft[2]),st(ft[3])}function V(Y){i.push(l[Y*3+0]),i.push(l[Y*3+1]),i.push(l[Y*3+2])}function st(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return M0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Nh[i.type]().fromJSON(i)),new s(n,t.options)}},y0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],f=t[i*3+1];return[new dt(r,a),new dt(o,l),new dt(c,f)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],h=t[n*3+2],u=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-h),new dt(u,1-p),new dt(v,1-x)]:[new dt(o,1-l),new dt(f,1-h),new dt(d,1-p),new dt(g,1-x)]}};function M0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ta=class s extends ol{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Aa=class s extends Ie{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=fe(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/e,h=new G,u=new dt,d=new G,p=new G,v=new G,g=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,d.x=x*1,d.y=-g,d.z=x*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,d.x=x*1,d.y=-g,d.z=x*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=e;_++){let S=n+_*f*i,w=Math.sin(S),C=Math.cos(S);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*w,h.y=t[T].y,h.z=t[T].x*C,a.push(h.x,h.y,h.z),u.x=_/e,u.y=T/(t.length-1),o.push(u.x,u.y);let m=l[3*T+0]*w,y=l[3*T+1],b=l[3*T+0]*C;c.push(m,y,b)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let w=S+_*t.length,C=w,T=w+t.length,m=w+t.length+1,y=w+1;r.push(C,T,y),r.push(m,y,T)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var en=class s extends Ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,f=l+1,h=t/o,u=e/l,d=[],p=[],v=[],g=[];for(let x=0;x<f;x++){let _=x*u-a;for(let S=0;S<c;S++){let w=S*h-r;p.push(w,-_,0),v.push(0,0,1),g.push(S/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let S=_+c*x,w=_+c*(x+1),C=_+1+c*(x+1),T=_+1+c*x;d.push(S,w,T),d.push(w,C,T)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ms=class s extends Ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new G,u=new G,d=[],p=[],v=[],g=[];for(let x=0;x<=n;x++){let _=[],S=x/n,w=a+S*o,C=t*Math.cos(w),T=Math.sqrt(t*t-C*C),m=0;x===0&&a===0?m=.5/e:x===n&&l===Math.PI&&(m=-.5/e);for(let y=0;y<=e;y++){let b=y/e,M=i+b*r;h.x=-T*Math.cos(M),h.y=C,h.z=T*Math.sin(M),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(b+m,1-S),_.push(c++)}f.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let S=f[x][_+1],w=f[x][_],C=f[x+1][_],T=f[x+1][_+1];(x!==0||a>0)&&d.push(S,w,T),(x!==n-1||l<Math.PI)&&d.push(w,C,T)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ea=class s extends Ie{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],f=[],h=[],u=new G,d=new G,p=new G;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let x=0;x<=i;x++){let _=x/i*r;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),f.push(p.x,p.y,p.z),h.push(x/i),h.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let x=(i+1)*v+g-1,_=(i+1)*(v-1)+g-1,S=(i+1)*(v-1)+g,w=(i+1)*v+g;l.push(x,_,w),l.push(_,S,w)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Hs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(sd(i))i.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(sd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function An(s){let t={};for(let e=0;e<s.length;e++){let n=Hs(s[e]);for(let i in n)t[i]=n[i]}return t}function sd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function b0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Ws={clone:Hs,merge:An},S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=b0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(i.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new se().fromArray(i.value);break;case"m4":this.uniforms[n].value=new be().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},On=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ca=class extends On{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return $n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){$n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var pi=class extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pl=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ml=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ko(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var gs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends gs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,o=2*e-n;break;case Dh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=t,l=2*n-e;break;case Dh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),v=p*p,g=v*p,x=-u*g+2*u*v-u*p,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,S=(-1-d)*g+(1.5+d)*v+.5*p,w=d*g-d*v;for(let C=0;C!==o;++C)r[C]=x*a[f+C]+_*a[c+C]+S*a[l+C]+w*a[h+C];return r}},xl=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(i-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},_l=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},vl=class extends gs{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let p=(n-e)/(i-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],x=d*u+p*2,_=h[x],S=h[x+1],w=t*u+p*2,C=f[w],T=f[w+1],m=A0(n,e,_,C,i);r[p]=jd(m,v,S,T,g)}return r}};function jd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function T0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function A0(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=jd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=T0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ko(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ia:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case Ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ko(this.settings)&&(rd(this.settings.inTangents,t),rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ko(this.settings)&&(ad(this.settings.inTangents,t),ad(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Am(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ko(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function rd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function ad(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=tl;var xs=class extends Hn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ia;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};yl.prototype.ValueTypeName="color";var Ml=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};Ml.prototype.ValueTypeName="number";var bl=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let f=c+o;c!==f;c+=4)Ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Hn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ia;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};Sl.prototype.ValueTypeName="vector";var Xo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(od(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!od(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function od(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var wl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&i.onStart!==void 0&&i.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,i.onProgress!==void 0&&i.onProgress(f,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qd=new wl,br=class{constructor(t){this.manager=t!==void 0?t:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};br.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=new WeakMap,Tl=class extends br{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Xo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=ar.get(a);h===void 0&&(h=[],ar.set(a,h)),h.push({onLoad:e,onError:i})}return a}let o=fr("img");function l(){f(),e&&e(this);let h=ar.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}ar.delete(this),r.manager.itemEnd(t)}function c(h){f(),i&&i(h),Xo.remove(`image:${t}`);let u=ar.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(h)}ar.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Pa=class extends br{constructor(t){super(t)}load(t,e,n,i){let r=new Tn,a=new Tl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ia=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},La=class extends Ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rh=new be,ld=new G,cd=new G,Al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(ld),cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zo=new G,Go=new Ai,bi=new G,Da=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zo,Go,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(zo,Go,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,bi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},us=new G,hd=new dt,ud=new dt,gn=class extends Da{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ih*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,hd,ud),e.subVectors(ud,hd)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ih*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zi=class extends Da{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bh=class extends Al{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends Ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Na=class extends Ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var or=-90,lr=1,wr=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(or,lr,t,e);i.layers=this.layers,this.add(i);let r=new gn(or,lr,t,e);r.layers=this.layers,this.add(r);let a=new gn(or,lr,t,e);a.layers=this.layers,this.add(a);let o=new gn(or,lr,t,e);o.layers=this.layers,this.add(o);let l=new gn(or,lr,t,e);l.layers=this.layers,this.add(l);let c=new gn(or,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},El=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ua=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=E0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function E0(){this._document.hidden===!1&&this.reset()}var du="\\[\\]\\.:\\/",C0=new RegExp("["+du+"]","g"),pu="[^"+du+"]",R0="[^"+du.replace("\\.","")+"]",P0=/((?:WC+[\/:])*)/.source.replace("WC",pu),I0=/(WCOD+)?/.source.replace("WCOD",R0),L0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),D0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),N0=new RegExp("^"+P0+I0+L0+D0+"$"),U0=["material","materials","bones","map"],Vo=["__proto__","constructor","prototype"],kh=class{constructor(t,e,n){let i=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C0,"")}static parseTrackName(t){let e=N0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);U0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vo.includes(n)||Vo.includes(e.objectIndex)||Vo.includes(i)||Vo.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=kh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _y=new Float32Array(1);var yu=class yu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};yu.prototype.isMatrix2=!0;var zh=yu;function mu(s,t,e,n){let i=F0(n);switch(e){case iu:return s*t;case Fl:return s*t/i.components*i.byteLength;case Ol:return s*t/i.components*i.byteLength;case Ms:return s*t*2/i.components*i.byteLength;case Bl:return s*t*2/i.components*i.byteLength;case su:return s*t*3/i.components*i.byteLength;case xi:return s*t*4/i.components*i.byteLength;case kl:return s*t*4/i.components*i.byteLength;case ka:case za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Hl:return Math.max(s,16)*Math.max(t,8)/4;case zl:case Vl:return Math.max(s,8)*Math.max(t,8)/2;case Wl:case Xl:case Yl:case Zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ql:case Ha:case Kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case fc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case dc:case pc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Wa:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F0(s){switch(s){case Bn:case Qh:return{byteLength:1,components:1};case Cr:case tu:case Ze:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case gi:case Dl:case Ln:return{byteLength:4,components:1};case eu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function W0(s){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,u=f.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,f,h),l.onUploadCallback();let p;if(f instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=s.HALF_FLOAT;else if(f instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=s.SHORT;else if(f instanceof Uint32Array)p=s.UNSIGNED_INT;else if(f instanceof Int32Array)p=s.INT;else if(f instanceof Int8Array)p=s.BYTE;else if(f instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let h=c.array,u=c.updateRanges;if(s.bindBuffer(f,l),u.length===0)s.bufferSubData(f,0,h);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];s.bufferSubData(f,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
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
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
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
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`vec3 transformedNormal = objectNormal;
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
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ig=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fg=`#ifdef USE_ANISOTROPY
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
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
#endif`,Vg=`uniform sampler2D dfgLUT;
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
}`,Hg=`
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tx=`#if defined( USE_POINTS_UV )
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
#endif`,ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sx=`#if defined( USE_MORPHCOLORS )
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
#endif`,rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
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
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dx=`#ifdef USE_NORMALMAP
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
#endif`,px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rx=`float getShadowMask() {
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
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ix=`#ifdef USE_SKINNING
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
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xx=`uniform sampler2D t2D;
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform float backgroundBlurriness;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`#include <common>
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
}`,$x=`#if DEPTH_PACKING == 3200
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
}`,jx=`#define DISTANCE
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
}`,Qx=`#define DISTANCE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`uniform float scale;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 diffuse;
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
}`,a_=`#define LAMBERT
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
}`,o_=`#define LAMBERT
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
}`,l_=`#define MATCAP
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
}`,c_=`#define MATCAP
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
}`,h_=`#define NORMAL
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
}`,u_=`#define NORMAL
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
}`,f_=`#define PHONG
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
}`,d_=`#define PHONG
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
}`,p_=`#define STANDARD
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
}`,m_=`#define STANDARD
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
}`,g_=`#define TOON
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
}`,x_=`#define TOON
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
}`,__=`uniform float size;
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
}`,v_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,M_=`uniform vec3 color;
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
}`,b_=`uniform float rotation;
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
}`,S_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:X0,alphahash_pars_fragment:q0,alphamap_fragment:Y0,alphamap_pars_fragment:Z0,alphatest_fragment:K0,alphatest_pars_fragment:J0,aomap_fragment:$0,aomap_pars_fragment:j0,batching_pars_vertex:Q0,batching_vertex:tg,begin_vertex:eg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:ag,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:fg,color_vertex:dg,common:pg,defaultnormal_vertex:mg,displacementmap_pars_vertex:gg,displacementmap_vertex:xg,emissivemap_fragment:_g,emissivemap_pars_fragment:vg,colorspace_fragment:yg,colorspace_pars_fragment:Mg,envmap_fragment:bg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:wg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Fg,envmap_vertex:Ag,fog_vertex:Eg,fog_pars_vertex:Cg,fog_fragment:Rg,fog_pars_fragment:Pg,gradientmap_pars_fragment:Ig,lightmap_pars_fragment:Lg,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ng,lights_pars_begin:Ug,lights_toon_fragment:Og,lights_toon_pars_fragment:Bg,lights_phong_fragment:kg,lights_phong_pars_fragment:zg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Hg,lights_fragment_maps:Wg,lights_fragment_end:Xg,lightprobes_pars_fragment:qg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Jg,map_fragment:$g,map_pars_fragment:jg,map_particle_fragment:Qg,map_particle_pars_fragment:tx,metalnessmap_fragment:ex,metalnessmap_pars_fragment:nx,morphinstance_vertex:ix,morphcolor_vertex:sx,morphnormal_vertex:rx,morphtarget_pars_vertex:ax,morphtarget_vertex:ox,normal_fragment_begin:lx,normal_fragment_maps:cx,normal_pars_fragment:hx,normal_pars_vertex:ux,normal_vertex:fx,normalmap_pars_fragment:dx,clearcoat_normal_fragment_begin:px,clearcoat_normal_fragment_maps:mx,clearcoat_pars_fragment:gx,iridescence_pars_fragment:xx,opaque_fragment:_x,packing:vx,premultiplied_alpha_fragment:yx,project_vertex:Mx,dithering_fragment:bx,dithering_pars_fragment:Sx,roughnessmap_fragment:wx,roughnessmap_pars_fragment:Tx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Ex,shadowmap_vertex:Cx,shadowmask_pars_fragment:Rx,skinbase_vertex:Px,skinning_pars_vertex:Ix,skinning_vertex:Lx,skinnormal_vertex:Dx,specularmap_fragment:Nx,specularmap_pars_fragment:Ux,tonemapping_fragment:Fx,tonemapping_pars_fragment:Ox,transmission_fragment:Bx,transmission_pars_fragment:kx,uv_pars_fragment:zx,uv_pars_vertex:Gx,uv_vertex:Vx,worldpos_vertex:Hx,background_vert:Wx,background_frag:Xx,backgroundCube_vert:qx,backgroundCube_frag:Yx,cube_vert:Zx,cube_frag:Kx,depth_vert:Jx,depth_frag:$x,distance_vert:jx,distance_frag:Qx,equirect_vert:t_,equirect_frag:e_,linedashed_vert:n_,linedashed_frag:i_,meshbasic_vert:s_,meshbasic_frag:r_,meshlambert_vert:a_,meshlambert_frag:o_,meshmatcap_vert:l_,meshmatcap_frag:c_,meshnormal_vert:h_,meshnormal_frag:u_,meshphong_vert:f_,meshphong_frag:d_,meshphysical_vert:p_,meshphysical_frag:m_,meshtoon_vert:g_,meshtoon_frag:x_,points_vert:__,points_frag:v_,shadow_vert:y_,shadow_frag:M_,sprite_vert:b_,sprite_frag:S_},Ka=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new da(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new tn(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Ki});r.uniforms.tEquirect.value=e;let a=new me(i,r),o=e.minFilter;return e.minFilter===Gs&&(e.minFilter=un),new wr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},vc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wr(1,10,null),this._boxMesh=new me(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ji||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yc(s,t,e){return new Ka(s,{minFilter:Gs,generateMipmaps:t,type:Ze,colorSpace:sa,depthBuffer:e})}function Lr(s,t,e){return new Le({name:s,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:_n,blending:Ki,depthTest:!1,depthWrite:!1})}function tp(s){return Lr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ep(s){return Lr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w_=256,np=256,T_=512,Su=class{constructor(t){this._cubeMapGenerator=new vc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(gc(6/r),16),w_),o=Math.min(2*a,np),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yc(a,!1,!1),n.texture.minFilter=un);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A_());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ji||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(gc(i),np),T_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A_(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Pi={basic:{uniforms:An([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:An([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:An([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:An([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:An([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:An([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:An([Ft.points,Ft.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:An([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:An([Ft.common,Ft.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:An([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:An([Ft.sprite,Ft.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:An([Ft.common,Ft.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:An([Ft.lights,Ft.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Pi.physical={uniforms:An([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var xc={r:0,b:0,g:0},E_=new be,bp=new se;bp.set(-1,0,0,0,1,0,0,0,1);function C_(s,t,e,n,i,r){let a=new Gt(0),o=i===!0?0:1,l,c,f=null,h=0,u=null,d=new WeakMap,p=null;function v(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let m=T.mapping;(m===Ji||m===ys||m===Oa||m===Ba)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(C):T=t.get(T)}return T}function g(C){let T=C.background,m=d.get(C);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(C,m));let y=C.backgroundBlurriness;if(m.texture!==T||m.version!==T.pmremVersion||m.blurriness!==y){let b=T.image;if(!(b&&(T.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;p===null&&(p=new Su(s)),m.renderTarget=p.fromTexture(T,y,m.renderTarget),m.texture!==T&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),T.addEventListener("dispose",m.onTextureDispose),m.texture=T),m.version=T.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function x(C){let T=!1,m=v(C);m===null?S(a,o):m&&m.isColor&&(S(m,1),T=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(C,T){let m=v(T);m&&m.isCubeTexture?(c===void 0&&(c=new me(new tn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Hs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(T.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bp),c.material.toneMapped=_e.getTransfer(m.colorSpace)!==Ee,(f!==m||h!==m.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,f=m,h=m.version,u=s.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new me(new en(2,2),new Le({name:"BackgroundMaterial",uniforms:Hs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=_e.getTransfer(m.colorSpace)!==Ee,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||h!==m.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,f=m,h=m.version,u=s.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function S(C,T){C.getRGB(xc,fu(s)),e.buffers.color.setClear(xc.r,xc.g,xc.b,T,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(C,T=1){a.set(C),o=T,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,S(a,o)},render:x,addToRenderList:_,dispose:w}}function R_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(A,P,R,D,U){let X=!1,L=h(A,D,R,P);r!==L&&(r=L,c(r.object)),X=d(A,D,R,U),X&&p(A,D,R,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,w(A,P,R,D),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(A){return s.bindVertexArray(A)}function f(A){return s.deleteVertexArray(A)}function h(A,P,R,D){let U=D.wireframe===!0,X=n[P.id];X===void 0&&(X={},n[P.id]=X);let L=A.isInstancedMesh===!0?A.id:0,F=X[L];F===void 0&&(F={},X[L]=F);let k=F[R.id];k===void 0&&(k={},F[R.id]=k);let Z=k[U];return Z===void 0&&(Z=u(l()),k[U]=Z),Z}function u(A){let P=[],R=[],D=[];for(let U=0;U<e;U++)P[U]=0,R[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:D,object:A,attributes:{},index:null}}function d(A,P,R,D){let U=r.attributes,X=P.attributes,L=0,F=R.getAttributes();for(let k in F)if(F[k].location>=0){let lt=U[k],ht=X[k];if(ht===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(ht=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(ht=A.instanceColor)),lt===void 0||lt.attribute!==ht||ht&&lt.data!==ht.data)return!0;L++}return r.attributesNum!==L||r.index!==D}function p(A,P,R,D){let U={},X=P.attributes,L=0,F=R.getAttributes();for(let k in F)if(F[k].location>=0){let lt=X[k];lt===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(lt=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(lt=A.instanceColor));let ht={};ht.attribute=lt,lt&&lt.data&&(ht.data=lt.data),U[k]=ht,L++}r.attributes=U,r.attributesNum=L,r.index=D}function v(){let A=r.newAttributes;for(let P=0,R=A.length;P<R;P++)A[P]=0}function g(A){x(A,0)}function x(A,P){let R=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;R[A]=1,D[A]===0&&(s.enableVertexAttribArray(A),D[A]=1),U[A]!==P&&(s.vertexAttribDivisor(A,P),U[A]=P)}function _(){let A=r.newAttributes,P=r.enabledAttributes;for(let R=0,D=P.length;R<D;R++)P[R]!==A[R]&&(s.disableVertexAttribArray(R),P[R]=0)}function S(A,P,R,D,U,X,L){L===!0?s.vertexAttribIPointer(A,P,R,U,X):s.vertexAttribPointer(A,P,R,D,U,X)}function w(A,P,R,D){v();let U=D.attributes,X=R.getAttributes(),L=P.defaultAttributeValues;for(let F in X){let k=X[F];if(k.location>=0){let Z=U[F];if(Z===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor)),Z!==void 0){let lt=Z.normalized,ht=Z.itemSize,gt=t.get(Z);if(gt===void 0)continue;let tt=gt.buffer,yt=gt.type,Mt=gt.bytesPerElement,It=yt===s.INT||yt===s.UNSIGNED_INT||Z.gpuType===Dl;if(Z.isInterleavedBufferAttribute){let mt=Z.data,z=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,nt=Z.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)x(k.location+J,mt.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let J=0;J<k.locationSize;J++)g(k.location+J);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let J=0;J<k.locationSize;J++)S(k.location+J,ht/k.locationSize,yt,lt,z*Mt,(nt+ht/k.locationSize*J)*Mt,It)}else{if(Z.isInstancedBufferAttribute){for(let mt=0;mt<k.locationSize;mt++)x(k.location+mt,Z.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let mt=0;mt<k.locationSize;mt++)g(k.location+mt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let mt=0;mt<k.locationSize;mt++)S(k.location+mt,ht/k.locationSize,yt,lt,ht*Mt,ht/k.locationSize*mt*Mt,It)}}else if(L!==void 0){let lt=L[F];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(k.location,lt);break;case 3:s.vertexAttrib3fv(k.location,lt);break;case 4:s.vertexAttrib4fv(k.location,lt);break;default:s.vertexAttrib1fv(k.location,lt)}}}}_()}function C(){b();for(let A in n){let P=n[A];for(let R in P){let D=P[R];for(let U in D){let X=D[U];for(let L in X)f(X[L].object),delete X[L];delete D[U]}}delete n[A]}}function T(A){if(n[A.id]===void 0)return;let P=n[A.id];for(let R in P){let D=P[R];for(let U in D){let X=D[U];for(let L in X)f(X[L].object),delete X[L];delete D[U]}}delete n[A.id]}function m(A){for(let P in n){let R=n[P];for(let D in R){let U=R[D];if(U[A.id]===void 0)continue;let X=U[A.id];for(let L in X)f(X[L].object),delete X[L];delete U[A.id]}}}function y(A){for(let P in n){let R=n[P],D=A.isInstancedMesh===!0?A.id:0,U=R[D];if(U!==void 0){for(let X in U){let L=U[X];for(let F in L)f(L[F].object),delete L[F];delete U[X]}delete R[D],Object.keys(R).length===0&&delete n[P]}}}function b(){M(),a=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:b,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function P_(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(s.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(m){return!(m!==xi&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let y=m===Ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Bn&&m!==Ln&&!y&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(te("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:w,maxSamples:C,samples:T}}function L_(s){let t=this,e=null,n=0,i=!1,r=!1,a=new di,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,x=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?f(null):c();else{let _=r?0:n,S=_*4,w=x.clippingState||null;l.value=w,w=f(p,u,S,d);for(let C=0;C!==S;++C)w[C]=e[C];x.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let x=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,w=d;S!==v;++S,w+=4)a.copy(h[S]).applyMatrix4(_,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var ip=256,D_=3,N_=20,Sp=256,wp=16,U_=3,F_=new G,O_=new Gt,Ir=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=F_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(O_));let g=new wr(n,i,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ip,gc(t))}_fromTexture(t,e){t.mapping===Ji||t.mapping===ys?this._setSize(t.image.length===0?ip:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=yc(t,!1,!1),n=Math.log2(t)-D_;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B_(),this._integrationMaterial=k_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-U_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Sp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=z_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function B_(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function k_(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wp}},`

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
	`)}function z_(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N_}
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
	`)}function G_(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Oa||d===Ba)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Ka(p.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Oa||d===Ba,v=d===Ji||d===ys;if(p||v){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Ir(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Ir(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===Oa?u.mapping=Ji:d===Ba&&(u.mapping=ys),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function V_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&$n("WebGLRenderer: "+n+" extension not supported."),i}}}function H_(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function f(p){let v=p.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function h(p){let v=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,S=g.count>=65535?xr:gr,w=new S(Math.ceil(_/3)*6,1),C=w.array;if(v!==null){let m=v.array;x=v.version;for(let y=0,b=0;y<_;y+=3){let M=m[y+0],A=m[y+1],P=m[y+2];C[b++]=M,C[b++]=A,C[b++]=A,C[b++]=P,C[b++]=P,C[b++]=M}}else{x=g.version;for(let m=0,y=0;m<_;m+=3){let b=m+0,M=m+1,A=m+2;C[y++]=b,C[y++]=M,C[y++]=M,C[y++]=A,C[y++]=A,C[y++]=b}}w.version=x;let T=r.get(p);T&&t.remove(T),r.set(p,w)}function u(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function W_(s,t,e){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){s.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,h*a,d),e.update(u,n,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function X_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function q_(s,t,e){let n=new WeakMap,i=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==h){let b=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let w=o.attributes.position.count*S,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let T=new Float32Array(w*C*4*h),m=new aa(T,w,C,h);m.type=Ln,m.needsUpdate=!0;let y=S*4;for(let M=0;M<h;M++){let A=g[M],P=x[M],R=_[M],D=w*C*4*M;for(let U=0;U<A.count;U++){let X=U*y;d===!0&&(i.fromBufferAttribute(A,U),T[D+X+0]=i.x,T[D+X+1]=i.y,T[D+X+2]=i.z,T[D+X+3]=0),p===!0&&(i.fromBufferAttribute(P,U),T[D+X+4]=i.x,T[D+X+5]=i.y,T[D+X+6]=i.z,T[D+X+7]=0),v===!0&&(i.fromBufferAttribute(R,U),T[D+X+8]=i.x,T[D+X+9]=i.y,T[D+X+10]=i.z,T[D+X+11]=R.itemSize===4?i.w:1)}}u={count:h,texture:m,size:new dt(w,C)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Y_(s,t,e,n,i){let r=new WeakMap;function a(c){let f=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Z_={[Xh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Er]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[Jh]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};function K_(s,t,e,n,i,r){let a=new He(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ie;f.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new oe([0,2,0,0,2,0],2));let h=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new me(f,h),d=new Zi(-1,1,1,-1,0,1),p=null,v=null,g=!1,x,_=null,S=[],w=!1,C=performance.now();this.setSize=function(T,m){a.setSize(T,m),o!==null&&o.setSize(T,m),l!==null&&l.setSize(T,m);for(let y=0;y<S.length;y++){let b=S[y];b.setSize&&b.setSize(T,m)}},this.setEffects=function(T){S=T,w=S.length>0&&S[0].isRenderPass===!0;let m=a.width,y=a.height;S.length>0&&o===null&&(o=new He(m,y,{type:Ze,depthBuffer:!1,stencilBuffer:!1}),l=new He(m,y,{type:Ze,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&S.some(M=>M.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Yi(m,y),r===!0&&(c.format=Ci,c.type=Vs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let M=0;M<S.length;M++){let A=S[M];A.setSize&&A.setSize(m,y),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,m){if(g||T.toneMapping===Wn&&S.length===0)return!1;if(_=m,m!==null){let y=m.width,b=m.height;(a.width!==y||a.height!==b)&&this.setSize(y,b)}return w===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=Wn,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=x,g=!0;let m=performance.now(),y=(m-C)/1e3;C=m;let b=a,M=o;for(let A=0;A<S.length;A++){let P=S[A];P.enabled!==!1&&(P.render(T,M,b,y),P.needsSwap!==!1&&(b=M,M=M===o?l:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,h.defines={},_e.getTransfer(p)===Ee&&(h.defines.SRGB_TRANSFER="");let A=Z_[v];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(_),T.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var Tp=new Tn,Ap=new Yi(1,1),Ep=new pa(1),Cp=new aa,Rp=new sl,Pp=new da,sp=[],rp=[],ap=new Float32Array(16),op=new Float32Array(9),lp=new Float32Array(4);function Dr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=sp[i];if(r===void 0&&(r=new Float32Array(i),sp[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function on(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ln(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Mc(s,t){let e=rp[t];e===void 0&&(e=new Int32Array(t),rp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function J_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function $_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2fv(this.addr,t),ln(e,t)}}function j_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;s.uniform3fv(this.addr,t),ln(e,t)}}function Q_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4fv(this.addr,t),ln(e,t)}}function t1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;lp.set(n),s.uniformMatrix2fv(this.addr,!1,lp),ln(e,n)}}function e1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;op.set(n),s.uniformMatrix3fv(this.addr,!1,op),ln(e,n)}}function n1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;ap.set(n),s.uniformMatrix4fv(this.addr,!1,ap),ln(e,n)}}function i1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function s1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2iv(this.addr,t),ln(e,t)}}function r1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3iv(this.addr,t),ln(e,t)}}function a1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4iv(this.addr,t),ln(e,t)}}function o1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function l1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2uiv(this.addr,t),ln(e,t)}}function c1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3uiv(this.addr,t),ln(e,t)}}function h1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4uiv(this.addr,t),ln(e,t)}}function bc(s){return s.version===0&&(s.compareFunction=ou,s.needsUpdate=!0),s}function u1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=bc(Ap):r=Tp,e.setTexture2D(t||r,i)}function f1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Rp,i)}function d1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=bc(Ep):r=Pp,e.setTextureCube(t||r,i)}function p1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Cp,i)}function m1(s){switch(s){case 5126:return J_;case 35664:return $_;case 35665:return j_;case 35666:return Q_;case 35674:return t1;case 35675:return e1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return a1;case 5125:return o1;case 36294:return l1;case 36295:return c1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return p1}}function g1(s,t){s.uniform1fv(this.addr,t)}function x1(s,t){let e=Dr(t,this.size,2);s.uniform2fv(this.addr,e)}function _1(s,t){let e=Dr(t,this.size,3);s.uniform3fv(this.addr,e)}function v1(s,t){let e=Dr(t,this.size,4);s.uniform4fv(this.addr,e)}function y1(s,t){let e=Dr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function M1(s,t){let e=Dr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function b1(s,t){let e=Dr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function S1(s,t){s.uniform1iv(this.addr,t)}function w1(s,t){s.uniform2iv(this.addr,t)}function T1(s,t){s.uniform3iv(this.addr,t)}function A1(s,t){s.uniform4iv(this.addr,t)}function E1(s,t){s.uniform1uiv(this.addr,t)}function C1(s,t){s.uniform2uiv(this.addr,t)}function R1(s,t){s.uniform3uiv(this.addr,t)}function P1(s,t){s.uniform4uiv(this.addr,t)}function I1(s,t,e){let n=this.cache,i=t.length,r=Mc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=bc(Ap):a=Tp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function L1(s,t,e){let n=this.cache,i=t.length,r=Mc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Rp,r[a])}function D1(s,t,e){let n=this.cache,i=t.length,r=Mc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=bc(Ep):a=Pp;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function N1(s,t,e){let n=this.cache,i=t.length,r=Mc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Cp,r[a])}function U1(s){switch(s){case 5126:return g1;case 35664:return x1;case 35665:return _1;case 35666:return v1;case 35674:return y1;case 35675:return M1;case 35676:return b1;case 5124:case 35670:return S1;case 35667:case 35671:return w1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return E1;case 36294:return C1;case 36295:return R1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return N1}}var wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m1(e.type)}},Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U1(e.type)}},Au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function cp(s,t){s.seq.push(t),s.map[t.id]=t}function F1(s,t,e){let n=s.name,i=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),a=Mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){cp(e,c===void 0?new wu(o,s,t):new Tu(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new Au(o),cp(e,h)),e=h}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);F1(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function hp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var O1=37297,B1=0;function k1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var up=new se;function z1(s){_e._getMatrix(up,_e.workingColorSpace,s);let t=`mat3( ${up.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(s)){case ra:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function fp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+k1(s.getShaderSource(t),o)}else return r}function G1(s,t){let e=z1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V1={[Xh]:"Linear",[qh]:"Reinhard",[Yh]:"Cineon",[Er]:"ACESFilmic",[Kh]:"AgX",[Jh]:"Neutral",[Zh]:"Custom"};function H1(s,t){let e=V1[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _c=new G;function W1(){_e.getLuminanceCoefficients(_c);let s=_c.x.toFixed(4),t=_c.y.toFixed(4),e=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function q1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Za(s){return s!==""}function dp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(s){return s.replace(Z1,K1)}function K1(s,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eu(e)}var J1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(s){return s.replace(J1,$1)}function $1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var j1={[vs]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function Q1(s){return j1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tv={[ys]:"ENVMAP_MODE_REFRACTION"};function ev(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":tv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nv={[Il]:"ENVMAP_BLENDING_MULTIPLY",[Id]:"ENVMAP_BLENDING_MIX",[Ld]:"ENVMAP_BLENDING_ADD"};function iv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":nv[s.combine]||"ENVMAP_BLENDING_NONE"}function sv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Q1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=ev(e),h=iv(e),u=X1(e),d=q1(r),p=i.createProgram(),v,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Za).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Za).join(`
`),g.length>0&&(g+=`
`)):(v=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),g=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?de.tonemapping_pars_fragment:"",e.toneMapping!==Wn?H1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,G1("linearToOutputTexel",e.outputColorSpace),W1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),a=Eu(a),a=dp(a,e),a=pp(a,e),o=Eu(o),o=dp(o,e),o=pp(o,e),a=mp(a),o=mp(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+v+a,S=x+g+o,w=hp(i,i.VERTEX_SHADER,_),C=hp(i,i.FRAGMENT_SHADER,S);i.attachShader(p,w),i.attachShader(p,C),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(M){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(p)||"",P=i.getShaderInfoLog(w)||"",R=i.getShaderInfoLog(C)||"",D=A.trim(),U=P.trim(),X=R.trim(),L=!0,F=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,w,C);else{let k=fp(i,w,"vertex"),Z=fp(i,C,"fragment");jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+D+`
`+k+`
`+Z)}else D!==""?te("WebGLProgram: Program Info Log:",D):(U===""||X==="")&&(F=!1);F&&(M.diagnostics={runnable:L,programLog:D,vertexShader:{log:U,prefix:v},fragmentShader:{log:X,prefix:g}})}i.deleteShader(w),i.deleteShader(C),m=new Pr(i,p),y=Y1(i,p)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(p,O1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=C,this}var rv=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ru(t),e.set(t,n)),n}},Ru=class{constructor(t){this.id=rv++,this.code=t,this.usedTimes=0}};function av(s){return s===Ms||s===Ha||s===Wa}function ov(s,t,e,n,i,r){let a=new oa,o=new Cu,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,y,b,M,A,P){let R=M.fog,D=A.geometry,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?M.environment:null,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,L=t.get(m.envMap||U,X),F=u[m.type],k=n.precision;m.precision!==null&&(k=n.getMaxPrecision(m.precision),k!==m.precision&&te("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,lt=Z!==void 0?Z.length:0,ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let gt,tt,yt,Mt;if(F){let Ut=Pi[F];gt=Ut.vertexShader,tt=Ut.fragmentShader}else{gt=m.vertexShader,tt=m.fragmentShader;let Ut=o.getVertexShaderStage(m),ue=o.getFragmentShaderStage(m);o.update(m,Ut,ue),yt=Ut.id,Mt=ue.id}let It=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),z=A.isInstancedMesh===!0,nt=A.isBatchedMesh===!0,J=!!m.map,V=!!m.matcap,st=!!L,Y=st&&L.isPMREMTexture===!0,$=!!m.aoMap,q=!!m.lightMap,H=!!m.bumpMap&&m.wireframe===!1,K=!!m.normalMap,ft=!!m.displacementMap,ut=!!m.emissiveMap,wt=!!m.metalnessMap,Dt=!!m.roughnessMap,zt=m.anisotropy>0,B=m.clearcoat>0,ae=m.diffuseRoughness>0,Jt=m.dispersion>0,le=m.retroreflectivity>0,bt=m.iridescence>0,Pe=m.sheen>0,Vt=m.transmission>0,ie=zt&&!!m.anisotropyMap,N=B&&!!m.clearcoatMap,E=B&&!!m.clearcoatNormalMap,j=B&&!!m.clearcoatRoughnessMap,xt=ae&&!!m.diffuseRoughnessMap,ct=bt&&!!m.iridescenceMap,Tt=bt&&!!m.iridescenceThicknessMap,Ct=Pe&&!!m.sheenColorMap,at=Pe&&!!m.sheenRoughnessMap,ot=!!m.specularMap,At=!!m.specularColorMap,Ht=!!m.specularIntensityMap,O=Vt&&!!m.transmissionMap,rt=Vt&&!!m.thicknessMap,_t=!!m.gradientMap,St=!!m.alphaMap,Lt=m.alphaTest>0,Nt=!!m.alphaHash,Qt=!!m.extensions,vt=Wn;m.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(vt=s.toneMapping);let he=Y?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Yt={shaderID:F,shaderType:m.type,shaderName:m.name,vertexShader:gt,fragmentShader:tt,defines:m.defines,customVertexShaderID:yt,customFragmentShaderID:Mt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:nt,batchingColor:nt&&A._colorsTexture!==null,instancing:z,instancingColor:z&&A.instanceColor!==null,instancingMorph:z&&A.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:J,matcap:V,envMap:st,envMapMode:st&&L.mapping,envMapPMREM:Y,envMapMaxLod:Y?he.length-1:null,envMapSize:Y?he[0].width:null,aoMap:$,lightMap:q,bumpMap:H,normalMap:K,displacementMap:ft,emissiveMap:ut,normalMapObjectSpace:K&&m.normalMapType===Ud,normalMapTangentSpace:K&&m.normalMapType===Xa,packedNormalMap:K&&m.normalMapType===Xa&&av(m.normalMap.format),metalnessMap:wt,roughnessMap:Dt,anisotropy:zt,anisotropyMap:ie,clearcoat:B,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:ae,diffuseRoughnessMap:xt,dispersion:Jt,retroreflection:le,iridescence:bt,iridescenceMap:ct,iridescenceThicknessMap:Tt,sheen:Pe,sheenColorMap:Ct,sheenRoughnessMap:at,specularMap:ot,specularColorMap:At,specularIntensityMap:Ht,transmission:Vt,transmissionMap:O,thicknessMap:rt,gradientMap:_t,opaque:m.transparent===!1&&m.blending===Ar&&m.alphaToCoverage===!1,alphaMap:St,alphaTest:Lt,alphaHash:Nt,combine:m.combine,mapUv:J&&d(m.map.channel),aoMapUv:$&&d(m.aoMap.channel),lightMapUv:q&&d(m.lightMap.channel),bumpMapUv:H&&d(m.bumpMap.channel),normalMapUv:K&&d(m.normalMap.channel),displacementMapUv:ft&&d(m.displacementMap.channel),emissiveMapUv:ut&&d(m.emissiveMap.channel),metalnessMapUv:wt&&d(m.metalnessMap.channel),roughnessMapUv:Dt&&d(m.roughnessMap.channel),anisotropyMapUv:ie&&d(m.anisotropyMap.channel),clearcoatMapUv:N&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(m.sheenRoughnessMap.channel),specularMapUv:ot&&d(m.specularMap.channel),specularColorMapUv:At&&d(m.specularColorMap.channel),specularIntensityMapUv:Ht&&d(m.specularIntensityMap.channel),transmissionMapUv:O&&d(m.transmissionMap.channel),thicknessMapUv:rt&&d(m.thicknessMap.channel),alphaMapUv:St&&d(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(K||zt),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(J||St),fog:!!R,useFog:m.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&K===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:mt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ht,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&b.length>0,shadowMapType:s.shadowMap.type,toneMapping:vt,decodeVideoTexture:J&&m.map.isVideoTexture===!0&&_e.getTransfer(m.map.colorSpace)===Ee,decodeVideoTextureEmissive:ut&&m.emissiveMap.isVideoTexture===!0&&_e.getTransfer(m.emissiveMap.colorSpace)===Ee,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ve,flipSided:m.side===_n,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Qt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&m.extensions.multiDraw===!0||nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function v(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let b in m.defines)y.push(b),y.push(m.defines[b]);return m.isRawShaderMaterial===!1&&(g(y,m),x(y,m)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function x(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function _(m){let y=u[m.type],b;if(y){let M=Pi[y];b=Ws.clone(M.uniforms)}else b=m.uniforms;return b}function S(m,y){let b=f.get(y);return b!==void 0?++b.usedTimes:(b=new sv(s,y,m,i),c.push(b),f.set(y,b)),b}function w(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function C(m){o.remove(m)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:T}}function lv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function xp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function _p(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,g,x){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:x},s[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=x),t++,_}function l(u,d,p,v,g,x,_){_.reversedDepth===!0&&(g=-g);let S=o(u,d,p,v,g,x);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):e.push(S)}function c(u,d,p,v,g,x){let _=o(u,d,p,v,g,x);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function f(u,d){e.length>1&&e.sort(u||cv),n.length>1&&n.sort(d||xp),i.length>1&&i.sort(d||xp)}function h(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:f}}function hv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new _p,s.set(n,[a])):i>=r.length?(a=new _p,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function uv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Gt};break;case"SpotLight":e={position:new G,direction:new G,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function fv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var dv=0;function pv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mv(s){let t=new uv,e=fv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,r=new be,a=new be;function o(c){let f=0,h=0,u=0,d=0,p=0,v=0,g=0,x=0,_=0,S=0,w=0,C=0,T=0,m=0,y=0,b=0;c.sort(pv);for(let A=0,P=c.length;A<P;A++){let R=c[A],D=R.color,U=R.intensity,X=R.distance,L=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ms?L=R.shadow.map.texture:L=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=D.r*U,h+=D.g*U,u+=D.b*U;else if(R.isSunLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,Z=e.get(R);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=L;let lt=k.getViewportCount();for(let ht=0;ht<lt;ht++)n.sunShadowMatrix[v+ht]=k.getMatrix(ht),n.sunShadowCascade[v+ht]=k._cascadeData[ht];v+=lt,p++}n.sun[d]=F,d++}else if(R.isDirectionalLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,Z=e.get(R);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=L,n.directionalShadowMatrix[g]=R.shadow.matrix,C++}n.directional[g]=F,g++}else if(R.isSpotLight){let F=t.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(D).multiplyScalar(U),F.distance=X,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[_]=F;let k=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,k.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[_]=k.matrix,R.castShadow){let Z=e.get(R);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=L,m++}_++}else if(R.isRectAreaLight){let F=t.get(R);F.color.copy(D).multiplyScalar(U),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=F,S++}else if(R.isPointLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let k=R.shadow,Z=e.get(R);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,Z.shadowCameraNear=k.camera.near,Z.shadowCameraFar=k.camera.far,n.pointShadow[x]=Z,n.pointShadowMap[x]=L,n.pointShadowMatrix[x]=R.shadow.matrix,T++}n.point[x]=F,x++}else if(R.isHemisphereLight){let F=t.get(R);F.skyColor.copy(R.color).multiplyScalar(U),F.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[w]=F,w++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let M=n.hash;(M.sunLength!==d||M.directionalLength!==g||M.pointLength!==x||M.spotLength!==_||M.rectAreaLength!==S||M.hemiLength!==w||M.numSunShadows!==p||M.numDirectionalShadows!==C||M.numPointShadows!==T||M.numSpotShadows!==m||M.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=S,n.point.length=x,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,M.sunLength=d,M.directionalLength=g,M.pointLength=x,M.spotLength=_,M.rectAreaLength=S,M.hemiLength=w,M.numSunShadows=p,M.numDirectionalShadows=C,M.numPointShadows=T,M.numSpotShadows=m,M.numSpotMaps=y,n.version=dv++)}function l(c,f){let h=0,u=0,d=0,p=0,v=0,g=0,x=f.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let w=c[_];if(w.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(x),h++}else if(w.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(x),u++}else if(w.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(x),p++}else if(w.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),a.identity(),r.copy(w.matrixWorld),r.premultiply(x),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),d++}else if(w.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function vp(s){let t=new mv(s),e=[],n=[],i=[];function r(h){f.camera=h,e.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),i.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new vp(s),t.set(i,[o])):r>=a.length?(o=new vp(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`,vv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],yv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],yp=new be,Ya=new G,bu=new G;function Mv(s,t,e){let n=new ps,i=new dt,r=new dt,a=new Ne,o=new pl,l=new ml,c={},f=e.maxTextureSize,h={[mi]:_n,[_n]:mi,[ve]:ve},u=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:xv,fragmentShader:_v}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ie;p.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new me(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let x=this.type;this.render=function(T,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===pd&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);let b=s.getRenderTarget(),M=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Ki),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=x!==this.type;R&&m.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=T.length;D<U;D++){let X=T[D],L=X.shadow;if(L===void 0){te("WebGLShadowMap:",X,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let F=L.getFrameExtents();i.multiply(F),r.copy(L.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/F.x),i.x=r.x*F.x,L.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/F.y),i.y=r.y*F.y,L.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(L.camera._reversedDepth=k,L.map===null||R===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Tr){if(X.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new He(i.x,i.y,{format:Ms,type:Ze,minFilter:un,magFilter:un,generateMipmaps:!1}),L.map.texture.name=X.name+".shadowMap",L.map.depthTexture=new Yi(i.x,i.y,Ln),L.map.depthTexture.name=X.name+".shadowMapDepth",L.map.depthTexture.format=wi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ve,L.map.depthTexture.magFilter=Ve}else X.isPointLight?(L.map=new Ka(i.x),L.map.depthTexture=new pa(i.x,gi)):(L.map=new He(i.x,i.y),L.map.depthTexture=new Yi(i.x,i.y,gi)),L.map.depthTexture.name=X.name+".shadowMap",L.map.depthTexture.format=wi,this.type===vs?(L.map.depthTexture.compareFunction=k?au:ru,L.map.depthTexture.minFilter=un,L.map.depthTexture.magFilter=un):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ve,L.map.depthTexture.magFilter=Ve);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==i.x||L.map.height!==i.y)&&L.map.setSize(i.x,i.y);let Z=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();X.isPointLight!==!0&&L.updateMatrices(X,y);let lt=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:y.layers;for(let ht=0;ht<Z;ht++){let gt=L.getCamera(ht);if(X.isPointLight){let tt=L.camera,yt=L.matrix,Mt=X.distance||tt.far;Mt!==tt.far&&(tt.far=Mt,tt.updateProjectionMatrix()),Ya.setFromMatrixPosition(X.matrixWorld),tt.position.copy(Ya),bu.copy(tt.position),bu.add(vv[ht]),tt.up.copy(yv[ht]),tt.lookAt(bu),tt.updateMatrixWorld(),yt.makeTranslation(-Ya.x,-Ya.y,-Ya.z),yp.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),L._frustum.setFromProjectionMatrix(yp,tt.coordinateSystem,tt.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)s.setRenderTarget(L.map,ht),s.clear();else{ht===0&&(s.setRenderTarget(L.map),s.clear());let tt=L.getViewport(ht);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),P.viewport(a)}n=L.getFrustum(ht),w(m,y,gt,X,lt,this.type)}L.isPointLightShadow!==!0&&this.type===Tr&&_(L,y),L.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(b,M,A)};function _(T,m){let y=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new He(i.x,i.y,{format:Ms,type:Ze}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(m,null,y,u,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(m,null,y,d,v,null)}function S(T,m,y,b){let M=null,A=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)M=A;else if(M=y.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let P=M.uuid,R=m.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let U=D[R];U===void 0&&(U=M.clone(),D[R]=U,m.addEventListener("dispose",C)),M=U}if(M.visible=m.visible,M.wireframe=m.wireframe,b===Tr?M.side=m.shadowSide!==null?m.shadowSide:m.side:M.side=m.shadowSide!==null?m.shadowSide:h[m.side],M.alphaMap=m.alphaMap,M.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,M.map=m.map,M.clipShadows=m.clipShadows,M.clippingPlanes=m.clippingPlanes,M.clipIntersection=m.clipIntersection,M.displacementMap=m.displacementMap,M.displacementScale=m.displacementScale,M.displacementBias=m.displacementBias,M.wireframeLinewidth=m.wireframeLinewidth,M.linewidth=m.linewidth,y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=s.properties.get(M);P.light=y}return M}function w(T,m,y,b,M,A){if(T.visible===!1)return;if(T.layers.test(M)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===Tr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let D=t.update(T),U=T.material;if(Array.isArray(U)){let X=D.groups;for(let L=0,F=X.length;L<F;L++){let k=X[L],Z=U[k.materialIndex];if(Z&&Z.visible){let lt=S(T,Z,b,A);T.onBeforeShadow(s,T,m,y,D,lt,k),s.renderBufferDirect(y,null,D,lt,T,k),T.onAfterShadow(s,T,m,y,D,lt,k)}}}else if(U.visible){let X=S(T,U,b,A);T.onBeforeShadow(s,T,m,y,D,X,null),s.renderBufferDirect(y,null,D,X,T,null),T.onAfterShadow(s,T,m,y,D,X,null)}}let R=T.children;for(let D=0,U=R.length;D<U;D++)w(R[D],m,y,b,M,A)}function C(T){T.target.removeEventListener("dispose",C);for(let y in c){let b=c[y],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function bv(s,t){function e(){let O=!1,rt=new Ne,_t=null,St=new Ne(0,0,0,0);return{setMask:function(Lt){_t!==Lt&&!O&&(s.colorMask(Lt,Lt,Lt,Lt),_t=Lt)},setLocked:function(Lt){O=Lt},setClear:function(Lt,Nt,Qt,vt,he){he===!0&&(Lt*=vt,Nt*=vt,Qt*=vt),rt.set(Lt,Nt,Qt,vt),St.equals(rt)===!1&&(s.clearColor(Lt,Nt,Qt,vt),St.copy(rt))},reset:function(){O=!1,_t=null,St.set(-1,0,0,0)}}}function n(){let O=!1,rt=!1,_t=null,St=null,Lt=null;return{setReversed:function(Nt){if(rt!==Nt){let Qt=t.get("EXT_clip_control");Nt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),rt=Nt;let vt=Lt;Lt=null,this.setClear(vt)}},getReversed:function(){return rt},setTest:function(Nt){Nt?mt(s.DEPTH_TEST):z(s.DEPTH_TEST)},setMask:function(Nt){_t!==Nt&&!O&&(s.depthMask(Nt),_t=Nt)},setFunc:function(Nt){if(rt&&(Nt=qd[Nt]),St!==Nt){switch(Nt){case qo:s.depthFunc(s.NEVER);break;case Yo:s.depthFunc(s.ALWAYS);break;case Zo:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case Ko:s.depthFunc(s.EQUAL);break;case Jo:s.depthFunc(s.GEQUAL);break;case $o:s.depthFunc(s.GREATER);break;case jo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=Nt}},setLocked:function(Nt){O=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,rt&&(Nt=1-Nt),s.clearDepth(Nt))},reset:function(){O=!1,_t=null,St=null,Lt=null,rt=!1}}}function i(){let O=!1,rt=null,_t=null,St=null,Lt=null,Nt=null,Qt=null,vt=null,he=null;return{setTest:function(Yt){O||(Yt?mt(s.STENCIL_TEST):z(s.STENCIL_TEST))},setMask:function(Yt){rt!==Yt&&!O&&(s.stencilMask(Yt),rt=Yt)},setFunc:function(Yt,Ut,ue){(_t!==Yt||St!==Ut||Lt!==ue)&&(s.stencilFunc(Yt,Ut,ue),_t=Yt,St=Ut,Lt=ue)},setOp:function(Yt,Ut,ue){(Nt!==Yt||Qt!==Ut||vt!==ue)&&(s.stencilOp(Yt,Ut,ue),Nt=Yt,Qt=Ut,vt=ue)},setLocked:function(Yt){O=Yt},setClear:function(Yt){he!==Yt&&(s.clearStencil(Yt),he=Yt)},reset:function(){O=!1,rt=null,_t=null,St=null,Lt=null,Nt=null,Qt=null,vt=null,he=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,f={},h={},u={},d=new WeakMap,p=[],v=null,g=!1,x=null,_=null,S=null,w=null,C=null,T=null,m=null,y=new Gt(0,0,0),b=0,M=!1,A=null,P=null,R=null,D=null,U=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,F=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=F>=2);let Z=null,lt={},ht=s.getParameter(s.SCISSOR_BOX),gt=s.getParameter(s.VIEWPORT),tt=new Ne().fromArray(ht),yt=new Ne().fromArray(gt);function Mt(O,rt,_t,St){let Lt=new Uint8Array(4),Nt=s.createTexture();s.bindTexture(O,Nt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<_t;Qt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,Lt):s.texImage2D(rt+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Lt);return Nt}let It={};It[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc(hr),K(!1),ft(Gh),mt(s.CULL_FACE),q(Ki);function mt(O){f[O]!==!0&&(s.enable(O),f[O]=!0)}function z(O){f[O]!==!1&&(s.disable(O),f[O]=!1)}function nt(O,rt){return O===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===rt&&u[s.READ_FRAMEBUFFER]===rt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,rt),u[s.DRAW_FRAMEBUFFER]=rt,u[s.READ_FRAMEBUFFER]=rt,!0):u[O]===rt?!1:(s.bindFramebuffer(O,rt),u[O]=rt,!0)}function J(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),u[O]||null}function V(O,rt){let _t=p,St=!1;if(O){_t=d.get(rt),_t===void 0&&(_t=[],d.set(rt,_t));let Lt=O.textures;if(_t.length!==Lt.length||_t[0]!==s.COLOR_ATTACHMENT0){for(let Nt=0,Qt=Lt.length;Nt<Qt;Nt++)_t[Nt]=s.COLOR_ATTACHMENT0+Nt;_t.length=Lt.length,St=!0}}else _t[0]!==s.BACK&&(_t[0]=s.BACK,St=!0);St&&s.drawBuffers(_t)}function st(O){return v!==O?(s.useProgram(O),v=O,!0):!1}let Y={[zs]:s.FUNC_ADD,[md]:s.FUNC_SUBTRACT,[gd]:s.FUNC_REVERSE_SUBTRACT};Y[xd]=s.MIN,Y[_d]=s.MAX;let $={[vd]:s.ZERO,[Pl]:s.ONE,[yd]:s.SRC_COLOR,[Wh]:s.SRC_ALPHA,[Ad]:s.SRC_ALPHA_SATURATE,[wd]:s.DST_COLOR,[bd]:s.DST_ALPHA,[Md]:s.ONE_MINUS_SRC_COLOR,[Fa]:s.ONE_MINUS_SRC_ALPHA,[Td]:s.ONE_MINUS_DST_COLOR,[Sd]:s.ONE_MINUS_DST_ALPHA,[Ed]:s.CONSTANT_COLOR,[Cd]:s.ONE_MINUS_CONSTANT_COLOR,[Rd]:s.CONSTANT_ALPHA,[Pd]:s.ONE_MINUS_CONSTANT_ALPHA};function q(O,rt,_t,St,Lt,Nt,Qt,vt,he,Yt){if(O===Ki){g===!0&&(z(s.BLEND),g=!1);return}if(g===!1&&(mt(s.BLEND),g=!0),O!==Rl){if(O!==x||Yt!==M){if((_!==zs||C!==zs)&&(s.blendEquation(s.FUNC_ADD),_=zs,C=zs),Yt)switch(O){case Ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ti:s.blendFunc(s.ONE,s.ONE);break;case Vh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:jt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ti:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Vh:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",O);break}S=null,w=null,T=null,m=null,y.set(0,0,0),b=0,x=O,M=Yt}return}Lt=Lt||rt,Nt=Nt||_t,Qt=Qt||St,(rt!==_||Lt!==C)&&(s.blendEquationSeparate(Y[rt],Y[Lt]),_=rt,C=Lt),(_t!==S||St!==w||Nt!==T||Qt!==m)&&(s.blendFuncSeparate($[_t],$[St],$[Nt],$[Qt]),S=_t,w=St,T=Nt,m=Qt),(vt.equals(y)===!1||he!==b)&&(s.blendColor(vt.r,vt.g,vt.b,he),y.copy(vt),b=he),x=O,M=!1}function H(O,rt){O.side===ve?z(s.CULL_FACE):mt(s.CULL_FACE);let _t=O.side===_n;rt&&(_t=!_t),K(_t),O.blending===Ar&&O.transparent===!1?q(Ki):q(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let St=O.stencilWrite;o.setTest(St),St&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),wt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):z(s.SAMPLE_ALPHA_TO_COVERAGE)}function K(O){A!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),A=O)}function ft(O){O!==fd?(mt(s.CULL_FACE),O!==P&&(O===Gh?s.cullFace(s.BACK):O===dd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):z(s.CULL_FACE),P=O}function ut(O){O!==R&&(L&&s.lineWidth(O),R=O)}function wt(O,rt,_t){O?(mt(s.POLYGON_OFFSET_FILL),(D!==rt||U!==_t)&&(D=rt,U=_t,a.getReversed()&&(rt=-rt,_t=-_t),s.polygonOffset(rt,_t))):z(s.POLYGON_OFFSET_FILL)}function Dt(O){O?mt(s.SCISSOR_TEST):z(s.SCISSOR_TEST)}function zt(O){O===void 0&&(O=s.TEXTURE0+X-1),Z!==O&&(s.activeTexture(O),Z=O)}function B(O,rt,_t){_t===void 0&&(Z===null?_t=s.TEXTURE0+X-1:_t=Z);let St=lt[_t];St===void 0&&(St={type:void 0,texture:void 0},lt[_t]=St),(St.type!==O||St.texture!==rt)&&(Z!==_t&&(s.activeTexture(_t),Z=_t),s.bindTexture(O,rt||It[O]),St.type=O,St.texture=rt)}function ae(){let O=lt[Z];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Jt(){try{s.compressedTexImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function le(){try{s.compressedTexImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function bt(){try{s.texSubImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function Pe(){try{s.texSubImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function Vt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function ie(){try{s.compressedTexSubImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function N(){try{s.texStorage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function E(){try{s.texStorage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function j(){try{s.texImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function xt(){try{s.texImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function ct(O){return h[O]!==void 0?h[O]:s.getParameter(O)}function Tt(O,rt){h[O]!==rt&&(s.pixelStorei(O,rt),h[O]=rt)}function Ct(O){tt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),tt.copy(O))}function at(O){yt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),yt.copy(O))}function ot(O,rt){let _t=c.get(rt);_t===void 0&&(_t=new WeakMap,c.set(rt,_t));let St=_t.get(O);St===void 0&&(St=s.getUniformBlockIndex(rt,O.name),s.uniformBlockBinding(rt,St,St),_t.set(O,St))}function At(O,rt,_t){let Lt=c.get(rt).get(O);l[Lt]!==_t&&(s.bindBufferBase(s.UNIFORM_BUFFER,Lt,_t),l[Lt]=_t)}function Ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),f={},h={},Z=null,lt={},u={},l={},d=new WeakMap,p=[],v=null,g=!1,x=null,_=null,S=null,w=null,C=null,T=null,m=null,y=new Gt(0,0,0),b=0,M=!1,A=null,P=null,R=null,D=null,U=null,tt.set(0,0,s.canvas.width,s.canvas.height),yt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:z,bindFramebuffer:nt,getBoundFramebuffer:J,drawBuffers:V,useProgram:st,setBlending:q,setMaterial:H,setFlipSided:K,setCullFace:ft,setLineWidth:ut,setPolygonOffset:wt,setScissorTest:Dt,activeTexture:zt,bindTexture:B,unbindTexture:ae,compressedTexImage2D:Jt,compressedTexImage3D:le,texImage2D:j,texImage3D:xt,pixelStorei:Tt,getParameter:ct,updateUBOMapping:ot,uniformBlockBinding:At,texStorage2D:N,texStorage3D:E,texSubImage2D:bt,texSubImage3D:Pe,compressedTexSubImage2D:Vt,compressedTexSubImage3D:ie,scissor:Ct,viewport:at,reset:Ht}}function Sv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,f=new WeakMap,h=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(N=>p.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,E){return g?new OffscreenCanvas(N,E):fr("canvas")}function _(N,E,j){let xt=1,ct=ie(N);if((ct.width>j||ct.height>j)&&(xt=j/Math.max(ct.width,ct.height)),xt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Tt=Math.floor(xt*ct.width),Ct=Math.floor(xt*ct.height);u===void 0&&(u=x(Tt,Ct));let at=E?x(Tt,Ct):u;return at.width=Tt,at.height=Ct,at.getContext("2d").drawImage(N,0,0,Tt,Ct),te("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+Tt+"x"+Ct+")."),at}else return"data"in N&&te("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),N;return N}function S(N){return N.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function w(N){s.generateMipmap(N)}function C(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,E,j,xt,ct,Tt=!1){if(N!==null){if(s[N]!==void 0)return s[N];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ct;xt&&(Ct=t.get("EXT_texture_norm16"),Ct||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=E;if(E===s.RED&&(j===s.FLOAT&&(at=s.R32F),j===s.HALF_FLOAT&&(at=s.R16F),j===s.UNSIGNED_BYTE&&(at=s.R8),j===s.UNSIGNED_SHORT&&Ct&&(at=Ct.R16_EXT),j===s.SHORT&&Ct&&(at=Ct.R16_SNORM_EXT)),E===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.R8UI),j===s.UNSIGNED_SHORT&&(at=s.R16UI),j===s.UNSIGNED_INT&&(at=s.R32UI),j===s.BYTE&&(at=s.R8I),j===s.SHORT&&(at=s.R16I),j===s.INT&&(at=s.R32I)),E===s.RG&&(j===s.FLOAT&&(at=s.RG32F),j===s.HALF_FLOAT&&(at=s.RG16F),j===s.UNSIGNED_BYTE&&(at=s.RG8),j===s.UNSIGNED_SHORT&&Ct&&(at=Ct.RG16_EXT),j===s.SHORT&&Ct&&(at=Ct.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.RG8UI),j===s.UNSIGNED_SHORT&&(at=s.RG16UI),j===s.UNSIGNED_INT&&(at=s.RG32UI),j===s.BYTE&&(at=s.RG8I),j===s.SHORT&&(at=s.RG16I),j===s.INT&&(at=s.RG32I)),E===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.RGB8UI),j===s.UNSIGNED_SHORT&&(at=s.RGB16UI),j===s.UNSIGNED_INT&&(at=s.RGB32UI),j===s.BYTE&&(at=s.RGB8I),j===s.SHORT&&(at=s.RGB16I),j===s.INT&&(at=s.RGB32I)),E===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),j===s.UNSIGNED_INT&&(at=s.RGBA32UI),j===s.BYTE&&(at=s.RGBA8I),j===s.SHORT&&(at=s.RGBA16I),j===s.INT&&(at=s.RGBA32I)),E===s.RGB&&(j===s.UNSIGNED_SHORT&&Ct&&(at=Ct.RGB16_EXT),j===s.SHORT&&Ct&&(at=Ct.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(at=s.R11F_G11F_B10F)),E===s.RGBA){let ot=Tt?ra:_e.getTransfer(ct);j===s.FLOAT&&(at=s.RGBA32F),j===s.HALF_FLOAT&&(at=s.RGBA16F),j===s.UNSIGNED_BYTE&&(at=ot===Ee?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&Ct&&(at=Ct.RGBA16_EXT),j===s.SHORT&&Ct&&(at=Ct.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function m(N,E){let j;return N?E===null||E===gi||E===Vs?j=s.DEPTH24_STENCIL8:E===Ln?j=s.DEPTH32F_STENCIL8:E===Cr&&(j=s.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===gi||E===Vs?j=s.DEPTH_COMPONENT24:E===Ln?j=s.DEPTH_COMPONENT32F:E===Cr&&(j=s.DEPTH_COMPONENT16),j}function y(N,E){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ve&&N.minFilter!==un?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function b(N){let E=new WeakRef(N);n.get(N).__ref=E,p.add(E),v.register(N,E,E)}function M(N){let E=n.get(N).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function A(N){R(N.target)}function P(N){D(N.target)}function R(N){N.removeEventListener("dispose",A),M(N),X(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&h.delete(N)}function D(N){N.removeEventListener("dispose",P),M(N),F(N)}function U(){for(let N of p){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):R(E))}p.clear(),h.clear()}function X(N){let E=n.get(N);if(E.__webglInit===void 0)return;let j=N.source,xt=d.get(j);if(xt){let ct=xt[E.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&L(N),Object.keys(xt).length===0&&d.delete(j)}n.remove(N)}function L(N){let E=n.get(N);s.deleteTexture(E.__webglTexture);let j=N.source,xt=d.get(j);delete xt[E.__cacheKey],a.memory.textures--}function F(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let j=N.depthTexture;if(j&&j.renderTarget===N&&R(j),N.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(E.__webglFramebuffer[ct]))for(let Tt=0;Tt<E.__webglFramebuffer[ct].length;Tt++)s.deleteFramebuffer(E.__webglFramebuffer[ct][Tt]);else s.deleteFramebuffer(E.__webglFramebuffer[ct]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ct])}else{if(Array.isArray(E.__webglFramebuffer))for(let ct=0;ct<E.__webglFramebuffer.length;ct++)s.deleteFramebuffer(E.__webglFramebuffer[ct]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ct=0;ct<E.__webglColorRenderbuffer.length;ct++)E.__webglColorRenderbuffer[ct]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ct]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let xt=N.textures;for(let ct=0,Tt=xt.length;ct<Tt;ct++){let Ct=n.get(xt[ct]);Ct.__webglTexture&&(s.deleteTexture(Ct.__webglTexture),a.memory.textures--),n.remove(xt[ct])}n.remove(N)}let k=0;function Z(){k=0}function lt(){return k}function ht(N){k=N}function gt(){let N=k;return N>=i.maxTextures&&te("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,N}function tt(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function yt(N,E){let j=n.get(N);if(N.isVideoTexture&&Pe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let xt=N.image;if(xt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{q(j,N,E);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+E)}function Mt(N,E){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){q(j,N,E);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+E)}function It(N,E){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){q(j,N,E);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+E)}function mt(N,E){let j=n.get(N);if(N.version>0&&j.__version!==N.version){H(j,N,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+E)}let z={[Hi]:s.REPEAT,[Si]:s.CLAMP_TO_EDGE,[Qo]:s.MIRRORED_REPEAT},nt={[Ve]:s.NEAREST,[Ll]:s.NEAREST_MIPMAP_NEAREST,[jh]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[Dd]:s.LINEAR_MIPMAP_NEAREST,[Gs]:s.LINEAR_MIPMAP_LINEAR},J={[Od]:s.NEVER,[ou]:s.ALWAYS,[Bd]:s.LESS,[ru]:s.LEQUAL,[kd]:s.EQUAL,[au]:s.GEQUAL,[zd]:s.GREATER,[Gd]:s.NOTEQUAL};function V(N,E){let j=E.magFilter,xt=E.minFilter;if(E.type===Ln&&E.format!==wi&&E.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((j!==Ve||xt!==Ve&&xt!==Ll)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Ve,xt=xt!==Ve&&xt!==un&&E.mipmaps.length>0?Ll:Ve),s.texParameteri(N,s.TEXTURE_WRAP_S,z[E.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,z[E.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,z[E.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,nt[j]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,nt[xt]),E.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,J[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ve||E.minFilter!==jh&&E.minFilter!==Gs||E.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function st(N,E){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",A),b(E));let xt=E.source,ct=d.get(xt);ct===void 0&&(ct={},d.set(xt,ct));let Tt=tt(E);if(Tt!==N.__cacheKey){ct[Tt]===void 0&&(ct[Tt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ct[Tt].usedTimes++;let Ct=ct[N.__cacheKey];Ct!==void 0&&(ct[N.__cacheKey].usedTimes--,Ct.usedTimes===0&&L(E)),N.__cacheKey=Tt,N.__webglTexture=ct[Tt].texture}return j}function Y(N,E,j){return Math.floor(Math.floor(N/j)/E)}function $(N,E,j,xt){let Tt=N.updateRanges;if(Tt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,j,xt,E.data);else{Tt.sort((Ht,O)=>Ht.start-O.start);let Ct=0;for(let Ht=1;Ht<Tt.length;Ht++){let O=Tt[Ct],rt=Tt[Ht],_t=O.start+O.count,St=Y(rt.start,E.width,4),Lt=Y(O.start,E.width,4);rt.start<=_t+1&&St===Lt&&Y(rt.start+rt.count-1,E.width,4)===St?O.count=Math.max(O.count,rt.start+rt.count-O.start):(++Ct,Tt[Ct]=rt)}Tt.length=Ct+1;let at=e.getParameter(s.UNPACK_ROW_LENGTH),ot=e.getParameter(s.UNPACK_SKIP_PIXELS),At=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Ht=0,O=Tt.length;Ht<O;Ht++){let rt=Tt[Ht],_t=Math.floor(rt.start/4),St=Math.ceil(rt.count/4),Lt=_t%E.width,Nt=Math.floor(_t/E.width),Qt=St,vt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,Lt,Nt,Qt,vt,j,xt,E.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,at),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,At)}}function q(N,E,j){let xt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xt=s.TEXTURE_3D);let ct=st(N,E),Tt=E.source;e.bindTexture(xt,N.__webglTexture,s.TEXTURE0+j);let Ct=n.get(Tt);if(Tt.version!==Ct.__version||ct===!0){if(e.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let vt=_e.getPrimaries(_e.workingColorSpace),he=E.colorSpace===Xn?null:_e.getPrimaries(E.colorSpace),Yt=E.colorSpace===Xn||vt===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let ot=_(E.image,!1,i.maxTextureSize);ot=Vt(E,ot);let At=r.convert(E.format,E.colorSpace),Ht=r.convert(E.type),O=T(E.internalFormat,At,Ht,E.normalized,E.colorSpace,E.isVideoTexture);V(xt,E);let rt,_t=E.mipmaps,St=E.isVideoTexture!==!0,Lt=Ct.__version===void 0||ct===!0,Nt=Tt.dataReady,Qt=y(E,ot);if(E.isDepthTexture)O=m(E.format===Ci,E.type),Lt&&(St?e.texStorage2D(s.TEXTURE_2D,1,O,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,O,ot.width,ot.height,0,At,Ht,null));else if(E.isDataTexture)if(_t.length>0){St&&Lt&&e.texStorage2D(s.TEXTURE_2D,Qt,O,_t[0].width,_t[0].height);for(let vt=0,he=_t.length;vt<he;vt++)rt=_t[vt],St?Nt&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,rt.width,rt.height,At,Ht,rt.data):e.texImage2D(s.TEXTURE_2D,vt,O,rt.width,rt.height,0,At,Ht,rt.data);E.generateMipmaps=!1}else St?(Lt&&e.texStorage2D(s.TEXTURE_2D,Qt,O,ot.width,ot.height),Nt&&$(E,ot,At,Ht)):e.texImage2D(s.TEXTURE_2D,0,O,ot.width,ot.height,0,At,Ht,ot.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){St&&Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,O,_t[0].width,_t[0].height,ot.depth);for(let vt=0,he=_t.length;vt<he;vt++)if(rt=_t[vt],E.format!==xi)if(At!==null)if(St){if(Nt)if(E.layerUpdates.size>0){let Yt=mu(rt.width,rt.height,E.format,E.type);for(let Ut of E.layerUpdates){let ue=rt.data.subarray(Ut*Yt/rt.data.BYTES_PER_ELEMENT,(Ut+1)*Yt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,Ut,rt.width,rt.height,1,At,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,rt.width,rt.height,ot.depth,At,rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,vt,O,rt.width,rt.height,ot.depth,0,rt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,rt.width,rt.height,ot.depth,At,Ht,rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,vt,O,rt.width,rt.height,ot.depth,0,At,Ht,rt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{St&&Lt&&e.texStorage2D(s.TEXTURE_2D,Qt,O,_t[0].width,_t[0].height);for(let vt=0,he=_t.length;vt<he;vt++)rt=_t[vt],E.format!==xi?At!==null?St?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,vt,0,0,rt.width,rt.height,At,rt.data):e.compressedTexImage2D(s.TEXTURE_2D,vt,O,rt.width,rt.height,0,rt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Nt&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,rt.width,rt.height,At,Ht,rt.data):e.texImage2D(s.TEXTURE_2D,vt,O,rt.width,rt.height,0,At,Ht,rt.data)}else if(E.isDataArrayTexture)if(St){if(Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,O,ot.width,ot.height,ot.depth),Nt)if(E.layerUpdates.size>0){let vt=mu(ot.width,ot.height,E.format,E.type);for(let he of E.layerUpdates){let Yt=ot.data.subarray(he*vt/ot.data.BYTES_PER_ELEMENT,(he+1)*vt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ot.width,ot.height,1,At,Ht,Yt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,At,Ht,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,O,ot.width,ot.height,ot.depth,0,At,Ht,ot.data);else if(E.isData3DTexture)St?(Lt&&e.texStorage3D(s.TEXTURE_3D,Qt,O,ot.width,ot.height,ot.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,At,Ht,ot.data)):e.texImage3D(s.TEXTURE_3D,0,O,ot.width,ot.height,ot.depth,0,At,Ht,ot.data);else if(E.isFramebufferTexture){if(Lt)if(St)e.texStorage2D(s.TEXTURE_2D,Qt,O,ot.width,ot.height);else{let vt=ot.width,he=ot.height;for(let Yt=0;Yt<Qt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,O,vt,he,0,At,Ht,null),vt>>=1,he>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let vt=s.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==vt){vt.appendChild(ot),h.add(E),vt.onpaint=ue=>{let je=ue.changedElements;for(let oi of h)je.includes(oi.image)&&(oi.needsUpdate=!0)},vt.requestPaint();return}let he;try{he=vt.getElementImageDefaultSize(ot)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;vt.requestPaint();return}let Yt=Math.ceil(he.width),Ut=Math.ceil(he.height);if(Yt===0||Ut===0)return;(Lt||N.__width!==Yt||N.__height!==Ut)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Yt,Ut,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Yt,N.__height=Ut),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ot,{width:Yt,height:Ut}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(St&&Lt){let vt=ie(_t[0]);e.texStorage2D(s.TEXTURE_2D,Qt,O,vt.width,vt.height)}for(let vt=0,he=_t.length;vt<he;vt++)rt=_t[vt],St?Nt&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,At,Ht,rt):e.texImage2D(s.TEXTURE_2D,vt,O,At,Ht,rt);E.generateMipmaps=!1}else if(St){if(Lt){let vt=ie(ot);e.texStorage2D(s.TEXTURE_2D,Qt,O,vt.width,vt.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Ht,ot)}else e.texImage2D(s.TEXTURE_2D,0,O,At,Ht,ot);S(E)&&E.mipmapsAutoUpdate===!0&&w(xt),Ct.__version=Tt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function H(N,E,j){if(E.image.length!==6)return;let xt=st(N,E),ct=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+j);let Tt=n.get(ct);if(ct.version!==Tt.__version||xt===!0){e.activeTexture(s.TEXTURE0+j);let Ct=_e.getPrimaries(_e.workingColorSpace),at=E.colorSpace===Xn?null:_e.getPrimaries(E.colorSpace),ot=E.colorSpace===Xn||Ct===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let At=E.isCompressedTexture||E.image[0].isCompressedTexture,Ht=E.image[0]&&E.image[0].isDataTexture,O=[];for(let Ut=0;Ut<6;Ut++)!At&&!Ht?O[Ut]=_(E.image[Ut],!0,i.maxCubemapSize):O[Ut]=Ht?E.image[Ut].image:E.image[Ut],O[Ut]=Vt(E,O[Ut]);let rt=O[0],_t=r.convert(E.format,E.colorSpace),St=r.convert(E.type),Lt=T(E.internalFormat,_t,St,E.normalized,E.colorSpace),Nt=E.isVideoTexture!==!0,Qt=Tt.__version===void 0||xt===!0,vt=ct.dataReady,he=y(E,rt);V(s.TEXTURE_CUBE_MAP,E);let Yt;if(E.isDepthTexture){if(Lt=m(E.format===Ci,E.type),Qt)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Lt,rt.width,rt.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,rt.width,rt.height,0,_t,St,null)}else if(At){Nt&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,he,Lt,rt.width,rt.height);for(let Ut=0;Ut<6;Ut++){Yt=O[Ut].mipmaps;for(let ue=0;ue<Yt.length;ue++){let je=Yt[ue];E.format!==xi?_t!==null?Nt?vt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue,0,0,je.width,je.height,_t,je.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue,Lt,je.width,je.height,0,je.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue,0,0,je.width,je.height,_t,St,je.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue,Lt,je.width,je.height,0,_t,St,je.data)}}}else{if(Yt=E.mipmaps,Nt&&Qt){Yt.length>0&&he++;let Ut=ie(O[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,he,Lt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(Ht){Nt?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,O[Ut].width,O[Ut].height,_t,St,O[Ut].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,O[Ut].width,O[Ut].height,0,_t,St,O[Ut].data);for(let ue=0;ue<Yt.length;ue++){let oi=Yt[ue].image[Ut].image;Nt?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue+1,0,0,oi.width,oi.height,_t,St,oi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue+1,Lt,oi.width,oi.height,0,_t,St,oi.data)}}else{Nt?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,_t,St,O[Ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,_t,St,O[Ut]);for(let ue=0;ue<Yt.length;ue++){let je=Yt[ue];Nt?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue+1,0,0,_t,St,je.image[Ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue+1,Lt,_t,St,je.image[Ut])}}}S(E)&&E.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),Tt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function K(N,E,j,xt,ct,Tt){let Ct=r.convert(j.format,j.colorSpace),at=r.convert(j.type),ot=T(j.internalFormat,Ct,at,j.normalized,j.colorSpace),At=n.get(E),Ht=n.get(j);if(Ht.__renderTarget=E,!At.__hasExternalTextures){let O=Math.max(1,E.width>>Tt),rt=Math.max(1,E.height>>Tt);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,Tt,ot,O,rt,E.depth,0,Ct,at,null):e.texImage2D(ct,Tt,ot,O,rt,0,Ct,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),bt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,ct,Ht.__webglTexture,0,le(E)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xt,ct,Ht.__webglTexture,Tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ft(N,E,j){if(s.bindRenderbuffer(s.RENDERBUFFER,N),E.depthBuffer){let xt=E.depthTexture,ct=xt&&xt.isDepthTexture?xt.type:null,Tt=m(E.stencilBuffer,ct),Ct=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;bt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le(E),Tt,E.width,E.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,le(E),Tt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,N)}else{let xt=E.textures;for(let ct=0;ct<xt.length;ct++){let Tt=xt[ct],Ct=r.convert(Tt.format,Tt.colorSpace),at=r.convert(Tt.type),ot=T(Tt.internalFormat,Ct,at,Tt.normalized,Tt.colorSpace);bt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le(E),ot,E.width,E.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,le(E),ot,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ot,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ut(N,E,j){let xt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(E.depthTexture);ct.__renderTarget=E;let Tt=xt?E.depthTexture.image[0]:E.depthTexture.image;(!ct.__webglTexture||Tt.width!==E.width||Tt.height!==E.height)&&(Tt.width=E.width,Tt.height=E.height,E.depthTexture.needsUpdate=!0),xt?mt(E.depthTexture,0):yt(E.depthTexture,0);let Ct=ct.__webglTexture,at=le(E),ot=xt?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,At=E.depthTexture.format===Ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===wi)bt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,ot,Ct,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,At,ot,Ct,0);else if(E.depthTexture.format===Ci)bt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,ot,Ct,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,At,ot,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(N){let E=n.get(N),j=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let xt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),xt){let ct=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,xt.removeEventListener("dispose",ct)};xt.addEventListener("dispose",ct),E.__depthDisposeCallback=ct}E.__boundDepthTexture=xt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let xt=0;xt<6;xt++)ut(E.__webglFramebuffer[xt],N,xt);else N.texture.mipmaps.length>0?ut(E.__webglFramebuffer[0],N,0):ut(E.__webglFramebuffer,N,0);else if(j){E.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[xt]),E.__webglDepthbuffer[xt]===void 0)E.__webglDepthbuffer[xt]=s.createRenderbuffer(),ft(E.__webglDepthbuffer[xt],N,!1);else{let ct=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=E.__webglDepthbuffer[xt];s.bindRenderbuffer(s.RENDERBUFFER,Tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,Tt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ft(E.__webglDepthbuffer,N,!1);else{let ct=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,Tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(N,E,j){let xt=n.get(N);E!==void 0&&K(xt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&wt(N)}function zt(N){let E=N.texture,j=n.get(N),xt=n.get(E);N.addEventListener("dispose",P),b(N);let ct=N.textures,Tt=N.isWebGLCubeRenderTarget===!0,Ct=ct.length>1;if(Ct||(xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture()),xt.__version=E.version,a.memory.textures++),Tt){j.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps.length>0){j.__webglFramebuffer[at]=[];for(let ot=0;ot<E.mipmaps.length;ot++)j.__webglFramebuffer[at][ot]=s.createFramebuffer()}else j.__webglFramebuffer[at]=s.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)j.__webglFramebuffer[at]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let at=0,ot=ct.length;at<ot;at++){let At=n.get(ct[at]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&bt(N)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let at=0;at<ct.length;at++){let ot=ct[at];j.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[at]);let At=r.convert(ot.format,ot.colorSpace),Ht=r.convert(ot.type),O=T(ot.internalFormat,At,Ht,ot.normalized,ot.colorSpace,N.isXRRenderTarget===!0),rt=le(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,O,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,j.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),ft(j.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(s.TEXTURE_CUBE_MAP,xt.__webglTexture),V(s.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps.length>0)for(let ot=0;ot<E.mipmaps.length;ot++)K(j.__webglFramebuffer[at][ot],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else K(j.__webglFramebuffer[at],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);S(E)?w(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let at=0,ot=ct.length;at<ot;at++){let At=ct[at],Ht=n.get(At),O=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(O=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(O,Ht.__webglTexture),V(O,At),K(j.__webglFramebuffer,N,At,s.COLOR_ATTACHMENT0+at,O,0),S(At)&&w(O)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(at=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,xt.__webglTexture),V(at,E),E.mipmaps.length>0)for(let ot=0;ot<E.mipmaps.length;ot++)K(j.__webglFramebuffer[ot],N,E,s.COLOR_ATTACHMENT0,at,ot);else K(j.__webglFramebuffer,N,E,s.COLOR_ATTACHMENT0,at,0);S(E)?w(at):E.mipmaps.length>0&&s.texParameteri(at,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&wt(N)}function B(N){let E=N.textures;for(let j=0,xt=E.length;j<xt;j++){let ct=E[j];if(S(ct)&&ct.mipmapsAutoUpdate===!0){let Tt=C(N),Ct=n.get(ct).__webglTexture;e.bindTexture(Tt,Ct),w(Tt),e.unbindTexture()}}}let ae=[];function Jt(N){if(N.samples>0){if(bt(N)===!1){let E=N.textures,j=N.width,xt=N.height,ct=s.COLOR_BUFFER_BIT,Tt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(N),at=E.length>1;if(at)for(let At=0;At<E.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let At=0;At<E.length;At++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);let Ht=n.get(E[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ht,0)}s.blitFramebuffer(0,0,j,xt,0,0,j,xt,ct,s.NEAREST),l===!0&&(ae.length=0,ae.push(s.COLOR_ATTACHMENT0+At),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ae.push(Tt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let At=0;At<E.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);let Ht=n.get(E[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,Ht,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function le(N){return Math.min(i.maxSamples,N.samples)}function bt(N){let E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Pe(N){let E=a.render.frame;f.get(N)!==E&&(f.set(N,E),N.update())}function Vt(N,E){let j=N.colorSpace,xt=N.format,ct=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==sa&&j!==Xn&&(_e.getTransfer(j)===Ee?(xt!==xi||ct!==Bn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",j)),E}function ie(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=Z,this.getTextureUnits=lt,this.setTextureUnits=ht,this.setTexture2D=yt,this.setTexture2DArray=Mt,this.setTexture3D=It,this.setTextureCube=mt,this.rebindTextures=Dt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=bt,this.dispose=U}function wv(s,t){function e(n,i=Xn){let r,a=_e.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===Nl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return s.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return s.BYTE;if(n===tu)return s.SHORT;if(n===Cr)return s.UNSIGNED_SHORT;if(n===Dl)return s.INT;if(n===gi)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===Ze)return s.HALF_FLOAT;if(n===iu)return s.ALPHA;if(n===su)return s.RGB;if(n===xi)return s.RGBA;if(n===wi)return s.DEPTH_COMPONENT;if(n===Ci)return s.DEPTH_STENCIL;if(n===Fl)return s.RED;if(n===Ol)return s.RED_INTEGER;if(n===Ms)return s.RG;if(n===Bl)return s.RG_INTEGER;if(n===kl)return s.RGBA_INTEGER;if(n===ka||n===za||n===Ga||n===Va)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===Gl||n===Vl||n===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Ha||n===Kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===Xl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yl)return r.COMPRESSED_R11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jl||n===$l||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===uc||n===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===pc||n===Wa||n===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends Ti{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Pu,x={},_=e.getContextAttributes(),S=null,w=null,C=[],T=[],m=new dt,y=null,b=null,M=new gn;M.viewport=new Ne;let A=new gn;A.viewport=new Ne;let P=[M,A],R=new El,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let yt=C[tt];return yt===void 0&&(yt=new mr,C[tt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(tt){let yt=C[tt];return yt===void 0&&(yt=new mr,C[tt]=yt),yt.getGripSpace()},this.getHand=function(tt){let yt=C[tt];return yt===void 0&&(yt=new mr,C[tt]=yt),yt.getHandSpace()};function X(tt){let yt=T.indexOf(tt.inputSource);if(yt===-1)return;let Mt=C[yt];Mt!==void 0&&(Mt.update(tt.inputSource,tt.frame,c||a),Mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function L(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",F);for(let tt=0;tt<C.length;tt++){let yt=T[tt];yt!==null&&(T[tt]=null,C[tt].disconnect(yt))}D=null,U=null,g.reset();for(let tt in x)delete x[tt];if(t.setRenderTarget(S),d=null,u=null,h=null,i=null,w=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(m.width,m.height,!1),b!==null){let tt=b.camera;tt.fov=b.fov,tt.zoom=b.zoom,tt.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",L),i.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,It=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?Ci:wi,It=_.stencil?Vs:gi);let z={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(z),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new He(u.textureWidth,u.textureHeight,{format:xi,type:Bn,depthTexture:new Yi(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new He(d.framebufferWidth,d.framebufferHeight,{format:xi,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),gt.setContext(i),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(tt){for(let yt=0;yt<tt.removed.length;yt++){let Mt=tt.removed[yt],It=T.indexOf(Mt);It>=0&&(T[It]=null,C[It].disconnect(Mt))}for(let yt=0;yt<tt.added.length;yt++){let Mt=tt.added[yt],It=T.indexOf(Mt);if(It===-1){for(let z=0;z<C.length;z++)if(z>=T.length){T.push(Mt),It=z;break}else if(T[z]===null){T[z]=Mt,It=z;break}if(It===-1)break}let mt=C[It];mt&&mt.connect(Mt)}}function k(tt,yt){yt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(yt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let yt=tt.near,Mt=tt.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),R.near=A.near=M.near=yt,R.far=A.far=M.far=Mt,(D!==R.near||U!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,U=R.far),R.layers.mask=tt.layers.mask|6,M.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let It=tt.parent,mt=R.cameras;k(R,It);for(let z=0;z<mt.length;z++)k(mt[z],It);R.projectionMatrix.copy(M.projectionMatrix),R.projectionMatrixInverse.copy(M.projectionMatrixInverse),b===null&&tt.isPerspectiveCamera&&(b={camera:tt,fov:tt.fov,zoom:tt.zoom}),Z(tt,R,It)};function Z(tt,yt,Mt){Mt===null?tt.matrix.copy(yt.matrixWorld):(tt.matrix.copy(Mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(yt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(yt.projectionMatrix),tt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=el*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(tt){return x[tt]};let lt=null;function ht(tt,yt){if(f=yt.getViewerPose(c||a),p=yt,f!==null){let Mt=f.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let It=!1;Mt.length!==R.cameras.length&&(R.cameras.length=0,It=!0);for(let J=0;J<Mt.length;J++){let V=Mt[J],st=null;if(d!==null)st=d.getViewport(V);else{let $=h.getViewSubImage(u,V);st=$.viewport,J===0&&(t.setRenderTargetTextures(w,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(w))}let Y=P[J];Y===void 0&&(Y=new gn,Y.layers.enable(J),Y.viewport=new Ne,P[J]=Y),Y.matrix.fromArray(V.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(V.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(st.x,st.y,st.width,st.height),J===0&&(R.matrix.copy(Y.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),It===!0&&R.cameras.push(Y)}let mt=i.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let J=h.getDepthInformation(Mt[0]);J&&J.isValid&&J.texture&&g.init(J,i.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let J=0;J<Mt.length;J++){let V=Mt[J].camera;if(V){let st=x[V];st||(st=new ma,x[V]=st);let Y=h.getCameraImage(V);st.sourceTexture=Y}}}}for(let Mt=0;Mt<C.length;Mt++){let It=T[Mt],mt=C[Mt];It!==null&&mt!==void 0&&mt.update(It,yt,c||a)}lt&&lt(tt,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}let gt=new Mp;gt.setAnimationLoop(ht),this.setAnimationLoop=function(tt){lt=tt},this.dispose=function(){}}},Ev=new be,Ip=new se;Ip.set(-1,0,0,0,1,0,0,0,1);function Cv(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,fu(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,_,S,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),f(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&d(g,x,w)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,_,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===_n&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===_n&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),S=_.envMap,w=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ip),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function f(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===_n&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Rv(s,t,e,n){let i={},r={};function a(_,S){let w=S.program;n.uniformBlockBinding(_,w,i[_.id])}function o(_,S){let w=i[_.id];w===void 0&&(p(_),w=l(_),i[_.id]=w,_.addEventListener("dispose",g));let C=S.program;n.updateUBOMapping(_,C);let T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let S=s.createBuffer(),w=_.__size,C=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,w,C),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(_){let S=i[_.id],w=_.uniforms,C=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let T=0,m=w.length;T<m;T++){let y=w[T];if(Array.isArray(y))for(let b=0,M=y.length;b<M;b++)f(y[b],T,b,C);else f(y,T,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,S,w,C){if(u(_,S,w,C)===!0){let T=_.__offset,m=_.value;if(Array.isArray(m)){let y=0;for(let b=0;b<m.length;b++){let M=m[b],A=v(M,!0);h(M,_.__data,y),y+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,_.__data)}}function h(_,S,w){typeof _=="number"||typeof _=="boolean"?S[w]=_:_.isMatrix3?(S[w]=_.elements[0],S[w+1]=_.elements[1],S[w+2]=_.elements[2],S[w+3]=0,S[w+4]=_.elements[3],S[w+5]=_.elements[4],S[w+6]=_.elements[5],S[w+7]=0,S[w+8]=_.elements[6],S[w+9]=_.elements[7],S[w+10]=_.elements[8],S[w+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-w),w):_.toArray(S,w)}function u(_,S,w,C){let T=_.value,m=S+"_"+w;if(Array.isArray(T)){C[m]===void 0&&(C[m]=[]);let y=C[m],b=!1;for(let M=0;M<T.length;M++)d(T[M],y,M)===!0&&(b=!0);return b}return d(T,C,m)}function d(_,S,w){if(S[w]===void 0)return typeof _=="number"||typeof _=="boolean"?S[w]=_:ArrayBuffer.isView(_)?S[w]=_.slice():S[w]=_.clone(),!0;{let C=S[w];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return S[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function p(_){let S=_.uniforms,w=0,C=16;for(let m=0,y=S.length;m<y;m++){let b=Array.isArray(S[m])?S[m]:[S[m]];for(let M=0,A=b.length;M<A;M++){let P=b[M],R=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(S[m])||Array.isArray(P.value),U=w;for(let L=0,F=R.length;L<F;L++){let k=R[L],Z=v(k,D),lt=w%C,ht=lt%Z.boundary,gt=lt+ht;w+=ht,gt!==0&&C-gt<Z.storage&&(w+=C-gt),L===0&&(U=w),w+=Z.storage}let X=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new X((w-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let T=w%C;return T>0&&(w+=C-T),_.__size=w,_.__cache={},this}function v(_,S){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):te("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){let S=_.target;S.removeEventListener("dispose",g),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function x(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:x}}var Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function Iv(){return Ri===null&&(Ri=new fa(Pv,16,16,Ms,Ze),Ri.name="DFG_LUT",Ri.minFilter=un,Ri.magFilter=un,Ri.wrapS=Si,Ri.wrapT=Si,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Ja=class{constructor(t={}){let{canvas:e=Hd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([kl,Bl,Ol]),x=new Set([Bn,gi,Cr,Vs,Nl,Ul]),_=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,m=[],y=[],b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1,P=null,R=null,D=null,U=null;this._outputColorSpace=mn;let X=0,L=0,F=null,k=-1,Z=null,lt=new Ne,ht=new Ne,gt=null,tt=new Gt(0),yt=0,Mt=e.width,It=e.height,mt=1,z=null,nt=null,J=new Ne(0,0,Mt,It),V=new Ne(0,0,Mt,It),st=!1,Y=new ps,$=new al,q=!1,H=!1,K=new be,ft=new G,ut=new Ne,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function zt(){return F===null?mt:1}let B=n;function ae(I,W){return e.getContext(I,W)}let Jt,le,bt,Pe,Vt,ie,N,E,j,xt,ct,Tt,Ct,at,ot,At,Ht,O,rt,_t,St,Lt,Nt;try{let I={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),B===null){let W="webgl2";if(B=ae(W,I),B===null)throw ae(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(I){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),jt("WebGLRenderer: "+I.message),I}function Qt(){Jt=new V_(B),Jt.init(),St=new wv(B,Jt),le=new I_(B,Jt,t,St),bt=new bv(B,Jt),le.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),R=B.createFramebuffer(),D=B.createFramebuffer(),U=B.createFramebuffer(),Pe=new X_(B),Vt=new lv,ie=new Sv(B,Jt,bt,Vt,le,St,Pe),N=new G_(M),E=new W0(B),Lt=new R_(B,E),j=new H_(B,E,Pe,Lt),xt=new Y_(B,j,E,Lt,Pe),O=new q_(B,le,ie),ot=new L_(Vt),ct=new ov(M,N,Jt,le,Lt,ot),Tt=new Cv(M,Vt),Ct=new hv,at=new gv(Jt),Ht=new C_(M,N,bt,xt,p,l),At=new Mv(M,xt,le),Nt=new Rv(B,Pe,le,bt),rt=new P_(B,Jt,Pe),_t=new W_(B,Jt,Pe),Pe.programs=ct.programs,M.capabilities=le,M.extensions=Jt,M.properties=Vt,M.renderLists=Ct,M.shadowMap=At,M.state=bt,M.info=Pe}v!==Bn&&(b=new K_(v,e.width,e.height,o,i,r));let vt=new Iu(M,B);this.xr=vt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=Jt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Jt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(I){I===void 0||I===mt||(mt=I,this.setSize(Mt,It,!1))},this.getSize=function(I){return I.set(Mt,It)},this.setSize=function(I,W,it=!0){if(vt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=I,It=W,e.width=Math.floor(I*mt),e.height=Math.floor(W*mt),it===!0&&(e.style.width=I+"px",e.style.height=W+"px"),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(Mt*mt,It*mt).floor()},this.setDrawingBufferSize=function(I,W,it){Mt=I,It=W,mt=it,e.width=Math.floor(I*it),e.height=Math.floor(W*it),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,I,W)},this.setEffects=function(I){if(v===Bn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let W=0;W<I.length;W++)if(I[W].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(lt)},this.getViewport=function(I){return I.copy(J)},this.setViewport=function(I,W,it,Q){I.isVector4?J.set(I.x,I.y,I.z,I.w):J.set(I,W,it,Q),bt.viewport(lt.copy(J).multiplyScalar(zt()).round())},this.getScissor=function(I){return I.copy(V)},this.setScissor=function(I,W,it,Q){I.isVector4?V.set(I.x,I.y,I.z,I.w):V.set(I,W,it,Q),bt.scissor(ht.copy(V).multiplyScalar(zt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(I){bt.setScissorTest(st=I)},this.setOpaqueSort=function(I){z=I},this.setTransparentSort=function(I){nt=I},this.getClearColor=function(I){return I.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,it=!0){let Q=0;if(I){let et=!1;if(F!==null){let Rt=F.texture.format;et=g.has(Rt)}if(et){let Rt=F.texture.type,Wt=x.has(Rt),Pt=Ht.getClearColor(),Bt=Ht.getClearAlpha(),$t=Pt.r,ee=Pt.g,xe=Pt.b;Wt?(_[0]=$t,_[1]=ee,_[2]=xe,_[3]=Bt,B.clearBufferuiv(B.COLOR,0,_)):(S[0]=$t,S[1]=ee,S[2]=xe,S[3]=Bt,B.clearBufferiv(B.COLOR,0,S))}else Q|=B.COLOR_BUFFER_BIT}W&&(Q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),P=I},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),b!==null&&b.dispose(),Ht.dispose(),Ct.dispose(),at.dispose(),ie.dispose(),Vt.dispose(),N.dispose(),xt.dispose(),j.dispose(),Lt.dispose(),Nt.dispose(),ct.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",gf),vt.removeEventListener("sessionend",xf),Cs.stop()};function he(I){I.preventDefault(),cu("WebGLRenderer: Context Lost."),A=!0}function Yt(){cu("WebGLRenderer: Context Restored."),A=!1;let I=Pe.autoReset,W=At.enabled,it=At.autoUpdate,Q=At.needsUpdate,et=At.type;Qt(),Pe.autoReset=I,At.enabled=W,At.autoUpdate=it,At.needsUpdate=Q,At.type=et}function Ut(I){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ue(I){let W=I.target;W.removeEventListener("dispose",ue),je(W)}function je(I){oi(I),Vt.remove(I)}function oi(I){let W=Vt.get(I).programs;W!==void 0&&(W.forEach(function(it){ct.releaseProgram(it)}),(I.isShaderMaterial||I.isNodeMaterial)&&ct.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,it,Q,et,Rt){W===null&&(W=wt);let Wt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Pt=dm(I,W,it,Q,et);bt.setMaterial(Q,Wt);let Bt=it.index,$t=1;if(Q.wireframe===!0){if(Bt=j.getWireframeAttribute(it),Bt===void 0)return;$t=2}let ee=it.drawRange,xe=it.attributes.position,qt=ee.start*$t,pe=(ee.start+ee.count)*$t;Rt!==null&&(qt=Math.max(qt,Rt.start*$t),pe=Math.min(pe,(Rt.start+Rt.count)*$t)),Bt!==null?(qt=Math.max(qt,0),pe=Math.min(pe,Bt.count)):xe!=null&&(qt=Math.max(qt,0),pe=Math.min(pe,xe.count));let Xe=pe-qt;if(Xe<0||Xe===1/0)return;Lt.setup(et,Q,Pt,it,Bt);let Ue,De=rt;if(Bt!==null&&(Ue=E.get(Bt),De=_t,De.setIndex(Ue)),et.isMesh)Q.wireframe===!0?(bt.setLineWidth(Q.wireframeLinewidth*zt()),De.setMode(B.LINES)):De.setMode(B.TRIANGLES);else if(et.isLine){let yn=Q.linewidth;yn===void 0&&(yn=1),bt.setLineWidth(yn*zt()),et.isLineSegments?De.setMode(B.LINES):et.isLineLoop?De.setMode(B.LINE_LOOP):De.setMode(B.LINE_STRIP)}else et.isPoints?De.setMode(B.POINTS):et.isSprite&&De.setMode(B.TRIANGLES);if(et.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))De.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let yn=et._multiDrawStarts,Xt=et._multiDrawCounts,In=et._multiDrawCount,Te=Bt?E.get(Bt).bytesPerElement:1,Rs=Vt.get(Q).currentProgram.getUniforms();for(let Mn=0;Mn<In;Mn++)Rs.setValue(B,"_gl_DrawID",Mn),De.render(yn[Mn]/Te,Xt[Mn])}else if(et.isInstancedMesh)De.renderInstances(qt,Xe,et.count);else if(it.isInstancedBufferGeometry){let yn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Xt=Math.min(it.instanceCount,yn);De.renderInstances(qt,Xe,Xt)}else De.render(qt,Xe)};function mf(I,W,it,Q){P!==null&&I.isNodeMaterial&&P.setObject(Q,I),q===!0&&ot.setState(I,it,!1),I.transparent===!0&&I.side===ve&&I.forceSinglePass===!1?(I.side=_n,I.needsUpdate=!0,Xr(I,W,Q),I.side=mi,I.needsUpdate=!0,Xr(I,W,Q),I.side=ve):Xr(I,W,Q)}this.compile=function(I,W,it=null){it===null&&(it=I),P!==null&&P.renderStart(I,W,it),T=at.get(it),T.init(W),y.push(T),it.traverseVisible(function(et){et.isLight&&et.layers.test(W.layers)&&(T.pushLight(et),et.castShadow&&T.pushShadow(et))}),I!==it&&I.traverseVisible(function(et){et.isLight&&et.layers.test(W.layers)&&(T.pushLight(et),et.castShadow&&T.pushShadow(et))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),H=this.localClippingEnabled,q=ot.init(this.clippingPlanes,H),q===!0&&ot.setGlobalState(this.clippingPlanes,W),P!==null&&At.render(T.state.shadowsArray,it,W);let Q=new Set;return I.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Rt=et.material;if(Rt)if(Array.isArray(Rt))for(let Wt=0;Wt<Rt.length;Wt++){let Pt=Rt[Wt];mf(Pt,it,W,et),Q.add(Pt)}else mf(Rt,it,W,et),Q.add(Rt)}),T=y.pop(),P!==null&&P.renderEnd(),Q},this.compileAsync=function(I,W,it=null){let Q=this.compile(I,W,it);return new Promise(et=>{function Rt(){if(Q.forEach(function(Wt){let Bt=Vt.get(Wt).currentProgram;(Bt===void 0||Bt.isReady())&&Q.delete(Wt)}),Q.size===0){et(I);return}setTimeout(Rt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let eh=null;function um(I){eh&&eh(I)}function gf(){Cs.stop()}function xf(){Cs.start()}let Cs=new Mp;Cs.setAnimationLoop(um),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(I){eh=I,vt.setAnimationLoop(I),I===null?Cs.stop():Cs.start()},vt.addEventListener("sessionstart",gf),vt.addEventListener("sessionend",xf),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(I,W);let it=vt.enabled===!0&&vt.isPresenting===!0,Q=b!==null&&(F===null||it)&&b.begin(M,F);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(W),W=vt.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,W,F),T=at.get(I,y.length),T.init(W),T.state.textureUnits=ie.getTextureUnits(),y.push(T),K.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?$.setFromArrayCamera(W):Y.setFromProjectionMatrix(K,Jn,W.reversedDepth),H=this.localClippingEnabled,q=ot.init(this.clippingPlanes,H),C=Ct.get(I,m.length),C.init(),m.push(C),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Wt=M.xr.getDepthSensingMesh();Wt!==null&&nh(Wt,W,-1/0,M.sortObjects)}nh(I,W,0,M.sortObjects),C.finish(),P!==null&&P.updateLights(T.state.lightsArray),M.sortObjects===!0&&C.sort(z,nt),Dt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Dt&&Ht.addToRenderList(C,I),this.info.autoReset===!0&&this.info.reset(),q===!0&&ot.beginShadows();let et=T.state.shadowsArray;if(At.render(et,I,W),q===!0&&ot.endShadows(),(Q&&b.hasRenderPass())===!1){let Wt=C.opaque,Pt=C.transmissive;if(T.setupLights(),W.isArrayCamera){let Bt=W.cameras;if(Pt.length>0)for(let $t=0,ee=Bt.length;$t<ee;$t++){let xe=Bt[$t];vf(Wt,Pt,I,xe)}Dt&&Ht.render(I);for(let $t=0,ee=Bt.length;$t<ee;$t++){let xe=Bt[$t];_f(C,I,xe,xe.viewport)}}else Pt.length>0&&vf(Wt,Pt,I,W),Dt&&Ht.render(I),_f(C,I,W)}F!==null&&L===0&&(ie.updateMultisampleRenderTarget(F),ie.updateRenderTargetMipmap(F)),Q&&b.end(M),I.isScene===!0&&I.onAfterRender(M,I,W),Lt.resetDefaultState(),k=-1,Z=null,y.pop(),y.length>0?(T=y[y.length-1],ie.setTextureUnits(T.state.textureUnits),q===!0&&ot.setGlobalState(M.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,P!==null&&P.renderEnd()};function nh(I,W,it,Q){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)it=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let Wt=W.isArrayCamera?$:Y;if(!I.frustumCulled||I.intersectsFrustum(Wt)){Q&&ut.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);let Pt=xt.update(I),Bt=I.material;Bt.visible&&C.push(I,Pt,Bt,it,ut.z,null,W)}}else if(I.isMesh||I.isLine||I.isPoints){let Wt=W.isArrayCamera?$:Y;if(!I.frustumCulled||I.intersectsFrustum(Wt)){let Pt=xt.update(I),Bt=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ut.copy(I.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),ut.copy(Pt.boundingSphere.center)),ut.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray(Bt)){let $t=Pt.groups;for(let ee=0,xe=$t.length;ee<xe;ee++){let qt=$t[ee],pe=Bt[qt.materialIndex];pe&&pe.visible&&C.push(I,Pt,pe,it,ut.z,qt,W)}}else Bt.visible&&C.push(I,Pt,Bt,it,ut.z,null,W)}}}let Rt=I.children;for(let Wt=0,Pt=Rt.length;Wt<Pt;Wt++)nh(Rt[Wt],W,it,Q)}function _f(I,W,it,Q){let{opaque:et,transmissive:Rt,transparent:Wt}=I;T.setupLightsView(it),q===!0&&ot.setGlobalState(M.clippingPlanes,it),Q&&bt.viewport(lt.copy(Q)),et.length>0&&uo(et,W,it),Rt.length>0&&uo(Rt,W,it),Wt.length>0&&uo(Wt,W,it),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function vf(I,W,it,Q){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Q.id]===void 0){let qt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Q.id]=new He(1,1,{generateMipmaps:!0,type:qt?Ze:Bn,minFilter:Gs,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Rt=T.state.transmissionRenderTarget[Q.id],Wt=Q.viewport||lt;Rt.setSize(Wt.z*M.transmissionResolutionScale,Wt.w*M.transmissionResolutionScale);let Pt=M.getRenderTarget(),Bt=M.getActiveCubeFace(),$t=M.getActiveMipmapLevel();M.setRenderTarget(Rt),M.getClearColor(tt),yt=M.getClearAlpha(),yt<1&&M.setClearColor(16777215,.5),M.clear(),Dt&&Ht.render(it);let ee=M.toneMapping;M.toneMapping=Wn;let xe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),T.setupLightsView(Q),q===!0&&ot.setGlobalState(M.clippingPlanes,Q),uo(I,it,Q),ie.updateMultisampleRenderTarget(Rt),ie.updateRenderTargetMipmap(Rt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let pe=0,Xe=W.length;pe<Xe;pe++){let Ue=W[pe],{object:De,geometry:yn,material:Xt,group:In}=Ue;if(Xt.side===ve&&De.layers.test(Q.layers)){let Te=Xt.side;Xt.side=_n,Xt.needsUpdate=!0,yf(De,it,Q,yn,Xt,In),Xt.side=Te,Xt.needsUpdate=!0,qt=!0}}qt===!0&&(ie.updateMultisampleRenderTarget(Rt),ie.updateRenderTargetMipmap(Rt))}M.setRenderTarget(Pt,Bt,$t),M.setClearColor(tt,yt),xe!==void 0&&(Q.viewport=xe),M.toneMapping=ee}function uo(I,W,it){let Q=W.isScene===!0?W.overrideMaterial:null;for(let et=0,Rt=I.length;et<Rt;et++){let Wt=I[et],{object:Pt,geometry:Bt,group:$t}=Wt,ee=Wt.material;ee.allowOverride===!0&&Q!==null&&(ee=Q),Pt.layers.test(it.layers)&&yf(Pt,W,it,Bt,ee,$t)}}function yf(I,W,it,Q,et,Rt){P!==null&&et.isNodeMaterial&&P.setObject(I,et),I.onBeforeRender(M,W,it,Q,et,Rt),I.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),et.onBeforeRender(M,W,it,Q,I,Rt),et.transparent===!0&&et.side===ve&&et.forceSinglePass===!1?(et.side=_n,et.needsUpdate=!0,M.renderBufferDirect(it,W,Q,et,I,Rt),et.side=mi,et.needsUpdate=!0,M.renderBufferDirect(it,W,Q,et,I,Rt),et.side=ve):M.renderBufferDirect(it,W,Q,et,I,Rt),I.onAfterRender(M,W,it,Q,et,Rt)}function Mf(I){let W=0;for(let it of I)it.texture!==null&&W++;return W}function Xr(I,W,it){W.isScene!==!0&&(W=wt);let Q=Vt.get(I),et=T.state.lights,Rt=T.state.shadowsArray,Wt=et.state.version,Pt=ct.getParameters(I,et.state,Rt,W,it,T.state.lightProbeGridArray),Bt=ct.getProgramCacheKey(Pt),$t=Q.programs;Q.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;let ee=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Q.envMap=N.get(I.envMap||Q.environment,ee),Q.envMapRotation=Q.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,$t===void 0&&(I.addEventListener("dispose",ue),$t=new Map,Q.programs=$t,Q.programVariants=new Map);let xe=$t.get(Bt);if(xe!==void 0){if(Q.currentProgram===xe&&Q.lightsStateVersion===Wt)return Sf(I,Pt),xe}else Pt.uniforms=ct.getUniforms(I),P!==null&&I.isNodeMaterial&&P.build(I,it,Pt),I.onBeforeCompile(Pt,M),xe=ct.acquireProgram(Pt,Bt),$t.set(Bt,xe),Q.uniforms=Pt.uniforms;let qt=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(qt.clippingPlanes=ot.uniform),Sf(I,Pt),Q.needsLights=mm(I),Q.lightsStateVersion=Wt,Q.needsLights&&(qt.ambientLightColor.value=et.state.ambient,qt.sunLights.value=et.state.sun,qt.sunLightShadows.value=et.state.sunShadow,qt.directionalLights.value=et.state.directional,qt.directionalLightShadows.value=et.state.directionalShadow,qt.spotLights.value=et.state.spot,qt.spotLightShadows.value=et.state.spotShadow,qt.rectAreaLights.value=et.state.rectArea,qt.ltc_1.value=et.state.rectAreaLTC1,qt.ltc_2.value=et.state.rectAreaLTC2,qt.pointLights.value=et.state.point,qt.pointLightShadows.value=et.state.pointShadow,qt.hemisphereLights.value=et.state.hemi,qt.sunShadowMatrix.value=et.state.sunShadowMatrix,qt.sunShadowCascade.value=et.state.sunShadowCascade,qt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,qt.spotLightMatrix.value=et.state.spotLightMatrix,qt.spotLightMap.value=et.state.spotLightMap,qt.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=Mf(T.state.lightProbeGridArray),Q.currentProgram=xe,Q.uniformsList=null,xe}function fm(I,W,it,Q,et){let Rt=Vt.get(I),Wt=Rt.currentProgram.id+","+Q+","+et,Pt=Rt.programVariants.get(Wt);return Pt===void 0?(Pt=Xr(I,W,it),Rt.programVariants.set(Wt,Pt)):(Rt.currentProgram=Pt,Rt.uniformsList=null,Rt.outputColorSpace=Q,Rt.toneMapping=et),Pt}function bf(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=Pr.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function Sf(I,W){let it=Vt.get(I);it.outputColorSpace=W.outputColorSpace,it.batching=W.batching,it.batchingColor=W.batchingColor,it.instancing=W.instancing,it.instancingColor=W.instancingColor,it.instancingMorph=W.instancingMorph,it.skinning=W.skinning,it.morphTargets=W.morphTargets,it.morphNormals=W.morphNormals,it.morphColors=W.morphColors,it.morphTargetsCount=W.morphTargetsCount,it.numClippingPlanes=W.numClippingPlanes,it.numIntersection=W.numClipIntersection,it.vertexAlphas=W.vertexAlphas,it.vertexTangents=W.vertexTangents,it.toneMapping=W.toneMapping}function dm(I,W,it,Q,et){W.isScene!==!0&&(W=wt),ie.resetTextureUnits();let Rt=W.fog,Wt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,Pt=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:_e.workingColorSpace,Bt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,$t=N.get(Q.envMap||Wt,Bt),ee=Q.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,xe=!!it.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),qt=!!it.morphAttributes.position,pe=!!it.morphAttributes.normal,Xe=!!it.morphAttributes.color,Ue=Wn;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ue=M.toneMapping);let De=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,yn=De!==void 0?De.length:0,Xt=Vt.get(Q),In=T.state.lights;if(q===!0&&(H===!0||I!==Z)){let Oe=I===Z&&Q.id===k;ot.setState(Q,I,Oe)}let Te=!1,Rs=!1;Q.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==In.state.version||et.isBatchedMesh&&Xt.batching===!1||!et.isBatchedMesh&&Xt.batching===!0||et.isBatchedMesh&&Xt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Xt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Xt.instancing===!1||!et.isInstancedMesh&&Xt.instancing===!0||et.isSkinnedMesh&&Xt.skinning===!1||!et.isSkinnedMesh&&Xt.skinning===!0||et.isInstancedMesh&&Xt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Xt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Xt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Xt.instancingMorph===!1&&et.morphTexture!==null||Xt.envMap!==$t||Q.fog===!0&&Xt.fog!==Rt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ot.numPlanes||Xt.numIntersection!==ot.numIntersection)||Xt.vertexAlphas!==ee||Xt.vertexTangents!==xe||Xt.morphTargets!==qt||Xt.morphNormals!==pe||Xt.morphColors!==Xe||Xt.morphTargetsCount!==yn||Xt.numLightProbeGrids!==Mf(T.state.lightProbeGridArray)?Te=!0:(Xt.outputColorSpace!==Pt||Xt.toneMapping!==Ue)&&(Rs=!0):(Te=!0,Xt.__version=Q.version);let Mn=Xt.currentProgram;(Te===!0||Rs===!0)&&(Mn=Rs===!0?fm(Q,W,et,Pt,Ue):Xr(Q,W,et),P&&Q.isNodeMaterial&&P.onUpdateProgram(Q,Mn,Xt));let fo=!1,ss=!1,Ps=!1,Me=Mn.getUniforms(),hn=Xt.uniforms;if(bt.useProgram(Mn.program)&&(fo=!0,ss=!0,Ps=!0),Q.id!==k&&(k=Q.id,ss=!0),fo||Z!==I){bt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Me.setValue(B,"projectionMatrix",I.projectionMatrix),Me.setValue(B,"viewMatrix",I.matrixWorldInverse);let an=Me.map.cameraPosition;an!==void 0&&an.setValue(B,ft.setFromMatrixPosition(I.matrixWorld)),le.logarithmicDepthBuffer&&Me.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Me.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),Z!==I&&(Z=I,ss=!0,Ps=!0)}if(Xt.needsLights&&(In.state.sunShadowMap.length>0&&Me.setValue(B,"sunShadowMap",In.state.sunShadowMap,ie),In.state.directionalShadowMap.length>0&&Me.setValue(B,"directionalShadowMap",In.state.directionalShadowMap,ie),In.state.spotShadowMap.length>0&&Me.setValue(B,"spotShadowMap",In.state.spotShadowMap,ie),In.state.pointShadowMap.length>0&&Me.setValue(B,"pointShadowMap",In.state.pointShadowMap,ie)),et.isSkinnedMesh){Me.setOptional(B,et,"bindMatrix"),Me.setOptional(B,et,"bindMatrixInverse");let Oe=et.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Me.setValue(B,"boneTexture",Oe.boneTexture,ie))}et.isBatchedMesh&&(Me.setOptional(B,et,"batchingTexture"),Me.setValue(B,"batchingTexture",et._matricesTexture,ie),Me.setOptional(B,et,"batchingIdTexture"),Me.setValue(B,"batchingIdTexture",et._indirectTexture,ie),Me.setOptional(B,et,"batchingColorTexture"),et._colorsTexture!==null&&Me.setValue(B,"batchingColorTexture",et._colorsTexture,ie));let li=it.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&O.update(et,it,Mn),(ss||Xt.receiveShadow!==et.receiveShadow)&&(Xt.receiveShadow=et.receiveShadow,Me.setValue(B,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(hn.envMapIntensity.value=W.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Iv()),ss){if(Me.setValue(B,"toneMappingExposure",M.toneMappingExposure),Xt.needsLights&&pm(hn,Ps),Rt&&Q.fog===!0&&Tt.refreshFogUniforms(hn,Rt),Tt.refreshMaterialUniforms(hn,Q,mt,It,T.state.transmissionRenderTarget[I.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Oe=w,an=0;for(let yi of T.state.lightProbeGridArray)yi.texture!==null&&(Oe.textures[an]=yi.texture,Oe.min[an]=yi.boundingBox.min,Oe.max[an]=yi.boundingBox.max,Oe.resolution[an]=yi.resolution,Oe.intensity[an]=yi.intensity,an++);for(let yi in Oe)Oe[yi].length=an;hn.probesSH.value=Oe.textures,hn.probesMin.value=Oe.min,hn.probesMax.value=Oe.max,hn.probesResolution.value=Oe.resolution,hn.probesIntensity.value=Oe.intensity}Pr.upload(B,bf(Xt),hn,ie)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Pr.upload(B,bf(Xt),hn,ie),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Me.setValue(B,"center",et.center),Me.setValue(B,"modelViewMatrix",et.modelViewMatrix),Me.setValue(B,"normalMatrix",et.normalMatrix),Me.setValue(B,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let Oe=Q.uniformsGroups;for(let an=0,yi=Oe.length;an<yi;an++){let Tf=Oe[an];Nt.update(Tf,Mn),Nt.bind(Tf,Mn)}}return Mn}function pm(I,W){I.ambientLightColor.needsUpdate=W,I.sunLights.needsUpdate=W,I.sunLightShadows.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function mm(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(I,W,it){let Q=Vt.get(I);Q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Vt.get(I.texture).__webglTexture=W,Vt.get(I.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:it,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){let it=Vt.get(I);it.__webglFramebuffer=W,it.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,it=0){F=I,X=W,L=it;let Q=null,et=!1,Rt=!1;if(I){let Pt=Vt.get(I);if(Pt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(B.FRAMEBUFFER,Pt.__webglFramebuffer),lt.copy(I.viewport),ht.copy(I.scissor),gt=I.scissorTest,bt.viewport(lt),bt.scissor(ht),bt.setScissorTest(gt),k=-1;return}else if(Pt.__webglFramebuffer===void 0)ie.setupRenderTarget(I);else if(Pt.__hasExternalTextures)ie.rebindTextures(I,Vt.get(I.texture).__webglTexture,Vt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ee=I.depthTexture;if(Pt.__boundDepthTexture!==ee){if(ee!==null&&Vt.has(ee)&&(I.width!==ee.image.width||I.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(I)}}let Bt=I.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Rt=!0);let $t=Vt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($t[W])?Q=$t[W][it]:Q=$t[W],et=!0):I.samples>0&&ie.useMultisampledRTT(I)===!1?Q=Vt.get(I).__webglMultisampledFramebuffer:Array.isArray($t)?Q=$t[it]:Q=$t,lt.copy(I.viewport),ht.copy(I.scissor),gt=I.scissorTest}else lt.copy(J).multiplyScalar(mt).round(),ht.copy(V).multiplyScalar(mt).round(),gt=st;if(it!==0&&(Q=R),bt.bindFramebuffer(B.FRAMEBUFFER,Q)&&bt.drawBuffers(I,Q),bt.viewport(lt),bt.scissor(ht),bt.setScissorTest(gt),et){let Pt=Vt.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pt.__webglTexture,it)}else if(Rt){let Pt=W;for(let Bt=0;Bt<I.textures.length;Bt++){let $t=Vt.get(I.textures[Bt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Bt,$t.__webglTexture,it,Pt)}}else if(I!==null&&it!==0){let Pt=Vt.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pt.__webglTexture,it)}k=-1};function wf(I){let W=Vt.get(I);return(W.__readFormat!==I.format||W.__readType!==I.type)&&(W.__readFormat=I.format,W.__readType=I.type,W.__formatReadable=le.textureFormatReadable(I.format),W.__typeReadable=le.textureTypeReadable(I.type)),W}this.readRenderTargetPixels=function(I,W,it,Q,et,Rt,Wt,Pt=0){if(!(I&&I.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Wt!==void 0&&(Bt=Bt[Wt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let $t=bt.getBoundFramebuffer(B.READ_FRAMEBUFFER);bt.bindFramebuffer(B.READ_FRAMEBUFFER,Bt);try{let ee=I.textures[Pt],xe=ee.format,qt=ee.type;I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt);let pe=wf(ee);if(pe.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-Q&&it>=0&&it<=I.height-et&&B.readPixels(W,it,Q,et,St.convert(xe),St.convert(qt),Rt)}finally{bt.bindFramebuffer(B.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(I,W,it,Q,et,Rt,Wt,Pt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Wt!==void 0&&(Bt=Bt[Wt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(W>=0&&W<=I.width-Q&&it>=0&&it<=I.height-et){let $t=bt.getBoundFramebuffer(B.READ_FRAMEBUFFER);bt.bindFramebuffer(B.READ_FRAMEBUFFER,Bt);let ee=I.textures[Pt],xe=ee.format,qt=ee.type;I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt);let pe=wf(ee);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.bufferData(B.PIXEL_PACK_BUFFER,Rt.byteLength,B.STREAM_READ),B.readPixels(W,it,Q,et,St.convert(xe),St.convert(qt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(B.READ_FRAMEBUFFER,$t);let Ue=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Xd(B,Ue,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Rt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Xe),B.deleteSync(Ue),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,it=0){let Q=Math.pow(2,-it),et=Math.floor(I.image.width*Q),Rt=Math.floor(I.image.height*Q),Wt=W!==null?W.x:0,Pt=W!==null?W.y:0;ie.setTexture2D(I,0),bt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,it,0,0,Wt,Pt,et,Rt),bt.unbindTexture()},this.copyTextureToTexture=function(I,W,it=null,Q=null,et=0,Rt=0){let Wt,Pt,Bt,$t,ee,xe,qt,pe,Xe,Ue=I.isCompressedTexture?I.mipmaps[Rt]:I.image;if(it!==null)Wt=it.max.x-it.min.x,Pt=it.max.y-it.min.y,Bt=it.isBox3?it.max.z-it.min.z:1,$t=it.min.x,ee=it.min.y,xe=it.isBox3?it.min.z:0;else{let Me=Math.pow(2,-et);Wt=Math.floor(I.width*Me),Pt=Math.floor(I.height*Me),I.isDataArrayTexture?Bt=Ue.depth:I.isData3DTexture?Bt=Math.floor(Ue.depth*Me):Bt=1,$t=0,ee=0,xe=0}Q!==null?(qt=Q.x,pe=Q.y,Xe=Q.z):(qt=0,pe=0,Xe=0);let De=St.convert(W.format),yn=St.convert(W.type),Xt;W.isData3DTexture?(ie.setTexture3D(W,0),Xt=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ie.setTexture2DArray(W,0),Xt=B.TEXTURE_2D_ARRAY):(ie.setTexture2D(W,0),Xt=B.TEXTURE_2D),bt.activeTexture(B.TEXTURE0),bt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),bt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),bt.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let In=bt.getParameter(B.UNPACK_ROW_LENGTH),Te=bt.getParameter(B.UNPACK_IMAGE_HEIGHT),Rs=bt.getParameter(B.UNPACK_SKIP_PIXELS),Mn=bt.getParameter(B.UNPACK_SKIP_ROWS),fo=bt.getParameter(B.UNPACK_SKIP_IMAGES);bt.pixelStorei(B.UNPACK_ROW_LENGTH,Ue.width),bt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ue.height),bt.pixelStorei(B.UNPACK_SKIP_PIXELS,$t),bt.pixelStorei(B.UNPACK_SKIP_ROWS,ee),bt.pixelStorei(B.UNPACK_SKIP_IMAGES,xe);let ss=I.isDataArrayTexture||I.isData3DTexture,Ps=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){let Me=Vt.get(I),hn=Vt.get(W),li=Vt.get(Me.__renderTarget),Oe=Vt.get(hn.__renderTarget);bt.bindFramebuffer(B.READ_FRAMEBUFFER,li.__webglFramebuffer),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let an=0;an<Bt;an++)ss&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(I).__webglTexture,et,xe+an),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(W).__webglTexture,Rt,Xe+an)),B.blitFramebuffer($t,ee,$t+Wt,ee+Pt,qt,pe,qt+Wt,pe+Pt,B.DEPTH_BUFFER_BIT,B.NEAREST);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(et!==0||I.isRenderTargetTexture||Vt.has(I)){let Me=Vt.get(I),hn=Vt.get(W);bt.bindFramebuffer(B.READ_FRAMEBUFFER,D),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let li=0;li<Bt;li++)ss?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.__webglTexture,et,xe+li):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Me.__webglTexture,et),Ps?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,hn.__webglTexture,Rt,Xe+li):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,hn.__webglTexture,Rt),et!==0?B.blitFramebuffer($t,ee,$t+Wt,ee+Pt,qt,pe,qt+Wt,pe+Pt,B.COLOR_BUFFER_BIT,B.NEAREST):Ps?B.copyTexSubImage3D(Xt,Rt,qt,pe,Xe+li,$t,ee,Wt,Pt):B.copyTexSubImage2D(Xt,Rt,qt,pe,$t,ee,Wt,Pt);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ps?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(Xt,Rt,qt,pe,Xe,Wt,Pt,Bt,De,yn,Ue.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Xt,Rt,qt,pe,Xe,Ue.width,Ue.height,Bt,De,Ue.data):B.texSubImage3D(Xt,Rt,qt,pe,Xe,Wt,Pt,Bt,De,yn,Ue):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Rt,qt,pe,Wt,Pt,De,yn,Ue.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Rt,qt,pe,Ue.width,Ue.height,De,Ue.data):B.texSubImage2D(B.TEXTURE_2D,Rt,qt,pe,Wt,Pt,De,yn,Ue);bt.pixelStorei(B.UNPACK_ROW_LENGTH,In),bt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Te),bt.pixelStorei(B.UNPACK_SKIP_PIXELS,Rs),bt.pixelStorei(B.UNPACK_SKIP_ROWS,Mn),bt.pixelStorei(B.UNPACK_SKIP_IMAGES,fo),Rt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&B.generateMipmap(Xt),bt.unbindTexture()},this.initRenderTarget=function(I){Vt.get(I).__webglFramebuffer===void 0&&ie.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ie.setTextureCube(I,0):I.isData3DTexture?ie.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ie.setTexture2DArray(I,0):ie.setTexture2D(I,0),bt.unbindTexture()},this.resetState=function(){X=0,L=0,F=null,bt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var $a=[{id:"neon",name:"Metropol",info:"G\xFCn bat\u0131m\u0131nda \u015Fehir. T\xFCnel, geni\u015F bulvar, rampalar. Dengeli.",theme:"neon",shift:.045,P:[[-250,0,-205],[-60,0,-212],[130,0,-210],[270,2,-195],[345,6,-125],[320,10,-30],[215,12,12],[178,9,90],[250,5,165],[235,2,255],[110,0,280],[10,3,205],[-60,7,105],[-150,8,115],[-200,5,225],[-310,1,245],[-385,0,130],[-375,0,-90],[-335,0,-180]],w:[[0,11],[260,12.5],[360,11],[1560,11],[1650,13],[2120,13],[2210,11]],tunnel:[1890,2060],alt:{a:392,b:712,o:31,w:5.6,ease:88},ramps:[{s:205,l:17,d:-5.5,w:4,h:2.3},{s:548,l:15,d:31,w:4.2,h:2.3,alt:1},{s:1262,l:15,d:4.5,w:4.2,h:2.1},{s:1745,l:19,d:0,w:4.6,h:2.9}],solids:[{k:"blok",s:905,d:0,w:1.4,l:3.2},{k:"blok",s:1090,d:-6.6,w:1.4,l:3.2},{k:"varil",s:1480,d:3},{k:"varil",s:1484,d:-4}],hazards:[],rows:[120,330,820,985,1160,1400,1600,1850,2085,2290]},{id:"sahil",name:"Coastal Run",info:"A\xE7\u0131k havada sahil yolu. Uzun d\xFCzl\xFCkler, k\xF6pr\xFCler. Y\u0131k\u0131k k\xF6pr\xFC kestirme ama riskli.",theme:"sahil",shift:.03,P:[[-430,4,-250],[-200,4,-262],[60,4,-258],[300,5,-250],[440,8,-190],[470,14,-60],[410,20,50],[300,24,85],[215,21,160],[250,14,260],[170,9,335],[20,7,330],[-120,8,262],[-190,12,150],[-290,14,95],[-400,11,150],[-500,7,120],[-545,5,0],[-530,4,-150]],w:[[0,12.5],[640,12.5],[760,10],[1160,10],[1300,12],[1800,12],[1900,10.5],[2400,10.5],[2520,12.5]],bridges:[[300,560],[1470,1700]],alt:{a:1890,b:2215,o:-36,w:6,ease:92,gap:[2052,2102]},ramps:[{s:2033,l:19,d:-36,w:5.6,h:1.9,alt:1},{s:455,l:19,d:6.5,w:4.6,h:2.8},{s:1610,l:18,d:-5,w:4.6,h:2.7}],solids:[{k:"blok",s:880,d:5.2,w:1.3,l:3},{k:"blok",s:1250,d:-4,w:1.3,l:3}],hazards:[{k:"yag",s:1075,d:-3.5,r:4},{k:"yag",s:2440,d:4,r:4.2}],rows:[140,360,700,960,1330,1520,1800,1985,2330,2560]},{id:"sanayi",name:"Industrial Zone",info:"Kapal\u0131 havada liman ve fabrikalar. Dar ge\xE7itler, alevler, variller. Kestirme \xE7ok, hata affetmez.",theme:"sanayi",shift:.04,P:[[-190,0,-190],[-40,0,-196],[110,0,-190],[205,1,-150],[222,3,-55],[150,5,5],[60,5,20],[25,4,90],[95,2,140],[205,1,165],[215,0,255],[110,0,295],[-30,0,285],[-115,2,225],[-130,4,130],[-205,4,75],[-300,2,95],[-355,0,20],[-335,0,-95],[-280,0,-170]],w:[[0,10.5],[210,10.5],[290,9],[520,9],[600,10],[700,8.2],[830,8.2],[920,10],[1180,10],[1260,9.2],[1420,9.2],[1500,9.6],[1750,10.5]],alt:{a:948,b:1238,o:28,w:5.4,ease:76},ramps:[{s:150,l:15,d:5,w:3.8,h:2.2},{s:1085,l:15,d:28,w:4.4,h:2.3,alt:1},{s:1585,l:17,d:-4,w:4.2,h:2.6}],solids:[{k:"konteyner",s:372,d:-5.4,w:1.4,l:6.2},{k:"konteyner",s:462,d:5.4,w:1.4,l:6.2},{k:"konteyner",s:1375,d:-5.4,w:1.4,l:6.2},{k:"varil",s:655,d:3},{k:"varil",s:660,d:-3.6},{k:"varil",s:1010,d:0},{k:"varil",s:1160,d:-5},{k:"varil",s:1164,d:5},{k:"varil",s:1700,d:0},{k:"varil",s:1703,d:4.5},{k:"blok",s:1505,d:3.5,w:1.4,l:3}],hazards:[{k:"alev",s:765,d:-3.6,r:3.1,t:0},{k:"alev",s:800,d:3.6,r:3.1,t:2.1},{k:"alev",s:1120,d:3.5,r:3.6,t:1},{k:"yag",s:565,d:-2.5,r:3.8},{k:"yag",s:1460,d:2.5,r:3.6}],rows:[105,300,540,720,880,1055,1290,1440,1650,1790]}],kt=null,Re=0,ce=0,Se=2,ke,Dn,ze,fn,dn,nn,wc,Ae,Nn,Lu=-1,bs=s=>(s%ce+ce)%ce,Lv=(s,t)=>{if(t<s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<s[e][0]){let n=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return s[e-1][1]+(s[e][1]-s[e-1][1])*n*n*(3-2*n)}return s[s.length-1][1]},Lp=s=>(s=s<0?0:s>1?1:s,s*s*s*(s*(s*6-15)+10)),Ke=s=>{let t=kt.alt;return!t||s<t.a||s>t.b?NaN:t.o*Lp((s-t.a)/t.ease)*Lp((t.b-s)/t.ease)};function ja(s){if(s=$a[s]?s:0,s===Lu)return kt;Lu=s,kt=$a[s];let t=new vr(kt.P.map(i=>new G(i[0],i[1],i[2])),!0,"centripetal");t.arcLengthDivisions=4e3,Re=t.getLength(),ce=Math.floor(Re/2),Se=Re/ce;let e=()=>new Float32Array(ce);ke=e(),Dn=e(),ze=e(),fn=e(),dn=e(),nn=e(),wc=e(),Ae=e(),Nn=e();for(let i=0;i<ce;i++){let r=t.getPointAt((i/ce+kt.shift)%1);ke[i]=r.x,Dn[i]=r.y,ze[i]=r.z}for(let i=0;i<ce;i++){let r=bs(i-1),a=bs(i+1),o=ke[a]-ke[r],l=ze[a]-ze[r],c=Math.hypot(o,l);fn[i]=o/c,dn[i]=l/c,wc[i]=(Dn[a]-Dn[r])/(2*Se),Ae[i]=Lv(kt.w,i*Se),Nn[i]=Ke(i*Se)}let n=e();for(let i=0;i<ce;i++){let r=bs(i-2),a=bs(i+2);n[i]=(fn[r]*dn[a]-dn[r]*fn[a])/(4*Se)}for(let i=0;i<ce;i++){let r=0;for(let a=-4;a<=4;a++)r+=n[bs(i+a)];nn[i]=r/9}return kt}var Dp=()=>Lu,we=s=>Math.floor(sn(s)/Se)%ce,sn=s=>(s%Re+Re)%Re;function _i(s,t,e){e=e||{};let n=sn(s)/Se,i=Math.floor(n)%ce,r=n-Math.floor(n),a=Ae[i]+(Ae[(i+1)%ce]-Ae[i])*r,o=Ke(sn(s));if(e.lo=-a,e.hi=a,e.alt=0,e.split=!1,o===o){let l=kt.alt.w,c=o-l,f=o+l;if(c<=a&&f>=-a)e.lo=Math.min(-a,c),e.hi=Math.max(a,f);else{e.split=!0;let h=o>0?(a+c)/2:(-a+f)/2;(o>0?t>h:t<h)&&(e.lo=c,e.hi=f,e.alt=1)}}return e}var Dv=(s,t,e)=>{let n=sn(t-s.s);return n<=s.l&&Math.abs(e-s.d)<=s.w?n/s.l:-1};function Ss(s,t,e){for(let i of kt.ramps){let r=Dv(i,s,t);if(r>=0)return e+i.h*r*r*(1.55-.55*r)}let n=kt.alt&&kt.alt.gap;return n&&s>n[0]&&s<n[1]&&_i(s,t).alt?e-60:e}function Zt(s,t,e){e=e||{},s=sn(s);let n=s/Se,i=Math.floor(n)%ce,r=(i+1)%ce,a=n-Math.floor(n),o=ke[i]+(ke[r]-ke[i])*a,l=ze[i]+(ze[r]-ze[i])*a,c=fn[i]+(fn[r]-fn[i])*a,f=dn[i]+(dn[r]-dn[i])*a,h=Math.hypot(c,f);return c/=h,f/=h,e.y=Dn[i]+(Dn[r]-Dn[i])*a,e.tx=c,e.tz=f,e.x=o-f*(t||0),e.z=l+c*(t||0),e.h=Math.atan2(c,f),e.k=nn[i],e.sl=wc[i],e}function Qa(s,t,e,n){let i=0,r=1e18;if(e<0)for(let S=0;S<ce;S++){let w=(ke[S]-s)**2+(ze[S]-t)**2;w<r&&(r=w,i=S)}else for(let S=-16;S<=16;S++){let w=bs(e+S),C=(ke[w]-s)**2+(ze[w]-t)**2;C<r&&(r=C,i=w)}let a=s-ke[i],o=t-ze[i],l=a*fn[i]+o*dn[i],c=-a*dn[i]+o*fn[i],f=1/Math.max(.3,1-nn[i]*c),h=l*f;n.i=i,n.s=sn(i*Se+h);let u=h>0?bs(i+1):bs(i-1),d=Math.min(1,Math.abs(h)/Se),p=fn[i]+(fn[u]-fn[i])*d,v=dn[i]+(dn[u]-dn[i])*d,g=Math.hypot(p,v);p/=g,v/=g;let x=ke[i]+(ke[u]-ke[i])*d,_=ze[i]+(ze[u]-ze[i])*d;return n.d=-(s-x)*v+(t-_)*p,n.y=Dn[i]+(Dn[u]-Dn[i])*d,n.tx=p,n.tz=v,n.k=nn[i],n.sl=wc[i],n}function En(s,t){let e=1e18,n=0;for(let r=0;r<ce;r+=2){let a=(ke[r]-s)**2+(ze[r]-t)**2;a<e&&(e=a,n=r)}let i=Math.sqrt(e)-Ae[n];if(kt.alt)for(let r=Math.floor(kt.alt.a/Se);r<kt.alt.b/Se;r+=2){let a=Nn[r];if(a!==a)continue;let o=Math.hypot(ke[r]-dn[r]*a-s,ze[r]+fn[r]*a-t)-kt.alt.w;o<i&&(i=o)}return i}ja(0);var We=[{id:"kor",name:"Kor GT",tag:"Dengeli",top:63,acc:25,grip:49,mass:1,hp:100,turn:9,dr:1,xp:0},{id:"boz",name:"Bozk\u0131r V8",tag:"H\u0131zl\u0131 kalk\u0131\u015F",top:62.5,acc:30,grip:44,mass:1.2,hp:110,turn:7.6,dr:1.25,xp:0},{id:"kale",name:"Kale 4x4",tag:"Dayan\u0131kl\u0131",top:61,acc:25,grip:55,mass:1.6,hp:145,turn:7.2,dr:.85,xp:0},{id:"sim",name:"Simge R",tag:"H\u0131zl\u0131 ve k\u0131r\u0131lgan",top:65.5,acc:24,grip:50,mass:.85,hp:82,turn:10,dr:.9,xp:0},{id:"cita",name:"\xC7\u0131ta RS",tag:"Viraj ustas\u0131",top:61,acc:29,grip:55,mass:.8,hp:88,turn:11.5,dr:1,xp:2500},{id:"tul",name:"Tulpar",tag:"Drift ustas\u0131",top:63.5,acc:26,grip:46,mass:1,hp:98,turn:9.6,dr:1.6,xp:6e3},{id:"bal",name:"Balaban",tag:"Tank gibi",top:61.5,acc:23,grip:44,mass:2,hp:180,turn:6.6,dr:.75,xp:11e3},{id:"met",name:"Meteor LM",tag:"En h\u0131zl\u0131",top:67,acc:23.5,grip:52,mass:.75,hp:70,turn:10.5,dr:.8,xp:18e3}],qn={gudum:{name:"G\xFCd\xFCm",col:"#f2503f"},dalga:{name:"Dalga",col:"#a878e8"},atis:{name:"At\u0131\u015F",col:"#f0a83c"},simsek:{name:"\u015Eim\u015Fek",col:"#4f9be8"},mayin:{name:"May\u0131n",col:"#e85fae"},nitro:{name:"Nitro",col:"#5fd487"},kalkan:{name:"Kalkan",col:"#6fd3e6"},tamir:{name:"Tamir",col:"#f3f6ff"}},Nr=Object.keys(qn),pn=["#a3161c","#12427e","#c98a12","#1f5b3a","#d5d8da","#b8450f","#3f2c66","#15606b","#7d7f83","#6d7a1f","#16181c","#7a5230"],Fp=["Be\u015F kol","Tel","Disk","Y\u0131ld\u0131z"],no=[["Kapal\u0131",null],["Ara\xE7 rengi","oto"],["Buz","#5fe6ff"],["K\u0131rm\u0131z\u0131","#ff3a2a"],["Ye\u015Fil","#7fe04a"],["Turuncu","#ff8a2a"],["Mor","#8f6bff"]],Op=["D\xFCz","Yar\u0131\u015F \u015Feridi","\u0130ki renk","\xC7apraz","Petek","Y\u0131rt\u0131k"],Ac=[["Ye\u015Fil","#46ff86"],["Mavi","#3da2ff"],["Alev","#ff8a2a"],["Pembe","#ff4fc0"]],Nv=["Poyraz","\u015Eahin","Lodos","Tufan","Bora","Kaya","Demir","Ate\u015F","Y\u0131ld\u0131z","Karan","Efe","Alaz"],Np=["gudum","gudum","gudum","atis","atis","atis","dalga","dalga","mayin","mayin","mayin","nitro","nitro","kalkan","kalkan","tamir","tamir","simsek"],Cn=(s,t,e)=>s<t?t:s>e?e:s,to=(s,t)=>s+Math.random()*(t-s),rn=(s,t)=>{let e=sn(s-t);return e>Re/2?e-Re:e},Tc=s=>Math.atan2(Math.sin(s),Math.cos(s)),Bp=()=>Np[Math.random()*Np.length|0],Du=27;function Uv(){let s=[],t=(e,n,i)=>{let r=Zt(e,n);s.push({s:e,d:n,x:r.x,y:r.y+(i||0),z:r.z,type:Bp(),cd:0})};for(let e of kt.rows){let n=Ae[we(e)]-3.6,i=Ke(e);for(let r=0;r<4;r++)t(e,-n+r*n*2/3);i===i&&Math.abs(i)>16&&t(e,i)}for(let e of kt.ramps)t(sn(e.s+e.l+16),e.alt?Ke(sn(e.s+e.l+16)):e.d,3.6);return s}var Up={kolay:{corner:.74,cap:.87,react:.34,noise:2.2,fire:2.8,boost:.25,drift:0,alt:.15,dodge:.12,smart:.3},orta:{corner:.88,cap:.955,react:.18,noise:.8,fire:1.4,boost:.7,drift:.35,alt:.4,dodge:.5,smart:.7},zor:{corner:.94,cap:1.01,react:.09,noise:.2,fire:.6,boost:1,drift:.6,alt:.6,dodge:.85,smart:1}},eo=class{constructor(t,{bots:e=8,diff:n="orta",laps:i=3,track:r=0}={}){ja(r),this.track=r,this.laps=i,this.diff=Up[n]||Up.orta,this.t=-4.2,this.over=!1,this.ev=[],this.shots=[],this.mines=[],this.domes=[],this.waves=[],this.nid=1,this.cars=[],this.firstDone=0,this.stat={};let a=new Set(t.map(h=>h.col)),o=pn.map((h,u)=>u).filter(h=>!a.has(h)),l=[...Nv].sort(()=>Math.random()-.5),c=h=>Math.random()*h|0,f=[];for(let h=0;h<e;h++)f.push({id:"b"+h,name:l[h%12],car:c(8),col:o.length?o.splice(c(o.length),1)[0]:h%12,rim:c(4),neon:0,kap:Math.random()<.55?0:c(6),nit:c(4),bot:!0});if([...f,...t].forEach((h,u)=>{let d=We[h.car]||We[0],p=Re-10-u*7,v=u%2?4.2:-4.2,g=Zt(p,v);this.cars.push({n:u,id:h.id,name:h.name,car:h.car,col:h.col,rim:h.rim|0,neon:h.neon|0,kap:h.kap|0,nit:h.nit|0,bot:!!h.bot,human:!h.bot,spec:d,x:g.x,y:g.y,z:g.z,ry:g.y,h:g.h,v:0,vl:0,yaw:0,s:p,d:v,i:-1,lap:-1,hp:d.hp,slots:[],in:{st:0,g:0,b:0,n:0},nitro:0,shield:0,shHp:0,shock:0,spin:0,dead:0,ghost:0,air:!1,airT:0,vy:0,sus:0,susV:0,pitch:0,roll:0,stuck:0,done:0,pos:u+1,wrecks:0,kills:0,lapT:0,best:0,warn:0,warnD:0,lastHit:null,boost:25,bo:!1,drift:0,dd:0,dT:0,dP:0,oil:0,cd:0,lockT:0,lock:-1,mineD:99,pts:0,rel:{},hz:0,tg:v,tgT:0,fireT:to(2,6),jink:0,sti:0,seen:{},alt:!1,altL:-9,skill:to(.985,1.015),st:{nm:0,air:0,drift:0,hits:0}})}),this.pads=Uv(),this.solids=kt.solids.map(h=>{let u=Zt(h.s,h.d);return{...h,x:u.x,y:u.y,z:u.z,h:u.h,off:0}}),this.hz=kt.hazards.map(h=>{let u=Zt(h.s,h.d);return{...h,x:u.x,y:u.y,z:u.z,on:h.k!=="alev"}}),this.KA=new Float32Array(ce),kt.alt)for(let h=Math.floor(kt.alt.a/Se)+4;h<kt.alt.b/Se-4;h++){let u=g=>Zt(h*Se+g,Ke(h*Se+g)||0),d=u(-6),p=u(0),v=u(6);this.KA[h]=-Tc(Math.atan2(v.x-p.x,v.z-p.z)-Math.atan2(p.x-d.x,p.z-d.z))/Math.max(3,(Math.hypot(v.x-p.x,v.z-p.z)+Math.hypot(p.x-d.x,p.z-d.z))/2)}this.rank()}prog(t){return t.lap*Re+t.s}car(t){return this.cars.find(e=>e.id===t)}emit(t,e){this.ev.push(Object.assign({t},e))}gain(t,e,n){t.done||(t.boost=Math.min(100,t.boost+e),t.pts+=n|0)}rank(){let t=[...this.cars].sort((e,n)=>e.done&&n.done?e.done-n.done:e.done?-1:n.done?1:this.prog(n)-this.prog(e));t.forEach((e,n)=>e.pos=n+1),this.order=t}cycle(t){t.slots.length>1&&(t.slots.push(t.slots.shift()),t.lockT=0,this.emit("cyc",{c:t.n}))}hurt(t,e,n,i,r){if(t.dead||t.ghost>0||t.done||t.shield>0&&(t.shHp-=e,this.t-(t.blk||-9)>.12&&this.emit("block",{c:t.n,x:t.x,y:t.y,z:t.z}),t.blk=this.t,t.shHp>0||(t.shield=0,e=-t.shHp,this.emit("sbreak",{c:t.n,x:t.x,y:t.y,z:t.z}),e<3)))return!1;t.hp-=e,n&&(t.lastHit=n);let a=r||"carpma",o=this.stat[a]=this.stat[a]||{n:0,d:0,k:0};return o.n++,o.d+=e,this.emit("hit",{c:t.n,x:t.x,y:t.y+1,z:t.z,p:i||1,o:n&&n!==t?n.n:-1}),n&&n!==t&&(n.st.hits++,this.gain(n,3,Math.round(e)*2)),t.hp<=0&&(t.hp=0,o.k++,this.wreck(t,n)),!0}wreck(t,e){t.dead=2.3,t.wrecks++,t.v*=.3,t.nitro=0,t.shield=0,t.drift=0,t.bo=!1,this.emit("boom",{c:t.n,x:t.x,y:t.y+1,z:t.z}),e&&e!==t&&(e.kills++,this.gain(e,20,300),this.emit("kill",{c:e.n,o:t.n}))}blast(t,e,n,i,r,a,o,l){for(let c of this.cars){if(c.dead||Math.abs(c.y-e)>4)continue;let f=c.x-t,h=c.z-n,u=Math.hypot(f,h);if(u>i)continue;let d=1-.6*u/i;this.hurt(c,r*d,a===c?null:a,1.6*d,o)&&!c.dead&&(this.shove(c,f/(u||1),h/(u||1),l*d/c.spec.mass),c.v*=1-.4*d,c.spin=Math.max(c.spin,.75*d),c.yaw+=(Math.random()<.5?2.6:-2.6)*d,!c.air&&d>.5&&(c.air=!0,c.airT=0,c.hop=1,c.vy=5.5*d/Math.sqrt(c.spec.mass),c.y+=.05))}for(let c of this.solids)c.k==="varil"&&!c.off&&Math.hypot(c.x-t,c.z-n)<i+1.8&&this.barrel(c,a)}barrel(t,e){t.off||(t.off=14,this.emit("burst",{x:t.x,y:t.y+1,z:t.z,k:"varil"}),this.blast(t.x,t.y,t.z,7.5,26,e,"varil",16))}use(t,e){if(this.t<0||t.dead||t.done||t.cd>0||!t.slots.length)return!1;let n=t.slots[0],i=Math.sin(t.h),r=Math.cos(t.h),a=n.t,o=!1;if(t.cd=a==="atis"?.17:.32,a==="gudum"){let l=null;if(!e)t.lock>=0&&t.lockT>.5&&(l=this.cars[t.lock]);else{let c=110;for(let f of this.cars){if(f===t||f.dead||f.done)continue;let h=rn(t.s,f.s);h>2&&h<c&&(c=h,l=f)}}this.shots.push({id:this.nid++,k:a,own:t,tgt:l,dir:e?-1:1,s:sn(t.s+(e?-3:3)),d:t.d,vd:0,sp:e?48:Math.max(86,t.v+30),life:e?3:5,x:t.x,y:t.y+1,z:t.z})}else if(a==="atis"){let l=e?-1:1;this.shots.push({id:this.nid++,k:a,own:t,x:t.x+i*3*l,y:t.y+.8,z:t.z+r*3*l,vx:i*(l*115+t.v*.6),vz:r*(l*115+t.v*.6),i:t.i,life:1.5}),n.n--,o=n.n>0}else if(a==="dalga")this.waves.push({c:t,r:1,hit:new Set([t])}),this.emit("wave",{c:t.n,x:t.x,y:t.y,z:t.z});else if(a==="simsek"){let l=new Set,c=this.order.find(d=>!d.done&&d!==t)||t,f=this.prog(c)>this.prog(t)?sn(c.s+64+c.v*.75):sn(t.s-26),h=Ae[we(f)];[-.62,0,.62].forEach((d,p)=>{let v=sn(f+(p%2?15:0)),g=Zt(v,d*h);this.domes.push({id:this.nid++,own:t,s:v,d:d*h,x:g.x,y:g.y,z:g.z,life:4.6,arm:.65,hit:l})});let u=Zt(f,0);this.emit("storm",{c:t.n,x:u.x,y:u.y,z:u.z})}else if(a==="mayin"){let l=sn(t.s+(e?-5.5:46)),c=_i(l,t.d),f=Cn(t.d,c.lo+1.5,c.hi-1.5),h=Zt(l,f);this.mines.push({id:this.nid++,own:t,s:l,d:f,x:h.x,y:h.y,z:h.z,life:40,arm:.45}),this.mines.length>24&&this.mines.shift()}else a==="nitro"?(t.nitro=2,t.v+=9):a==="kalkan"?(t.shield=6.5,t.shHp=60):a==="tamir"&&(t.hp=Math.min(t.spec.hp,t.hp+t.spec.hp*.55),t.shock=0);return this.emit("use",{c:t.n,k:a,x:t.x,y:t.y,z:t.z,b:e?1:0}),o||(t.slots.shift(),t.lockT=0),!0}shove(t,e,n,i){let r=Math.sin(t.h),a=Math.cos(t.h);t.v+=(e*r+n*a)*i,t.vl+=(-e*a+n*r)*i}bot(t,e){let n=t.in,i=this.diff,r=t.spec,a=kt.alt;t.tgT-=e,t.jink-=e,a&&t.altL!==t.lap&&rn(a.a,t.s)<45&&rn(a.a,t.s)>0&&(t.altL=t.lap,t.alt=Math.random()<i.alt*(a.gap?t.hp>r.hp*.35?.8:.4:1)),a&&(t.s>a.b||t.s<a.a-60)&&(t.alt=!1);let o=11+t.v*.42,l=sn(t.s+o),c=_=>{let S=Ke(_);if(t.alt&&S===S)return S;let w=Ae[we(_)]-2.2;return Cn(nn[we(_+22)]*270,-w,w)};if(t.tgT<=0){t.tgT=i.react*to(.8,1.3);let _=_i(l,t.alt?Ke(l)||t.d:Cn(t.d,-Ae[we(l)],Ae[we(l)])),S=_.lo+1.7,w=_.hi-1.7,C=c(l),T=1e9,m=t.tg;for(let b=0;b<=10;b++){let M=S+(w-S)*b/10,A=Math.abs(M-C)*(t.alt?.9:.24)+Math.abs(M-t.d)*.16;for(let P of this.solids){if(P.off)continue;let R=rn(P.s,t.s);R>-2&&R<100&&Math.abs(M-P.d)<(P.w||1)+1.9&&(A+=(P.k==="varil"?16:44)*(1.05-R/110))}for(let P of this.hz){let R=rn(P.s,t.s);R>0&&R<75&&Math.abs(M-P.d)<P.r+.8&&(A+=(P.k==="alev"?11:6)*i.smart)}for(let P of this.mines){let R=rn(P.s,t.s);R>0&&R<70&&Math.abs(M-P.d)<3.6&&this.see(t,P)&&(A+=18)}for(let P of this.domes){let R=rn(P.s,t.s);R>0&&R<95&&P.own!==t&&Math.abs(M-P.d)<5.2&&this.see(t,P)&&(A+=20)}for(let P of kt.ramps){let R=rn(P.s+P.l,t.s);if(R>0&&R<90&&!P.alt){let D=Math.abs(M-P.d);D>P.w-1.3&&D<P.w+1.5?A+=9:D<P.w-1.3&&(A-=2.2*i.smart)}}for(let P of this.cars){if(P===t||P.dead||Math.abs(P.d-t.d)>14)continue;let R=rn(P.s,t.s);R>2&&R<20?Math.abs(M-P.d)<2.5&&(A+=P.v<t.v+2?10*(1-R/24):-1.2*i.smart):Math.abs(R)<4.5&&(P.d-t.d)*(M-P.d)>0&&(A+=7)}if(t.slots.length<3)for(let P of this.pads){if(P.cd>0||P.y-Zt(P.s,0).y>2)continue;let R=rn(P.s,t.s);R>9&&R<105&&Math.abs(M-P.d)<1.4&&(A-=5.5*(1.1-R/120))}A<T&&(T=A,m=M)}t.tg=m+to(-1,1)*i.noise;let y=this.shots.find(b=>b.tgt===t&&Math.abs(rn(b.s,t.s))<30);y&&!t.seen["s"+y.id]&&(t.seen["s"+y.id]=1,Math.random()<i.dodge&&!this.useKind(t,["kalkan","dalga"])&&(t.jink=.62,t.jd=t.d>0?-1:1))}let f=_i(l,t.alt&&Ke(l)||t.tg),h=Cn(t.alt&&Ke(l)===Ke(l)?Ke(l)+Cn(t.tg-Ke(l),-2,2):t.tg,f.lo+1.4,f.hi-1.4),u=Zt(l,h),d=Tc(Math.atan2(u.x-t.x,u.z-t.z)-t.h);n.st=Cn(-d*3.3,-1,1),t.jink>0&&(n.st=t.jd);let p=r.top*i.cap*t.skill+(t.bo||t.nitro>0?30:0),v=r.grip*i.corner;for(let _=0;_<110;_+=8){let S=sn(t.s+_),w=we(S),C=Math.abs(t.alt&&Ke(S)===Ke(S)?this.KA[w]:nn[w]);C>.002&&(p=Math.min(p,Math.sqrt(v/C+48*_)))}t.alt&&a&&a.gap&&rn(a.gap[0],t.s)>0&&rn(a.gap[0],t.s)<75&&(p=99);let g=Math.abs(nn[we(t.s+12)]);n.g=t.v<p?1:0,n.b=t.v>p+4?1:0,t.bdr=!1,g>.0135&&t.v>36&&i.drift&&!t.alt&&(t.wd!==we(t.s/60)&&(t.wd=we(t.s/60),t.wdr=Math.random()<i.drift),t.wdr&&Math.abs(n.st)>.45&&n.st*nn[we(t.s+12)]>0&&(n.b=1,n.g=1,t.bdr=!0));let x=!0;for(let _=0;_<100;_+=14)Math.abs(nn[we(t.s+_)])>.0065&&(x=!1);n.n=t.boost>(t.bo?2:40)&&(x||t.alt&&a.gap&&t.s<a.gap[0]&&t.s>a.gap[0]-90&&t.v<50)&&!t.air&&Math.sin(this.t*.2+t.n*2.1)<i.boost*2-1?1:0,t.fireT-=e,t.fireT<=0&&t.slots.length&&this.t>3.5&&(t.fireT=to(.7,1.3)*i.fire,this.botFire(t))}see(t,e){let n="o"+e.id;return t.seen[n]===void 0&&(t.seen[n]=Math.random()<.25+.75*this.diff.dodge),t.seen[n]}useKind(t,e){for(let n=0;n<t.slots.length;n++)if(e.includes(t.slots[n].t)){for(;!e.includes(t.slots[0].t);)t.slots.push(t.slots.shift());return this.use(t)}return!1}botFire(t){let e=this.diff,n=999,i=999,r=0,a=!1,o=!1;for(let f of this.cars){if(f===t||f.dead||f.done||f.ghost>0)continue;let h=rn(f.s,t.s),u=Math.hypot(f.x-t.x,f.z-t.z);h>0?n=Math.min(n,h):(i=Math.min(i,-h),-h<40&&Math.abs(f.d-t.d)<2.6&&(o=!0)),u<13&&r++,h>4&&h<62&&Math.abs(Tc(Math.atan2(f.x-t.x,f.z-t.z)-t.h))*u<(e.smart>.6?1.7:3)&&(a=!0)}let l=this.shots.some(f=>f.tgt===t),c=t.slots.length;for(let f=0;f<c;f++){let h=t.slots[0].t,u=!1,d=!1;if(h==="gudum")if(n<170){if(t.lockT>.55||e.smart<.5&&n<70)u=!0;else if(n<150&&t.lock>=0){t.fireT=.2;return}}else i<60&&(u=!0,d=!0);else h==="atis"?a?(u=!0,t.fireT=.2):o&&i<30&&e.smart>.6?(u=d=!0,t.fireT=.25):n<70&&e.smart>.6&&(t.fireT=Math.min(t.fireT,.15)):h==="dalga"?u=r>(e.smart>.8&&c<3?1:0)||l:h==="mayin"?(u=i<(o?55:28),d=!0):h==="nitro"?u=Math.abs(nn[we(t.s+20)])<.005&&Math.abs(nn[we(t.s+70)])<.009&&!t.air:h==="kalkan"?u=l||e.smart>.6&&r>2:h==="tamir"?u=t.hp<t.spec.hp*(e.smart>.6?.5:.75):h==="simsek"&&(u=t.pos>1||i<50);if(u){this.use(t,d);return}c>1&&t.slots.push(t.slots.shift())}c===3&&Math.random()<.18*(1.4-e.smart)&&this.use(t,t.slots[0].t==="mayin")}move(t,e,n){let i=t.spec,r=t.in,a=t.oil>0;{let D=r.st,U=D-t.sti,X=D*t.sti<0?15:Math.abs(D)<Math.abs(t.sti)?11:7.5-Math.max(0,t.v)*.035;t.sti+=Cn(U,-X*e,X*e)}let o=t.sti,l=i.top;t.done&&(l*=.6),t.shock>0&&(l*=.5),t.slip=0;for(let D of this.cars)if(D!==t&&!D.dead){let U=rn(D.s,t.s);U>4&&U<26&&Math.abs(D.d-t.d)<1.9&&(t.slip=1)}t.slip&&(l*=1.04,t.boost=Math.min(100,t.boost+4*e)),t.bo=!!r.n&&t.boost>0&&t.v>4&&!t.done&&t.shock<=0,t.bo&&(t.boost=Math.max(0,t.boost-27*e),l*=1.17),t.nitro>0&&(l*=1.33);let c=t.spin>0?.3:1,f=Math.abs(t.v),h=t.nitro>0||t.bo?1:r.g*c,u=r.b&&Math.abs(r.st)>.25&&t.v>17&&!t.air&&t.spin<=0&&!(t.bot||t.away||t.done)||t.bdr&&r.b&&t.v>17&&!t.air&&t.spin<=0&&Math.abs(r.st)>.25;if(!t.dd&&u&&(t.dd=Math.sign(r.st),t.dT=0,t.dP=0),t.dd&&(!r.b||t.v<13||t.spin>0||t.air&&t.airT>.25)){if(t.dT>.5){let D=Math.round(t.dP*4);this.gain(t,0,D),t.st.drift+=t.dT,t.v+=Math.min(5,Math.abs(t.vl)*.35),this.emit("drift",{c:t.n,n:D})}t.dd=0}t.drift+=((t.dd?1:0)-t.drift)*Math.min(1,e*8);let d=Math.atan2(t.vl,Math.max(6,f));if(t.dd&&!t.air){t.dT+=e;let D=Math.min(1,Math.abs(d)/.34)*Math.min(1.1,t.v/50)*i.dr;t.dP+=D*25*e,t.boost=Math.min(100,t.boost+D*25*e);let U=t.dT>2?2:t.dT>.9?1:0;U>(t.dK||0)&&this.emit("dtier",{c:t.n,n:U}),t.dK=U}else t.dK=0;t.air?(t.nitro>0||t.bo)&&(t.v+=4*e):(h>0&&t.v<l&&(t.v+=i.acc*(t.nitro>0?1.7:t.bo?1.45:1)*h*(t.dd?.75:1)*Math.max(.05,1-Math.pow(Math.max(0,t.v)/l,2.2))*e),r.b&&!t.dd?t.v-=(t.v>0?44:17)*(a?.35:1)*e:t.dd?t.v-=5.5*e:!r.g&&!t.bo&&(t.v-=7*e),t.v-=Math.sign(t.v)*Math.abs(t.vl)*.22*e),t.v>l&&(t.v-=(t.v-l)*1.5*e),t.v=Math.max(r.b&&!r.g?-13:t.v<0?Math.min(0,t.v+22*e):0,t.v);let p=Math.min(1.9*Math.min(1,f/9),i.grip*(a?.42:1)/Math.max(f,6)),v=o*p*c*(t.v<0?-1:1);if(t.human&&!t.away&&!t.air&&!t.dd&&t.v>12&&t.spin<=0){let D=t._e&&t._e.alt?this.KA[t.i]:t.k||0;v+=D*t.v*.45*(1-Math.min(1,Math.abs(o)*1.15))}t.dd&&(v=t.dd*p*(.84+.62*o*t.dd)),t.air?(v=o*.42,t.yaw+=(v-t.yaw)*Math.min(1,e*2.5),t.vl+=o*7*e):t.yaw+=(v-t.yaw)*Math.min(1,e*i.turn*(a?.4:1)),a&&(t.yaw+=Math.sin(this.t*13+t.n)*2.2*e);let g=-t.yaw*e-(t.air?(t._e&&t._e.alt?this.KA[t.i]:t.k/Math.max(.4,1-t.k*t.d))*t.v*.92*e:0);{let D=t.h;t.h+=g,t.air||(t.x+=(Math.sin(t.h)-Math.sin(D))*1.15,t.z+=(Math.cos(t.h)-Math.cos(D))*1.15)}t.vl+=t.v*(t.air?-t.yaw*e:g*(t.drift>.3?.96:.24)),t.air||(t.vl*=Math.exp(-(t.drift>.3?2.7:10.5)*(t.spin>0?.35:1)*(a?.3:1)*e));let x=Math.sin(t.h),_=Math.cos(t.h),S=t.s,w=t.d,C=t.y;t.x+=(x*t.v-_*t.vl)*e,t.z+=(_*t.v+x*t.vl)*e;let T=Qa(t.x,t.z,t.i,this._p=this._p||{});t.i=T.i,t.s=T.s,t.d=T.d,t.ry=T.y,t.tx=T.tx,t.tz=T.tz,t.k=T.k,t.sl=T.sl;let m=Tc(Math.atan2(t.tx,t.tz)-t.h);t.human&&Math.abs(o)<.06&&t.v>10&&!t.air&&!t.dd&&Math.abs(m)<.14&&Ke(t.s)!==Ke(t.s)&&(t.h+=m*.55*e);for(let D of kt.ramps){let U=sn(t.s-D.s);if(U<=D.l&&Math.abs(t.d-D.d)<D.w+.9){let X=t.ry+D.h*(U/D.l)**2;if(Math.abs(w-D.d)>D.w&&t.y<X-.6){let L=Math.sign(w-D.d),F=D.d+L*(D.w+.95);this.wall(t,-L,Math.abs(F-t.d),F,m,x,_)}}}let y=_i(t.s,w+(t.d-w),this._e=this._e||{}),b=y.lo+1.15,M=y.hi-1.15;t.d<b?this.wall(t,-1,b-t.d,b,m,x,_):t.d>M&&this.wall(t,1,t.d-M,M,m,x,_),this.obstacles(t,x,_,m,e);let A=Ss(t.s,t.d,t.ry);if(t.air){if(t.airT+=e,t.vy-=Du*e,t.y+=t.vy*e,t.y<=A&&t.y>A-1.1){let D=Math.max(0,-t.vy+t.sl*t.v);t.air=!1,t.y=A,t.vy=0,t.susV-=D*.32;let U=this.prog(t)-t.airS;if(this.emit("land",{c:t.n,x:t.x,y:t.y,z:t.z,p:D,a:t.airT}),t.airT>.55&&!t.hop&&U<200){let X=Math.abs(d)<.3&&t.spin<=0;this.gain(t,t.airT*(X?20:10),Math.round(t.airT*(X?180:80))),t.st.air++,this.emit("jumpok",{c:t.n,n:Math.round(t.airT*(X?180:80)),k:X?1:0})}t.hop=0,D>17&&(t.v*=.93)}else if(t.y<t.ry-6||t.y<t.ry-1.1&&A>t.ry-1&&(t.v*=1-3*e)<0)return this.fall(t),!1}else{let D=t.y+t.vy*e-.5*Du*e*e;D>A+.035||A<t.y-.45?(t.air=!0,t.airT=0,t.airS=this.prog(t),t.y=Math.max(D,A),t.vy-=Du*e,t.vy>5&&this.emit("jump",{c:t.n,x:t.x,y:t.y,z:t.z})):(t.vy+=(Cn((A-t.y)/e,-30,30)-t.vy)*.5,t.y=A)}let P=t.air?Math.atan2(t.vy,Math.max(12,f))*.75:Math.atan2(t.vy,Math.max(8,f));t.pitch+=(-P-t.pitch)*Math.min(1,e*(t.air?3.2:14)),t.susV+=(-150*t.sus-13*t.susV)*e,t.sus=Cn(t.sus+t.susV*e,-.3,.18),t.roll+=(Cn((t.yaw*t.v*.003+(t.dd?t.dd*.045:0))*(1.25-.12*i.grip/10+.35*i.mass),-.15,.15)-t.roll)*Math.min(1,e*6.5);let R=t.s-S;if(R<-Re/2){if(t.lap++,t.lap>0){let D=this.t-t.lapT;(!t.best||D<t.best)&&(t.best=D)}if(t.lapT=this.t,t.lap>=this.laps&&!t.done){this.rank(),t.done=this.t;let D=t.pos;t.pts+=[1e3,800,650,520,420,340,280,230,190,160,130,100][D-1]||100,this.firstDone||(this.firstDone=this.t),this.emit("fin",{c:t.n})}else t.lap>0&&this.emit("lap",{c:t.n,n:t.lap+1})}else R>Re/2&&t.lap--;return!0}fall(t){this.emit("fall",{c:t.n,x:t.x,y:t.ry-3,z:t.z}),t.dead=1.5,t.wrecks++,t.v=0,t.fell=1,t.dd=0,t.bo=!1,t.nitro=0,t.air=!1}wall(t,e,n,i,r,a,o){let l=-t.tz,c=t.tx,f=a*t.v-o*t.vl,h=o*t.v+a*t.vl,u=(f*l+h*c)*e;t.x-=l*e*n,t.z-=c*e*n,t.d=i,!(u<=0)&&(Math.abs(r)<1.35?(t.h+=r*Math.min(1,.09+u*.012),t.v=Math.max(0,t.v-u*.27),t.vl*=.2):(t.v*=.5,t.vl=0),t.x-=l*e*u*.011,t.z-=c*e*u*.011,t.dd&&u>12&&(t.dd=0),u>3&&this.emit("scrape",{c:t.n,x:t.x+l*e*1.1,y:t.y+.5,z:t.z+c*e*1.1,p:u}),u>21&&this.hurt(t,(u-12)*.55,null,.7,"duvar"))}obstacles(t,e,n,i,r){t.hz-=r,t.oil-=r;for(let a of this.solids){if(a.off)continue;let o=rn(t.s,a.s);if(Math.abs(o)>9||t.y>a.y+(a.k==="konteyner"?2.7:1.3))continue;let l=t.d-a.d;if(a.k==="varil"){Math.abs(o)<2.7&&Math.abs(l)<1.75&&(t.v*=.72,this.barrel(a,null));continue}let c=a.w+1.02-Math.abs(l),f=a.l/2+2.15-Math.abs(o);if(c>-1.5&&c<=0&&f>0&&t.v>46&&this.t-(t.nmS||0)>2&&(t.nmS=this.t,this.gain(t,8,40),this.emit("near",{c:t.n,n:40})),c<=0||f<=0)continue;let h=Math.sign(l)||1;if(c<f*.75||c<.7)this.wall(t,-h,c,t.d+h*c,i,e,n);else{let u=Math.sign(o)||-1;t.x+=t.tx*u*f,t.z+=t.tz*u*f;let d=Math.abs(t.v);d>5&&(this.emit("scrape",{c:t.n,x:t.x-t.tx*u*2,y:t.y+.7,z:t.z-t.tz*u*2,p:d}),this.hurt(t,d*.62,null,1.8,"engel")),t.v*=-.28,t.x+=-t.tz*h*.25,t.z+=t.tx*h*.25}}for(let a of this.hz)Math.hypot(t.x-a.x,t.z-a.z)>a.r+.6||t.y>a.y+(a.k==="alev"?3:.5)||(a.k==="yag"?(t.oil<=0&&this.emit("slip",{c:t.n,x:t.x,y:t.y,z:t.z}),t.oil=.35):a.on&&t.hz<=0&&(t.hz=.22,this.hurt(t,8,null,.4,"alev")))}step(t){let e=this.t;if(this.t+=t,e<0){let r=Math.ceil(e),a=Math.ceil(this.t);(r!==a&&a>-3&&a<=0||this.t>=0)&&this.emit(this.t>=0?"go":"beep",{n:-a+0})}let n=this.t>=0;for(let r of this.hz)r.k==="alev"&&(r.on=(this.t+100+r.t)%4.2<2);for(let r of this.solids)r.off&&(r.off=Math.max(0,r.off-t));for(let r of this.cars){if(r.warn=0,r.warnD=999,r.cd-=t,r.ghost>0&&(r.ghost-=t),r.dead>0){if(r.dead-=t,r.v*=1-2*t,r.dead>0)continue;r.dead=0,r.hp=r.fell?Math.max(r.hp,r.spec.hp*.5):r.spec.hp;let a=kt.alt&&kt.alt.gap;a&&r.s>a[0]-26&&r.s<a[1]+6&&_i(r.s,r.d).alt&&(r.s=a[1]+7),r.fell=0;let o=_i(r.s,r.d),l=o.alt?Ke(r.s):Cn(r.d,o.lo+3,o.hi-3),c=Zt(r.s,l);r.x=c.x,r.z=c.z,r.y=Ss(r.s,l,c.y),r.ry=c.y,r.h=c.h,r.i=we(r.s),r.d=l,r.v=25,r.vl=r.vy=r.yaw=r.spin=r.shock=0,r.air=!1,r.ghost=2,this.emit("spawn",{c:r.n,x:r.x,y:r.y,z:r.z})}if(!n){r.i<0&&(Qa(r.x,r.z,-1,r),r.ry=r.y);continue}if(r.i<0&&(Qa(r.x,r.z,-1,r),r.ry=r.y),(r.bot||r.done||r.away)&&this.bot(r,t),r.nitro=Math.max(0,r.nitro-t),r.shield>0&&(r.shield-=t,r.shield<=0&&(r.shield=0,this.emit("sbreak",{c:r.n,x:r.x,y:r.y,z:r.z,q:1}))),r.shock=Math.max(0,r.shock-t),r.spin=Math.max(0,r.spin-t),!!this.move(r,t)){if(Math.abs(r.v)<2&&this.t>3){if(r.stuck+=t,r.stuck>(r.human&&!r.away?3.5:1.8)){r.stuck=0;let a=_i(r.s,r.d),o=a.alt?Ke(r.s):0,l=sn(r.s+9),c=Zt(l,o);r.x=c.x,r.z=c.z,r.h=c.h,r.v=16,r.vl=0,r.ghost=1.5,r.y=Ss(l,o,c.y),r.i=we(l)}}else r.stuck=0;if(r.slots.length&&r.slots[0].t==="gudum"){let a=190,o=-1;for(let l of this.cars){if(l===r||l.dead||l.done||l.ghost>0)continue;let c=rn(l.s,r.s);c>4&&c<a&&Math.abs(l.d-r.d)<9+c*.12&&(a=c,o=l.n)}if(o!==r.lock)r.lock=o,r.lockT=0;else if(o>=0){let l=r.lockT;r.lockT+=t,l<=.5&&r.lockT>.5&&this.emit("lock",{c:r.n,o})}}else r.lock=-1,r.lockT=0;if(!r.done&&r.slots.length<3){for(let a of this.pads)if(a.cd<=0&&Math.abs(a.x-r.x)<3&&Math.abs(a.z-r.z)<3&&Math.abs(a.y-r.y)<2.5&&(a.x-r.x)**2+(a.z-r.z)**2<6.8){r.slots.push({t:a.type,n:a.type==="atis"?3:1}),this.emit("pick",{c:r.n,k:a.type,x:a.x,y:a.y+1.4,z:a.z}),a.cd=2.6,a.type=Bp();break}}r.mineD=99;for(let a of this.mines){let o=rn(a.s,r.s);o>0&&o<60&&Math.abs(a.d-r.d)<3.4&&(r.mineD=Math.min(r.mineD,o))}}}for(let r of this.pads)r.cd>0&&(r.cd-=t);this.contacts(),this.weapons(t),this.rank();let i=this.cars.filter(r=>r.human);!this.over&&this.firstDone&&(i.length&&i.every(r=>r.done)||this.t-this.firstDone>40||this.cars.every(r=>r.done))&&(this.over=!0,this.emit("over",{}))}contacts(){let t=this.cars;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let i=t[e],r=t[n];if(i.dead||r.dead)continue;let a=r.x-i.x,o=r.z-i.z,l=a*a+o*o;if(l>400){i.rel[n]=0;continue}let c=Math.sin(i.h),f=Math.cos(i.h),h=a*c+o*f,u=-a*f+o*c,d=n,p=i.rel[d]||0,v=h>0?1:-1;if(p&&p!==v&&this.t>2&&Math.abs(i.y-r.y)<1.5){let F=v<0?i:r,k=F.v-(F===i?r:i).v,Z=Math.abs(u);Z>2.02&&Z<3.9&&k>4.5&&this.t-(F.tch||-9)>.6&&this.t-(F.nm||-9)>.8&&(F.nm=this.t,F.st.nm++,this.gain(F,13,75),this.emit("near",{c:F.n,n:75}))}if(i.rel[d]=v,i.ghost>0||r.ghost>0||l>22||Math.abs(i.y-r.y)>1.5)continue;let g=4.5-Math.abs(h),x=2.02-Math.abs(u);if(g<=0||x<=0)continue;i.tch=r.tch=this.t;let _,S,w;if(x<g*.7){let F=Math.sign(u)||1;_=-f*F,S=c*F,w=x}else{let F=Math.sign(h)||1;_=c*F,S=f*F,w=g}let C=i.spec.mass*(i.bo||i.nitro>0?1.25:1),T=r.spec.mass*(r.bo||r.nitro>0?1.25:1),m=C+T;i.x-=_*w*T/m,i.z-=S*w*T/m,r.x+=_*w*C/m,r.z+=S*w*C/m;let y=F=>[Math.sin(F.h)*F.v-Math.cos(F.h)*F.vl,Math.cos(F.h)*F.v+Math.sin(F.h)*F.vl],b=y(i),M=y(r),A=(b[0]-M[0])*_+(b[1]-M[1])*S;if(A<=0)continue;let P=A*1.3,R=P*T/m,D=P*C/m;this.shove(i,-_,-S,R),this.shove(r,_,S,D);let U=a*.5,X=o*.5,L=X*_-U*S;if(i.yaw=Cn(i.yaw+L*R*.05,-2,2),r.yaw=Cn(r.yaw+L*D*.05,-2,2),A>2.5&&(this.emit("scrape",{c:i.n,o:r.n,x:(i.x+r.x)/2,y:i.y+.6,z:(i.z+r.z)/2,p:A}),A>11)){let F=b[0]*_+b[1]*S,k=-(M[0]*_+M[1]*S),Z=(A-9)*.9;this.hurt(i,Z*T/m,k>F?r:null,.7,"carpma"),this.hurt(r,Z*C/m,F>=k?i:null,.7,"carpma")}}}weapons(t){this.waves=this.waves.filter(n=>{let i=n.c;n.r+=44*t;for(let r of this.cars){if(n.hit.has(r)||r.dead)continue;let a=r.x-i.x,o=r.z-i.z,l=Math.hypot(a,o);l<n.r&&Math.abs(r.y-i.y)<5&&(n.hit.add(r),this.hurt(r,18,i,1.5,"dalga")&&!r.dead&&(this.shove(r,a/(l||1),o/(l||1),27*(1-l/26)/r.spec.mass),r.spin=.55,r.v*=.86))}this.shots=this.shots.filter(r=>r.own===i||Math.hypot(r.x-i.x,r.z-i.z)>n.r||(this.emit("spark",{x:r.x,y:r.y,z:r.z}),!1));for(let r of this.mines)r.own!==i&&Math.hypot(r.x-i.x,r.z-i.z)<n.r&&(r.life=0);return n.r<18&&!i.dead});let e=this.shots;for(let n of e)if(n.k==="atis")for(let i of e)i.k==="gudum"&&i.own!==n.own&&i.life>0&&Math.hypot(i.x-n.x,i.z-n.z)<3&&(i.life=n.life=0,this.emit("burst",{x:i.x,y:i.y,z:i.z,k:"gudum"}));this.shots=e.filter(n=>{if(n.life-=t,n.life<=0)return!1;if(n.k==="gudum"){let i=n.tgt,r=i&&!i.dead?rn(i.s,n.s)*n.dir:-99,a=0;i&&r>-1.5?(a=r<13?n.vd:Cn((i.d-n.d)*3.4,-9,9),i.warn=1,i.warnD=Math.min(i.warnD,Math.abs(r))):i&&(n.tgt=null,n.life=Math.min(n.life,.9),i.dead||(this.emit("dodge",{c:i.n}),this.gain(i,10,100))),n.vd+=Cn(a-n.vd,-20*t,20*t),n.d+=n.vd*t,n.s=sn(n.s+n.dir*n.sp*t);let o=_i(n.s,n.d,{}),l=Zt(n.s,n.d);if(n.d<o.lo||n.d>o.hi)return i&&!i.dead&&r>0&&this.emit("dodge",{c:i.n}),this.emit("burst",{x:l.x,y:l.y+1,z:l.z,k:"atis"}),!1;let c=Math.max(Ss(n.s,n.d,l.y),l.y)+.9;n.y+=((i&&r<30&&r>-1?i.y+.8:c)-n.y)*Math.min(1,t*9),n.x=l.x,n.z=l.z}else{n.x+=n.vx*t,n.z+=n.vz*t;let i=Qa(n.x,n.z,n.i,{}),r=_i(i.s,i.d,{});n.i=i.i,n.s=i.s,n.d=i.d;let a=Math.max(Ss(i.s,i.d,i.y),i.y)+.8;if(n.y+=Cn(a-n.y,-16*t,40*t),i.d<r.lo||i.d>r.hi)return this.emit("spark",{x:n.x,y:n.y,z:n.z}),!1}for(let i of this.mines)if(i.life>0&&Math.hypot(i.x-n.x,i.z-n.z)<2.4)return this.mine(i),!1;for(let i of this.solids)if(!i.off&&Math.abs(rn(i.s,n.s))<(i.l||2)/2+1&&Math.abs(i.d-n.d)<(i.w||.8)+.35&&n.y<i.y+2.6)return i.k==="varil"?this.barrel(i,n.own):this.emit("burst",{x:n.x,y:n.y,z:n.z,k:n.k}),!1;for(let i of this.cars){if(i.dead||i===n.own)continue;let r=Math.hypot(i.x-n.x,i.z-n.z),a=n.k==="gudum";if(r<(a?2.45:2.35)&&Math.abs(i.y+.8-n.y)<2.4)return this.emit("burst",{x:i.x,y:i.y+1,z:i.z,k:n.k}),this.hurt(i,a?32:12,n.own,a?2:.8,n.k)&&!i.dead&&(a?(i.v*=.5,i.spin=.85,i.yaw+=Math.random()<.5?3:-3):i.v*=.9),!1}return!0}),this.mines=this.mines.filter(n=>{if(n.life<=0)return!1;if(n.life-=t,n.arm-=t,n.arm<=0){for(let i of this.cars)if(!i.dead&&!(i.ghost>0)&&Math.abs(i.y-n.y)<1.6&&Math.hypot(i.x-n.x,i.z-n.z)<2.7)return this.mine(n),!1}return n.life>0}),this.domes=this.domes.filter(n=>{n.life-=t;let i=n.arm;if(n.arm-=t,i>0&&n.arm<=0&&this.emit("bolt",{x:n.x,y:n.y,z:n.z}),n.life<=0)return!1;if(n.arm<=0)for(let r of this.cars)!r.dead&&r!==n.own&&!n.hit.has(r)&&Math.abs(r.y-n.y)<4&&Math.hypot(r.x-n.x,r.z-n.z)<4.6&&(n.hit.add(r),this.emit("zap",{c:r.n,x:r.x,y:r.y+1,z:r.z}),this.hurt(r,13,n.own,1.2,"simsek")&&(r.shock=1.5));return!0})}mine(t){t.gone||(t.gone=1,t.life=0,this.emit("burst",{x:t.x,y:t.y+.6,z:t.z,k:"mayin"}),this.blast(t.x,t.y,t.z,5.4,30,t.own,"mayin",9))}view(){return this}},Je=s=>Math.round(s*100)/100;function kp(s){return[Je(s.t),s.cars.map(t=>[Je(t.x),Je(t.y),Je(t.z),Math.round(t.h*1e3)/1e3,Je(t.v),Je(t.pitch),Je(t.roll),Je(t.in.st),Math.round(t.hp),(t.nitro>0?1:0)|(t.shield>0?2:0)|(t.shock>0?4:0)|(t.dead>0?8:0)|(t.ghost>0?16:0)|(t.drift>.3?32:0)|(t.in.b&&!t.dd?64:0)|(t.done?128:0)|(t.bo?256:0)|(t.air?512:0),t.pos,t.lap,Je(t.s),Je(t.vl),Je(t.sus),Je(t.ry)]),s.shots.map(t=>[t.id,t.k==="gudum"?0:1,Je(t.x),Je(t.y),Je(t.z)]),s.mines.map(t=>[t.id,Je(t.x),Je(t.y),Je(t.z)]),s.domes.map(t=>[t.id,Je(t.x),Je(t.y),Je(t.z),t.arm>0?1:0]),s.pads.map(t=>t.cd>0?"-":Nr.indexOf(t.type)).join(""),s.solids.map(t=>t.off?1:0).join(""),s.hz.map(t=>t.on?1:0).join("")]}var Ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Fv=new Zi(-1,1,1,-1,0,1),Nu=class extends Ie{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},Ov=new Nu,ws=class{constructor(t){this._mesh=new me(Ov,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Fv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ec=class extends ei{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ws.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ws(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var io=class extends ei{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Cc=class extends ei{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Rc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ec(Ur),this.copyPass.material.blending=Ki,this.timer=new Ua}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}io!==void 0&&(a instanceof io?n=!0:a instanceof Cc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var zp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fr=class s extends ei{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new He(r,a,{type:Ze,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let h=new He(r,a,{type:Ze,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new He(r,a,{type:Ze,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=zp;this.highPassUniforms=Ws.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new dt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ws.clone(Ur.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:Ur.vertexShader,fragmentShader:Ur.fragmentShader,premultipliedAlpha:!0,blending:ti,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new xn,this._fsQuad=new ws(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new Le({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Fr.BlurDirectionX=new dt(1,0);Fr.BlurDirectionY=new dt(0,1);function ni(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ie;l.morphTargetsRelative=o;let c=0;for(let f=0;f<s.length;++f){let h=s[f],u=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(e){let f=0,h=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+f);f+=s[u].attributes.position.count}l.setIndex(h)}for(let f in r){let h=Gp(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(let f in a){let h=a[f][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){let d=[];for(let v=0;v<a[f].length;++v)d.push(a[f][v][u]);let p=Gp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function Gp(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let f=s[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=f.isInterleavedBufferAttribute?Ln:f.gpuType;if(i===-1&&(i=h),i!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new Fe(a,e,n),l=0;for(let c=0;c<s.length;++c){let f=s[c];if(f.isInterleavedBufferAttribute){let h=l/e;for(let u=0,d=f.count;u<d;u++)for(let p=0;p<e;p++){let v=f.getComponent(u,p);o.setComponent(u+h,p,v)}}else a.set(f.array,l);l+=f.count*e}return i!==void 0&&(o.gpuType=i),o}var Bv=new Float64Array(1),BS=new Int32Array(Bv.buffer);var Vp="v/",Pc={},Hp=s=>Pc[s]=Pc[s]||fetch(Vp+s).then(t=>{if(!t.ok)throw Error(s+" "+t.status);return t.arrayBuffer()}),Rn={tex:{},car:null};function Uu(){return Pc.car_=Pc.car_||Hp("arac.bin").then(s=>{let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,t))),n=8+t+(4-(8+t)%4)%4;Rn.car={};for(let i of e){let r=new Int16Array(s,n+i.p,i.v*3),a=new Float32Array(i.v*3);for(let h=0;h<a.length;h++)a[h]=r[h]/1e4;let o=new Int8Array(s,n+i.n,i.v*4),l=new Float32Array(i.v*3);for(let h=0;h<i.v;h++)for(let u=0;u<3;u++)l[h*3+u]=o[h*4+u]/127;let c=new Uint8Array(s,n+i.c,i.v*4),f=new Float32Array(i.v*3);for(let h=0;h<i.v;h++)for(let u=0;u<3;u++)f[h*3+u]=(c[h*4+u]/255)**2;(Rn.car[i.g]=Rn.car[i.g]||[])[i.l]={p:a,n:l,c:f,i:new Uint16Array(s.slice(n+i.x,n+i.x+i.i*2))}}return Rn.car})}var Wp=()=>Hp("ses.bin"),kv=["asfalt","beton","c0","c1","c2","c3","c4","c5","dukkan","cim","kaya"],zv=["asfalt_n","c0_n","c1_n","c2_n","c3_n","c4_n","c5_n","c0_o","c1_o","c2_o","c3_o","c4_o","c5_o","dukkan_o","dukkan_n","kaya_n"];function Fu(s,t){let e=[...kv.map(r=>[r,"jpg",1]),["yaprak","png",1],["palmiye","png",1],...s==="dusuk"?[]:zv.map(r=>[r,"jpg",0])].filter(r=>!Rn.tex[r[0]]),n=0,i=new Pa;return Promise.all([Uu(),...e.map(([r,a,o])=>new Promise((l,c)=>i.load(Vp+r+"."+a,f=>{f.wrapS=f.wrapT=Hi,f.colorSpace=o?mn:Xn,f.anisotropy=s==="dusuk"?2:8,Rn.tex[r]=f,t&&t(++n/e.length),l()},void 0,()=>c(Error(r)))))])}var Lc=7,Kt=()=>(Lc=(Lc*1664525+1013904223)%4294967296,Lc/4294967296),Ot=(s,t)=>s+Kt()*(t-s),Ii=(s,t,e)=>(e=(e-s)/(t-s),e=e<0?0:e>1?1:e,e*e*(3-2*e)),ii=(s,t,e)=>{let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d"),s,t),n},si=(s,t={})=>{let e=new qi(s);return e.colorSpace=mn,t.rep&&(e.wrapS=e.wrapT=Hi),e.anisotropy=t.an||8,e},$i=(s,t,e,n,i)=>{let r=new Ie;return r.setAttribute("position",new oe(s,3)),t&&r.setAttribute("uv",new oe(t,2)),e&&r.setAttribute("color",new oe(e,3)),i&&r.setAttribute("normal",new oe(i,3)),n&&r.setIndex(n),r},Dc={neon:{fog:"#b79a86",fd:.00165,sun:[[-.78,.3,-.55],"#ffc58c",4.3],hemi:["#8fa3c4","#8a7462",1],sky:{z:[.1,.19,.38],h:[.86,.6,.4],g:[.17,.145,.125],cl:.46,cs:1.5,cc:[1,.78,.6]},env:1.35,wet:.12,lamp:1,exp:1,bloom:.16,road:"#ffffff",night:.55,sat:.94},sahil:{fog:"#b4c9d8",fd:9e-4,sun:[[-.62,.72,-.42],"#fff0dc",4.6],hemi:["#a9c6e8","#8a7c62",.7],sky:{z:[.055,.17,.43],h:[.6,.74,.86],g:[.22,.2,.16],cl:.42,cs:1.15,cc:[1,.98,.95]},env:.95,wet:0,lamp:0,exp:.7,bloom:.1,road:"#fbf6ee",night:0,sat:.97},sanayi:{fog:"#a3a9aa",fd:.0024,sun:[[.55,.55,.36],"#fff1df",1.9],hemi:["#b9c2c8","#6f6a62",.95],sky:{z:[.3,.34,.38],h:[.66,.67,.66],g:[.2,.19,.175],cl:.66,cs:.8,cc:[.95,.95,.96]},env:.95,wet:.85,lamp:.6,exp:.78,bloom:.13,road:"#f2f1ee",night:.35,sat:.86}},ji=(s,t)=>{let e=Nn[s],n=Ae[s];return e===e&&Math.sign(e)===t?Math.max(n,Math.abs(e)+kt.alt.w):n},Ic=s=>{let t=Nn[s];return t===t&&Math.abs(t)-kt.alt.w>Ae[s]};function Li(s,t=0,e=ce,n=20,i,r){let a=[],o=[],l=[],c=[],f=typeof s=="function"?s:()=>s,h=f(t%ce).length;for(let d=t;d<=e;d++){let p=d%ce,v=d*Se;for(let[g,x,_]of f(p))a.push(ke[p]-dn[p]*g,Dn[p]+x,ze[p]+fn[p]*g),o.push(_||0,v/n),r&&c.push(r(p))}for(let d=0;d<e-t;d++)if(!(i&&!(i((d+t)%ce)&&i((d+t+1)%ce))))for(let p=0;p<h-1;p++){let v=d*h+p,g=v+h;l.push(v,v+1,g,v+1,g+1,g)}let u=$i(a,o,null,l);return r&&u.setAttribute("hw",new oe(c,1)),u.computeVertexNormals(),u}var Gv=`varying vec2 vUv;uniform vec3 sd,sc,z0,h0,g0,cc;uniform float cl,cs;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<7;i++){s+=a*ns(p);p=m*p*2.03+7.1;a*=.5;}return s;}
float dn(vec2 p){float c=fb(p+fb(p*1.7)*.35);return smoothstep(1.-cl-.12,1.-cl+.26,c);}
void main(){float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.14159265;vec3 n=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));float y=max(n.y,0.),d=max(dot(n,sd),0.);
 vec3 c=mix(h0,z0,1.-exp(-y*4.2));c=mix(c,z0*.82,smoothstep(.35,1.,y));float lo=pow(1.-y,7.);c+=sc*(pow(d,5.)*.10*lo+pow(d,24.)*.13+pow(d,220.)*.55);
 if(n.y>.004){vec2 p=n.xz/(n.y+.10)*.62*cs+3.7;float a=dn(p);if(a>.002){vec2 l=normalize(sd.xz+1e-4)*.085;float s=dn(p+l)*.6+dn(p+l*2.3)*.4;float li=exp(-s*1.6);vec3 q=mix(z0*1.1+h0*.38,cc*(.62+.5*sc/max(sc.x,.01)),li);q+=sc*pow(d,10.)*.25*(1.-a);q=mix(q,c,exp(-y*9.)*.75);c=mix(c,q,a*smoothstep(.0,.09,n.y)*.93);}}
 if(n.y<0.)c=mix(h0*.72,g0,smoothstep(0.,-.12,n.y));gl_FragColor=vec4(c,1.);}`;function Ou(s,t,e=3072){let n=t.sky,i=new G(...t.sun[0]).normalize(),r=new Gt(t.sun[1]).multiplyScalar(t.sun[2]*.55),a=d=>new G(...d),o=new Le({uniforms:{sd:{value:i},sc:{value:new G(r.r,r.g,r.b)},z0:{value:a(n.z)},h0:{value:a(n.h)},g0:{value:a(n.g)},cc:{value:a(n.cc)},cl:{value:n.cl},cs:{value:n.cs}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Gv,depthTest:!1,depthWrite:!1}),l=new He(e,e/2,{type:Ze,minFilter:un,magFilter:un,depthBuffer:!1});l.texture.wrapS=Hi;let c=new me(new en(2,2),o),f=new Wi;f.add(c),c.frustumCulled=!1;let h=s.getRenderTarget(),u=s.toneMapping;return s.toneMapping=Wn,s.setRenderTarget(l),s.render(f,new Zi(-1,1,1,-1,0,1)),s.setRenderTarget(h),s.toneMapping=u,o.dispose(),c.geometry.dispose(),l}var Xp=s=>{let t=new me(new ms(1500,40,20),new Le({side:_n,depthWrite:!1,uniforms:{t:{value:s}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D t;void main(){vec3 n=normalize(v);gl_FragColor=vec4(textureLod(t,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5),0.).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return t.renderOrder=-10,t};function Bu(s,t,e){let n=new Wi;if(n.add(Xp(t.texture)),e)for(let[o,l,c,f,h]of[[0,60,0,60,26],[60,30,20,10,50],[-60,30,-20,10,50]]){let u=new me(new en(f,h),new xn({color:new Gt(5,5,5),side:ve}));u.position.set(o,l,c),u.lookAt(0,0,0),n.add(u)}let i=new Ir(s),r=s.toneMapping;s.toneMapping=Wn;let a=i.fromScene(n,0,.1,2e3);return s.toneMapping=r,i.dispose(),a}function Vv(s,t){let e=s!=="dusuk",n=s==="yuksek",i=Rn.tex,r=o=>{let l={};return o.map&&(l.map=o.map),l.color=o.color||"#ffffff",o.vc&&(l.vertexColors=!0),o.side&&(l.side=o.side),o.at&&(l.alphaTest=o.at),e?(l.roughness=o.r===void 0?.9:o.r,l.metalness=o.m||0,o.n&&(l.normalMap=o.n,l.normalScale=new dt(o.ns||1,o.ns||1)),o.o&&(l.roughnessMap=l.metalnessMap=o.o,l.roughness=l.metalness=1),new On(l)):new pi(l)};return{S:r,facade:o=>{let l=r({map:i[o],n:n?i[o+"_n"]:null,o:i[o+"_o"],vc:1});return e&&(l.envMapIntensity=1.15,l.onBeforeCompile=c=>{c.uniforms.uL={value:t.night},c.fragmentShader=`uniform float uL;
`+c.fragmentShader.replace("#include <emissivemap_fragment>","{float e=texture2D(roughnessMap,vRoughnessMapUv).r;vec2 c=floor(vRoughnessMapUv*8.);float r=fract(sin(dot(c,vec2(12.9,78.2)))*4375.5);totalEmissiveRadiance+="+(o==="dukkan"?"e*diffuseColor.rgb*(.25+uL*2.6)":"e*uL*(.3+.7*r)*step(.45,r)*mix(vec3(1.,.66,.34),vec3(1.,.86,.66),fract(r*7.))*.8")+";}").replace("uniform float uL;","uniform float uL;")},l.customProgramCacheKey=()=>"cephe"+t.night+(o==="dukkan")),l},std:e,hi:n}}function Hv(s,t,e){let n=s.S({map:Rn.tex.asfalt,n:s.std?Rn.tex.asfalt_n:null,ns:.55,r:.92,color:t.road});return s.std&&(n.envMapIntensity=1),n.onBeforeCompile=i=>{i.uniforms.uW={value:s.std?t.wet:0},i.vertexShader=`attribute float hw;varying float vW;varying vec2 vQ;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW=hw;vQ=uv;`),i.fragmentShader=`varying float vW;varying vec2 vQ;uniform float uW;float pud=0.;float vh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
`+i.fragmentShader.replace("#include <map_fragment>",`vec2 q=vQ;vec3 a1=texture2D(map,q/4.1).rgb;vec3 a2=texture2D(map,vec2(q.y,q.x)/29.+.37).rgb;vec3 a3=texture2D(map,q/11.3+.13).rgb;float mac=clamp((a2.r/.045-1.)*2.4,-1.4,1.4);vec3 col=a1*2.35*(1.+mac*.16+(a3.r/.045-1.)*.5);
   float ad=abs(q.x),lane=vW*2./3.,lx=abs(mod(q.x+vW,lane)-lane*.5);float tr=exp(-pow((lx-.82)/.3,2.));col*=1.-.2*tr;
   float pt=step(.86,fract(sin(floor(q.y/9.)*17.3+floor((q.x+vW)/lane)*5.1)*43.7));col*=1.-.2*pt*step(.3,lx/lane*2.);
   float dash=smoothstep(.085,.06,abs(ad-lane*.5))*step(fract(q.y/11.),.36);float ed=smoothstep(.095,.07,abs(ad-(vW-.62)));float wr=smoothstep(.05,.6,.66+mac*.22+(a1.r/.045-1.)*.7);float ln=max(dash,ed)*wr;col=mix(col,vec3(.56,.55,.51),ln*.86);
   float pn=vn(q*vec2(.3,.085))*.62+vn(q*vec2(.9,.3)+9.)*.28+tr*.1+(a1.r/.045-1.)*.05;pud=smoothstep(.98-uW*.36,1.03-uW*.33,pn)*step(.5,uW);col*=mix(1.,.55,max(pud,uW*.55));diffuseColor.rgb*=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.94,.7,uW)-tr*.07,.04,pud);roughnessFactor=mix(roughnessFactor,.6,ln*.5*(1.-pud));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(mix(normal,nonPerturbedNormal,pud*.97));`)},n.customProgramCacheKey=()=>"yol"+e,n}function qp(s,t){Lc=7,Nc.length=0;let e=new Fn,n=Dc[kt.theme],i=kt.theme==="neon",r=kt.theme==="sahil",a=kt.theme==="sanayi",o=[],l=[],c=[],f=[],h=Vv(s,n),{S:u,std:d}=h,p=Rn.tex,v=(z,nt,J=3)=>{if(!z.length)return;let V=z.length>1?ni(z.map(Y=>Y.index?Y.toNonIndexed():Y)):z[0],st=new me(V,nt);return st.castShadow=!!(J&1)&&s!=="orta",st.receiveShadow=!!(J&2),e.add(st),st},g=(z,nt,J,V,st,Y,$,q,H)=>{let K=new tn(nt,J,V);if(H){let ft=K.attributes.uv,ut=K.attributes.position,wt=K.attributes.normal;for(let Dt=0;Dt<ft.count;Dt++){let zt=Math.abs(wt.getX(Dt))>.5?ut.getZ(Dt):ut.getX(Dt),B=Math.abs(wt.getY(Dt))>.5?ut.getZ(Dt):ut.getY(Dt);ft.setXY(Dt,zt/H,B/H)}}return q&&K.rotateY(q),K.translate(st,Y,$),z.push(K),K},x=z=>ji(we(z),1),_=z=>ji(we(z),-1),S=(z,nt)=>nt>0?x(z):-_(z),w=Xp(t.texture);e.add(w);let m=[Li(z=>{let nt=Ae[z]+.25;return[-1,-.5,0,.5,1].map(J=>[J*nt,0,J*nt])},0,ce,1,null,z=>Ae[z])],y=Hv(h,n,s);if(kt.alt){let z=kt.alt,nt=Math.ceil(z.a/Se),J=Math.floor(z.b/Se),V=z.gap,st=Y=>!V||Y*Se<V[0]||Y*Se>V[1];if(m.push(Li(Y=>{let $=Nn[Y]||0,q=z.w+.25;return[[$-q,-.03,-q],[$,-.03,0],[$+q,-.03,q]]},nt,J,1,st,()=>z.w)),V){let Y=[];for(let $ of V){let q=Zt($,Ke($));g(Y,z.w*2,1.6,1,q.x,q.y-.85,q.z,q.h,4)}v(Y,u({map:p.beton,color:"#8d8478"}))}}{let z=new me(ni(m),y);z.receiveShadow=!0,e.add(z)}let b=[];for(let z of[1,-1])b.push(Li(nt=>[[z>0?Ae[nt]-.62:-Ae[nt]-.05,.012,0],[z>0?Ae[nt]+.05:-Ae[nt]+.62,.05,1]].map((J,V)=>z>0?J:[J[0],V?.012:.05,J[2]]),0,ce,3.2,nt=>Math.abs(nn[nt])>.0085&&!(Ic(nt)||Nn[nt]===Nn[nt]&&Math.abs(Nn[nt])>3)));v(b,u({map:si(ii(32,64,z=>{z.fillStyle="#a52a22",z.fillRect(0,0,32,32),z.fillStyle="#d6d2c8",z.fillRect(0,32,32,32),z.globalAlpha=.16;for(let nt=0;nt<90;nt++)z.fillStyle=Kt()<.7?"#111":"#fff",z.fillRect(Kt()*32,Kt()*64,Ot(1,7),1.4)}),{rep:1}),r:.8}),2);let M=[],A=[],P=[],R=(z,nt,J,V)=>{let st=Y=>$=>Y.map(([q,H,K])=>[z($)+nt*q,H,K]).sort((q,H)=>q[0]-H[0]);r?(A.push(Li(st([[.32,.42,0],[.25,.5,.1],[.33,.58,.2],[.25,.68,.3],[.32,.76,.4]]),0,ce,4,J)),M.push(Li(st([[.1,-.02,0],[.18,.12,.06],[.62,.12,.2],[.66,-1.2,.6]]),0,ce,4,J))):(M.push(Li(st([[.2,0,0],[.36,.26,.08],[.44,.92,.25],[.66,.92,.31]]),0,ce,4,J)),M.push(Li(st([[.66,.92,.31],[.95,-1.4,.9]]),0,ce,4,J)))};if(R(z=>ji(z,1),1),R(z=>-ji(z,-1),-1),kt.alt){let z=Math.sign(kt.alt.o);R(nt=>z*Ae[nt],z,Ic),R(nt=>Nn[nt]===Nn[nt]?Nn[nt]-z*kt.alt.w:0,-z,Ic)}if(v(M,u({map:p.beton,color:a?"#a9a59a":"#c9c2b4",side:ve,r:.9})),r){v(A,u({color:"#b9bec2",r:.38,m:.75,side:ve}));for(let z=2;z<Re;z+=4)for(let nt of[1,-1]){let J=Zt(z,S(z,nt)+nt*.42);g(P,.09,.85,.12,J.x,J.y+.35,J.z,J.h)}v(P,u({color:"#8b8f92",r:.5,m:.6}))}let D=[["VOLTAJ","#12161c","#e9ecef"],["LODOS TIRES","#c8a21a","#15161a"],["MARTI OIL","#e8e6df","#a8281e"],["KIVILCIM","#1d3d63","#f0f2f4"],["BOZKIR MOTOR","#7d1f1a","#f3efe6"],["ANKA F\u0130LO","#24483a","#e8eee6"],["POYRAZ","#e6e8ea","#1c3f77"],["GECE FM","#2a2a2f","#e4b23c"]],U=si(ii(1024,512,z=>D.forEach(([nt,J,V],st)=>{let Y=st%2*512,$=(st>>1)*128;z.fillStyle=J,z.fillRect(Y,$,512,128),z.fillStyle=V,z.textAlign="center",z.textBaseline="middle";let q=82;do z.font=`700 ${q}px "Barlow Condensed","Arial Narrow",sans-serif`,q-=4;while(z.measureText(nt).width>440);z.fillText(nt,Y+256,$+68),z.globalAlpha=.1;for(let H=0;H<60;H++)z.fillStyle=Kt()<.5?"#000":"#fff",z.fillRect(Y+Kt()*512,$+Kt()*128,Ot(2,40),Ot(1,3));z.globalAlpha=1}))),X=[],L=kt.tunnel||[-99,-99],F=z=>z>L[0]-14&&z<L[1]+14,k=0,Z=(z,nt)=>{let J=z.attributes.uv;for(let V=0;V<J.count;V++)J.setXY(V,nt%2*.5+J.getX(V)*.5,1-((nt>>1)+1)*.25+J.getY(V)*.25);return z};for(let z=0;z<Re;z+=5){let nt=nn[we(z)],J=z<60||z>Re-70;if(!(Math.abs(nt)>.009||J)||F(z)||r&&!J&&Math.abs(nt)<.013)continue;let V=nt>0?-1:1,st=S(z+2.5,V)+V*.42,Y=Zt(z+.15,S(z,V)+V*.42),$=Zt(z+4.85,S(z+5,V)+V*.42),q=r?.8:.94,H=.92,K=Math.floor(z/5)%8,ft=V>0?[0,2,1,1,2,3]:[0,1,2,1,3,2],ut=V>0?[1,0,0,0,1,1,0,1]:[0,0,1,0,0,1,1,1],wt=$i([Y.x,Y.y+q,Y.z,$.x,$.y+q,$.z,Y.x,Y.y+q+H,Y.z,$.x,$.y+q+H,$.z],ut,null,ft);wt.computeVertexNormals(),X.push(Z(wt,K))}if(X.length&&v(X,u({map:U,r:.6,side:ve})),!r){let z=[],nt=[],J=$=>{let q=$*Se;return Math.floor(q/210)%3!==1&&!F(q)&&Math.abs(nn[$])<.0135};for(let $ of[1,-1]){z.push(Li(q=>[[S(q*Se,$)+$*.6,.9,0],[S(q*Se,$)+$*.6,3.1,2.2]].sort((H,K)=>H[2]-K[2]),0,ce,1,J));for(let q=0;q<Re;q+=4)if(J(we(q))){let H=Zt(q,S(q,$)+$*.64);g(nt,.07,2.4,.07,H.x,H.y+2,H.z,H.h)}}let V=si(ii(64,64,$=>{$.clearRect(0,0,64,64),$.strokeStyle="#aab0b2",$.lineWidth=4,$.beginPath(),$.moveTo(0,0),$.lineTo(64,64),$.moveTo(64,0),$.lineTo(0,64),$.stroke()}),{rep:1});V.repeat.set(5,5);let st=new pi({map:V,transparent:!0,opacity:.6,side:ve,depthWrite:!1,color:"#8d9294"}),Y=v(z,st,0);Y&&(Y.renderOrder=3),v(nt,u({color:"#7d8284",r:.5,m:.5}),1)}let lt=(z,nt)=>{let J=1e18,V=0;for(let st=0;st<ce;st+=3){let Y=(ke[st]-z)**2+(ze[st]-nt)**2;Y<J&&(J=Y,V=st)}return[V,-(z-ke[V])*dn[V]+(nt-ze[V])*fn[V]]},ht=(z,nt)=>{let J=(K,ft)=>{let ut=Math.sin(K*127.1+ft*311.7)*43758.5;return ut-Math.floor(ut)},V=Math.floor(z),st=Math.floor(nt),Y=z-V,$=nt-st,q=Y*Y*(3-2*Y),H=$*$*(3-2*$);return(J(V,st)*(1-q)+J(V+1,st)*q)*(1-H)+(J(V,st+1)*(1-q)+J(V+1,st+1)*q)*H},gt=kt.alt&&kt.alt.gap,tt=r?(z,nt)=>{let[J,V]=lt(z,nt),st=J*Se,Y=En(z,nt),$=V>0,q=Dn[J]-.55-.5*Ii(2,8,Y);$?q+=Ii(9,95,Y)*(15+46*ht(z/85+3,nt/85)+14*ht(z/28,nt/28)+5*ht(z/11,nt/11)):q+=(-Dn[J]-8.4)*Ii(8,42,Y)+Ii(5,20,Y)*ht(z/20,nt/20)*2.4;let H=0;for(let K of kt.bridges){let ft=(K[0]+K[1])/2,ut=(K[1]-K[0])/2;H=Math.max(H,1-Ii(ut-14,ut+22,Math.abs(st-ft)))}if(H>0){let K=H*(1-Ii(70,170,$?Y:0));q=q*(1-K)-10*K}return gt&&!$&&st>gt[0]-10&&st<gt[1]+10&&Y<26&&(q=Math.min(q,-9)),q}:(z,nt)=>{let[J]=lt(z,nt),V=En(z,nt);return(Dn[J]-.32)*(1-Ii(40,170,V))-.1*Ii(0,4,V)};{let z=r?[-770,-480,1410,1030]:[-760,-590,1420,1250],nt=r?11:14,J=Math.ceil(z[2]/nt),V=Math.ceil(z[3]/nt),st=[],Y=[],$=[],q=[],H=[];for(let wt=0;wt<=V;wt++)for(let Dt=0;Dt<=J;Dt++){let zt=z[0]+Dt*nt,B=z[1]+wt*nt,ae=tt(zt,B);H.push(ae),st.push(zt,ae,B),Y.push(zt,B),$.push(1,1,1)}for(let wt=0;wt<V;wt++)for(let Dt=0;Dt<J;Dt++){let zt=wt*(J+1)+Dt,B=zt+J+1;r&&Math.max(H[zt],H[zt+1],H[B],H[B+1])<-7||q.push(zt,B,zt+1,zt+1,B,B+1)}let K=$i(st,Y,$,q);if(K.computeVertexNormals(),r){let wt=K.attributes.normal,Dt=K.attributes.color;for(let zt=0;zt<H.length;zt++){let B=1-wt.getY(zt),ae=st[zt*3],Jt=st[zt*3+2],le=Ii(.16,.34,B+.12*(ht(ae/14,Jt/14)-.5)),bt=Ii(2.4,.7,H[zt]+ht(ae/9,Jt/9)*1.2)*(1-le);Dt.setXYZ(zt,le,bt,ht(ae/60,Jt/60))}}let ft;if(r)ft=u({map:p.cim,vc:1,r:.95}),ft.onBeforeCompile=wt=>{wt.uniforms.uK={value:p.kaya},wt.fragmentShader=`uniform sampler2D uK;
`+wt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 g0=texture2D(map,q/5.).rgb;float gl=dot(g0,vec3(.3,.6,.1))*(.75+4.*texture2D(map,q/61.).g);vec3 gr=mix(vec3(1.55,1.22,.62),vec3(.82,1.02,.46),smoothstep(.25,.75,vColor.b))*gl*1.25;vec3 rk=texture2D(uK,q/13.).rgb*mix(vec3(.92,.85,.76),vec3(.75,.7,.64),texture2D(uK,q/57.).r)*1.15;vec3 sa=vec3(.62,.52,.38)*(.82+.7*texture2D(uK,q/7.).r*.5);float n=texture2D(uK,q/19.).r-.4;vec3 col=mix(gr,sa,smoothstep(.35,.65,vColor.g+n*.5));col=mix(col,rk,smoothstep(.35,.62,vColor.r+n*.6));diffuseColor.rgb*=col;").replace("#include <color_fragment>","")},ft.customProgramCacheKey=()=>"arazi"+d;else{let wt=a?p.beton:p.asfalt;ft=u({map:wt,r:.93,color:a?"#8f8a80":"#c9c4bc"}),ft.onBeforeCompile=Dt=>{Dt.fragmentShader=Dt.fragmentShader.replace("#include <map_fragment>",a?"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*(.35+2.*texture2D(map,q/47.).r);vec2 f=abs(fract(q/6.)-.5);c*=1.-.45*step(.49,max(f.x,f.y));c=mix(c,c*vec3(.55,.5,.42),smoothstep(.27,.36,texture2D(map,q/83.+.3).r));diffuseColor.rgb*=c;":"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*1.9*(.55+10.*texture2D(map,q/41.).r);diffuseColor.rgb*=c;")},ft.customProgramCacheKey=()=>"zemin"+kt.theme+d}let ut=new me(K,ft);if(ut.receiveShadow=!0,e.add(ut),!r){let wt=new me(new en(5200,5200),u({color:a?"#5d5a54":"#4b4743"}));wt.rotation.x=-Math.PI/2,wt.position.y=-1.4,e.add(wt)}}if(!r){let z=[],nt=i?5.6:3.6;for(let V of[1,-1])z.push(Li(st=>[[S(st*Se,V)+V*.8,-.02,0],[S(st*Se,V)+V*(.8+nt),-.02,nt]].sort((Y,$)=>Y[0]-$[0]),0,ce,1));let J=si(ii(256,256,V=>{V.fillStyle="#8b857b",V.fillRect(0,0,256,256);for(let st=0;st<4;st++)for(let Y=0;Y<4;Y++)V.fillStyle=`rgba(${Kt()<.5?"0,0,0":"255,250,240"},${Ot(.02,.12)})`,V.fillRect(Y*64,st*64,64,64);V.strokeStyle="rgba(30,28,25,.75)",V.lineWidth=2;for(let st=0;st<=4;st++)V.beginPath(),V.moveTo(st*64,0),V.lineTo(st*64,256),V.moveTo(0,st*64),V.lineTo(256,st*64),V.stroke();for(let st=0;st<700;st++)V.fillStyle=Kt()<.6?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)",V.fillRect(Kt()*256,Kt()*256,2,2)}),{rep:1});J.repeat.set(.42,.42),v(z,u({map:J,r:.88,color:i?"#ffffff":"#b9b3a6"}),2)}let yt=[],Mt=[],It=1;if(!r)for(let z=20;z<Re-10;z+=38){if(It=-It,F(z))continue;let nt=S(z,It),J=Zt(z,nt+It*1.5),V=new Ce(.06,.1,8.2,8);V.translate(J.x,J.y+4.1,J.z),yt.push(V);let st=Zt(z,nt-It*1.1);g(yt,2.8,.09,.09,(J.x+st.x)/2,J.y+8.15,(J.z+st.z)/2,J.h),g(yt,.7,.12,.26,st.x,J.y+8.1,st.z,J.h),g(Mt,.55,.03,.18,st.x,J.y+8.03,st.z,J.h),n.lamp&&l.push([st.x,J.y+7.95,st.z])}v(yt,u({color:"#4d5255",r:.5,m:.6}),1);{let z=new xn({color:"#ffdca8"});z.color.multiplyScalar(n.lamp?2.2:.8),v(Mt,z,0)}{let z=[],nt=[];for(let V of kt.ramps){let Y=[],$=[],q=[],H=[],K=[],ft=[];for(let zt=0;zt<=12;zt++){let B=V.s+V.l*zt/12*.9999,ae=Zt(B,V.d-V.w),Jt=Zt(B,V.d+V.w),le=Ss(B,V.d,ae.y)-ae.y+.02;Y.push(ae.x,ae.y+le,ae.z,Jt.x,Jt.y+le,Jt.z),$.push(0,V.l*zt/12/4,1,V.l*zt/12/4),H.push(ae.x,ae.y+le,ae.z,ae.x,ae.y-.1,ae.z,Jt.x,Jt.y+le,Jt.z,Jt.x,Jt.y-.1,Jt.z);let bt=V.l*zt/12/2;if(ft.push(bt,le/2,bt,0,bt,le/2,bt,0),zt<12){let Pe=zt*2;q.push(Pe,Pe+1,Pe+2,Pe+1,Pe+3,Pe+2);let Vt=zt*4;K.push(Vt,Vt+4,Vt+1,Vt+1,Vt+4,Vt+5,Vt+2,Vt+3,Vt+6,Vt+3,Vt+7,Vt+6)}}let ut=48;K.push(ut,ut+2,ut+1,ut+1,ut+2,ut+3);let wt=$i(Y,$,null,q);wt.computeVertexNormals(),z.push(wt);let Dt=$i(H,ft,null,K);Dt.computeVertexNormals(),nt.push(Dt)}let J=si(ii(512,256,V=>{V.fillStyle="#5b5e60",V.fillRect(0,0,512,256);for(let st=0;st<1500;st++)V.fillStyle=Kt()<.5?"rgba(0,0,0,.14)":"rgba(255,255,255,.08)",V.fillRect(Kt()*512,Kt()*256,Ot(2,16),1.5);V.fillStyle="#d9a917",V.fillRect(0,0,34,256),V.fillRect(478,0,34,256),V.fillStyle="#17181a";for(let st=-1;st<5;st++)for(let Y of[0,478])V.beginPath(),V.moveTo(Y,st*64),V.lineTo(Y+34,st*64+34),V.lineTo(Y+34,st*64+66),V.lineTo(Y,st*64+32),V.fill();V.fillStyle="rgba(225,222,210,.75)",V.beginPath(),V.moveTo(256,210),V.lineTo(330,130),V.lineTo(330,90),V.lineTo(256,168),V.lineTo(182,90),V.lineTo(182,130),V.fill(),V.fillStyle="rgba(15,15,15,.45)",V.fillRect(110,0,34,256),V.fillRect(368,0,34,256)}),{rep:1});v(z,u({map:J,r:.62,m:.35,side:ve})),v(nt,u({color:"#4a4d4f",r:.6,m:.5,side:ve}))}{let z=[],nt=[[],[],[]],J=new Ce(.42,.42,1.12,18),V=si(ii(256,128,q=>{q.fillStyle="#a3281d",q.fillRect(0,0,256,128),q.fillStyle="rgba(0,0,0,.35)";for(let H of[2,42,84,122])q.fillRect(0,H,256,4);q.fillStyle="#d8b13a",q.fillRect(90,50,70,30),q.fillStyle="#111",q.font="700 22px sans-serif",q.fillText("YAKIT",94,73);for(let H=0;H<200;H++)q.fillStyle="rgba(40,18,8,.22)",q.fillRect(Kt()*256,Kt()*128,Ot(2,14),Ot(1,5))})),st=u({map:V,r:.5,m:.3}),Y=si(ii(256,64,q=>{q.fillStyle="#cfcac0",q.fillRect(0,0,256,64),q.fillStyle="#b3352a";for(let H=0;H<5;H++)q.beginPath(),q.moveTo(H*64,64),q.lineTo(H*64+32,64),q.lineTo(H*64+64,0),q.lineTo(H*64+32,0),q.fill();for(let H=0;H<300;H++)q.fillStyle="rgba(20,18,16,.16)",q.fillRect(Kt()*256,Kt()*64,Ot(2,20),Ot(1,4))}));kt.solids.forEach((q,H)=>{let K=Zt(q.s,q.d);if(q.k==="varil"){let ft=new Fn;for(let[ut,wt]of[[-.5,0],[.5,.08],[0,.78],[-.05,-.82]]){let Dt=new me(J,st);Dt.position.set(ut,.56,wt),Dt.rotation.y=ut*9+wt*3,Dt.castShadow=s!=="orta",Dt.receiveShadow=!0,ft.add(Dt)}ft.position.set(K.x,K.y,K.z),ft.rotation.y=H,e.add(ft),f[H]=ft}else if(q.k==="blok"){let ft=new tn(q.w*2,1.05,q.l);ft.rotateY(K.h),ft.translate(K.x,K.y+.52,K.z),z.push(ft),c.push([K.x,K.y+1.35,K.z])}else{let ft=new tn(q.w*2,2.6,q.l);ft.rotateY(K.h),ft.translate(K.x,K.y+1.3,K.z),nt[H%3].push(ft)}}),v(z,u({map:Y,r:.7})),nt.forEach((q,H)=>v(q,Yp(u,H)));let $=[];for(let q of kt.hazards){let H=Zt(q.s,q.d);if(q.k==="yag"){let K=new Os(q.r,28),ft=K.attributes.position;for(let ut=1;ut<ft.count;ut++){let wt=.82+.2*Math.sin(ut*1.7)+.1*Math.sin(ut*3.1);ft.setXY(ut,ft.getX(ut)*wt,ft.getY(ut)*wt)}K.rotateX(-Math.PI/2),K.translate(H.x,H.y+.035,H.z),$.push(K)}else{let K=[];g(K,2.4,.14,2.4,H.x,H.y+.05,H.z,H.h),v(K,u({color:"#8a6a1c",r:.6,m:.4}));let ft=[];for(let ut=-4;ut<=4;ut++)g(ft,1.9,.18,.08,H.x+H.tx*ut*.22,H.y+.06,H.z+H.tz*ut*.22,H.h);v(ft,u({color:"#1a1816",r:.6,m:.5}))}}if($.length){let q=new On({color:"#070608",roughness:.06,metalness:.4,transparent:!0,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-3}),H=v($,q,2);H.renderOrder=1}}let mt={scene:e,ticks:o,mesh:v,addBox:g,lamps:l,reds:c,S:u,M:h,th:n,H:tt,side:S,inTun:F,adT:U,adUV:Z,t:p,q:s,std:d,parked:[]};if(i&&Xv(mt),r&&qv(mt),a&&Yv(mt),kt.tunnel){let z=Math.round(L[0]/Se),nt=Math.round(L[1]/Se),J=Ae[z]+1.7,V=[],st=0,Y,$;for(let ft=0;ft<=16;ft++){let ut=ft/16*Math.PI,wt=-Math.cos(ut)*J,Dt=Math.pow(Math.sin(ut),.5)*7.6-.2;ft&&(st+=Math.hypot(wt-Y,Dt-$)),Y=wt,$=Dt,V.push([wt,Dt,st])}let q=u({map:p.beton,color:"#8f8b82",side:ve,r:.8});q.onBeforeCompile=ft=>{ft.fragmentShader=ft.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 c=texture2D(map,q/5.).rgb*(.55+.8*texture2D(map,q/23.).r);c*=1.-.35*step(.985,fract(q.y/5.));float ti=step(q.x,3.2)+step("+(st-3.2).toFixed(2)+",q.x);vec2 f=abs(fract(q*vec2(2.5,2.5))-.5);c=mix(c,vec3(.55,.56,.54)*(1.-.35*step(.46,max(f.x,f.y))),min(ti,1.));diffuseColor.rgb*=c;").replace("#include <emissivemap_fragment>","{float l="+(st/2).toFixed(2)+";float dd=min(abs(vMapUv.x-l+2.6),abs(vMapUv.x-l-2.6));float on=step(fract(vMapUv.y/6.),.42);totalEmissiveRadiance+=vec3(1.,.86,.66)*(step(dd,.14)*on*5.+diffuseColor.rgb*(.55*exp(-dd*.32)+.16));}")},q.customProgramCacheKey=()=>"tunel"+d;let H=v([Li(V,z,nt,1)],q,1),K=[];for(let ft of L){let ut=Zt(ft);for(let[wt,Dt,zt,B]of[[9,15,-J-4.4,5.2],[9,15,J+4.4,5.2],[J*2+17.8,5,0,10.2]]){let ae=new tn(wt,Dt,2.4),Jt=ae.attributes.uv;for(let le=0;le<Jt.count;le++)Jt.setXY(le,Jt.getX(le)*wt/5,Jt.getY(le)*Dt/5);ae.translate(-zt,B,0),ae.rotateY(ut.h),ae.translate(ut.x,ut.y,ut.z),K.push(ae)}}v(K,u({map:p.beton,color:"#a39c90"}))}{let z=si(ii(128,128,V=>{V.fillStyle="#16181b",V.fillRect(0,0,128,128),V.fillStyle="#e9e6dd",V.beginPath(),V.moveTo(30,14),V.lineTo(66,14),V.lineTo(104,64),V.lineTo(66,114),V.lineTo(30,114),V.lineTo(68,64),V.fill()})),nt=[],J=[];for(let V=0;V<Re;V+=12){let st=nn[we(V)];if(Math.abs(st)<.0135||F(V))continue;let Y=st>0?-1:1,$=Zt(V,S(V,Y)+Y*.95),q=new en(1.15,1.15);if(st<0){let H=q.attributes.uv;for(let K=0;K<4;K++)H.setX(K,1-H.getX(K))}q.rotateY($.h+Math.PI-Y*-.85),q.translate($.x,$.y+2.55,$.z),nt.push(q),g(J,.07,2.6,.07,$.x+$.tx*.05,$.y+1.2,$.z+$.tz*.05)}v(nt,u({map:z,side:ve,r:.6})),v(J,u({color:"#666a6c"}))}if(kt.alt){let z=Math.floor(kt.alt.a/Se);for(;!Ic(z);)z++;let nt=Math.sign(kt.alt.o),J=z*Se+3,V=Zt(J,nt*(Ae[z%ce]+.7)),st=si(ii(512,256,H=>{H.fillStyle="#1f5a3c",H.fillRect(0,0,512,256),H.strokeStyle="#e8ece6",H.lineWidth=8,H.strokeRect(10,10,492,236),H.fillStyle="#eef0ea";for(let K of[0,1])H.save(),H.translate(K?512:0,0),K&&H.scale(-1,1),H.beginPath(),H.moveTo(40,128),H.lineTo(130,44),H.lineTo(130,92),H.lineTo(218,92),H.lineTo(218,164),H.lineTo(130,164),H.lineTo(130,212),H.fill(),H.restore()})),Y=new en(4.2,2.1);Y.rotateY(V.h+Math.PI),Y.translate(V.x,V.y+3.3,V.z),v([Y],u({map:st,side:ve,r:.6}));let $=[];for(let H of[-1.4,1.4])g($,.12,3.4,.12,V.x-V.tz*H,V.y+1.6,V.z+V.tx*H);let q=[];for(let H=0;H<5;H++){let K=Zt(J-2.2-H*.9,nt*(Ae[z%ce]+.35)),ft=new Ce(.42,.42,1,14);ft.translate(K.x,K.y+.5,K.z),q.push(ft)}v($,u({color:"#6d7072"})),v(q,u({color:"#c9a21d",r:.85})),c.push([V.x,V.y+4.6,V.z])}{let z=Ae[0]+.2,nt=Zt(0),J=[],V=(H,K,ft,ut,wt,Dt,zt)=>{let B=new tn(K,ft,ut);return B.translate(-wt,Dt,zt),B.rotateY(nt.h),B.translate(nt.x,nt.y,nt.z),H.push(B),B};for(let H of[1,-1])for(let K of[-.45,.45])for(let ft of[-.45,.45])V(J,.11,9.4,.11,H*(z+1.5)+K,4.4,ft);for(let H=0;H<9;H+=1)for(let K of[1,-1])V(J,.95,.07,.07,K*(z+1.5),H,.45),V(J,.95,.07,.07,K*(z+1.5),H,-.45),V(J,.07,.07,.95,K*(z+1.5)+.45,H+.5,0),V(J,.07,.07,.95,K*(z+1.5)-.45,H+.5,0);for(let H of[7,9.2])for(let K of[-.45,.45])V(J,z*2+4,.11,.11,0,H,K);for(let H=-z;H<=z;H+=1.1)V(J,.07,2.2,.07,H,8.1,-.45),V(J,.07,2.2,.07,H,8.1,.45);v(J,u({color:"#33373a",r:.45,m:.7}));let st=si(ii(2048,192,(H,K,ft)=>{H.fillStyle="#e7e5df",H.fillRect(0,0,K,ft),H.fillStyle="#15171a";for(let ut=0;ut<3;ut++)for(let wt=0;wt<6;wt++)(wt+ut)%2&&(H.fillRect(wt*64,ut*64,64,64),H.fillRect(K-384+wt*64,ut*64,64,64));H.font='900 150px "Barlow Condensed","Arial Narrow",sans-serif',H.textAlign="center",H.textBaseline="middle",H.fillText(kt.name.toUpperCase(),K/2,ft/2+8,1150)}));for(let H of[-.52,.52]){let K=new en(z*2+3,2.05);H<0&&K.rotateY(Math.PI),K.translate(0,8.1,H),K.rotateY(nt.h),K.translate(nt.x,nt.y,nt.z),v([K],u({map:st,r:.7}))}let Y=si(ii(512,64,H=>{for(let K=0;K<4;K++)for(let ft=0;ft<32;ft++)H.fillStyle=(ft+K)%2?"#d9d7d0":"#17181a",H.fillRect(ft*16,K*16,16,16)})),$=new en(z*2,2);$.rotateX(-Math.PI/2),$.rotateY(nt.h),$.translate(nt.x,nt.y+.03,nt.z);let q=u({map:Y,r:.75});q.polygonOffset=!0,q.polygonOffsetFactor=-1,v([$],q,2)}return{g:e,lamps:l,reds:c,sky:w,barrels:f,th:n,parked:mt.parked,tick:z=>{for(let nt of o)nt(z)}}}var Wv=["#7d3a2c","#345a78","#5d6b52","#8a7a4c","#6b6e70"],Yp=(s,t)=>s({map:si(ii(512,256,(e,n,i)=>{e.fillStyle=Wv[t%5],e.fillRect(0,0,n,i);for(let r=0;r<40;r++){let a=e.createLinearGradient(r*12.8,0,r*12.8+12.8,0);a.addColorStop(0,"rgba(0,0,0,.34)"),a.addColorStop(.3,"rgba(255,255,255,.12)"),a.addColorStop(.55,"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,.3)"),e.fillStyle=a,e.fillRect(r*12.8,10,12.8,i-20)}e.fillStyle="rgba(0,0,0,.4)",e.fillRect(0,0,n,8),e.fillRect(0,i-8,n,8),e.fillStyle="rgba(235,232,222,.7)",e.font='700 54px "Barlow Condensed","Arial Narrow",sans-serif',e.fillText(["ANKA L\u0130NE","POYRAZ","LODOS","MARTI","KARGO 9"][t%5],110,120);for(let r=0;r<170;r++)e.fillStyle=`rgba(${Kt()<.6?"74,38,18":"20,18,16"},${Ot(.08,.35)})`,e.fillRect(Kt()*n,Kt()*i,Ot(2,9),Ot(3,60))})),r:.72,m:.2});function ku(s,t,e=1){let{S:n,t:i,scene:r}=s;if(!t.length)return;let a=[],o=[];{let p=new Ce(.07,.17,3.6,7);p.translate(0,1.8,0),a.push(p);for(let v=0;v<4;v++){let g=new Ce(.03,.07,1.9,5);g.translate(0,.95,0),g.rotateZ(.55),g.rotateY(v*1.7),g.translate(0,2.9,0),a.push(g)}for(let v=0;v<17;v++){let g=v*2.4,x=v/16,_=3.1+x*3.3,S=1.65*Math.sin(Math.min(1,.28+x*.8)*Math.PI)**.8*(v%3?1:.35),w=2.5+Kt()*.9,C=new en(w,w);C.rotateZ(Kt()*6),C.rotateX(Ot(-.9,.5)),C.rotateY(g+Ot(-.6,.6));let T=Math.cos(g)*S,m=Math.sin(g)*S;C.translate(T,_,m);let y=C.attributes.normal,b=C.attributes.position;for(let M=0;M<4;M++){let A=new G(b.getX(M),b.getY(M)-4.2,b.getZ(M)).normalize();y.setXYZ(M,A.x,A.y*.8+.3,A.z)}o.push(C)}}let l=n({map:i.yaprak,at:.45,side:ve,r:.85}),c=(p,v,g)=>{let x=new Qn(ni(p.map(_=>_.index?_.toNonIndexed():_)),v,t.length);return x.castShadow=g&&s.q!=="orta",x.receiveShadow=!0,x.frustumCulled=!1,r.add(x),x},f=c(a,n({color:"#5b4a3a"}),!0),h=c(o,l,!0),u=new qe,d=new Gt;t.forEach((p,v)=>{u.position.set(p[0],p[1],p[2]),u.rotation.set(0,Kt()*6.3,0),u.scale.setScalar(Ot(.8,1.3)*e*(p[3]||1)),u.updateMatrix(),f.setMatrixAt(v,u.matrix),h.setMatrixAt(v,u.matrix),d.setHSL(Ot(.14,.24),Ot(.25,.5),Ot(.75,.95)).multiplyScalar(1.2),h.setColorAt(v,d)})}function zu(s){let t=[[],[],[],[],[],[]],e=[],n=[],i=[],r=[],a=[["#ffffff","#e6d2c4","#d9c0b2"],["#ffffff","#efe6d6","#ddd6c9"],["#ffffff","#cfd8dc","#e2d8c8"],["#ffffff","#e5ddd0","#cfd0cf"],["#ffffff","#f0d7b4","#e8c9b4","#d7dcc8","#f3e6cf"],["#ffffff","#d8d2c4","#c4ccd0"]],o=new Gt,l=(h,u,d,p,v,g,x,_,S,w,C)=>{let T=Math.hypot(d[0]-u[0],d[1]-u[1]),m=[(d[1]-u[1])/T,0,-(d[0]-u[0])/T],y=Math.max(1,Math.round(T/g*8))/8,b=(v-p)/x,M=[];for(let P=0;P<4;P++)M.push(-m[0],0,-m[2]);let A=[];for(let P of[C,C,1,1])A.push(w.r*P,w.g*P,w.b*P);h.push($i([u[0],p,u[1],d[0],p,d[1],d[0],v,d[1],u[0],v,u[1]],[_,S,_+y,S,_+y,S+b,_,S+b],A,[0,1,2,0,2,3],M))};return{put:(h,u,d,p,v,g,x,_={})=>{let S=_.y===void 0?s.H(h,u):_.y,w=Math.cos(g),C=Math.sin(g),T=(R,D)=>[h+R*w+D*C,u-R*C+D*w],m=[T(-d/2,p/2),T(d/2,p/2),T(d/2,-p/2),T(-d/2,-p/2)],y=a[x];o.set(y[Kt()*y.length|0]).multiplyScalar(Ot(.86,1.05));let b=_.shop?4.6:0,M=(Kt()*8|0)/8,A=(Kt()*8|0)/8;v=x===5?v:Math.max(1,Math.round((v-b)/3.2))*3.2+b;for(let R=0;R<4;R++){let D=m[R],U=m[(R+1)%4];if(_.shop){l(e,D,U,S-3,S+b,48,b+3,M,-3/(b+3)*1.65,new Gt(1,1,1),.9);let X=e[e.length-1],L=X.attributes.uv,F=Math.hypot(U[0]-D[0],U[1]-D[1]),k=Math.max(1,Math.round(F/6))/8,Z=-3/b;L.setXY(0,M,Z),L.setXY(1,M+k,Z),L.setXY(2,M+k,.995),L.setXY(3,M,.995)}l(t[x],D,U,S+b-(_.shop?0:3),S+v,25.6,25.6,M,A-(_.shop?0:3/25.6),o,_.shop?.85:.6)}let P=(R,D,U,X,L)=>{let F=new tn(R,D,U);F.rotateY(g),F.translate(h,X,u),L.push(F)};if(_.roof){let R=new Bs(.7071,1,4);return R.rotateY(Math.PI/4),R.scale(d+1.2,_.roof,p+1.2),R.rotateY(g),R.translate(h,S+v+_.roof/2,u),i.push(R),S+v}if(P(d+.7,.55,p+.7,S+v-.1,n),_.shop&&P(d+.5,.35,p+.5,S+b,n),P(d-.3,.2,p-.3,S+v+.1,r),_.rich){P(d+.08,.9,.3,S+v+.5,[]);for(let[R,D,U,X]of[[0,p/2-.15,d,.3],[0,-p/2+.15,d,.3],[d/2-.15,0,.3,p],[-d/2+.15,0,.3,p]]){let L=T(R,D),F=new tn(U,1,X);F.rotateY(g),F.translate(L[0],S+v+.6,L[1]),n.push(F)}for(let R=0;R<3;R++){let D=T(Ot(-d*.3,d*.3),Ot(-p*.3,p*.3)),U=new tn(Ot(1.5,4),Ot(1.2,3),Ot(1.5,3.5));U.rotateY(g),U.translate(D[0],S+v+1.2,D[1]),r.push(U)}}return S+v},flush:()=>{let{mesh:h,M:u,S:d,t:p}=s;if(t.forEach((v,g)=>h(v,u.facade("c"+g))),e.length){let v=s.std?u.facade("dukkan"):d({map:p.dukkan});s.std&&(v.normalMap=u.hi?p.dukkan_n:null),h(e,v)}h(n,d({map:p.beton,color:"#cfc6b6",r:.85})),h(r,d({color:"#77767a",r:.8})),h(i,d({color:"#a4583c",r:.85}))}}}function Xv(s){let{side:t,inTun:e,H:n,mesh:i,S:r,adT:a,adUV:o,addBox:l}=s,{put:c,flush:f}=zu(s),h=[],u=(g,x,_,S,w)=>{let C=Math.cos(w),T=Math.sin(w);for(let[y,b]of[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]){let M=y*_/2,A=b*S/2;if(En(g+M*C+A*T,x-M*T+A*C)<6)return!0}let m=Math.min(_,S)/2;return h.some(y=>{let b=Math.hypot(y[0]-g,y[1]-x);return b<(y[2]+Math.min(_,S))*.52||b<(Math.max(_,S)+y[3])*.36})};for(let g of[1,-1]){let x=6;for(;x<Re-6;){let _=Ot(15,30),S=Ot(14,22),w=x+_/2;if(kt.tunnel&&w>kt.tunnel[0]-4-_/2&&w<kt.tunnel[1]+4+_/2){x+=8;continue}let C=nn[we(w)],T=Zt(w,t(w,g)+g*(6.9+S/2));if(u(T.x,T.z,_*.96,S,T.h+Math.PI/2*0))x+=9;else{let m=Kt()<.2?Ot(34,62):Ot(15,32),y=m>33?Kt()<.6?2:3:[0,1,0,1,3,4][Kt()*6|0],b=c(T.x,T.z,_-.6,S,m,T.h+Math.PI/2,y,{shop:1,rich:1});if(h.push([T.x,T.z,Math.min(_,S),Math.max(_,S)]),Kt()<.13&&m<30){let M=o(new en(10,5),Kt()*8|0),A=Zt(w,t(w,g)+g*6.6);M.rotateY(T.h+(g>0?1:-1)*Math.PI/2),M.translate(A.x,n(T.x,T.z)+11,A.z),s.bill=s.bill||[],s.bill.push(M)}x+=_+Ot(0,1.4)}}}for(let g=-690;g<=640;g+=30)for(let x=-540;x<=620;x+=30){let _=g+Ot(-6,6),S=x+Ot(-6,6),w=Ot(17,27),C=Ot(17,27),T=En(_,S);if(u(_,S,w,C,0)||Kt()<.06)continue;let m=T<90?Ot(16,40):Ot(24,78)*(Kt()<.15?1.6:1);c(_,S,w,C,m,0,m>48?Kt()<.7?2:3:Kt()*5|0,{rich:T<90}),h.push([_,S,Math.min(w,C),Math.max(w,C)])}for(let g=0;g<70;g++){let x=g/70*6.283+Ot(-.03,.03),_=Ot(800,1080);c(Math.cos(x)*_*1.05,Math.sin(x)*_+30,Ot(36,64),Ot(36,64),Ot(60,190),Ot(0,1.5),Kt()<.6?2:3,{y:-2})}f(),s.bill&&i(s.bill,r({map:a,side:ve,r:.55}));let d=[];for(let g=9;g<Re;g+=13.5)for(let x of[1,-1]){if(e(g)||Kt()<.25)continue;let _=Zt(g+Ot(-2,2),t(g,x)+x*2.6);En(_.x,_.z)>1.9&&d.push([_.x,_.y-.05,_.z,.92])}ku(s,d);for(let g=16;g<Re;g+=7.2)for(let x of[1,-1]){if(s.q==="dusuk"||e(g)||Kt()<.45||Math.abs(nn[we(g)])>.02)continue;let _=Zt(g,t(g,x)+x*4.85);En(_.x,_.z)<3.7||s.parked.push([_.x,_.y-.02,_.z,_.h+(x>0?0:Math.PI),Kt()*8|0,Kt()*6|0])}let p=[],v=[];for(let g=24;g<Re;g+=31)for(let x of[1,-1]){if(e(g))continue;let _=Zt(g,t(g,x)+x*1.9);if(!(En(_.x,_.z)<1.4))if(Kt()<.5){let S=new Ce(.27,.24,.9,10);S.translate(_.x,_.y+.45,_.z),p.push(S)}else l(v,.45,.07,1.7,_.x,_.y+.46,_.z,_.h),l(p,.4,.44,.07,_.x+_.tx*.7,_.y+.22,_.z+_.tz*.7,_.h),l(p,.4,.44,.07,_.x-_.tx*.7,_.y+.22,_.z-_.tz*.7,_.h)}i(p,r({color:"#3a4442",r:.6,m:.4}),1),i(v,r({color:"#7a5a3c"}),1)}function qv(s){let{mesh:t,S:e,H:n,side:i,t:r,ticks:a,scene:o,addBox:l,th:c,reds:f,adT:h,adUV:u}=s,{put:d,flush:p}=zu(s),v=L=>kt.bridges.some(F=>L>F[0]-6&&L<F[1]+6),g=new G(...c.sun[0]).normalize(),x=new Le({uniforms:{t:{value:0},sd:{value:g},sk:{value:o.children[0].material.uniforms.t.value},fc:{value:new Gt(c.fog)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t;uniform vec3 sd,fc;uniform sampler2D sk;varying vec3 w;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float wv(vec2 p){float a=0.,k=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){a+=k*ns(p+t*vec2(.35,.22)*(1.+float(i)*.4));p=r*p*1.9;k*=.52;}return a;}
  vec3 sky(vec3 n){return textureLod(sk,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,.005,1.))/3.14159265+.5),0.).rgb;}
  void main(){vec3 v=normalize(w-cameraPosition);float d=length(w-cameraPosition);float e=.6;vec2 p=w.xz*.21;float a=wv(p),b=wv(p+vec2(e*.21,0.)),c=wv(p+vec2(0.,e*.21));float s=1.5*exp(-d*.0022)+.22;vec3 n=normalize(vec3((a-b)*s,1.*e*.5,(a-c)*s));vec3 r=reflect(v,n);r.y=abs(r.y);float f=.02+.98*pow(1.-max(dot(-v,n),0.),5.);vec3 deep=mix(vec3(.008,.06,.095),vec3(.015,.16,.19),smoothstep(.35,.75,a));vec3 col=mix(deep,sky(r),f);col+=vec3(1.,.93,.8)*pow(max(dot(r,sd),0.),420.)*9.;float fo=smoothstep(.72,.86,a+.1*ns(w.xz*1.4));col=mix(col,vec3(.8),fo*.4*exp(-d*.004));col=mix(col,fc,1.-exp(-d*d*.00000055));gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),_=new me(new en(4200,4200),x);_.rotation.x=-Math.PI/2,_.position.y=-2.4,o.add(_),a.push(L=>{x.uniforms.t.value=L});let S=[],w=[];{let L=0;for(let k=0;k<7;k++){let Z=new Ce(.13-.006*k,.155-.006*k,1.25,9);Z.rotateZ(-.03*k),Z.translate(L,k*1.2+.6,0),L+=.035*k,S.push(Z)}let F=[L,8.35];for(let k=0;k<17;k++){let Z=k*2.4,lt=.55-.075*(k*.75),ht=[],gt=[],tt=[],yt=6;for(let mt=0;mt<=yt;mt++){let z=mt/yt,nt=z*3.7,J=Math.sin(lt)*nt-z*z*2*(1+k*.03),V=.72;for(let st of[-1,0,1])ht.push(F[0]+Math.cos(Z)*nt*Math.cos(lt)-Math.sin(Z)*V*st,F[1]+J-Math.abs(st)*.22,Math.sin(Z)*nt*Math.cos(lt)+Math.cos(Z)*V*st),gt.push(z*.985+.01,.5+st*.49);if(mt<yt)for(let st of[0,1]){let Y=mt*3+st;tt.push(Y,Y+1,Y+3,Y+1,Y+4,Y+3)}}let Mt=$i(ht,gt,null,tt);Mt.computeVertexNormals();let It=Mt.attributes.normal;for(let mt=0;mt<It.count;mt++)It.setY(mt,Math.abs(It.getY(mt))+.4);w.push(Mt)}}let C=[];for(let L=12;L<Re&&C.length<230;L+=Ot(6,13)){if(v(L))continue;let F=Kt()<.6?-1:1,k=Zt(L,i(L,F)+F*Ot(2.6,9));if(En(k.x,k.z)<2)continue;let Z=n(k.x,k.z);Z<-.5||C.push([k.x,Z-.1,k.z])}let T=(L,F)=>{let k=new Qn(ni(L.map(Z=>Z.index?Z.toNonIndexed():Z)),F,C.length);return k.castShadow=s.q!=="orta",k.receiveShadow=!0,k.frustumCulled=!1,o.add(k),k},m=T(S,e({color:"#8d7a62",r:.95})),y=T(w,e({map:r.palmiye,at:.4,side:ve,r:.7})),b=new qe;C.forEach((L,F)=>{b.position.set(...L),b.rotation.set(Ot(-.07,.07),Kt()*6.3,Ot(-.07,.07)),b.scale.setScalar(Ot(.8,1.25)),b.updateMatrix(),m.setMatrixAt(F,b.matrix),y.setMatrixAt(F,b.matrix)});let M=[];for(let L=0;L<5200&&M.length<430;L++){let F=Kt()*Re;if(v(F))continue;let k=Zt(F,A(F)+Ot(3,85)),Z=n(k.x,k.z);En(k.x,k.z)<3.2||Z<1.5||Z>58||M.push([k.x,Z-1.2,k.z,Ot(.55,1.15)])}function A(L){return i(L,1)}ku(s,M,.95);let P=[],R=0;for(let L=0;L<4200&&R<165;L++){let F=Kt()*Re;if(v(F))continue;let k=Zt(F,i(F,1)+Ot(13,88)),Z=Ot(8,14),lt=Ot(8,12);if(En(k.x,k.z)<11||P.some(gt=>Math.hypot(gt[0]-k.x,gt[1]-k.z)<13))continue;let ht=n(k.x,k.z);ht>50||(R++,P.push([k.x,k.z]),d(k.x,k.z,Z,lt,Kt()<.6?6.4:9.6,k.h+Math.PI/2+Ot(-.2,.2),4,Kt()<.72?{y:ht-1.2,roof:Ot(1.8,2.8)}:{y:ht-1.2,rich:1}))}p();let D=[],U=[],X=[];for(let L of kt.bridges){for(let Z=L[0]+10;Z<L[1];Z+=34){let lt=Zt(Z,0),ht=Ae[we(Z)];l(D,ht*1.7,1.6,2.6,lt.x,lt.y-1.5,lt.z,lt.h,5);for(let gt of[-.55,.55]){let tt=Zt(Z,gt*ht);l(D,2.2,tt.y+11,2.2,tt.x,(tt.y-11)/2-1.6,tt.z,tt.h,5)}}let F=L[0]+(L[1]-L[0])*.24,k=L[0]+(L[1]-L[0])*.76;for(let Z of[F,k]){for(let ht of[-1,1]){let gt=Zt(Z,ht*(Ae[we(Z)]+1.9));l(U,1.5,41,2,gt.x,gt.y+9,gt.z,gt.h),f.push([gt.x,gt.y+30,gt.z])}let lt=Zt(Z,0);for(let ht of[11.5,27])l(U,Ae[we(Z)]*2+4.6,1.5,1.5,lt.x,lt.y+ht,lt.z,lt.h)}for(let Z of[-1,1])for(let lt=L[0];lt<L[1];lt+=6){let ht=V=>V<F?1.5+27.5*Math.pow(Math.max(0,V-L[0])/(F-L[0]),1.4):V>k?1.5+27.5*Math.pow(Math.max(0,L[1]-V)/(L[1]-k),1.4):4+25*Math.pow(Math.abs(V-(F+k)/2)/((k-F)/2),2),gt=Zt(lt,Z*(Ae[we(lt)]+1.9)),tt=Zt(lt+6,Z*(Ae[we(lt+6)]+1.9)),yt=gt.y+ht(lt),Mt=tt.y+ht(lt+6),It=tt.x-gt.x,mt=Mt-yt,z=tt.z-gt.z,nt=Math.hypot(It,mt,z),J=new Ce(.16,.16,nt,7);J.rotateX(Math.PI/2),J.rotateX(-Math.asin(mt/nt)),J.rotateY(Math.atan2(It,z)),J.translate((gt.x+tt.x)/2,(yt+Mt)/2,(gt.z+tt.z)/2),X.push(J),l(X,.07,ht(lt)-1,.07,gt.x,gt.y+ht(lt)/2+.5,gt.z)}}t(D,e({map:r.beton,color:"#c7bfb2"})),t(U,e({color:"#8a4a3c",r:.55,m:.25})),t(X,e({color:"#7d5247",r:.5,m:.4}));{let k=[],Z=[],lt=new Ce(2.3,3.6,30,24);lt.translate(-640,13,-330),k.push(lt);for(let Mt of[7,18]){let It=new Ce(3.4-Mt*.043,3.52-Mt*.043,4.2,24);It.translate(-640,Mt,-330),Z.push(It)}let ht=new Bs(2.8,3,20);ht.translate(-640,32.4,-330),Z.push(ht),t(k,e({color:"#efeae0"})),t(Z,e({color:"#a5382b"}));let gt=[];for(let Mt=0;Mt<34;Mt++){let It=Kt()*Re,mt=Mt<6?{x:-640+Ot(-14,14),z:-330+Ot(-10,10)}:Zt(It,-(ji(we(It),-1)+Ot(26,60))),z=new Ta(Ot(3,9),2),nt=z.attributes.position;for(let J=0;J<nt.count;J++){let V=1+.45*(Math.sin(nt.getX(J)*1.3+Mt)*Math.cos(nt.getZ(J)*1.1+nt.getY(J)*.9));nt.setXYZ(J,nt.getX(J)*V,nt.getY(J)*V*.6,nt.getZ(J)*V)}z.computeVertexNormals(),z.translate(mt.x,-2.6,mt.z),!(En(mt.x,mt.z)<14)&&gt.push(z)}t(gt,e({map:r.kaya,color:"#b9aa98"}));let tt=[],yt=[];for(let[Mt,It]of[[-120,-400],[90,-440],[-330,-420],[560,-120],[600,120],[-690,60],[330,-410],[-560,-370]]){let mt=$i([Mt,1,It,Mt,13,It,Mt+5,2,It+1.5,Mt-.3,1.5,It,Mt-.3,10,It,Mt-4,1.8,It-.8],null,null,[0,1,2,3,5,4]);mt.computeVertexNormals(),tt.push(mt);let z=new Ce(1.1,.3,8,8);z.rotateZ(Math.PI/2),z.scale(1,.8,1),z.translate(Mt+.5,-1.7,It),yt.push(z)}t(tt,e({color:"#f2ede2",side:ve})),t(yt,e({color:"#e4e4e0",r:.4}))}for(let L=70;L<Re;L+=9){if(v(L)||Kt()<.8)continue;let F=Zt(L,i(L,1)+3.1);En(F.x,F.z)<2.4||s.parked.push([F.x,n(F.x,F.z)+.25,F.z,F.h,Kt()*8|0,Kt()*6|0])}}var Nc=[];function Yv(s){let{mesh:t,S:e,H:n,side:i,t:r,scene:a,addBox:o,lamps:l,reds:c,M:f,std:h}=s,{put:u,flush:d}=zu(s),p=[],v=(b,M,A)=>En(b,M)>A&&!p.some(P=>Math.hypot(P[0]-b,P[1]-M)<P[2]+A*.8),g=[],x=[],_=[],S=[],w=[],C=[];for(let b=0;b<2600&&p.length<74;b++){let M=Ot(-660,540),A=Ot(-490,580),P=Ot(30,64),R=Ot(24,42),D=Ot(11,22),U=Math.hypot(P,R)/2;if(!v(M,A,U+3.5))continue;p.push([M,A,U]);let X=Kt()<.25,L=n(M,A);if(u(M,A,P,R,D,0,X?0:5,{rich:1}),!X&&Kt()<.55){let F=Math.floor(P/8);for(let k=0;k<F;k++){let Z=-P/2+k*P/F,lt=Z+P/F;g.push($i([Z,D,-R/2,lt,D,-R/2,Z,D+3.6,-R/2,Z,D,R/2,lt,D,R/2,Z,D+3.6,R/2].map((ht,gt)=>ht+[M,L,A][gt%3]),null,null,[0,2,1,3,4,5,2,5,1,1,5,4,0,3,2,2,3,5]))}}if(Kt()<.34){let F=M+Ot(-P*.3,P*.3),k=A+Ot(-R*.3,R*.3),Z=Ot(36,64),lt=new Ce(1.5,2.6,Z,20,1),ht=lt.attributes.uv;for(let gt=0;gt<ht.count;gt++)ht.setXY(gt,ht.getX(gt)*3,ht.getY(gt)*Z/6);lt.translate(F,Z/2,k),x.push(lt);for(let gt of[.965,.86]){let tt=new Ce(1.62+(1-gt)*1.1,1.68+(1-gt)*1.1,2.2,20,1,!0);tt.translate(F,Z*gt,k),_.push(tt)}c.push([F,Z+1.2,k]),Nc.push([F,Z,k])}}d();for(let b=0;b<900&&S.length<54;b++){let M=Ot(-560,440),A=Ot(-400,480),P=Ot(4.5,9);if(!v(M,A,P+3.5))continue;p.push([M,A,P]);let R=n(M,A);if(Kt()<.3){let D=new ms(P,26,18);D.translate(M,R+P+2.4,A),S.push(D);for(let U=0;U<7;U++){let X=U/7*6.283,L=new Ce(.22,.22,P+2,7);L.translate(M+Math.cos(X)*P*.86,R+P/2,A+Math.sin(X)*P*.86),C.push(L)}}else{let D=Ot(8,15),U=new Ce(P,P,D,30);U.translate(M,R+D/2-.5,A),S.push(U);let X=new Bs(P*1.01,P*.22,30);X.translate(M,R+D-.5+P*.11,A),S.push(X)}}t(g.map(b=>(b=b.toNonIndexed(),b.computeVertexNormals(),b)),e({color:"#7b7f80",r:.6,m:.35,side:ve})),t(x,e({map:r.beton,color:"#b4a79a"})),t(_,e({color:"#9c3b2e",side:ve})),t(S,e({color:"#b9b8b0",r:.48,m:.35}));let T=[[],[],[],[],[]];for(let b=10;b<Re;b+=8.3){let M=Math.floor(b/84)%2?1:-1;if(Math.floor(b/42)%4===3)continue;let A=Zt(b,i(b,M)+M*3.4);if(En(A.x,A.z)<2)continue;let P=1+(Kt()*3|0);for(let R=0;R<P;R++){let D=new tn(2.7,2.65,7.7);D.rotateY(A.h+Ot(-.012,.012)),D.translate(A.x,A.y+1.3+R*2.68,A.z),T[Kt()*5|0].push(D)}}T.forEach((b,M)=>t(b,Yp(e,M)));for(let b of[60,430,740,1010,1330,1560,1860,2040]){let M=we(b),A=ji(M,1)+2,P=ji(M,-1)+2,R=Zt(b,(A-P)/2),D=A+P;[[.34,7.4],[.24,8.1],[.42,8.9]].forEach(([U,X],L)=>{let F=new Ce(U,U,D+9,12);F.rotateZ(Math.PI/2),F.rotateY(R.h),F.translate(R.x+R.tx*(L-1)*.9,R.y+X,R.z+R.tz*(L-1)*.9),w.push(F)});for(let U of[A,-P])for(let X of[-.8,.8]){let L=Zt(b+X,U);o(C,.28,10,.28,L.x,L.y+4.4,L.z,R.h)}for(let U of[6.95,8.4])for(let X of[-.8,.8]){let L=Zt(b+X,(A-P)/2);o(C,D,.24,.2,L.x,R.y+U,L.z,R.h)}}let m=[];for(let b of[250,1230,1800]){let M=we(b),A=ji(M,1)+7,P=ji(M,-1)+7,R=Zt(b,(A-P)/2);for(let U of[A,-P])for(let X of[-5,5]){let L=Zt(b+X,U);o(m,.9,26,.9,L.x,L.y+11,L.z,R.h)}for(let U of[-5,5]){let X=Zt(b+U,(A-P)/2);o(m,A+P+24,1.8,1,X.x,R.y+24.6,X.z,R.h);for(let L=-6;L<=6;L++){let F=Zt(b+U,(A-P)/2+L*(A+P)/13);o(m,.2,1.6,.2,F.x,R.y+26.2,F.z,R.h)}o(m,A+P+24,.2,.2,X.x,R.y+27,X.z,R.h)}let D=Zt(b,3);o(C,4,2.4,7,D.x,R.y+22.6,D.z,R.h),o(C,.1,9,.1,D.x,R.y+16.5,D.z),c.push([R.x,R.y+28,R.z])}t(w,e({color:"#a59d8b",r:.42,m:.6})),t(C,e({color:"#5e6466",r:.55,m:.5})),t(m,e({color:"#b8842a",r:.6,m:.2}));let y=[];for(let b=0;b<900&&y.length<90;b++){let M=Ot(-560,440),A=Ot(-400,480);En(M,A)>9&&!p.some(P=>Math.hypot(P[0]-M,P[1]-A)<P[2]+2)&&y.push([M,n(M,A)-.1,A,Ot(.8,1.4)])}ku(s,y)}var kn=(s,t,e,n,i,r,a=0,o=0,l=0)=>{let c=new tn(s,t,e);return a&&c.rotateX(a),o&&c.rotateY(o),l&&c.rotateZ(l),c.translate(n,i,r),c},Or=(s,t,e,n,i,r="x",a=14)=>{let o=new Ce(s,s,t,a);return r==="x"&&o.rotateZ(Math.PI/2),r==="z"&&o.rotateX(Math.PI/2),o.translate(e,n,i),o},so=(s,t,e,n,i,r=.12,a=.035)=>{let o=new yr;for(let c=0;c<=18;c++){let f=c/18*Math.PI*2,h=(1+Math.cos(f))/2,u=h*t,d=Math.sin(f)*a*(1.1-h*.75)*(1+h*.2)+Math.sin(h*Math.PI)*a*.9;c?o.lineTo(u,d):o.moveTo(u,d)}let l=new wa(o,{depth:s,bevelEnabled:!1,curveSegments:1});return l.rotateY(-Math.PI/2),l.translate(s/2,0,-t/2),l.rotateX(r),l.translate(e,n,i),l},ri=(s,t,e)=>(e=(e-s)/(t-s),e=e<0?0:e>1?1:e,e*e*(3-2*e)),Br=1.49,kr=-1.31,Zp=.385,Zv={kor:{sx:.9,roof:1.12,hood:0,nose:.92,tail:1,lf:0,lr:0,ride:0,wr:.36,cab:0,sp:"kuyruk"},boz:{sx:.93,roof:1.3,hood:.1,nose:.95,tail:1.12,lf:.3,lr:-.06,ride:.03,wr:.37,cab:-.2,sp:"dudak"},kale:{sx:.92,roof:1.72,hood:.21,nose:.72,tail:.86,lf:.02,lr:-.04,ride:.16,wr:.415,cab:-.04,sp:"raf"},sim:{sx:.95,roof:.96,hood:-.03,nose:1.02,tail:1.04,lf:.04,lr:0,ride:-.02,wr:.36,cab:.04,sp:"kanat"},cita:{sx:.86,roof:1.5,hood:.06,nose:.74,tail:.72,lf:-.2,lr:.12,ride:.03,wr:.345,cab:-.12,sp:"cati"},tul:{sx:.89,roof:1.18,hood:.05,nose:1.14,tail:.98,lf:.42,lr:0,ride:0,wr:.365,cab:-.3,sp:"yok"},bal:{sx:1,roof:1.7,hood:.27,nose:.72,tail:1.05,lf:.12,lr:-.16,ride:.2,wr:.455,cab:.06,sp:"zirh"},met:{sx:.93,roof:.86,hood:-.08,nose:1.12,tail:1.16,lf:.16,lr:-.04,ride:-.03,wr:.35,cab:.12,sp:"lmp"}};function Kv(s){let t=s.wr/Zp;return(e,n,i)=>{for(let a of[Br,kr]){let o=n-Zp,l=i-a,c=Math.hypot(o,l);if(c<.85&&Math.abs(e)>.5){let f=(1-ri(.46,.85,c))*ri(.5,.72,Math.abs(e)),h=(t-1)*.42*f/(c||1);n+=o*h,i+=l*h}}n>.8&&(i+=s.cab*Math.min(1,(n-.8)/.3)*ri(1.75,1.1,i)*ri(-1.75,-1.1,i)),n>.84&&(n=.84+(n-.84)*(1+(s.roof-1)*ri(1.95,1.2,i)*ri(-1.9,-1,i))),n+=s.hood*ri(.5,.74,n)*ri(.75,1.4,i)*(1-.45*ri(1.75,2.4,i));let r=i;return i>Br&&(r=Br+(i-Br)*s.nose),i<kr&&(r=kr+(i-kr)*s.tail),r+=s.lf*ri(.35,1.15,i)+s.lr*ri(-.3,-.95,i),[e*s.sx,n+s.ride*ri(.02,.22,n),r]}}var Gu={};function Vu(s){if(Gu[s])return Gu[s];let t=Zv[s],e=Kv(t),n={wr:t.wr,wb:[Br+t.lf,kr+t.lr],tr:[],lod:[]},i=(_,S)=>{let w=_.p.length/3,C=new Float32Array(w*3),T=new Float32Array(w*3),m=.004;for(let b=0;b<w;b++){let M=_.p[b*3],A=_.p[b*3+1],P=_.p[b*3+2],R=e(M,A,P),D=e(M+m,A,P),U=e(M,A+m,P),X=e(M,A,P+m);C.set(R,b*3);let L=[D[0]-R[0],D[1]-R[1],D[2]-R[2],U[0]-R[0],U[1]-R[1],U[2]-R[2],X[0]-R[0],X[1]-R[1],X[2]-R[2]],F=_.n[b*3],k=_.n[b*3+1],Z=_.n[b*3+2],lt=(L[4]*L[8]-L[5]*L[7])*F+(L[7]*L[2]-L[8]*L[1])*k+(L[1]*L[5]-L[2]*L[4])*Z,ht=(L[5]*L[6]-L[3]*L[8])*F+(L[8]*L[0]-L[6]*L[2])*k+(L[2]*L[3]-L[0]*L[5])*Z,gt=(L[3]*L[7]-L[4]*L[6])*F+(L[6]*L[1]-L[7]*L[0])*k+(L[0]*L[4]-L[1]*L[3])*Z,tt=Math.hypot(lt,ht,gt)||1;T[b*3]=lt/tt,T[b*3+1]=ht/tt,T[b*3+2]=gt/tt}let y=new Ie;return y.setAttribute("position",new Fe(C,3)),y.setAttribute("normal",new Fe(T,3)),S&&y.setAttribute("color",new Fe(_.c,3)),y.setIndex(new Fe(_.i,1)),y},r=(_,S)=>{_=(_.index,_);let w=_.attributes.position.count,C=new Float32Array(w*3);for(let T=0;T<w;T++)C.set(S,T*3);return _.setAttribute("color",new Fe(C,3)),_.deleteAttribute("uv"),_},a=[.02,.02,.023],o=[],l=[],c=e(0,1.14,-.1),f=e(0,.95,-1.7),h=e(0,.78,1.7),u=e(0,.5,-1.93)[2],d=e(0,.4,2.4)[2],p=1.1*t.sx,v=t.ride;if(t.sp==="kuyruk"&&l.push(so(1.5,.3,0,f[1]+.1,u+.12,-.2,.03)),t.sp==="dudak"&&(l.push(so(1.75,.24,0,f[1]+.07,u+.1,-.1,.04)),l.push(kn(.5,.08,.5,0,h[1]+.02,h[2]+.12,.07)),o.push(kn(.42,.05,.03,0,h[1]+.02,h[2]+.375))),t.sp==="kanat"){o.push(so(1.86,.36,0,f[1]+.34,u+.1,-.14,.035));for(let _ of[1,-1])o.push(kn(.03,.34,.18,_*.52,f[1]+.16,u+.16,.2),kn(.02,.2,.42,_*.94,f[1]+.33,u+.1))}if(t.sp==="cati"&&l.push(so(1.25,.34,0,e(0,1.12,-.7)[1]+.03,e(0,1.12,-.7)[2]-.12,-.12,.03)),t.sp==="raf"||t.sp==="zirh"){let _=c[1]+.07,S=c[2];for(let w of[1,-1])o.push(Or(.022,1.5,w*.56,_,S,"z"));for(let w=-2;w<=2;w++)o.push(Or(.018,1.12,0,_,S+w*.32));o.push(kn(1.1,.1,.1,0,_+.05,S+.78)),o.push(Or(.04,1.7,0,.62+v,d+.06),Or(.04,1.5,0,.36+v,d+.05));for(let w of[.5,-.5])o.push(Or(.035,.5,w,.5+v,d+.06,"y"));o.push(kn(1.9,.06,.3,0,.2+v,d-.12))}if(t.sp==="zirh")for(let _ of[1,-1])o.push(kn(.05,.34,1.3,_*(p+.01),.48+v,.1),kn(.12,.05,1.5,_*(p+.04),.2+v,.1));if(t.sp==="lmp"){o.push(so(1.98,.42,0,f[1]+.3,u+.02,-.1,.04));for(let _ of[1,-1])o.push(kn(.025,.5,.55,_*1,f[1]+.12,u+.04));l.push(kn(.03,.4,1.25,0,f[1]+.16,u+.72,.05)),o.push(kn(1.9,.03,.34,0,.1,d-.1))}o.push(kn(1*t.sx,.13,.05,0,.56+v*.9,u+0),kn(.44,.11,.02,0,.55+v*.9,u-.03));for(let _ of[.46,-.46])o.push(Or(.05,.14,_,.3+v,u-.01,"z"));let g=_=>ni(_.map(S=>(S=S.index?S.toNonIndexed():S,S.deleteAttribute("uv"),S))),x=[1,-1].map(_=>kn(.34*t.sx,.045,.03,_*.72*t.sx,.6+v*.9,e(.72,.6,-1.88)[2]-.02,0,_*.16));for(let _ of[0,1,2]){let S=Rn.car,w={};for(let C of["paint","trim","glass","dark","hl","tl"]){let T=S[C][_]||S[C][1];w[C]=i(T,C==="dark"||C==="trim")}if(w.tl=ni([w.tl.toNonIndexed(),...x.map(C=>(C=C.toNonIndexed(),C.deleteAttribute("uv"),C))]),_===0){let C=[w.dark,...["wip","sig","chrome"].map(T=>i(S[T][0],1))];o.length&&C.push(r(g(o),a)),w.dark=ni(C.map(T=>T.toNonIndexed()))}else o.length&&_<2&&(w.dark=ni([w.dark.toNonIndexed(),r(g(o),a)]));l.length&&(w.paint=ni([w.paint.toNonIndexed(),(()=>{let C=g(l);return C.deleteAttribute("uv"),C})()])),n.lod[_]=w}for(let _ of[Br,kr]){let S=0;for(let w of[Rn.car.paint[0],Rn.car.trim[0]])for(let C=0;C<w.p.length;C+=3)Math.abs(w.p[C+2]-_)<.5&&w.p[C+1]>.5&&w.p[C+1]<.85&&(S=Math.max(S,w.p[C]));n.tr.push(S*t.sx-.3*t.wr*.95-.02)}return n.hood=[0,Math.max(e(0,.8,1.5)[1],.8)+.3,e(0,.8,1.42)[2]],n.eye=[0,e(0,1.02,.42)[1]-.02,e(0,1,.42)[2]],n.front=[0,.62+v,d+.12],n.top=c[1],n.back=[u,f[1]-.06],n.fr=[d,.62+v+t.hood*.6],Gu[s]=n}function Hu(){let s=[[.72,.31],[.93,.31],[.985,.25],[1,.18],[1,-.18],[.985,-.25],[.93,-.31],[.72,-.31],[.66,-.2],[.66,.2],[.72,.31]].map(([r,a])=>new dt(r,a)),t=new Aa(s,30);t.rotateZ(Math.PI/2),t.computeVertexNormals();let e=r=>ni(r.map(a=>{let o=a.index?a.toNonIndexed():a;return o.deleteAttribute("uv"),o})),n=r=>{let a=new Ie;return a.setAttribute("position",new Fe(r.p.slice(),3)),a.setAttribute("normal",new Fe(r.n.slice(),3)),a.setIndex(new Fe(r.i,1)),a},i=[0,1,2,3].map(r=>{let a=[];for(let l of[1,-1]){if(r===0){for(let u of["rim","rim2"]){let d=n(Rn.car[u][0]);d.scale(.88,.88,.88),l<0&&d.rotateY(Math.PI),a.push(d)}continue}let c=new Ea(.68,.035,8,30);c.rotateY(Math.PI/2),c.translate(l*.29,0,0),a.push(c);let f=(u,d,p,v=.27,g=.6)=>{let x=new tn(.07,d,u,1,1,1),_=x.attributes.position;for(let S=0;S<_.count;S++)_.getY(S)>0&&(_.setZ(S,_.getZ(S)*g),_.setX(S,_.getX(S)+.02));x.computeVertexNormals(),x.translate(l*v,d/2+.06,0),x.rotateX(p),a.push(x)};if(r===1)for(let u=0;u<10;u++)for(let d of[-.07,.07])f(.05,.62,u*Math.PI/5+d);if(r===2){let u=new Ce(.66,.6,.06,30);u.rotateZ(l*-Math.PI/2),u.translate(l*.26,0,0),a.push(u);for(let d=0;d<9;d++){let p=new tn(.05,.2,.045);p.translate(l*.29,.46,0),p.rotateX(d*Math.PI*2/9),a.push(p)}}if(r===3)for(let u=0;u<5;u++)f(.34,.62,u*Math.PI*.4,.26,.4);let h=new Ce(.12,.15,.09,14);h.rotateZ(l*-Math.PI/2),h.translate(l*.29,0,0),a.push(h)}let o=new Ce(.5,.5,.1,24);return o.rotateZ(Math.PI/2),a.push(o),e(a)});return{tire:t,rims:i}}function Uc(s,t,e){let n={uK:{value:e||0},uD:{value:0},uC:{value:new Gt},uH:{value:0},uT:{value:0}},i=new Gt(t),r=i.r*.3+i.g*.6+i.b*.1;n.uC.value.set(r>.3?"#14161b":"#dfe2e6");let a={color:i},o=s==="yuksek"?new Ca({...a,roughness:.42,metalness:.55,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1}):s==="orta"?new On({...a,roughness:.24,metalness:.45,envMapIntensity:1.05}):new pi(a),l=s!=="dusuk";return o.onBeforeCompile=c=>{Object.assign(c.uniforms,n),c.vertexShader=`varying vec3 vP;uniform float uD;
`+c.vertexShader.replace("#include <begin_vertex>","vec3 transformed=vec3(position);vP=position;float dn=sin(position.x*7.+position.z*5.3)*sin(position.y*9.+position.z*3.1);transformed-=normal*max(0.,dn)*uD*.13;"),c.fragmentShader=`varying vec3 vP;uniform float uK,uD,uH,uT;uniform vec3 uC;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float k=0.;float ax=abs(vP.x);if(uK>.5&&uK<1.5)k=step(.1,ax)*step(ax,.3);else if(uK<2.5&&uK>1.5)k=step(vP.y,.6);else if(uK<3.5&&uK>2.5)k=step(.0,sin((vP.z*1.+vP.y*1.6)*3.4))*step(vP.z,.6)*step(-1.7,vP.z);else if(uK<4.5&&uK>3.5){vec2 h=vec2(vP.z,vP.y+vP.x*.8)*7.;h.x+=.5*mod(floor(h.y),2.);vec2 f=abs(fract(h)-.5);k=step(max(f.x,f.y),.36)*smoothstep(.9,-1.2,vP.z);}else if(uK>4.5)k=step(.52,nn(vec2(vP.z*2.2+vP.x,vP.y*9.+vP.z*4.)))*step(vP.z,1.1);
  diffuseColor.rgb=mix(diffuseColor.rgb,uC,k);float sc=nn(vP.zy*5.+vP.x*3.)*.6+nn(vP.zy*17.)*.4;float dmg=smoothstep(1.-uD*.85,1.12-uD*.7,sc)*step(.02,uD);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.028,.026),dmg);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.85,dmg);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.35,.6,.8)*uH*(smoothstep(.16,0.,abs(vP.z-3.+uT*6.))*1.5+.05);`)},o.customProgramCacheKey=()=>"boya3"+s,o.u=n,o}function Wu(s){let t=n=>s==="dusuk"?new pi({color:n.color,vertexColors:!!n.vertexColors}):new On(n),e=s==="yuksek";return{trim:t({color:"#0b0c0e",roughness:.32,metalness:.35}),dark:t({color:"#ffffff",vertexColors:!0,roughness:.68,metalness:.15}),glass:e?new On({color:"#0a0e11",roughness:.03,metalness:0,transparent:!0,opacity:.62,envMapIntensity:1.5,side:ve}):t({color:"#0b1014",roughness:.05,metalness:.6}),rim:t({color:"#8b9097",roughness:.28,metalness:.9}),tire:t({color:"#141414",roughness:.93,metalness:0}),hl:new xn({color:"#dfe9f2"})}}var Jv={gudum(s){s.beginPath(),s.arc(.12,-.12,.36,0,7),s.fill(),s.lineWidth=.13,s.beginPath(),s.arc(.12,-.12,.62,2,3.9),s.stroke(),s.beginPath(),s.moveTo(-.38,.3),s.lineTo(-.78,.72),s.moveTo(-.1,.48),s.lineTo(-.36,.8),s.moveTo(-.58,.02),s.lineTo(-.84,.26),s.stroke()},dalga(s){s.lineWidth=.15;for(let t of[.3,.56,.82])s.beginPath(),s.arc(0,0,t,-.75,.75),s.stroke(),s.beginPath(),s.arc(0,0,t,Math.PI-.75,Math.PI+.75),s.stroke();s.beginPath(),s.arc(0,0,.13,0,7),s.fill()},atis(s){for(let t of[-.52,0,.52])s.beginPath(),s.moveTo(t,-.78+Math.abs(t)*.5),s.lineTo(t+.19,-.2+Math.abs(t)*.5),s.lineTo(t+.11,.5),s.lineTo(t-.11,.5),s.lineTo(t-.19,-.2+Math.abs(t)*.5),s.fill()},simsek(s){s.beginPath(),s.moveTo(.2,-.86),s.lineTo(-.5,.12),s.lineTo(-.06,.12),s.lineTo(-.24,.86),s.lineTo(.52,-.2),s.lineTo(.06,-.2),s.closePath(),s.fill()},mayin(s){s.beginPath(),s.arc(0,0,.4,0,7),s.fill(),s.lineWidth=.15;for(let t=0;t<8;t++){let e=t*Math.PI/4+.39;s.beginPath(),s.moveTo(Math.cos(e)*.4,Math.sin(e)*.4),s.lineTo(Math.cos(e)*.78,Math.sin(e)*.78),s.stroke()}},nitro(s){s.lineWidth=.2,s.lineJoin="miter";for(let t of[-.5,0,.5])s.beginPath(),s.moveTo(-.56,t+.32),s.lineTo(0,t-.14),s.lineTo(.56,t+.32),s.stroke()},kalkan(s){s.lineWidth=.15,s.beginPath(),s.moveTo(0,-.8),s.lineTo(.66,-.52),s.quadraticCurveTo(.66,.42,0,.84),s.quadraticCurveTo(-.66,.42,-.66,-.52),s.closePath(),s.stroke(),s.beginPath(),s.moveTo(0,-.5),s.lineTo(.36,-.34),s.quadraticCurveTo(.36,.24,0,.5),s.closePath(),s.fill()},tamir(s){s.beginPath(),s.rect(-.2,-.72,.4,1.44),s.rect(-.72,-.2,1.44,.4),s.fill()}};function qu(s,t,e,n,i,r){s.save(),s.translate(e,n),s.scale(i,i),s.fillStyle=s.strokeStyle=r,s.lineCap="butt",Jv[t](s),s.restore()}var Xu={};function Kp(s){if(!Xu[s]){let t=document.createElement("canvas");t.width=t.height=96,qu(t.getContext("2d"),s,48,48,42,qn[s].col),Xu[s]=t.toDataURL()}return Xu[s]}var Qi=s=>new Gt(s),$v=(s,t,e)=>s+(t-s)*e,pt=(s,t)=>s+Math.random()*(t-s),jv=Qi("#000"),Yn={};for(let s of Nr)Yn[s]=Qi(qn[s].col);var Yu=class{constructor(t,e){this.n=e;let n=new Na,i=new en(1,1);n.index=i.index,n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv);let r=o=>{let l=new ds(new Float32Array(e*o),o);return l.setUsage(qa),l};this.p=r(4),this.c=r(4),this.k=r(3),n.setAttribute("ip",this.p),n.setAttribute("ic",this.c),n.setAttribute("ik",this.k);let a=new Le({uniforms:{t:{value:t},me:{value:-1}},transparent:!0,depthWrite:!1,blending:Rl,blendSrc:Pl,blendDst:Fa,vertexShader:"uniform float me;attribute vec4 ip,ic;attribute vec3 ik;varying vec2 u;varying vec4 c;void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);m.xy+=mat2(o,s,-s,o)*position.xy*ip.w;gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.5,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}float i=ik.x;if(ik.z>=0.?abs(ik.z-me)>.5:(ik.z<-1.5&&abs(-ik.z-2.-me)<.5))gl_Position=vec4(9.,9.,9.,1.);u=(vec2(mod(i,8.),3.-floor(i/8.))+uv*.96+.02)/vec2(8.,4.);float f=exp(-pow(max(0.,-m.z)*.0028,2.));c=vec4(ic.rgb*f,ic.a*f);}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec4 c;void main(){vec4 a=texture2D(t,u);gl_FragColor=vec4(c.rgb*a.a,a.a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.m=new me(n,a),this.m.frustumCulled=!1,this.m.renderOrder=20,this.g=n,this.i=0}begin(){this.i=0}add(t,e,n,i,r,a,o,l,c,f,h=-1){let u=this.i;if(u>=this.n)return;this.i++;let d=this.p.array,p=this.c.array,v=u*4;d[v]=t,d[v+1]=e,d[v+2]=n,d[v+3]=i,p[v]=r,p[v+1]=a,p[v+2]=o,p[v+3]=l;let g=this.k.array;g[u*3]=c,g[u*3+1]=f||0,g[u*3+2]=h}end(){this.g.instanceCount=this.i;for(let t of[this.p,this.c,this.k])t.clearUpdateRanges(),t.addUpdateRange(0,this.i*t.itemSize),t.needsUpdate=!0}};function Qv(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d"),e=128,n=(a,o)=>{t.save(),t.translate(a%8*e+64,(a>>3)*e+64),t.beginPath(),t.rect(-63,-63,126,126),t.clip(),o(),t.restore()},i=a=>{let o=t.createRadialGradient(0,0,0,0,0,62);a.forEach(([l,c])=>o.addColorStop(l,`rgba(255,255,255,${c})`)),t.fillStyle=o,t.fillRect(-64,-64,128,128)};n(0,()=>i([[0,1],[.12,.75],[.35,.22],[.7,.05],[1,0]])),n(1,()=>{t.strokeStyle="#fff",t.lineWidth=6,t.beginPath(),t.arc(0,0,54,0,7),t.stroke()}),n(2,()=>i([[0,.7],[.5,.42],[1,0]])),n(3,()=>{i([[0,1],[.08,.6],[.25,.1],[1,0]]);let a=t.createLinearGradient(-62,0,62,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(-62,-2.5,124,5)}),n(5,()=>{t.strokeStyle="#fff",t.lineWidth=7;for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.beginPath(),t.moveTo(-50,-22),t.lineTo(-50,-50),t.lineTo(-22,-50),t.stroke()}),n(6,()=>{t.strokeStyle="#fff",t.lineWidth=8,t.beginPath(),t.moveTo(0,-52),t.lineTo(52,0),t.lineTo(0,52),t.lineTo(-52,0),t.closePath(),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.arc(0,0,9,0,7),t.fill()}),n(4,()=>{let a=t.createLinearGradient(-60,0,60,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"#fff"),t.fillStyle=a,t.fillRect(-60,-4,120,8)}),Nr.forEach((a,o)=>n(8+o,()=>{t.beginPath();for(let l=0;l<8;l++){let c=l*Math.PI/4+Math.PI/8;t.lineTo(Math.cos(c)*58,Math.sin(c)*58)}t.closePath(),t.fillStyle="rgba(255,255,255,.13)",t.fill(),t.strokeStyle="#fff",t.lineWidth=5,t.stroke(),qu(t,a,0,0,37,"#fff")}));for(let a=0;a<12;a++)n(16+a,()=>{t.fillStyle="#fff",t.beginPath(),t.moveTo(-34,-46),t.lineTo(34,-46),t.lineTo(34,12),t.lineTo(0,46),t.lineTo(-34,12),t.fill(),t.globalCompositeOperation="destination-out",t.font='900 52px "Barlow Condensed",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(a+1,0,-14)});let r=new qi(s);return r.colorSpace=Xn,r}var Zu=class extends ei{constructor(){super(),this.u={t:{value:null},toneMappingExposure:{value:1},b:{value:0},sat:{value:1},tm:{value:0},vg:{value:1}},this.q=new ws(new Le({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float b,sat,tm,vg;
#include <tonemapping_pars_fragment>
void main(){vec2 d=u-vec2(.5,.47);float r=dot(d,d);vec3 c=texture2D(t,u).rgb;if(b>.01){float k=b*smoothstep(.03,.34,r)*.075;for(int i=1;i<9;i++)c+=texture2D(t,u-d*k*float(i)/8.).rgb;c/=9.;}
  c=ACESFilmicToneMapping(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c*vec3(.965,1.,1.05),c*vec3(1.03,1.,.965),smoothstep(.05,.75,l));c*=1.-vg*r*.55;c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(u+tm,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;gl_FragColor=vec4(c,1.);}`})),this.needsSwap=!1,this.renderToScreen=!0}render(t,e,n){this.u.t.value=n.texture,this.u.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(null),this.q.render(t)}},Ku=class extends ei{constructor(t){super(),this.w=t,this.needsSwap=!1}render(t,e,n){t.setRenderTarget(n),this.w.drawViews(n.width,n.height)}},Fc=(s,t=ve)=>new Le({uniforms:{c:{value:Qi(s)},a:{value:1}},transparent:!0,depthWrite:!1,side:t,blending:ti,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float g=step(.93,fract(p.y*6.))*.25;gl_FragColor=vec4(c*(f*1.15+.03+g*f*.6)*a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Oc=class{constructor(t,e="yuksek"){this.q=e;let n=e==="yuksek",i=e!=="dusuk",r=this.r=new Ja({canvas:t,antialias:!n&&i,powerPreference:"high-performance",stencil:!1});r.shadowMap.enabled=i,r.shadowMap.type=vs,r.setPixelRatio(1),r.toneMapping=Er,r.toneMappingExposure=1.12,r.autoClear=!1;let a=this.s=new Wi;a.fog=new la("#000",.002),this.std=i,this.ti=-1;let o=Qv();this.sp=new Yu(o,2600),a.add(this.sp.m),this.P=[],this.rings=[],this.views=[],this.time=0,this.geo=We.map(h=>Vu(h.id)),this.mGl=i?new On({color:"#0a0f12",roughness:.06,metalness:.5}):new pi({color:"#0b1014"}),this.wg=Hu(),this.M=Wu(e),this.mTire=this.M.tire,this.mRim=this.M.rim,this.cars=[];let l=(h,u)=>{let d=new en(1,1);d.rotateX(-Math.PI/2);let p=new Qn(d,new xn(Object.assign({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4},u)),12);return p.frustumCulled=!1,p.renderOrder=2,a.add(p),p},c=(h,u)=>{let d=document.createElement("canvas");return d.width=d.height=128,h(d.getContext("2d")),new qi(d)};this.dSh=l(c(h=>{h.filter="blur(11px)",h.fillStyle="#000",h.fillRect(29,24,70,80)}),{opacity:i?.62:.85}),this.dUG=l(c(h=>{h.fillStyle="#000",h.fillRect(0,0,128,128);let u=h.createRadialGradient(64,64,10,64,64,64);u.addColorStop(0,"#fff"),u.addColorStop(.5,"#555"),u.addColorStop(1,"#000"),h.fillStyle=u,h.fillRect(0,0,128,128)}),{blending:ti}),this.dHL=l(c(h=>{let u=h.createImageData(128,128);for(let d=0;d<128;d++)for(let p=0;p<128;p++){let v=1-d/127,g=(p-63.5)/64,x=.16+v*.75,_=Math.exp(-Math.pow(g/x,2)*2.6)*Math.pow(1-v,1.3)*Math.min(1,v*9)*1.1,S=(d*128+p)*4;u.data[S]=u.data[S+1]=u.data[S+2]=Math.min(255,_*255),u.data[S+3]=255}h.putImageData(u,0,0)}),{blending:ti,color:"#2a2a28"}),this.dSh.renderOrder=1.5,this.wT=new Qn(this.wg.tire,this.mTire,48),this.wR=this.wg.rims.map(h=>new Qn(h,this.mRim,48)),this.wA=[this.wT,...this.wR];for(let h of this.wA)h.frustumCulled=!1,h.castShadow=!0,h.receiveShadow=!0,a.add(h);this.sun=new Sr("#fff",1),this.hem=new La("#fff","#fff",1),a.add(this.sun,this.sun.target,this.hem);{let h=this.sun.shadow,u=n?78:62;h.mapSize.set(n?3072:1536,n?3072:1536),Object.assign(h.camera,{left:-u,right:u,top:u,bottom:-u,near:20,far:420}),h.bias=-4e-4,h.normalBias=.06,this.shK=u}let f=new ms(1,24,16);this.domeM=Fc(qn.simsek.col,mi),this.domes=[...Array(12)].map(()=>{let h=new me(f,this.domeM);return h.visible=!1,h.renderOrder=10,a.add(h),h}),this.sph=f,this.rm=[...Array(10)].map(()=>{let h=new me(new Ce(1,.96,.16,48,1,!0),Fc("#ffffff"));return h.visible=!1,h.renderOrder=11,a.add(h),h}),this.wave=[...Array(4)].map(()=>{let h=new me(f,Fc(qn.dalga.col,mi));return h.visible=!1,h.renderOrder=11,a.add(h),h}),this.wv=[];{let h=this.skN=900,u=new Ie;u.setAttribute("position",new Fe(new Float32Array(h*12),3).setUsage(qa)),u.setAttribute("al",new Fe(new Float32Array(h*4),1).setUsage(qa));let d=[];for(let p=0;p<h;p++){let v=p*4;d.push(v,v+1,v+2,v+1,v+3,v+2)}u.setIndex(d),this.sk=new me(u,new Le({transparent:!0,depthWrite:!1,side:ve,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"})),this.sk.frustumCulled=!1,this.sk.renderOrder=1.2,a.add(this.sk),this.skI=0,this.skL={}}this.bl=[...Array(6)].map(()=>{let h=new Ie;h.setAttribute("position",new Fe(new Float32Array(90),3));let u=[];for(let p=0;p<14;p++)u.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2);h.setIndex(u);let d=new me(h,new xn({color:new Gt(3,5,9),transparent:!0,blending:ti,depthWrite:!1,side:ve,fog:!1}));return d.visible=!1,d.frustumCulled=!1,a.add(d),{m:d,l:0}});{let h=[],u=[];for(let p=0;p<64;p++){let v=p/64*6.283+Math.random()*.08,g=.006+Math.random()*.012,x=.62+Math.random()*.32;for(let[_,S]of[[x,0],[1.7,-g],[1.7,g]])h.push(Math.cos(v+S)*_,Math.sin(v+S)*_,0),u.push(p,_===x?0:1)}let d=new Ie;d.setAttribute("position",new oe(h,3)),d.setAttribute("q",new oe(u,2)),this.lines=new me(d,new Le({uniforms:{a:{value:0},t:{value:0},c:{value:new Gt}},transparent:!0,depthTest:!1,depthWrite:!1,blending:ti,side:ve,vertexShader:"attribute vec2 q;varying float v;uniform float t;void main(){float n=fract(sin(q.x*12.99+floor(t*22.)*7.3)*4375.5);v=q.y*step(.52,n)*n;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying float v;uniform float a;uniform vec3 c;void main(){gl_FragColor=vec4(c*v*a*.09,1.);}"})),this.lines.frustumCulled=!1,this.lines.renderOrder=60,this.lines.visible=!1,a.add(this.lines)}n&&(this.rt=new He(16,16,{type:Ze,samples:4}),this.cmp=new Rc(r,this.rt),this.cmp.addPass(new Ku(this)),this.bloom=new Fr(new dt(256,256),.15,.5,1.05),this.cmp.addPass(this.bloom),this.fin=new Zu,this.cmp.addPass(this.fin)),this.tc=new Gt,this.ze=new be().makeScale(0,0,0),this.mm=new be,this.o=new qe,this.o.rotation.order="YXZ",this.w=new qe,this.nc=no.map(h=>h[1]&&h[1]!=="oto"?Qi(h[1]):null),this.tcN=Ac.map(h=>Qi(h[1])),this.load(Dp())}load(t){if(t===this.ti)return;ja(t),this.ti=t,this.world&&(this.s.remove(this.world.g),this.world.g.traverse(n=>{if(n.isInstancedMesh&&n.dispose(),n.geometry&&n.geometry.dispose(),n.material){for(let i of["map","roughnessMap","normalMap"])n.material[i]&&n.material[i].isCanvasTexture&&n.material[i].dispose();n.material.dispose()}}),this.envT&&this.envT.dispose(),this.skyT.dispose());let e=this.th=Dc[kt.theme];this.s.fog.color.set(e.fog),this.s.fog.density=e.fd,this.skyT=Ou(this.r,e,this.q==="yuksek"?4096:2048),this.envT=this.std?Bu(this.r,this.skyT):null,this.s.environment=this.envT&&this.envT.texture,this.s.environmentIntensity=e.env,this.r.toneMappingExposure=e.exp,this.bloom&&(this.bloom.strength=e.bloom),this.fin&&(this.fin.u.sat.value=e.sat),this.sd=new G(...e.sun[0]).normalize(),this.sun.color.set(e.sun[1]),this.sun.intensity=e.sun[2]*(this.std?1:.8),this.hem.color.set(e.hemi[0]),this.hem.groundColor.set(e.hemi[1]),this.hem.intensity=e.hemi[2]*(this.std?.5:3.6),this.world=qp(this.q,this.skyT),this.s.add(this.world.g),this.park(),this.P.length=0,this.sk.geometry.attributes.al.array.fill(0),this.sk.geometry.attributes.al.needsUpdate=!0,this.skL={}}park(){let t=this.world.parked;if(!t.length)return;let e=[0,1,4,5,2],n=["#c9ccce","#23262a","#6d7378","#5a2320","#24364d","#8b8574"],i=new qe,r=this.world.g,a=h=>Uc(this.q==="yuksek"?"orta":this.q,"#ffffff",0),o={};t.forEach((h,u)=>{let d=Math.floor(h[0]/190)+"_"+Math.floor(h[2]/190)+"_"+u%2;(o[d]=o[d]||[]).push(h)});let l=0,c=a(),f={trim:this.M.trim.clone(),dark:this.M.dark.clone(),glass:this.mGl.clone(),tire:this.M.tire.clone(),rim:this.M.rim.clone()};for(let h in o){let u=o[h],d=this.geo[e[l++%e.length]];for(let[p,v]of[["paint",c],["trim",f.trim],["dark",f.dark],["glass",f.glass]]){let g=new Qn(d.lod[2][p].clone(),v,u.length);u.forEach((x,_)=>{i.position.set(x[0],x[1],x[2]),i.rotation.set(0,x[3],0),i.scale.setScalar(1),i.updateMatrix(),g.setMatrixAt(_,i.matrix),v===c&&g.setColorAt(_,Qi(n[x[5]]))}),g.castShadow=p==="paint",g.receiveShadow=!0,g.computeBoundingSphere(),r.add(g)}for(let[p,v]of[[this.pTire=this.pTire||new Ce(1,1,.6,14).rotateZ(Math.PI/2),f.tire],[this.pRim=this.pRim||new Ce(.62,.62,.64,10).rotateZ(Math.PI/2),f.rim]]){let g=new Qn(p.clone(),v,u.length*4);u.forEach((x,_)=>{for(let S=0;S<4;S++){let w=S<2?0:1,C=(S%2?1:-1)*d.tr[w],T=d.wb[w],m=Math.sin(x[3]),y=Math.cos(x[3]);i.position.set(x[0]+y*C+m*T,x[1]+d.wr,x[2]-m*C+y*T),i.rotation.set(0,x[3],0),i.scale.setScalar(d.wr),i.updateMatrix(),g.setMatrixAt(_*4+S,i.matrix)}}),g.computeBoundingSphere(),r.add(g)}}}resize(t,e,n){let i=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));i===this.W&&r===this.H||(this.W=i,this.H=r,this.r.setSize(i,r,!1),this.cmp&&this.cmp.setSize(i,r))}setCars(t){for(let e of this.cars)this.s.remove(e.g),e.mats.forEach(n=>n.dispose());this.P.length=0,this.cars=t.map(e=>{let n=this.geo[e.car],i=new Fn;i.rotation.order="YXZ";let r=Qi(pn[e.col]),a=Uc(this.q,pn[e.col],e.kap),o=new xn({color:"#ff1a2a"}),l=Fc(qn.kalkan.col),c=this.M,f=new ua;for(let u of[0,1,2]){let d=new Fn;for(let[p,v]of[["paint",a],["trim",c.trim],["dark",c.dark],["hl",c.hl],["tl",o],["glass",c.glass]]){let g=new me(n.lod[u][p],v);g.castShadow=p!=="hl"&&p!=="tl",g.receiveShadow=!0,d.add(g)}f.addLevel(d,[0,20,55][u],.05)}i.add(f);let h=new me(this.sph,l);return h.position.y=.65,h.visible=!1,h.renderOrder=12,i.add(h),this.s.add(i),{g:i,G:n,lod:f,col:r,tl:o,S:h,sh:l,paint:a,mats:[a,o,l],spin:0,num:e.num||0,rim:e.rim|0,neon:(e.neon|0)===1?r:this.nc[e.neon|0],nit:this.tcN[e.nit|0]||this.tcN[0],heal:0}}),this.rc=[0,0,0,0];for(let e of this.cars)e.rs=this.rc[e.rim]++;this.skL={}}part(t,e,n,i,r,a,o,l,c,f,h,u,d,p,v){this.P.length>1100&&this.P.shift(),this.P.push({x:t,y:e,z:n,vx:i,vy:r,vz:a,l:o,L:o,s0:l,s1:c,r:f,g:h,b:u,a:d,k:p||0,gr:v&&v.gr||0,dr:v&&v.dr||0,rot:v&&v.rot||0,gy:e-1})}ring(t,e,n,i,r,a){let o=this.rm[(this.ri=(this.ri||0)+1)%10];o.visible=!0,o.position.set(t,e,n),o.material.uniforms.c.value.set(a),this.rings=this.rings.filter(l=>l.m!==o),this.rings.push({m:o,r:i,l:r,L:r})}events(t){for(let e of t){let n=r=>Math.round(r*(this.std?1:.5)),i=e.c!==void 0&&this.cars[e.c];if(i&&e.t==="block"&&(i.blk=1),i&&e.t==="use"&&e.k==="tamir"&&(i.heal=1),(e.t==="bolt"||e.t==="zap")&&this.bolt(e.x,e.y,e.z,e.t==="zap"?9:46),e.t==="land"&&e.p>5){for(let r=0;r<n(Math.min(16,e.p));r++){let a=pt(0,6.28),o=pt(2,6);this.part(e.x+Math.cos(a),e.y+.2,e.z+Math.sin(a),Math.cos(a)*o,pt(.3,1.6),Math.sin(a)*o,pt(.4,.8),.8,2.8,.45,.42,.38,.24,2)}if(e.p>13)for(let r=0;r<10;r++)this.part(e.x,e.y+.2,e.z,pt(-7,7),pt(1,4),pt(-7,7),.35,.22,.04,3,1.9,.7,0,0,{gr:20})}if(e.t==="sbreak"){let r=Yn.kalkan;for(let a=0;a<n(e.q?8:26);a++){let o=pt(0,6.28);this.part(e.x+Math.cos(o)*1.6,e.y+pt(.2,1.6),e.z+Math.sin(o)*1.6,Math.cos(o)*pt(3,11),pt(1,6),Math.sin(o)*pt(3,11),pt(.3,.6),.5,.05,r.r*2,r.g*2,r.b*2,0,3,{gr:12})}}if(e.t==="fall"&&kt.theme==="sahil")for(let r=0;r<n(24);r++)this.part(e.x+pt(-2,2),-2,e.z+pt(-2,2),pt(-3,3),pt(6,17),pt(-3,3),pt(.7,1.2),1,3,.5,.55,.6,.35,2,{gr:20});if(e.t==="boom"){for(let r=0;r<n(40);r++){let a=pt(0,6.28),o=pt(4,20);this.part(e.x,e.y,e.z,Math.cos(a)*o,pt(2,16),Math.sin(a)*o,pt(.4,1.1),pt(.12,.32),.05,3,pt(.8,1.6),.35,0,0,{gr:22})}for(let r=0;r<n(16);r++){let a=pt(0,6.28),o=pt(1,8);this.part(e.x,e.y,e.z,Math.cos(a)*o,pt(1,7),Math.sin(a)*o,pt(.3,.6),1.6,pt(3.6,5.5),1.7,.62,.16,.35,2,{dr:2.4})}for(let r=0;r<n(12);r++)this.part(e.x+pt(-1,1),e.y,e.z+pt(-1,1),pt(-3,3),pt(2,6),pt(-3,3),pt(1.2,2.2),2.5,pt(7,11),.03,.03,.045,.6,2,{dr:1});this.part(e.x,e.y,e.z,0,0,0,.16,8,13,2.2,1.4,.7,0,0)}else if(e.t==="burst"){let r=e.k==="varil"?Qi("#ff7a1e"):Yn[e.k]||Yn.atis,a=e.k!=="atis";for(let o=0;o<n(a?26:12);o++){let l=pt(0,6.28),c=pt(4,a?18:11);this.part(e.x,e.y,e.z,Math.cos(l)*c,pt(1,11),Math.sin(l)*c,pt(.25,.7),pt(.12,.3),.04,r.r*1.6+1.1,r.g*1.6+.7,r.b*1.6+.3,0,0,{gr:18})}if(this.part(e.x,e.y,e.z,0,0,0,.15,a?5:2.4,a?8:3.6,r.r*1.2+.6,r.g*1.2+.4,r.b*1.2+.2,0,0),a){this.ring(e.x,e.y-.4,e.z,e.k==="varil"?10:8,.4,e.k==="varil"?"#ff8a3d":qn[e.k].col);for(let o=0;o<n(8);o++)this.part(e.x+pt(-1,1),e.y,e.z+pt(-1,1),pt(-3,3),pt(2,5),pt(-3,3),pt(.7,1.4),1.4,pt(3.4,6),.06,.055,.05,.45,2,{dr:1})}}else if(e.t==="wave"){this.wv.push({c:e.c,r:1}),this.ring(e.x,e.y+.2,e.z,19,.44,qn.dalga.col);let r=Yn.dalga;for(let a=0;a<n(30);a++){let o=a/30*6.28;this.part(e.x,e.y+.5,e.z,Math.cos(o)*30,pt(0,2),Math.sin(o)*30,.4,.6,.2,r.r*1.1,r.g*1.1,r.b*1.1,0,0)}}else if(e.t==="scrape")for(let r=0;r<Math.min(9,2+e.p*.4);r++)this.part(e.x,e.y,e.z,pt(-6,6),pt(1,7),pt(-6,6),pt(.15,.45),.1,.03,3,2,.9,0,0,{gr:20});else if(e.t==="spark")for(let r=0;r<6;r++)this.part(e.x,e.y,e.z,pt(-8,8),pt(1,8),pt(-8,8),.3,.1,.03,3,2,.9,0,0,{gr:18});else if(e.t==="pick"){let r=Yn[e.k];for(let a=0;a<12;a++){let o=a/12*6.28;this.part(e.x,e.y,e.z,Math.cos(o)*7,pt(1,6),Math.sin(o)*7,.3,.25,.04,r.r*1.4,r.g*1.4,r.b*1.4,0,0)}}else if(e.t==="block")this.ring(e.x,e.y+.5,e.z,5,.3,qn.kalkan.col);else if(e.t==="spawn")this.ring(e.x,e.y+.3,e.z,7,.5,"#ffffff");else if(e.t==="use"&&e.k==="tamir")for(let r=0;r<16;r++)this.part(e.x+pt(-1.3,1.3),e.y+pt(0,1),e.z+pt(-1.6,1.6),0,pt(4,9),0,.6,.6,.1,1.2,1.5,2,0,0);else if(e.t==="fin"){let r=Zt(0);for(let a=0;a<50;a++){let o=Qi(pn[a%10]);this.part(r.x+pt(-9,9)*r.tz,r.y+8,r.z+pt(-9,9)*-r.tx,pt(-4,4),pt(2,7),pt(-4,4),pt(1.4,2.6),.22,.2,o.r*.7,o.g*.7,o.b*.7,.9,2,{gr:6,dr:1.2})}}}}bolt(t,e,n,i){let r=this.bl[this.bi=((this.bi||0)+1)%6],a=r.m.geometry.attributes.position,o=a.array,l=0,c=0,f=pt(0,3.14),h=i>20?.32:.12;for(let d=0;d<15;d++){let p=d/14;d<14?(l=pt(-1,1)*i*.055*Math.min(1,(1-p)*3),c=pt(-1,1)*i*.055*Math.min(1,(1-p)*3)):l=c=0;for(let v of[0,1]){let g=(d*2+v)*3,x=(v?1:-1)*h*(1.2-p*.7);o[g]=t+l+Math.cos(f)*x,o[g+1]=e+i*(1-p),o[g+2]=n+c+Math.sin(f)*x}}a.needsUpdate=!0,r.l=.26,r.m.visible=!0,this.part(t,e+.5,n,0,0,0,.22,9,14,1,2,4,0,0);let u=Yn.simsek;for(let d=0;d<12;d++)this.part(t,e+.3,n,pt(-10,10),pt(2,10),pt(-10,10),.35,.4,.05,u.r*3,u.g*3,u.b*3,0,0,{gr:20})}skid(t,e,n,i,r,a,o){let l=t*2+e,c=this.skL[l],f=.13,h=[n[0]-o*f,i,n[2]+a*f,n[0]+o*f,i,n[2]-a*f];if(r<=0){this.skL[l]=null;return}if(!(c&&Math.hypot(c.a[0]-h[0],c.a[2]-h[2])<.7)){if(c&&Math.hypot(c.a[0]-h[0],c.a[2]-h[2])<6){let u=this.skI=(this.skI+1)%this.skN,d=this.sk.geometry.attributes.position,p=this.sk.geometry.attributes.al;d.array.set(c.a,u*12),d.array.set(h,u*12+6),p.array.set([c.l,c.l,r,r],u*4),this.skD=1}this.skL[l]={a:h,l:r}}}update(t,e){this.time+=e,this.world.tick(this.time),this.lines.material.uniforms.t.value=this.time;let n=this.sp,i=this.o,r=this.w,a=this.time;n.begin();for(let o of this.world.lamps)n.add(o[0],o[1],o[2],1.7,.9*this.th.lamp,.68*this.th.lamp,.4*this.th.lamp,0,0);{let o=(Math.sin(a*3)*.5+.5)**2;for(let l of this.world.reds)n.add(l[0],l[1],l[2],1.3,1.5*o,.09*o,.05*o,0,0)}if(e>0)for(let o of Nc)Math.random()<.05*e*60&&this.part(o[0],o[1],o[2],pt(2,4),pt(4,6),pt(-1,1),pt(5,8),4,19,.42,.42,.41,.16,2);t.hz.forEach(o=>{if(o.k==="alev")if(o.on){if(n.add(o.x,o.y+1,o.z,4,.22,.08,.015,0,0),e>0)for(let l=0;l<(this.std?3:1);l++)this.part(o.x+pt(-.7,.7),o.y+.2,o.z+pt(-.7,.7),pt(-1.4,1.4),pt(9,16),pt(-1.4,1.4),pt(.25,.5),.9,pt(1.6,2.6),.8,.27,.045,.3,2)}else n.add(o.x,o.y+.4,o.z,2.6,.7,.22,.03,0,0)}),this.world.barrels.forEach((o,l)=>{o.visible=!t.solids[l].off}),t.pads.forEach((o,l)=>{if(o.cd>0)return;let c=Yn[o.type],f=o.y+1.25+Math.sin(a*2.1+l)*.1;n.add(o.x,f,o.z,2.5,c.r*.05,c.g*.05,c.b*.05,.62,2),n.add(o.x,f,o.z,1.75,c.r*1.25+.05,c.g*1.25+.05,c.b*1.25+.05,.25,8+Nr.indexOf(o.type)),n.add(o.x,o.y+.12,o.z,1.7,c.r*.22,c.g*.22,c.b*.22,0,0)}),t.cars.forEach((o,l)=>{let c=this.cars[l];if(!c)return;let f=o.dead>0,h=!f&&!(o.ghost>0&&Math.floor(a*14)%2);c.g.visible=h;let u=c.G,d=o.air?o.ry:o.y,p=Math.max(0,o.y-d);c.g.position.set(o.x,o.y+(o.sus||0)*.55,o.z),c.g.rotation.set(o.pitch+(o.v>5&&o.in.b?.022:0)-(o.bo||o.nitro>0?.02:0),o.h,-o.roll);let v=1-o.hp/We[o.car].hp;if(c.paint.u.uD.value+=(Math.max(0,v*1.15-.12)-c.paint.u.uD.value)*Math.min(1,e*4+.001),c.heal=Math.max(0,c.heal-e*1.4),c.paint.u.uH.value=c.heal>0?1:0,c.paint.u.uT.value=1-c.heal,c.blk=Math.max(0,(c.blk||0)-e*3.5),c.sh.uniforms.a.value=.6+c.blk*1.6,c.spin+=o.v*e/u.wr,c.tl.color.setRGB(1,.035,.03).multiplyScalar(o.in.b?5:.75),c.S.visible=o.shield>0,c.S.visible){let y=1+c.blk*.14;c.S.scale.set(1.6*y,1.25*y,2.75*y)}let g=h?1:0,x=o.air?0:o.pitch,_=g/(1+p*.16);i.position.set(o.x,d+.035,o.z),i.rotation.set(x,o.h,0),i.scale.set(3.5*_,1,6.6*_),i.updateMatrix(),this.dSh.setMatrixAt(l,i.matrix);let S=o.nitro>0||o.bo?c.nit:o.shock>0?Yn.simsek:o.shield>0?Yn.kalkan:null,w=S||c.neon||jv;i.scale.set(4.6*g,1,7*g),i.updateMatrix(),this.dUG.setMatrixAt(l,i.matrix),this.dUG.setColorAt(l,this.tc.copy(w).multiplyScalar((S?.34:.24)*(kt.theme==="sahil"?.6:1)/(1+p*.35))),i.scale.set(15*g,1,26*g*(o.air?.6:1)),i.position.x+=Math.sin(o.h)*14.6,i.position.z+=Math.cos(o.h)*14.6,i.position.y-=Math.sin(x)*14.6-.02,i.rotation.y=o.h+Math.PI,i.rotation.x=-x,i.updateMatrix(),this.dHL.setMatrixAt(l,kt.theme==="sahil"?this.ze:i.matrix),c.g.updateMatrix();for(let y=0;y<4;y++){let b=y<2,M=y%2?1:-1;r.position.set(M*u.tr[b?0:1],u.wr-(o.sus||0)*.5-(o.air?.1:0),u.wb[b?0:1]),r.rotation.set(0,0,0),r.rotation.order="YXZ",r.rotation.y=b?-o.in.st*.42:0,r.rotation.x=c.spin%6.283,r.scale.setScalar(h?u.wr:0),r.updateMatrix(),this.mm.multiplyMatrices(c.g.matrix,r.matrix),this.wT.setMatrixAt(l*4+y,this.mm),this.wR[c.rim].setMatrixAt(c.rs*4+y,this.mm)}if(!h)return;let C=Math.sin(o.h),T=Math.cos(o.h),m=(y,b,M)=>[o.x-T*y+C*M,o.y+b-M*Math.sin(o.pitch),o.z+C*y+T*M];for(let y of[.62,-.62]){let b=m(y*.95,u.back[1],u.back[0]-.06);o.in.b&&n.add(b[0],b[1]-.1,b[2],.7,.62,.03,.02,0,0),kt.theme!=="sahil"&&(b=m(y*.95,u.fr[1],u.fr[0]-.1),n.add(b[0],b[1],b[2],.75,.5,.52,.5,0,0))}if(c.num&&n.add(o.x,o.y+2.75,o.z,1,c.col.r*1.2+.12,c.col.g*1.2+.12,c.col.b*1.2+.12,.9,15+c.num,0,-2-l),o.lock>=0&&t.cars[o.lock]&&!(o.dead>0)){let y=t.cars[o.lock],b=Math.min(1,o.lockT/.5),M=3.2+(1-b)*4;n.add(y.x,y.y+.8,y.z,M,2.4,b<1?1.6:.25,b<1?.5:.15,0,b<1?5:6,b<1?a*3:0,l)}if(e>0){let y=e*60;if(o.nitro>0||o.bo)for(let A of[.5,-.5]){let P=c.nit,R=o.nitro>0?1.25:.85,D=m(A*.92,.32+(u.wr-.36),u.back[0]-.12);for(let U of[0,.5])this.part(D[0]-C*o.v*e*U,D[1],D[2]-T*o.v*e*U,C*o.v*.82,pt(-.2,.5),T*o.v*.82,.1*R,.42*R,.06,P.r*1.5+.25,P.g*1.5+.25,P.b*1.5+.25,0,0);n.add(D[0],D[1],D[2],.7*R,P.r*1.1+.35,P.g*1.1+.35,P.b*1.1+.35,0,0)}let b=!o.air&&(o.drift>.3?Math.min(1,Math.abs(o.vl||0)/9):o.in.b&&o.v>22?.55:0);for(let A of[0,1]){let P=m((A?1:-1)*u.tr[1],.2,u.wb[1]);if(this.skid(l,A,P,o.y+.028,b*.62,C,T),b>.12&&Math.random()<(this.std?1:.4)*y*Math.min(1,b+.4)){let R=kt.theme==="sahil"?.62:kt.theme==="sanayi"?.46:.38;this.part(P[0],P[1],P[2],C*o.v*.22+pt(-1.2,1.2),pt(.6,2.2),T*o.v*.22+pt(-1.2,1.2),pt(.7,1.5),.7,pt(3,5.4),R,R*.98,R,.2*b+.05,2)}}if(o.shock>0&&Math.random()<.7*y){let A=m(pt(-1,1),pt(.3,1.4),pt(-2,2));this.part(A[0],A[1],A[2],C*o.v+pt(-3,3),pt(-2,3),T*o.v+pt(-3,3),.18,1.5,.4,.5,1.4,3,0,4,{rot:pt(0,6)})}let M=o.hp/We[o.car].hp;if(M<.35&&Math.random()<.45*y){let A=m(0,.9,1.2);this.part(A[0],A[1],A[2],C*o.v*.5,pt(2,4),T*o.v*.5,.9,.7,2.8,.02,.02,.03,.5,2),M<.2&&this.part(A[0],A[1],A[2],C*o.v*.8,pt(1,3),T*o.v*.8,.25,.9,.2,2.4,.8,.15,0,0)}}});for(let o of[this.dSh,this.dUG,this.dHL,...this.wA]){let l=this.wR.indexOf(o);o.count=l>=0?this.rc[l]*4:t.cars.length*(o===this.wT?4:1),o.visible=o.count>0,o.instanceMatrix.needsUpdate=!0}this.skD&&(this.skD=0,this.sk.geometry.attributes.position.needsUpdate=this.sk.geometry.attributes.al.needsUpdate=!0);for(let o of this.bl)o.l>0&&(o.l-=e,o.m.visible=o.l>0&&Math.random()<.8);this.wv=this.wv.filter(o=>{let l=t.cars[o.c];return o.r+=44*e,o.r<18&&l}),this.wave.forEach((o,l)=>{let c=this.wv[l];if(o.visible=!!c,c){let f=t.cars[c.c];o.position.set(f.x,f.y+.3,f.z),o.scale.set(c.r,c.r*.42,c.r),o.material.uniforms.a.value=1.3*(1-c.r/19)}}),this.dUG.instanceColor&&(this.dUG.instanceColor.needsUpdate=!0);for(let o of t.shots){let l=Yn[o.k];o.k==="gudum"?(n.add(o.x,o.y,o.z,3,l.r*1,l.g*1,l.b*1,0,0),n.add(o.x,o.y,o.z,.8,3,2.4,2,0,0),n.add(o.x,o.y,o.z,1.4,l.r*1.6,l.g*1.6,l.b*1.6,0,1,a*6),e>0&&this.part(o.x+pt(-.3,.3),o.y+pt(-.3,.3),o.z+pt(-.3,.3),0,0,0,.35,.8,.15,l.r*1.1,l.g*1.1,l.b*1.1,0,0)):(n.add(o.x,o.y,o.z,1.4,l.r*2,l.g*2,l.b*2,0,0),n.add(o.x,o.y,o.z,.45,3,2.6,2,0,0),e>0&&this.part(o.x,o.y,o.z,0,0,0,.16,1,.2,l.r*1.6,l.g*1.6,l.b*1.6,0,0))}for(let o of t.mines){let l=Yn.mayin,c=.7+.5*Math.sin(a*9+o.x);n.add(o.x,o.y+.6,o.z,2.2,.02,.01,.02,.6,2),n.add(o.x,o.y+.6,o.z,1.5,l.r*1.7,l.g*1.7,l.b*1.7,0,8+Nr.indexOf("mayin"),a*2),n.add(o.x,o.y+.6,o.z,2.6*c,l.r*.5,l.g*.5,l.b*.5,0,0),n.add(o.x,o.y+.25,o.z,3.4+1.6*((a*1.6+o.x)%1),l.r*.5,l.g*.5,l.b*.5,0,1)}this.domes.forEach((o,l)=>{let c=t.domes[l];if(o.visible=!!c&&!(c.arm>0),c&&c.arm>0&&n.add(c.x,c.y+.5,c.z,9*(1+c.arm),.3,.9,2,0,1),o.visible){if(o.position.set(c.x,c.y,c.z),o.scale.set(4.6,5.2,4.6),e>0&&Math.random()<.6){let f=Yn.simsek,h=pt(0,6.28);this.part(c.x+Math.cos(h)*3.4,c.y+pt(.3,4),c.z+Math.sin(h)*3.4,0,0,0,.14,3,1.5,f.r*2,f.g*2.4,f.b*2.6,0,4,{rot:pt(0,6)})}n.add(c.x,c.y+1.6,c.z,8,.05,.22,.55,0,0)}}),this.domeM.uniforms.a.value=.6+.2*Math.sin(a*17);for(let o of this.P){if(o.l-=e,o.l<=0)continue;if(o.vy-=o.gr*e,o.dr){let h=Math.exp(-o.dr*e);o.vx*=h,o.vy*=h,o.vz*=h}o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e;let l=1-o.l/o.L,c=1-l*l,f=o.k===2&&o.a>0&&o.r<1?o.a*c*1.05:c;n.add(o.x,o.y,o.z,$v(o.s0,o.s1,l),o.r*f,o.g*f,o.b*f,o.a*c,o.k,o.rot)}this.P=this.P.filter(o=>o.l>0),this.rings=this.rings.filter(o=>{if(o.l-=e,o.l<=0)return o.m.visible=!1,!1;let l=1-o.l/o.L,c=1-Math.pow(1-l,3);return o.m.scale.set(o.r*c,8*(1-l)+1,o.r*c),o.m.material.uniforms.a.value=(1-l)*2,!0}),n.end()}drawViews(t,e){let n=this.r;n.setScissorTest(!0);for(let i of this.views){let r=Math.round(i.rect[0]*t),a=Math.round(i.rect[1]*e),o=Math.round(i.rect[2]*t),l=Math.round(i.rect[3]*e),c=n.getRenderTarget();if(c?(c.viewport.set(r,a,o,l),c.scissor.set(r,a,o,l),c.scissorTest=!0,n.setRenderTarget(c)):(n.setViewport(r,a,o,l),n.setScissor(r,a,o,l)),i.cam.aspect!==o/l&&(i.cam.aspect=o/l),i.cam.updateProjectionMatrix(),this.world.sky.position.copy(i.cam.position),this.std){let p=this.views.length<=(this.q==="yuksek"?2:1);this.sun.castShadow!==p&&(this.sun.castShadow=p);let v=new G(0,0,-1).applyQuaternion(i.cam.quaternion);v.y=0,v.normalize().multiplyScalar(this.shK*.62);let g=2*this.shK/this.sun.shadow.mapSize.x,x=this.sun.target.position;x.copy(i.cam.position).add(v),x.x=Math.round(x.x/g/8)*g*8,x.y=Math.round(x.y*2)/2,x.z=Math.round(x.z/g/8)*g*8,this.sun.position.copy(x).addScaledVector(this.sd,210),this.sun.target.updateMatrixWorld()}for(let p of this.cars)for(let v of p.lod.levels){let g=v.object.children;g[g.length-1].visible=!(i.mode===3&&!i.back&&this.cars[i.own]===p)}let f=i.own!==void 0&&this.cars[i.own],h=f&&i.mode===4&&f.g.visible;h&&this.hideCars([i.own],!0);let u=this.views.length>2?10:this.q==="yuksek"?20:12;for(let p of this.cars)p.lod.levels[1].distance=this.q==="dusuk"?f===p&&this.views.length===1?14:7:u;this.sp.m.material.uniforms.me.value=i.own===void 0?-1:i.own,this.lines.visible=(i.sp||0)>.02,this.lines.material.uniforms.a.value=i.sp||0,this.lines.material.uniforms.c.value.set(i.spc||"#ffffff"),this.sp.m.material.uniformsNeedUpdate=!0,n.clear();let d=[];if(i.own!==void 0&&!(i.mode>1)&&!i.back){let p=i.cam.position,v=this.cars[i.own].g,g=i.camH||0,x=Math.sin(g),_=Math.cos(g);this.cars.forEach((S,w)=>{if(w===i.own||!S.g.visible)return;let C=S.g.position.x-p.x,T=S.g.position.z-p.z,m=C*x+T*_,y=Math.abs(-C*_+T*x);m>-4&&m<4.3&&y<2.1&&d.push(w)}),d.length&&this.hideCars(d,!0)}n.render(this.s,i.cam),d.length&&this.hideCars(d,!1),h&&this.hideCars([i.own],!1),c&&(c.scissorTest=!1,c.viewport.set(0,0,t,e),c.scissor.set(0,0,t,e))}n.setScissorTest(!1),n.getRenderTarget()||n.setViewport(0,0,t,e)}hideCars(t,e){let n=this.zero||(this.zero=new be().makeScale(0,0,0));for(let i of t)this.cars[i].g.visible=!e,[[this.wT,i],[this.wR[this.cars[i].rim],this.cars[i].rs]].forEach(([r,a],o)=>{let l=o?1+this.cars[i].rim:0;for(let c=a*4;c<a*4+4;c++){let f=l*100+c;e?((this.sv=this.sv||{})[f]=this.sv[f]||new be,r.getMatrixAt(c,this.sv[f]),r.setMatrixAt(c,n)):r.setMatrixAt(c,this.sv[f])}});for(let i of this.wA)i.instanceMatrix.needsUpdate=!0}draw(t){if(this.views=t,this.cmp){this.r.info.autoReset=!1,this.r.info.reset();let e=this.fin.u,n=t.length===1&&t[0].sp||0;e.b.value=Math.min(1,n*.9),e.vg.value=t.length===1?1:0,e.tm.value=this.time%1,this.cmp.render()}else this.drawViews(this.W,this.H)}},Jp=["Yak\u0131n takip","Uzak takip","Kaput","\u0130\xE7eriden","Tampon"],Bc=class{constructor(){this.cam=new gn(60,1.7,.3,2600),this.h=null,this.sh=0,this.look=new G,this.dip=0,this.dv=0,this.n=0,this.e=new jn(0,0,0,"YXZ"),this.pp=new G,this.lk=0}kick(t){this.sh=Math.min(1.2,this.sh+t)}land(t){this.dv-=Math.min(9,t*.45),t>11&&this.kick(Math.min(.5,(t-9)*.045))}update(t,e,n={}){let i=n.mode|0,r=Math.atan2(t.vl||0,Math.max(10,Math.abs(t.v)));(this.h===null||n.snap)&&(this.h=t.h,this.y=t.y,this.v=t.v,this.sd=0,this.nz=0,this.ph=t.h,this.yr=0);let a=t.h-r*.35-this.h;a=Math.atan2(Math.sin(a),Math.cos(a)),this.h+=a*(1-Math.exp(-e*(t.drift>.3?5.5:9)));let o=t.h-this.ph;o=Math.atan2(Math.sin(o),Math.cos(o)),this.ph=t.h,e>0&&(this.yr+=(o/e-this.yr)*(1-Math.exp(-e*5))),this.y+=(t.y-this.y)*(1-Math.exp(-e*(t.air?8:18))),this.v+=(t.v-this.v)*(1-Math.exp(-e*3.5)),this.sh*=Math.exp(-e*6);let l=t.nitro>0?1:t.bo?.6:0;this.nz+=(l-this.nz)*(1-Math.exp(-e*4)),this.dv+=(-120*this.dip-14*this.dv)*e,this.dip+=this.dv*e,this.n+=e*29;let c=Math.min(1.3,Math.max(0,this.v)/62),f=this.sh*this.sh*.42,h=v=>Math.sin(this.n*v)*Math.cos(this.n*v*.73+v)*f,u=n.geo,d=n.back?Math.PI:0,p;if(i<2||!u){let v=i===1,g=(v?7.9:5.5)+c*.55+this.nz*.45,x=(v?2.75:1.95)+(t.air?.25:0),_=this.h+d,S=Math.sin(_),w=Math.cos(_),C=d?0:Math.max(-1.6,Math.min(1.6,-this.yr*2.1));this.cam.position.set(t.x-S*g+h(1.3),this.y+x+this.dip*.4+h(1.7),t.z-w*g+h(1.1)),this.look.set(t.x+S*8-w*C,this.y+(v?.9:1)+this.dip*.2,t.z+w*8+S*C),this.cam.near!==.3&&(this.cam.near=.3),this.cam.up.set(0,1,0),this.cam.lookAt(this.look),f>.01&&this.cam.rotateZ(h(.9)*.05),p=56+c*9+this.nz*7+(n.wide?4:0)}else{let v=i===2?u.hood:i===3?u.eye:u.front;this.e.set(t.pitch*(i===3?.85:1),t.h,-(t.roll||0)*(i===3?.7:1)),this.pp.set(v[0],v[1]+(t.sus||0)*.4+this.dip*.08,d&&i===4?u.back[0]-.1:v[2]).applyEuler(this.e),this.cam.position.set(t.x+this.pp.x+h(1.3)*.4,t.y+this.pp.y+h(1.7)*.4,t.z+this.pp.z+h(1.1)*.4),this.lk+=((d?0:-this.yr*.22-r*.3)-this.lk)*(1-Math.exp(-e*7)),this.e.set(-t.pitch*(i===3?.85:1)-.035,t.h+Math.PI+d+this.lk,(t.roll||0)*(i===3?.6:.85)),this.cam.quaternion.setFromEuler(this.e);let g=i===3?.05:.12;this.cam.near!==g&&(this.cam.near=g),p=(i===3?66:62)+c*8+this.nz*7}this.cam.fov+=(p-this.cam.fov)*(n.snap?1:1-Math.exp(-e*4.5)),this.sp=Math.max(0,c-.9)*.7+this.nz*.7}};function $p(s,t,e){if(e.c===t.n)e.t==="hit"?s.kick(.4*Math.min(1.6,e.p)):e.t==="boom"?s.kick(1.2):e.t==="land"?s.land(e.p):e.t==="scrape"&&e.p>7&&s.kick(Math.min(.35,e.p*.014));else if((e.t==="boom"||e.t==="burst"&&e.k!=="atis")&&e.x!==void 0){let n=Math.hypot(e.x-t.x,e.z-t.z);n<22&&s.kick(.75*(1-n/22))}}var kc=class{constructor(){this.cam=new gn(40,1.7,.3,2600),this.t=0,this.mode=0,this.id=0,this.p=new G}update(t,e){this.t-=e;let n=t.cars[this.id];if(this.t<=0||!n||n.dead>0&&this.t<4){this.t=6,this.mode=(this.mode+1)%3;let r=[...t.cars].sort((c,f)=>c.pos-f.pos).filter(c=>!(c.dead>0)),a=r.filter(c=>c.human),o=a.length&&Math.random()<.7?a:r.slice(0,5);n=o[Math.random()*o.length|0]||t.cars[0],this.id=t.cars.indexOf(n);let l=Zt(n.s+75,Math.random()<.5?7:-7);this.p.set(l.x,l.y+pt(1.2,5.5),l.z),this.a=pt(-.5,.5)}let i=this.cam;if(this.mode===0){i.position.copy(this.p);let r=Math.hypot(n.x-this.p.x,n.z-this.p.z);i.fov=Math.max(16,Math.min(62,1100/Math.max(10,r))),i.lookAt(n.x,n.y+.8,n.z),r>120&&(this.t=0)}else if(this.mode===1){let r=n.h+Math.PI+this.a;i.position.set(n.x-Math.sin(r)*9,n.y+2.2,n.z-Math.cos(r)*9),i.fov=52,i.lookAt(n.x,n.y+.9,n.z)}else i.position.set(n.x-Math.sin(n.h)*15,n.y+8.5,n.z-Math.cos(n.h)*15),i.fov=56,i.lookAt(n.x+Math.sin(n.h)*10,n.y,n.z+Math.cos(n.h)*10)}},zc=class{constructor(t){let e=this.r=new Ja({canvas:t,antialias:!0});e.setPixelRatio(Math.min(2,devicePixelRatio||1)),e.toneMapping=Er,e.toneMappingExposure=.8,e.shadowMap.enabled=!0,e.shadowMap.type=vs,this.s=new Wi,this.s.background=new Gt("#15171a"),this.s.fog=new ca("#15171a",11,24);let n=Ou(e,Dc.sanayi,1024);this.s.environment=Bu(e,n,1).texture,this.s.environmentIntensity=.62;let i=new Sr("#fff1e0",2.6);i.position.set(4,7,3),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16}),i.shadow.bias=-6e-4,i.shadow.radius=5,this.s.add(i),this.cam=new gn(27,1.6,.1,60),this.wg=Hu(),this.M=Wu("yuksek"),this.tl=new xn({color:"#b3120f"}),this.a=.7,this.g=null;let r=new me(new Os(26,48),new On({color:"#2a2c2f",roughness:.42,metalness:.1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.s.add(r);let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,20,64,64,64);l.addColorStop(0,"#fff"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,128,128),this.ug=new me(new en(4,6.4),new xn({map:new qi(a),blending:ti,transparent:!0,depthWrite:!1})),this.ug.rotation.x=-Math.PI/2,this.ug.position.y=.01}set(t){let e=JSON.stringify(t);if(e===this.k)return;this.k=e;let n=Vu(We[t.car].id),i=new Fn;this.g&&(this.s.remove(this.g),this.pm.dispose());let r=this.pm=Uc("yuksek",pn[t.col],t.kap),a=this.M;for(let[l,c]of[["paint",r],["trim",a.trim],["dark",a.dark],["hl",a.hl],["tl",this.tl],["glass",a.glass]]){let f=new me(n.lod[0][l],c);f.castShadow=!0,f.receiveShadow=!0,i.add(f)}for(let l=0;l<4;l++)for(let[c,f]of[[this.wg.tire,a.tire],[this.wg.rims[t.rim|0],a.rim]]){let h=new me(c,f);h.position.set((l%2?1:-1)*n.tr[l<2?0:1],n.wr,n.wb[l<2?0:1]),h.scale.setScalar(n.wr),l<2&&(h.rotation.y=.3),h.castShadow=!0,i.add(h)}let o=no[t.neon|0][1];this.ug.visible=!!o,o&&this.ug.material.color.set(o==="oto"?pn[t.col]:o).multiplyScalar(.4),i.add(this.ug),this.s.add(i),this.g=i}draw(t){let e=this.r.domElement,n=e.clientWidth,i=e.clientHeight;if(!n||!i||!this.g)return;(this.w!==n||this.h!==i)&&(this.w=n,this.h=i,this.r.setSize(n,i,!1),this.cam.aspect=n/i,this.cam.updateProjectionMatrix()),this.a+=t*.35;let r=Math.max(9,13.5/this.cam.aspect);this.cam.position.set(Math.sin(this.a)*r,1.9,Math.cos(this.a)*r),this.cam.lookAt(0,.62,0),this.r.render(this.s,this.cam)}};var jp=new URLSearchParams(location.search),Qp=window.VOLTAJ_AYAR||{},ro=jp.get("mq"),ty=ro?[ro]:Qp.mqtt||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],zr=new TextEncoder,ey=new TextDecoder,Gc=s=>{let t=zr.encode(s);return[t.length>>8,t.length&255,...t]},Vc=(s,t)=>{let e=t.length,n=[];do{let r=e&127;e>>=7,e&&(r|=128),n.push(r)}while(e);let i=new Uint8Array(1+n.length+t.length);return i[0]=s,i.set(n,1),i.set(t,1+n.length),i},ny=self.crypto&&crypto.subtle,Ju=class{constructor(t){this.q=Promise.resolve(),this.last=0,this.ready=ny?(async()=>{let e=await crypto.subtle.importKey("raw",zr.encode(t),"PBKDF2",!1,["deriveBits"]),n=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:zr.encode("voltaj-v2"),iterations:6e4,hash:"SHA-256"},e,384));this.topic="voltaj/v2/"+[...n.slice(0,16)].map(i=>i.toString(16).padStart(2,"0")).join(""),this.k=await crypto.subtle.importKey("raw",n.slice(16),"AES-GCM",!1,["encrypt","decrypt"])})():Promise.reject(Error("https")),this.ready.catch(()=>{})}seal(t,e,n){t=Object.assign({},t,{_n:this.last=Math.max(this.last+1,Date.now())}),this.q=this.q.then(async()=>{let i=crypto.getRandomValues(new Uint8Array(12)),r=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:i,additionalData:zr.encode(e)},this.k,zr.encode(JSON.stringify(t)))),a=new Uint8Array(12+r.length);a.set(i),a.set(r,12),n(a)}).catch(()=>{})}async open(t,e){if(t.length<29||t.length>6e4)return null;try{return JSON.parse(ey.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12),additionalData:zr.encode(e)},this.k,t.slice(12))))}catch{return null}}},$u=class{constructor(t,e,n,i){this.url=t,this.topics=e,this.on=n,this.up=i,this.ok=!1,this.dead=!1,this.open()}open(){if(this.dead)return;let t;try{t=this.w=new WebSocket(this.url,"mqtt")}catch{return}t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>t.send(Vc(16,[...Gc("MQTT"),4,2,0,40,...Gc("vj"+Math.random().toString(36).slice(2,12))])),t.onmessage=e=>{let n=new Uint8Array(e.data),i=new Uint8Array(this.buf.length+n.length);i.set(this.buf),i.set(n,this.buf.length),this.buf=i,this.read()},t.onclose=()=>{this.ok=!1,clearInterval(this.pi),this.up&&this.up(!1),this.dead||setTimeout(()=>this.open(),2500)}}read(){for(;;){let t=this.buf;if(t.length<2)return;let e=1,n=0,i=0,r;do{if(e>=t.length)return;r=t[e++],n|=(r&127)<<i,i+=7}while(r&128);if(t.length<e+n)return;let a=t[0]>>4,o=t.slice(e,e+n);if(this.buf=t.slice(e+n),a===2){if(o[1]!==0)continue;let l=[0,1];for(let c of this.topics)l.push(...Gc(c),0);this.w.send(Vc(130,l)),this.pi=setInterval(()=>{try{this.w.send(Vc(192,[]))}catch{}},25e3)}else if(a===9)this.ok=!0,this.up&&this.up(!0);else if(a===3){let l=o[0]<<8|o[1];this.on(o.slice(2+l),this)}}}pub(t,e){if(!this.ok||this.w.readyState!==1)return;let n=Gc(t),i=new Uint8Array(n.length+e.length);i.set(n),i.set(e,n.length),this.w.send(Vc(48,i))}close(){this.dead=!0;try{this.w.close()}catch{}}},iy={iceServers:Qp.ice||[{urls:"stun:stun.l.google.com:19302"}]},sy=typeof RTCPeerConnection<"u"&&!jp.has("nortc"),ry=s=>new Promise(t=>{if(s.iceGatheringState==="complete")return t();let e=setTimeout(t,1800);s.addEventListener("icegatheringstatechange",()=>{s.iceGatheringState==="complete"&&(clearTimeout(e),t())})}),Hc=class{constructor(t,e){this.h=e,this.c=new Map,this.m=[],this.box=new Ju(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=ty.map(n=>new $u(n,[this.T+"/h"],(i,r)=>this.box.open(i,"h").then(a=>a&&this.recv(a,r)),()=>e.status(this.m.filter(i=>i.ok).length)))},()=>e.status(-1)),setInterval(()=>{let n=Date.now();for(let i of this.c.values())i.q=0,i.on&&n-i.last>4500&&(i.on=!1,e.leave(i))},700)}recv(t,e){if(typeof t._i!="string"||t._i.length>24||typeof t._k!="string")return;let n=this.c.get(t._i);if(!n){if(t.t!=="hi"||this.c.size>60)return;n={id:t._i,key:t._k,on:!1,n:0,q:0},this.c.set(t._i,n)}if(!(n.key!==t._k||!(t._n>n.n))){if(n.n=t._n,n.m=e,t.t==="offer")return this.answer(n,t.sdp);this.msg(n,t)}}msg(t,e){if(!(++t.q>140)){if(t.last=Date.now(),e.t==="hi"){if(t.w&&e._w!==t.w){if(this.relay(t,{t:"baska",w:e._w}),t.r)try{t.r.send(JSON.stringify({t:"baska",w:e._w}))}catch{}t.pc&&(t.pc.close(),t.pc=t.r=t.f=null)}t.w=e._w}else if(e._w&&t.w!==e._w)return;if(e.t==="p"){if(this.send(t,{t:"q",k:e.p}),t.on||!t.known)return;t.on=!0,this.h.back(t);return}e.t==="hi"&&(t.on=!0,t.known=!0),this.h.msg(t,e)}}async answer(t,e){if(!(!sy||typeof e!="string"))try{t.pc&&t.pc.close();let n=t.pc=new RTCPeerConnection(iy);n.ondatachannel=i=>{let r=i.channel;r.label!=="r"&&r.label!=="f"||(t[r.label]=r,r.onmessage=a=>{try{this.msg(t,JSON.parse(a.data))}catch{}},r.onclose=()=>{t[r.label]===r&&(t[r.label]=null)})},await n.setRemoteDescription({type:"offer",sdp:e}),await n.setLocalDescription(await n.createAnswer()),await ry(n),this.relay(t,{t:"ans",sdp:n.localDescription.sdp})}catch{}}relay(t,e){this.box.seal(e,t.id,n=>t.m&&t.m.pub(this.T+"/p/"+t.id,n))}direct(t){return!!(t.r&&t.r.readyState==="open")}send(t,e,n){let i=n?t.f:t.r;if(i&&i.readyState==="open"){if(n&&i.bufferedAmount>6e4)return;try{i.send(JSON.stringify(e))}catch{}}else n||this.relay(t,e)}};var Di=(s,t,e)=>s<t?t:s>e?e:s,Gr=[1100,2e3,3200,4700,6400,8200],tm=[0,1,2,3,0,1,2,3],Wc=[0,15,25,35.5,47,59,96],Xc=class{constructor(){this.on=!0,this.eng=[],this.v={motor:.6,efekt:.8},this.B=null,this.last={}}start(){if(this.x){this.x.resume&&this.x.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-16,this.out.ratio.value=5,this.g=e.createGain(),this.g.gain.value=this.on?.85:0,this.out.connect(this.g),this.g.connect(e.destination),this.mo=e.createGain(),this.fx=e.createGain(),this.mo.connect(this.out),this.fx.connect(this.out),this.vol(),e.resume&&e.resume(),Wp().then(n=>{let i=new DataView(n),r=i.getUint32(0,!0),a=i.getUint32(4,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,r))),l=8+r;this.B={};for(let c of o){let f=new Int16Array(n,l+c.o*2,c.n),h=e.createBuffer(1,c.n,a),u=h.getChannelData(0);for(let d=0;d<c.n;d++)u[d]=f[d]/32768;this.B[c.k]=h}}).catch(()=>{})}vol(t,e){t!==void 0&&(this.v.motor=t),e!==void 0&&(this.v.efekt=e),this.x&&(this.mo.gain.value=this.v.motor*this.v.motor*1.5,this.fx.gain.value=this.v.efekt*this.v.efekt*1.35)}mute(t){this.on=!t,this.x&&(this.g.gain.value=t?0:.85)}loop(t,e){let n=this.x,i=n.createBufferSource(),r=n.createGain();return i.buffer=this.B[t],i.loop=!0,r.gain.value=0,i.connect(r),r.connect(e),i.start(0,Math.random()*i.buffer.duration*.9),{s:i,g:r}}play(t,e=1,n=1,i=0,r=0){if(!this.B||!this.B[t]||e<.02)return;let a=this.x,o=a.currentTime;if(this.last[t]&&o-this.last[t]<.045)return;this.last[t]=o;let l=a.createBufferSource(),c=a.createGain();l.buffer=this.B[t],l.playbackRate.value=n*(.96+Math.random()*.08),c.gain.value=Math.min(1,e);let f=l;if(r){let h=a.createBiquadFilter();h.type="lowpass",h.frequency.value=r,f.connect(h),f=h}if(i&&a.createStereoPanner){let h=a.createStereoPanner();h.pan.value=Di(i,-.8,.8),f.connect(h),f=h}f.connect(c),c.connect(this.fx),l.start()}mk(t){let e=this.x,n=tm[t.car||0],i=e.createBiquadFilter(),r=e.createGain();return i.type="lowpass",i.frequency.value=900,i.Q.value=.3,r.gain.value=0,i.connect(r),r.connect(this.mo),{t:n,f:i,g:r,L:Gr.map(o=>this.loop("e"+n+"_"+o,i)),sk:this.loop("lastik",this.fx),wi:this.loop("ruzgar",this.fx),ro:this.loop("yol",this.fx),rpm:1100,gear:1,cut:0,ld:0}}kill(t){for(let e of[...t.L,t.sk,t.wi,t.ro]){try{e.s.stop()}catch{}e.g.disconnect()}t.g.disconnect()}engines(t){if(!this.x||!this.B)return;let e=this.x.currentTime,n=Di(e-(this.te||e),0,.1);for(this.te=e;this.eng.length>t.length;)this.kill(this.eng.pop());t.forEach((i,r)=>{let a=this.eng[r];(!a||a.t!==tm[i.car||0])&&(a&&this.kill(a),a=this.eng[r]=this.mk(i));let o=1/Math.sqrt(t.length),l=Math.max(0,Math.abs(i.v)),c=i.dead>0||i.dead===8,f=a.t===3?8300:a.t===0?7400:6300;!c&&!i.air&&(l>Wc[a.gear]*1&&a.gear<6?(a.gear++,a.cut=.13,this.play("vites",.16*o)):a.gear>1&&l<Wc[a.gear-1]*.86&&a.gear--);let h=Wc[a.gear-1]*.52,u=Di((l-h)/(Wc[a.gear]-h),0,1),d=(i.in&&i.in.g||i.bo||i.nitro>0)&&!(i.in&&i.in.b&&!(i.drift>.3))?1:0,p=1050+(f-1050)*(.24+.76*u)*(a.gear===1?Di(l/7+.3,.3,1):1);i.air&&d&&(p=f*.97),i.drift>.3&&(p=Math.min(f,p*1.08)),l<1.5&&(p=d?2600:1050),a.cut=Math.max(0,a.cut-n),a.rpm+=(p-a.rpm)*(1-Math.exp(-n*(a.cut>0?22:10))),a.ld+=((a.cut>0?.15:d?1:.28)-a.ld)*(1-Math.exp(-n*14));let v=Di(a.rpm,900,9e3),g=0;for(;g<4&&v>Gr[g+1];)g++;let x=Di((v-Gr[g])/(Gr[g+1]-Gr[g]),0,1);a.L.forEach((S,w)=>{S.s.playbackRate.setTargetAtTime(Di(v/Gr[w],.45,2.2),e,.02),S.g.gain.setTargetAtTime(w===g?Math.cos(x*1.5708):w===g+1?Math.sin(x*1.5708):0,e,.03)}),a.f.frequency.setTargetAtTime((520+v*.36)*(.55+.75*a.ld),e,.04),a.g.gain.setTargetAtTime(c?0:(.13+.27*a.ld+.06*v/8e3)*o,e,.05);let _=i.drift>.3&&!i.air?Di(Math.abs(i.vl||0)/13,0,1):i.in&&i.in.b&&l>18&&!i.air?.35:0;a.sk.g.gain.setTargetAtTime(c?0:_*.17*o,e,.07),a.sk.s.playbackRate.setTargetAtTime(.82+_*.16+l/600,e,.08),a.wi.g.gain.setTargetAtTime(c?0:Math.pow(l/65,2)*.13*o*(i.bo||i.nitro>0?1.5:1),e,.1),a.wi.s.playbackRate.setTargetAtTime(.7+l/110,e,.1),a.ro.g.gain.setTargetAtTime(c||i.air?0:Di(l/60,0,1)*.13*o,e,.05),a.ro.s.playbackRate.setTargetAtTime(.6+l/90,e,.1)})}events(t,e){if(!this.x||!this.B)return;let n=0;for(let i of t){let r=e(i),a=(l,c,f,h)=>this.play(l,c*r*r,f,0,h||(r<.55?1400+r*5e3:0)),o=r>.9;if(i.t==="beep"?this.play("say",.5):i.t==="go"&&this.play("basla",.6),i.t==="kill"&&o&&this.play("al",.5,.7),!(r<.12))switch(i.t){case"boom":a("patla",.95);break;case"burst":i.k==="varil"?a("varil",.9):i.k==="atis"?a("carp2",.4,1.3):a("patla2",.8);break;case"wave":a("dalga",.7);break;case"hit":a(i.p>1.2?"carp":"carp2",.55);break;case"scrape":n++<2&&(i.p>9?a("carp",Math.min(.6,i.p*.028),.9):a("surt",Math.min(.28,.05+i.p*.02)));break;case"pick":o&&this.play("al",.35);break;case"use":({nitro:()=>a("nitro",.65),gudum:()=>a("fuze",.6),atis:()=>a("atis",.5),kalkan:()=>a("kalkan",.45),tamir:()=>a("tamir",.45),mayin:()=>a("mayin",.5),simsek:()=>a("mayin",.3)}[i.k]||(()=>{}))();break;case"bolt":a("simsek",.75);break;case"zap":a("carp2",.4,1.4);break;case"block":a("kalkan",.4,1.3);break;case"sbreak":i.q||a("kirik",.55);break;case"land":i.p>4&&a("inis",Math.min(.6,i.p*.035));break;case"fall":a("patla2",.5,.6);break;case"near":case"dodge":o&&this.play("gec",.5);break;case"jumpok":break;case"lock":o&&this.play("kilit",.4);break;case"lap":o&&this.play("tur",.4);break;case"fin":o&&this.play("bitis",.6);break;case"cyc":o&&this.play("kilit",.22,1.3)}}}alarm(t){if(!this.x||!this.B)return;let e=this.x.currentTime;t<150&&e>(this.al||0)&&(this.al=e+Di(t/110,.16,.7),this.play("uyari",.3,t<30?1.25:1))}ambient(t,e){if(!this.x||!this.B)return;let n=this.x.currentTime;if(!this.am){this.am={};for(let i of["deniz","sehir"])this.am[i]=this.loop(i,this.fx)}this.am.deniz.g.gain.setTargetAtTime(t==="sahil"?.09*e:0,n,.8),this.am.sehir.g.gain.setTargetAtTime(t==="sahil"?0:.07*e,n,.8)}};var Et=(s,t,...e)=>{let n=document.createElement(s);t&&(n.className=t);for(let i of e)i!=null&&n.append(i);return n},$e=(s,t)=>{t=String(t),s._v!==t&&(s._v=t,s.textContent=t)},Yc=s=>(s=Math.max(0,s),Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0")+"."+Math.floor(s*10%10)),ao=class{constructor(t=300){let e=1e9,n=-1e9,i=1e9,r=-1e9;for(let d=0;d<ce;d++)e=Math.min(e,ke[d]),n=Math.max(n,ke[d]),i=Math.min(i,ze[d]),r=Math.max(r,ze[d]);e-=20,n+=20,i-=20,r+=20,this.x0=e,this.z0=i,this.c=Et("canvas","map");let a=this.k=(t-28)/(n-e);this.c.width=t,this.c.height=Math.round((r-i)*a+28);let o=this.b=document.createElement("canvas");o.width=t,o.height=this.c.height;let l=o.getContext("2d");l.lineJoin="round";let c=()=>{l.beginPath();for(let d=0;d<=ce;d+=4){let[p,v]=this.p(ke[d%ce],ze[d%ce]);d?l.lineTo(p,v):l.moveTo(p,v)}l.closePath()};c(),l.strokeStyle="rgba(14,16,18,.7)",l.lineWidth=12,l.stroke(),c(),l.strokeStyle="#eceef0",l.lineWidth=5,l.stroke(),l.lineWidth=3,l.strokeStyle="#e3bb4f",l.beginPath();let f=0;for(let d=0;d<ce;d+=2){let p=Nn[d];if(p!==p||Math.abs(p)<9){f=0;continue}let[v,g]=this.p(ke[d]-dn[d]*p,ze[d]+fn[d]*p);f++?l.lineTo(v,g):l.moveTo(v,g)}l.stroke();let[h,u]=this.p(ke[0],ze[0]);l.fillStyle="#c8371f",l.fillRect(h-2.5,u-10,5,20)}p(t,e){return[this.c.width-14-(t-this.x0)*this.k,this.c.height-14-(e-this.z0)*this.k]}draw(t,e){let n=this.c.getContext("2d");n.clearRect(0,0,this.c.width,this.c.height),n.drawImage(this.b,0,0);let i=(r,a,o)=>{let[l,c]=this.p(r.x,r.z);n.beginPath(),n.arc(l,c,a,0,7),n.fillStyle=o,n.fill()};for(let r of t)r!==e&&!r.human&&i(r,4.5,pn[r.col]);for(let r of t)r!==e&&r.human&&(i(r,8,"#fff"),i(r,6,pn[r.col]));e&&(i(e,10,"#fff"),i(e,7,pn[e.col]))}},qc=class{constructor(t={}){let e=this.e={};e.pos=Et("b"),e.of=Et("i"),e.lap=Et("span"),e.time=Et("span"),e.sp=Et("b"),e.hp=Et("i"),e.bo=Et("i"),e.pts=Et("em"),e.sl=[0,1,2].map(()=>Et("div","slot")),e.sl.forEach(n=>{n.im=Et("img"),n.n=Et("u"),n.append(n.im,n.n)}),e.msg=Et("div","msg"),e.warn=Et("div","warn"),e.fl=Et("div","flash"),e.feed=Et("div","feed"),e.hit=Et("div","hitm"),this.map=new ao(t.map||300),this.el=Et("div","hud",e.fl,Et("div","place",e.pos,e.of),Et("div","laps",e.lap,e.time,e.pts),Et("div","slots",...e.sl),Et("div","spd",Et("div","hpb",e.hp),Et("div","hpb bob",e.bo),Et("div","kmh",e.sp,Et("small","","km/s"))),Et("div","mapw",this.map.c),e.feed,e.hit,e.warn,e.msg,t.name?Et("div","who",t.name):null),t.name&&(this.el.querySelector(".who").style.borderColor=t.col),this.k=0}say(t,e,n=1.4){let i=this.e.msg;i.textContent=t,i.style.color=e||"#fff",i.className="msg",i.offsetWidth,i.className="msg on",this.mt=performance.now()+n*1e3}flash(t){let e=this.e.fl;e.style.boxShadow=`inset 0 0 5em ${t}`,e.className="flash",e.offsetWidth,e.className="flash on"}feed(t,e,n){let i=this.e.feed,r=i.firstChild;if(r&&r._t===t&&performance.now()-r._a<1500){r._n++,r._p+=e,r.lastChild.textContent=(r._n>1?" \xD7"+r._n:"")+(r._p?"  +"+r._p:""),r._a=performance.now();return}let a=Et("div","",Et("b","",t),Et("span","",e?"  +"+e:""));for(a._t=t,a._n=1,a._p=e,a._a=performance.now(),a.style.color=n||"#fff",i.insertBefore(a,i.firstChild);i.children.length>3;)i.removeChild(i.lastChild)}upd(t,e,n){let i=this.e;$e(i.pos,t.pos),$e(i.of,"/"+n),$e(i.lap,t.done?"B\u0130TT\u0130":"TUR "+Math.min(e.laps,Math.max(1,t.lap+1))+"/"+e.laps),$e(i.time,Yc(typeof t.done=="number"&&t.done>1?t.done:e.t)),$e(i.sp,Math.round(Math.abs(t.v)*3.6)),$e(i.pts,t.pts+" puan");let r=Math.round(100*Math.max(0,t.hp/We[t.car].hp));i.hp._w!==r&&(i.hp._w=r,i.hp.style.width=r+"%",i.hp.style.background=r<30?"#c9382c":r<60?"#dba04a":"#8fd6a5");let a=Math.round(t.boost);i.bo._w!==a&&(i.bo._w=a,i.bo.style.width=a+"%");let o=t.bo?"#fff":"#58a6cf";i.bo._c!==o&&(i.bo._c=o,i.bo.style.background=o),(t.slots||[]).concat([null,null,null]).slice(0,3).forEach((h,u)=>{let d=i.sl[u],p=h?h.t+h.n:"";d._k!==p&&(d._k=p,d.className="slot"+(h?" on":""),h?(d.im.src=Kp(h.t),d.style.color=qn[h.t].col,d.n.textContent=h.t==="atis"?h.n:""):d.n.textContent="")});let l=t.warn?"G\xDCD\xDCM "+Math.round(t.warnD)+" m \xB7 KA\xC7":t.mineD<45?"MAYIN "+Math.round(t.mineD)+" m":"",c=l?"warn on"+(t.warn?"":" my"):"warn";i.warn.className!==c&&(i.warn.className=c),l&&$e(i.warn,l),this.mt&&performance.now()>this.mt&&(this.mt=0,i.msg.className="msg");let f=i.feed;for(let h of[...f.children])performance.now()-h._a>1900&&f.removeChild(h);this.k++%4===0&&this.map.draw(e.cars,t)}ev(t,e,n){for(let i of t){if(i.t==="beep"?this.say(i.n,"#fff",.9):i.t==="go"&&this.say("BAS GAZA!","#8fd6a5",1.2),i.t==="hit"&&i.o===e.n){let r=this.e.hit;r.className="hitm",r.offsetWidth,r.className="hitm on"}i.c===e.n&&(i.t==="lap"?this.say(i.n>=n?"SON TUR":"TUR "+i.n,"#fff"):i.t==="fin"?this.say(e.pos+". B\u0130T\u0130RD\u0130N","#e3bb4f",5):i.t==="hit"?this.flash("#c22f26"):i.t==="boom"?this.say("PAR\xC7ALANDIN","#e0604a",1.8):i.t==="fall"?this.say("D\xDC\u015ET\xDCN","#e0604a",1.4):i.t==="kill"?this.feed("Rakip par\xE7aland\u0131",300,"#e0935a"):i.t==="block"?this.flash("#8fcfe0"):i.t==="sbreak"&&!i.q?this.feed("Kalkan k\u0131r\u0131ld\u0131",0,"#8fcfe0"):i.t==="near"?this.feed("Yak\u0131n ge\xE7i\u015F",i.n,"#e3bb4f"):i.t==="drift"?this.feed("Drift",i.n,"#d9c7a0"):i.t==="jumpok"?this.feed(i.k?"Temiz ini\u015F":"U\xE7u\u015F",i.n,"#a9cbd8"):i.t==="dodge"&&this.feed("G\xFCd\xFCmden ka\xE7t\u0131n",100,"#8fd6a5"))}}};var ay=[["H\u0131z",s=>(s.top-58)/10],["\u0130vme",s=>(s.acc-19)/12],["Yol tutu\u015F",s=>(s.grip-31)/16],["Z\u0131rh",s=>s.hp/185],["Drift",s=>s.dr/1.65]],Zc=class{constructor(t,e,n,i){this.o=e,this.xp=n,this.on=i;let r=this.cv=Et("canvas","gcv");r.setAttribute("aria-label","Se\xE7ili ara\xE7"),this.nm=Et("b","gn"),this.tg=Et("span","gt"),this.kl=Et("p","gk");let a=(c,f,h)=>{let u=Et("button","",c);return u.type="button",u.setAttribute("aria-label",h),u.onclick=f,u};this.cm=Et("div","gst"),this.list=Et("div","gl",...We.map((c,f)=>{let h=Et("button","gc",Et("b","",c.name),Et("span","",c.tag));return h.type="button",h.onclick=()=>this.pick(f),h}));let o=(c,f,h)=>Et("div","gr",Et("small","",h),Et("div","gsw",...f.map((u,d)=>{let p=Et("button");return p.type="button",p._k=c,p._i=d,p.style.background=u==="oto"?"linear-gradient(135deg,#a3161c,#12427e)":u||"#3a4046",p.setAttribute("aria-label",h+" "+(d+1)),p.onclick=()=>{this.o[c]=d,this.draw(1)},p}))),l=(c,f,h)=>{let u=Et("b"),d=Et("div","gr gop",Et("small","",h),Et("div","",a("\u2039",()=>p(-1),"\xD6nceki "+h),u,a("\u203A",()=>p(1),"Sonraki "+h))),p=v=>{this.o[c]=(this.o[c]+v+f.length)%f.length,this.draw(1)};return d._u=()=>{u.textContent=f[this.o[c]]},d};this.ops=[l("kap",Op,"Kaplama"),l("rim",Fp,"Jant")],this.sws=[o("col",pn.slice(0,10),"Renk"),o("neon",no.map(c=>c[1]),"Neon"),o("nit",Ac.map(c=>c[1]),"Nitro")],t.replaceChildren(Et("div","gv",r,Et("div","gh",this.nm,this.tg),a("\u2039",()=>this.nav(-1),"\xD6nceki ara\xE7"),a("\u203A",()=>this.nav(1),"Sonraki ara\xE7")),this.kl,this.cm,this.list,...this.sws,...this.ops),t.querySelectorAll(".gv>button")[0].className="gp",t.querySelectorAll(".gv>button")[1].className="gp r",this.see=e.car,this.draw()}open(t){return this.xp()>=We[t].xp}nav(t){this.pick((this.see+t+We.length)%We.length)}pick(t){this.see=t,this.open(t)?(this.o.car=t,this.draw(1)):this.draw()}draw(t){let e=We[this.see],n=We[this.o.car],i=this.open(this.see);this.nm.textContent=e.name,this.tg.textContent=e.tag,this.kl.textContent=i?"":`Kilitli: ${e.xp.toLocaleString("tr")} puanda a\xE7\u0131l\u0131r. \u015Eu an ${this.xp().toLocaleString("tr")} puan\u0131n var.`,this.cm.replaceChildren(...ay.map(([r,a])=>{let o=Math.max(.04,Math.min(1,a(e))),l=Math.max(.04,Math.min(1,a(n))),c=Et("u"),f=Et("i");return c.style.width=o*100+"%",f.style.left=l*100+"%",Et("div","",Et("small","",r),Et("p","",c,this.see!==this.o.car?f:null))})),[...this.list.children].forEach((r,a)=>{r.className="gc"+(a===this.see?" on":"")+(this.open(a)?"":" kl")});for(let r of this.sws)for(let a of r.lastChild.children)a.classList.toggle("on",this.o[a._k]===a._i);for(let r of this.ops)r._u();t===1&&this.on(this.o)}async start(){if(this.raf||this.go)return;this.go=1;try{if(await Uu(),!this.go)return;this.sr||(this.sr=new zc(this.cv))}catch{this.cv.style.display="none",this.go=0;return}if(this.go=0,this.raf)return;let t=performance.now(),e=n=>{this.raf=requestAnimationFrame(e),this.sr.set({...this.o,car:this.see}),this.sr.draw(Math.min(.1,(n-t)/1e3)),t=n};this.raf=requestAnimationFrame(e)}stop(){this.go=0,cancelAnimationFrame(this.raf),this.raf=0}},vi=s=>({car:Math.max(0,Math.min(We.length-1,s.car|0)),col:Math.max(0,Math.min(9,s.col|0)),rim:Math.max(0,Math.min(3,s.rim|0)),neon:Math.max(0,Math.min(6,s.neon|0)),kap:Math.max(0,Math.min(5,s.kap|0)),nit:Math.max(0,Math.min(3,s.nit|0))});var ne=s=>document.getElementById(s),Jc=new URLSearchParams(location.search),ho=!!window.VOLTAJ_ONIZLEME,oy=/Tizen|Web0S|webOS|SMART-TV|SmartTV|Android TV|BRAVIA|AFT|VIDAA|Hisense|CrKey|GoogleTV|NetCast|HbbTV/i.test(navigator.userAgent),ly=/iPhone|iPad|Android.*Mobile/i.test(navigator.userAgent),Un={get(s){try{return localStorage.getItem("voltaj."+s)}catch{return null}},set(s,t){try{localStorage.setItem("voltaj."+s,t)}catch{}}},em="ABCDEFGHJKLMNPRSTUVYZ23456789",ns="";try{ns=sessionStorage.getItem("voltaj.oda")||""}catch{}if(ns.length!==6){ns="";let s=new Uint32Array(6);(self.crypto||{getRandomValues:t=>{for(let e=0;e<6;e++)t[e]=Math.random()*1e9}}).getRandomValues(s);for(let t of s)ns+=em[t%em.length];try{sessionStorage.setItem("voltaj.oda",ns)}catch{}}var re={pist:Math.max(0,Math.min(2,+(Jc.get("pist")||Un.get("pist")||0)))|0,bots:8,diff:"orta",laps:3,gfx:Jc.get("gfx")||Un.get("gfx")||"oto"},cf=()=>Un.get("autoq")||(oy||ly?"orta":"yuksek"),Pn,Hr,ts=1,ge=[],ye=null,Ye="lobi",Ni=[],Ui=[],Ts=[],As=new kc,vn=new Xc,af=0,cn={},of=0,qs=!1,ju=0,Qu=0,Vr=[],is=0;window.V={get aud(){return vn},get sim(){return ye},get players(){return ge},get mode(){return Ye},cfg:re,get world(){return Pn},get scale(){return ts},get quality(){return Hr}};function jc(){let s=re.gfx==="oto"?cf():re.gfx;if(Pn&&s===Hr)return;Hr=s;let t=ne("c"),e=Et("canvas");if(e.id="c",t.replaceWith(e),Pn)try{Pn.r.dispose(),Pn.r.forceContextLoss()}catch{}ts=s==="yuksek"?1:s==="orta"?.85:.7;try{Pn=new Oc(e,s)}catch(n){throw ne("hata").style.display="flex",n}$c()}function $c(){let s=Math.min(devicePixelRatio||1,2),t=innerWidth*s,e=innerHeight*s,n=Math.min(1,1920/t,1080/e);Pn&&Pn.resize(t*n,e*n,ts),Ui.forEach(i=>hf(i))}addEventListener("resize",$c);var hf=s=>{let t=s.r;s.el.style.left=t[0]*100+"%",s.el.style.bottom=t[1]*100+"%",s.el.style.width=t[2]*100+"%",s.el.style.height=t[3]*100+"%",s.el.style.fontSize=Math.min(innerHeight*t[3],innerWidth*t[2]*.62)*(t[2]*t[3]<.3?.031:t[2]*t[3]<.6?.0285:.0245)+"px"},nm=()=>new URL("kol.html",location.href.split(/[?#]/)[0]).href+(ro?"?mq="+encodeURIComponent(ro)+(Jc.has("nortc")?"&nortc":""):"")+"#"+ns;function cy(){if(ho)return;let s=Rf(0,"M");s.addData(nm()),s.make();let t=s.getModuleCount(),e=ne("qr"),n=8;e.width=e.height=(t+4)*n;let i=e.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,e.width,e.height),i.fillStyle="#05060f";for(let r=0;r<t;r++)for(let a=0;a<t;a++)s.isDark(r,a)&&i.fillRect((a+2)*n,(r+2)*n,n,n);ne("kod").textContent=ns,ne("adres").textContent=nm().replace(/^https?:\/\//,"").replace(/[?#].*/,"")}var am=()=>{for(let s=0;s<10;s++)if(!ge.some(t=>t.col===s))return s;return 0},Es=()=>ge.filter(s=>s.on),lo=()=>12-Math.max(1,Es().length);function Fi(){for(let n of ge)n.car===void 0&&(n.car=0);let s=ne("liste");s.replaceChildren(...ge.map((n,i)=>{let r=Et("i");return r.style.background=pn[n.col],Et("li",n.on?"":"kop",r,Et("b","",n.name),Et("span","",We[n.car].name))}));for(let n=ge.length;n<Math.min(10,Math.max(4,ge.length+1));n++)s.append(Et("li","bos",Et("i"),Et("span","","Bo\u015F yer")));$e(ne("say"),ge.length?ge.length+" oyuncu haz\u0131r":ho?"Klavyeyle kat\u0131l":"Oyuncu bekleniyor");let t=Math.min(re.bots,lo());$e(ne("v-bot"),t),$e(ne("v-zor"),{kolay:"Kolay",orta:"Orta",zor:"Zor"}[re.diff]),$e(ne("v-tur"),re.laps);for(let n in ai)document.querySelectorAll("[data-v="+n+"]").forEach(i=>$e(i,ai[n]?ai[n]*10+"%":"Kapal\u0131"));$e(ne("v-pist"),$a[re.pist].name),$e(ne("pistb"),$a[re.pist].info),$e(ne("v-gfx"),{oto:"Otomatik",yuksek:"Y\xFCksek",orta:"Orta",dusuk:"D\xFC\u015F\xFCk"}[re.gfx]),ne("basla").disabled=!Es().length;let e=Es().length;$e(ne("duzen"),e>4?"5+ oyuncu: herkes kendi arabas\u0131n\u0131 telefonunda g\xF6r\xFCr":e>1?"Ekran "+(e===2?"ikiye":"d\xF6rde")+" b\xF6l\xFCnecek":""),ne("klv").textContent=ge.some(n=>n.id==="kb")?"Klavyeden ayr\u0131l":"Klavyeyle kat\u0131l",uf()}function uf(){if(!Zn)return;let s=ge.find(t=>t.on&&t.c);for(let t of ge)t.c&&t.on&&Zn.send(t.c,{t:"lob",me:{n:ge.indexOf(t)+1,name:t.name,...vi(t)},cap:t===s,mode:Ye,cfg:{pist:re.pist,bots:Math.min(re.bots,lo()),diff:re.diff,laps:re.laps},pl:ge.map(e=>[e.name,e.car,e.col,e.on?1:0])})}var ai={};for(let s of["motor","efekt"]){let t=Un.get("ses."+s);ai[s]=t===null?s==="motor"?6:8:+t}vn.vol(ai.motor/10,ai.efekt/10);function om(s,t){if(ai[s]!==void 0&&(ai[s]=Math.max(0,Math.min(10,ai[s]+t)),Un.set("ses."+s,ai[s]),vn.vol(ai.motor/10,ai.efekt/10)),s==="bot"&&(re.bots=Math.max(0,Math.min(lo(),Math.min(re.bots,lo())+t))),s==="zor"){let e=["kolay","orta","zor"];re.diff=e[(e.indexOf(re.diff)+t+3)%3]}if(s==="pist"&&(re.pist=(re.pist+t+3)%3,Un.set("pist",re.pist),Ye==="lobi"&&co()),s==="tur"&&(re.laps=Math.max(1,Math.min(9,re.laps+t))),s==="gfx"){let e=["oto","yuksek","orta","dusuk"];re.gfx=e[(e.indexOf(re.gfx)+t+4)%4],Un.set("gfx",re.gfx),Un.set("autoq",""),Fu(re.gfx==="oto"?cf():re.gfx).then(()=>{Ye==="lobi"&&(jc(),co(),Fi())})}Fi()}document.querySelectorAll("[data-s]").forEach(s=>s.onclick=()=>{vn.start();let[t,e]=s.dataset.s.split(",");om(t,+e)});ne("klv").onclick=()=>{vn.start();let s=ge.findIndex(t=>t.id==="kb");s>=0?ge.splice(s,1):ge.length<10&&lm(),Fi()};var Wr;try{Wr=vi(JSON.parse(Un.get("kb")||'{"col":1}'))}catch{Wr=vi({col:1})}var ff=()=>+(Un.get("xp")||0);function lm(){let s=ge.find(t=>t.id==="kb");return s||(We[Wr.car].xp>ff()&&(Wr.car=0),s={id:"kb",name:"Klavye",on:!0,in:{st:0,g:0,b:0,n:0},...Wr},ge.some(t=>t.col===s.col)&&(s.col=am()),ge.push(s)),s}var oo=null;ne("kbcar").onclick=()=>{if(vn.start(),ge.length>=10&&!ge.some(t=>t.id==="kb"))return;let s=lm();oo=new Zc(ne("garaj-i"),Wr=vi(s),ff,t=>{let e=ge.find(n=>n.id==="kb");if(e){let n=e.col;Object.assign(e,vi(t)),ge.some(i=>i!==e&&i.col===e.col)&&(e.col=t.col=n,oo.draw()),Un.set("kb",JSON.stringify(vi(e)))}Fi()}),document.body.classList.add("garajda"),oo.start(),Fi()};ne("garaj-k").onclick=()=>{document.body.classList.remove("garajda"),oo&&oo.stop(),ne("basla").focus()};ne("basla").onclick=()=>{vn.start(),pf()};ne("ses").onclick=()=>{vn.start(),vn.mute(vn.on),ne("ses").textContent=vn.on?"Ses a\xE7\u0131k":"Ses kapal\u0131"};ne("tam").onclick=()=>{let s=document,t=s.documentElement;try{s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}catch{}};ne("tekrar").onclick=()=>pf();ne("lobiye").onclick=()=>df();ne("devam").onclick=()=>th(!1);ne("cik").onclick=()=>{th(!1),df()};var im=0,Qc=!1;function th(s){Qc=s,ne("dur").classList.toggle("on",s),s&&ne("devam").focus()}function co(){ye=new eo([],{bots:10,diff:"orta",laps:99,track:re.pist}),Pn.load(re.pist);for(let s=0;s<300;s++)ye.step(1/30);ye.ev=[],Pn.setCars(ye.cars),Ni=[{cam:As.cam,rect:[0,0,1,1]}],As.t=0}function df(){Ye="lobi",document.body.className="lobi",ne("huds").replaceChildren(),Ui=[],ge=ge.filter(s=>s.on),re.gfx==="oto"&&jc(),co(),Fi(),ne("basla").focus()}function pf(){let s=Es();if(!s.length)return;Ye="yaris",document.body.className="yaris",th(!1),is++,of=0,ye=new eo(s.map(i=>({id:i.id,name:i.name,...vi(i)})),{track:re.pist,bots:Math.min(re.bots,lo()),diff:re.diff,laps:re.laps}),s.forEach(i=>{i.sc=ye.car(i.id),i.sc.in=i.in={st:0,g:0,b:0,n:0},i.sc.num=s.length>1?s.indexOf(i)+1:0,i.rc=is}),Pn.load(re.pist),Pn.setCars(ye.cars);let t=s.length;qs=t>4,ne("huds").replaceChildren(),Ui=[],Ts=[],Ni=[];let e={1:[[0,0,1,1]],2:[[0,.5,1,.5],[0,0,1,.5]],3:[[0,.5,.5,.5],[.5,.5,.5,.5],[0,0,.5,.5]],4:[[0,.5,.5,.5],[.5,.5,.5,.5],[0,0,.5,.5],[.5,0,.5,.5]]}[t];qs?(Ni.push({cam:As.cam,rect:[0,0,1,1]}),sm([0,0,1,1])):(s.forEach((i,r)=>{let a=new qc({name:t>1?i.name:null,col:pn[i.col],map:t>1?230:300});a.r=e[r],ne("huds").append(a.el),Ui.push(a),hf(a);let o=new Bc;Ts.push({ch:o,p:i});let l={cam:o.cam,rect:e[r],own:i.sc.n};Ni.push(l),o.vw=l}),t===3&&(Ni.push({cam:As.cam,rect:[.5,0,.5,.5]}),sm([.5,0,.5,.5],!0))),As.t=0;let n=ye.cars.map(i=>({n:i.n,...vi(i),col:i.col,name:i.name,human:i.human,num:i.num||0}));for(let i of s)i.c&&Zn.send(i.c,{t:"start",view:qs,cars:n,me:i.sc.n,laps:re.laps,track:re.pist});uf()}var es=null;function sm(s,t){let e=Et("ol"),n=new ao(320),i=Et("b"),r=Et("div","hud tv"+(t?" kck":""),Et("div","tabl",i,e),Et("div","mapw",n.c));es={ol:e,mp:n,lap:i,el:r,r:s,small:t},ne("huds").append(r),Ui.push({el:r,r:s,board:1}),hf(Ui[Ui.length-1])}function hy(){let s=ye.order[0];$e(es.lap,"TUR "+Math.min(re.laps,Math.max(1,s.lap+1))+"/"+re.laps);let t=ye.order.map(e=>e.n+(e.dead?"x":"")).join();t!==es.k&&(es.k=t,es.ol.replaceChildren(...ye.order.map(e=>{let n=Et("i");return n.style.background=pn[e.col],Et("li",(e.human?"ins":"")+(e.dead?" olu":""),Et("em","",e.pos),n,Et("span","",e.name))}))),es.mp.draw(ye.cars)}function uy(){if(ye.cars.every(n=>!n.human||n.done))for(let n=0;n<1500&&!ye.cars.every(i=>i.done);n++)ye.step(1/30),ye.ev=[];ne("sonuc-l").replaceChildren(...ye.order.map(n=>{let i=Et("i");return i.style.background=pn[n.col],Et("li",n.human?"ins":"",Et("em","",n.pos),i,Et("b","",n.name),Et("span","",We[n.car].name),Et("u","",n.kills+" vuru\u015F"),Et("u","",n.pts+" puan"),Et("s","",n.done?Yc(n.done):"bitiremedi"))}));let t=ge.find(n=>n.id==="kb");if(t&&t.sc&&t.rc===is){let n=ff(),i=n+t.sc.pts;Un.set("xp",i);let r=We.filter(a=>a.xp>n&&a.xp<=i);$e(ne("kazanc"),`+${t.sc.pts} puan, toplam ${i.toLocaleString("tr")}`+(r.length?". A\xE7\u0131lan ara\xE7: "+r.map(a=>a.name).join(", "):""))}else $e(ne("kazanc"),"");document.body.className="sonuc",Ye="sonuc";let e=ye.order.map(n=>[n.name,n.col,n.done?Yc(n.done):"\u2014",n.human?1:0,n.n]);for(let n of Es())n.c&&Zn.send(n.c,{t:"res",res:e,pos:n.sc?n.sc.pos:0,pts:n.sc&&n.rc===is?n.sc.pts:0,id:ns+is+Math.round(ye.t*100)});uf(),ne("tekrar").focus()}var lf=s=>s.view===void 0?s.view=s.id==="kb"?+(Un.get("kamera")||0):0:s.view,Xs=(s,t)=>{if(t==="v"){s.view=(lf(s)+1)%5,s.id==="kb"&&Un.set("kamera",s.view);let e=Ts.findIndex(n=>n.p===s);e>=0&&(Ts[e].snap=1,Ui[e].say(Jp[s.view],"#fff",.8));return}if(t==="r"||t==="R0"){s.back=t==="r";let e=Ts.find(n=>n.p===s);e&&(e.snap=1);return}Ye!=="yaris"||!s.sc||s.rc!==is||Qc||(t==="f"?ye.use(s.sc):t==="b"?ye.use(s.sc,!0):t==="c"&&ye.cycle(s.sc))};addEventListener("keydown",s=>{let t=s.key;if(document.body.classList.contains("garajda")&&t==="Escape"){ne("garaj-k").click();return}let e=ge.find(n=>n.id==="kb");if(Ye==="yaris"&&!Qc){if(t==="Escape"||t==="Backspace"||s.keyCode===461||s.keyCode===10009){th(!0),s.preventDefault();return}!cn[t]&&e&&(t===" "&&Xs(e,"f"),(t==="x"||t==="X")&&Xs(e,"b"),(t==="c"||t==="C"||t==="e")&&Xs(e,"c"),(t==="v"||t==="V")&&Xs(e,"v"),(t==="r"||t==="R")&&Xs(e,"r")),cn[t]=1,/^Arrow| /.test(t)&&s.preventDefault();return}if(/^Arrow/.test(t)){let n=[...document.querySelectorAll("button")].filter(a=>a.offsetParent&&!a.disabled),i=n.indexOf(document.activeElement),r=n[(i+(t==="ArrowRight"||t==="ArrowDown"?1:-1)+n.length)%n.length];r&&r.focus(),s.preventDefault()}});addEventListener("keyup",s=>{if(cn[s.key]=0,s.key==="r"||s.key==="R"){let t=ge.find(e=>e.id==="kb");t&&Xs(t,"R0")}});addEventListener("blur",()=>{cn={}});var fy=s=>String(s||"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,12)||"Oyuncu",tf=s=>ge.find(t=>t.id===s.id),Zn=ho?null:new Hc(ns,{status:s=>{$e(ne("ag"),s<0?"Telefon ba\u011Flant\u0131s\u0131 i\xE7in adres https olmal\u0131":s?"Ba\u011Flant\u0131 haz\u0131r":"Ba\u011Flant\u0131 kuruluyor\u2026"),ne("ag").className=s>0?"ok":""},leave(s){let t=tf(s);t&&(t.on=!1,t.sc&&(t.sc.away=!0),Ye==="lobi"&&Fi())},back(s){let t=tf(s);t&&(t.on=!0,t.sc&&(t.sc.away=!1),rm(t),Fi())},msg(s,t){let e=tf(s);if(t.t==="hi"){if(!e){if(ge.length>=10){let n=Ye==="lobi"&&ge.findIndex(i=>!i.on);if(n!==!1&&n>=0)ge.splice(n,1);else return Zn.send(s,{t:"dolu"})}e={id:s.id,c:s,in:{st:0,g:0,b:0,n:0}},ge.push(e),e.col=-1}if(e.c=s,e.on=!0,e.sq=0,e.sc&&(e.sc.away=!1),e.name=fy(t.name),Ye!=="yaris"||e.car===void 0){let n=vi(t),i=n.col,r=e.col;We[n.car].xp>(+t.xp||0)&&(n.car=0),Object.assign(e,n),e.col=ge.some(a=>a!==e&&a.col===i)?r>=0?r:am():i}rm(e),Fi();return}if(e)if(t.t==="in"){if(!Array.isArray(t.v)||t.v[4]<=e.sq)return;e.sq=+t.v[4]||0;let n=+t.v[0];e.in.st=Math.max(-1,Math.min(1,isFinite(n)?n:0)),e.in.g=t.v[1]?1:0,e.in.b=t.v[2]?1:0,e.in.n=t.v[3]?1:0}else t.t==="a"&&"fbcvrR0".includes(t.k)?Xs(e,t.k):ge.find(n=>n.on&&n.c)===e&&(t.t==="set"&&Ye!=="yaris"&&["bot","zor","tur","pist"].includes(t.k)?om(t.k,t.d>0?1:-1):t.t==="go"&&Ye!=="yaris"?pf():t.t==="lob"&&Ye==="sonuc"&&df())}});function rm(s){Ye==="yaris"&&s.sc&&s.rc===is&&Zn.send(s.c,{t:"start",view:qs,cars:ye.cars.map(t=>({n:t.n,...vi(t),col:t.col,name:t.name,human:t.human,num:t.num||0})),me:s.sc.n,laps:re.laps,track:re.pist})}function dy(s,t){for(let e of t){let n={};for(let i in e)n[i]=typeof e[i]=="number"?Math.round(e[i]*10)/10:e[i];Vr.push(n)}if(ju+=s,Qu+=s,Qu>.1){Qu=0,im++;for(let e of Es())e.c&&e.sc&&e.rc===is&&(Zn.direct(e.c)||im%3===0)&&Zn.send(e.c,{t:"h",p:e.sc.pos,l:Math.min(re.laps,Math.max(1,e.sc.lap+1)),hp:Math.round(100*e.sc.hp/e.sc.spec.hp),b:Math.round(e.sc.boost),wd:e.sc.warn?Math.round(e.sc.warnD):0,mi:e.sc.mineD<45?Math.round(e.sc.mineD):0,k:e.sc.lock,kt:Math.round(e.sc.lockT*10)/10,pt:e.sc.pts,s:e.sc.slots.map(n=>n.t+n.n),w:e.sc.warn?1:0,d:e.sc.dead>0?1:0,f:e.sc.done?1:0,v:Math.round(Math.abs(e.sc.v)*3.6),n:ye.cars.length})}if(qs&&ju>.033){ju=0;let e=kp(ye);for(let n of Es())n.c&&Zn.direct(n.c)&&(Zn.send(n.c,{t:"s",s:e},!0),Vr.length&&Zn.send(n.c,{t:"e",e:Vr}));Vr=[]}else if(!qs){let e=Vr.filter(n=>n.c!==void 0&&/^(hit|boom|near|jumpok|dtier|block|fall|land)$/.test(n.t));if(Vr=[],e.length){for(let n of Es())if(n.c&&n.sc&&n.rc===is){let i=e.filter(r=>r.c===n.sc.n);i.length&&Zn.send(n.c,{t:"e",e:i})}}}}var Kc=0,ef=0,nf=0,sf=0;function py(s){if(Kc+=s,ef++,Kc<1.6)return;let t=Kc/ef*1e3;Kc=ef=0,!(re.gfx!=="oto"||document.hidden)&&(t>21?(sf=0,(++nf>=2||t>32)&&(nf=0,ts>.52?(ts=Math.max(.5,ts*.84),$c()):Hr!=="dusuk"&&(Un.set("autoq",Hr==="yuksek"?"orta":"dusuk"),Ye==="lobi"&&(jc(),co())))):(nf=0,t<17.6&&ts<(Hr==="yuksek"?1:.85)&&++sf>9&&(sf=0,ts=Math.min(1,ts*1.1),$c())))}function cm(s){requestAnimationFrame(cm);let t=Math.min(.1,(s-af)/1e3||0);af=s,hm(t)}function hm(s){if(py(s),Qc){vn.engines([]);return}let t=ge.find(r=>r.id==="kb");if(t&&t.sc&&Ye==="yaris"){let r=cn.ArrowLeft||cn.a||cn.A,a=cn.ArrowRight||cn.d||cn.D,o=(a?1:0)-(r?1:0);t.in.st=o,t.in.g=cn.ArrowUp||cn.w||cn.W?1:0,t.in.b=cn.ArrowDown||cn.s||cn.S?1:0,t.in.n=cn.Shift||cn.n||cn.N?1:0}let e=Math.max(1,Math.ceil(s/.0168));for(let r=0;r<e;r++)ye.step(s/e);let n=ye.ev;ye.ev=[];let i=ye.view();if(Pn.events(n),Pn.update(i,s),Ye==="yaris"){Zn&&dy(s,n);let r=Ts.map(a=>a.p.sc);for(let a of Ts){let o=a.p.sc;for(let l of n)$p(a.ch,o,l);a.ch.update(o,s,{wide:Ni.length===2,mode:lf(a.p),geo:Pn.geo[o.car],back:a.p.back,snap:a.snap}),a.snap=0,a.ch.vw.mode=lf(a.p),a.ch.vw.back=!!a.p.back,a.ch.vw.camH=a.ch.h,a.ch.vw.sp=a.ch.sp}Ui.forEach((a,o)=>{a.board||(a.ev(n,r[o],re.laps),a.upd(r[o],ye,ye.cars.length))}),es&&Ui.some(a=>a.board)&&(es.f=(es.f||0)+1)%6===0&&hy(),vn.events(n,a=>{if(!r.length)return .5;let o=0;for(let l of r){if(a.c===l.n)return 1;a.x!==void 0&&(o=Math.max(o,1-Math.hypot(a.x-l.x,a.z-l.z)/80))}return o*.7}),vn.engines(r);{let a=r.filter(o=>o.warn).map(o=>o.warnD);a.length&&vn.alarm(Math.min(...a))}ye.over&&(of+=s,of>2.6&&uy())}else vn.engines([]);vn.ambient(kt.theme,Ye==="yaris"?1:.7),(Ye!=="yaris"||qs||Ni.length===4&&Ts.length===3)&&As.update(ye,s),Ye!=="yaris"&&Ni[0].cam!==As.cam&&(Ni=[{cam:As.cam,rect:[0,0,1,1]}]),Pn.draw(Ni)}window.V.tick=hm;ho&&(document.body.dataset.p=1);var my=async()=>{let s=re.gfx==="oto"?cf():re.gfx;try{await Fu(s,t=>{ne("yukc").style.width=Math.round(t*100)+"%"})}catch(t){ne("hata").textContent="Oyun dosyalar\u0131 y\xFCklenemedi ("+t.message+"). Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.",ne("hata").style.display="flex";return}jc(),cy(),co(),Fi(),ne("yuk").remove(),ne(ho?"klv":"basla").focus(),Jc.has("dur")||requestAnimationFrame(t=>{af=t,requestAnimationFrame(cm)})},rf=()=>setTimeout(my,30);document.fonts&&document.fonts.load?Promise.race([document.fonts.load('800 40px "Barlow Condensed"'),new Promise(s=>setTimeout(s,1800))]).then(rf,rf):rf();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
