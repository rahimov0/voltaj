(()=>{typeof globalThis>"u"&&(self.globalThis=self);if(!Array.prototype.at){let n=function(t){return t=Math.trunc(t)||0,t<0&&(t+=this.length),this[t]};for(let t of[Array,String,Float32Array,Uint16Array,Uint32Array])Object.defineProperty(t.prototype,"at",{value:n,writable:!0,configurable:!0})}self.queueMicrotask||(self.queueMicrotask=n=>Promise.resolve().then(n));Object.fromEntries||(Object.fromEntries=n=>{let t={};for(let[e,i]of n)t[e]=i;return t});Array.prototype.flat||Object.defineProperty(Array.prototype,"flat",{value:function(){return[].concat(...this)}});{let n=(e,i)=>{let s=document.createDocumentFragment();for(let r of i)s.appendChild(r instanceof Node?r:document.createTextNode(String(r)));return s},t=Element.prototype;if(!t.append)for(let e of[t,DocumentFragment.prototype])e.append=function(...i){this.appendChild(n(this,i))};t.replaceWith||(t.replaceWith=function(...e){this.parentNode&&this.parentNode.replaceChild(n(this,e),this)}),NodeList.prototype.forEach||(NodeList.prototype.forEach=Array.prototype.forEach)}Object.entries||(Object.entries=n=>Object.keys(n).map(t=>[t,n[t]]));Object.values||(Object.values=n=>Object.keys(n).map(t=>n[t]));String.prototype.padStart||(String.prototype.padStart=function(n,t){let e=String(this);for(t=t===void 0?" ":String(t);e.length<n;)e=t+e;return e});Array.prototype.flatMap||Object.defineProperty(Array.prototype,"flatMap",{value:function(n){return[].concat(...this.map(n))}});Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(n){return this.indexOf(n)>=0}});self.AbortController||(self.AbortController=function(){this.signal=void 0,this.abort=()=>{}});Element.prototype.replaceChildren||(Element.prototype.replaceChildren=function(...n){for(;this.firstChild;)this.removeChild(this.firstChild);this.append(...n)});var _f=0,th=1,Mf=2;var es=1,Sf=2,lr=3,Ri=0,ui=1,be=2,On=0,cr=1,fi=2,eh=3,ih=4,hr=5;var Ms=100,wf=101,Tf=102,Af=103,Ef=104,Rf=200,ur=201,Cf=202,Pf=203,nh=204,Ss=205,If=206,Lf=207,Df=208,kf=209,Nf=210,Uf=211,Ff=212,zf=213,Of=214,lo=0,co=1,ho=2,js=3,uo=4,fo=5,po=6,mo=7,Go=0,Bf=1,Gf=2,Fi=0,sh=1,rh=2,ah=3,fr=4,oh=5,lh=6,ch=7;var hh=300,Bn=301,is=302,ia=303,na=304,Dn=1e3,dn=1001,go=1002,Ge=1003,Vo=1004;var uh=1005;var $e=1006,Vf=1007;var Gn=1008;var Li=1009,fh=1010,dh=1011,dr=1012,Ho=1013,rn=1014,Ci=1015,Ke=1016,Wo=1017,qo=1018,ws=1020,ph=35902,mh=35899,gh=1021,xh=1022,an=1023,pn=1026,yn=1027,Xo=1028,Ko=1029,ns=1030,jo=1031;var Yo=1033,sa=33776,ra=33777,aa=33778,oa=33779,Jo=35840,Zo=35841,$o=35842,Qo=35843,tl=36196,el=37492,il=37496,nl=37488,sl=37489,la=37490,rl=37491,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,xl=37819,bl=37820,vl=37821,yl=36492,_l=36494,Ml=36495,Sl=36283,wl=36284,ca=36285,Tl=36286;var Nr=2300,xo=2301,ro=2302,Xc=2303,Kc=2400,jc=2401,Yc=2402;var Hf=3200;var ha=0,Wf=1,zi="",ri="srgb",Ur="srgb-linear",Fr="linear",Ae="srgb";var ao=7680;var qf=519,Xf=512,Kf=513,jf=514,bh=515,Yf=516,Jf=517,vh=518,yh=519,Zf=35044,Ts=35048;var _h="300 es",Wi=2e3,Ys=2001;function Rp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cp.Float16Array=Float16Array);function Pp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $f(){let n=Js("canvas");return n.style.display="block",n}var Vu={},Zs=null;function Mh(...n){let t="THREE."+n.shift();Zs?Zs("log",t,...n):console.log(t,...n)}function Qf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=Qf(n);let t="THREE."+n.shift();if(Zs)Zs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Zt(...n){n=Qf(n);let t="THREE."+n.shift();if(Zs)Zs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function qi(...n){let t=n.join(" ");t in Vu||(Vu[t]=!0,$t(...n))}function td(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ed={[lo]:lo,[ho]:po,[uo]:uo,[js]:fo,[co]:co,[po]:ho,[mo]:mo,[fo]:js},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vc=Math.PI/180,bo=180/Math.PI;function ua(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function Ip(n,t){return(n%t+t)%t}function yc(n,t,e){return(1-e)*n+e*t}function Al(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Sh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Dp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ch=class Ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var Wt=Ch,gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let o=i[s+0],u=i[s+1],c=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],b=r[a+3];if(f!==b||o!==h||u!==d||c!==p){let g=o*h+u*d+c*p+f*b;g<0&&(h=-h,d=-d,p=-p,b=-b,g=-g);let m=1-l;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);m=Math.sin(m*x)/y,l=Math.sin(l*x)/y,o=o*m+h*l,u=u*m+d*l,c=c*m+p*l,f=f*m+b*l}else{o=o*m+h*l,u=u*m+d*l,c=c*m+p*l,f=f*m+b*l;let x=1/Math.sqrt(o*o+u*u+c*c+f*f);o*=x,u*=x,c*=x,f*=x}}t[e]=o,t[e+1]=u,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],o=i[s+1],u=i[s+2],c=i[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=l*p+c*f+o*d-u*h,t[e+1]=o*p+c*h+u*f-l*d,t[e+2]=u*p+c*d+l*h-o*f,t[e+3]=c*p-l*f-o*h-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,u=l(i/2),c=l(s/2),f=l(r/2),h=o(i/2),d=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=h*c*f+u*d*p,this._y=u*d*f-h*c*p,this._z=u*c*p+h*d*f,this._w=u*c*f-h*d*p;break;case"YXZ":this._x=h*c*f+u*d*p,this._y=u*d*f-h*c*p,this._z=u*c*p-h*d*f,this._w=u*c*f+h*d*p;break;case"ZXY":this._x=h*c*f-u*d*p,this._y=u*d*f+h*c*p,this._z=u*c*p+h*d*f,this._w=u*c*f-h*d*p;break;case"ZYX":this._x=h*c*f-u*d*p,this._y=u*d*f+h*c*p,this._z=u*c*p-h*d*f,this._w=u*c*f+h*d*p;break;case"YZX":this._x=h*c*f+u*d*p,this._y=u*d*f+h*c*p,this._z=u*c*p-h*d*f,this._w=u*c*f-h*d*p;break;case"XZY":this._x=h*c*f-u*d*p,this._y=u*d*f-h*c*p,this._z=u*c*p+h*d*f,this._w=u*c*f+h*d*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],u=e[2],c=e[6],f=e[10],h=i+l+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-o)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(i>l&&i>f){let d=2*Math.sqrt(1+i-l-f);this._w=(c-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(l>f){let d=2*Math.sqrt(1+l-i-f);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+f-i-l);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,u=e._z,c=e._w;return this._x=i*c+a*l+s*u-r*o,this._y=s*c+a*o+r*l-i*u,this._z=r*c+a*u+i*o-s*l,this._w=a*c-i*l-s*o-r*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let u=Math.acos(l),c=Math.sin(u);o=Math.sin(o*u)/c,e=Math.sin(e*u)/c,this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,u=2*(a*s-l*i),c=2*(l*e-r*s),f=2*(r*i-a*e);return this.x=e+o*u+a*f-l*c,this.y=i+o*c+l*u-r*f,this.z=s+o*f+r*c-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var H=Ph,_c=new H,Hu=new gn,Ih=class Ih{constructor(t,e,i,s,r,a,l,o,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,u)}set(t,e,i,s,r,a,l,o,u){let c=this.elements;return c[0]=t,c[1]=s,c[2]=l,c[3]=e,c[4]=r,c[5]=o,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],o=i[6],u=i[1],c=i[4],f=i[7],h=i[2],d=i[5],p=i[8],b=s[0],g=s[3],m=s[6],x=s[1],y=s[4],_=s[7],S=s[2],M=s[5],v=s[8];return r[0]=a*b+l*x+o*S,r[3]=a*g+l*y+o*M,r[6]=a*m+l*_+o*v,r[1]=u*b+c*x+f*S,r[4]=u*g+c*y+f*M,r[7]=u*m+c*_+f*v,r[2]=h*b+d*x+p*S,r[5]=h*g+d*y+p*M,r[8]=h*m+d*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],u=t[7],c=t[8];return e*a*c-e*l*u-i*r*c+i*l*o+s*r*u-s*a*o}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],u=t[7],c=t[8],f=c*a-l*u,h=l*o-c*r,d=u*r-a*o,p=e*f+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return t[0]=f*b,t[1]=(s*u-c*i)*b,t[2]=(l*i-s*a)*b,t[3]=h*b,t[4]=(c*e-s*o)*b,t[5]=(s*r-l*e)*b,t[6]=d*b,t[7]=(i*o-u*e)*b,t[8]=(a*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let o=Math.cos(r),u=Math.sin(r);return this.set(i*o,i*u,-i*(o*a+u*l)+a+t,-s*u,s*o,-s*(-u*a+o*l)+l+e,0,0,1),this}scale(t,e){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(t,e)),this}rotate(t){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-t)),this}translate(t,e){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ih.prototype.isMatrix3=!0;var ee=Ih,Mc=new ee,Wu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let n={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=Ln(s.r),s.g=Ln(s.g),s.b=Ln(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ur]:{primaries:t,whitePoint:i,transfer:Fr,toXYZ:Wu,fromXYZ:qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:Wu,fromXYZ:qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),n}var ye=kp();function Ln(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ls,vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ls===void 0&&(Ls=Js("canvas")),Ls.width=t.width,Ls.height=t.height;let s=Ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ln(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ln(e[i]/255)*255):e[i]=Ln(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Np=0,$s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ua(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Sc(s[a].image)):r.push(Sc(s[a]))}else r=Sc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Sc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Up=0,wc=new H,vi=class n extends mn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=dn,s=dn,r=$e,a=Gn,l=an,o=Li,u=n.DEFAULT_ANISOTROPY,c=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ua(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=hh;vi.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,o=t.elements,u=o[0],c=o[4],f=o[8],h=o[1],d=o[5],p=o[9],b=o[2],g=o[6],m=o[10];if(Math.abs(c-h)<.01&&Math.abs(f-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+h)<.1&&Math.abs(f+b)<.1&&Math.abs(p+g)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(u+1)/2,_=(d+1)/2,S=(m+1)/2,M=(c+h)/4,v=(f+b)/4,w=(p+g)/4;return y>_&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=v/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=v/r,s=w/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(f-b)*(f-b)+(h-c)*(h-c));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(f-b)/x,this.z=(h-c)/x,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var Ee=Lh,yo=class extends mn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends yo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zr=class extends vi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends vi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bo=class Bo{constructor(t,e,i,s,r,a,l,o,u,c,f,h,d,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,u,c,f,h,d,p,b,g)}set(t,e,i,s,r,a,l,o,u,c,f,h,d,p,b,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=u,m[6]=c,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),a=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),u=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*c,d=a*f,p=l*c,b=l*f;e[0]=o*c,e[4]=-o*f,e[8]=u,e[1]=d+p*u,e[5]=h-b*u,e[9]=-l*o,e[2]=b-h*u,e[6]=p+d*u,e[10]=a*o}else if(t.order==="YXZ"){let h=o*c,d=o*f,p=u*c,b=u*f;e[0]=h+b*l,e[4]=p*l-d,e[8]=a*u,e[1]=a*f,e[5]=a*c,e[9]=-l,e[2]=d*l-p,e[6]=b+h*l,e[10]=a*o}else if(t.order==="ZXY"){let h=o*c,d=o*f,p=u*c,b=u*f;e[0]=h-b*l,e[4]=-a*f,e[8]=p+d*l,e[1]=d+p*l,e[5]=a*c,e[9]=b-h*l,e[2]=-a*u,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let h=a*c,d=a*f,p=l*c,b=l*f;e[0]=o*c,e[4]=p*u-d,e[8]=h*u+b,e[1]=o*f,e[5]=b*u+h,e[9]=d*u-p,e[2]=-u,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let h=a*o,d=a*u,p=l*o,b=l*u;e[0]=o*c,e[4]=b-h*f,e[8]=p*f+d,e[1]=f,e[5]=a*c,e[9]=-l*c,e[2]=-u*c,e[6]=d*f+p,e[10]=h-b*f}else if(t.order==="XZY"){let h=a*o,d=a*u,p=l*o,b=l*u;e[0]=o*c,e[4]=-f,e[8]=u*c,e[1]=h*f+b,e[5]=a*c,e[9]=d*f-p,e[2]=p*f-d,e[6]=l*c,e[10]=b*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,zp)}lookAt(t,e,i){let s=this.elements;return ki.subVectors(t,e),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),Xn.crossVectors(i,ki),Xn.lengthSq()===0&&(Math.abs(i.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),Xn.crossVectors(i,ki)),Xn.normalize(),La.crossVectors(ki,Xn),s[0]=Xn.x,s[4]=La.x,s[8]=ki.x,s[1]=Xn.y,s[5]=La.y,s[9]=ki.y,s[2]=Xn.z,s[6]=La.z,s[10]=ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],o=i[8],u=i[12],c=i[1],f=i[5],h=i[9],d=i[13],p=i[2],b=i[6],g=i[10],m=i[14],x=i[3],y=i[7],_=i[11],S=i[15],M=s[0],v=s[4],w=s[8],R=s[12],E=s[1],L=s[5],I=s[9],C=s[13],N=s[2],z=s[6],W=s[10],D=s[14],V=s[3],G=s[7],X=s[11],ct=s[15];return r[0]=a*M+l*E+o*N+u*V,r[4]=a*v+l*L+o*z+u*G,r[8]=a*w+l*I+o*W+u*X,r[12]=a*R+l*C+o*D+u*ct,r[1]=c*M+f*E+h*N+d*V,r[5]=c*v+f*L+h*z+d*G,r[9]=c*w+f*I+h*W+d*X,r[13]=c*R+f*C+h*D+d*ct,r[2]=p*M+b*E+g*N+m*V,r[6]=p*v+b*L+g*z+m*G,r[10]=p*w+b*I+g*W+m*X,r[14]=p*R+b*C+g*D+m*ct,r[3]=x*M+y*E+_*N+S*V,r[7]=x*v+y*L+_*z+S*G,r[11]=x*w+y*I+_*W+S*X,r[15]=x*R+y*C+_*D+S*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],u=t[13],c=t[2],f=t[6],h=t[10],d=t[14],p=t[3],b=t[7],g=t[11],m=t[15],x=o*d-u*h,y=l*d-u*f,_=l*h-o*f,S=a*d-u*c,M=a*h-o*c,v=a*f-l*c;return e*(b*x-g*y+m*_)-i*(p*x-g*S+m*M)+s*(p*y-b*S+m*v)-r*(p*_-b*M+g*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],u=t[6],c=t[10];return e*(a*c-l*u)-i*(r*c-l*o)+s*(r*u-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],u=t[7],c=t[8],f=t[9],h=t[10],d=t[11],p=t[12],b=t[13],g=t[14],m=t[15],x=e*l-i*a,y=e*o-s*a,_=e*u-r*a,S=i*o-s*l,M=i*u-r*l,v=s*u-r*o,w=c*b-f*p,R=c*g-h*p,E=c*m-d*p,L=f*g-h*b,I=f*m-d*b,C=h*m-d*g,N=x*C-y*I+_*L+S*E-M*R+v*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return t[0]=(l*C-o*I+u*L)*z,t[1]=(s*I-i*C-r*L)*z,t[2]=(b*v-g*M+m*S)*z,t[3]=(h*M-f*v-d*S)*z,t[4]=(o*E-a*C-u*R)*z,t[5]=(e*C-s*E+r*R)*z,t[6]=(g*_-p*v-m*y)*z,t[7]=(c*v-h*_+d*y)*z,t[8]=(a*I-l*E+u*w)*z,t[9]=(i*E-e*I-r*w)*z,t[10]=(p*M-b*_+m*x)*z,t[11]=(f*_-c*M-d*x)*z,t[12]=(l*R-a*L-o*w)*z,t[13]=(e*L-i*R+s*w)*z,t[14]=(b*y-p*S-g*x)*z,t[15]=(c*S-f*y+h*x)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,o=t.z,u=r*a,c=r*l;return this.set(u*a+i,u*l-s*o,u*o+s*l,0,u*l+s*o,c*l+i,c*o-s*a,0,u*o-s*l,c*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,u=r+r,c=a+a,f=l+l,h=r*u,d=r*c,p=r*f,b=a*c,g=a*f,m=l*f,x=o*u,y=o*c,_=o*f,S=i.x,M=i.y,v=i.z;return s[0]=(1-(b+m))*S,s[1]=(d+_)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(h+m))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(p+y)*v,s[9]=(g-x)*v,s[10]=(1-(h+b))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ds.set(s[0],s[1],s[2]).length(),l=Ds.set(s[4],s[5],s[6]).length(),o=Ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$i.copy(this);let u=1/a,c=1/l,f=1/o;return $i.elements[0]*=u,$i.elements[1]*=u,$i.elements[2]*=u,$i.elements[4]*=c,$i.elements[5]*=c,$i.elements[6]*=c,$i.elements[8]*=f,$i.elements[9]*=f,$i.elements[10]*=f,e.setFromRotationMatrix($i),i.x=a,i.y=l,i.z=o,this}makePerspective(t,e,i,s,r,a,l=Wi,o=!1){let u=this.elements,c=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),p,b;if(o)p=r/(a-r),b=a*r/(a-r);else if(l===Wi)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(l===Ys)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=f,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=b,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=Wi,o=!1){let u=this.elements,c=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),p,b;if(o)p=1/(a-r),b=a/(a-r);else if(l===Wi)p=-2/(a-r),b=-(a+r)/(a-r);else if(l===Ys)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=f,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=b,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Bo.prototype.isMatrix4=!0;var xe=Bo,Ds=new H,$i=new xe,Fp=new H(0,0,0),zp=new H(1,1,1),Xn=new H,La=new H,ki=new H,Xu=new xe,Ku=new gn,Xi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],u=s[5],c=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-de(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Op=0,ju=new H,ks=new gn,En=new xe,Da=new H,Cr=new H,Bp=new H,Gp=new gn,Yu=new H(1,0,0),Ju=new H(0,1,0),Zu=new H(0,0,1),$u={type:"added"},Vp={type:"removed"},Ns={type:"childadded",child:null},Tc={type:"childremoved",child:null},Ac=!0,Ec=!0,Pe=class n extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Xi,i=new gn,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ee}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Ec,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return ju.copy(t).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Da.copy(t):Da.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(Cr,Da,this.up):En.lookAt(Da,Cr,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(En),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($u),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($u),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let u=0,c=o.length;u<c;u++){let f=o[u];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,u=this.material.length;o<u;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),u=a(t.textures),c=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(l){let o=[];for(let u in l){let c=l[u];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec=t}};Pe.DEFAULT_UP=new H(0,1,0);var ci=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,i),m=this._getHandJoint(u,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],h=c.position.distanceTo(f.position),d=.02,p=.005;u.inputState.pinching&&h>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&h<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ci;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Rc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Dt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=Ip(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Rc(a,r,t+1/3),this.g=Rc(a,r,t),this.b=Rc(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=ri){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ri){let i=id[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ri){return ye.workingToColorSpace(bi.copy(this),t),Math.round(de(bi.r*255,0,255))*65536+Math.round(de(bi.g*255,0,255))*256+Math.round(de(bi.b*255,0,255))}getHexString(t=ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(bi.copy(this),e);let i=bi.r,s=bi.g,r=bi.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,u,c=(l+a)/2;if(l===a)o=0,u=0;else{let f=a-l;switch(u=c<=.5?f/(a+l):f/(2-a-l),a){case i:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-i)/f+2;break;case r:o=(i-s)/f+4;break}o/=6}return t.h=o,t.s=u,t.l=c,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(bi.copy(this),e),t.r=bi.r,t.g=bi.g,t.b=bi.b,t}getStyle(t=ri){ye.workingToColorSpace(bi.copy(this),t);let e=bi.r,i=bi.g,s=bi.b;return t!==ri?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(ps),Qi.s===0&&(Qi.h=ps.h),ps.s===0&&(ps.h=Qi.h);let i=yc(Qi.h,ps.h,e),s=yc(Qi.s,ps.s,e),r=yc(Qi.l,ps.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new Dt;Dt.NAMES=id;var Br=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Gr=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kn=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},tn=new H,Rn=new H,Cc=new H,Cn=new H,Us=new H,Fs=new H,Qu=new H,Pc=new H,Ic=new H,Lc=new H,Dc=new Ee,kc=new Ee,Nc=new Ee,Vr=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),tn.subVectors(t,e),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){tn.subVectors(s,e),Rn.subVectors(i,e),Cc.subVectors(t,e);let a=tn.dot(tn),l=tn.dot(Rn),o=tn.dot(Cc),u=Rn.dot(Rn),c=Rn.dot(Cc),f=a*u-l*l;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(u*o-l*c)*h,p=(a*c-l*o)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,i,s,r,a,l,o){return this.getBarycoord(t,e,i,s,Cn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Cn.x),o.addScaledVector(a,Cn.y),o.addScaledVector(l,Cn.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return Dc.setScalar(0),kc.setScalar(0),Nc.setScalar(0),Dc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,i),Nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dc,r.x),a.addScaledVector(kc,r.y),a.addScaledVector(Nc,r.z),a}static isFrontFacing(t,e,i,s){return tn.subVectors(i,e),Rn.subVectors(t,e),tn.cross(Rn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),tn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;Us.subVectors(s,i),Fs.subVectors(r,i),Pc.subVectors(t,i);let o=Us.dot(Pc),u=Fs.dot(Pc);if(o<=0&&u<=0)return e.copy(i);Ic.subVectors(t,s);let c=Us.dot(Ic),f=Fs.dot(Ic);if(c>=0&&f<=c)return e.copy(s);let h=o*f-c*u;if(h<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(i).addScaledVector(Us,a);Lc.subVectors(t,r);let d=Us.dot(Lc),p=Fs.dot(Lc);if(p>=0&&d<=p)return e.copy(r);let b=d*u-o*p;if(b<=0&&u>=0&&p<=0)return l=u/(u-p),e.copy(i).addScaledVector(Fs,l);let g=c*p-d*f;if(g<=0&&f-c>=0&&d-p>=0)return Qu.subVectors(r,s),l=(f-c)/(f-c+(d-p)),e.copy(s).addScaledVector(Qu,l);let m=1/(g+b+h);return a=b*m,l=h*m,e.copy(i).addScaledVector(Us,a).addScaledVector(Fs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pr),Na.subVectors(this.max,Pr),zs.subVectors(t.a,Pr),Os.subVectors(t.b,Pr),Bs.subVectors(t.c,Pr),!Uc(Wp,zs,Os,Bs,Na)))return!1;Kn.subVectors(Os,zs),jn.subVectors(Bs,Os),ms.subVectors(zs,Bs);let e=[0,-Kn.z,Kn.y,0,-jn.z,jn.y,0,-ms.z,ms.y,Kn.z,0,-Kn.x,jn.z,0,-jn.x,ms.z,0,-ms.x,-Kn.y,Kn.x,0,-jn.y,jn.x,0,-ms.y,ms.x,0];return Uc(e,zs,Os,Bs,Na)?(Ua.crossVectors(Kn,jn),e=[Ua.x,Ua.y,Ua.z],Uc(e,zs,Os,Bs,Na)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new H,new H,new H,new H,new H,new H,new H,new H],en=new H,ka=new xn,zs=new H,Os=new H,Bs=new H,Kn=new H,jn=new H,ms=new H,Pr=new H,Na=new H,Ua=new H,gs=new H,Wp=[1,0,0,0,1,0,0,0,1];function Uc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gs.fromArray(n,r);let l=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),o=t.dot(gs),u=e.dot(gs),c=i.dot(gs);if(Math.max(-Math.max(o,u,c),Math.min(o,u,c))>l)return!1}return!0}var Je=new H,Fa=new Wt,qp=0,Ne=class extends mn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zf,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=t!==void 0?Sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.array)}};var tr=class extends Ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var er=class extends Ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var re=class extends Ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xp=new xn,Ir=new H,Fc=new H,Jn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Fc)),this.expandByPoint(Ir.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kp=0,Hi=new xe,zc=new Pe,Gs=new H,Ni=new xn,Lr=new xn,un=new H,za=new H,Oa=new H,Re=class n extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?er:tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hi.makeRotationFromQuaternion(t),this.applyMatrix4(Hi),this}rotateX(t){return Hi.makeRotationX(t),this.applyMatrix4(Hi),this}rotateY(t){return Hi.makeRotationY(t),this.applyMatrix4(Hi),this}rotateZ(t){return Hi.makeRotationZ(t),this.applyMatrix4(Hi),this}translate(t,e,i){return Hi.makeTranslation(t,e,i),this.applyMatrix4(Hi),this}scale(t,e,i){return Hi.makeScale(t,e,i),this.applyMatrix4(Hi),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ni.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,Ni.min),Oa.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(Oa)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Lr.setFromBufferAttribute(l),this.morphTargetsRelative?(za.addVectors(Ni.min,Lr.min),Oa.addVectors(Ni.max,Lr.max),Ni.expandByPoint(za),Ni.expandByPoint(Oa)):(Ni.expandByPoint(Lr.min),Ni.expandByPoint(Lr.max))}Ni.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let u=0,c=l.count;u<c;u++)un.fromBufferAttribute(l,u),o&&(Gs.fromBufferAttribute(t,u),un.add(Gs)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)l[R]=new H,o[R]=new H;let c=new H,f=new H,h=new H,d=new Wt,p=new Wt,b=new Wt,g=new H,m=new H;function x(R,E,L){u[R]=u[E]=u[L]=1,c.fromBufferAttribute(i,R),f.fromBufferAttribute(i,E),h.fromBufferAttribute(i,L),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),b.fromBufferAttribute(r,L),f.sub(c),h.sub(c),p.sub(d),b.sub(d);let I=1/(p.x*b.y-b.x*p.y);isFinite(I)&&(g.copy(f).multiplyScalar(b.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-b.x).multiplyScalar(I),l[R].add(g),l[E].add(g),l[L].add(g),o[R].add(m),o[E].add(m),o[L].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,E=y.length;R<E;++R){let L=y[R],I=L.start,C=L.count;for(let N=I,z=Math.min(t.count,I+C);N<z;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new H,S=new H,M=new H,v=new H;function w(R){M.fromBufferAttribute(s,R),v.copy(M);let E=l[R];_.copy(E),_.sub(M.multiplyScalar(M.dot(E))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),S.crossVectors(v,E);let I=S.dot(o[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,I)}for(let R=0,E=i.count;R<E;++R)u[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new H,r=new H,a=new H,l=new H,o=new H,u=new H,c=new H,f=new H;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),b=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),l.fromBufferAttribute(i,p),o.fromBufferAttribute(i,b),u.fromBufferAttribute(i,g),l.add(c),o.add(c),u.add(c),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(b,o.x,o.y,o.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(l,o){let u=l.array,c=l.itemSize,f=l.normalized,h=new u.constructor(o.length*c),d=0,p=0;for(let b=0,g=o.length;b<g;b++){l.isInterleavedBufferAttribute?d=o[b]*l.data.stride+l.offset:d=o[b]*c;for(let m=0;m<c;m++)h[p++]=u[d++]}return new Ne(h,c,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],u=t(o,i);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let o=[],u=r[l];for(let c=0,f=u.length;c<f;c++){let h=u[c],d=t(h,i);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let u in o)o[u]!==void 0&&(t[u]=o[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let u=i[o];t.data.attributes[o]=u.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let u=this.morphAttributes[o],c=[];for(let f=0,h=u.length;f<h;f++){let d=u[f];c.push(d.toJSON(t.data))}c.length>0&&(s[o]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(e))}let r=t.morphAttributes;for(let u in r){let c=[],f=r[u];for(let h=0,d=f.length;h<d;h++)c.push(f[h].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,c=a.length;u<c;u++){let f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new H,jp=new H,Yp=new ee,nn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Oc.subVectors(i,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yp.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jp=0,Nn=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ua(),this.name="",this.type="Material",this.blending=cr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=Ss,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new nn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ba=new H,tf=new H,Hr=class extends Pe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,s=e.length;i<s;i++){let r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,i=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let s=e.splice(i,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,s;for(i=1,s=e.length;i<s;i++){let r=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){Ba.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Ba);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ba.setFromMatrixPosition(t.matrixWorld),tf.setFromMatrixPosition(this.matrixWorld);let i=Ba.distanceTo(tf)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&this.transition===!1&&(a-=a*e[s].hysteresis),i>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&e[s].hysteresis>0){let a=e[s].distance,l=a*(1-Math.min(e[s].hysteresis,1));i>l&&(e[s].object.visible=!0,this._transitionProgress=(i-l)/(a-l),s++)}for(;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let i=this.levels;for(let s=0,r=i.length;s<r;s++){let a=i[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},In=new H,Bc=new H,Ga=new H,Va=new H,Mo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bc.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Va.copy(this.origin).sub(Bc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ga),l=Va.dot(this.direction),o=-Va.dot(Ga),u=Va.lengthSq(),c=Math.abs(1-a*a),f,h,d,p;if(c>0)if(f=a*o-l,h=a*l-o,p=r*c,f>=0)if(h>=-p)if(h<=p){let b=1/c;f*=b,h*=b,d=f*(f+a*h+2*l)+h*(a*f+h+2*o)+u}else h=r,f=Math.max(0,-(a*h+l)),d=-f*f+h*(h+2*o)+u;else h=-r,f=Math.max(0,-(a*h+l)),d=-f*f+h*(h+2*o)+u;else h<=-p?(f=Math.max(0,-(-a*r+l)),h=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+h*(h+2*o)+u):h<=p?(f=0,h=Math.min(Math.max(-r,-o),r),d=h*(h+2*o)+u):(f=Math.max(0,-(a*r+l)),h=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+h*(h+2*o)+u);else h=a>0?-r:r,f=Math.max(0,-(a*h+l)),d=-f*f+h*(h+2*o)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bc).addScaledVector(Ga,h),d}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);let i=In.dot(this.direction),s=In.dot(In)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,o,u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,h=this.origin;return u>=0?(i=(t.min.x-h.x)*u,s=(t.max.x-h.x)*u):(i=(t.max.x-h.x)*u,s=(t.min.x-h.x)*u),c>=0?(r=(t.min.y-h.y)*c,a=(t.max.y-h.y)*c):(r=(t.max.y-h.y)*c,a=(t.min.y-h.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-h.z)*f,o=(t.max.z-h.z)*f):(l=(t.max.z-h.z)*f,o=(t.min.z-h.z)*f),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,l=this.direction,o=l.x,u=l.y,c=l.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,b=e.y-a.y,g=e.z-a.z,m=i.x-a.x,x=i.y-a.y,y=i.z-a.z,_=Math.abs(o),S=Math.abs(u),M=Math.abs(c),v,w,R,E,L,I,C,N,z,W,D,V;if(_>=S&&_>=M?(R=o,I=f,z=p,V=m,o>=0?(v=u,w=c,E=h,L=d,C=b,N=g,W=x,D=y):(v=c,w=u,E=d,L=h,C=g,N=b,W=y,D=x)):S>=M?(R=u,I=h,z=b,V=x,u>=0?(v=c,w=o,E=d,L=f,C=g,N=p,W=y,D=m):(v=o,w=c,E=f,L=d,C=p,N=g,W=m,D=y)):(R=c,I=d,z=g,V=y,c>=0?(v=o,w=u,E=f,L=h,C=p,N=b,W=m,D=x):(v=u,w=o,E=h,L=f,C=b,N=p,W=x,D=m)),R===0)return null;let G=v/R,X=w/R,ct=1/R,mt=E-G*I,wt=L-X*I,$=C-G*z,vt=N-X*z,bt=W-G*V,Ct=D-X*V,ut=bt*vt-Ct*$,U=mt*Ct-wt*bt,tt=$*wt-vt*mt;if(s){if(ut<0||U<0||tt<0)return null}else if((ut<0||U<0||tt<0)&&(ut>0||U>0||tt>0))return null;let K=ut+U+tt;if(K===0)return null;let B=ct*(ut*I+U*z+tt*V);return(K>0?B<0:B>0)?null:this.at(B/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ef=new xe,xs=new Mo,Ha=new Jn,nf=new H,Wa=new H,qa=new H,Xa=new H,sf=new H,rf=new H,af=new H,Ka=new Wt,ja=new Wt,Ya=new Wt,Gc=new Ee,Ja=new Ee,of=new H,Za=new H,ie=class extends Pe{constructor(t=new Re,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Ja.setScalar(0);for(let u=0,c=a.length;u<c;u++){let f=o[u];f!==0&&(Gc.fromBufferAttribute(a[u],e),l?Ja.addScaledVector(Gc,f):Ja.addScaledVector(Gc.sub(i),f))}i.add(Ja)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Ha.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ha,nf)===null||xs.origin.distanceToSquared(nf)>(t.far-t.near)**2))&&(ef.copy(r).invert(),xs.copy(t.ray).applyMatrix4(ef),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,b=h.length;p<b;p++){let g=h[p],m=a[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,S=y;_<S;_+=3){let M=l.getX(_),v=l.getX(_+1),w=l.getX(_+2);s=$a(this,m,t,i,u,c,f,M,v,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let g=p,m=b;g<m;g+=3){let x=l.getX(g),y=l.getX(g+1),_=l.getX(g+2);s=$a(this,a,t,i,u,c,f,x,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,b=h.length;p<b;p++){let g=h[p],m=a[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,S=y;_<S;_+=3){let M=_,v=_+1,w=_+2;s=$a(this,m,t,i,u,c,f,M,v,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=p,m=b;g<m;g+=3){let x=g,y=g+1,_=g+2;s=$a(this,a,t,i,u,c,f,x,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Zp(n,t,e,i,s,r,a,l){let o;if(t.side===ui?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,t.side===Ri,l),o===null)return null;Za.copy(l),Za.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(Za);return u<e.near||u>e.far?null:{distance:u,point:Za.clone(),object:n}}function $a(n,t,e,i,s,r,a,l,o,u){n.getVertexAttribute("position",l,Wa),n.getVertexAttribute("position",o,qa),n.getVertexAttribute("position",u,Xa);let c=Zp(n,t,e,i,Wa,qa,Xa,of);if(c){let f=new H;Vr.getBarycoord(of,Wa,qa,Xa,f),s&&(n.getVertexAttribute("uv",l,Ka),n.getVertexAttribute("uv",o,ja),n.getVertexAttribute("uv",u,Ya),c.uv=new Wt().addScaledVector(Ka,f.x).addScaledVector(ja,f.y).addScaledVector(Ya,f.z)),r&&(n.getVertexAttribute("uv1",l,Ka),n.getVertexAttribute("uv1",o,ja),n.getVertexAttribute("uv1",u,Ya),c.uv1=new Wt().addScaledVector(Ka,f.x).addScaledVector(ja,f.y).addScaledVector(Ya,f.z)),a&&(n.getVertexAttribute("normal",l,sf),n.getVertexAttribute("normal",o,rf),n.getVertexAttribute("normal",u,af),c.normal=new H().addScaledVector(sf,f.x).addScaledVector(rf,f.y).addScaledVector(af,f.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a:l,b:o,c:u,normal:new H,materialIndex:0};Vr.getNormal(Wa,qa,Xa,h.normal),c.face=h,c.barycoord=f}return c}var vs=class extends vi{constructor(t=null,e=1,i=1,s,r,a,l,o,u=Ge,c=Ge,f,h){super(null,a,l,o,u,c,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class extends Ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new xe,lf=new xe,Qa=[],cf=new xn,$p=new xe,Dr=new ie,kr=new Jn,yi=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),cf.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(cf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),kr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(i),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),lf.multiplyMatrices(i,Vs),Dr.matrixWorld=lf,Dr.raycast(t,Qa);for(let a=0,l=Qa.length;a<l;a++){let o=Qa[a];o.instanceId=r,o.object=this,e.push(o)}Qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(s*this.count),s,this.count,Xo,Ci));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new Jn,Qp=new Wt(.5,.5),to=new H,Zn=class{constructor(t=new nn,e=new nn,i=new nn,s=new nn,r=new nn,a=new nn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],u=r[3],c=r[4],f=r[5],h=r[6],d=r[7],p=r[8],b=r[9],g=r[10],m=r[11],x=r[12],y=r[13],_=r[14],S=r[15];if(s[0].setComponents(u-a,d-c,m-p,S-x).normalize(),s[1].setComponents(u+a,d+c,m+p,S+x).normalize(),s[2].setComponents(u+l,d+f,m+b,S+y).normalize(),s[3].setComponents(u-l,d-f,m-b,S-y).normalize(),i)s[4].setComponents(o,h,g,_).normalize(),s[5].setComponents(u-o,d-h,m-g,S-_).normalize();else if(s[4].setComponents(u-o,d-h,m-g,S-_).normalize(),e===Wi)s[5].setComponents(u+o,d+h,m+g,S+_).normalize();else if(e===Ys)s[5].setComponents(o,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=Qp.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hf=new xe,So=class n{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zn),i[s].setFromProjectionMatrix(hf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Wr=class extends vi{constructor(t=[],e=Bn,i,s,r,a,l,o,u,c){super(t,e,i,s,r,a,l,o,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sn=class extends vi{constructor(t,e,i,s,r,a,l,o,u){super(t,e,i,s,r,a,l,o,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends vi{constructor(t,e,i=rn,s,r,a,l=Ge,o=Ge,u,c=pn,f=1){if(c!==pn&&c!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,l,o,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qr=class extends Un{constructor(t,e=rn,i=Bn,s,r,a=Ge,l=Ge,o,u=pn){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,i,s,r,a,l,o,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xr=class extends vi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},We=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],u=[],c=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(f,2));function p(b,g,m,x,y,_,S,M,v,w,R){let E=_/v,L=S/w,I=_/2,C=S/2,N=M/2,z=v+1,W=w+1,D=0,V=0,G=new H;for(let X=0;X<W;X++){let ct=X*L-C;for(let mt=0;mt<z;mt++){let wt=mt*E-I;G[b]=wt*x,G[g]=ct*y,G[m]=N,u.push(G.x,G.y,G.z),G[b]=0,G[g]=0,G[m]=M>0?1:-1,c.push(G.x,G.y,G.z),f.push(mt/v),f.push(1-X/w),D+=1}}for(let X=0;X<w;X++)for(let ct=0;ct<v;ct++){let mt=h+ct+z*X,wt=h+ct+z*(X+1),$=h+(ct+1)+z*(X+1),vt=h+(ct+1)+z*X;o.push(mt,wt,vt),o.push(wt,$,vt),V+=6}l.addGroup(d,V,R),d+=V,h+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ys=class n extends Re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],o=[],u=new H,c=new Wt;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;u.x=t*Math.cos(d),u.y=t*Math.sin(d),a.push(u.x,u.y,u.z),l.push(0,0,1),c.x=(a[h]/t+1)/2,c.y=(a[h+1]/t+1)/2,o.push(c.x,c.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let u=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],h=[],d=[],p=0,b=[],g=i/2,m=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function x(){let _=new H,S=new H,M=0,v=(e-t)/i;for(let w=0;w<=r;w++){let R=[],E=w/r,L=E*(e-t)+t;for(let I=0;I<=s;I++){let C=I/s,N=C*o+l,z=Math.sin(N),W=Math.cos(N);S.x=L*z,S.y=-E*i+g,S.z=L*W,f.push(S.x,S.y,S.z),_.set(z,v,W).normalize(),h.push(_.x,_.y,_.z),d.push(C,1-E),R.push(p++)}b.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let E=b[R][w],L=b[R+1][w],I=b[R+1][w+1],C=b[R][w+1];(t>0||R!==0)&&(c.push(E,L,C),M+=3),(e>0||R!==r-1)&&(c.push(L,I,C),M+=3)}u.addGroup(m,M,0),m+=M}function y(_){let S=p,M=new Wt,v=new H,w=0,R=_===!0?t:e,E=_===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*E,0),h.push(0,E,0),d.push(.5,.5),p++;let L=p;for(let I=0;I<=s;I++){let N=I/s*o+l,z=Math.cos(N),W=Math.sin(N);v.x=R*W,v.y=g*E,v.z=R*z,f.push(v.x,v.y,v.z),h.push(0,E,0),M.x=z*.5+.5,M.y=W*.5*E+.5,d.push(M.x,M.y),p++}for(let I=0;I<s;I++){let C=S+I,N=L+I;_===!0?c.push(N,N+1,C):c.push(N+1,N,C),w+=3}u.addGroup(m,w,_===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fn=class n extends we{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wo=class n extends Re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];l(s),u(i),c(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(x){let y=new H,_=new H,S=new H;for(let M=0;M<e.length;M+=3)d(e[M+0],y),d(e[M+1],_),d(e[M+2],S),o(y,_,S,x)}function o(x,y,_,S){let M=S+1,v=[];for(let w=0;w<=M;w++){v[w]=[];let R=x.clone().lerp(_,w/M),E=y.clone().lerp(_,w/M),L=M-w;for(let I=0;I<=L;I++)I===0&&w===M?v[w][I]=R:v[w][I]=R.clone().lerp(E,I/L)}for(let w=0;w<M;w++)for(let R=0;R<2*(M-w)-1;R++){let E=Math.floor(R/2);R%2===0?(h(v[w][E+1]),h(v[w+1][E]),h(v[w][E])):(h(v[w][E+1]),h(v[w+1][E+1]),h(v[w+1][E]))}}function u(x){let y=new H;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function c(){let x=new H;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let _=g(x)/2/Math.PI+.5,S=m(x)/Math.PI+.5;a.push(_,1-S)}p(),f()}function f(){for(let x=0;x<a.length;x+=6){let y=a[x+0],_=a[x+2],S=a[x+4],M=Math.max(y,_,S),v=Math.min(y,_,S);M>.9&&v<.1&&(y<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,y){let _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){let x=new H,y=new H,_=new H,S=new H,M=new Wt,v=new Wt,w=new Wt;for(let R=0,E=0;R<r.length;R+=9,E+=6){x.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),M.set(a[E+0],a[E+1]),v.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),S.copy(x).add(y).add(_).divideScalar(3);let L=g(S);b(M,E+0,x,L),b(v,E+2,y,L),b(w,E+4,_,L)}}function b(x,y,_,S){S<0&&x.x===1&&(a[y]=x.x-1),_.x===0&&_.z===0&&(a[y]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var To=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let l=0,o=r-1,u;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),u=i[s]-a,u<0)l=s+1;else if(u>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let c=i[s],h=i[s+1]-c,d=(a-c)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new Wt:new H);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new H,s=[],r=[],a=[],l=new H,o=new xe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new H)}r[0]=new H,a[0]=new H;let u=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);c<=u&&(u=c,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),h<=u&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function wh(){let n=0,t=0,e=0,i=0;function s(r,a,l,o){n=r,t=l,e=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,u){s(a,l,u*(l-r),u*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,u,c,f){let h=(a-r)/u-(l-r)/(u+c)+(l-a)/c,d=(l-a)/c-(o-a)/(c+f)+(o-l)/f;h*=c,d*=c,s(a,l,h,d)},calc:function(r){let a=r*r,l=a*r;return n+t*r+e*a+i*l}}}var uf=new H,ff=new H,Vc=new wh,Hc=new wh,Wc=new wh,Kr=class extends To{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new H){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let u,c;this.closed||l>0?u=s[(l-1)%r]:(ff.subVectors(s[0],s[1]).add(s[0]),u=ff);let f=s[l%r],h=s[(l+1)%r];if(this.closed||l+2<r?c=s[(l+2)%r]:(uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=uf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(c),d);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),Vc.initNonuniformCatmullRom(u.x,f.x,h.x,c.x,p,b,g),Hc.initNonuniformCatmullRom(u.y,f.y,h.y,c.y,p,b,g),Wc.initNonuniformCatmullRom(u.z,f.z,h.z,c.z,p,b,g)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(u.x,f.x,h.x,c.x,this.tension),Hc.initCatmullRom(u.y,f.y,h.y,c.y,this.tension),Wc.initCatmullRom(u.z,f.z,h.z,c.z,this.tension));return i.set(Vc.calc(o),Hc.calc(o),Wc.calc(o)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ir=class n extends wo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ue=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),o=Math.floor(s),u=l+1,c=o+1,f=t/l,h=e/o,d=[],p=[],b=[],g=[];for(let m=0;m<c;m++){let x=m*h-a;for(let y=0;y<u;y++){let _=y*f-r;p.push(_,-x,0),b.push(0,0,1),g.push(y/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let x=0;x<l;x++){let y=x+u*m,_=x+u*(m+1),S=x+1+u*(m+1),M=x+1+u*m;d.push(y,_,M),d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(b,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var vn=class n extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),u=0,c=[],f=new H,h=new H,d=[],p=[],b=[],g=[];for(let m=0;m<=i;m++){let x=[],y=m/i,_=a+y*l,S=t*Math.cos(_),M=Math.sqrt(t*t-S*S),v=0;m===0&&a===0?v=.5/e:m===i&&o===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let R=w/e,E=s+R*r;f.x=-M*Math.cos(E),f.y=S,f.z=M*Math.sin(E),p.push(f.x,f.y,f.z),h.copy(f).normalize(),b.push(h.x,h.y,h.z),g.push(R+v,1-y),x.push(u++)}c.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let y=c[m][x+1],_=c[m][x],S=c[m+1][x],M=c[m+1][x+1];(m!==0||a>0)&&d.push(y,_,M),(m!==i-1||o<Math.PI)&&d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(b,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nr=class n extends Re{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],u=[],c=[],f=[],h=new H,d=new H,p=new H;for(let b=0;b<=i;b++){let g=a+b/i*l;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),u.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),f.push(m/s),f.push(b/i)}}for(let b=1;b<=i;b++)for(let g=1;g<=s;g++){let m=(s+1)*b+g-1,x=(s+1)*(b-1)+g-1,y=(s+1)*(b-1)+g,_=(s+1)*b+g;o.push(m,x,_),o.push(x,y,_)}this.setIndex(o),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function As(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(df(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function _i(n){let t={};for(let e=0;e<n.length;e++){let i=As(n[e]);for(let s in i)t[s]=i[s]}return t}function df(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function tm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Th(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Es={clone:As,merge:_i},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ao=class extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hi=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},jr=class extends hi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ei=class extends Nn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Go,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Eo=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ro=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function eo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var $n=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Co=class extends $n{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case jc:r=t,l=2*e-i;break;case Yc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case jc:a=t,o=2*i-e;break;case Yc:a=1,o=i+s[1]-s[0];break;default:a=t-1,o=e}let u=(i-e)*.5,c=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(o-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,u=o-l,c=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),b=p*p,g=b*p,m=-h*g+2*h*b-h*p,x=(1+h)*g+(-1.5-2*h)*b+(-.5+h)*p+1,y=(-1-d)*g+(1.5+d)*b+.5*p,_=d*g-d*b;for(let S=0;S!==l;++S)r[S]=m*a[c+S]+x*a[u+S]+y*a[o+S]+_*a[f+S];return r}},Po=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,u=o-l,c=(i-e)/(s-e),f=1-c;for(let h=0;h!==l;++h)r[h]=a[u+h]*f+a[o+h]*c;return r}},Io=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Lo=class extends $n{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,u=o-l,c=this.inTangents,f=this.outTangents;if(!c||!f){let p=(i-e)/(s-e),b=1-p;for(let g=0;g!==l;++g)r[g]=a[u+g]*b+a[o+g]*p;return r}let h=l*2,d=t-1;for(let p=0;p!==l;++p){let b=a[u+p],g=a[o+p],m=d*h+p*2,x=f[m],y=f[m+1],_=t*h+p*2,S=c[_],M=c[_+1],v=sm(i,e,x,S,s);r[p]=nd(v,b,y,M,g)}return r}};function nd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function nm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function sm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let l=nd(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let o=nm(r,t,e,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),eo(t.settings)&&(i.settings={inTangents:Hs(t.settings.inTangents,Array),outTangents:Hs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Nr:e=this.InterpolantFactoryMethodDiscrete;break;case xo:e=this.InterpolantFactoryMethodLinear;break;case ro:e=this.InterpolantFactoryMethodSmooth;break;case Xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;eo(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;eo(this.settings)&&(mf(this.settings.inTangents,t),mf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){Zt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Zt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Pp(s))for(let l=0,o=s.length;l!==o;++l){let u=s[l];if(isNaN(u)){Zt("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ro,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,u=t[l],c=t[l+1];if(u!==c&&(l!==1||u!==t[0]))if(s)o=!0;else{let f=l*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let b=e[f+p];if(b!==e[h+p]||b!==e[d+p]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,o=a*i,u=0;u!==i;++u)e[o+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function mf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=xo;var Qn=class extends Ui{constructor(t,e,i){super(t,e,i)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Nr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Do.prototype.ValueTypeName="color";var ko=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};ko.prototype.ValueTypeName="number";var No=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-e)/(s-e),u=t*l;for(let c=u+l;u!==c;u+=4)gn.slerpFlat(r,0,a,u-l,a,u,o);return r}},Yr=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Ui{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Nr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Uo.prototype.ValueTypeName="vector";var oo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(gf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!gf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function gf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Fo=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,o,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,f){return u.push(c,f),this},this.removeHandler=function(c){let f=u.indexOf(c);return f!==-1&&u.splice(f,2),this},this.getHandler=function(c){for(let f=0,h=u.length;f<h;f+=2){let d=u[f],p=u[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sd=new Fo,sr=class{constructor(t){this.manager=t!==void 0?t:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=new WeakMap,zo=class extends sr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=oo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Ws.get(a);f===void 0&&(f=[],Ws.set(a,f)),f.push({onLoad:e,onError:s})}return a}let l=Js("img");function o(){c(),e&&e(this);let f=Ws.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Ws.delete(this),r.manager.itemEnd(t)}function u(f){c(),s&&s(f),oo.remove(`image:${t}`);let h=Ws.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}Ws.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){l.removeEventListener("load",o,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),oo.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Jr=class extends sr{constructor(t){super(t)}load(t,e,i,s){let r=new vi,a=new zo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},rr=class extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zr=class extends rr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},qc=new xe,xf=new H,bf=new H,$r=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zn,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(xf),bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(qc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},io=new H,no=new gn,fn=new H,Qr=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(io,no,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,no,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(io,no,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,no,fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yn=new H,vf=new Wt,yf=new Wt,ai=class extends Qr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,vf,yf),e.subVectors(yf,vf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/u,s*=a.width/o,i*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jc=class extends $r{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0}},ta=class extends rr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zn=class extends Qr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=c*this.view.offsetY,o=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends $r{constructor(){super(new zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _s=class extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qs=-90,Xs=1,or=class extends Pe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ai(qs,Xs,t,e);s.layers=this.layers,this.add(s);let r=new ai(qs,Xs,t,e);r.layers=this.layers,this.add(r);let a=new ai(qs,Xs,t,e);a.layers=this.layers,this.add(a);let l=new ai(qs,Xs,t,e);l.layers=this.layers,this.add(l);let o=new ai(qs,Xs,t,e);o.layers=this.layers,this.add(o);let u=new ai(qs,Xs,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,o]=e;for(let u of e)this.remove(u);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,u,c]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(f,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Oo=class extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ea=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=rm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function rm(){this._document.hidden===!1&&this.reset()}var Ah="\\[\\]\\.:\\/",am=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",om="[^"+Ah.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),cm=/(WCOD+)?/.source.replace("WCOD",om),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),fm=new RegExp("^"+lm+cm+hm+um+"$"),dm=["material","materials","bones","map"],so=["__proto__","constructor","prototype"],$c=class{constructor(t,e,i){let s=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(am,"")}static parseTrackName(t){let e=fm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=i(l.children);if(o)return o}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(so.includes(i)||so.includes(e.objectIndex)||so.includes(s)||so.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=$c;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $v=new Float32Array(1);var Dh=class Dh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Dh.prototype.isMatrix2=!0;var Qc=Dh;function Rh(n,t,e,i){let s=pm(i);switch(e){case gh:return n*t;case Xo:return n*t/s.components*s.byteLength;case Ko:return n*t/s.components*s.byteLength;case ns:return n*t*2/s.components*s.byteLength;case jo:return n*t*2/s.components*s.byteLength;case xh:return n*t*3/s.components*s.byteLength;case an:return n*t*4/s.components*s.byteLength;case Yo:return n*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zo:case Qo:return Math.max(n,16)*Math.max(t,8)/4;case Jo:case $o:return Math.max(n,8)*Math.max(t,8)/2;case tl:case el:case nl:case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case il:case la:case rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yl:case _l:case Ml:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sl:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ca:case Tl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pm(n){switch(n){case Li:case fh:return{byteLength:1,components:1};case dr:case dh:case Ke:return{byteLength:2,components:1};case Wo:case qo:return{byteLength:2,components:4};case rn:case Ho:case Ci:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ad(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Mm(n){let t=new WeakMap;function e(o,u){let c=o.array,f=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(u,d),n.bufferData(u,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,u,c){let f=u.array,h=u.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let b=h[d],g=h[p];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,b=h.length;p<b;p++){let g=h[p];n.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o,u){return o.start-u.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=t.get(o);u&&(n.deleteBuffer(u.buffer),t.delete(o))}function l(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,u),c.version=o.version}}return{get:r,remove:a,update:l}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ANISOTROPY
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
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,_g=`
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform float backgroundBlurriness;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,j0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Sm,alphahash_pars_fragment:wm,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Em,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Pm,batching_pars_vertex:Im,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:km,bsdfs:Nm,iridescence_fragment:Um,bumpmap_pars_fragment:Fm,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Hm,color_pars_vertex:Wm,color_vertex:qm,common:Xm,defaultnormal_vertex:Km,displacementmap_pars_vertex:jm,displacementmap_vertex:Ym,emissivemap_fragment:Jm,emissivemap_pars_fragment:Zm,colorspace_fragment:$m,colorspace_pars_fragment:Qm,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ig,envmap_pars_vertex:ng,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:ag,fog_fragment:og,fog_pars_fragment:lg,gradientmap_pars_fragment:cg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:fg,lights_pars_begin:dg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:xg,lights_phong_pars_fragment:bg,lights_physical_fragment:vg,lights_physical_pars_fragment:yg,lights_fragment_begin:_g,lights_fragment_maps:Mg,lights_fragment_end:Sg,lightprobes_pars_fragment:wg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Ag,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Pg,map_particle_fragment:Ig,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:kg,morphinstance_vertex:Ng,morphcolor_vertex:Ug,morphnormal_vertex:Fg,morphtarget_pars_vertex:zg,morphtarget_vertex:Og,normal_fragment_begin:Bg,normal_fragment_maps:Gg,normal_pars_fragment:Vg,normal_pars_vertex:Hg,normal_vertex:Wg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:Yg,opaque_fragment:Jg,packing:Zg,premultiplied_alpha_fragment:$g,project_vertex:Qg,dithering_fragment:t0,dithering_pars_fragment:e0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:r0,shadowmap_vertex:a0,shadowmask_pars_fragment:o0,skinbase_vertex:l0,skinning_pars_vertex:c0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:f0,specularmap_pars_fragment:d0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:x0,uv_pars_fragment:b0,uv_pars_vertex:v0,uv_vertex:y0,worldpos_vertex:_0,background_vert:M0,background_frag:S0,backgroundCube_vert:w0,backgroundCube_frag:T0,cube_vert:A0,cube_frag:E0,depth_vert:R0,depth_frag:C0,distance_vert:P0,distance_frag:I0,equirect_vert:L0,equirect_frag:D0,linedashed_vert:k0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:F0,meshlambert_vert:z0,meshlambert_frag:O0,meshmatcap_vert:B0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:H0,meshphong_vert:W0,meshphong_frag:q0,meshphysical_vert:X0,meshphysical_frag:K0,meshtoon_vert:j0,meshtoon_frag:Y0,points_vert:J0,points_frag:Z0,shadow_vert:$0,shadow_frag:Q0,sprite_vert:tx,sprite_frag:ex},pa=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:On});r.uniforms.tEquirect.value=e;let a=new ie(s,r),l=e.minFilter;return e.minFilter===Gn&&(e.minFilter=$e),new or(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Cl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new or(1,10,null),this._boxMesh=new ie(new We(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Bn||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pl(n,t,e){return new pa(n,{minFilter:Gn,generateMipmaps:t,type:Ke,colorSpace:Ur,depthBuffer:e})}function gr(n,t,e){return new _e({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:ui,blending:On,depthTest:!1,depthWrite:!1})}function rd(n){return gr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ad(n){return gr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ix=256,od=256,nx=512,Uh=class{constructor(t){this._cubeMapGenerator=new Cl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Al(6/r),16),ix),l=Math.min(2*a,od),o=2/l,u=2/a,c=Math.max(Math.sqrt(Math.max(r*r-u*u/3-o*o/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Pl(a,!1,!1),i.texture.minFilter=$e);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sx());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(f.width/l),h.sourceSize.value=l,h.radius.value=a>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bn||t.mapping===is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Al(s),od),nx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sx(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Mn={basic:{uniforms:_i([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:_i([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:_i([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:_i([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:_i([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:_i([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:_i([kt.points,kt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:_i([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:_i([kt.common,kt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:_i([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:_i([kt.sprite,kt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:_i([kt.common,kt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:_i([kt.lights,kt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Mn.physical={uniforms:_i([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var El={r:0,b:0,g:0},rx=new xe,Ed=new ee;Ed.set(-1,0,0,0,1,0,0,0,1);function ax(n,t,e,i,s,r){let a=new Dt(0),l=s===!0?0:1,o,u,c=null,f=0,h=null,d=new WeakMap,p=null;function b(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Bn||v===is||v===ia||v===na)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(S):M=t.get(M)}return M}function g(S){let M=S.background,v=d.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(S,v));let w=S.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==w){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Uh(n)),v.renderTarget=p.fromTexture(M,w,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function m(S){let M=!1,v=b(S);v===null?y(a,l):v&&v.isColor&&(y(v,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,M){let v=b(M);v&&v.isCubeTexture?(u===void 0&&(u=new ie(new We(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:As(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Ed),u.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ae,(c!==v||f!==v.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,c=v,f=v.version,h=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new ie(new Ue(2,2),new _e({name:"BackgroundMaterial",uniforms:As(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||f!==v.version||h!==n.toneMapping)&&(o.material.needsUpdate=!0,c=v,f=v.version,h=n.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null))}function y(S,M){S.getRGB(El,Th(n)),e.buffers.color.setClear(El.r,El.g,El.b,M,r)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,y(a,l)},render:m,addToRenderList:x,dispose:_}}function ox(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function l(L,I,C,N,z){let W=!1,D=f(L,N,C,I);r!==D&&(r=D,u(r.object)),W=d(L,N,C,z),W&&p(L,N,C,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(L,I,C,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function o(){return n.createVertexArray()}function u(L){return n.bindVertexArray(L)}function c(L){return n.deleteVertexArray(L)}function f(L,I,C,N){let z=N.wireframe===!0,W=i[I.id];W===void 0&&(W={},i[I.id]=W);let D=L.isInstancedMesh===!0?L.id:0,V=W[D];V===void 0&&(V={},W[D]=V);let G=V[C.id];G===void 0&&(G={},V[C.id]=G);let X=G[z];return X===void 0&&(X=h(o()),G[z]=X),X}function h(L){let I=[],C=[],N=[];for(let z=0;z<e;z++)I[z]=0,C[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:N,object:L,attributes:{},index:null}}function d(L,I,C,N){let z=r.attributes,W=I.attributes,D=0,V=C.getAttributes();for(let G in V)if(V[G].location>=0){let ct=z[G],mt=W[G];if(mt===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(mt=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(mt=L.instanceColor)),ct===void 0||ct.attribute!==mt||mt&&ct.data!==mt.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function p(L,I,C,N){let z={},W=I.attributes,D=0,V=C.getAttributes();for(let G in V)if(V[G].location>=0){let ct=W[G];ct===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor));let mt={};mt.attribute=ct,ct&&ct.data&&(mt.data=ct.data),z[G]=mt,D++}r.attributes=z,r.attributesNum=D,r.index=N}function b(){let L=r.newAttributes;for(let I=0,C=L.length;I<C;I++)L[I]=0}function g(L){m(L,0)}function m(L,I){let C=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;C[L]=1,N[L]===0&&(n.enableVertexAttribArray(L),N[L]=1),z[L]!==I&&(n.vertexAttribDivisor(L,I),z[L]=I)}function x(){let L=r.newAttributes,I=r.enabledAttributes;for(let C=0,N=I.length;C<N;C++)I[C]!==L[C]&&(n.disableVertexAttribArray(C),I[C]=0)}function y(L,I,C,N,z,W,D){D===!0?n.vertexAttribIPointer(L,I,C,z,W):n.vertexAttribPointer(L,I,C,N,z,W)}function _(L,I,C,N){b();let z=N.attributes,W=C.getAttributes(),D=I.defaultAttributeValues;for(let V in W){let G=W[V];if(G.location>=0){let X=z[V];if(X===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),X!==void 0){let ct=X.normalized,mt=X.itemSize,wt=t.get(X);if(wt===void 0)continue;let $=wt.buffer,vt=wt.type,bt=wt.bytesPerElement,Ct=vt===n.INT||vt===n.UNSIGNED_INT||X.gpuType===Ho;if(X.isInterleavedBufferAttribute){let ut=X.data,U=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,tt=X.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let K=0;K<G.locationSize;K++)m(G.location+K,ut.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let K=0;K<G.locationSize;K++)g(G.location+K);n.bindBuffer(n.ARRAY_BUFFER,$);for(let K=0;K<G.locationSize;K++)y(G.location+K,mt/G.locationSize,vt,ct,U*bt,(tt+mt/G.locationSize*K)*bt,Ct)}else{if(X.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)m(G.location+ut,X.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ut=0;ut<G.locationSize;ut++)g(G.location+ut);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ut=0;ut<G.locationSize;ut++)y(G.location+ut,mt/G.locationSize,vt,ct,mt*bt,mt/G.locationSize*ut*bt,Ct)}}else if(D!==void 0){let ct=D[V];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(G.location,ct);break;case 3:n.vertexAttrib3fv(G.location,ct);break;case 4:n.vertexAttrib4fv(G.location,ct);break;default:n.vertexAttrib1fv(G.location,ct)}}}}x()}function S(){R();for(let L in i){let I=i[L];for(let C in I){let N=I[C];for(let z in N){let W=N[z];for(let D in W)c(W[D].object),delete W[D];delete N[z]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let I=i[L.id];for(let C in I){let N=I[C];for(let z in N){let W=N[z];for(let D in W)c(W[D].object),delete W[D];delete N[z]}}delete i[L.id]}function v(L){for(let I in i){let C=i[I];for(let N in C){let z=C[N];if(z[L.id]===void 0)continue;let W=z[L.id];for(let D in W)c(W[D].object),delete W[D];delete z[L.id]}}}function w(L){for(let I in i){let C=i[I],N=L.isInstancedMesh===!0?L.id:0,z=C[N];if(z!==void 0){for(let W in z){let D=z[W];for(let V in D)c(D[V].object),delete D[V];delete z[W]}delete C[N],Object.keys(C).length===0&&delete i[I]}}}function R(){E(),a=!0,r!==s&&(r=s,u(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function lx(n,t,e){let i;function s(o){i=o}function r(o,u){n.drawArrays(i,o,u),e.update(u,i,1)}function a(o,u,c){c!==0&&(n.drawArraysInstanced(i,o,u,c),e.update(u,i,c))}function l(o,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,u,0,c);let h=0;for(let d=0;d<c;d++)h+=u[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function cx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==an&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let w=v===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Li&&v!==Ci&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",c=o(u);c!==u&&($t("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:S,samples:M}}function hx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new nn,l=new ee,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=c(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,b=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?c(null):u();else{let x=r?0:i,y=x*4,_=m.clippingState||null;o.value=_,_=c(p,h,y,d);for(let S=0;S!==y;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function u(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(f,h,d,p){let b=f!==null?f.length:0,g=null;if(b!==0){if(g=o.value,p!==!0||g===null){let m=d+b*4,x=h.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=d;y!==b;++y,_+=4)a.copy(f[y]).applyMatrix4(x,l),a.normal.toArray(g,_),g[_+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}var ld=256,ux=3,fx=20,Rd=256,Cd=16,dx=3,px=new H,mx=new Dt,mr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:l=px}=r,o=this._renderer;this._setSize(a);let u=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,h=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,b=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,b===null&&(t.background=o.getClearColor(mx));let g=new or(i,s,c);return g.position.copy(l),g.update(o,t),o.autoClear=f,o.autoClearColor=h,o.autoClearDepth=d,o.autoClearStencil=p,t.background=b,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ld,Al(t))}_fromTexture(t,e){t.mapping===Bn||t.mapping===is?this._setSize(t.image.length===0?ld:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Pl(t,!1,!1),i=Math.log2(t)-ux;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gx(),this._integrationMaterial=xx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cd);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-dx)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Rd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function gx(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rd}u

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
	`)}function xx(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cd}},`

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
	`)}function bx(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fx}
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
	`)}function vx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===ia||d===na)if(t.has(h)){let p=t.get(h).texture;return l(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let b=new pa(p.height);return b.fromEquirectangularTexture(n,h),t.set(h,b),h.addEventListener("dispose",u),l(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===ia||d===na,b=d===Bn||d===is;if(p||b){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new mr(n)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let x=h.image;return p&&x&&x.height>0||b&&x&&o(x)?(i===null&&(i=new mr(n)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",c),g.texture):null}}}return h}function l(h,d){return d===ia?h.mapping=Bn:d===na&&(h.mapping=is),h}function o(h){let d=0,p=6;for(let b=0;b<p;b++)h[b]!==void 0&&d++;return d===p}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function yx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&qi("WebGLRenderer: "+i+" extension not supported."),s}}}function _x(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(t.remove(b),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function u(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",l),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function c(p){let b=p.attributes;for(let g in b)t.update(b[g],n.ARRAY_BUFFER)}function f(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=b!==null?b.count:g.count-1,y=g.count>=65535?er:tr,_=new y(Math.ceil(x/3)*6,1),S=_.array;if(b!==null){let v=b.array;m=b.version;for(let w=0,R=0;w<x;w+=3){let E=v[w+0],L=v[w+1],I=v[w+2];S[R++]=E,S[R++]=L,S[R++]=L,S[R++]=I,S[R++]=I,S[R++]=E}}else{m=g.version;for(let v=0,w=0;v<x;v+=3){let R=v+0,E=v+1,L=v+2;S[w++]=R,S[w++]=E,S[w++]=E,S[w++]=L,S[w++]=L,S[w++]=R}}_.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,_)}function h(p){let b=r.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let b=s[p].deref();b!==void 0&&o(b)}}return{get:u,update:c,getWireframeAttribute:h,dispose:d}}function Mx(n,t,e){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,h){n.drawElements(i,h,r,f*a),e.update(h,i,1)}function u(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),e.update(h,i,d))}function c(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let b=0;for(let g=0;g<d;g++)b+=h[g];e.update(b,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=u,this.renderMultiDraw=c}function Sx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function wx(n,t,e){let i=new WeakMap,s=new Ee;function r(a,l,o){let u=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=c!==void 0?c.length:0,h=i.get(l);if(h===void 0||h.count!==f){let R=function(){v.dispose(),i.delete(l),l.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),b===!0&&(y=3);let _=l.attributes.position.count*y,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*S*4*f),v=new zr(M,_,S,f);v.type=Ci,v.needsUpdate=!0;let w=y*4;for(let E=0;E<f;E++){let L=g[E],I=m[E],C=x[E],N=_*S*4*E;for(let z=0;z<L.count;z++){let W=z*w;d===!0&&(s.fromBufferAttribute(L,z),M[N+W+0]=s.x,M[N+W+1]=s.y,M[N+W+2]=s.z,M[N+W+3]=0),p===!0&&(s.fromBufferAttribute(I,z),M[N+W+4]=s.x,M[N+W+5]=s.y,M[N+W+6]=s.z,M[N+W+7]=0),b===!0&&(s.fromBufferAttribute(C,z),M[N+W+8]=s.x,M[N+W+9]=s.y,M[N+W+10]=s.z,M[N+W+11]=C.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new Wt(_,S)},i.set(l,h),l.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let b=0;b<u.length;b++)d+=u[b];let p=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",u)}o.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Tx(n,t,e,i,s){let r=new WeakMap;function a(u){let c=s.render.frame,f=u.geometry,h=t.get(u,f);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),r.get(u)!==c&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function l(){r=new WeakMap}function o(u){let c=u.target;c.removeEventListener("dispose",o),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:l}}var Ax={[sh]:"LINEAR_TONE_MAPPING",[rh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[fr]:"ACES_FILMIC_TONE_MAPPING",[lh]:"AGX_TONE_MAPPING",[ch]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};function Ex(n,t,e,i,s,r){let a=new Ve(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,u=null,c=new Re;c.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new re([0,2,0,0,2,0],2));let f=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ie(c,f),d=new zn(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,x=null,y=[],_=!1,S=performance.now();this.setSize=function(M,v){a.setSize(M,v),l!==null&&l.setSize(M,v),o!==null&&o.setSize(M,v);for(let w=0;w<y.length;w++){let R=y[w];R.setSize&&R.setSize(M,v)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;let v=a.width,w=a.height;y.length>0&&l===null&&(l=new Ve(v,w,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),o=new Ve(v,w,{type:Ke,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&u===null&&(u=new Un(v,w),r===!0&&(u.format=yn,u.type=ws)),a.dispose(),a.depthTexture=R?u:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<y.length;E++){let L=y[E];L.setSize&&L.setSize(v,w),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(u)}},this.begin=function(M,v){if(g||M.toneMapping===Fi&&y.length===0)return!1;if(x=v,v!==null){let w=v.width,R=v.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return _===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Fi,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=m,g=!0;let v=performance.now(),w=(v-S)/1e3;S=v;let R=a,E=l;for(let L=0;L<y.length;L++){let I=y[L];I.enabled!==!1&&(I.render(M,E,R,w),I.needsSwap!==!1&&(R=E,E=E===l?o:l))}if(p!==M.outputColorSpace||b!==M.toneMapping){p=M.outputColorSpace,b=M.toneMapping,f.defines={},ye.getTransfer(p)===Ae&&(f.defines.SRGB_TRANSFER="");let L=Ax[b];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(x),M.render(h,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),u!==null&&u.dispose(),c.dispose(),f.dispose()}}var Pd=new vi,Id=new Un(1,1),Ld=new qr(1),Dd=new zr,kd=new _o,Nd=new Wr,cd=[],hd=[],ud=new Float32Array(16),fd=new Float32Array(9),dd=new Float32Array(4);function xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cd[s];if(r===void 0&&(r=new Float32Array(s),cd[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ti(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Il(n,t){let e=hd[t];e===void 0&&(e=new Int32Array(t),hd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),ti(e,t)}}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),ti(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),ti(e,t)}}function Lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;dd.set(i),n.uniformMatrix2fv(this.addr,!1,dd),ti(e,i)}}function Dx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;fd.set(i),n.uniformMatrix3fv(this.addr,!1,fd),ti(e,i)}}function kx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;ud.set(i),n.uniformMatrix4fv(this.addr,!1,ud),ti(e,i)}}function Nx(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),ti(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),ti(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),ti(e,t)}}function Ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),ti(e,t)}}function Gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),ti(e,t)}}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),ti(e,t)}}function Ll(n){return n.version===0&&(n.compareFunction=yh,n.needsUpdate=!0),n}function Hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ll(Id):r=Pd,e.setTexture2D(t||r,s)}function Wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||kd,s)}function qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ll(Ld):r=Nd,e.setTextureCube(t||r,s)}function Xx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dd,s)}function Kx(n){switch(n){case 5126:return Rx;case 35664:return Cx;case 35665:return Px;case 35666:return Ix;case 35674:return Lx;case 35675:return Dx;case 35676:return kx;case 5124:case 35670:return Nx;case 35667:case 35671:return Ux;case 35668:case 35672:return Fx;case 35669:case 35673:return zx;case 5125:return Ox;case 36294:return Bx;case 36295:return Gx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Xx}}function jx(n,t){n.uniform1fv(this.addr,t)}function Yx(n,t){let e=xr(t,this.size,2);n.uniform2fv(this.addr,e)}function Jx(n,t){let e=xr(t,this.size,3);n.uniform3fv(this.addr,e)}function Zx(n,t){let e=xr(t,this.size,4);n.uniform4fv(this.addr,e)}function $x(n,t){let e=xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qx(n,t){let e=xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function tb(n,t){let e=xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function eb(n,t){n.uniform1iv(this.addr,t)}function ib(n,t){n.uniform2iv(this.addr,t)}function nb(n,t){n.uniform3iv(this.addr,t)}function sb(n,t){n.uniform4iv(this.addr,t)}function rb(n,t){n.uniform1uiv(this.addr,t)}function ab(n,t){n.uniform2uiv(this.addr,t)}function ob(n,t){n.uniform3uiv(this.addr,t)}function lb(n,t){n.uniform4uiv(this.addr,t)}function cb(n,t,e){let i=this.cache,s=t.length,r=Il(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ll(Id):a=Pd;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function hb(n,t,e){let i=this.cache,s=t.length,r=Il(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kd,r[a])}function ub(n,t,e){let i=this.cache,s=t.length,r=Il(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ll(Ld):a=Nd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function fb(n,t,e){let i=this.cache,s=t.length,r=Il(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dd,r[a])}function db(n){switch(n){case 5126:return jx;case 35664:return Yx;case 35665:return Jx;case 35666:return Zx;case 35674:return $x;case 35675:return Qx;case 35676:return tb;case 5124:case 35670:return eb;case 35667:case 35671:return ib;case 35668:case 35672:return nb;case 35669:case 35673:return sb;case 5125:return rb;case 36294:return ab;case 36295:return ob;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return fb}}var Fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Kx(e.type)}},zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=db(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},kh=/(\w+)(\])?(\[|\.)?/g;function pd(n,t){n.seq.push(t),n.map[t.id]=t}function pb(n,t,e){let i=n.name,s=i.length;for(kh.lastIndex=0;;){let r=kh.exec(i),a=kh.lastIndex,l=r[1],o=r[2]==="]",u=r[3];if(o&&(l=l|0),u===void 0||u==="["&&a+2===s){pd(e,u===void 0?new Fh(l,n,t):new zh(l,n,t));break}else{let f=e.map[l];f===void 0&&(f=new Oh(l),pd(e,f)),e=f}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);pb(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function md(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var mb=37297,gb=0;function xb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var gd=new ee;function bb(n){ye._getMatrix(gd,ye.workingColorSpace,n);let t=`mat3( ${gd.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case Fr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xb(n.getShaderSource(t),l)}else return r}function vb(n,t){let e=bb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yb={[sh]:"Linear",[rh]:"Reinhard",[ah]:"Cineon",[fr]:"ACESFilmic",[lh]:"AgX",[ch]:"Neutral",[oh]:"Custom"};function _b(n,t){let e=yb[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rl=new H;function Mb(){ye.getLuminanceCoefficients(Rl);let n=Rl.x.toFixed(4),t=Rl.y.toFixed(4),e=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function wb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Tb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function da(n){return n!==""}function bd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ab=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(n){return n.replace(Ab,Eb)}function Eb(n,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bh(e)}var Rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(n){return n.replace(Rb,Cb)}function Cb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Pb={[es]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Ib(n){return Pb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lb={[is]:"ENVMAP_MODE_REFRACTION"};function Db(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Lb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kb={[Go]:"ENVMAP_BLENDING_MULTIPLY",[Bf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};function Nb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":kb[n.combine]||"ENVMAP_BLENDING_NONE"}function Ub(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Ib(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Db(e),f=Nb(e),h=Sb(e),d=wb(r),p=s.createProgram(),b,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(da).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(da).join(`
`),g.length>0&&(g+=`
`)):(b=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),g=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?ue.tonemapping_pars_fragment:"",e.toneMapping!==Fi?_b("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,vb("linearToOutputTexel",e.outputColorSpace),Mb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),a=Bh(a),a=bd(a,e),a=vd(a,e),l=Bh(l),l=bd(l,e),l=vd(l,e),a=yd(a),l=yd(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+b+a,y=m+g+l,_=md(s,s.VERTEX_SHADER,x),S=md(s,s.FRAGMENT_SHADER,y);s.attachShader(p,_),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(_)||"",C=s.getShaderInfoLog(S)||"",N=L.trim(),z=I.trim(),W=C.trim(),D=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,S);else{let G=xd(s,_,"vertex"),X=xd(s,S,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+G+`
`+X)}else N!==""?$t("WebGLProgram: Program Info Log:",N):(z===""||W==="")&&(V=!1);V&&(E.diagnostics={runnable:D,programLog:N,vertexShader:{log:z,prefix:b},fragmentShader:{log:W,prefix:g}})}s.deleteShader(_),s.deleteShader(S),v=new pr(s,p),w=Tb(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,mb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}var Fb=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vh(t),e.set(t,i)),i}},Vh=class{constructor(t){this.id=Fb++,this.code=t,this.usedTimes=0}};function zb(n){return n===ns||n===la||n===ca}function Ob(n,t,e,i,s,r){let a=new Or,l=new Gh,o=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return o.add(v),v===0?"uv":`uv${v}`}function p(v,w,R,E,L,I){let C=E.fog,N=L.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=t.get(v.envMap||z,W),V=h[v.type],G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&$t("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ct=X!==void 0?X.length:0,mt=0;N.morphAttributes.position!==void 0&&(mt=1),N.morphAttributes.normal!==void 0&&(mt=2),N.morphAttributes.color!==void 0&&(mt=3);let wt,$,vt,bt;if(V){let Lt=Mn[V];wt=Lt.vertexShader,$=Lt.fragmentShader}else{wt=v.vertexShader,$=v.fragmentShader;let Lt=l.getVertexShaderStage(v),he=l.getFragmentShaderStage(v);l.update(v,Lt,he),vt=Lt.id,bt=he.id}let Ct=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),U=L.isInstancedMesh===!0,tt=L.isBatchedMesh===!0,K=!!v.map,B=!!v.matcap,rt=!!D,ot=rt&&D.isPMREMTexture===!0,gt=!!v.aoMap,et=!!v.lightMap,Z=!!v.bumpMap&&v.wireframe===!1,at=!!v.normalMap,Pt=!!v.displacementMap,Ft=!!v.emissiveMap,Bt=!!v.metalnessMap,Yt=!!v.roughnessMap,te=v.anisotropy>0,F=v.clearcoat>0,ge=v.diffuseRoughness>0,se=v.dispersion>0,ce=v.retroreflectivity>0,_t=v.iridescence>0,De=v.sheen>0,Ht=v.transmission>0,ne=te&&!!v.anisotropyMap,P=F&&!!v.clearcoatMap,T=F&&!!v.clearcoatNormalMap,j=F&&!!v.clearcoatRoughnessMap,ft=ge&&!!v.diffuseRoughnessMap,lt=_t&&!!v.iridescenceMap,Mt=_t&&!!v.iridescenceThicknessMap,Tt=De&&!!v.sheenColorMap,nt=De&&!!v.sheenRoughnessMap,st=!!v.specularMap,St=!!v.specularColorMap,Ot=!!v.specularIntensityMap,k=Ht&&!!v.transmissionMap,it=Ht&&!!v.thicknessMap,dt=!!v.gradientMap,yt=!!v.alphaMap,Rt=v.alphaTest>0,It=!!v.alphaHash,Jt=!!v.extensions,pt=Fi;v.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(pt=n.toneMapping);let oe=ot?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Xt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:wt,fragmentShader:$,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:tt,batchingColor:tt&&L._colorsTexture!==null,instancing:U,instancingColor:U&&L.instanceColor!==null,instancingMorph:U&&L.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:K,matcap:B,envMap:rt,envMapMode:rt&&D.mapping,envMapPMREM:ot,envMapMaxLod:ot?oe.length-1:null,envMapSize:ot?oe[0].width:null,aoMap:gt,lightMap:et,bumpMap:Z,normalMap:at,displacementMap:Pt,emissiveMap:Ft,normalMapObjectSpace:at&&v.normalMapType===Wf,normalMapTangentSpace:at&&v.normalMapType===ha,packedNormalMap:at&&v.normalMapType===ha&&zb(v.normalMap.format),metalnessMap:Bt,roughnessMap:Yt,anisotropy:te,anisotropyMap:ne,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:ge,diffuseRoughnessMap:ft,dispersion:se,retroreflection:ce,iridescence:_t,iridescenceMap:lt,iridescenceThicknessMap:Mt,sheen:De,sheenColorMap:Tt,sheenRoughnessMap:nt,specularMap:st,specularColorMap:St,specularIntensityMap:Ot,transmission:Ht,transmissionMap:k,thicknessMap:it,gradientMap:dt,opaque:v.transparent===!1&&v.blending===cr&&v.alphaToCoverage===!1,alphaMap:yt,alphaTest:Rt,alphaHash:It,combine:v.combine,mapUv:K&&d(v.map.channel),aoMapUv:gt&&d(v.aoMap.channel),lightMapUv:et&&d(v.lightMap.channel),bumpMapUv:Z&&d(v.bumpMap.channel),normalMapUv:at&&d(v.normalMap.channel),displacementMapUv:Pt&&d(v.displacementMap.channel),emissiveMapUv:Ft&&d(v.emissiveMap.channel),metalnessMapUv:Bt&&d(v.metalnessMap.channel),roughnessMapUv:Yt&&d(v.roughnessMap.channel),anisotropyMapUv:ne&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(v.sheenRoughnessMap.channel),specularMapUv:st&&d(v.specularMap.channel),specularColorMapUv:St&&d(v.specularColorMap.channel),specularIntensityMapUv:Ot&&d(v.specularIntensityMap.channel),transmissionMapUv:k&&d(v.transmissionMap.channel),thicknessMapUv:it&&d(v.thicknessMap.channel),alphaMapUv:yt&&d(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(at||te),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(K||yt),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&at===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:K&&v.map.isVideoTexture===!0&&ye.getTransfer(v.map.colorSpace)===Ae,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&ye.getTransfer(v.emissiveMap.colorSpace)===Ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===be,flipSided:v.side===ui,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&v.extensions.multiDraw===!0||tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xt.vertexUv1s=o.has(1),Xt.vertexUv2s=o.has(2),Xt.vertexUv3s=o.has(3),o.clear(),Xt}function b(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(w,v),m(w,v)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function m(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let w=h[v.type],R;if(w){let E=Mn[w];R=Es.clone(E.uniforms)}else R=v.uniforms;return R}function y(v,w){let R=c.get(w);return R!==void 0?++R.usedTimes:(R=new Ub(n,w,v,s),u.push(R),c.set(w,R)),R}function _(v){if(--v.usedTimes===0){let w=u.indexOf(v);u[w]=u[u.length-1],u.pop(),c.delete(v.cacheKey),v.destroy()}}function S(v){l.remove(v)}function M(){l.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:S,programs:u,dispose:M}}function Bb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Gb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Md(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function l(h,d,p,b,g,m){let x=n[t];return x===void 0?(x={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:g,group:m},n[t]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=p,x.materialVariant=a(h),x.groupOrder=b,x.renderOrder=h.renderOrder,x.z=g,x.group=m),t++,x}function o(h,d,p,b,g,m,x){x.reversedDepth===!0&&(g=-g);let y=l(h,d,p,b,g,m);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function u(h,d,p,b,g,m){let x=l(h,d,p,b,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function c(h,d){e.length>1&&e.sort(h||Gb),i.length>1&&i.sort(d||Md),s.length>1&&s.sort(d||Md)}function f(){for(let h=t,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:u,finish:f,sort:c}}function Vb(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Sd,n.set(i,[a])):s>=r.length?(a=new Sd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Hb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Dt};break;case"SpotLight":e={position:new H,direction:new H,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function Wb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var qb=0;function Xb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Kb(n){let t=new Hb,e=Wb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new xe,a=new xe;function l(u){let c=0,f=0,h=0,d=0,p=0,b=0,g=0,m=0,x=0,y=0,_=0,S=0,M=0,v=0,w=0,R=0;u.sort(Xb);for(let L=0,I=u.length;L<I;L++){let C=u[L],N=C.color,z=C.intensity,W=C.distance,D=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ns?D=C.shadow.map.texture:D=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=N.r*z,f+=N.g*z,h+=N.b*z;else if(C.isSunLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,X=e.get(C);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=X,i.sunShadowMap[p]=D;let ct=G.getViewportCount();for(let mt=0;mt<ct;mt++)i.sunShadowMatrix[b+mt]=G.getMatrix(mt),i.sunShadowCascade[b+mt]=G._cascadeData[mt];b+=ct,p++}i.sun[d]=V,d++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,X=e.get(C);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[g]=X,i.directionalShadowMap[g]=D,i.directionalShadowMatrix[g]=C.shadow.matrix,S++}i.directional[g]=V,g++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(N).multiplyScalar(z),V.distance=W,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[x]=V;let G=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,G.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[x]=G.matrix,C.castShadow){let X=e.get(C);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=D,v++}x++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(N).multiplyScalar(z),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=V,y++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let G=C.shadow,X=e.get(C);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=V,m++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(z),V.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[_]=V,_++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=h;let E=i.hash;(E.sunLength!==d||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==y||E.hemiLength!==_||E.numSunShadows!==p||E.numDirectionalShadows!==S||E.numPointShadows!==M||E.numSpotShadows!==v||E.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=g,i.spot.length=x,i.rectArea.length=y,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,E.sunLength=d,E.directionalLength=g,E.pointLength=m,E.spotLength=x,E.rectAreaLength=y,E.hemiLength=_,E.numSunShadows=p,E.numDirectionalShadows=S,E.numPointShadows=M,E.numSpotShadows=v,E.numSpotMaps=w,i.version=qb++)}function o(u,c){let f=0,h=0,d=0,p=0,b=0,g=0,m=c.matrixWorldInverse;for(let x=0,y=u.length;x<y;x++){let _=u[x];if(_.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),f++}else if(_.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(_.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let S=i.rectArea[b];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:l,setupView:o,state:i}}function wd(n){let t=new Kb(n),e=[],i=[],s=[];function r(f){c.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){i.push(f)}function o(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function u(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:o,setupLightsView:u,pushLight:a,pushShadow:l}}function jb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new wd(n),t.set(s,[l])):r>=a.length?(l=new wd(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var Yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jb=`uniform sampler2D shadow_pass;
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
}`,Zb=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],$b=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Td=new xe,fa=new H,Nh=new H;function Qb(n,t,e){let i=new Zn,s=new Wt,r=new Wt,a=new Ee,l=new Eo,o=new Ro,u={},c=e.maxTextureSize,f={[Ri]:ui,[ui]:Ri,[be]:be},h=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Yb,fragmentShader:Jb}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ie(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let m=this.type;this.render=function(M,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Sf&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);let R=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),I=n.state;I.setBlending(On),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=M.length;N<z;N++){let W=M[N],D=W.shadow;if(D===void 0){$t("WebGLShadowMap:",W,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let V=D.getFrameExtents();s.multiply(V),r.copy(D.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/V.x),s.x=r.x*V.x,D.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/V.y),s.y=r.y*V.y,D.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=G,D.map===null||C===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===lr){if(W.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Ve(s.x,s.y,{format:ns,type:Ke,minFilter:$e,magFilter:$e,generateMipmaps:!1}),D.map.texture.name=W.name+".shadowMap",D.map.depthTexture=new Un(s.x,s.y,Ci),D.map.depthTexture.name=W.name+".shadowMapDepth",D.map.depthTexture.format=pn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ge,D.map.depthTexture.magFilter=Ge}else W.isPointLight?(D.map=new pa(s.x),D.map.depthTexture=new qr(s.x,rn)):(D.map=new Ve(s.x,s.y),D.map.depthTexture=new Un(s.x,s.y,rn)),D.map.depthTexture.name=W.name+".shadowMap",D.map.depthTexture.format=pn,this.type===es?(D.map.depthTexture.compareFunction=G?vh:bh,D.map.depthTexture.minFilter=$e,D.map.depthTexture.magFilter=$e):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ge,D.map.depthTexture.magFilter=Ge);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let X=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();W.isPointLight!==!0&&D.updateMatrices(W,w);let ct=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let mt=0;mt<X;mt++){let wt=D.getCamera(mt);if(W.isPointLight){let $=D.camera,vt=D.matrix,bt=W.distance||$.far;bt!==$.far&&($.far=bt,$.updateProjectionMatrix()),fa.setFromMatrixPosition(W.matrixWorld),$.position.copy(fa),Nh.copy($.position),Nh.add(Zb[mt]),$.up.copy($b[mt]),$.lookAt(Nh),$.updateMatrixWorld(),vt.makeTranslation(-fa.x,-fa.y,-fa.z),Td.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Td,$.coordinateSystem,$.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,mt),n.clear();else{mt===0&&(n.setRenderTarget(D.map),n.clear());let $=D.getViewport(mt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),I.viewport(a)}i=D.getFrustum(mt),_(v,w,wt,W,ct,this.type)}D.isPointLightShadow!==!0&&this.type===lr&&x(D,w),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(R,E,L)};function x(M,v){let w=t.update(b);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ve(s.x,s.y,{format:ns,type:Ke}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,w,h,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,w,d,b,null)}function y(M,v,w,R){let E=null,L=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)E=L;else if(E=w.isPointLight===!0?o:l,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=E.uuid,C=v.uuid,N=u[I];N===void 0&&(N={},u[I]=N);let z=N[C];z===void 0&&(z=E.clone(),N[C]=z,v.addEventListener("dispose",S)),E=z}if(E.visible=v.visible,E.wireframe=v.wireframe,R===lr?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:f[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=n.properties.get(E);I.light=w}return E}function _(M,v,w,R,E,L){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===lr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let N=t.update(M),z=M.material;if(Array.isArray(z)){let W=N.groups;for(let D=0,V=W.length;D<V;D++){let G=W[D],X=z[G.materialIndex];if(X&&X.visible){let ct=y(M,X,R,L);M.onBeforeShadow(n,M,v,w,N,ct,G),n.renderBufferDirect(w,null,N,ct,M,G),M.onAfterShadow(n,M,v,w,N,ct,G)}}}else if(z.visible){let W=y(M,z,R,L);M.onBeforeShadow(n,M,v,w,N,W,null),n.renderBufferDirect(w,null,N,W,M,null),M.onAfterShadow(n,M,v,w,N,W,null)}}let C=M.children;for(let N=0,z=C.length;N<z;N++)_(C[N],v,w,R,E,L)}function S(M){M.target.removeEventListener("dispose",S);for(let w in u){let R=u[w],E=M.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function tv(n,t){function e(){let k=!1,it=new Ee,dt=null,yt=new Ee(0,0,0,0);return{setMask:function(Rt){dt!==Rt&&!k&&(n.colorMask(Rt,Rt,Rt,Rt),dt=Rt)},setLocked:function(Rt){k=Rt},setClear:function(Rt,It,Jt,pt,oe){oe===!0&&(Rt*=pt,It*=pt,Jt*=pt),it.set(Rt,It,Jt,pt),yt.equals(it)===!1&&(n.clearColor(Rt,It,Jt,pt),yt.copy(it))},reset:function(){k=!1,dt=null,yt.set(-1,0,0,0)}}}function i(){let k=!1,it=!1,dt=null,yt=null,Rt=null;return{setReversed:function(It){if(it!==It){let Jt=t.get("EXT_clip_control");It?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),it=It;let pt=Rt;Rt=null,this.setClear(pt)}},getReversed:function(){return it},setTest:function(It){It?ut(n.DEPTH_TEST):U(n.DEPTH_TEST)},setMask:function(It){dt!==It&&!k&&(n.depthMask(It),dt=It)},setFunc:function(It){if(it&&(It=ed[It]),yt!==It){switch(It){case lo:n.depthFunc(n.NEVER);break;case co:n.depthFunc(n.ALWAYS);break;case ho:n.depthFunc(n.LESS);break;case js:n.depthFunc(n.LEQUAL);break;case uo:n.depthFunc(n.EQUAL);break;case fo:n.depthFunc(n.GEQUAL);break;case po:n.depthFunc(n.GREATER);break;case mo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=It}},setLocked:function(It){k=It},setClear:function(It){Rt!==It&&(Rt=It,it&&(It=1-It),n.clearDepth(It))},reset:function(){k=!1,dt=null,yt=null,Rt=null,it=!1}}}function s(){let k=!1,it=null,dt=null,yt=null,Rt=null,It=null,Jt=null,pt=null,oe=null;return{setTest:function(Xt){k||(Xt?ut(n.STENCIL_TEST):U(n.STENCIL_TEST))},setMask:function(Xt){it!==Xt&&!k&&(n.stencilMask(Xt),it=Xt)},setFunc:function(Xt,Lt,he){(dt!==Xt||yt!==Lt||Rt!==he)&&(n.stencilFunc(Xt,Lt,he),dt=Xt,yt=Lt,Rt=he)},setOp:function(Xt,Lt,he){(It!==Xt||Jt!==Lt||pt!==he)&&(n.stencilOp(Xt,Lt,he),It=Xt,Jt=Lt,pt=he)},setLocked:function(Xt){k=Xt},setClear:function(Xt){oe!==Xt&&(n.clearStencil(Xt),oe=Xt)},reset:function(){k=!1,it=null,dt=null,yt=null,Rt=null,It=null,Jt=null,pt=null,oe=null}}}let r=new e,a=new i,l=new s,o={},u=new WeakMap,c={},f={},h={},d=new WeakMap,p=[],b=null,g=!1,m=null,x=null,y=null,_=null,S=null,M=null,v=null,w=new Dt(0,0,0),R=0,E=!1,L=null,I=null,C=null,N=null,z=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,V=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=V>=2);let X=null,ct={},mt=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),$=new Ee().fromArray(mt),vt=new Ee().fromArray(wt);function bt(k,it,dt,yt){let Rt=new Uint8Array(4),It=n.createTexture();n.bindTexture(k,It),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<dt;Jt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(it+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return It}let Ct={};Ct[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ut(n.DEPTH_TEST),a.setFunc(js),at(!1),Pt(th),ut(n.CULL_FACE),et(On);function ut(k){c[k]!==!0&&(n.enable(k),c[k]=!0)}function U(k){c[k]!==!1&&(n.disable(k),c[k]=!1)}function tt(k,it){return k===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===it&&h[n.READ_FRAMEBUFFER]===it?!1:(n.bindFramebuffer(n.FRAMEBUFFER,it),h[n.DRAW_FRAMEBUFFER]=it,h[n.READ_FRAMEBUFFER]=it,!0):h[k]===it?!1:(n.bindFramebuffer(k,it),h[k]=it,!0)}function K(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),h[k]||null}function B(k,it){let dt=p,yt=!1;if(k){dt=d.get(it),dt===void 0&&(dt=[],d.set(it,dt));let Rt=k.textures;if(dt.length!==Rt.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let It=0,Jt=Rt.length;It<Jt;It++)dt[It]=n.COLOR_ATTACHMENT0+It;dt.length=Rt.length,yt=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,yt=!0);yt&&n.drawBuffers(dt)}function rt(k){return b!==k?(n.useProgram(k),b=k,!0):!1}let ot={[Ms]:n.FUNC_ADD,[wf]:n.FUNC_SUBTRACT,[Tf]:n.FUNC_REVERSE_SUBTRACT};ot[Af]=n.MIN,ot[Ef]=n.MAX;let gt={[Rf]:n.ZERO,[ur]:n.ONE,[Cf]:n.SRC_COLOR,[nh]:n.SRC_ALPHA,[Nf]:n.SRC_ALPHA_SATURATE,[Df]:n.DST_COLOR,[If]:n.DST_ALPHA,[Pf]:n.ONE_MINUS_SRC_COLOR,[Ss]:n.ONE_MINUS_SRC_ALPHA,[kf]:n.ONE_MINUS_DST_COLOR,[Lf]:n.ONE_MINUS_DST_ALPHA,[Uf]:n.CONSTANT_COLOR,[Ff]:n.ONE_MINUS_CONSTANT_COLOR,[zf]:n.CONSTANT_ALPHA,[Of]:n.ONE_MINUS_CONSTANT_ALPHA};function et(k,it,dt,yt,Rt,It,Jt,pt,oe,Xt){if(k===On){g===!0&&(U(n.BLEND),g=!1);return}if(g===!1&&(ut(n.BLEND),g=!0),k!==hr){if(k!==m||Xt!==E){if((x!==Ms||S!==Ms)&&(n.blendEquation(n.FUNC_ADD),x=Ms,S=Ms),Xt)switch(k){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fi:n.blendFunc(n.ONE,n.ONE);break;case eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Zt("WebGLState: Invalid blending: ",k);break}else switch(k){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case eh:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",k);break}y=null,_=null,M=null,v=null,w.set(0,0,0),R=0,m=k,E=Xt}return}Rt=Rt||it,It=It||dt,Jt=Jt||yt,(it!==x||Rt!==S)&&(n.blendEquationSeparate(ot[it],ot[Rt]),x=it,S=Rt),(dt!==y||yt!==_||It!==M||Jt!==v)&&(n.blendFuncSeparate(gt[dt],gt[yt],gt[It],gt[Jt]),y=dt,_=yt,M=It,v=Jt),(pt.equals(w)===!1||oe!==R)&&(n.blendColor(pt.r,pt.g,pt.b,oe),w.copy(pt),R=oe),m=k,E=!1}function Z(k,it){k.side===be?U(n.CULL_FACE):ut(n.CULL_FACE);let dt=k.side===ui;it&&(dt=!dt),at(dt),k.blending===cr&&k.transparent===!1?et(On):et(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let yt=k.stencilWrite;l.setTest(yt),yt&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Bt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):U(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(k){L!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),L=k)}function Pt(k){k!==_f?(ut(n.CULL_FACE),k!==I&&(k===th?n.cullFace(n.BACK):k===Mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):U(n.CULL_FACE),I=k}function Ft(k){k!==C&&(D&&n.lineWidth(k),C=k)}function Bt(k,it,dt){k?(ut(n.POLYGON_OFFSET_FILL),(N!==it||z!==dt)&&(N=it,z=dt,a.getReversed()&&(it=-it,dt=-dt),n.polygonOffset(it,dt))):U(n.POLYGON_OFFSET_FILL)}function Yt(k){k?ut(n.SCISSOR_TEST):U(n.SCISSOR_TEST)}function te(k){k===void 0&&(k=n.TEXTURE0+W-1),X!==k&&(n.activeTexture(k),X=k)}function F(k,it,dt){dt===void 0&&(X===null?dt=n.TEXTURE0+W-1:dt=X);let yt=ct[dt];yt===void 0&&(yt={type:void 0,texture:void 0},ct[dt]=yt),(yt.type!==k||yt.texture!==it)&&(X!==dt&&(n.activeTexture(dt),X=dt),n.bindTexture(k,it||Ct[k]),yt.type=k,yt.texture=it)}function ge(){let k=ct[X];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function se(){try{n.compressedTexImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function _t(){try{n.texSubImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function De(){try{n.texSubImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function Ht(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function ne(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function P(){try{n.texStorage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function T(){try{n.texStorage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function j(){try{n.texImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function ft(){try{n.texImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function lt(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function Mt(k,it){f[k]!==it&&(n.pixelStorei(k,it),f[k]=it)}function Tt(k){$.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),$.copy(k))}function nt(k){vt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),vt.copy(k))}function st(k,it){let dt=u.get(it);dt===void 0&&(dt=new WeakMap,u.set(it,dt));let yt=dt.get(k);yt===void 0&&(yt=n.getUniformBlockIndex(it,k.name),n.uniformBlockBinding(it,yt,yt),dt.set(k,yt))}function St(k,it,dt){let Rt=u.get(it).get(k);o[Rt]!==dt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Rt,dt),o[Rt]=dt)}function Ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},X=null,ct={},h={},o={},d=new WeakMap,p=[],b=null,g=!1,m=null,x=null,y=null,_=null,S=null,M=null,v=null,w=new Dt(0,0,0),R=0,E=!1,L=null,I=null,C=null,N=null,z=null,$.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ut,disable:U,bindFramebuffer:tt,getBoundFramebuffer:K,drawBuffers:B,useProgram:rt,setBlending:et,setMaterial:Z,setFlipSided:at,setCullFace:Pt,setLineWidth:Ft,setPolygonOffset:Bt,setScissorTest:Yt,activeTexture:te,bindTexture:F,unbindTexture:ge,compressedTexImage2D:se,compressedTexImage3D:ce,texImage2D:j,texImage3D:ft,pixelStorei:Mt,getParameter:lt,updateUBOMapping:st,uniformBlockBinding:St,texStorage2D:P,texStorage3D:T,texSubImage2D:_t,texSubImage3D:De,compressedTexSubImage2D:Ht,compressedTexSubImage3D:ne,scissor:Tt,viewport:nt,reset:Ot}}function ev(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Wt,c=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,b=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):Js("canvas")}function x(P,T,j){let ft=1,lt=ne(P);if((lt.width>j||lt.height>j)&&(ft=j/Math.max(lt.width,lt.height)),ft<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Mt=Math.floor(ft*lt.width),Tt=Math.floor(ft*lt.height);h===void 0&&(h=m(Mt,Tt));let nt=T?m(Mt,Tt):h;return nt.width=Mt,nt.height=Tt,nt.getContext("2d").drawImage(P,0,0,Mt,Tt),$t("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Mt+"x"+Tt+")."),nt}else return"data"in P&&$t("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function y(P){return P.type===Ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,T,j,ft,lt,Mt=!1){if(P!==null){if(n[P]!==void 0)return n[P];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Tt;ft&&(Tt=t.get("EXT_texture_norm16"),Tt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===n.RED&&(j===n.FLOAT&&(nt=n.R32F),j===n.HALF_FLOAT&&(nt=n.R16F),j===n.UNSIGNED_BYTE&&(nt=n.R8),j===n.UNSIGNED_SHORT&&Tt&&(nt=Tt.R16_EXT),j===n.SHORT&&Tt&&(nt=Tt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(nt=n.R8UI),j===n.UNSIGNED_SHORT&&(nt=n.R16UI),j===n.UNSIGNED_INT&&(nt=n.R32UI),j===n.BYTE&&(nt=n.R8I),j===n.SHORT&&(nt=n.R16I),j===n.INT&&(nt=n.R32I)),T===n.RG&&(j===n.FLOAT&&(nt=n.RG32F),j===n.HALF_FLOAT&&(nt=n.RG16F),j===n.UNSIGNED_BYTE&&(nt=n.RG8),j===n.UNSIGNED_SHORT&&Tt&&(nt=Tt.RG16_EXT),j===n.SHORT&&Tt&&(nt=Tt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(nt=n.RG8UI),j===n.UNSIGNED_SHORT&&(nt=n.RG16UI),j===n.UNSIGNED_INT&&(nt=n.RG32UI),j===n.BYTE&&(nt=n.RG8I),j===n.SHORT&&(nt=n.RG16I),j===n.INT&&(nt=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),j===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),j===n.UNSIGNED_INT&&(nt=n.RGB32UI),j===n.BYTE&&(nt=n.RGB8I),j===n.SHORT&&(nt=n.RGB16I),j===n.INT&&(nt=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),j===n.UNSIGNED_INT&&(nt=n.RGBA32UI),j===n.BYTE&&(nt=n.RGBA8I),j===n.SHORT&&(nt=n.RGBA16I),j===n.INT&&(nt=n.RGBA32I)),T===n.RGB&&(j===n.UNSIGNED_SHORT&&Tt&&(nt=Tt.RGB16_EXT),j===n.SHORT&&Tt&&(nt=Tt.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),T===n.RGBA){let st=Mt?Fr:ye.getTransfer(lt);j===n.FLOAT&&(nt=n.RGBA32F),j===n.HALF_FLOAT&&(nt=n.RGBA16F),j===n.UNSIGNED_BYTE&&(nt=st===Ae?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Tt&&(nt=Tt.RGBA16_EXT),j===n.SHORT&&Tt&&(nt=Tt.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(P,T){let j;return P?T===null||T===rn||T===ws?j=n.DEPTH24_STENCIL8:T===Ci?j=n.DEPTH32F_STENCIL8:T===dr&&(j=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===rn||T===ws?j=n.DEPTH_COMPONENT24:T===Ci?j=n.DEPTH_COMPONENT32F:T===dr&&(j=n.DEPTH_COMPONENT16),j}function w(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ge&&P.minFilter!==$e?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),b.register(P,T,T)}function E(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),b.unregister(T))}function L(P){C(P.target)}function I(P){N(P.target)}function C(P){P.removeEventListener("dispose",L),E(P),W(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&f.delete(P)}function N(P){P.removeEventListener("dispose",I),E(P),V(P)}function z(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):C(T))}p.clear(),f.clear()}function W(P){let T=i.get(P);if(T.__webglInit===void 0)return;let j=P.source,ft=d.get(j);if(ft){let lt=ft[T.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&D(P),Object.keys(ft).length===0&&d.delete(j)}i.remove(P)}function D(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let j=P.source,ft=d.get(j);delete ft[T.__cacheKey],a.memory.textures--}function V(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=P.depthTexture;if(j&&j.renderTarget===P&&C(j),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(T.__webglFramebuffer[lt]))for(let Mt=0;Mt<T.__webglFramebuffer[lt].length;Mt++)n.deleteFramebuffer(T.__webglFramebuffer[lt][Mt]);else n.deleteFramebuffer(T.__webglFramebuffer[lt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[lt])}else{if(Array.isArray(T.__webglFramebuffer))for(let lt=0;lt<T.__webglFramebuffer.length;lt++)n.deleteFramebuffer(T.__webglFramebuffer[lt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let lt=0;lt<T.__webglColorRenderbuffer.length;lt++)T.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[lt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ft=P.textures;for(let lt=0,Mt=ft.length;lt<Mt;lt++){let Tt=i.get(ft[lt]);Tt.__webglTexture&&(n.deleteTexture(Tt.__webglTexture),a.memory.textures--),i.remove(ft[lt])}i.remove(P)}let G=0;function X(){G=0}function ct(){return G}function mt(P){G=P}function wt(){let P=G;return P>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,P}function $(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function vt(P,T){let j=i.get(P);if(P.isVideoTexture&&De(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let ft=P.image;if(ft===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{et(j,P,T);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function bt(P,T){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){et(j,P,T);return}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function Ct(P,T){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){et(j,P,T);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function ut(P,T){let j=i.get(P);if(P.version>0&&j.__version!==P.version){Z(j,P,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}let U={[Dn]:n.REPEAT,[dn]:n.CLAMP_TO_EDGE,[go]:n.MIRRORED_REPEAT},tt={[Ge]:n.NEAREST,[Vo]:n.NEAREST_MIPMAP_NEAREST,[uh]:n.NEAREST_MIPMAP_LINEAR,[$e]:n.LINEAR,[Vf]:n.LINEAR_MIPMAP_NEAREST,[Gn]:n.LINEAR_MIPMAP_LINEAR},K={[Xf]:n.NEVER,[yh]:n.ALWAYS,[Kf]:n.LESS,[bh]:n.LEQUAL,[jf]:n.EQUAL,[vh]:n.GEQUAL,[Yf]:n.GREATER,[Jf]:n.NOTEQUAL};function B(P,T){let j=T.magFilter,ft=T.minFilter;if(T.type===Ci&&T.format!==pn&&T.format!==yn&&t.has("OES_texture_float_linear")===!1&&((j!==Ge||ft!==Ge&&ft!==Vo)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Ge,ft=ft!==Ge&&ft!==$e&&T.mipmaps.length>0?Vo:Ge),n.texParameteri(P,n.TEXTURE_WRAP_S,U[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,U[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,U[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,tt[j]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,tt[ft]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ge||T.minFilter!==uh&&T.minFilter!==Gn||T.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function rt(P,T){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),R(T));let ft=T.source,lt=d.get(ft);lt===void 0&&(lt={},d.set(ft,lt));let Mt=$(T);if(Mt!==P.__cacheKey){lt[Mt]===void 0&&(lt[Mt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),lt[Mt].usedTimes++;let Tt=lt[P.__cacheKey];Tt!==void 0&&(lt[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&D(T)),P.__cacheKey=Mt,P.__webglTexture=lt[Mt].texture}return j}function ot(P,T,j){return Math.floor(Math.floor(P/j)/T)}function gt(P,T,j,ft){let Mt=P.updateRanges;if(Mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,j,ft,T.data);else{Mt.sort((Ot,k)=>Ot.start-k.start);let Tt=0;for(let Ot=1;Ot<Mt.length;Ot++){let k=Mt[Tt],it=Mt[Ot],dt=k.start+k.count,yt=ot(it.start,T.width,4),Rt=ot(k.start,T.width,4);it.start<=dt+1&&yt===Rt&&ot(it.start+it.count-1,T.width,4)===yt?k.count=Math.max(k.count,it.start+it.count-k.start):(++Tt,Mt[Tt]=it)}Mt.length=Tt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),St=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ot=0,k=Mt.length;Ot<k;Ot++){let it=Mt[Ot],dt=Math.floor(it.start/4),yt=Math.ceil(it.count/4),Rt=dt%T.width,It=Math.floor(dt/T.width),Jt=yt,pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,It),e.texSubImage2D(n.TEXTURE_2D,0,Rt,It,Jt,pt,j,ft,T.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function et(P,T,j){let ft=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ft=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ft=n.TEXTURE_3D);let lt=rt(P,T),Mt=T.source;e.bindTexture(ft,P.__webglTexture,n.TEXTURE0+j);let Tt=i.get(Mt);if(Mt.version!==Tt.__version||lt===!0){if(e.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let pt=ye.getPrimaries(ye.workingColorSpace),oe=T.colorSpace===zi?null:ye.getPrimaries(T.colorSpace),Xt=T.colorSpace===zi||pt===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let st=x(T.image,!1,s.maxTextureSize);st=Ht(T,st);let St=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),k=M(T.internalFormat,St,Ot,T.normalized,T.colorSpace,T.isVideoTexture);B(ft,T);let it,dt=T.mipmaps,yt=T.isVideoTexture!==!0,Rt=Tt.__version===void 0||lt===!0,It=Mt.dataReady,Jt=w(T,st);if(T.isDepthTexture)k=v(T.format===yn,T.type),Rt&&(yt?e.texStorage2D(n.TEXTURE_2D,1,k,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,k,st.width,st.height,0,St,Ot,null));else if(T.isDataTexture)if(dt.length>0){yt&&Rt&&e.texStorage2D(n.TEXTURE_2D,Jt,k,dt[0].width,dt[0].height);for(let pt=0,oe=dt.length;pt<oe;pt++)it=dt[pt],yt?It&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,it.width,it.height,St,Ot,it.data):e.texImage2D(n.TEXTURE_2D,pt,k,it.width,it.height,0,St,Ot,it.data);T.generateMipmaps=!1}else yt?(Rt&&e.texStorage2D(n.TEXTURE_2D,Jt,k,st.width,st.height),It&&gt(T,st,St,Ot)):e.texImage2D(n.TEXTURE_2D,0,k,st.width,st.height,0,St,Ot,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,k,dt[0].width,dt[0].height,st.depth);for(let pt=0,oe=dt.length;pt<oe;pt++)if(it=dt[pt],T.format!==an)if(St!==null)if(yt){if(It)if(T.layerUpdates.size>0){let Xt=Rh(it.width,it.height,T.format,T.type);for(let Lt of T.layerUpdates){let he=it.data.subarray(Lt*Xt/it.data.BYTES_PER_ELEMENT,(Lt+1)*Xt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Lt,it.width,it.height,1,St,he)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,it.width,it.height,st.depth,St,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,k,it.width,it.height,st.depth,0,it.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?It&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,it.width,it.height,st.depth,St,Ot,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,k,it.width,it.height,st.depth,0,St,Ot,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&Rt&&e.texStorage2D(n.TEXTURE_2D,Jt,k,dt[0].width,dt[0].height);for(let pt=0,oe=dt.length;pt<oe;pt++)it=dt[pt],T.format!==an?St!==null?yt?It&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,it.width,it.height,St,it.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,k,it.width,it.height,0,it.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?It&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,it.width,it.height,St,Ot,it.data):e.texImage2D(n.TEXTURE_2D,pt,k,it.width,it.height,0,St,Ot,it.data)}else if(T.isDataArrayTexture)if(yt){if(Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,k,st.width,st.height,st.depth),It)if(T.layerUpdates.size>0){let pt=Rh(st.width,st.height,T.format,T.type);for(let oe of T.layerUpdates){let Xt=st.data.subarray(oe*pt/st.data.BYTES_PER_ELEMENT,(oe+1)*pt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,st.width,st.height,1,St,Ot,Xt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,St,Ot,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,k,st.width,st.height,st.depth,0,St,Ot,st.data);else if(T.isData3DTexture)yt?(Rt&&e.texStorage3D(n.TEXTURE_3D,Jt,k,st.width,st.height,st.depth),It&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,St,Ot,st.data)):e.texImage3D(n.TEXTURE_3D,0,k,st.width,st.height,st.depth,0,St,Ot,st.data);else if(T.isFramebufferTexture){if(Rt)if(yt)e.texStorage2D(n.TEXTURE_2D,Jt,k,st.width,st.height);else{let pt=st.width,oe=st.height;for(let Xt=0;Xt<Jt;Xt++)e.texImage2D(n.TEXTURE_2D,Xt,k,pt,oe,0,St,Ot,null),pt>>=1,oe>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let pt=n.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==pt){pt.appendChild(st),f.add(T),pt.onpaint=he=>{let Ye=he.changedElements;for(let Ji of f)Ye.includes(Ji.image)&&(Ji.needsUpdate=!0)},pt.requestPaint();return}let oe;try{oe=pt.getElementImageDefaultSize(st)}catch(he){if(he.name!=="InvalidStateError")throw he;pt.requestPaint();return}let Xt=Math.ceil(oe.width),Lt=Math.ceil(oe.height);if(Xt===0||Lt===0)return;(Rt||P.__width!==Xt||P.__height!==Lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Xt,Lt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Xt,P.__height=Lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,st,{width:Xt,height:Lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(dt.length>0){if(yt&&Rt){let pt=ne(dt[0]);e.texStorage2D(n.TEXTURE_2D,Jt,k,pt.width,pt.height)}for(let pt=0,oe=dt.length;pt<oe;pt++)it=dt[pt],yt?It&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,St,Ot,it):e.texImage2D(n.TEXTURE_2D,pt,k,St,Ot,it);T.generateMipmaps=!1}else if(yt){if(Rt){let pt=ne(st);e.texStorage2D(n.TEXTURE_2D,Jt,k,pt.width,pt.height)}It&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Ot,st)}else e.texImage2D(n.TEXTURE_2D,0,k,St,Ot,st);y(T)&&T.mipmapsAutoUpdate===!0&&_(ft),Tt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Z(P,T,j){if(T.image.length!==6)return;let ft=rt(P,T),lt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+j);let Mt=i.get(lt);if(lt.version!==Mt.__version||ft===!0){e.activeTexture(n.TEXTURE0+j);let Tt=ye.getPrimaries(ye.workingColorSpace),nt=T.colorSpace===zi?null:ye.getPrimaries(T.colorSpace),st=T.colorSpace===zi||Tt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let St=T.isCompressedTexture||T.image[0].isCompressedTexture,Ot=T.image[0]&&T.image[0].isDataTexture,k=[];for(let Lt=0;Lt<6;Lt++)!St&&!Ot?k[Lt]=x(T.image[Lt],!0,s.maxCubemapSize):k[Lt]=Ot?T.image[Lt].image:T.image[Lt],k[Lt]=Ht(T,k[Lt]);let it=k[0],dt=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),Rt=M(T.internalFormat,dt,yt,T.normalized,T.colorSpace),It=T.isVideoTexture!==!0,Jt=Mt.__version===void 0||ft===!0,pt=lt.dataReady,oe=w(T,it);B(n.TEXTURE_CUBE_MAP,T);let Xt;if(T.isDepthTexture){if(Rt=v(T.format===yn,T.type),Jt)if(It)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Rt,it.width,it.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,it.width,it.height,0,dt,yt,null)}else if(St){It&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Rt,it.width,it.height);for(let Lt=0;Lt<6;Lt++){Xt=k[Lt].mipmaps;for(let he=0;he<Xt.length;he++){let Ye=Xt[he];T.format!==an?dt!==null?It?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,0,0,Ye.width,Ye.height,dt,Ye.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,Rt,Ye.width,Ye.height,0,Ye.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,0,0,Ye.width,Ye.height,dt,yt,Ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,Rt,Ye.width,Ye.height,0,dt,yt,Ye.data)}}}else{if(Xt=T.mipmaps,It&&Jt){Xt.length>0&&oe++;let Lt=ne(k[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Rt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(Ot){It?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,k[Lt].width,k[Lt].height,dt,yt,k[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,k[Lt].width,k[Lt].height,0,dt,yt,k[Lt].data);for(let he=0;he<Xt.length;he++){let Ji=Xt[he].image[Lt].image;It?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,0,0,Ji.width,Ji.height,dt,yt,Ji.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,Rt,Ji.width,Ji.height,0,dt,yt,Ji.data)}}else{It?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,dt,yt,k[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,dt,yt,k[Lt]);for(let he=0;he<Xt.length;he++){let Ye=Xt[he];It?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,0,0,dt,yt,Ye.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,Rt,dt,yt,Ye.image[Lt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Mt.__version=lt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function at(P,T,j,ft,lt,Mt){let Tt=r.convert(j.format,j.colorSpace),nt=r.convert(j.type),st=M(j.internalFormat,Tt,nt,j.normalized,j.colorSpace),St=i.get(T),Ot=i.get(j);if(Ot.__renderTarget=T,!St.__hasExternalTextures){let k=Math.max(1,T.width>>Mt),it=Math.max(1,T.height>>Mt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,Mt,st,k,it,T.depth,0,Tt,nt,null):e.texImage2D(lt,Mt,st,k,it,0,Tt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),_t(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,lt,Ot.__webglTexture,0,ce(T)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ft,lt,Ot.__webglTexture,Mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(P,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let ft=T.depthTexture,lt=ft&&ft.isDepthTexture?ft.type:null,Mt=v(T.stencilBuffer,lt),Tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(T),Mt,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(T),Mt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,P)}else{let ft=T.textures;for(let lt=0;lt<ft.length;lt++){let Mt=ft[lt],Tt=r.convert(Mt.format,Mt.colorSpace),nt=r.convert(Mt.type),st=M(Mt.internalFormat,Tt,nt,Mt.normalized,Mt.colorSpace);_t(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(T),st,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(T),st,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,st,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(P,T,j){let ft=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=i.get(T.depthTexture);lt.__renderTarget=T;let Mt=ft?T.depthTexture.image[0]:T.depthTexture.image;(!lt.__webglTexture||Mt.width!==T.width||Mt.height!==T.height)&&(Mt.width=T.width,Mt.height=T.height,T.depthTexture.needsUpdate=!0),ft?ut(T.depthTexture,0):vt(T.depthTexture,0);let Tt=lt.__webglTexture,nt=ce(T),st=ft?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,St=T.depthTexture.format===yn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===pn)_t(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,st,Tt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,St,st,Tt,0);else if(T.depthTexture.format===yn)_t(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,st,Tt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,St,st,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(P){let T=i.get(P),j=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ft=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ft){let lt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ft.removeEventListener("dispose",lt)};ft.addEventListener("dispose",lt),T.__depthDisposeCallback=lt}T.__boundDepthTexture=ft}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let ft=0;ft<6;ft++)Ft(T.__webglFramebuffer[ft],P,ft);else P.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],P,0):Ft(T.__webglFramebuffer,P,0);else if(j){T.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ft]),T.__webglDepthbuffer[ft]===void 0)T.__webglDepthbuffer[ft]=n.createRenderbuffer(),Pt(T.__webglDepthbuffer[ft],P,!1);else{let lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer[ft];n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Mt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Pt(T.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(P,T,j){let ft=i.get(P);T!==void 0&&at(ft.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Bt(P)}function te(P){let T=P.texture,j=i.get(P),ft=i.get(T);P.addEventListener("dispose",I),R(P);let lt=P.textures,Mt=P.isWebGLCubeRenderTarget===!0,Tt=lt.length>1;if(Tt||(ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture()),ft.__version=T.version,a.memory.textures++),Mt){j.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0){j.__webglFramebuffer[nt]=[];for(let st=0;st<T.mipmaps.length;st++)j.__webglFramebuffer[nt][st]=n.createFramebuffer()}else j.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)j.__webglFramebuffer[nt]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let nt=0,st=lt.length;nt<st;nt++){let St=i.get(lt[nt]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&_t(P)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let nt=0;nt<lt.length;nt++){let st=lt[nt];j.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[nt]);let St=r.convert(st.format,st.colorSpace),Ot=r.convert(st.type),k=M(st.internalFormat,St,Ot,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),it=ce(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,k,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,j.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(j.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),B(n.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)at(j.__webglFramebuffer[nt][st],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else at(j.__webglFramebuffer[nt],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);y(T)?_(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let nt=0,st=lt.length;nt<st;nt++){let St=lt[nt],Ot=i.get(St),k=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,Ot.__webglTexture),B(k,St),at(j.__webglFramebuffer,P,St,n.COLOR_ATTACHMENT0+nt,k,0),y(St)&&_(k)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,ft.__webglTexture),B(nt,T),T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)at(j.__webglFramebuffer[st],P,T,n.COLOR_ATTACHMENT0,nt,st);else at(j.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,nt,0);y(T)?_(nt):T.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Bt(P)}function F(P){let T=P.textures;for(let j=0,ft=T.length;j<ft;j++){let lt=T[j];if(y(lt)&&lt.mipmapsAutoUpdate===!0){let Mt=S(P),Tt=i.get(lt).__webglTexture;e.bindTexture(Mt,Tt),_(Mt),e.unbindTexture()}}}let ge=[];function se(P){if(P.samples>0){if(_t(P)===!1){let T=P.textures,j=P.width,ft=P.height,lt=n.COLOR_BUFFER_BIT,Mt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(P),nt=T.length>1;if(nt)for(let St=0;St<T.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<T.length;St++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let Ot=i.get(T[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ot,0)}n.blitFramebuffer(0,0,j,ft,0,0,j,ft,lt,n.NEAREST),o===!0&&(ge.length=0,ge.push(n.COLOR_ATTACHMENT0+St),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ge.push(Mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let St=0;St<T.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let Ot=i.get(T[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,Ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&o){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ce(P){return Math.min(s.maxSamples,P.samples)}function _t(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function De(P){let T=a.render.frame;c.get(P)!==T&&(c.set(P,T),P.update())}function Ht(P,T){let j=P.colorSpace,ft=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Ur&&j!==zi&&(ye.getTransfer(j)===Ae?(ft!==an||lt!==Li)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",j)),T}function ne(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=wt,this.resetTextureUnits=X,this.getTextureUnits=ct,this.setTextureUnits=mt,this.setTexture2D=vt,this.setTexture2DArray=bt,this.setTexture3D=Ct,this.setTextureCube=ut,this.rebindTextures=Yt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=_t,this.dispose=z}function iv(n,t){function e(i,s=zi){let r,a=ye.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===Wo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ph)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fh)return n.BYTE;if(i===dh)return n.SHORT;if(i===dr)return n.UNSIGNED_SHORT;if(i===Ho)return n.INT;if(i===rn)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Ke)return n.HALF_FLOAT;if(i===gh)return n.ALPHA;if(i===xh)return n.RGB;if(i===an)return n.RGBA;if(i===pn)return n.DEPTH_COMPONENT;if(i===yn)return n.DEPTH_STENCIL;if(i===Xo)return n.RED;if(i===Ko)return n.RED_INTEGER;if(i===ns)return n.RG;if(i===jo)return n.RG_INTEGER;if(i===Yo)return n.RGBA_INTEGER;if(i===sa||i===ra||i===aa||i===oa)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jo||i===Zo||i===$o||i===Qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tl||i===el||i===il||i===nl||i===sl||i===la||i===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tl||i===el)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===il)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nl)return r.COMPRESSED_R11_EAC;if(i===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===la)return r.COMPRESSED_RG11_EAC;if(i===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===bl||i===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===al)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ol)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ll)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ul)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ml)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yl||i===_l||i===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===yl)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sl||i===wl||i===ca||i===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _e({vertexShader:nv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Ue(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends mn{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,u=null,c=null,f=null,h=null,d=null,p=null,b=typeof XRWebGLBinding<"u",g=new Hh,m={},x=e.getContextAttributes(),y=null,_=null,S=[],M=[],v=new Wt,w=null,R=null,E=new ai;E.viewport=new Ee;let L=new ai;L.viewport=new Ee;let I=[E,L],C=new Oo,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let vt=S[$];return vt===void 0&&(vt=new Qs,S[$]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function($){let vt=S[$];return vt===void 0&&(vt=new Qs,S[$]=vt),vt.getGripSpace()},this.getHand=function($){let vt=S[$];return vt===void 0&&(vt=new Qs,S[$]=vt),vt.getHandSpace()};function W($){let vt=M.indexOf($.inputSource);if(vt===-1)return;let bt=S[vt];bt!==void 0&&(bt.update($.inputSource,$.frame,u||a),bt.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",V);for(let $=0;$<S.length;$++){let vt=M[$];vt!==null&&(M[$]=null,S[$].disconnect(vt))}N=null,z=null,g.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(y),d=null,h=null,f=null,s=null,_=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",D),s.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ct=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=x.stencil?yn:pn,Ct=x.stencil?ws:rn);let U={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(U),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new Ve(h.textureWidth,h.textureHeight,{format:an,type:Li,depthTexture:new Un(h.textureWidth,h.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let bt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ve(d.framebufferWidth,d.framebufferHeight,{format:an,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),u=null,a=await s.requestReferenceSpace(l),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V($){for(let vt=0;vt<$.removed.length;vt++){let bt=$.removed[vt],Ct=M.indexOf(bt);Ct>=0&&(M[Ct]=null,S[Ct].disconnect(bt))}for(let vt=0;vt<$.added.length;vt++){let bt=$.added[vt],Ct=M.indexOf(bt);if(Ct===-1){for(let U=0;U<S.length;U++)if(U>=M.length){M.push(bt),Ct=U;break}else if(M[U]===null){M[U]=bt,Ct=U;break}if(Ct===-1)break}let ut=S[Ct];ut&&ut.connect(bt)}}function G($,vt){vt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(vt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let vt=$.near,bt=$.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),C.near=L.near=E.near=vt,C.far=L.far=E.far=bt,(N!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,z=C.far),C.layers.mask=$.layers.mask|6,E.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;let Ct=$.parent,ut=C.cameras;G(C,Ct);for(let U=0;U<ut.length;U++)G(ut[U],Ct);C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),X($,C,Ct)};function X($,vt,bt){bt===null?$.matrix.copy(vt.matrixWorld):($.matrix.copy(bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(vt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(vt.projectionMatrix),$.projectionMatrixInverse.copy(vt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=bo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&d===null))return o},this.setFoveation=function($){o=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function($){return m[$]};let ct=null;function mt($,vt){if(c=vt.getViewerPose(u||a),p=vt,c!==null){let bt=c.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ct=!1;bt.length!==C.cameras.length&&(C.cameras.length=0,Ct=!0);for(let K=0;K<bt.length;K++){let B=bt[K],rt=null;if(d!==null)rt=d.getViewport(B);else{let gt=f.getViewSubImage(h,B);rt=gt.viewport,K===0&&(t.setRenderTargetTextures(_,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(_))}let ot=I[K];ot===void 0&&(ot=new ai,ot.layers.enable(K),ot.viewport=new Ee,I[K]=ot),ot.matrix.fromArray(B.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(B.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(rt.x,rt.y,rt.width,rt.height),K===0&&(C.matrix.copy(ot.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ct===!0&&C.cameras.push(ot)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let K=f.getDepthInformation(bt[0]);K&&K.isValid&&K.texture&&g.init(K,s.renderState)}if(ut&&ut.includes("camera-access")&&b){t.state.unbindTexture(),f=i.getBinding();for(let K=0;K<bt.length;K++){let B=bt[K].camera;if(B){let rt=m[B];rt||(rt=new Xr,m[B]=rt);let ot=f.getCameraImage(B);rt.sourceTexture=ot}}}}for(let bt=0;bt<S.length;bt++){let Ct=M[bt],ut=S[bt];Ct!==null&&ut!==void 0&&ut.update(Ct,vt,u||a)}ct&&ct($,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),p=null}let wt=new Ad;wt.setAnimationLoop(mt),this.setAnimationLoop=function($){ct=$},this.dispose=function(){}}},rv=new xe,Ud=new ee;Ud.set(-1,0,0,0,1,0,0,0,1);function av(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Th(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),c(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?o(g,m,x,y):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ui&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ui&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),y=x.envMap,_=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ud),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,x,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ui&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ov(n,t,e,i){let s={},r={};function a(x,y){let _=y.program;i.uniformBlockBinding(x,_,s[x.id])}function l(x,y){let _=s[x.id];_===void 0&&(p(x),_=o(x),s[x.id]=_,x.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(x,S);let M=t.render.frame;r[x.id]!==M&&(u(x),r[x.id]=M)}function o(x){let y=n.createBuffer(),_=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(x){let y=s[x.id],_=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,v=_.length;M<v;M++){let w=_[M];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)c(w[R],M,R,S);else c(w,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(x,y,_,S){if(h(x,y,_,S)===!0){let M=x.__offset,v=x.value;if(Array.isArray(v)){let w=0;for(let R=0;R<v.length;R++){let E=v[R],L=b(E,!0);f(E,x.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,x.__data)}}function f(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function h(x,y,_,S){let M=x.value,v=y+"_"+_;if(Array.isArray(M)){S[v]===void 0&&(S[v]=[]);let w=S[v],R=!1;for(let E=0;E<M.length;E++)d(M[E],w,E)===!0&&(R=!0);return R}return d(M,S,v)}function d(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{let S=y[_];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function p(x){let y=x.uniforms,_=0,S=16;for(let v=0,w=y.length;v<w;v++){let R=Array.isArray(y[v])?y[v]:[y[v]];for(let E=0,L=R.length;E<L;E++){let I=R[E],C=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(y[v])||Array.isArray(I.value),z=_;for(let D=0,V=C.length;D<V;D++){let G=C[D],X=b(G,N),ct=_%S,mt=ct%X.boundary,wt=ct+mt;_+=mt,wt!==0&&S-wt<X.storage&&(_+=S-wt),D===0&&(z=_),_+=X.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((_-z)/Float32Array.BYTES_PER_ELEMENT),I.__offset=z}}let M=_%S;return M>0&&(_+=S-M),x.__size=_,x.__cache={},this}function b(x,y){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(x){let y=x.target;y.removeEventListener("dispose",g),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:l,dispose:m}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_n=null;function cv(){return _n===null&&(_n=new vs(lv,16,16,ns,Ke),_n.name="DFG_LUT",_n.minFilter=$e,_n.magFilter=$e,_n.wrapS=dn,_n.wrapT=dn,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}var ma=class{constructor(t={}){let{canvas:e=$f(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Li}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let b=d,g=new Set([Yo,jo,Ko]),m=new Set([Li,rn,dr,ws,Wo,qo]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,v=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,I=null,C=null,N=null,z=null;this._outputColorSpace=ri;let W=0,D=0,V=null,G=-1,X=null,ct=new Ee,mt=new Ee,wt=null,$=new Dt(0),vt=0,bt=e.width,Ct=e.height,ut=1,U=null,tt=null,K=new Ee(0,0,bt,Ct),B=new Ee(0,0,bt,Ct),rt=!1,ot=new Zn,gt=new So,et=!1,Z=!1,at=new xe,Pt=new H,Ft=new Ee,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function te(){return V===null?ut:1}let F=i;function ge(A,O){return e.getContext(A,O)}let se,ce,_t,De,Ht,ne,P,T,j,ft,lt,Mt,Tt,nt,st,St,Ot,k,it,dt,yt,Rt,It;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),F===null){let O="webgl2";if(F=ge(O,A),F===null)throw ge(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(A){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Zt("WebGLRenderer: "+A.message),A}function Jt(){se=new yx(F),se.init(),yt=new iv(F,se),ce=new cx(F,se,t,yt),_t=new tv(F,se),ce.reversedDepthBuffer&&h&&_t.buffers.depth.setReversed(!0),C=F.createFramebuffer(),N=F.createFramebuffer(),z=F.createFramebuffer(),De=new Sx(F),Ht=new Bb,ne=new ev(F,se,_t,Ht,ce,yt,De),P=new vx(E),T=new Mm(F),Rt=new ox(F,T),j=new _x(F,T,De,Rt),ft=new Tx(F,j,T,Rt,De),k=new wx(F,ce,ne),st=new hx(Ht),lt=new Ob(E,P,se,ce,Rt,st),Mt=new av(E,Ht),Tt=new Vb,nt=new jb(se),Ot=new ax(E,P,_t,ft,p,o),St=new Qb(E,ft,ce),It=new ov(F,De,ce,_t),it=new lx(F,se,De),dt=new Mx(F,se,De),De.programs=lt.programs,E.capabilities=ce,E.extensions=se,E.properties=Ht,E.renderLists=Tt,E.shadowMap=St,E.state=_t,E.info=De}b!==Li&&(R=new Ex(b,e.width,e.height,l,s,r));let pt=new Wh(E,F);this.xr=pt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(A){A===void 0||A===ut||(ut=A,this.setSize(bt,Ct,!1))},this.getSize=function(A){return A.set(bt,Ct)},this.setSize=function(A,O,Q=!0){if(pt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=A,Ct=O,e.width=Math.floor(A*ut),e.height=Math.floor(O*ut),Q===!0&&(e.style.width=A+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(bt*ut,Ct*ut).floor()},this.setDrawingBufferSize=function(A,O,Q){bt=A,Ct=O,ut=Q,e.width=Math.floor(A*Q),e.height=Math.floor(O*Q),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(b===Li){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ct)},this.getViewport=function(A){return A.copy(K)},this.setViewport=function(A,O,Q,Y){A.isVector4?K.set(A.x,A.y,A.z,A.w):K.set(A,O,Q,Y),_t.viewport(ct.copy(K).multiplyScalar(te()).round())},this.getScissor=function(A){return A.copy(B)},this.setScissor=function(A,O,Q,Y){A.isVector4?B.set(A.x,A.y,A.z,A.w):B.set(A,O,Q,Y),_t.scissor(mt.copy(B).multiplyScalar(te()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(A){_t.setScissorTest(rt=A)},this.setOpaqueSort=function(A){U=A},this.setTransparentSort=function(A){tt=A},this.getClearColor=function(A){return A.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,Q=!0){let Y=0;if(A){let J=!1;if(V!==null){let At=V.texture.format;J=g.has(At)}if(J){let At=V.texture.type,Gt=m.has(At),Et=Ot.getClearColor(),Ut=Ot.getClearAlpha(),jt=Et.r,Qt=Et.g,ve=Et.b;Gt?(x[0]=jt,x[1]=Qt,x[2]=ve,x[3]=Ut,F.clearBufferuiv(F.COLOR,0,x)):(y[0]=jt,y[1]=Qt,y[2]=ve,y[3]=Ut,F.clearBufferiv(F.COLOR,0,y))}else Y|=F.COLOR_BUFFER_BIT}O&&(Y|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),R!==null&&R.dispose(),Ot.dispose(),Tt.dispose(),nt.dispose(),ne.dispose(),Ht.dispose(),P.dispose(),ft.dispose(),j.dispose(),Rt.dispose(),It.dispose(),lt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Lu),pt.removeEventListener("sessionend",Du),us.stop()};function oe(A){A.preventDefault(),Mh("WebGLRenderer: Context Lost."),L=!0}function Xt(){Mh("WebGLRenderer: Context Restored."),L=!1;let A=De.autoReset,O=St.enabled,Q=St.autoUpdate,Y=St.needsUpdate,J=St.type;Jt(),De.autoReset=A,St.enabled=O,St.autoUpdate=Q,St.needsUpdate=Y,St.type=J}function Lt(A){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function he(A){let O=A.target;O.removeEventListener("dispose",he),Ye(O)}function Ye(A){Ji(A),Ht.remove(A)}function Ji(A){let O=Ht.get(A).programs;O!==void 0&&(O.forEach(function(Q){lt.releaseProgram(Q)}),(A.isShaderMaterial||A.isNodeMaterial)&&lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Q,Y,J,At){O===null&&(O=Bt);let Gt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Et=Tp(A,O,Q,Y,J);_t.setMaterial(Y,Gt);let Ut=Q.index,jt=1;if(Y.wireframe===!0){if(Ut=j.getWireframeAttribute(Q),Ut===void 0)return;jt=2}let Qt=Q.drawRange,ve=Q.attributes.position,qt=Qt.start*jt,pe=(Qt.start+Qt.count)*jt;At!==null&&(qt=Math.max(qt,At.start*jt),pe=Math.min(pe,(At.start+At.count)*jt)),Ut!==null?(qt=Math.max(qt,0),pe=Math.min(pe,Ut.count)):ve!=null&&(qt=Math.max(qt,0),pe=Math.min(pe,ve.count));let He=pe-qt;if(He<0||He===1/0)return;Rt.setup(J,Y,Et,Q,Ut);let ke,Ce=it;if(Ut!==null&&(ke=T.get(Ut),Ce=dt,Ce.setIndex(ke)),J.isMesh)Y.wireframe===!0?(_t.setLineWidth(Y.wireframeLinewidth*te()),Ce.setMode(F.LINES)):Ce.setMode(F.TRIANGLES);else if(J.isLine){let mi=Y.linewidth;mi===void 0&&(mi=1),_t.setLineWidth(mi*te()),J.isLineSegments?Ce.setMode(F.LINES):J.isLineLoop?Ce.setMode(F.LINE_LOOP):Ce.setMode(F.LINE_STRIP)}else J.isPoints?Ce.setMode(F.POINTS):J.isSprite&&Ce.setMode(F.TRIANGLES);if(J.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Ce.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let mi=J._multiDrawStarts,Vt=J._multiDrawCounts,Ai=J._multiDrawCount,Te=Ut?T.get(Ut).bytesPerElement:1,fs=Ht.get(Y).currentProgram.getUniforms();for(let gi=0;gi<Ai;gi++)fs.setValue(F,"_gl_DrawID",gi),Ce.render(mi[gi]/Te,Vt[gi])}else if(J.isInstancedMesh)Ce.renderInstances(qt,He,J.count);else if(Q.isInstancedBufferGeometry){let mi=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Vt=Math.min(Q.instanceCount,mi);Ce.renderInstances(qt,He,Vt)}else Ce.render(qt,He)};function Iu(A,O,Q,Y){I!==null&&A.isNodeMaterial&&I.setObject(Y,A),et===!0&&st.setState(A,Q,!1),A.transparent===!0&&A.side===be&&A.forceSinglePass===!1?(A.side=ui,A.needsUpdate=!0,Rr(A,O,Y),A.side=Ri,A.needsUpdate=!0,Rr(A,O,Y),A.side=be):Rr(A,O,Y)}this.compile=function(A,O,Q=null){Q===null&&(Q=A),I!==null&&I.renderStart(A,O,Q),M=nt.get(Q),M.init(O),w.push(M),Q.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),A!==Q&&A.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),Z=this.localClippingEnabled,et=st.init(this.clippingPlanes,Z),et===!0&&st.setGlobalState(this.clippingPlanes,O),I!==null&&St.render(M.state.shadowsArray,Q,O);let Y=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let At=J.material;if(At)if(Array.isArray(At))for(let Gt=0;Gt<At.length;Gt++){let Et=At[Gt];Iu(Et,Q,O,J),Y.add(Et)}else Iu(At,Q,O,J),Y.add(At)}),M=w.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(A,O,Q=null){let Y=this.compile(A,O,Q);return new Promise(J=>{function At(){if(Y.forEach(function(Gt){let Ut=Ht.get(Gt).currentProgram;(Ut===void 0||Ut.isReady())&&Y.delete(Gt)}),Y.size===0){J(A);return}setTimeout(At,10)}se.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let xc=null;function Sp(A){xc&&xc(A)}function Lu(){us.stop()}function Du(){us.start()}let us=new Ad;us.setAnimationLoop(Sp),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(A){xc=A,pt.setAnimationLoop(A),A===null?us.stop():us.start()},pt.addEventListener("sessionstart",Lu),pt.addEventListener("sessionend",Du),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(A,O);let Q=pt.enabled===!0&&pt.isPresenting===!0,Y=R!==null&&(V===null||Q)&&R.begin(E,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(O),O=pt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,O,V),M=nt.get(A,w.length),M.init(O),M.state.textureUnits=ne.getTextureUnits(),w.push(M),at.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?gt.setFromArrayCamera(O):ot.setFromProjectionMatrix(at,Wi,O.reversedDepth),Z=this.localClippingEnabled,et=st.init(this.clippingPlanes,Z),S=Tt.get(A,v.length),S.init(),v.push(S),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Gt=E.xr.getDepthSensingMesh();Gt!==null&&bc(Gt,O,-1/0,E.sortObjects)}bc(A,O,0,E.sortObjects),S.finish(),I!==null&&I.updateLights(M.state.lightsArray),E.sortObjects===!0&&S.sort(U,tt),Yt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Yt&&Ot.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),et===!0&&st.beginShadows();let J=M.state.shadowsArray;if(St.render(J,A,O),et===!0&&st.endShadows(),(Y&&R.hasRenderPass())===!1){let Gt=S.opaque,Et=S.transmissive;if(M.setupLights(),O.isArrayCamera){let Ut=O.cameras;if(Et.length>0)for(let jt=0,Qt=Ut.length;jt<Qt;jt++){let ve=Ut[jt];Nu(Gt,Et,A,ve)}Yt&&Ot.render(A);for(let jt=0,Qt=Ut.length;jt<Qt;jt++){let ve=Ut[jt];ku(S,A,ve,ve.viewport)}}else Et.length>0&&Nu(Gt,Et,A,O),Yt&&Ot.render(A),ku(S,A,O)}V!==null&&D===0&&(ne.updateMultisampleRenderTarget(V),ne.updateRenderTargetMipmap(V)),Y&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,O),Rt.resetDefaultState(),G=-1,X=null,w.pop(),w.length>0?(M=w[w.length-1],ne.setTextureUnits(M.state.textureUnits),et===!0&&st.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,I!==null&&I.renderEnd()};function bc(A,O,Q,Y){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Gt=O.isArrayCamera?gt:ot;if(!A.frustumCulled||A.intersectsFrustum(Gt)){Y&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(at);let Et=ft.update(A),Ut=A.material;Ut.visible&&S.push(A,Et,Ut,Q,Ft.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Gt=O.isArrayCamera?gt:ot;if(!A.frustumCulled||A.intersectsFrustum(Gt)){let Et=ft.update(A),Ut=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ft.copy(Et.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(at)),Array.isArray(Ut)){let jt=Et.groups;for(let Qt=0,ve=jt.length;Qt<ve;Qt++){let qt=jt[Qt],pe=Ut[qt.materialIndex];pe&&pe.visible&&S.push(A,Et,pe,Q,Ft.z,qt,O)}}else Ut.visible&&S.push(A,Et,Ut,Q,Ft.z,null,O)}}}let At=A.children;for(let Gt=0,Et=At.length;Gt<Et;Gt++)bc(At[Gt],O,Q,Y)}function ku(A,O,Q,Y){let{opaque:J,transmissive:At,transparent:Gt}=A;M.setupLightsView(Q),et===!0&&st.setGlobalState(E.clippingPlanes,Q),Y&&_t.viewport(ct.copy(Y)),J.length>0&&Pa(J,O,Q),At.length>0&&Pa(At,O,Q),Gt.length>0&&Pa(Gt,O,Q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Nu(A,O,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let qt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new Ve(1,1,{generateMipmaps:!0,type:qt?Ke:Li,minFilter:Gn,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let At=M.state.transmissionRenderTarget[Y.id],Gt=Y.viewport||ct;At.setSize(Gt.z*E.transmissionResolutionScale,Gt.w*E.transmissionResolutionScale);let Et=E.getRenderTarget(),Ut=E.getActiveCubeFace(),jt=E.getActiveMipmapLevel();E.setRenderTarget(At),E.getClearColor($),vt=E.getClearAlpha(),vt<1&&E.setClearColor(16777215,.5),E.clear(),Yt&&Ot.render(Q);let Qt=E.toneMapping;E.toneMapping=Fi;let ve=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),et===!0&&st.setGlobalState(E.clippingPlanes,Y),Pa(A,Q,Y),ne.updateMultisampleRenderTarget(At),ne.updateRenderTargetMipmap(At),se.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let pe=0,He=O.length;pe<He;pe++){let ke=O[pe],{object:Ce,geometry:mi,material:Vt,group:Ai}=ke;if(Vt.side===be&&Ce.layers.test(Y.layers)){let Te=Vt.side;Vt.side=ui,Vt.needsUpdate=!0,Uu(Ce,Q,Y,mi,Vt,Ai),Vt.side=Te,Vt.needsUpdate=!0,qt=!0}}qt===!0&&(ne.updateMultisampleRenderTarget(At),ne.updateRenderTargetMipmap(At))}E.setRenderTarget(Et,Ut,jt),E.setClearColor($,vt),ve!==void 0&&(Y.viewport=ve),E.toneMapping=Qt}function Pa(A,O,Q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let J=0,At=A.length;J<At;J++){let Gt=A[J],{object:Et,geometry:Ut,group:jt}=Gt,Qt=Gt.material;Qt.allowOverride===!0&&Y!==null&&(Qt=Y),Et.layers.test(Q.layers)&&Uu(Et,O,Q,Ut,Qt,jt)}}function Uu(A,O,Q,Y,J,At){I!==null&&J.isNodeMaterial&&I.setObject(A,J),A.onBeforeRender(E,O,Q,Y,J,At),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(E,O,Q,Y,A,At),J.transparent===!0&&J.side===be&&J.forceSinglePass===!1?(J.side=ui,J.needsUpdate=!0,E.renderBufferDirect(Q,O,Y,J,A,At),J.side=Ri,J.needsUpdate=!0,E.renderBufferDirect(Q,O,Y,J,A,At),J.side=be):E.renderBufferDirect(Q,O,Y,J,A,At),A.onAfterRender(E,O,Q,Y,J,At)}function Fu(A){let O=0;for(let Q of A)Q.texture!==null&&O++;return O}function Rr(A,O,Q){O.isScene!==!0&&(O=Bt);let Y=Ht.get(A),J=M.state.lights,At=M.state.shadowsArray,Gt=J.state.version,Et=lt.getParameters(A,J.state,At,O,Q,M.state.lightProbeGridArray),Ut=lt.getProgramCacheKey(Et),jt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,Y.fog=O.fog;let Qt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=P.get(A.envMap||Y.environment,Qt),Y.envMapRotation=Y.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,jt===void 0&&(A.addEventListener("dispose",he),jt=new Map,Y.programs=jt,Y.programVariants=new Map);let ve=jt.get(Ut);if(ve!==void 0){if(Y.currentProgram===ve&&Y.lightsStateVersion===Gt)return Ou(A,Et),ve}else Et.uniforms=lt.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,Q,Et),A.onBeforeCompile(Et,E),ve=lt.acquireProgram(Et,Ut),jt.set(Ut,ve),Y.uniforms=Et.uniforms;let qt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qt.clippingPlanes=st.uniform),Ou(A,Et),Y.needsLights=Ep(A),Y.lightsStateVersion=Gt,Y.needsLights&&(qt.ambientLightColor.value=J.state.ambient,qt.sunLights.value=J.state.sun,qt.sunLightShadows.value=J.state.sunShadow,qt.directionalLights.value=J.state.directional,qt.directionalLightShadows.value=J.state.directionalShadow,qt.spotLights.value=J.state.spot,qt.spotLightShadows.value=J.state.spotShadow,qt.rectAreaLights.value=J.state.rectArea,qt.ltc_1.value=J.state.rectAreaLTC1,qt.ltc_2.value=J.state.rectAreaLTC2,qt.pointLights.value=J.state.point,qt.pointLightShadows.value=J.state.pointShadow,qt.hemisphereLights.value=J.state.hemi,qt.sunShadowMatrix.value=J.state.sunShadowMatrix,qt.sunShadowCascade.value=J.state.sunShadowCascade,qt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,qt.spotLightMatrix.value=J.state.spotLightMatrix,qt.spotLightMap.value=J.state.spotLightMap,qt.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=Fu(M.state.lightProbeGridArray),Y.currentProgram=ve,Y.uniformsList=null,ve}function wp(A,O,Q,Y,J){let At=Ht.get(A),Gt=At.currentProgram.id+","+Y+","+J,Et=At.programVariants.get(Gt);return Et===void 0?(Et=Rr(A,O,Q),At.programVariants.set(Gt,Et)):(At.currentProgram=Et,At.uniformsList=null,At.outputColorSpace=Y,At.toneMapping=J),Et}function zu(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=pr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Ou(A,O){let Q=Ht.get(A);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function Tp(A,O,Q,Y,J){O.isScene!==!0&&(O=Bt),ne.resetTextureUnits();let At=O.fog,Gt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?O.environment:null,Et=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ye.workingColorSpace,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,jt=P.get(Y.envMap||Gt,Ut),Qt=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ve=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),qt=!!Q.morphAttributes.position,pe=!!Q.morphAttributes.normal,He=!!Q.morphAttributes.color,ke=Fi;Y.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ke=E.toneMapping);let Ce=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,mi=Ce!==void 0?Ce.length:0,Vt=Ht.get(Y),Ai=M.state.lights;if(et===!0&&(Z===!0||A!==X)){let Fe=A===X&&Y.id===G;st.setState(Y,A,Fe)}let Te=!1,fs=!1;Y.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Ai.state.version||J.isBatchedMesh&&Vt.batching===!1||!J.isBatchedMesh&&Vt.batching===!0||J.isBatchedMesh&&Vt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Vt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Vt.instancing===!1||!J.isInstancedMesh&&Vt.instancing===!0||J.isSkinnedMesh&&Vt.skinning===!1||!J.isSkinnedMesh&&Vt.skinning===!0||J.isInstancedMesh&&Vt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Vt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Vt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Vt.instancingMorph===!1&&J.morphTexture!==null||Vt.envMap!==jt||Y.fog===!0&&Vt.fog!==At||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==st.numPlanes||Vt.numIntersection!==st.numIntersection)||Vt.vertexAlphas!==Qt||Vt.vertexTangents!==ve||Vt.morphTargets!==qt||Vt.morphNormals!==pe||Vt.morphColors!==He||Vt.morphTargetsCount!==mi||Vt.numLightProbeGrids!==Fu(M.state.lightProbeGridArray)?Te=!0:(Vt.outputColorSpace!==Et||Vt.toneMapping!==ke)&&(fs=!0):(Te=!0,Vt.__version=Y.version);let gi=Vt.currentProgram;(Te===!0||fs===!0)&&(gi=fs===!0?wp(Y,O,J,Et,ke):Rr(Y,O,J),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,gi,Vt));let Ia=!1,qn=!1,ds=!1,Me=gi.getUniforms(),si=Vt.uniforms;if(_t.useProgram(gi.program)&&(Ia=!0,qn=!0,ds=!0),Y.id!==G&&(G=Y.id,qn=!0),Ia||X!==A){_t.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Me.setValue(F,"projectionMatrix",A.projectionMatrix),Me.setValue(F,"viewMatrix",A.matrixWorldInverse);let Ze=Me.map.cameraPosition;Ze!==void 0&&Ze.setValue(F,Pt.setFromMatrixPosition(A.matrixWorld)),ce.logarithmicDepthBuffer&&Me.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Me.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,qn=!0,ds=!0)}if(Vt.needsLights&&(Ai.state.sunShadowMap.length>0&&Me.setValue(F,"sunShadowMap",Ai.state.sunShadowMap,ne),Ai.state.directionalShadowMap.length>0&&Me.setValue(F,"directionalShadowMap",Ai.state.directionalShadowMap,ne),Ai.state.spotShadowMap.length>0&&Me.setValue(F,"spotShadowMap",Ai.state.spotShadowMap,ne),Ai.state.pointShadowMap.length>0&&Me.setValue(F,"pointShadowMap",Ai.state.pointShadowMap,ne)),J.isSkinnedMesh){Me.setOptional(F,J,"bindMatrix"),Me.setOptional(F,J,"bindMatrixInverse");let Fe=J.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Me.setValue(F,"boneTexture",Fe.boneTexture,ne))}J.isBatchedMesh&&(Me.setOptional(F,J,"batchingTexture"),Me.setValue(F,"batchingTexture",J._matricesTexture,ne),Me.setOptional(F,J,"batchingIdTexture"),Me.setValue(F,"batchingIdTexture",J._indirectTexture,ne),Me.setOptional(F,J,"batchingColorTexture"),J._colorsTexture!==null&&Me.setValue(F,"batchingColorTexture",J._colorsTexture,ne));let Zi=Q.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&k.update(J,Q,gi),(qn||Vt.receiveShadow!==J.receiveShadow)&&(Vt.receiveShadow=J.receiveShadow,Me.setValue(F,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&O.environment!==null&&(si.envMapIntensity.value=O.environmentIntensity),si.dfgLUT!==void 0&&(si.dfgLUT.value=cv()),qn){if(Me.setValue(F,"toneMappingExposure",E.toneMappingExposure),Vt.needsLights&&Ap(si,ds),At&&Y.fog===!0&&Mt.refreshFogUniforms(si,At),Mt.refreshMaterialUniforms(si,Y,ut,Ct,M.state.transmissionRenderTarget[A.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Fe=_,Ze=0;for(let hn of M.state.lightProbeGridArray)hn.texture!==null&&(Fe.textures[Ze]=hn.texture,Fe.min[Ze]=hn.boundingBox.min,Fe.max[Ze]=hn.boundingBox.max,Fe.resolution[Ze]=hn.resolution,Fe.intensity[Ze]=hn.intensity,Ze++);for(let hn in Fe)Fe[hn].length=Ze;si.probesSH.value=Fe.textures,si.probesMin.value=Fe.min,si.probesMax.value=Fe.max,si.probesResolution.value=Fe.resolution,si.probesIntensity.value=Fe.intensity}pr.upload(F,zu(Vt),si,ne)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(pr.upload(F,zu(Vt),si,ne),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Me.setValue(F,"center",J.center),Me.setValue(F,"modelViewMatrix",J.modelViewMatrix),Me.setValue(F,"normalMatrix",J.normalMatrix),Me.setValue(F,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Fe=Y.uniformsGroups;for(let Ze=0,hn=Fe.length;Ze<hn;Ze++){let Gu=Fe[Ze];It.update(Gu,gi),It.bind(Gu,gi)}}return gi}function Ap(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Ep(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,O,Q){let Y=Ht.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ht.get(A.texture).__webglTexture=O,Ht.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let Q=Ht.get(A);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Q=0){V=A,W=O,D=Q;let Y=null,J=!1,At=!1;if(A){let Et=Ht.get(A);if(Et.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(F.FRAMEBUFFER,Et.__webglFramebuffer),ct.copy(A.viewport),mt.copy(A.scissor),wt=A.scissorTest,_t.viewport(ct),_t.scissor(mt),_t.setScissorTest(wt),G=-1;return}else if(Et.__webglFramebuffer===void 0)ne.setupRenderTarget(A);else if(Et.__hasExternalTextures)ne.rebindTextures(A,Ht.get(A.texture).__webglTexture,Ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qt=A.depthTexture;if(Et.__boundDepthTexture!==Qt){if(Qt!==null&&Ht.has(Qt)&&(A.width!==Qt.image.width||A.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(A)}}let Ut=A.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(At=!0);let jt=Ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(jt[O])?Y=jt[O][Q]:Y=jt[O],J=!0):A.samples>0&&ne.useMultisampledRTT(A)===!1?Y=Ht.get(A).__webglMultisampledFramebuffer:Array.isArray(jt)?Y=jt[Q]:Y=jt,ct.copy(A.viewport),mt.copy(A.scissor),wt=A.scissorTest}else ct.copy(K).multiplyScalar(ut).round(),mt.copy(B).multiplyScalar(ut).round(),wt=rt;if(Q!==0&&(Y=C),_t.bindFramebuffer(F.FRAMEBUFFER,Y)&&_t.drawBuffers(A,Y),_t.viewport(ct),_t.scissor(mt),_t.setScissorTest(wt),J){let Et=Ht.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,Q)}else if(At){let Et=O;for(let Ut=0;Ut<A.textures.length;Ut++){let jt=Ht.get(A.textures[Ut]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ut,jt.__webglTexture,Q,Et)}}else if(A!==null&&Q!==0){let Et=Ht.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,Q)}G=-1};function Bu(A){let O=Ht.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=ce.textureFormatReadable(A.format),O.__typeReadable=ce.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,Q,Y,J,At,Gt,Et=0){if(!(A&&A.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let jt=_t.getBoundFramebuffer(F.READ_FRAMEBUFFER);_t.bindFramebuffer(F.READ_FRAMEBUFFER,Ut);try{let Qt=A.textures[Et],ve=Qt.format,qt=Qt.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et);let pe=Bu(Qt);if(pe.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Y&&Q>=0&&Q<=A.height-J&&F.readPixels(O,Q,Y,J,yt.convert(ve),yt.convert(qt),At)}finally{_t.bindFramebuffer(F.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(A,O,Q,Y,J,At,Gt,Et=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(O>=0&&O<=A.width-Y&&Q>=0&&Q<=A.height-J){let jt=_t.getBoundFramebuffer(F.READ_FRAMEBUFFER);_t.bindFramebuffer(F.READ_FRAMEBUFFER,Ut);let Qt=A.textures[Et],ve=Qt.format,qt=Qt.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et);let pe=Bu(Qt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,He),F.bufferData(F.PIXEL_PACK_BUFFER,At.byteLength,F.STREAM_READ),F.readPixels(O,Q,Y,J,yt.convert(ve),yt.convert(qt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(F.READ_FRAMEBUFFER,jt);let ke=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await td(F,ke,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,He),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,At),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(He),F.deleteSync(ke),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,Q=0){let Y=Math.pow(2,-Q),J=Math.floor(A.image.width*Y),At=Math.floor(A.image.height*Y),Gt=O!==null?O.x:0,Et=O!==null?O.y:0;ne.setTexture2D(A,0),_t.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Gt,Et,J,At),_t.unbindTexture()},this.copyTextureToTexture=function(A,O,Q=null,Y=null,J=0,At=0){let Gt,Et,Ut,jt,Qt,ve,qt,pe,He,ke=A.isCompressedTexture?A.mipmaps[At]:A.image;if(Q!==null)Gt=Q.max.x-Q.min.x,Et=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,jt=Q.min.x,Qt=Q.min.y,ve=Q.isBox3?Q.min.z:0;else{let Me=Math.pow(2,-J);Gt=Math.floor(A.width*Me),Et=Math.floor(A.height*Me),A.isDataArrayTexture?Ut=ke.depth:A.isData3DTexture?Ut=Math.floor(ke.depth*Me):Ut=1,jt=0,Qt=0,ve=0}Y!==null?(qt=Y.x,pe=Y.y,He=Y.z):(qt=0,pe=0,He=0);let Ce=yt.convert(O.format),mi=yt.convert(O.type),Vt;O.isData3DTexture?(ne.setTexture3D(O,0),Vt=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ne.setTexture2DArray(O,0),Vt=F.TEXTURE_2D_ARRAY):(ne.setTexture2D(O,0),Vt=F.TEXTURE_2D),_t.activeTexture(F.TEXTURE0),_t.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),_t.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),_t.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let Ai=_t.getParameter(F.UNPACK_ROW_LENGTH),Te=_t.getParameter(F.UNPACK_IMAGE_HEIGHT),fs=_t.getParameter(F.UNPACK_SKIP_PIXELS),gi=_t.getParameter(F.UNPACK_SKIP_ROWS),Ia=_t.getParameter(F.UNPACK_SKIP_IMAGES);_t.pixelStorei(F.UNPACK_ROW_LENGTH,ke.width),_t.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ke.height),_t.pixelStorei(F.UNPACK_SKIP_PIXELS,jt),_t.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),_t.pixelStorei(F.UNPACK_SKIP_IMAGES,ve);let qn=A.isDataArrayTexture||A.isData3DTexture,ds=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Me=Ht.get(A),si=Ht.get(O),Zi=Ht.get(Me.__renderTarget),Fe=Ht.get(si.__renderTarget);_t.bindFramebuffer(F.READ_FRAMEBUFFER,Zi.__webglFramebuffer),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ze=0;Ze<Ut;Ze++)qn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.get(A).__webglTexture,J,ve+Ze),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.get(O).__webglTexture,At,He+Ze)),F.blitFramebuffer(jt,Qt,jt+Gt,Qt+Et,qt,pe,qt+Gt,pe+Et,F.DEPTH_BUFFER_BIT,F.NEAREST);_t.bindFramebuffer(F.READ_FRAMEBUFFER,null),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Ht.has(A)){let Me=Ht.get(A),si=Ht.get(O);_t.bindFramebuffer(F.READ_FRAMEBUFFER,N),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Zi=0;Zi<Ut;Zi++)qn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,J,ve+Zi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,J),ds?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,si.__webglTexture,At,He+Zi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,si.__webglTexture,At),J!==0?F.blitFramebuffer(jt,Qt,jt+Gt,Qt+Et,qt,pe,qt+Gt,pe+Et,F.COLOR_BUFFER_BIT,F.NEAREST):ds?F.copyTexSubImage3D(Vt,At,qt,pe,He+Zi,jt,Qt,Gt,Et):F.copyTexSubImage2D(Vt,At,qt,pe,jt,Qt,Gt,Et);_t.bindFramebuffer(F.READ_FRAMEBUFFER,null),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ds?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Vt,At,qt,pe,He,Gt,Et,Ut,Ce,mi,ke.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Vt,At,qt,pe,He,ke.width,ke.height,Ut,Ce,ke.data):F.texSubImage3D(Vt,At,qt,pe,He,Gt,Et,Ut,Ce,mi,ke):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,At,qt,pe,Gt,Et,Ce,mi,ke.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,At,qt,pe,ke.width,ke.height,Ce,ke.data):F.texSubImage2D(F.TEXTURE_2D,At,qt,pe,Gt,Et,Ce,mi,ke);_t.pixelStorei(F.UNPACK_ROW_LENGTH,Ai),_t.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te),_t.pixelStorei(F.UNPACK_SKIP_PIXELS,fs),_t.pixelStorei(F.UNPACK_SKIP_ROWS,gi),_t.pixelStorei(F.UNPACK_SKIP_IMAGES,Ia),At===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Vt),_t.unbindTexture()},this.initRenderTarget=function(A){Ht.get(A).__webglFramebuffer===void 0&&ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ne.setTextureCube(A,0):A.isData3DTexture?ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ne.setTexture2DArray(A,0):ne.setTexture2D(A,0),_t.unbindTexture()},this.resetState=function(){W=0,D=0,V=null,_t.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var ba=[{id:"neon",name:"Metropol",info:"G\xFCn bat\u0131m\u0131nda \u015Fehir. T\xFCnel, geni\u015F bulvar, rampalar. Dengeli.",theme:"neon",shift:.045,P:[[-250,0,-205],[-60,0,-212],[130,0,-210],[270,2,-195],[345,6,-125],[320,10,-30],[215,12,12],[178,9,90],[250,5,165],[235,2,255],[110,0,280],[10,3,205],[-60,7,105],[-150,8,115],[-200,5,225],[-310,1,245],[-385,0,130],[-375,0,-90],[-335,0,-180]],w:[[0,11],[260,12.5],[360,11],[1560,11],[1650,13],[2120,13],[2210,11]],tunnel:[1890,2060],alt:{a:392,b:712,o:31,w:5.6,ease:88},ramps:[{s:205,l:17,d:-5.5,w:4,h:2.3},{s:548,l:15,d:31,w:4.2,h:2.3,alt:1},{s:1262,l:15,d:4.5,w:4.2,h:2.1},{s:1745,l:19,d:0,w:4.6,h:2.9}],solids:[{k:"blok",s:905,d:0,w:1.4,l:3.2},{k:"blok",s:1090,d:-6.6,w:1.4,l:3.2},{k:"varil",s:1480,d:3},{k:"varil",s:1484,d:-4}],hazards:[],rows:[120,330,820,985,1160,1400,1600,1850,2085,2290]},{id:"sahil",name:"Coastal Run",info:"A\xE7\u0131k havada sahil yolu. Uzun d\xFCzl\xFCkler, k\xF6pr\xFCler. Y\u0131k\u0131k k\xF6pr\xFC kestirme ama riskli.",theme:"sahil",shift:.03,P:[[-430,4,-250],[-200,4,-262],[60,4,-258],[300,5,-250],[440,8,-190],[470,14,-60],[410,20,50],[300,24,85],[215,21,160],[250,14,260],[170,9,335],[20,7,330],[-120,8,262],[-190,12,150],[-290,14,95],[-400,11,150],[-500,7,120],[-545,5,0],[-530,4,-150]],w:[[0,12.5],[640,12.5],[760,10],[1160,10],[1300,12],[1800,12],[1900,10.5],[2400,10.5],[2520,12.5]],bridges:[[300,560],[1470,1700]],alt:{a:1890,b:2215,o:-36,w:6,ease:92,gap:[2052,2102]},ramps:[{s:2033,l:19,d:-36,w:5.6,h:1.9,alt:1},{s:455,l:19,d:6.5,w:4.6,h:2.8},{s:1610,l:18,d:-5,w:4.6,h:2.7}],solids:[{k:"blok",s:880,d:5.2,w:1.3,l:3},{k:"blok",s:1250,d:-4,w:1.3,l:3}],hazards:[{k:"yag",s:1075,d:-3.5,r:4},{k:"yag",s:2440,d:4,r:4.2}],rows:[140,360,700,960,1330,1520,1800,1985,2330,2560]},{id:"sanayi",name:"Industrial Zone",info:"Kapal\u0131 havada liman ve fabrikalar. Dar ge\xE7itler, alevler, variller. Kestirme \xE7ok, hata affetmez.",theme:"sanayi",shift:.04,P:[[-190,0,-190],[-40,0,-196],[110,0,-190],[205,1,-150],[222,3,-55],[150,5,5],[60,5,20],[25,4,90],[95,2,140],[205,1,165],[215,0,255],[110,0,295],[-30,0,285],[-115,2,225],[-130,4,130],[-205,4,75],[-300,2,95],[-355,0,20],[-335,0,-95],[-280,0,-170]],w:[[0,10.5],[210,10.5],[290,9],[520,9],[600,10],[700,8.2],[830,8.2],[920,10],[1180,10],[1260,9.2],[1420,9.2],[1500,9.6],[1750,10.5]],alt:{a:948,b:1238,o:28,w:5.4,ease:76},ramps:[{s:150,l:15,d:5,w:3.8,h:2.2},{s:1085,l:15,d:28,w:4.4,h:2.3,alt:1},{s:1585,l:17,d:-4,w:4.2,h:2.6}],solids:[{k:"konteyner",s:372,d:-5.4,w:1.4,l:6.2},{k:"konteyner",s:462,d:5.4,w:1.4,l:6.2},{k:"konteyner",s:1375,d:-5.4,w:1.4,l:6.2},{k:"varil",s:655,d:3},{k:"varil",s:660,d:-3.6},{k:"varil",s:1010,d:0},{k:"varil",s:1160,d:-5},{k:"varil",s:1164,d:5},{k:"varil",s:1700,d:0},{k:"varil",s:1703,d:4.5},{k:"blok",s:1505,d:3.5,w:1.4,l:3}],hazards:[{k:"alev",s:765,d:-3.6,r:3.1,t:0},{k:"alev",s:800,d:3.6,r:3.1,t:2.1},{k:"alev",s:1120,d:3.5,r:3.6,t:1},{k:"yag",s:565,d:-2.5,r:3.8},{k:"yag",s:1460,d:2.5,r:3.6}],rows:[105,300,540,720,880,1055,1290,1440,1650,1790]}],zt=null,Se=0,le=0,Ie=2,ei,Ki,ii,Oi,Bi,Pi,qh,Le,Ii,Xh=-1,xa=n=>(n%le+le)%le,hv=(n,t)=>{if(t<n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0]){let i=(t-n[e-1][0])/(n[e][0]-n[e-1][0]);return n[e-1][1]+(n[e][1]-n[e-1][1])*i*i*(3-2*i)}return n[n.length-1][1]},Fd=n=>(n=n<0?0:n>1?1:n,n*n*n*(n*(n*6-15)+10)),Rs=n=>{let t=zt.alt;return!t||n<t.a||n>t.b?NaN:t.o*Fd((n-t.a)/t.ease)*Fd((t.b-n)/t.ease)};function va(n){if(n=ba[n]?n:0,n===Xh)return zt;Xh=n,zt=ba[n];let t=new Kr(zt.P.map(s=>new H(s[0],s[1],s[2])),!0,"centripetal");t.arcLengthDivisions=4e3,Se=t.getLength(),le=Math.floor(Se/2),Ie=Se/le;let e=()=>new Float32Array(le);ei=e(),Ki=e(),ii=e(),Oi=e(),Bi=e(),Pi=e(),qh=e(),Le=e(),Ii=e();for(let s=0;s<le;s++){let r=t.getPointAt((s/le+zt.shift)%1);ei[s]=r.x,Ki[s]=r.y,ii[s]=r.z}for(let s=0;s<le;s++){let r=xa(s-1),a=xa(s+1),l=ei[a]-ei[r],o=ii[a]-ii[r],u=Math.hypot(l,o);Oi[s]=l/u,Bi[s]=o/u,qh[s]=(Ki[a]-Ki[r])/(2*Ie),Le[s]=hv(zt.w,s*Ie),Ii[s]=Rs(s*Ie)}let i=e();for(let s=0;s<le;s++){let r=xa(s-2),a=xa(s+2);i[s]=(Oi[r]*Bi[a]-Bi[r]*Oi[a])/(4*Ie)}for(let s=0;s<le;s++){let r=0;for(let a=-4;a<=4;a++)r+=i[xa(s+a)];Pi[s]=r/9}return zt}var zd=()=>Xh,qe=n=>Math.floor(ss(n)/Ie)%le,ss=n=>(n%Se+Se)%Se;function Od(n,t,e){e=e||{};let i=ss(n)/Ie,s=Math.floor(i)%le,r=i-Math.floor(i),a=Le[s]+(Le[(s+1)%le]-Le[s])*r,l=Rs(ss(n));if(e.lo=-a,e.hi=a,e.alt=0,e.split=!1,l===l){let o=zt.alt.w,u=l-o,c=l+o;if(u<=a&&c>=-a)e.lo=Math.min(-a,u),e.hi=Math.max(a,c);else{e.split=!0;let f=l>0?(a+u)/2:(-a+c)/2;(l>0?t>f:t<f)&&(e.lo=u,e.hi=c,e.alt=1)}}return e}var uv=(n,t,e)=>{let i=ss(t-n.s);return i<=n.l&&Math.abs(e-n.d)<=n.w?i/n.l:-1};function Kh(n,t,e){for(let s of zt.ramps){let r=uv(s,n,t);if(r>=0)return e+s.h*r*r*(1.55-.55*r)}let i=zt.alt&&zt.alt.gap;return i&&n>i[0]&&n<i[1]&&Od(n,t).alt?e-60:e}function Kt(n,t,e){e=e||{},n=ss(n);let i=n/Ie,s=Math.floor(i)%le,r=(s+1)%le,a=i-Math.floor(i),l=ei[s]+(ei[r]-ei[s])*a,o=ii[s]+(ii[r]-ii[s])*a,u=Oi[s]+(Oi[r]-Oi[s])*a,c=Bi[s]+(Bi[r]-Bi[s])*a,f=Math.hypot(u,c);return u/=f,c/=f,e.y=Ki[s]+(Ki[r]-Ki[s])*a,e.tx=u,e.tz=c,e.x=l-c*(t||0),e.z=o+u*(t||0),e.h=Math.atan2(u,c),e.k=Pi[s],e.sl=qh[s],e}function je(n,t){let e=1e18,i=0;for(let r=0;r<le;r+=2){let a=(ei[r]-n)**2+(ii[r]-t)**2;a<e&&(e=a,i=r)}let s=Math.sqrt(e)-Le[i];if(zt.alt)for(let r=Math.floor(zt.alt.a/Ie);r<zt.alt.b/Ie;r+=2){let a=Ii[r];if(a!==a)continue;let l=Math.hypot(ei[r]-Bi[r]*a-n,ii[r]+Oi[r]*a-t)-zt.alt.w;l<s&&(s=l)}return s}va(0);var oi=[{id:"kor",name:"Kor GT",tag:"Dengeli",top:63,acc:25,grip:49,mass:1,hp:180,turn:9,dr:1,xp:0},{id:"boz",name:"Bozk\u0131r V8",tag:"H\u0131zl\u0131 kalk\u0131\u015F",top:62.5,acc:30,grip:44,mass:1.2,hp:198,turn:7.6,dr:1.25,xp:0},{id:"kale",name:"Kale 4x4",tag:"Dayan\u0131kl\u0131",top:61,acc:25,grip:55,mass:1.6,hp:261,turn:7.2,dr:.85,xp:0},{id:"sim",name:"Simge R",tag:"H\u0131zl\u0131 ve k\u0131r\u0131lgan",top:65.5,acc:24,grip:50,mass:.85,hp:148,turn:10,dr:.9,xp:0},{id:"cita",name:"\xC7\u0131ta RS",tag:"Viraj ustas\u0131",top:61,acc:29,grip:55,mass:.8,hp:158,turn:11.5,dr:1,xp:2500},{id:"tul",name:"Tulpar",tag:"Drift ustas\u0131",top:63.5,acc:26,grip:46,mass:1,hp:176,turn:9.6,dr:1.6,xp:6e3},{id:"bal",name:"Balaban",tag:"Tank gibi",top:61.5,acc:23,grip:44,mass:2,hp:324,turn:6.6,dr:.75,xp:11e3},{id:"met",name:"Meteor LM",tag:"En h\u0131zl\u0131",top:67,acc:23.5,grip:52,mass:.75,hp:126,turn:10.5,dr:.8,xp:18e3},{id:"vol",name:"Volta E",tag:"An\u0131nda tork",top:62,acc:33,grip:49,mass:1.25,hp:180,turn:9,dr:.9,xp:4e3},{id:"vez",name:"Vezir",tag:"A\u011F\u0131r ve dengeli",top:63,acc:25,grip:50,mass:1.35,hp:216,turn:7.8,dr:1.05,xp:0},{id:"fin",name:"F\u0131nd\u0131k",tag:"Minik ve \xE7evik",top:59.5,acc:31,grip:58,mass:.6,hp:133,turn:13,dr:1.1,xp:1200},{id:"sal",name:"Saltanat",tag:"Uzun ve heybetli",top:62,acc:24,grip:46,mass:1.8,hp:288,turn:6.8,dr:1.35,xp:9e3}],di={gudum:{name:"G\xFCd\xFCm",col:"#f2503f"},dalga:{name:"Dalga",col:"#a878e8"},atis:{name:"At\u0131\u015F",col:"#f0a83c"},simsek:{name:"\u015Eim\u015Fek",col:"#4f9be8"},mayin:{name:"May\u0131n",col:"#e85fae"},nitro:{name:"Nitro",col:"#5fd487"},kalkan:{name:"Kalkan",col:"#6fd3e6"},tamir:{name:"Tamir",col:"#f3f6ff"}},br=Object.keys(di),Mi=["#a3161c","#12427e","#c98a12","#1f5b3a","#d5d8da","#b8450f","#3f2c66","#15606b","#7d7f83","#6d7a1f","#16181c","#7a5230"],Gd=["Orijinal","Spor","Be\u015F kol","Aero"],ya=[["Kapal\u0131",null],["Ara\xE7 rengi","oto"],["Buz","#5fe6ff"],["K\u0131rm\u0131z\u0131","#ff3a2a"],["Ye\u015Fil","#7fe04a"],["Turuncu","#ff8a2a"],["Mor","#8f6bff"]],Vd=["D\xFCz","Yar\u0131\u015F \u015Feridi","\u0130ki renk","\xC7apraz","Petek","Y\u0131rt\u0131k"],kl=[["Ye\u015Fil","#46ff86"],["Mavi","#3da2ff"],["Alev","#ff8a2a"],["Pembe","#ff4fc0"]];var Bd=["gudum","gudum","gudum","atis","atis","atis","dalga","dalga","mayin","mayin","mayin","nitro","nitro","kalkan","kalkan","tamir","tamir","simsek"],jh=(n,t,e)=>n<t?t:n>e?e:n;var fv=n=>Math.atan2(Math.sin(n),Math.cos(n)),dv=()=>Bd[Math.random()*Bd.length|0];function pv(){let n=[],t=(e,i,s)=>{let r=Kt(e,i);n.push({s:e,d:i,x:r.x,y:r.y+(s||0),z:r.z,type:dv(),cd:0})};for(let e of zt.rows){let i=Le[qe(e)]-3.6,s=Rs(e);for(let r=0;r<4;r++)t(e,-i+r*i*2/3);s===s&&Math.abs(s)>16&&t(e,s)}for(let e of zt.ramps)t(ss(e.s+e.l+16),e.alt?Rs(ss(e.s+e.l+16)):e.d,3.6);return n}var Dl=class{constructor(t,e){va(e|0),this.b=[],this.pads=pv(),this.solids=zt.solids.map(i=>{let s=Kt(i.s,i.d);return{...i,x:s.x,y:s.y,z:s.z,h:s.h,off:0}}),this.hz=zt.hazards.map(i=>{let s=Kt(i.s,i.d);return{...i,x:s.x,y:s.y,z:s.z,on:!0}}),this.cars=t.map(i=>({...i,in:{st:0,b:0},x:0,y:0,z:0,ry:0,h:0,v:0,vl:0,sus:0,pitch:0,roll:0,hp:100,s:0,pos:1,lap:0,lock:-1,lockT:0})),this.off=null,this.jit=.02,this.iv=.033,this.shots=[],this.mines=[],this.domes=[]}push(t,e){let i=this.b;if(i.length&&t[0]<=i[i.length-1][0])return;let s=e/1e3-t[0];if((this.off===null||Math.abs(s-this.off)>.6)&&(this.off=s,i.length)){let r=i[i.length-1];i.length=0,i.push(r)}this.off=Math.min(s,this.off+8e-4),this.jit+=(s-this.off-this.jit)*.06,i.length&&(this.iv+=(Math.min(.3,t[0]-i[i.length-1][0])-this.iv)*.1),i.push(t),i.length>20&&i.shift()}sample(t){let e=this.b;if(!e.length)return null;let i=t/1e3-this.off-jh(.012+this.iv+this.jit*1.6,.05,.5),s=e.length-1;for(;s>0&&e[s][0]>i;)s--;let r=e[s],a=e[Math.min(s+1,e.length-1)],l=a===r?0:jh((i-r[0])/(a[0]-r[0]),0,1),o=a===r?jh(i-r[0],0,.14):0;this.cars.forEach((c,f)=>{let h=r[1][f],d=a[1][f],p=Math.abs(h[0]-d[0])+Math.abs(h[2]-d[2])>25?1:l,b=m=>h[m]+(d[m]-h[m])*p;c.h=h[3]+fv(d[3]-h[3])*p,c.v=b(4),c.vl=b(13),c.x=b(0)+(Math.sin(c.h)*c.v-Math.cos(c.h)*c.vl)*o,c.y=b(1),c.z=b(2)+(Math.cos(c.h)*c.v+Math.sin(c.h)*c.vl)*o,c.pitch=b(5),c.roll=b(6),c.in.st=b(7),c.hp=d[8];let g=d[9];c.nitro=g&1,c.shield=g&2,c.shock=g&4,c.dead=g&8,c.ghost=g&16,c.drift=g&32?1:0,c.in.b=g&64?1:0,c.in.g=g&1024?1:0,c.done=g&128,c.bo=!!(g&256),c.air=!!(g&512),c.pos=d[10],c.lap=d[11],c.s=d[12],c.sus=b(14),c.ry=b(15)});let u=c=>a[c].map(f=>[f,r[c].find(h=>h[0]===f[0])||f]);return this.shots=u(2).map(([c,f])=>({id:c[0],k:c[1]?"atis":"gudum",x:f[2]+(c[2]-f[2])*l,y:f[3]+(c[3]-f[3])*l,z:f[4]+(c[4]-f[4])*l})),this.mines=a[3].map(c=>({x:c[1],y:c[2],z:c[3]})),this.domes=a[4].map(c=>({x:c[1],y:c[2],z:c[3],arm:c[4]})),[...a[5]].forEach((c,f)=>{let h=this.pads[f];h&&(h.cd=c==="-"?1:0,c!=="-"&&(h.type=br[+c]))}),[...a[6]].forEach((c,f)=>this.solids[f].off=+c),[...a[7]].forEach((c,f)=>this.hz[f].on=c==="1"),this.t=i,this}};var vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ji=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},mv=new zn(-1,1,1,-1,0,1),Yh=class extends Re{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}},gv=new Yh,rs=class{constructor(t){this._mesh=new ie(gv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,mv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Nl=class extends ji{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof _e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Es.clone(t.uniforms),this.material=new _e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new rs(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _a=class extends ji{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ul=class extends ji{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Fl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Wt);this._width=i.width,this._height=i.height,e=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ke}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nl(vr),this.copyPass.material.blending=On,this.timer=new ea}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}_a!==void 0&&(a instanceof _a?i=!0:a instanceof Ul&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var yr=class n extends ji{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Wt(t.x,t.y):new Wt(256,256),this.clearColor=new Dt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ve(r,a,{type:Ke,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let f=new Ve(r,a,{type:Ke,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new Ve(r,a,{type:Ke,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let l=Hd;this.highPassUniforms=Es.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _e({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Wt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Es.clone(vr.uniforms),this.blendMaterial=new _e({uniforms:this.copyUniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader,premultipliedAlpha:!0,blending:fi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Dt,this._oldClearAlpha=1,this._basic=new Xe,this._fsQuad=new rs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Wt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[o]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[o]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<t;a+=2){let l=e[a],o=a+1<t?e[a+1]:0,u=l+o;s.push((a*l+(a+1)*o)/u),r.push(u)}return new _e({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Wt(.5,.5)},direction:{value:new Wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new _e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};yr.BlurDirectionX=new Wt(1,0);yr.BlurDirectionY=new Wt(0,1);function Vn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new Re;o.morphTargetsRelative=l;let u=0;for(let c=0;c<n.length;++c){let f=n[c],h=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;o.addGroup(u,p,c),u+=p}}if(e){let c=0,f=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+c);c+=n[h].attributes.position.count}o.setIndex(f)}for(let c in r){let f=Wd(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;o.setAttribute(c,f)}for(let c in a){let f=a[c][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[c]=[];for(let h=0;h<f;++h){let d=[];for(let b=0;b<a[c].length;++b)d.push(a[c][b][h]);let p=Wd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;o.morphAttributes[c].push(p)}}}return o}function Wd(n){let t,e,i,s=-1,r=0;for(let u=0;u<n.length;++u){let c=n[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=c.isInterleavedBufferAttribute?Ci:c.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),l=new Ne(a,e,i),o=0;for(let u=0;u<n.length;++u){let c=n[u];if(c.isInterleavedBufferAttribute){let f=o/e;for(let h=0,d=c.count;h<d;h++)for(let p=0;p<e;p++){let b=c.getComponent(h,p);l.setComponent(h+f,p,b)}}else a.set(c.array,o);o+=c.count*e}return s!==void 0&&(l.gpuType=s),l}var xv=new Float64Array(1),DM=new Int32Array(xv.buffer);var Jh=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?l(t):l(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function l(m){for(var x=new Uint8Array(m.length),y=0;y<m.length;++y){var _=m.charCodeAt(y);x[y]=_>96?_-97:_>64?_-39:_+4}for(var S=0,y=0;y<m.length;++y)x[S++]=x[y]<60?i[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,S)}function o(m,x,y,_,S,M,v){var w=m.exports.sbrk,R=_+3&-4,E=w(R*S),L=w(M.length),I=new Uint8Array(m.exports.memory.buffer);I.set(M,L);var C=x(E,_,S,L,M.length);if(C==0&&v&&v(E,R,S),y.set(I.subarray(E,E+_*S)),w(E-w(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var u={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},c={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(y){var _=y.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function p(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),y=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(y),S=f.length;S<m;++S)f[S]=d(_);for(var S=m;S<f.length;++S)f[S].object.postMessage({});f.length=m,URL.revokeObjectURL(_)}function b(m,x,y,_,S){for(var M=f[0],v=1;v<f.length;++v)f[v].pending<M.pending&&(M=f[v]);return new Promise(function(w,R){var E=new Uint8Array(y),L=++h;M.pending+=m,M.requests[L]={resolve:w,reject:R},M.object.postMessage({id:L,count:m,size:x,source:E,mode:_,filter:S},[E.buffer])})}function g(m){var x=m.data;self.ready.then(function(y){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);o(y,y.exports[x.mode],_,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:x.id,count:x.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,x,y,_,S){o(r,r.exports.meshopt_decodeVertexBuffer,m,x,y,_,r.exports[u[S]])},decodeIndexBuffer:function(m,x,y,_){o(r,r.exports.meshopt_decodeIndexBuffer,m,x,y,_)},decodeIndexSequence:function(m,x,y,_){o(r,r.exports.meshopt_decodeIndexSequence,m,x,y,_)},decodeGltfBuffer:function(m,x,y,_,S,M){o(r,r.exports[c[S]],m,x,y,_,r.exports[u[M]])},decodeGltfBufferAsync:function(m,x,y,_,S){return f.length>0?b(m,x,y,c[_],u[S]):a.then(function(){var M=new Uint8Array(m*x);return o(r,r.exports[c[_]],M,m,x,y,r.exports[u[S]]),M})}}})();var Xd="v/",_r={},Zh=n=>_r[n]=_r[n]||fetch(Xd+n).then(t=>{if(!t.ok)throw Error(n+" "+t.status);return t.arrayBuffer()}),li={tex:{},car:null},qd=n=>Jh.ready.then(()=>{let t=new DataView(n).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,t))),i=8+t+(4-(8+t)%4)%4,s=Jh,r=a=>new Uint8Array(n,i+a[0],a[1]);li.car=li.car||{meta:e.meta,m:e.meta.map(()=>({}))};for(let a of e.L){let l=new Int16Array(a.v*4),o=new Int8Array(a.v*4),u=new Uint8Array(a.v*4),c=a.v>65535?new Uint32Array(a.i):new Uint16Array(a.i),f=m=>new Uint8Array(m.buffer);s.decodeVertexBuffer(f(l),a.v,8,r(a.p)),s.decodeVertexBuffer(f(o),a.v,4,r(a.n)),s.decodeVertexBuffer(u,a.v,4,r(a.c)),s.decodeIndexBuffer(f(c),a.i,a.v>65535?4:2,r(a.x));let h=new Float32Array(a.v*3),d=new Float32Array(a.v*3),p=new Float32Array(a.v*4),b=new Uint8Array(a.v*4);for(let m=0;m<a.v;m++){for(let x=0;x<3;x++)h[m*3+x]=l[m*4+x]/1e4,d[m*3+x]=o[m*4+x]/127,p[m*4+x]=(u[m*4+x]/255)**2;p[m*4+3]=u[m*4+3]/255,b[m*4]=o[m*4+3]*2,b[m*4+1]=u[m*4+3]}let g=li.car.m[a.m];(g[a.g]=g[a.g]||[])[a.l]={p:h,n:d,c:p,r:b,i:c}}return li.car}),zl=(n=!0)=>{let t=_r.car_=_r.car_||Zh("araclar.bin").then(qd);return n?_r.car0=_r.car0||t.then(()=>Zh("araclar0.bin")).then(qd):t},Kd=()=>Zh("ses.bin"),bv=["asfalt","beton","c0","c1","c2","c3","c4","c5","dukkan","cim","kaya"],vv=["asfalt_n","c0_n","c1_n","c2_n","c3_n","c4_n","c5_n","c0_o","c1_o","c2_o","c3_o","c4_o","c5_o","dukkan_o","dukkan_n","kaya_n"];function jd(n,t){let e=[...bv.map(r=>[r,"jpg",1]),["yaprak","png",1],["palmiye","png",1],["patlama","jpg",0],...n==="dusuk"?[]:vv.filter(r=>n==="yuksek"||!/_n$/.test(r)).map(r=>[r,"jpg",0])].filter(r=>!li.tex[r[0]]),i=0,s=new Jr;return Promise.all([zl(n!=="dusuk"),...e.map(([r,a,l])=>new Promise((o,u)=>s.load(Xd+r+"."+a,c=>{c.wrapS=c.wrapT=Dn,c.colorSpace=l?ri:zi,c.anisotropy=n==="dusuk"?2:n==="orta"?4:8,li.tex[r]=c,t&&t(++i/e.length),o()},void 0,()=>u(Error(r)))))])}var Bl=7,Nt=()=>(Bl=(Bl*1664525+1013904223)%4294967296,Bl/4294967296),ht=(n,t)=>n+Nt()*(t-n),Sn=(n,t,e)=>(e=(e-n)/(t-n),e=e<0?0:e>1?1:e,e*e*(3-2*e)),Gi=(n,t,e)=>{let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i},Yi=(n,t={})=>{let e=new sn(n);return e.colorSpace=ri,t.rep&&(e.wrapS=e.wrapT=Dn),e.anisotropy=t.an||8,e},Hn=(n,t,e,i,s)=>{let r=new Re;return r.setAttribute("position",new re(n,3)),t&&r.setAttribute("uv",new re(t,2)),e&&r.setAttribute("color",new re(e,3)),s&&r.setAttribute("normal",new re(s,3)),i&&r.setIndex(i),r},Gl={neon:{fog:"#b79a86",fd:.00165,sun:[[-.78,.3,-.55],"#ffc58c",4.3],hemi:["#8fa3c4","#8a7462",1],sky:{z:[.1,.19,.38],h:[.86,.6,.4],g:[.17,.145,.125],cl:.46,cs:1.5,cc:[1,.78,.6]},env:1.35,wet:.12,lamp:1,exp:1,bloom:.16,road:"#ffffff",night:.55,sat:.94},sahil:{fog:"#b4c9d8",fd:9e-4,sun:[[-.62,.72,-.42],"#fff0dc",4.6],hemi:["#a9c6e8","#8a7c62",.7],sky:{z:[.055,.17,.43],h:[.6,.74,.86],g:[.22,.2,.16],cl:.42,cs:1.15,cc:[1,.98,.95]},env:.95,wet:0,lamp:0,exp:.7,bloom:.1,road:"#fbf6ee",night:0,sat:.97},sanayi:{fog:"#a3a9aa",fd:.0024,sun:[[.55,.55,.36],"#fff1df",1.9],hemi:["#b9c2c8","#6f6a62",.95],sky:{z:[.3,.34,.38],h:[.66,.67,.66],g:[.2,.19,.175],cl:.66,cs:.8,cc:[.95,.95,.96]},env:.95,wet:.85,lamp:.6,exp:.78,bloom:.13,road:"#f2f1ee",night:.35,sat:.86}},Wn=(n,t)=>{let e=Ii[n],i=Le[n];return e===e&&Math.sign(e)===t?Math.max(i,Math.abs(e)+zt.alt.w):i},Ol=n=>{let t=Ii[n];return t===t&&Math.abs(t)-zt.alt.w>Le[n]};function wn(n,t=0,e=le,i=20,s,r){let a=[],l=[],o=[],u=[],c=typeof n=="function"?n:()=>n,f=c(t%le).length;for(let d=t;d<=e;d++){let p=d%le,b=d*Ie;for(let[g,m,x]of c(p))a.push(ei[p]-Bi[p]*g,Ki[p]+m,ii[p]+Oi[p]*g),l.push(x||0,b/i),r&&u.push(r(p))}for(let d=0;d<e-t;d++)if(!(s&&!(s((d+t)%le)&&s((d+t+1)%le))))for(let p=0;p<f-1;p++){let b=d*f+p,g=b+f;o.push(b,b+1,g,b+1,g+1,g)}let h=Hn(a,l,null,o);return r&&h.setAttribute("hw",new re(u,1)),h.computeVertexNormals(),h}var yv=`varying vec2 vUv;uniform vec3 sd,sc,z0,h0,g0,cc;uniform float cl,cs;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<7;i++){s+=a*ns(p);p=m*p*2.03+7.1;a*=.5;}return s;}
float dn(vec2 p){float c=fb(p+fb(p*1.7)*.35);return smoothstep(1.-cl-.12,1.-cl+.26,c);}
void main(){float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.14159265;vec3 n=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));float y=max(n.y,0.),d=max(dot(n,sd),0.);
 vec3 c=mix(h0,z0,1.-exp(-y*4.2));c=mix(c,z0*.82,smoothstep(.35,1.,y));float lo=pow(1.-y,7.);c+=sc*(pow(d,5.)*.10*lo+pow(d,24.)*.13+pow(d,220.)*.55);
 if(n.y>.004){vec2 p=n.xz/(n.y+.10)*.62*cs+3.7;float a=dn(p);if(a>.002){vec2 l=normalize(sd.xz+1e-4)*.085;float s=dn(p+l)*.6+dn(p+l*2.3)*.4;float li=exp(-s*1.6);vec3 q=mix(z0*1.1+h0*.38,cc*(.62+.5*sc/max(sc.x,.01)),li);q+=sc*pow(d,10.)*.25*(1.-a);q=mix(q,c,exp(-y*9.)*.75);c=mix(c,q,a*smoothstep(.0,.09,n.y)*.93);}}
 if(n.y<0.)c=mix(h0*.72,g0,smoothstep(0.,-.12,n.y));gl_FragColor=vec4(c,1.);}`;function tu(n,t,e=3072){let i=t.sky,s=new H(...t.sun[0]).normalize(),r=new Dt(t.sun[1]).multiplyScalar(t.sun[2]*.55),a=d=>new H(...d),l=new _e({uniforms:{sd:{value:s},sc:{value:new H(r.r,r.g,r.b)},z0:{value:a(i.z)},h0:{value:a(i.h)},g0:{value:a(i.g)},cc:{value:a(i.cc)},cl:{value:i.cl},cs:{value:i.cs}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:yv,depthTest:!1,depthWrite:!1}),o=new Ve(e,e/2,{type:Ke,minFilter:$e,magFilter:$e,depthBuffer:!1});o.texture.wrapS=Dn;let u=new ie(new Ue(2,2),l),c=new kn;c.add(u),u.frustumCulled=!1;let f=n.getRenderTarget(),h=n.toneMapping;return n.toneMapping=Fi,n.setRenderTarget(o),n.render(c,new zn(-1,1,1,-1,0,1)),n.setRenderTarget(f),n.toneMapping=h,l.dispose(),u.geometry.dispose(),o}var Yd=n=>{let t=new ie(new vn(1500,40,20),new _e({side:ui,depthWrite:!1,uniforms:{t:{value:n}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D t;void main(){vec3 n=normalize(v);gl_FragColor=vec4(textureLod(t,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5),0.).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return t.renderOrder=-10,t};function eu(n,t,e){let i=new kn;if(i.add(Yd(t.texture)),e)for(let[l,o,u,c,f]of[[0,60,0,60,26],[60,30,20,10,50],[-60,30,-20,10,50]]){let h=new ie(new Ue(c,f),new Xe({color:new Dt(5,5,5),side:be}));h.position.set(l,o,u),h.lookAt(0,0,0),i.add(h)}let s=new mr(n),r=n.toneMapping;n.toneMapping=Fi;let a=s.fromScene(i,0,.1,2e3);return n.toneMapping=r,s.dispose(),a}function _v(n,t){let e=n!=="dusuk",i=n==="yuksek",s=li.tex,r=l=>{let o={};return l.map&&(o.map=l.map),o.color=l.color||"#ffffff",l.vc&&(o.vertexColors=!0),l.side&&(o.side=l.side),l.at&&(o.alphaTest=l.at),e?(o.roughness=l.r===void 0?.9:l.r,o.metalness=l.m||0,l.n&&i&&(o.normalMap=l.n,o.normalScale=new Wt(l.ns||1,l.ns||1)),l.o&&(o.roughnessMap=o.metalnessMap=l.o,o.roughness=o.metalness=1),new hi(o)):new Ei(o)};return{S:r,facade:l=>{let o=r({map:s[l],n:i?s[l+"_n"]:null,o:s[l+"_o"],vc:1});return e&&(o.envMapIntensity=1.15,o.onBeforeCompile=u=>{u.uniforms.uL={value:t.night},u.fragmentShader=`uniform float uL;
`+u.fragmentShader.replace("#include <emissivemap_fragment>","{float e=texture2D(roughnessMap,vRoughnessMapUv).r;vec2 c=floor(vRoughnessMapUv*8.);float r=fract(sin(dot(c,vec2(12.9,78.2)))*4375.5);totalEmissiveRadiance+="+(l==="dukkan"?"e*diffuseColor.rgb*(.25+uL*2.6)":"e*uL*(.3+.7*r)*step(.45,r)*mix(vec3(1.,.66,.34),vec3(1.,.86,.66),fract(r*7.))*.8")+";}").replace("uniform float uL;","uniform float uL;")},o.customProgramCacheKey=()=>"cephe"+t.night+(l==="dukkan")),o},std:e,hi:i}}function Mv(n,t,e){let i=n.S({map:li.tex.asfalt,n:n.std?li.tex.asfalt_n:null,ns:.55,r:.92,color:t.road});return n.std&&(i.envMapIntensity=1),i.onBeforeCompile=s=>{s.uniforms.uW={value:n.std?t.wet:0},s.uniforms.uS={value:zt.theme==="sahil"?0:1},s.uniforms.uZ={value:zt.theme==="neon"?1:0},s.vertexShader=`attribute float hw;varying float vW;varying vec2 vQ;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW=hw;vQ=uv;`),s.fragmentShader=`varying float vW;varying vec2 vQ;uniform float uW,uS,uZ;float pud=0.;float vh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
`+s.fragmentShader.replace("#include <map_fragment>",`vec2 q=vQ;vec3 a1=texture2D(map,q/4.1).rgb;vec3 a2=texture2D(map,vec2(q.y,q.x)/29.+.37).rgb;vec3 a3=texture2D(map,q/11.3+.13).rgb;float mac=clamp((a2.r/.045-1.)*2.4,-1.4,1.4);vec3 col=a1*2.35*(1.+mac*.16+(a3.r/.045-1.)*.5);
   float ad=abs(q.x),lane=vW*2./3.,lx=abs(mod(q.x+vW,lane)-lane*.5);float tr=exp(-pow((lx-.82)/.3,2.));col*=1.-.2*tr;
   float pt=step(.86,fract(sin(floor(q.y/9.)*17.3+floor((q.x+vW)/lane)*5.1)*43.7));col*=1.-.2*pt*step(.3,lx/lane*2.);
   float dash=smoothstep(.085,.06,abs(ad-lane*.5))*step(fract(q.y/11.),.36);float ed=smoothstep(.095,.07,abs(ad-(vW-.62)));float wr=smoothstep(.05,.6,.66+mac*.22+(a1.r/.045-1.)*.7);float ln=max(dash,ed)*wr;col=mix(col,vec3(.56,.55,.51),ln*.86);
   if(uS>.5){float zc=abs(mod(q.y,208.)-104.),z=step(zc,2.1)*step(fract(q.x/1.15),.52)*step(ad,vW-1.)*smoothstep(.1,.5,.7+mac*.25+(a1.r/.045-1.)*.8);col=mix(col,vec3(.6,.59,.55),z*.8*uZ);
    vec2 mc=vec2(mod(q.x+vW,lane)-lane*.5,mod(q.y,46.)-23.-9.*sin(floor(q.y/46.)*7.+floor((q.x+vW)/lane)*3.));float mr=length(mc),mk=step(.55,fract(sin(floor(q.y/46.)*3.7+floor((q.x+vW)/lane)*9.1)*51.3));float rg=smoothstep(.41,.38,mr)*mk;col=mix(col,vec3(.05,.05,.052)*(.8+.7*step(.5,fract((mc.x+mc.y)*7.))*step(.5,fract((mc.x-mc.y)*7.))),rg*.85);col*=1.-.55*smoothstep(.05,0.,abs(mr-.42))*mk;}
   float pn=vn(q*vec2(.3,.085))*.62+vn(q*vec2(.9,.3)+9.)*.28+tr*.1+(a1.r/.045-1.)*.05;pud=smoothstep(.98-uW*.36,1.03-uW*.33,pn)*step(.5,uW);col*=mix(1.,.55,max(pud,uW*.55));diffuseColor.rgb*=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.94,.7,uW)-tr*.07,.04,pud);roughnessFactor=mix(roughnessFactor,.6,ln*.5*(1.-pud));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(mix(normal,nonPerturbedNormal,pud*.97));`)},i.customProgramCacheKey=()=>"yol"+e,i}function Jd(n,t){Bl=7,Vl.length=0;let e=new ci,i=Gl[zt.theme],s=zt.theme==="neon",r=zt.theme==="sahil",a=zt.theme==="sanayi",l=[],o=[],u=[],c=[],f=_v(n,i),{S:h,std:d}=f,p=li.tex,b=(U,tt,K=3)=>{if(!U.length)return;let B=U.length>1?Vn(U.map(ot=>ot.index?ot.toNonIndexed():ot)):U[0],rt=new ie(B,tt);return rt.castShadow=!!(K&1)&&n!=="orta",rt.receiveShadow=!!(K&2),e.add(rt),rt},g=(U,tt,K,B,rt,ot,gt,et,Z)=>{let at=new We(tt,K,B);if(Z){let Pt=at.attributes.uv,Ft=at.attributes.position,Bt=at.attributes.normal;for(let Yt=0;Yt<Pt.count;Yt++){let te=Math.abs(Bt.getX(Yt))>.5?Ft.getZ(Yt):Ft.getX(Yt),F=Math.abs(Bt.getY(Yt))>.5?Ft.getZ(Yt):Ft.getY(Yt);Pt.setXY(Yt,te/Z,F/Z)}}return et&&at.rotateY(et),at.translate(rt,ot,gt),U.push(at),at},m=U=>Wn(qe(U),1),x=U=>Wn(qe(U),-1),y=(U,tt)=>tt>0?m(U):-x(U),_=Yd(t.texture);e.add(_);let v=[wn(U=>{let tt=Le[U]+.25;return[-1,-.5,0,.5,1].map(K=>[K*tt,0,K*tt])},0,le,1,null,U=>Le[U])],w=Mv(f,i,n);if(zt.alt){let U=zt.alt,tt=Math.ceil(U.a/Ie),K=Math.floor(U.b/Ie),B=U.gap,rt=ot=>!B||ot*Ie<B[0]||ot*Ie>B[1];if(v.push(wn(ot=>{let gt=Ii[ot]||0,et=U.w+.25;return[[gt-et,-.03,-et],[gt,-.03,0],[gt+et,-.03,et]]},tt,K,1,rt,()=>U.w)),B){let ot=[];for(let gt of B){let et=Kt(gt,Rs(gt));g(ot,U.w*2,1.6,1,et.x,et.y-.85,et.z,et.h,4)}b(ot,h({map:p.beton,color:"#8d8478"}))}}{let U=new ie(Vn(v),w);U.receiveShadow=!0,e.add(U)}let R=[];for(let U of[1,-1])R.push(wn(tt=>[[U>0?Le[tt]-.62:-Le[tt]-.05,.012,0],[U>0?Le[tt]+.05:-Le[tt]+.62,.05,1]].map((K,B)=>U>0?K:[K[0],B?.012:.05,K[2]]),0,le,3.2,tt=>Math.abs(Pi[tt])>.0085&&!(Ol(tt)||Ii[tt]===Ii[tt]&&Math.abs(Ii[tt])>3)));b(R,h({map:Yi(Gi(32,64,U=>{U.fillStyle="#a52a22",U.fillRect(0,0,32,32),U.fillStyle="#d6d2c8",U.fillRect(0,32,32,32),U.globalAlpha=.16;for(let tt=0;tt<90;tt++)U.fillStyle=Nt()<.7?"#111":"#fff",U.fillRect(Nt()*32,Nt()*64,ht(1,7),1.4)}),{rep:1}),r:.8}),2);let E=[],L=[],I=[],C=(U,tt,K,B)=>{let rt=ot=>gt=>ot.map(([et,Z,at])=>[U(gt)+tt*et,Z,at]).sort((et,Z)=>et[0]-Z[0]);r?(L.push(wn(rt([[.32,.42,0],[.25,.5,.1],[.33,.58,.2],[.25,.68,.3],[.32,.76,.4]]),0,le,4,K)),E.push(wn(rt([[.1,-.02,0],[.18,.12,.06],[.62,.12,.2],[.66,-1.2,.6]]),0,le,4,K))):(E.push(wn(rt([[.2,0,0],[.36,.26,.08],[.44,.92,.25],[.66,.92,.31]]),0,le,4,K)),E.push(wn(rt([[.66,.92,.31],[.95,-1.4,.9]]),0,le,4,K)))};if(C(U=>Wn(U,1),1),C(U=>-Wn(U,-1),-1),zt.alt){let U=Math.sign(zt.alt.o);C(tt=>U*Le[tt],U,Ol),C(tt=>Ii[tt]===Ii[tt]?Ii[tt]-U*zt.alt.w:0,-U,Ol)}if(b(E,h({map:p.beton,color:a?"#a9a59a":"#c9c2b4",side:be,r:.9})),r){b(L,h({color:"#b9bec2",r:.38,m:.75,side:be}));for(let U=2;U<Se;U+=4)for(let tt of[1,-1]){let K=Kt(U,y(U,tt)+tt*.42);g(I,.09,.85,.12,K.x,K.y+.35,K.z,K.h)}b(I,h({color:"#8b8f92",r:.5,m:.6}))}let N=[["VOLTAJ","#12161c","#e9ecef"],["LODOS TIRES","#c8a21a","#15161a"],["MARTI OIL","#e8e6df","#a8281e"],["KIVILCIM","#1d3d63","#f0f2f4"],["BOZKIR MOTOR","#7d1f1a","#f3efe6"],["ANKA F\u0130LO","#24483a","#e8eee6"],["POYRAZ","#e6e8ea","#1c3f77"],["GECE FM","#2a2a2f","#e4b23c"]],z=Yi(Gi(1024,512,U=>N.forEach(([tt,K,B],rt)=>{let ot=rt%2*512,gt=(rt>>1)*128;U.fillStyle=K,U.fillRect(ot,gt,512,128),U.fillStyle=B,U.textAlign="center",U.textBaseline="middle";let et=82;do U.font=`700 ${et}px "Barlow Condensed","Arial Narrow",sans-serif`,et-=4;while(U.measureText(tt).width>440);U.fillText(tt,ot+256,gt+68),U.globalAlpha=.1;for(let Z=0;Z<60;Z++)U.fillStyle=Nt()<.5?"#000":"#fff",U.fillRect(ot+Nt()*512,gt+Nt()*128,ht(2,40),ht(1,3));U.globalAlpha=1}))),W=[],D=zt.tunnel||[-99,-99],V=U=>U>D[0]-14&&U<D[1]+14,G=0,X=(U,tt)=>{let K=U.attributes.uv;for(let B=0;B<K.count;B++)K.setXY(B,tt%2*.5+K.getX(B)*.5,1-((tt>>1)+1)*.25+K.getY(B)*.25);return U};for(let U=0;U<Se;U+=5){let tt=Pi[qe(U)],K=U<60||U>Se-70;if(!(Math.abs(tt)>.009||K)||V(U)||r&&!K&&Math.abs(tt)<.013)continue;let B=tt>0?-1:1,rt=y(U+2.5,B)+B*.42,ot=Kt(U+.15,y(U,B)+B*.42),gt=Kt(U+4.85,y(U+5,B)+B*.42),et=r?.8:.94,Z=.92,at=Math.floor(U/5)%8,Pt=B>0?[0,2,1,1,2,3]:[0,1,2,1,3,2],Ft=B>0?[1,0,0,0,1,1,0,1]:[0,0,1,0,0,1,1,1],Bt=Hn([ot.x,ot.y+et,ot.z,gt.x,gt.y+et,gt.z,ot.x,ot.y+et+Z,ot.z,gt.x,gt.y+et+Z,gt.z],Ft,null,Pt);Bt.computeVertexNormals(),W.push(X(Bt,at))}if(W.length&&b(W,h({map:z,r:.6,side:be})),!r){let U=[],tt=[],K=gt=>{let et=gt*Ie;return Math.floor(et/210)%3!==1&&!V(et)&&Math.abs(Pi[gt])<.0135};for(let gt of[1,-1]){U.push(wn(et=>[[y(et*Ie,gt)+gt*.6,.9,0],[y(et*Ie,gt)+gt*.6,3.1,2.2]].sort((Z,at)=>Z[2]-at[2]),0,le,1,K));for(let et=0;et<Se;et+=4)if(K(qe(et))){let Z=Kt(et,y(et,gt)+gt*.64);g(tt,.07,2.4,.07,Z.x,Z.y+2,Z.z,Z.h)}}let B=Yi(Gi(64,64,gt=>{gt.clearRect(0,0,64,64),gt.strokeStyle="#aab0b2",gt.lineWidth=4,gt.beginPath(),gt.moveTo(0,0),gt.lineTo(64,64),gt.moveTo(64,0),gt.lineTo(0,64),gt.stroke()}),{rep:1});B.repeat.set(5,5);let rt=new Ei({map:B,transparent:!0,opacity:.6,side:be,depthWrite:!1,color:"#8d9294"}),ot=b(U,rt,0);ot&&(ot.renderOrder=3),b(tt,h({color:"#7d8284",r:.5,m:.5}),1)}let ct=(U,tt)=>{let K=1e18,B=0;for(let rt=0;rt<le;rt+=3){let ot=(ei[rt]-U)**2+(ii[rt]-tt)**2;ot<K&&(K=ot,B=rt)}return[B,-(U-ei[B])*Bi[B]+(tt-ii[B])*Oi[B]]},mt=(U,tt)=>{let K=(at,Pt)=>{let Ft=Math.sin(at*127.1+Pt*311.7)*43758.5;return Ft-Math.floor(Ft)},B=Math.floor(U),rt=Math.floor(tt),ot=U-B,gt=tt-rt,et=ot*ot*(3-2*ot),Z=gt*gt*(3-2*gt);return(K(B,rt)*(1-et)+K(B+1,rt)*et)*(1-Z)+(K(B,rt+1)*(1-et)+K(B+1,rt+1)*et)*Z},wt=zt.alt&&zt.alt.gap,$=r?(U,tt)=>{let[K,B]=ct(U,tt),rt=K*Ie,ot=je(U,tt),gt=B>0,et=Ki[K]-.55-.5*Sn(2,8,ot);gt?et+=Sn(9,95,ot)*(15+46*mt(U/85+3,tt/85)+14*mt(U/28,tt/28)+5*mt(U/11,tt/11)):et+=(-Ki[K]-8.4)*Sn(8,42,ot)+Sn(5,20,ot)*mt(U/20,tt/20)*2.4;let Z=0;for(let at of zt.bridges){let Pt=(at[0]+at[1])/2,Ft=(at[1]-at[0])/2;Z=Math.max(Z,1-Sn(Ft-14,Ft+22,Math.abs(rt-Pt)))}if(Z>0){let at=Z*(1-Sn(70,170,gt?ot:0));et=et*(1-at)-10*at}return wt&&!gt&&rt>wt[0]-10&&rt<wt[1]+10&&ot<26&&(et=Math.min(et,-9)),et}:(U,tt)=>{let[K]=ct(U,tt),B=je(U,tt);return(Ki[K]-.32)*(1-Sn(40,170,B))-.1*Sn(0,4,B)};{let U=r?[-770,-480,1410,1030]:[-760,-590,1420,1250],tt=r?11:14,K=Math.ceil(U[2]/tt),B=Math.ceil(U[3]/tt),rt=[],ot=[],gt=[],et=[],Z=[];for(let Bt=0;Bt<=B;Bt++)for(let Yt=0;Yt<=K;Yt++){let te=U[0]+Yt*tt,F=U[1]+Bt*tt,ge=$(te,F);Z.push(ge),rt.push(te,ge,F),ot.push(te,F),gt.push(1,1,1)}for(let Bt=0;Bt<B;Bt++)for(let Yt=0;Yt<K;Yt++){let te=Bt*(K+1)+Yt,F=te+K+1;r&&Math.max(Z[te],Z[te+1],Z[F],Z[F+1])<-7||et.push(te,F,te+1,te+1,F,F+1)}let at=Hn(rt,ot,gt,et);if(at.computeVertexNormals(),r){let Bt=at.attributes.normal,Yt=at.attributes.color;for(let te=0;te<Z.length;te++){let F=1-Bt.getY(te),ge=rt[te*3],se=rt[te*3+2],ce=Sn(.16,.34,F+.12*(mt(ge/14,se/14)-.5)),_t=Sn(2.4,.7,Z[te]+mt(ge/9,se/9)*1.2)*(1-ce);Yt.setXYZ(te,ce,_t,mt(ge/60,se/60))}}let Pt;if(r)Pt=h({map:p.cim,vc:1,r:.95}),Pt.onBeforeCompile=Bt=>{Bt.uniforms.uK={value:p.kaya},Bt.fragmentShader=`uniform sampler2D uK;
`+Bt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 g0=texture2D(map,q/5.).rgb;float gl=dot(g0,vec3(.3,.6,.1))*(.75+4.*texture2D(map,q/61.).g);vec3 gr=mix(vec3(1.55,1.22,.62),vec3(.82,1.02,.46),smoothstep(.25,.75,vColor.b))*gl*1.25;vec3 rk=texture2D(uK,q/13.).rgb*mix(vec3(.92,.85,.76),vec3(.75,.7,.64),texture2D(uK,q/57.).r)*1.15;vec3 sa=vec3(.62,.52,.38)*(.82+.7*texture2D(uK,q/7.).r*.5);float n=texture2D(uK,q/19.).r-.4;vec3 col=mix(gr,sa,smoothstep(.35,.65,vColor.g+n*.5));col=mix(col,rk,smoothstep(.35,.62,vColor.r+n*.6));diffuseColor.rgb*=col;").replace("#include <color_fragment>","")},Pt.customProgramCacheKey=()=>"arazi"+d;else{let Bt=a?p.beton:p.asfalt;Pt=h({map:Bt,r:.93,color:a?"#8f8a80":"#c9c4bc"}),Pt.onBeforeCompile=Yt=>{Yt.fragmentShader=Yt.fragmentShader.replace("#include <map_fragment>",a?"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*(.35+2.*texture2D(map,q/47.).r);vec2 f=abs(fract(q/6.)-.5);c*=1.-.45*step(.49,max(f.x,f.y));c=mix(c,c*vec3(.55,.5,.42),smoothstep(.27,.36,texture2D(map,q/83.+.3).r));diffuseColor.rgb*=c;":"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*1.9*(.55+10.*texture2D(map,q/41.).r);diffuseColor.rgb*=c;")},Pt.customProgramCacheKey=()=>"zemin"+zt.theme+d}let Ft=new ie(at,Pt);if(Ft.receiveShadow=!0,e.add(Ft),!r){let Bt=new ie(new Ue(5200,5200),h({color:a?"#5d5a54":"#4b4743"}));Bt.rotation.x=-Math.PI/2,Bt.position.y=-1.4,e.add(Bt)}}if(!r){let U=[],tt=s?5.6:3.6;for(let B of[1,-1])U.push(wn(rt=>[[y(rt*Ie,B)+B*.8,-.02,0],[y(rt*Ie,B)+B*(.8+tt),-.02,tt]].sort((ot,gt)=>ot[0]-gt[0]),0,le,1));let K=Yi(Gi(256,256,B=>{B.fillStyle="#8b857b",B.fillRect(0,0,256,256);for(let rt=0;rt<4;rt++)for(let ot=0;ot<4;ot++)B.fillStyle=`rgba(${Nt()<.5?"0,0,0":"255,250,240"},${ht(.02,.12)})`,B.fillRect(ot*64,rt*64,64,64);B.strokeStyle="rgba(30,28,25,.75)",B.lineWidth=2;for(let rt=0;rt<=4;rt++)B.beginPath(),B.moveTo(rt*64,0),B.lineTo(rt*64,256),B.moveTo(0,rt*64),B.lineTo(256,rt*64),B.stroke();for(let rt=0;rt<700;rt++)B.fillStyle=Nt()<.6?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)",B.fillRect(Nt()*256,Nt()*256,2,2)}),{rep:1});K.repeat.set(.42,.42),b(U,h({map:K,r:.88,color:s?"#ffffff":"#b9b3a6"}),2)}let vt=[],bt=[],Ct=1;if(!r)for(let U=20;U<Se-10;U+=38){if(Ct=-Ct,V(U))continue;let tt=y(U,Ct),K=Kt(U,tt+Ct*1.5),B=new we(.06,.1,8.2,8);B.translate(K.x,K.y+4.1,K.z),vt.push(B);let rt=Kt(U,tt-Ct*1.1);g(vt,2.8,.09,.09,(K.x+rt.x)/2,K.y+8.15,(K.z+rt.z)/2,K.h),g(vt,.7,.12,.26,rt.x,K.y+8.1,rt.z,K.h),g(bt,.55,.03,.18,rt.x,K.y+8.03,rt.z,K.h),i.lamp&&o.push([rt.x,K.y+7.95,rt.z])}b(vt,h({color:"#4d5255",r:.5,m:.6}),1);{let U=new Xe({color:"#ffdca8"});U.color.multiplyScalar(i.lamp?2.2:.8),b(bt,U,0)}{let U=[],tt=[];for(let B of zt.ramps){let ot=[],gt=[],et=[],Z=[],at=[],Pt=[];for(let te=0;te<=12;te++){let F=B.s+B.l*te/12*.9999,ge=Kt(F,B.d-B.w),se=Kt(F,B.d+B.w),ce=Kh(F,B.d,ge.y)-ge.y+.02;ot.push(ge.x,ge.y+ce,ge.z,se.x,se.y+ce,se.z),gt.push(0,B.l*te/12/4,1,B.l*te/12/4),Z.push(ge.x,ge.y+ce,ge.z,ge.x,ge.y-.1,ge.z,se.x,se.y+ce,se.z,se.x,se.y-.1,se.z);let _t=B.l*te/12/2;if(Pt.push(_t,ce/2,_t,0,_t,ce/2,_t,0),te<12){let De=te*2;et.push(De,De+1,De+2,De+1,De+3,De+2);let Ht=te*4;at.push(Ht,Ht+4,Ht+1,Ht+1,Ht+4,Ht+5,Ht+2,Ht+3,Ht+6,Ht+3,Ht+7,Ht+6)}}let Ft=48;at.push(Ft,Ft+2,Ft+1,Ft+1,Ft+2,Ft+3);let Bt=Hn(ot,gt,null,et);Bt.computeVertexNormals(),U.push(Bt);let Yt=Hn(Z,Pt,null,at);Yt.computeVertexNormals(),tt.push(Yt)}let K=Yi(Gi(512,256,B=>{B.fillStyle="#5b5e60",B.fillRect(0,0,512,256);for(let rt=0;rt<1500;rt++)B.fillStyle=Nt()<.5?"rgba(0,0,0,.14)":"rgba(255,255,255,.08)",B.fillRect(Nt()*512,Nt()*256,ht(2,16),1.5);B.fillStyle="#d9a917",B.fillRect(0,0,34,256),B.fillRect(478,0,34,256),B.fillStyle="#17181a";for(let rt=-1;rt<5;rt++)for(let ot of[0,478])B.beginPath(),B.moveTo(ot,rt*64),B.lineTo(ot+34,rt*64+34),B.lineTo(ot+34,rt*64+66),B.lineTo(ot,rt*64+32),B.fill();B.fillStyle="rgba(225,222,210,.75)",B.beginPath(),B.moveTo(256,210),B.lineTo(330,130),B.lineTo(330,90),B.lineTo(256,168),B.lineTo(182,90),B.lineTo(182,130),B.fill(),B.fillStyle="rgba(15,15,15,.45)",B.fillRect(110,0,34,256),B.fillRect(368,0,34,256)}),{rep:1});b(U,h({map:K,r:.62,m:.35,side:be})),b(tt,h({color:"#4a4d4f",r:.6,m:.5,side:be}))}{let U=[],tt=[[],[],[]],K=new we(.42,.42,1.12,18),B=Yi(Gi(256,128,et=>{et.fillStyle="#a3281d",et.fillRect(0,0,256,128),et.fillStyle="rgba(0,0,0,.35)";for(let Z of[2,42,84,122])et.fillRect(0,Z,256,4);et.fillStyle="#d8b13a",et.fillRect(90,50,70,30),et.fillStyle="#111",et.font="700 22px sans-serif",et.fillText("YAKIT",94,73);for(let Z=0;Z<200;Z++)et.fillStyle="rgba(40,18,8,.22)",et.fillRect(Nt()*256,Nt()*128,ht(2,14),ht(1,5))})),rt=h({map:B,r:.5,m:.3}),ot=Yi(Gi(256,64,et=>{et.fillStyle="#cfcac0",et.fillRect(0,0,256,64),et.fillStyle="#b3352a";for(let Z=0;Z<5;Z++)et.beginPath(),et.moveTo(Z*64,64),et.lineTo(Z*64+32,64),et.lineTo(Z*64+64,0),et.lineTo(Z*64+32,0),et.fill();for(let Z=0;Z<300;Z++)et.fillStyle="rgba(20,18,16,.16)",et.fillRect(Nt()*256,Nt()*64,ht(2,20),ht(1,4))}));zt.solids.forEach((et,Z)=>{let at=Kt(et.s,et.d);if(et.k==="varil"){let Pt=new ci;for(let[Ft,Bt]of[[-.5,0],[.5,.08],[0,.78],[-.05,-.82]]){let Yt=new ie(K,rt);Yt.position.set(Ft,.56,Bt),Yt.rotation.y=Ft*9+Bt*3,Yt.castShadow=n!=="orta",Yt.receiveShadow=!0,Pt.add(Yt)}Pt.position.set(at.x,at.y,at.z),Pt.rotation.y=Z,e.add(Pt),c[Z]=Pt}else if(et.k==="blok"){let Pt=new We(et.w*2,1.05,et.l);Pt.rotateY(at.h),Pt.translate(at.x,at.y+.52,at.z),U.push(Pt),u.push([at.x,at.y+1.35,at.z])}else{let Pt=new We(et.w*2,2.6,et.l);Pt.rotateY(at.h),Pt.translate(at.x,at.y+1.3,at.z),tt[Z%3].push(Pt)}}),b(U,h({map:ot,r:.7})),tt.forEach((et,Z)=>b(et,Zd(h,Z)));let gt=[];for(let et of zt.hazards){let Z=Kt(et.s,et.d);if(et.k==="yag"){let at=new ys(et.r,28),Pt=at.attributes.position;for(let Ft=1;Ft<Pt.count;Ft++){let Bt=.82+.2*Math.sin(Ft*1.7)+.1*Math.sin(Ft*3.1);Pt.setXY(Ft,Pt.getX(Ft)*Bt,Pt.getY(Ft)*Bt)}at.rotateX(-Math.PI/2),at.translate(Z.x,Z.y+.035,Z.z),gt.push(at)}else{let at=[];g(at,2.4,.14,2.4,Z.x,Z.y+.05,Z.z,Z.h),b(at,h({color:"#8a6a1c",r:.6,m:.4}));let Pt=[];for(let Ft=-4;Ft<=4;Ft++)g(Pt,1.9,.18,.08,Z.x+Z.tx*Ft*.22,Z.y+.06,Z.z+Z.tz*Ft*.22,Z.h);b(Pt,h({color:"#1a1816",r:.6,m:.5}))}}if(gt.length){let et=new hi({color:"#070608",roughness:.06,metalness:.4,transparent:!0,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-3}),Z=b(gt,et,2);Z.renderOrder=1}}let ut={scene:e,ticks:l,mesh:b,addBox:g,lamps:o,reds:u,S:h,M:f,th:i,H:$,side:y,inTun:V,adT:z,adUV:X,t:p,q:n,std:d,parked:[]};if(s&&Rv(ut),r&&Cv(ut),a&&Pv(ut),Ev(ut,s),s?Av(ut):Tv(ut,r,a),zt.tunnel){let U=Math.round(D[0]/Ie),tt=Math.round(D[1]/Ie),K=Le[U]+1.7,B=[],rt=0,ot,gt;for(let Pt=0;Pt<=16;Pt++){let Ft=Pt/16*Math.PI,Bt=-Math.cos(Ft)*K,Yt=Math.pow(Math.sin(Ft),.5)*7.6-.2;Pt&&(rt+=Math.hypot(Bt-ot,Yt-gt)),ot=Bt,gt=Yt,B.push([Bt,Yt,rt])}let et=h({map:p.beton,color:"#8f8b82",side:be,r:.8});et.onBeforeCompile=Pt=>{Pt.fragmentShader=Pt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 c=texture2D(map,q/5.).rgb*(.55+.8*texture2D(map,q/23.).r);c*=1.-.35*step(.985,fract(q.y/5.));float ti=step(q.x,3.2)+step("+(rt-3.2).toFixed(2)+",q.x);vec2 f=abs(fract(q*vec2(2.5,2.5))-.5);c=mix(c,vec3(.55,.56,.54)*(1.-.35*step(.46,max(f.x,f.y))),min(ti,1.));diffuseColor.rgb*=c;").replace("#include <emissivemap_fragment>","{float l="+(rt/2).toFixed(2)+";float dd=min(abs(vMapUv.x-l+2.6),abs(vMapUv.x-l-2.6));float on=step(fract(vMapUv.y/6.),.42);totalEmissiveRadiance+=vec3(1.,.86,.66)*(step(dd,.14)*on*5.+diffuseColor.rgb*(.55*exp(-dd*.32)+.16));}")},et.customProgramCacheKey=()=>"tunel"+d;let Z=b([wn(B,U,tt,1)],et,1),at=[];for(let Pt of D){let Ft=Kt(Pt);for(let[Bt,Yt,te,F]of[[9,15,-K-4.4,5.2],[9,15,K+4.4,5.2],[K*2+17.8,5,0,10.2]]){let ge=new We(Bt,Yt,2.4),se=ge.attributes.uv;for(let ce=0;ce<se.count;ce++)se.setXY(ce,se.getX(ce)*Bt/5,se.getY(ce)*Yt/5);ge.translate(-te,F,0),ge.rotateY(Ft.h),ge.translate(Ft.x,Ft.y,Ft.z),at.push(ge)}}b(at,h({map:p.beton,color:"#a39c90"}))}{let U=Yi(Gi(128,128,B=>{B.fillStyle="#16181b",B.fillRect(0,0,128,128),B.fillStyle="#e9e6dd",B.beginPath(),B.moveTo(30,14),B.lineTo(66,14),B.lineTo(104,64),B.lineTo(66,114),B.lineTo(30,114),B.lineTo(68,64),B.fill()})),tt=[],K=[];for(let B=0;B<Se;B+=12){let rt=Pi[qe(B)];if(Math.abs(rt)<.0135||V(B))continue;let ot=rt>0?-1:1,gt=Kt(B,y(B,ot)+ot*.95),et=new Ue(1.15,1.15);if(rt<0){let Z=et.attributes.uv;for(let at=0;at<4;at++)Z.setX(at,1-Z.getX(at))}et.rotateY(gt.h+Math.PI-ot*-.85),et.translate(gt.x,gt.y+2.55,gt.z),tt.push(et),g(K,.07,2.6,.07,gt.x+gt.tx*.05,gt.y+1.2,gt.z+gt.tz*.05)}b(tt,h({map:U,side:be,r:.6})),b(K,h({color:"#666a6c"}))}if(zt.alt){let U=Math.floor(zt.alt.a/Ie);for(;!Ol(U);)U++;let tt=Math.sign(zt.alt.o),K=U*Ie+3,B=Kt(K,tt*(Le[U%le]+.7)),rt=Yi(Gi(512,256,Z=>{Z.fillStyle="#1f5a3c",Z.fillRect(0,0,512,256),Z.strokeStyle="#e8ece6",Z.lineWidth=8,Z.strokeRect(10,10,492,236),Z.fillStyle="#eef0ea";for(let at of[0,1])Z.save(),Z.translate(at?512:0,0),at&&Z.scale(-1,1),Z.beginPath(),Z.moveTo(40,128),Z.lineTo(130,44),Z.lineTo(130,92),Z.lineTo(218,92),Z.lineTo(218,164),Z.lineTo(130,164),Z.lineTo(130,212),Z.fill(),Z.restore()})),ot=new Ue(4.2,2.1);ot.rotateY(B.h+Math.PI),ot.translate(B.x,B.y+3.3,B.z),b([ot],h({map:rt,side:be,r:.6}));let gt=[];for(let Z of[-1.4,1.4])g(gt,.12,3.4,.12,B.x-B.tz*Z,B.y+1.6,B.z+B.tx*Z);let et=[];for(let Z=0;Z<5;Z++){let at=Kt(K-2.2-Z*.9,tt*(Le[U%le]+.35)),Pt=new we(.42,.42,1,14);Pt.translate(at.x,at.y+.5,at.z),et.push(Pt)}b(gt,h({color:"#6d7072"})),b(et,h({color:"#c9a21d",r:.85})),u.push([B.x,B.y+4.6,B.z])}{let U=Le[0]+.2,tt=Kt(0),K=[],B=(Z,at,Pt,Ft,Bt,Yt,te)=>{let F=new We(at,Pt,Ft);return F.translate(-Bt,Yt,te),F.rotateY(tt.h),F.translate(tt.x,tt.y,tt.z),Z.push(F),F};for(let Z of[1,-1])for(let at of[-.45,.45])for(let Pt of[-.45,.45])B(K,.11,9.4,.11,Z*(U+1.5)+at,4.4,Pt);for(let Z=0;Z<9;Z+=1)for(let at of[1,-1])B(K,.95,.07,.07,at*(U+1.5),Z,.45),B(K,.95,.07,.07,at*(U+1.5),Z,-.45),B(K,.07,.07,.95,at*(U+1.5)+.45,Z+.5,0),B(K,.07,.07,.95,at*(U+1.5)-.45,Z+.5,0);for(let Z of[7,9.2])for(let at of[-.45,.45])B(K,U*2+4,.11,.11,0,Z,at);for(let Z=-U;Z<=U;Z+=1.1)B(K,.07,2.2,.07,Z,8.1,-.45),B(K,.07,2.2,.07,Z,8.1,.45);b(K,h({color:"#33373a",r:.45,m:.7}));let rt=Yi(Gi(2048,192,(Z,at,Pt)=>{Z.fillStyle="#e7e5df",Z.fillRect(0,0,at,Pt),Z.fillStyle="#15171a";for(let Ft=0;Ft<3;Ft++)for(let Bt=0;Bt<6;Bt++)(Bt+Ft)%2&&(Z.fillRect(Bt*64,Ft*64,64,64),Z.fillRect(at-384+Bt*64,Ft*64,64,64));Z.font='900 150px "Barlow Condensed","Arial Narrow",sans-serif',Z.textAlign="center",Z.textBaseline="middle",Z.fillText(zt.name.toUpperCase(),at/2,Pt/2+8,1150)}));for(let Z of[-.52,.52]){let at=new Ue(U*2+3,2.05);Z<0&&at.rotateY(Math.PI),at.translate(0,8.1,Z),at.rotateY(tt.h),at.translate(tt.x,tt.y,tt.z),b([at],h({map:rt,r:.7}))}let ot=Yi(Gi(512,64,Z=>{for(let at=0;at<4;at++)for(let Pt=0;Pt<32;Pt++)Z.fillStyle=(Pt+at)%2?"#d9d7d0":"#17181a",Z.fillRect(Pt*16,at*16,16,16)})),gt=new Ue(U*2,2);gt.rotateX(-Math.PI/2),gt.rotateY(tt.h),gt.translate(tt.x,tt.y+.03,tt.z);let et=h({map:ot,r:.75});et.polygonOffset=!0,et.polygonOffsetFactor=-1,b([gt],et,2)}return{g:e,lamps:o,reds:u,sky:_,barrels:c,th:i,parked:ut.parked,tick:U=>{for(let tt of l)tt(U)}}}var Sv=["#7d3a2c","#345a78","#5d6b52","#8a7a4c","#6b6e70"],Zd=(n,t)=>n({map:Yi(Gi(512,256,(e,i,s)=>{e.fillStyle=Sv[t%5],e.fillRect(0,0,i,s);for(let r=0;r<40;r++){let a=e.createLinearGradient(r*12.8,0,r*12.8+12.8,0);a.addColorStop(0,"rgba(0,0,0,.34)"),a.addColorStop(.3,"rgba(255,255,255,.12)"),a.addColorStop(.55,"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,.3)"),e.fillStyle=a,e.fillRect(r*12.8,10,12.8,s-20)}e.fillStyle="rgba(0,0,0,.4)",e.fillRect(0,0,i,8),e.fillRect(0,s-8,i,8),e.fillStyle="rgba(235,232,222,.7)",e.font='700 54px "Barlow Condensed","Arial Narrow",sans-serif',e.fillText(["ANKA L\u0130NE","POYRAZ","LODOS","MARTI","KARGO 9"][t%5],110,120);for(let r=0;r<170;r++)e.fillStyle=`rgba(${Nt()<.6?"74,38,18":"20,18,16"},${ht(.08,.35)})`,e.fillRect(Nt()*i,Nt()*s,ht(2,9),ht(3,60))})),r:.72,m:.2}),Qh=(n,t,e,i)=>(n.onBeforeCompile=s=>{s.uniforms.uT=i,s.vertexShader=`uniform float uT;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float rp=instanceMatrix[3].x*.31+instanceMatrix[3].z*.27;transformed.x+=sin(uT*1.7+rp+position.y*.6)*`+e.toFixed(3)+"*position.y;transformed.z+=cos(uT*1.3+rp*1.4)*"+(e*.7).toFixed(3)+`*position.y;
#endif`),s.fragmentShader=s.fragmentShader.replace("#include <alphatest_fragment>","{vec2 a=dFdx(vMapUv)*"+t+".,b=dFdy(vMapUv)*"+t+`.;float l=max(0.,.5*log2(max(dot(a,a),dot(b,b))));diffuseColor.a*=1.+l*.34;}
#include <alphatest_fragment>`)},n.customProgramCacheKey=()=>"yaprak"+t+e,n);function $h(n,t,e,i,s,r){let a={};for(let u of i){let c=Math.floor(u[0]/150)+"_"+Math.floor(u[2]/150);(a[c]=a[c]||[]).push(u)}let l=new Pe,o=new Dt;for(let u in a){let c=a[u],f=new yi(t,e,c.length);c.forEach((h,d)=>{l.position.set(h[0],h[1],h[2]),l.rotation.set(0,h[4]===void 0?Nt()*6.28:h[4],0);let p=h[3]||1;l.scale.set(p*ht(.88,1.12),p*ht(.8,1.25),p*ht(.88,1.12)),l.updateMatrix(),f.setMatrixAt(d,l.matrix),s&&f.setColorAt(d,s(o,h))}),f.castShadow=!!r,f.receiveShadow=!0,f.computeBoundingSphere(),n.scene.add(f)}}var wv=()=>{let n=Gi(256,128,(s,r,a)=>{for(let l=0;l<120;l++){let o=ht(18,r-18),u=ht(.35,1)*a*.95,c=(o-r/2)*.22+ht(-22,22),f=ht(95,190)|0;s.strokeStyle=`rgb(${f},${f*1.02|0},${f*.72|0})`,s.lineWidth=ht(1.6,3.8),s.lineCap="round",s.beginPath(),s.moveTo(o,a+4),s.quadraticCurveTo(o+c*.2,a-u*.6,o+c,a-u),s.stroke()}}),t=n.getContext("2d").getImageData(0,0,256,128).data,e=new Uint8Array(t.length);for(let s=0;s<128;s++)for(let r=0;r<256;r++){let a=(s*256+r)*4,l=((127-s)*256+r)*4,o=t[a+3]>40;e[l]=o?t[a]:140,e[l+1]=o?t[a+1]:143,e[l+2]=o?t[a+2]:100,e[l+3]=t[a+3]}let i=new vs(e,256,128);return i.colorSpace=ri,i.magFilter=$e,i.minFilter=Gn,i.generateMipmaps=!0,i.needsUpdate=!0,i};function Tv(n,t,e){let{S:i,H:s,side:r,inTun:a,t:l,ticks:o,q:u,std:c}=n,f={value:0},h=p=>(zt.bridges||[]).some(b=>p>b[0]-8&&p<b[1]+8),d=u==="yuksek"?1:u==="orta"?.6:.3;o.push(p=>f.value=p);{let p=[];for(let y=0;y<3;y++){let _=new Ue(1.25,.62);_.translate(0,.27,0),_.rotateY(y*1.05);let S=_.attributes.normal;for(let M=0;M<4;M++)S.setXYZ(M,0,1,0);p.push(_)}let b=Vn(p),g=Qh(i({map:wv(),at:.42,side:be,r:.95}),256,.09,f),m=[],x=(t?7600:1500)*d;for(let y=0;y<x*3&&m.length<x;y++){let _=Nt()*Se,S=Nt()<.5?1:-1;if(h(_)||a(_))continue;let M=t?1.5+Math.pow(Nt(),1.5)*46:.55+Nt()*(Nt()<.6?.5:7),v=Kt(_,r(_,S)+S*M);if(je(v.x,v.z)<(t?1.2:.35))continue;let w=s(v.x,v.z);w<1||w>60||m.push([v.x,w-.06,v.z,t?ht(1,1.9)+M*.022:ht(.5,1.1)])}$h(n,b,g,m,y=>t?y.setHSL(ht(.14,.23),ht(.38,.6),ht(.6,.86)):y.setHSL(ht(.1,.16),ht(.2,.38),ht(.34,.5)))}if(t){{let p=[];for(let y=0;y<15;y++){let _=.7+y*.5,S=1.25*Math.sin(Math.min(1,.32+(1-y/15)*.85)*Math.PI*.62)+.25,M=new Ue(S,1.35);M.rotateZ(ht(-.2,.2)),M.translate(0,0,S*.12),M.rotateY(y*2.4),M.translate(0,_,0);let v=M.attributes.normal,w=M.attributes.position;for(let R=0;R<4;R++){let E=new H(w.getX(R),.25,w.getZ(R)).normalize();v.setXYZ(R,E.x,E.y,E.z)}p.push(M)}let b=Vn(p),g=Qh(i({map:l.yaprak,at:.36,side:be,r:.9}),512,.006,f),m=[],x=430*Math.max(.5,d);for(let y=0;y<6e3&&m.length<x;y++){let _=Nt()*Se;if(h(_))continue;let S=Nt()<.8?1:-1,M=Nt()<.45?ht(4.5,9):ht(9,95),v=Kt(_,r(_,S)+S*M),w=s(v.x,v.z);if(je(v.x,v.z)<3.6||w<2||w>62)continue;let R=1+(Nt()*4|0);for(let E=0;E<R;E++){let L=v.x+v.tx*E*2.2,I=v.z+v.tz*E*2.2;je(L,I)>3.4&&m.push([L,s(L,I)-.3,I,ht(.85,1.5)])}}$h(n,b,g,m,y=>y.setHSL(ht(.23,.29),ht(.26,.4),ht(.52,.7)),u==="yuksek")}{let p=new ir(1,1),b=p.attributes.position;for(let m=0;m<b.count;m++){let x=.78+.36*Math.abs(Math.sin(b.getX(m)*5.1+b.getY(m)*3.7+b.getZ(m)*4.3));b.setXYZ(m,b.getX(m)*x*1.2,b.getY(m)*x*.7,b.getZ(m)*x)}p.computeVertexNormals();let g=[];for(let m=0;m<1400&&g.length<420*Math.max(.4,d);m++){let x=Nt()*Se;if(h(x))continue;let y=Nt()<.6?1:-1,_=Kt(x,r(x,y)+y*(2.2+Math.pow(Nt(),1.6)*50)),S=s(_.x,_.z);je(_.x,_.z)<2||S<.8||g.push([_.x,S-.05,_.z,Math.pow(Nt(),2.4)*1.7+.18])}$h(n,p,i({map:l.kaya,color:"#d9cfbf",r:.95}),g,m=>m.setScalar(ht(.75,1.1)))}}}function Av(n){let{S:t,side:e,inTun:i,mesh:s,addBox:r,lamps:a}=n,l=[],o=[],u=[[.62,.05,.05],[.75,.72,.66],[.06,.18,.4],[.72,.42,.05],[.08,.3,.16]];for(let h=95;h<Se-40;h+=118){if(i(h-8)||i(h+8)||Math.abs(Pi[qe(h)])>.012)continue;let d=Kt(h,e(h,1)+1.7),p=Kt(h+10,e(h+10,-1)-1.7),b=30,g=null;for(let m=0;m<=b;m++){let x=m/b,y=d.x+(p.x-d.x)*x,_=d.z+(p.z-d.z)*x,S=d.y+(p.y-d.y)*x+9.6-Math.sin(x*Math.PI)*1.9;if(g){let M=Math.hypot(y-g[0],_-g[2]),v=Math.atan2(y-g[0],_-g[2]),w=new We(.025,.025,Math.hypot(M,S-g[1]));w.rotateX(-Math.atan2(S-g[1],M)),w.rotateY(v),w.translate((y+g[0])/2,(S+g[1])/2,(_+g[2])/2),o.push(w);let R=new Re,E=(y-g[0])/M,L=(_-g[2])/M,I=(y+g[0])/2,C=(_+g[2])/2,N=(S+g[1])/2,z=u[m%5];R.setAttribute("position",new re([I-E*.26,N,C-L*.26,I+E*.26,N,C+L*.26,I+ht(-.05,.05),N-.72,C+ht(-.05,.05)],3)),R.setAttribute("normal",new re([-L,.35,E,-L,.35,E,-L,.35,E],3)),R.setAttribute("color",new re([...z,...z,...z],3)),l.push(R)}g=[y,S,_]}for(let[m]of[[d],[p]])r(o,.13,9.8,.13,m.x,m.y+4.8,m.z)}if(l.length){let h=new ie(Vn(l),t({vc:1,side:be,r:.8}));n.scene.add(h);for(let d of o)d.deleteAttribute("uv");s(o.map(d=>d.index?d.toNonIndexed():d),t({color:"#3b3f43",r:.6,m:.3}),0)}let c=[],f=[];for(let h=104;h<Se;h+=208)if(!(i(h)||Math.abs(Pi[qe(h)])>.01))for(let d of[1,-1]){let p=Kt(h-d*3.4,e(h,d)+d*1.25);r(c,.14,4.6,.14,p.x,p.y+2.3,p.z),r(c,.34,1.05,.3,p.x,p.y+4.4,p.z,p.h);let b=Kt(h-d*3.4-.2,e(h,d)+d*1.25);f.push([b.x,p.y+4.4,b.z])}s(c,t({color:"#24272a",r:.55,m:.3}));for(let h of f)a.push([h[0],h[1]-.3,h[2],.45])}function Ev(n,t){let{scene:e,side:i,inTun:s,H:r,ticks:a}=n;if(n.q==="dusuk")return;let l=m=>(zt.bridges||[]).some(x=>m>x[0]-8&&m<x[1]+8),o=[],u=[[-62,74]];for(let m of zt.ramps)m.alt||u.push([m.s+14,m.s+58]);for(let m=0;m<Se;m+=30)Math.abs(Pi[qe(m)])>.013&&Math.abs(Pi[qe(m+22)])>.013&&u.push([m-6,m+24]);for(let[m,x]of u)for(let y=m;y<x;y+=.62)for(let _ of[1,-1]){let S=(y%Se+Se)%Se;if(s(S)||l(S)||Nt()<(m<0?.18:.55))continue;let M=Kt(S+ht(-.2,.2),i(S,_)+_*(t?ht(1.15,2.7):ht(1.7,3.6)));if(je(M.x,M.z)<(t?.9:1.4))continue;let v=t?M.y-.02:r(M.x,M.z);Math.abs(v-M.y)>3||o.push([M.x,v,M.z,Math.atan2(-_*-M.tz,-_*M.tx)])}let c=n.q==="yuksek"?560:260;for(;o.length>c;)o.splice(Nt()*o.length|0,1);if(!o.length)return;let f=m=>{let x=[],y=(v,w)=>{let R=v.attributes.position.count,E=new Float32Array(R*3);for(let L=0;L<R;L++)E.set(w,L*3);v.setAttribute("color",new Ne(E,3)),v.deleteAttribute("uv"),x.push(v.index?v.toNonIndexed():v)},_=[.045,.055,.085],S=[.5,.31,.21],M=[1,1,1];for(let v of[-.09,.09])y(new we(.075,.06,.86,6).translate(v,.43,0),_);y(new we(.2,.155,.6,8).scale(1,1,.62).translate(0,1.14,0),M),y(new vn(.112,8,6).scale(.92,1.15,1).translate(0,1.6,0),S),y(new vn(.12,8,5,0,6.3,0,1.5).translate(0,1.63,-.015),m?[.03,.022,.016]:[.12,.07,.035]);for(let v of[-1,1]){let w=m===2||m===1&&v>0,R=new we(.045,.04,.58,5).translate(0,-.29,0);R.rotateX(w?-2.75:-.12),R.rotateZ(v*(w?-.28:.12)),R.translate(v*.22,1.38,0),y(R,w?S:M)}return Vn(x)},h={value:0},d=n.S({vc:1,r:.9});d.onBeforeCompile=m=>{m.uniforms.uT=h,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3;transformed.y+=max(0.,sin(uT*(5.+fract(ph)*3.)+ph))*.13*step(.45,fract(ph*.37));transformed.x+=sin(uT*2.1+ph)*.03*position.y;`)},d.customProgramCacheKey=()=>"seyirci",a.push(m=>h.value=m);let p=["#b23a2e","#2f5d8a","#e2ddd2","#2b2d31","#d0a13a","#4a7a52","#8b8f94","#7a3f5e","#c96f33","#dfe5ea"],b=new Dt,g=new Pe;for(let m of[0,1,2]){let x=o.filter((_,S)=>S%3===m);if(!x.length)continue;let y=new yi(f(m),d,x.length);x.forEach((_,S)=>{g.position.set(_[0],_[1],_[2]),g.rotation.set(0,_[3]+ht(-.5,.5),0),g.scale.setScalar(ht(.9,1.08)),g.updateMatrix(),y.setMatrixAt(S,g.matrix),y.setColorAt(S,b.set(p[Nt()*p.length|0]).multiplyScalar(ht(.75,1.05)))}),y.castShadow=n.q==="yuksek",y.receiveShadow=!0,y.computeBoundingSphere(),e.add(y)}}function iu(n,t,e=1){let{S:i,t:s,scene:r}=n;if(!t.length)return;let a=[],l=[];{let b=new we(.07,.17,3.6,7);b.translate(0,1.8,0),a.push(b);for(let g=0;g<4;g++){let m=new we(.03,.07,1.9,5);m.translate(0,.95,0),m.rotateZ(.55),m.rotateY(g*1.7),m.translate(0,2.9,0),a.push(m)}for(let g=0;g<17;g++){let m=g*2.4,x=g/16,y=3.1+x*3.3,_=1.65*Math.sin(Math.min(1,.28+x*.8)*Math.PI)**.8*(g%3?1:.35),S=2.5+Nt()*.9,M=new Ue(S,S);M.rotateZ(Nt()*6),M.rotateX(ht(-.9,.5)),M.rotateY(m+ht(-.6,.6));let v=Math.cos(m)*_,w=Math.sin(m)*_;M.translate(v,y,w);let R=M.attributes.normal,E=M.attributes.position;for(let L=0;L<4;L++){let I=new H(E.getX(L),E.getY(L)-4.2,E.getZ(L)).normalize();R.setXYZ(L,I.x,I.y*.8+.3,I.z)}l.push(M)}}let o={value:0};n.ticks.push(b=>o.value=b);let u=Qh(i({map:s.yaprak,at:.42,side:be,r:.85}),512,.008,o),c=(b,g,m)=>{let x=new yi(Vn(b.map(y=>y.index?y.toNonIndexed():y)),g,t.length);return x.castShadow=m&&n.q!=="orta",x.receiveShadow=!0,x.frustumCulled=!1,r.add(x),x},f=c(a,i({color:"#5b4a3a"}),!0),h=c(l,u,!0),d=new Pe,p=new Dt;t.forEach((b,g)=>{d.position.set(b[0],b[1],b[2]),d.rotation.set(0,Nt()*6.3,0),d.scale.setScalar(ht(.8,1.3)*e*(b[3]||1)),d.updateMatrix(),f.setMatrixAt(g,d.matrix),h.setMatrixAt(g,d.matrix),p.setHSL(ht(.14,.24),ht(.25,.5),ht(.75,.95)).multiplyScalar(1.2),h.setColorAt(g,p)})}function nu(n){let t=[[],[],[],[],[],[]],e=[],i=[],s=[],r=[],a=[["#ffffff","#e6d2c4","#d9c0b2"],["#ffffff","#efe6d6","#ddd6c9"],["#ffffff","#cfd8dc","#e2d8c8"],["#ffffff","#e5ddd0","#cfd0cf"],["#ffffff","#f0d7b4","#e8c9b4","#d7dcc8","#f3e6cf"],["#ffffff","#d8d2c4","#c4ccd0"]],l=new Dt,o=(f,h,d,p,b,g,m,x,y,_,S)=>{let M=Math.hypot(d[0]-h[0],d[1]-h[1]),v=[(d[1]-h[1])/M,0,-(d[0]-h[0])/M],w=Math.max(1,Math.round(M/g*8))/8,R=(b-p)/m,E=[];for(let I=0;I<4;I++)E.push(-v[0],0,-v[2]);let L=[];for(let I of[S,S,1,1])L.push(_.r*I,_.g*I,_.b*I);f.push(Hn([h[0],p,h[1],d[0],p,d[1],d[0],b,d[1],h[0],b,h[1]],[x,y,x+w,y,x+w,y+R,x,y+R],L,[0,1,2,0,2,3],E))};return{put:(f,h,d,p,b,g,m,x={})=>{let y=x.y===void 0?n.H(f,h):x.y,_=Math.cos(g),S=Math.sin(g),M=(C,N)=>[f+C*_+N*S,h-C*S+N*_],v=[M(-d/2,p/2),M(d/2,p/2),M(d/2,-p/2),M(-d/2,-p/2)],w=a[m];l.set(w[Nt()*w.length|0]).multiplyScalar(ht(.86,1.05));let R=x.shop?4.6:0,E=(Nt()*8|0)/8,L=(Nt()*8|0)/8;b=m===5?b:Math.max(1,Math.round((b-R)/3.2))*3.2+R;for(let C=0;C<4;C++){let N=v[C],z=v[(C+1)%4];if(x.shop){o(e,N,z,y-3,y+R,48,R+3,E,-3/(R+3)*1.65,new Dt(1,1,1),.9);let W=e[e.length-1],D=W.attributes.uv,V=Math.hypot(z[0]-N[0],z[1]-N[1]),G=Math.max(1,Math.round(V/6))/8,X=-3/R;D.setXY(0,E,X),D.setXY(1,E+G,X),D.setXY(2,E+G,.995),D.setXY(3,E,.995)}o(t[m],N,z,y+R-(x.shop?0:3),y+b,25.6,25.6,E,L-(x.shop?0:3/25.6),l,x.shop?.85:.6)}let I=(C,N,z,W,D)=>{let V=new We(C,N,z);V.rotateY(g),V.translate(f,W,h),D.push(V)};if(x.roof){let C=new Fn(.7071,1,4);return C.rotateY(Math.PI/4),C.scale(d+1.2,x.roof,p+1.2),C.rotateY(g),C.translate(f,y+b+x.roof/2,h),s.push(C),y+b}if(I(d+.7,.55,p+.7,y+b-.1,i),x.shop&&I(d+.5,.35,p+.5,y+R,i),I(d-.3,.2,p-.3,y+b+.1,r),x.rich){I(d+.08,.9,.3,y+b+.5,[]);for(let[C,N,z,W]of[[0,p/2-.15,d,.3],[0,-p/2+.15,d,.3],[d/2-.15,0,.3,p],[-d/2+.15,0,.3,p]]){let D=M(C,N),V=new We(z,1,W);V.rotateY(g),V.translate(D[0],y+b+.6,D[1]),i.push(V)}for(let C=0;C<3;C++){let N=M(ht(-d*.3,d*.3),ht(-p*.3,p*.3)),z=new We(ht(1.5,4),ht(1.2,3),ht(1.5,3.5));z.rotateY(g),z.translate(N[0],y+b+1.2,N[1]),r.push(z)}}return y+b},flush:()=>{let{mesh:f,M:h,S:d,t:p}=n;if(t.forEach((b,g)=>f(b,h.facade("c"+g))),e.length){let b=n.std?h.facade("dukkan"):d({map:p.dukkan});n.std&&(b.normalMap=h.hi?p.dukkan_n:null),f(e,b)}f(i,d({map:p.beton,color:"#cfc6b6",r:.85})),f(r,d({color:"#77767a",r:.8})),f(s,d({color:"#a4583c",r:.85}))}}}function Rv(n){let{side:t,inTun:e,H:i,mesh:s,S:r,adT:a,adUV:l,addBox:o}=n,{put:u,flush:c}=nu(n),f=[],h=(g,m,x,y,_)=>{let S=Math.cos(_),M=Math.sin(_);for(let[w,R]of[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]){let E=w*x/2,L=R*y/2;if(je(g+E*S+L*M,m-E*M+L*S)<6)return!0}let v=Math.min(x,y)/2;return f.some(w=>{let R=Math.hypot(w[0]-g,w[1]-m);return R<(w[2]+Math.min(x,y))*.52||R<(Math.max(x,y)+w[3])*.36})};for(let g of[1,-1]){let m=6;for(;m<Se-6;){let x=ht(15,30),y=ht(14,22),_=m+x/2;if(zt.tunnel&&_>zt.tunnel[0]-4-x/2&&_<zt.tunnel[1]+4+x/2){m+=8;continue}let S=Pi[qe(_)],M=Kt(_,t(_,g)+g*(6.9+y/2));if(h(M.x,M.z,x*.96,y,M.h+Math.PI/2*0))m+=9;else{let v=Nt()<.2?ht(34,62):ht(15,32),w=v>33?Nt()<.6?2:3:[0,1,0,1,3,4][Nt()*6|0],R=u(M.x,M.z,x-.6,y,v,M.h+Math.PI/2,w,{shop:1,rich:1});if(f.push([M.x,M.z,Math.min(x,y),Math.max(x,y)]),Nt()<.13&&v<30){let E=l(new Ue(10,5),Nt()*8|0),L=Kt(_,t(_,g)+g*6.6);E.rotateY(M.h+(g>0?1:-1)*Math.PI/2),E.translate(L.x,i(M.x,M.z)+11,L.z),n.bill=n.bill||[],n.bill.push(E)}m+=x+ht(0,1.4)}}}for(let g=-690;g<=640;g+=30)for(let m=-540;m<=620;m+=30){let x=g+ht(-6,6),y=m+ht(-6,6),_=ht(17,27),S=ht(17,27),M=je(x,y);if(h(x,y,_,S,0)||Nt()<.06)continue;let v=M<90?ht(16,40):ht(24,78)*(Nt()<.15?1.6:1);u(x,y,_,S,v,0,v>48?Nt()<.7?2:3:Nt()*5|0,{rich:M<90}),f.push([x,y,Math.min(_,S),Math.max(_,S)])}for(let g=0;g<70;g++){let m=g/70*6.283+ht(-.03,.03),x=ht(800,1080);u(Math.cos(m)*x*1.05,Math.sin(m)*x+30,ht(36,64),ht(36,64),ht(60,190),ht(0,1.5),Nt()<.6?2:3,{y:-2})}c(),n.bill&&s(n.bill,r({map:a,side:be,r:.55}));let d=[];for(let g=9;g<Se;g+=13.5)for(let m of[1,-1]){if(e(g)||Nt()<.25)continue;let x=Kt(g+ht(-2,2),t(g,m)+m*2.6);je(x.x,x.z)>1.9&&d.push([x.x,x.y-.05,x.z,.92])}iu(n,d);for(let g=16;g<Se;g+=7.2)for(let m of[1,-1]){if(n.q==="dusuk"||e(g)||Nt()<.45||Math.abs(Pi[qe(g)])>.02)continue;let x=Kt(g,t(g,m)+m*4.85);je(x.x,x.z)<3.7||n.parked.push([x.x,x.y-.02,x.z,x.h+(m>0?0:Math.PI),Nt()*8|0,Nt()*6|0])}let p=[],b=[];for(let g=24;g<Se;g+=31)for(let m of[1,-1]){if(e(g))continue;let x=Kt(g,t(g,m)+m*1.9);if(!(je(x.x,x.z)<1.4))if(Nt()<.5){let y=new we(.27,.24,.9,10);y.translate(x.x,x.y+.45,x.z),p.push(y)}else o(b,.45,.07,1.7,x.x,x.y+.46,x.z,x.h),o(p,.4,.44,.07,x.x+x.tx*.7,x.y+.22,x.z+x.tz*.7,x.h),o(p,.4,.44,.07,x.x-x.tx*.7,x.y+.22,x.z-x.tz*.7,x.h)}s(p,r({color:"#3a4442",r:.6,m:.4}),1),s(b,r({color:"#7a5a3c"}),1)}function Cv(n){let{mesh:t,S:e,H:i,side:s,t:r,ticks:a,scene:l,addBox:o,th:u,reds:c,adT:f,adUV:h}=n,{put:d,flush:p}=nu(n),b=D=>zt.bridges.some(V=>D>V[0]-6&&D<V[1]+6),g=new H(...u.sun[0]).normalize(),m=new _e({uniforms:{t:{value:0},sd:{value:g},sk:{value:l.children[0].material.uniforms.t.value},fc:{value:new Dt(u.fog)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t;uniform vec3 sd,fc;uniform sampler2D sk;varying vec3 w;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float wv(vec2 p){float a=0.,k=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){a+=k*ns(p+t*vec2(.35,.22)*(1.+float(i)*.4));p=r*p*1.9;k*=.52;}return a;}
  vec3 sky(vec3 n){return textureLod(sk,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,.005,1.))/3.14159265+.5),0.).rgb;}
  void main(){vec3 v=normalize(w-cameraPosition);float d=length(w-cameraPosition);float e=.6;vec2 p=w.xz*.21;float a=wv(p),b=wv(p+vec2(e*.21,0.)),c=wv(p+vec2(0.,e*.21));float s=1.5*exp(-d*.0022)+.22;vec3 n=normalize(vec3((a-b)*s,1.*e*.5,(a-c)*s));vec3 r=reflect(v,n);r.y=abs(r.y);float f=.02+.98*pow(1.-max(dot(-v,n),0.),5.);vec3 deep=mix(vec3(.008,.06,.095),vec3(.015,.16,.19),smoothstep(.35,.75,a));vec3 col=mix(deep,sky(r),f);col+=vec3(1.,.93,.8)*pow(max(dot(r,sd),0.),420.)*9.;float fo=smoothstep(.72,.86,a+.1*ns(w.xz*1.4));col=mix(col,vec3(.8),fo*.4*exp(-d*.004));col=mix(col,fc,1.-exp(-d*d*.00000055));gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),x=new ie(new Ue(4200,4200),m);x.rotation.x=-Math.PI/2,x.position.y=-2.4,l.add(x),a.push(D=>{m.uniforms.t.value=D});let y=[],_=[];{let D=0;for(let G=0;G<7;G++){let X=new we(.13-.006*G,.155-.006*G,1.25,9);X.rotateZ(-.03*G),X.translate(D,G*1.2+.6,0),D+=.035*G,y.push(X)}let V=[D,8.35];for(let G=0;G<17;G++){let X=G*2.4,ct=.55-.075*(G*.75),mt=[],wt=[],$=[],vt=6;for(let ut=0;ut<=vt;ut++){let U=ut/vt,tt=U*3.7,K=Math.sin(ct)*tt-U*U*2*(1+G*.03),B=.72;for(let rt of[-1,0,1])mt.push(V[0]+Math.cos(X)*tt*Math.cos(ct)-Math.sin(X)*B*rt,V[1]+K-Math.abs(rt)*.22,Math.sin(X)*tt*Math.cos(ct)+Math.cos(X)*B*rt),wt.push(U*.985+.01,.5+rt*.49);if(ut<vt)for(let rt of[0,1]){let ot=ut*3+rt;$.push(ot,ot+1,ot+3,ot+1,ot+4,ot+3)}}let bt=Hn(mt,wt,null,$);bt.computeVertexNormals();let Ct=bt.attributes.normal;for(let ut=0;ut<Ct.count;ut++)Ct.setY(ut,Math.abs(Ct.getY(ut))+.4);_.push(bt)}}let S=[];for(let D=12;D<Se&&S.length<230;D+=ht(6,13)){if(b(D))continue;let V=Nt()<.6?-1:1,G=Kt(D,s(D,V)+V*ht(2.6,9));if(je(G.x,G.z)<2)continue;let X=i(G.x,G.z);X<-.5||S.push([G.x,X-.1,G.z])}let M=(D,V)=>{let G=new yi(Vn(D.map(X=>X.index?X.toNonIndexed():X)),V,S.length);return G.castShadow=n.q!=="orta",G.receiveShadow=!0,G.frustumCulled=!1,l.add(G),G},v=M(y,e({color:"#8d7a62",r:.95})),w=M(_,e({map:r.palmiye,at:.4,side:be,r:.7})),R=new Pe;S.forEach((D,V)=>{R.position.set(...D),R.rotation.set(ht(-.07,.07),Nt()*6.3,ht(-.07,.07)),R.scale.setScalar(ht(.8,1.25)),R.updateMatrix(),v.setMatrixAt(V,R.matrix),w.setMatrixAt(V,R.matrix)});let E=[];for(let D=0;D<5200&&E.length<620;D++){let V=Nt()*Se;if(b(V))continue;let G=Kt(V,L(V)+ht(3,85)),X=i(G.x,G.z);je(G.x,G.z)<3.2||X<1.5||X>58||E.push([G.x,X-1.2,G.z,ht(.55,1.15)])}function L(D){return s(D,1)}iu(n,E,.95);let I=[],C=0;for(let D=0;D<4200&&C<165;D++){let V=Nt()*Se;if(b(V))continue;let G=Kt(V,s(V,1)+ht(13,88)),X=ht(8,14),ct=ht(8,12);if(je(G.x,G.z)<11||I.some(wt=>Math.hypot(wt[0]-G.x,wt[1]-G.z)<13))continue;let mt=i(G.x,G.z);mt>50||(C++,I.push([G.x,G.z]),d(G.x,G.z,X,ct,Nt()<.6?6.4:9.6,G.h+Math.PI/2+ht(-.2,.2),4,Nt()<.72?{y:mt-1.2,roof:ht(1.8,2.8)}:{y:mt-1.2,rich:1}))}p();let N=[],z=[],W=[];for(let D of zt.bridges){for(let X=D[0]+10;X<D[1];X+=34){let ct=Kt(X,0),mt=Le[qe(X)];o(N,mt*1.7,1.6,2.6,ct.x,ct.y-1.5,ct.z,ct.h,5);for(let wt of[-.55,.55]){let $=Kt(X,wt*mt);o(N,2.2,$.y+11,2.2,$.x,($.y-11)/2-1.6,$.z,$.h,5)}}let V=D[0]+(D[1]-D[0])*.24,G=D[0]+(D[1]-D[0])*.76;for(let X of[V,G]){for(let mt of[-1,1]){let wt=Kt(X,mt*(Le[qe(X)]+1.9));o(z,1.5,41,2,wt.x,wt.y+9,wt.z,wt.h),c.push([wt.x,wt.y+30,wt.z])}let ct=Kt(X,0);for(let mt of[11.5,27])o(z,Le[qe(X)]*2+4.6,1.5,1.5,ct.x,ct.y+mt,ct.z,ct.h)}for(let X of[-1,1])for(let ct=D[0];ct<D[1];ct+=6){let mt=B=>B<V?1.5+27.5*Math.pow(Math.max(0,B-D[0])/(V-D[0]),1.4):B>G?1.5+27.5*Math.pow(Math.max(0,D[1]-B)/(D[1]-G),1.4):4+25*Math.pow(Math.abs(B-(V+G)/2)/((G-V)/2),2),wt=Kt(ct,X*(Le[qe(ct)]+1.9)),$=Kt(ct+6,X*(Le[qe(ct+6)]+1.9)),vt=wt.y+mt(ct),bt=$.y+mt(ct+6),Ct=$.x-wt.x,ut=bt-vt,U=$.z-wt.z,tt=Math.hypot(Ct,ut,U),K=new we(.16,.16,tt,7);K.rotateX(Math.PI/2),K.rotateX(-Math.asin(ut/tt)),K.rotateY(Math.atan2(Ct,U)),K.translate((wt.x+$.x)/2,(vt+bt)/2,(wt.z+$.z)/2),W.push(K),o(W,.07,mt(ct)-1,.07,wt.x,wt.y+mt(ct)/2+.5,wt.z)}}t(N,e({map:r.beton,color:"#c7bfb2"})),t(z,e({color:"#8a4a3c",r:.55,m:.25})),t(W,e({color:"#7d5247",r:.5,m:.4}));{let G=[],X=[],ct=new we(2.3,3.6,30,24);ct.translate(-640,13,-330),G.push(ct);for(let bt of[7,18]){let Ct=new we(3.4-bt*.043,3.52-bt*.043,4.2,24);Ct.translate(-640,bt,-330),X.push(Ct)}let mt=new Fn(2.8,3,20);mt.translate(-640,32.4,-330),X.push(mt),t(G,e({color:"#efeae0"})),t(X,e({color:"#a5382b"}));let wt=[];for(let bt=0;bt<34;bt++){let Ct=Nt()*Se,ut=bt<6?{x:-640+ht(-14,14),z:-330+ht(-10,10)}:Kt(Ct,-(Wn(qe(Ct),-1)+ht(26,60))),U=new ir(ht(3,9),2),tt=U.attributes.position;for(let K=0;K<tt.count;K++){let B=1+.45*(Math.sin(tt.getX(K)*1.3+bt)*Math.cos(tt.getZ(K)*1.1+tt.getY(K)*.9));tt.setXYZ(K,tt.getX(K)*B,tt.getY(K)*B*.6,tt.getZ(K)*B)}U.computeVertexNormals(),U.translate(ut.x,-2.6,ut.z),!(je(ut.x,ut.z)<14)&&wt.push(U)}t(wt,e({map:r.kaya,color:"#b9aa98"}));let $=[],vt=[];for(let[bt,Ct]of[[-120,-400],[90,-440],[-330,-420],[560,-120],[600,120],[-690,60],[330,-410],[-560,-370]]){let ut=Hn([bt,1,Ct,bt,13,Ct,bt+5,2,Ct+1.5,bt-.3,1.5,Ct,bt-.3,10,Ct,bt-4,1.8,Ct-.8],null,null,[0,1,2,3,5,4]);ut.computeVertexNormals(),$.push(ut);let U=new we(1.1,.3,8,8);U.rotateZ(Math.PI/2),U.scale(1,.8,1),U.translate(bt+.5,-1.7,Ct),vt.push(U)}t($,e({color:"#f2ede2",side:be})),t(vt,e({color:"#e4e4e0",r:.4}))}for(let D=70;D<Se;D+=9){if(b(D)||Nt()<.8)continue;let V=Kt(D,s(D,1)+3.1);je(V.x,V.z)<2.4||n.parked.push([V.x,i(V.x,V.z)+.25,V.z,V.h,Nt()*8|0,Nt()*6|0])}}var Vl=[];function Pv(n){let{mesh:t,S:e,H:i,side:s,t:r,scene:a,addBox:l,lamps:o,reds:u,M:c,std:f}=n,{put:h,flush:d}=nu(n),p=[],b=(R,E,L)=>je(R,E)>L&&!p.some(I=>Math.hypot(I[0]-R,I[1]-E)<I[2]+L*.8),g=[],m=[],x=[],y=[],_=[],S=[];for(let R=0;R<2600&&p.length<74;R++){let E=ht(-660,540),L=ht(-490,580),I=ht(30,64),C=ht(24,42),N=ht(11,22),z=Math.hypot(I,C)/2;if(!b(E,L,z+3.5))continue;p.push([E,L,z]);let W=Nt()<.25,D=i(E,L);if(h(E,L,I,C,N,0,W?0:5,{rich:1}),!W&&Nt()<.55){let V=Math.floor(I/8);for(let G=0;G<V;G++){let X=-I/2+G*I/V,ct=X+I/V;g.push(Hn([X,N,-C/2,ct,N,-C/2,X,N+3.6,-C/2,X,N,C/2,ct,N,C/2,X,N+3.6,C/2].map((mt,wt)=>mt+[E,D,L][wt%3]),null,null,[0,2,1,3,4,5,2,5,1,1,5,4,0,3,2,2,3,5]))}}if(Nt()<.34){let V=E+ht(-I*.3,I*.3),G=L+ht(-C*.3,C*.3),X=ht(36,64),ct=new we(1.5,2.6,X,20,1),mt=ct.attributes.uv;for(let wt=0;wt<mt.count;wt++)mt.setXY(wt,mt.getX(wt)*3,mt.getY(wt)*X/6);ct.translate(V,X/2,G),m.push(ct);for(let wt of[.965,.86]){let $=new we(1.62+(1-wt)*1.1,1.68+(1-wt)*1.1,2.2,20,1,!0);$.translate(V,X*wt,G),x.push($)}u.push([V,X+1.2,G]),Vl.push([V,X,G])}}d();for(let R=0;R<900&&y.length<54;R++){let E=ht(-560,440),L=ht(-400,480),I=ht(4.5,9);if(!b(E,L,I+3.5))continue;p.push([E,L,I]);let C=i(E,L);if(Nt()<.3){let N=new vn(I,26,18);N.translate(E,C+I+2.4,L),y.push(N);for(let z=0;z<7;z++){let W=z/7*6.283,D=new we(.22,.22,I+2,7);D.translate(E+Math.cos(W)*I*.86,C+I/2,L+Math.sin(W)*I*.86),S.push(D)}}else{let N=ht(8,15),z=new we(I,I,N,30);z.translate(E,C+N/2-.5,L),y.push(z);let W=new Fn(I*1.01,I*.22,30);W.translate(E,C+N-.5+I*.11,L),y.push(W)}}t(g.map(R=>(R=R.toNonIndexed(),R.computeVertexNormals(),R)),e({color:"#7b7f80",r:.6,m:.35,side:be})),t(m,e({map:r.beton,color:"#b4a79a"})),t(x,e({color:"#9c3b2e",side:be})),t(y,e({color:"#b9b8b0",r:.48,m:.35}));let M=[[],[],[],[],[]];for(let R=10;R<Se;R+=8.3){let E=Math.floor(R/84)%2?1:-1;if(Math.floor(R/42)%4===3)continue;let L=Kt(R,s(R,E)+E*3.4);if(je(L.x,L.z)<2)continue;let I=1+(Nt()*3|0);for(let C=0;C<I;C++){let N=new We(2.7,2.65,7.7);N.rotateY(L.h+ht(-.012,.012)),N.translate(L.x,L.y+1.3+C*2.68,L.z),M[Nt()*5|0].push(N)}}M.forEach((R,E)=>t(R,Zd(e,E)));for(let R of[60,430,740,1010,1330,1560,1860,2040]){let E=qe(R),L=Wn(E,1)+2,I=Wn(E,-1)+2,C=Kt(R,(L-I)/2),N=L+I;[[.34,7.4],[.24,8.1],[.42,8.9]].forEach(([z,W],D)=>{let V=new we(z,z,N+9,12);V.rotateZ(Math.PI/2),V.rotateY(C.h),V.translate(C.x+C.tx*(D-1)*.9,C.y+W,C.z+C.tz*(D-1)*.9),_.push(V)});for(let z of[L,-I])for(let W of[-.8,.8]){let D=Kt(R+W,z);l(S,.28,10,.28,D.x,D.y+4.4,D.z,C.h)}for(let z of[6.95,8.4])for(let W of[-.8,.8]){let D=Kt(R+W,(L-I)/2);l(S,N,.24,.2,D.x,C.y+z,D.z,C.h)}}let v=[];for(let R of[250,1230,1800]){let E=qe(R),L=Wn(E,1)+7,I=Wn(E,-1)+7,C=Kt(R,(L-I)/2);for(let z of[L,-I])for(let W of[-5,5]){let D=Kt(R+W,z);l(v,.9,26,.9,D.x,D.y+11,D.z,C.h)}for(let z of[-5,5]){let W=Kt(R+z,(L-I)/2);l(v,L+I+24,1.8,1,W.x,C.y+24.6,W.z,C.h);for(let D=-6;D<=6;D++){let V=Kt(R+z,(L-I)/2+D*(L+I)/13);l(v,.2,1.6,.2,V.x,C.y+26.2,V.z,C.h)}l(v,L+I+24,.2,.2,W.x,C.y+27,W.z,C.h)}let N=Kt(R,3);l(S,4,2.4,7,N.x,C.y+22.6,N.z,C.h),l(S,.1,9,.1,N.x,C.y+16.5,N.z),u.push([C.x,C.y+28,C.z])}t(_,e({color:"#a59d8b",r:.42,m:.6})),t(S,e({color:"#5e6466",r:.55,m:.5})),t(v,e({color:"#b8842a",r:.6,m:.2}));let w=[];for(let R=0;R<900&&w.length<90;R++){let E=ht(-560,440),L=ht(-400,480);je(E,L)>9&&!p.some(I=>Math.hypot(I[0]-E,I[1]-L)<I[2]+2)&&w.push([E,i(E,L)-.1,L,ht(.8,1.4)])}iu(n,w)}var as=[],$d=(n,t,e)=>{if(!n)return null;let i=new Re;if(i.setAttribute("position",new Ne(n.p,3)),i.setAttribute("normal",new Ne(n.n,3)),i.setIndex(new Ne(n.i,1)),t==="glass"){let s=e?n.c.slice():n.c;if(e)for(let r=3;r<s.length;r+=4)s[r]=Math.max(s[r],s[r-3]>.1&&s[r-2]<.05?.6:.9);i.setAttribute("color",new Ne(s,4))}else if(t!=="paint"){let s=n.p.length/3,r=new Float32Array(s*3);for(let a=0;a<s;a++)r.set(n.c.subarray(a*4,a*4+3),a*3);i.setAttribute("color",new Ne(r,3)),i.setAttribute("rm",new Ne(n.r,4,!0))}return i},su=[-1,5,1,8];function Hl(n){typeof n=="string"&&(n=oi.findIndex(d=>d.id===n));let t=!!li.car.m[n].paint[0],e=!!li.car.m[n].paint[1];if(as[n]&&as[n].has0===t&&as[n].has1===e)return as[n];let i=li.car.m[n],s=li.car.meta[n],r=as[n]&&as[n].has1===e?as[n]:null,a={i:n,has0:t,has1:e,lod:[],wh:[]};for(let d of[0,1,2]){if(r&&r.lod[d]&&!(d===0&&t)){a.lod[d]=r.lod[d],a.wh[d]=r.wh[d];continue}let p=d===0&&!t?1:d,b={};for(let m of["paint","det","int","hl","tl","glass","sw"]){let x=$d(i[m]&&i[m][p],m,p);x&&(b[m]=x)}a.lod[d]=b;let g=i.w0[p];a.wh[d]=$d(g,"det",p)}let l=d=>s.w.find(p=>p[0]===d),o=l("Wheel_FL"),u=l("Wheel_RL"),c=s.bb[0],f=s.bb[1];a.wb=[o[3],u[3]],a.tr=[o[1],u[1]],a.wr=o[2],a.wrr=u[2],a.top=f[1],a.len=f[2]-c[2],a.zf=f[2],a.zb=c[2],a.wd=Math.min(1.02,f[0]-.06);let h=s.sw.t;return a.sw=s.sw,a.hood=[0,s.hy+.25,o[3]-.35],a.eye=[h[0],h[1]+.33,h[2]-.56],a.front=[0,.55,f[2]+.12],a.hl=s.hl,a.tl=s.tl,a.ex=s.ex||[.45,.3,c[2]+.1],a.exc=Math.abs(a.ex[0])<.12,a.back=[c[2],s.tl[1]],a.fr=[s.hl[2],s.hl[1]],as[n]=a}var Iv=`uniform vec4 uI[6];uniform float uD;varying float vC;
float dh(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,17.7)))*43758.5);}
float dn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z);}
void ezik(inout vec3 p,inout vec3 n){vC=0.;if(uI[0].w+uI[1].w+uI[2].w+uI[3].w+uI[4].w+uI[5].w<.004)return;vec3 q=p,b=vec3(0.);float t=0.;for(int i=0;i<6;i++){vec4 I=uI[i];if(I.w<.004)continue;float k=smoothstep(1.15,.05,distance(q*vec3(1.,1.15,1.),I.xyz*vec3(1.,1.15,1.)))*I.w;if(k<=0.)continue;b+=normalize(vec3(0.,.55,I.z*.45)-I.xyz)*k;t+=k;}
 if(t<=0.)return;float hz=step(.99,uD),mx=mix(.23,.36,hz),yn=mix(.075,.2,hz);b*=min(1.,mx/max(length(b),.001));b.x=clamp(b.x,-yn,yn);t=min(t,mix(.3,.6,hz));float yv=mix(smoothstep(.42,.85,min(abs(q.z-1.38),abs(q.z+1.38))),1.,max(hz,smoothstep(.8,1.05,q.y)));b*=mix(.12,1.,yv);t*=mix(.3,1.,yv);vec3 w=vec3(dn(q*6.3),dn(q*6.3+31.),dn(q*6.3+77.))-.5;p+=b*(.95+dn(q*4.7)*.8)+w*t*.55;n=normalize(n+w*min(1.,t*4.2)*1.7);vC=min(1.,t*3.2);}
`,ru=(n,t="")=>n.replace("#include <common>",`#include <common>
`+Iv+t).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 dP=position;ezik(dP,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=dP;"),Qd=()=>({uI:{value:[...Array(6)].map(()=>new Ee(0,0,0,0))},uD:{value:0},uB:{value:0}}),tp=`float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`;function au(n,t,e,i=Qd()){let s={uK:{value:e||0},uC:{value:new Dt},uH:{value:0},uT:{value:0},...i},r=new Dt(t),a=r.r*.3+r.g*.6+r.b*.1;s.uC.value.set(a>.3?"#14161b":"#dfe2e6");let l={color:r},o=n==="yuksek"?new jr({...l,roughness:.42,metalness:.55,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1}):n==="orta"?new hi({...l,roughness:.22,metalness:.42,envMapIntensity:1.08}):new Ei(l);return o.onBeforeCompile=u=>{Object.assign(u.uniforms,s),u.vertexShader=ru(u.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),u.fragmentShader="varying vec3 vP;varying float vC;uniform float uK,uD,uH,uT,uB;uniform vec3 uC;"+tp+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float k=0.;float ax=abs(vP.x);if(uK>.5&&uK<1.5)k=step(.1,ax)*step(ax,.3);else if(uK<2.5&&uK>1.5)k=step(vP.y,.6);else if(uK<3.5&&uK>2.5)k=step(.0,sin((vP.z*1.+vP.y*1.6)*3.4))*step(vP.z,.6)*step(-1.7,vP.z);else if(uK<4.5&&uK>3.5){vec2 h=vec2(vP.z,vP.y+vP.x*.8)*7.;h.x+=.5*mod(floor(h.y),2.);vec2 f=abs(fract(h)-.5);k=step(max(f.x,f.y),.36)*smoothstep(.9,-1.2,vP.z);}else if(uK>4.5)k=step(.52,nn(vec2(vP.z*2.2+vP.x,vP.y*9.+vP.z*4.)))*step(vP.z,1.1);
  diffuseColor.rgb=mix(diffuseColor.rgb,uC,k);
  float sx=nn(vec2(vP.z*3.,vP.y*46.+vP.x*9.)),sy=nn(vP.zy*13.+vP.x*7.);float dmg=smoothstep(.72,1.02,sx*.5+sy*.42+vC*.4-(1.-uD)*.36)*step(.02,uD+vC)*.72;
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.2,.2,.205),vec3(.085,.08,.078),sy),dmg);float is=clamp(uB*1.25-nn(vP.zx*2.3+vP.y)*.35,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.011,.01),is);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.62,max(dmg,is));`).replace("#include <clearcoat_pars_fragment>","#include <clearcoat_pars_fragment>").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat*=1.-max(dmg,is);
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.35,.6,.8)*uH*(smoothstep(.16,0.,abs(vP.z-3.+uT*6.))*1.5+.05);`)},o.customProgramCacheKey=()=>"boya4"+n,o.u=s,o}function Ma(n,t,e={}){let i=n==="dusuk",s=i?new Ei({vertexColors:!0}):new hi({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:e.env||1});return s.onBeforeCompile=r=>{t&&(Object.assign(r.uniforms,t),r.vertexShader=ru(r.vertexShader)),r.vertexShader=`attribute vec4 rm;varying vec2 vR;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=rm.xy;`).replace("vec3 transformed=dP;","vec3 transformed=dP;vR=rm.xy;"),r.fragmentShader=`varying vec2 vR;uniform float uB;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vR.x,.85,__B);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vR.y*(1.-__B);").replace("#include <color_fragment>",`#include <color_fragment>
`+(i?"diffuseColor.rgb*=1.-vR.y*.35;":"")+"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.012,.011),__B);").replace(/__B/g,t?"uB*.92":"0.")},s.customProgramCacheKey=()=>"det4"+n+(t?1:0),s}function ou(n,t){let e=n==="dusuk",i=e?new Ei({vertexColors:!0,transparent:!0}):new hi({vertexColors:!0,roughness:.03,metalness:0,transparent:!0,envMapIntensity:n==="yuksek"?1.25:1.1,premultipliedAlpha:!0,side:Ri});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=ru(s.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),s.fragmentShader="varying vec3 vP;uniform float uD,uB;"+tp+`float cat(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(hh(i+g),hh(i+g+7.));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float cr=0.;if(uD>.3){float w=smoothstep(.3,1.,uD);cr=(1.-smoothstep(.015,.07,cat(vP.zy*vec2(4.,6.)+vP.x*3.)))*step(nn(vP.zy*1.7+vP.x),.25+w*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.6,.62),cr*.8);diffuseColor.a=max(diffuseColor.a,cr*.75);}diffuseColor.rgb*=1.-uB*.8;`).replace("#include <opaque_fragment>",e?"#include <opaque_fragment>":"gl_FragColor=vec4(totalDiffuse*diffuseColor.a+totalSpecular,min(1.,diffuseColor.a+dot(totalSpecular,vec3(.33))));").replace("#include <premultiplied_alpha_fragment>",e?"#include <premultiplied_alpha_fragment>":"")},i.customProgramCacheKey=()=>"cam4"+n,i}var lu=(n,t,e)=>{let i=Qd(),s=au(n,t,e,i);return{dm:i,paint:s,det:Ma(n,i),glass:ou(n,i)}};function cu(n,t,e,i,s){let r=new ci;for(let[a,l]of[["paint",e.paint],["det",e.det],["int",e.det],["hl",i],["tl",s],["glass",e.glass]]){let o=n.lod[t][a];if(!o)continue;let u=new ie(o,l);u.name=a,u.castShadow=a==="paint"||a==="det",u.receiveShadow=a!=="hl"&&a!=="tl",a==="glass"&&(u.renderOrder=3),r.add(u)}if(t===0&&n.lod[0].sw){let a=new ci,l=new ie(n.lod[0].sw,e.det);a.position.set(...n.sw.t),a.quaternion.set(...n.sw.r),l.name="sw",a.add(l),a.name="swp",r.add(a),r.userData.sw=l}return r}var ni=(n,t)=>n+Math.random()*(t-n),Tn=(n,t)=>{let e=new bn(new Float32Array(n*t),t);return e.setUsage(Ts),e},hu=(n,t)=>{for(let e of n)e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0},uu=()=>{let n=new _s,t=new Ue(1,1);return n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv),n},Wl=class{constructor(t,e){this.n=e,this.L=[];let i=this.g=uu();this.p=Tn(e,4),this.k=Tn(e,4),this.c=Tn(e,4),this.y=Tn(e,1),i.setAttribute("ip",this.p),i.setAttribute("ik",this.k),i.setAttribute("ic",this.c),i.setAttribute("iy",this.y),this.u={t:{value:li.tex.patlama},sun:{value:new Dt(1,1,1)},amb:{value:new Dt(.4,.4,.4)},fog:{value:new Dt},fd:{value:0}};let s=new _e({uniforms:this.u,transparent:!0,depthWrite:!1,blending:hr,blendSrc:ur,blendDst:Ss,vertexShader:`attribute vec4 ip,ik,ic;attribute float iy;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;uniform float fd;vec2 cell(float f,vec2 q){return (vec2(mod(f,6.),5.-floor(f/6.))+q)/6.;}
void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);vec2 e=mat2(o,s,-s,o)*position.xy*ip.w;m.xy+=e;sf=(ip.y+e.y-iy)/max(.25,ip.w*.2);gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.38,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}
 vec2 q=uv*.984+.008;if(ik.z<0.)q.x=1.-q.x;float f=clamp(ik.x,0.,35.),i=floor(f);w=f-i;a=cell(i,q);b=cell(min(35.,i+1.),q);h=ik.w;c=ic;c.a*=smoothstep(1.2,5.2,-m.z);fg=1.-exp(-fd*fd*m.z*m.z);}`,fragmentShader:`uniform sampler2D t;uniform vec3 sun,amb,fog;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;void main(){vec3 s=mix(texture2D(t,a).rgb,texture2D(t,b).rgb,w);float al=smoothstep(.04,.96,s.r)*c.a*clamp(sf,0.,1.);if(al<.004)discard;
 vec3 q=c.rgb*(amb+sun*s.b*s.b*.8);q=mix(q,fog,fg);float e=s.g*h;vec3 f=vec3(smoothstep(.1,.5,e)*2.9,smoothstep(.24,.86,e)*2.1,smoothstep(.55,1.15,e)*1.5)*(.35+e);gl_FragColor=vec4((q+f)*al,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new ie(i,s),this.m.frustumCulled=!1,this.m.renderOrder=18,t.add(this.m)}add(t){this.L.length>=this.n&&this.L.shift();let e={x:0,y:0,z:0,vx:0,vy:0,vz:0,L:1,s0:1,s1:2,f0:0,f1:35,rot:0,vr:0,fl:Math.random()<.5?1:-1,r:.3,g:.3,b:.3,a:1,h:1,dr:0,dl:0,gy:-1e4,...t};e.l=0,this.L.push(e)}update(t){let e=this.p.array,i=this.k.array,s=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.dl>0)return a.dl-=t,!0;if(a.l+=t,a.l>=a.L)return!1;if(a.dr){let u=Math.exp(-a.dr*t);a.vx*=u,a.vy*=u,a.vz*=u}a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.rot+=a.vr*t;let l=a.l/a.L,o=r++*4;return e[o]=a.x,e[o+1]=a.y,e[o+2]=a.z,e[o+3]=a.s0+(a.s1-a.s0)*(1-(1-l)*(1-l)),i[o]=a.f0+(a.f1-a.f0)*l,i[o+1]=a.rot,i[o+2]=a.fl,i[o+3]=a.h,this.y.array[r-1]=a.gy,s[o]=a.r,s[o+1]=a.g,s[o+2]=a.b,s[o+3]=a.a*Math.min(1,a.f0>3?l*9:1)*(l>.62?1-(l-.62)/.38:1),!0}),this.g.instanceCount=r,this.m.visible=r>0,hu([this.p,this.k,this.c,this.y],r)}},ql=class{constructor(t,e){this.n=e,this.L=[];let i=this.g=uu();this.a=Tn(e,4),this.b=Tn(e,3),this.c=Tn(e,3),i.setAttribute("ia",this.a),i.setAttribute("ib",this.b),i.setAttribute("ic",this.c);let s=new _e({transparent:!0,depthWrite:!1,blending:fi,vertexShader:"attribute vec4 ia;attribute vec3 ib,ic;varying vec2 u;varying vec3 c;void main(){vec4 p=viewMatrix*vec4(ia.xyz,1.),q=viewMatrix*vec4(ib,1.);vec2 d=p.xy-q.xy;float l=length(d);d=l>1e-4?d/l:vec2(0.,1.);vec4 m=mix(q,p,uv.y);float w=max(ia.w,-m.z*.0011);m.xy+=vec2(-d.y,d.x)*position.x*w+d*(uv.y-.5)*w;gl_Position=projectionMatrix*m;u=uv;c=ic*(ia.w/w);}",fragmentShader:`varying vec2 u;varying vec3 c;void main(){float a=1.-abs(u.x*2.-1.);gl_FragColor=vec4(c*a*a*(.15+.85*u.y),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new ie(i,s),this.m.frustumCulled=!1,this.m.renderOrder=21,t.add(this.m)}add(t,e,i,s,r,a,l,o,u=.035,c=1,f=null){this.L.length>=this.n&&this.L.shift(),this.L.push({x:t,y:e,z:i,vx:s,vy:r,vz:a,l:0,L:l,gy:o,w:u,k:c,c:f})}burst(t,e,i,s,r,a,l,o=0,u=0,c=.7){for(let f=0;f<s;f++){let h=ni(0,6.283),d=r*Math.pow(Math.random(),.6);this.add(t,e,i,Math.cos(h)*d+o,ni(.1,1)*a,Math.sin(h)*d+u,ni(.3,1)*c,l,ni(.022,.05),ni(.7,1.4))}}update(t){let e=this.a.array,i=this.b.array,s=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.l+=t,a.l>=a.L)return!1;a.vy-=17*t;let l=Math.exp(-.9*t);a.vx*=l,a.vz*=l,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<a.gy+.03&&a.vy<0&&(a.y=a.gy+.03,a.vy*=-.38,a.vx*=.6,a.vz*=.6);let o=a.l/a.L,u=.028,c=r*3,f=r++*4;e[f]=a.x,e[f+1]=a.y,e[f+2]=a.z,e[f+3]=a.w,i[c]=a.x-a.vx*u,i[c+1]=a.y-a.vy*u,i[c+2]=a.z-a.vz*u;let h=a.k*(1-o*o)*3.4;return a.c?(s[c]=h*a.c.r+h*.3,s[c+1]=h*a.c.g+h*.3,s[c+2]=h*a.c.b+h*.3,!0):(s[c]=h*1.5,s[c+1]=h*(.95-.72*o),s[c+2]=h*Math.max(0,.55-.95*o),!0)}),this.g.instanceCount=r,this.m.visible=r>0,hu([this.a,this.b,this.c],r)}},Xl=class{constructor(t,e,i){this.n=e,this.L=[];let s=new We(1,.09,.7,3,1,2),r=s.attributes.position;for(let a=0;a<r.count;a++){let l=r.getX(a),o=r.getZ(a);r.setY(a,r.getY(a)+Math.sin(l*4+1)*.12+o*o*.35),r.setX(a,l+Math.sin(o*7+l*3)*.16),r.setZ(a,o+Math.sin(l*5)*.13)}s.computeVertexNormals(),this.m=new yi(s,i,e),this.m.frustumCulled=!1,this.m.count=0,this.m.setColorAt(0,new Dt(1,1,1)),this.m.castShadow=!0,t.add(this.m),this.o=new Pe,this.c=new Dt}add(t,e,i,s,r,a,l,o,u,c=4,f=null){if(this.L.length>=this.n){let d=this.L.shift();d.w=null}let h={x:t,y:e,z:i,vx:s,vy:r,vz:a,s:[l*ni(.6,1.4),l*ni(.7,1.5),l*ni(.4,1.1)],r:ni(.8,1.2)*o.r,g:ni(.8,1.2)*o.g,b:ni(.8,1.2)*o.b,rx:ni(0,6),ry:ni(0,6),wx:ni(-14,14),wy:ni(-9,9),l:c*ni(.7,1.1),gy:u,w:f};return this.L.push(h),h}update(t,e){let i=0,s=this.o;this.L=this.L.filter(r=>{if(r.l-=t,r.l<=0)return!1;r.vy-=20*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t;let a=r.w?r.w.r:.05;if(r.y<r.gy+a&&r.vy<0){r.y=r.gy+a;let o=r.w?.56:.34;r.vy<-1.6?(r.vy*=-o,r.wx*=.7,r.wy=ni(-6,6)):(r.vy=0,r.wx*=Math.exp(-t*(r.w?1:9)),r.wy*=Math.exp(-t*6));let u=Math.exp(-t*(r.w?.5:3.2));r.vx*=u,r.vz*=u}r.rx+=r.wx*t,r.ry+=r.wy*t;let l=Math.min(1,r.l*3);return s.position.set(r.x,r.y,r.z),r.w?(s.rotation.set(r.rx,r.ry,r.vy===0?0:r.wy*.06,"YXZ"),s.scale.setScalar(r.w.r*l),s.updateMatrix(),e(r.w.m,s.matrix),!0):(s.rotation.set(r.rx,r.ry,r.rx*.7),s.scale.set(r.s[0]*l,r.s[1]*l,r.s[2]*l),s.updateMatrix(),this.m.setMatrixAt(i,s.matrix),this.m.setColorAt(i++,this.c.setRGB(r.r,r.g,r.b)),!0)}),this.m.count=i,this.m.visible=i>0,i&&(this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor.needsUpdate=!0)}},Kl=class{constructor(t,e=26){let i=document.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d"),r=s.createImageData(256,256),a=[...Array(64)].map(()=>ni(.55,1));for(let o=0;o<256;o++)for(let u=0;u<256;u++){let c=(u-128)/128,f=(o-128)/128,h=Math.hypot(c,f),d=(Math.atan2(f,c)/6.2832+.5)*64,p=d|0,b=d-p,g=a[p%64]*(1-b)+a[(p+1)%64]*b,m=Math.max(0,1-Math.pow(h/g,1.5))*(.8+.2*Math.random());r.data[(o*256+u)*4+3]=Math.min(255,m*300)}s.putImageData(r,0,0);let l=new Ue(1,1);l.rotateX(-Math.PI/2),this.m=new yi(l,new Xe({map:new sn(i),color:"#0a0908",transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),e),this.m.frustumCulled=!1,this.m.renderOrder=1.3,this.n=e,this.i=0,this.o=new Pe,this.clear(),t.add(this.m)}clear(){let t=new xe().makeScale(0,0,0);for(let e=0;e<this.n;e++)this.m.setMatrixAt(e,t);this.m.instanceMatrix.needsUpdate=!0}add(t,e,i,s,r=0,a=0){let l=this.o;l.position.set(t,e+.045,i),l.rotation.set(r,a,0,"YXZ"),l.scale.set(s,1,s*ni(.8,1.2)),l.updateMatrix(),this.m.setMatrixAt(this.i=(this.i+1)%this.n,l.matrix),this.m.instanceMatrix.needsUpdate=!0}},jl=class{constructor(t,e=48){let i=this.g=uu();this.a=Tn(e,4),this.b=Tn(e,4),this.c=Tn(e,3),i.setAttribute("ia",this.a),i.setAttribute("ib",this.b),i.setAttribute("ic",this.c),this.n=e,this.i=0,this.u={t:{value:0}};let s=new _e({uniforms:this.u,transparent:!0,depthWrite:!1,blending:fi,vertexShader:"attribute vec4 ia,ib;attribute vec3 ic;varying vec2 u;varying vec3 c;varying float s;void main(){vec4 p=viewMatrix*vec4(ia.xyz,1.),q=viewMatrix*vec4(ib.xyz,1.);vec2 d=q.xy-p.xy;float l=length(d);d=l>.02?d/l:vec2(0.,-1.);vec4 m=mix(p,q,uv.y);m.xy+=vec2(-d.y,d.x)*position.x*ia.w*2.+d*(uv.y-.5)*ia.w*1.1;gl_Position=projectionMatrix*m;u=uv;c=ic;s=ib.w;}",fragmentShader:`uniform float t;varying vec2 u;varying vec3 c;varying float s;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=u.y,x=(u.x-.5)*2.;float w=n(vec2(x*2.+s,y*5.-t*15.+s*7.)),e=n(vec2(x*5.+s,y*11.-t*26.));x+=(w-.5)*.55*y;float r=mix(.42,.95,smoothstep(0.,.22,y))*(1.-y*.72);float b=smoothstep(r,r*.15,abs(x))*(1.-smoothstep(.35,1.,y+(w-.5)*.45));float k=smoothstep(r*.42,0.,abs(x))*(1.-smoothstep(.08,.62,y+(e-.5)*.3));k*=.75+.45*smoothstep(.25,1.,sin(y*34.-t*8.));gl_FragColor=vec4(c*b*(1.5+e)+vec3(2.6,2.7,3.)*k*(.45+c*.6),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new ie(i,s),this.m.frustumCulled=!1,this.m.renderOrder=19,t.add(this.m)}begin(t){this.i=0,this.u.t.value=t%100}add(t,e,i,s,r,a,l,o,u){if(this.i>=this.n)return;let c=this.i++*4,f=c/4*3,h=this.a.array,d=this.b.array,p=this.c.array;h[c]=t,h[c+1]=e,h[c+2]=i,h[c+3]=l,d[c]=s,d[c+1]=r,d[c+2]=a,d[c+3]=u,p[f]=o.r,p[f+1]=o.g,p[f+2]=o.b}end(){this.g.instanceCount=this.i,this.m.visible=this.i>0,hu([this.a,this.b,this.c],this.i)}},ep=n=>new _e({uniforms:{c:{value:new Dt(n)},a:{value:1},h:{value:0},t:{value:0}},transparent:!0,depthWrite:!1,side:Ri,blending:fi,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a,h,t;varying vec3 n,v,p;float hx(vec2 q){vec2 r=vec2(1.,1.732),g=r*.5,A=mod(q,r)-g,B=mod(q-g,r)-g;vec2 k=dot(A,A)<dot(B,B)?A:B;k=abs(k);return max(dot(k,normalize(r)),k.x);}
void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.6);float e=smoothstep(.4,.49,hx(vec2(atan(p.x,p.z)*4.6,p.y*6.5)));float s=.5+.5*sin(p.y*7.-t*4.+p.z*2.);gl_FragColor=vec4(c*a*(f*.75+e*(f*.8+.05+.07*s)+h*(e*.7+.12)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),ip=n=>new _e({uniforms:{c:{value:new Dt(n)},a:{value:1},t:{value:0}},transparent:!0,depthWrite:!1,side:be,blending:fi,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 c;uniform float a,t;varying vec2 u;float h(float x){return fract(sin(x*91.7)*4375.5);}float n(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}void main(){float d=length(u),q=atan(u.y,u.x)*7.;float w=n(q+t*3.)*.6+n(q*3.1-t*5.)*.4;float r=smoothstep(.55+.2*w,.95,d)*smoothstep(1.,.965,d);float k=smoothstep(.93,.965,d)*smoothstep(1.,.975,d);gl_FragColor=vec4((c*r*(.35+.6*w)+vec3(1.,.95,1.)*k*.9)*a,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});function np(n){let t=nr,e=new t(.98,.075,6,6);e.rotateZ(Math.PI/6);let i=new t(.84,.022,5,30),s=new we(.62,.78,.1,24),r=new nr(.6,.035,5,28).rotateX(Math.PI/2).translate(0,.06,0),a=l=>n?new hi(l):new Ei({color:l.color});return{halka:[e,a({color:"#8b9299",roughness:.28,metalness:.85})],ic:[i,new Xe({color:"#fff"})],taban:[s,a({color:"#2a2d31",roughness:.5,metalness:.5})],isik:[r,new Xe({color:"#fff"})]}}var Lv={gudum(n){n.beginPath(),n.arc(.12,-.12,.36,0,7),n.fill(),n.lineWidth=.13,n.beginPath(),n.arc(.12,-.12,.62,2,3.9),n.stroke(),n.beginPath(),n.moveTo(-.38,.3),n.lineTo(-.78,.72),n.moveTo(-.1,.48),n.lineTo(-.36,.8),n.moveTo(-.58,.02),n.lineTo(-.84,.26),n.stroke()},dalga(n){n.lineWidth=.15;for(let t of[.3,.56,.82])n.beginPath(),n.arc(0,0,t,-.75,.75),n.stroke(),n.beginPath(),n.arc(0,0,t,Math.PI-.75,Math.PI+.75),n.stroke();n.beginPath(),n.arc(0,0,.13,0,7),n.fill()},atis(n){for(let t of[-.52,0,.52])n.beginPath(),n.moveTo(t,-.78+Math.abs(t)*.5),n.lineTo(t+.19,-.2+Math.abs(t)*.5),n.lineTo(t+.11,.5),n.lineTo(t-.11,.5),n.lineTo(t-.19,-.2+Math.abs(t)*.5),n.fill()},simsek(n){n.beginPath(),n.moveTo(.2,-.86),n.lineTo(-.5,.12),n.lineTo(-.06,.12),n.lineTo(-.24,.86),n.lineTo(.52,-.2),n.lineTo(.06,-.2),n.closePath(),n.fill()},mayin(n){n.beginPath(),n.arc(0,0,.4,0,7),n.fill(),n.lineWidth=.15;for(let t=0;t<8;t++){let e=t*Math.PI/4+.39;n.beginPath(),n.moveTo(Math.cos(e)*.4,Math.sin(e)*.4),n.lineTo(Math.cos(e)*.78,Math.sin(e)*.78),n.stroke()}},nitro(n){n.lineWidth=.2,n.lineJoin="miter";for(let t of[-.5,0,.5])n.beginPath(),n.moveTo(-.56,t+.32),n.lineTo(0,t-.14),n.lineTo(.56,t+.32),n.stroke()},kalkan(n){n.lineWidth=.15,n.beginPath(),n.moveTo(0,-.8),n.lineTo(.66,-.52),n.quadraticCurveTo(.66,.42,0,.84),n.quadraticCurveTo(-.66,.42,-.66,-.52),n.closePath(),n.stroke(),n.beginPath(),n.moveTo(0,-.5),n.lineTo(.36,-.34),n.quadraticCurveTo(.36,.24,0,.5),n.closePath(),n.fill()},tamir(n){n.beginPath(),n.rect(-.2,-.72,.4,1.44),n.rect(-.72,-.2,1.44,.4),n.fill()}};function Yl(n,t,e,i,s,r){n.save(),n.translate(e,i),n.scale(s,s),n.fillStyle=n.strokeStyle=r,n.lineCap="butt",Lv[t](n),n.restore()}var fu={};function du(n){if(!fu[n]){let t=document.createElement("canvas");t.width=t.height=96,Yl(t.getContext("2d"),n,48,48,42,di[n].col),fu[n]=t.toDataURL()}return fu[n]}var ln=n=>new Dt(n),Dv=(n,t,e)=>n+(t-n)*e,q=(n,t)=>n+Math.random()*(t-n),kv=ln("#000"),on={};for(let n of br)on[n]=ln(di[n].col);var mu=class{constructor(t,e){this.n=e;let i=new _s,s=new Ue(1,1);i.index=s.index,i.setAttribute("position",s.attributes.position),i.setAttribute("uv",s.attributes.uv);let r=l=>{let o=new bn(new Float32Array(e*l),l);return o.setUsage(Ts),o};this.p=r(4),this.c=r(4),this.k=r(3),i.setAttribute("ip",this.p),i.setAttribute("ic",this.c),i.setAttribute("ik",this.k);let a=new _e({uniforms:{t:{value:t},me:{value:-1}},transparent:!0,depthWrite:!1,blending:hr,blendSrc:ur,blendDst:Ss,vertexShader:"uniform float me;attribute vec4 ip,ic;attribute vec3 ik;varying vec2 u;varying vec4 c;void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);m.xy+=mat2(o,s,-s,o)*position.xy*ip.w;gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.5,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}float i=ik.x;if(ik.z>=0.?abs(ik.z-me)>.5:(ik.z<-1.5&&abs(-ik.z-2.-me)<.5))gl_Position=vec4(9.,9.,9.,1.);u=(vec2(mod(i,8.),3.-floor(i/8.))+uv*.96+.02)/vec2(8.,4.);float f=exp(-pow(max(0.,-m.z)*.0028,2.));c=vec4(ic.rgb*f,ic.a*f);}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec4 c;void main(){vec4 a=texture2D(t,u);gl_FragColor=vec4(c.rgb*a.a,a.a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.m=new ie(i,a),this.m.frustumCulled=!1,this.m.renderOrder=20,this.g=i,this.i=0}begin(){this.i=0}add(t,e,i,s,r,a,l,o,u,c,f=-1){let h=this.i;if(h>=this.n)return;this.i++;let d=this.p.array,p=this.c.array,b=h*4;d[b]=t,d[b+1]=e,d[b+2]=i,d[b+3]=s,p[b]=r,p[b+1]=a,p[b+2]=l,p[b+3]=o;let g=this.k.array;g[h*3]=u,g[h*3+1]=c||0,g[h*3+2]=f}end(){this.g.instanceCount=this.i;for(let t of[this.p,this.c,this.k])t.clearUpdateRanges(),t.addUpdateRange(0,this.i*t.itemSize),t.needsUpdate=!0}};function Nv(){let n=document.createElement("canvas");n.width=1024,n.height=512;let t=n.getContext("2d"),e=128,i=(a,l)=>{t.save(),t.translate(a%8*e+64,(a>>3)*e+64),t.beginPath(),t.rect(-63,-63,126,126),t.clip(),l(),t.restore()},s=a=>{let l=t.createRadialGradient(0,0,0,0,0,62);a.forEach(([o,u])=>l.addColorStop(o,`rgba(255,255,255,${u})`)),t.fillStyle=l,t.fillRect(-64,-64,128,128)};i(0,()=>s([[0,1],[.12,.75],[.35,.22],[.7,.05],[1,0]])),i(1,()=>{t.strokeStyle="#fff",t.lineWidth=6,t.beginPath(),t.arc(0,0,54,0,7),t.stroke()}),i(2,()=>s([[0,.7],[.5,.42],[1,0]])),i(3,()=>{s([[0,1],[.08,.6],[.25,.1],[1,0]]);let a=t.createLinearGradient(-62,0,62,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(-62,-2.5,124,5)}),i(5,()=>{t.strokeStyle="#fff",t.lineWidth=4;for(let a=0;a<3;a++)t.beginPath(),t.arc(0,0,50,a*2.094+.25,a*2.094+1.55),t.stroke()}),i(6,()=>{t.strokeStyle="#fff",t.lineWidth=4,t.beginPath(),t.arc(0,0,46,0,7),t.stroke(),t.lineWidth=5;for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.beginPath(),t.moveTo(0,-58),t.lineTo(0,-40),t.stroke()}),i(4,()=>{let a=t.createLinearGradient(-60,0,60,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"#fff"),t.fillStyle=a,t.fillRect(-60,-4,120,8)}),br.forEach((a,l)=>i(8+l,()=>{t.shadowColor="rgba(255,255,255,.55)",t.shadowBlur=9,Yl(t,a,0,0,52,"#fff"),t.shadowBlur=0,Yl(t,a,0,0,52,"#fff")}));for(let a=0;a<12;a++)i(16+a,()=>{t.fillStyle="#fff",t.beginPath(),t.moveTo(-34,-46),t.lineTo(34,-46),t.lineTo(34,12),t.lineTo(0,46),t.lineTo(-34,12),t.fill(),t.globalCompositeOperation="destination-out",t.font='900 52px "Barlow Condensed",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(a+1,0,-14)});let r=new sn(n);return r.colorSpace=zi,r}var gu=class extends ji{constructor(){super(),this.u={t:{value:null},toneMappingExposure:{value:1},b:{value:0},sat:{value:1},tm:{value:0},vg:{value:1}},this.q=new rs(new _e({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float b,sat,tm,vg;
#include <tonemapping_pars_fragment>
void main(){vec2 d=u-vec2(.5,.47);float r=dot(d,d);vec3 c=texture2D(t,u).rgb;if(b>.01){float k=b*smoothstep(.03,.34,r)*.075;for(int i=1;i<9;i++)c+=texture2D(t,u-d*k*float(i)/8.).rgb;c/=9.;}
  c=ACESFilmicToneMapping(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c*vec3(.965,1.,1.05),c*vec3(1.03,1.,.965),smoothstep(.05,.75,l));c*=1.-vg*r*.55;c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(u+tm,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;gl_FragColor=vec4(c,1.);}`})),this.needsSwap=!1,this.renderToScreen=!0}render(t,e,i){this.u.t.value=i.texture,this.u.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(null),this.q.render(t)}},xu=class extends ji{constructor(t){super(),this.w=t,this.needsSwap=!1}render(t,e,i){t.setRenderTarget(i),this.w.drawViews(i.width,i.height)}},pu=(n,t=be)=>new _e({uniforms:{c:{value:ln(n)},a:{value:1}},transparent:!0,depthWrite:!1,side:t,blending:fi,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float g=step(.93,fract(p.y*6.))*.25;gl_FragColor=vec4(c*(f*1.15+.03+g*f*.6)*a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Uv=(n,t)=>({domElement:n,shadowMap:{},info:{memory:{},render:{}},setPixelRatio(){},compile(){},dispose(){t.is=-1},getContext:()=>t.gl,forceContextLoss(){let e=t.gl&&t.gl.getExtension("WEBGL_lose_context");t.dn=2,t.kayip=1,e&&e.loseContext()}}),Jl=class{constructor(t,e="yuksek"){this.q=e;let i=e==="yuksek",s=e==="hafif",r=i||e==="orta",a=this.r=s?Uv(t,this):new ma({canvas:t,antialias:!i&&r,powerPreference:"high-performance",stencil:!1});a.shadowMap.enabled=r,a.shadowMap.type=es,a.setPixelRatio(1),a.toneMapping=fr,a.toneMappingExposure=1.12,a.autoClear=!1;let l=this.s=new kn;l.fog=new Br("#000",.002),this.std=r,this.ti=-1;let o=Nv();this.sp=new mu(o,s?700:2600),l.add(this.sp.m),this.P=[],this.rings=[],this.views=[],this.time=0,this.geo=oi.map((h,d)=>Hl(d)),this.mW=Ma(e,null),this.mHL=new Xe({color:"#e6edf5"}),this.cars=[],this.flip=new Wl(l,r?460:s?80:200),this.spk=new ql(l,r?700:s?140:260),this.deb=new Xl(l,r?170:s?40:60,r?new hi({color:"#fff",roughness:.45,metalness:.35}):new Ei({color:"#fff"})),this.sc=new Kl(l),this.fl=new jl(l);{let h=np(r);this.pd={};for(let d in h){let p=this.pd[d]=new yi(h[d][0],h[d][1],60);p.frustumCulled=!1,p.count=0,p.castShadow=r&&d==="halka",p.setColorAt(0,new Dt),l.add(p)}}this.sw=[...Array(4)].map(()=>{let h=new ie(new Ue(2,2).rotateX(-Math.PI/2),ip(di.dalga.col));return h.visible=!1,h.renderOrder=9,l.add(h),h}),this.pl=[...Array(i?2:0)].map(()=>{let h=new ta("#ff9a48",0,46,1.7);return l.add(h),{l:h,t:0,L:1,p:0}});let u=(h,d)=>{let p=new Ue(1,1);p.rotateX(-Math.PI/2);let b=new yi(p,new Xe(Object.assign({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4},d)),12);return b.frustumCulled=!1,b.renderOrder=2,l.add(b),b},c=(h,d)=>{let p=document.createElement("canvas");return p.width=p.height=128,h(p.getContext("2d")),new sn(p)};this.dSh=u(c(h=>{h.filter="blur(11px)",h.fillStyle="#000",h.fillRect(29,24,70,80)}),{opacity:r?.62:.85}),this.dUG=u(c(h=>{h.fillStyle="#000",h.fillRect(0,0,128,128);let d=h.createRadialGradient(64,64,10,64,64,64);d.addColorStop(0,"#fff"),d.addColorStop(.5,"#555"),d.addColorStop(1,"#000"),h.fillStyle=d,h.fillRect(0,0,128,128)}),{blending:fi}),this.dHL=u(c(h=>{let d=h.createImageData(128,128);for(let p=0;p<128;p++)for(let b=0;b<128;b++){let g=1-p/127,m=(b-63.5)/64,x=.16+g*.75,y=Math.exp(-Math.pow(m/x,2)*2.6)*Math.pow(1-g,1.3)*Math.min(1,g*9)*1.1,_=(p*128+b)*4;d.data[_]=d.data[_+1]=d.data[_+2]=Math.min(255,y*255),d.data[_+3]=255}h.putImageData(d,0,0)}),{blending:fi,color:"#2a2a28"}),this.dSh.renderOrder=1.5,this.wm=this.geo.map(h=>[0,1].map(d=>{let p=new yi(h.wh[d]||new Re,this.mW,64);return p.frustumCulled=!1,p.castShadow=r,p.receiveShadow=!0,p.count=0,p.visible=!1,l.add(p),p})),this.ry=new xe().makeRotationY(Math.PI),this.sun=new ar("#fff",1),this.hem=new Zr("#fff","#fff",1),l.add(this.sun,this.sun.target,this.hem);{let h=this.sun.shadow,d=i?78:62;h.mapSize.set(i?3072:1536,i?3072:1536),Object.assign(h.camera,{left:-d,right:d,top:d,bottom:-d,near:20,far:420}),h.bias=-4e-4,h.normalBias=.06,this.shK=d}let f=new vn(1,24,16);this.domeM=pu(di.simsek.col,Ri),this.domes=[...Array(12)].map(()=>{let h=new ie(f,this.domeM);return h.visible=!1,h.renderOrder=10,l.add(h),h}),this.sph=f,this.rm=[...Array(10)].map(()=>{let h=new ie(new we(1,.96,.16,48,1,!0),pu("#ffffff"));return h.visible=!1,h.renderOrder=11,l.add(h),h});{let h=new we(.11,.11,.9,10).rotateX(Math.PI/2),d=new Fn(.11,.34,10).rotateX(Math.PI/2).translate(0,0,.62),p=[],b=(x,y)=>new ie(x,r?new hi({color:y,roughness:.35,metalness:.5}):new Ei({color:y})),g=new We(.5,.02,.24).translate(0,0,-.38),m=new We(.02,.5,.24).translate(0,0,-.38);this.ms=[...Array(10)].map(()=>{let x=new ci;return x.add(b(h,"#d9dbdd"),b(d,"#b3261a"),b(g,"#2a2d31"),b(m,"#2a2d31")),x.visible=!1,x.rotation.order="YXZ",l.add(x),x}),this.mi=[...Array(26)].map(()=>{let x=new ci,y=b(new we(.62,.72,.2,18),"#23262a");x.add(y);let _=b(new we(.34,.44,.12,16),"#3a3e44");_.position.y=.15,x.add(_);for(let S=0;S<6;S++){let M=b(new we(.035,.05,.2,6),"#777d84"),v=S/6*6.283;M.position.set(Math.cos(v)*.5,.17,Math.sin(v)*.5),x.add(M)}return x.visible=!1,l.add(x),x}),this.lp={}}this.wave=[...Array(4)].map(()=>{let h=new ie(f,pu(di.dalga.col,Ri));return h.visible=!1,h.renderOrder=11,l.add(h),h}),this.wv=[];{let h=this.skN=s?260:900,d=new Re;d.setAttribute("position",new Ne(new Float32Array(h*12),3).setUsage(Ts)),d.setAttribute("al",new Ne(new Float32Array(h*4),1).setUsage(Ts));let p=[];for(let b=0;b<h;b++){let g=b*4;p.push(g,g+1,g+2,g+1,g+3,g+2)}d.setIndex(p),this.sk=new ie(d,new _e({transparent:!0,depthWrite:!1,side:be,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"})),this.sk.frustumCulled=!1,this.sk.renderOrder=1.2,l.add(this.sk),this.skI=0,this.skL={}}this.bl=[...Array(28)].map(()=>{let h=new Re;h.setAttribute("position",new Ne(new Float32Array(90),3));let d=[];for(let b=0;b<14;b++)d.push(b*2,b*2+1,b*2+2,b*2+1,b*2+3,b*2+2);h.setIndex(d);let p=new ie(h,new Xe({color:new Dt(3,5,9),transparent:!0,blending:fi,depthWrite:!1,side:be,fog:!1}));return p.visible=!1,p.frustumCulled=!1,l.add(p),{m:p,l:0}});{let h=[],d=[];for(let b=0;b<64;b++){let g=b/64*6.283+Math.random()*.08,m=.006+Math.random()*.012,x=.62+Math.random()*.32;for(let[y,_]of[[x,0],[1.7,-m],[1.7,m]])h.push(Math.cos(g+_)*y,Math.sin(g+_)*y,0),d.push(b,y===x?0:1)}let p=new Re;p.setAttribute("position",new re(h,3)),p.setAttribute("q",new re(d,2)),this.lines=new ie(p,new _e({uniforms:{a:{value:0},t:{value:0},c:{value:new Dt}},transparent:!0,depthTest:!1,depthWrite:!1,blending:fi,side:be,vertexShader:"attribute vec2 q;varying float v;uniform float t;void main(){float n=fract(sin(q.x*12.99+floor(t*22.)*7.3)*4375.5);v=q.y*step(.52,n)*n;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying float v;uniform float a;uniform vec3 c;void main(){gl_FragColor=vec4(c*v*a*.09,1.);}"})),this.lines.frustumCulled=!1,this.lines.renderOrder=60,this.lines.visible=!1,l.add(this.lines)}i&&(this.rt=new Ve(16,16,{type:Ke,samples:4}),this.cmp=new Fl(a,this.rt),this.cmp.addPass(new xu(this)),this.bloom=new yr(new Wt(256,256),.15,.5,1.05),this.cmp.addPass(this.bloom),this.fin=new gu,this.cmp.addPass(this.fin)),this.tc=new Dt,this.ze=new xe().makeScale(0,0,0),this.mm=new xe,this.o=new Pe,this.o.rotation.order="YXZ",this.w=new Pe,this.nc=ya.map(h=>h[1]&&h[1]!=="oto"?ln(h[1]):null),this.tcN=kl.map(h=>ln(h[1])),this.load(zd())}load(t){if(t===this.ti)return;va(t),this.ti=t,this.world&&(this.s.remove(this.world.g),this.world.g.traverse(i=>{if(i.isInstancedMesh&&i.dispose(),i.geometry&&i.geometry.dispose(),i.material){for(let s of["map","roughnessMap","normalMap"])i.material[s]&&i.material[s].isCanvasTexture&&i.material[s].dispose();i.material.dispose()}}),this.envT&&this.envT.dispose(),this.skyT.dispose());let e=this.th=Gl[zt.theme];this.s.fog.color.set(e.fog),this.s.fog.density=e.fd,this.skyT=tu(this.r,e,this.q==="yuksek"?4096:2048),this.envT=this.std?eu(this.r,this.skyT):null,this.s.environment=this.envT&&this.envT.texture,this.s.environmentIntensity=e.env,this.r.toneMappingExposure=e.exp,this.bloom&&(this.bloom.strength=e.bloom),this.fin&&(this.fin.u.sat.value=e.sat),this.sd=new H(...e.sun[0]).normalize(),this.sun.color.set(e.sun[1]),this.sun.intensity=e.sun[2]*(this.std?1:.8),this.hem.color.set(e.hemi[0]),this.hem.groundColor.set(e.hemi[1]),this.hem.intensity=e.hemi[2]*(this.std?.5:3.6),this.sc.clear(),this.flip.L.length=this.spk.L.length=this.deb.L.length=0;{let i=this.flip.u,s=e.sun[2]*.2;i.sun.value.set(e.sun[1]).multiplyScalar(s*3.1),i.amb.value.set(e.hemi[0]).multiplyScalar(.34*e.env),i.fog.value.set(e.fog),i.fd.value=e.fd}this.world=Jd(this.q,this.skyT),this.s.add(this.world.g),this.park(),this.P.length=0,this.sk.geometry.attributes.al.array.fill(0),this.sk.geometry.attributes.al.needsUpdate=!0,this.skL={}}park(){let t=this.world.parked;if(!t.length)return;let e=[9,10,4,8,2,5,3],i=["#c9ccce","#23262a","#6d7378","#5a2320","#24364d","#8b8574"],s=new Pe,r=this.world.g,a={};t.forEach((h,d)=>{let p=Math.floor(h[0]/190)+"_"+Math.floor(h[2]/190)+"_"+d%2;(a[p]=a[p]||[]).push(h)});let l=0,o=this.q==="yuksek"?"orta":this.q,u=au(o,"#ffffff",0),c=Ma(o,null),f=ou(o,u.u);for(let h in a){let d=a[h],p=this.geo[e[l++%e.length]],b=(m,x,y,_)=>{let S=new yi(m.clone(),x,y);return _(S),S.receiveShadow=!0,S.computeBoundingSphere(),r.add(S),S},g=m=>d.forEach((x,y)=>{s.position.set(x[0],x[1],x[2]),s.rotation.set(0,x[3],0),s.scale.setScalar(1),s.updateMatrix(),m.setMatrixAt(y,s.matrix),m.material===u&&m.setColorAt(y,ln(i[x[5]]))});for(let[m,x]of[["paint",u],["det",c],["glass",f]])if(p.lod[2][m]){let y=b(p.lod[2][m],x,d.length,g);y.castShadow=m==="paint"}b(p.wh[2],c,d.length*4,m=>d.forEach((x,y)=>{for(let _=0;_<4;_++){let S=_<2?0:1,M=(_%2?1:-1)*p.tr[S],v=p.wb[S],w=Math.sin(x[3]),R=Math.cos(x[3]);s.position.set(x[0]+R*M+w*v,x[1]+p.wr,x[2]-w*M+R*v),s.rotation.set(0,x[3]+(_%2?0:Math.PI),0),s.scale.setScalar(p.wr),s.updateMatrix(),m.setMatrixAt(y*4+_,s.matrix)}}))}}resize(t,e,i){let s=Math.max(2,Math.round(t*i)),r=Math.max(2,Math.round(e*i));s===this.W&&r===this.H||(this.W=s,this.H=r,this.r.setSize(s,r,!1),this.cmp&&this.cmp.setSize(s,r))}setCars(t){for(let e of this.cars)this.s.remove(e.g),e.mats.forEach(i=>i.dispose());this.P.length=0,this.cars=t.map(e=>{let i=this.geo[e.car],s=new ci;s.rotation.order="YXZ";let r=ln(Mi[e.col]),a=lu(this.q,Mi[e.col],e.kap),l=new Xe({color:"#ff1a2a"}),o=ep(di.kalkan.col),u=new Hr,c=[0,1,2].map(d=>{let p=cu(i,d,a,this.mHL,l);return u.addLevel(p,[0,20,55][d],.05),p});s.add(u);let f=su[e.rim|0],h=new ie(this.sph,o);return h.position.y=.65,h.visible=!1,h.renderOrder=12,s.add(h),this.s.add(s),{g:s,G:i,lod:u,lv:c,car:e.car,wk:null,wm:f<0||f===void 0?e.car:f,wi:[],col:r,tl:l,S:h,sh:o,paint:a.paint,dm:a.dm,mats:[a.paint,a.det,a.glass,l,o],spin:0,ax:0,pv:0,num:e.num||0,neon:(e.neon|0)===1?r:this.nc[e.neon|0],nit:this.tcN[e.nit|0]||this.tcN[0],heal:0}}),this.skL={},this.deb.L.length=0;try{this.r.compile(this.s,this.cc=this.cc||new ai)}catch{}}dent(t,e,i,s,r){let a=this.cars[t],l=this.S&&this.S.cars[t];if(!a||!l||l.shield>0)return;let o=a.G,u=Math.sin(l.h),c=Math.cos(l.h),f=e-l.x,h=s-l.z,d=(y,_,S)=>y<_?_:y>S?S:y,p=f*c-h*u,b=f*u+h*c;p=d(p,-o.wd,o.wd),b=d(b,o.zb+.1,o.zf-.1),Math.abs(p)<o.wd*.7&&Math.abs(b)<o.zf*.7&&(Math.abs(p)/o.wd>Math.abs(b)/o.zf?p=Math.sign(p||1)*o.wd:b=b>0?o.zf-.1:o.zb+.1);let g=d(i-l.y,.45,.85),m=a.dm.uI.value,x=0;for(let y=0;y<6;y++){if(m[y].w>.01&&Math.hypot(m[y].x-p,m[y].z-b)<.75){m[y].w=Math.min(.36,m[y].w+r*.7);return}m[y].w<m[x].w&&(x=y)}m[x].set(p,g,b,Math.min(.34,r))}blast(t,e,i,s,r,a={}){let l=this.flip,o=f=>Math.round(f*(this.std?1:.45)),u=a.vx||0,c=a.vz||0;l.add({gy:s,x:t,y:e+r*.2,z:i,vx:u*.35,vz:c*.35,vy:1.4,L:q(1.25,1.5),s0:r*1.05,s1:r*1.6,f0:0,f1:34,h:1.28,r:.2,g:.18,b:.17,dr:1.2});for(let f=0;f<o(4);f++){let h=q(0,6.28),d=q(.12,.3)*r;l.add({gy:s,x:t+Math.cos(h)*d,y:e+q(0,.25)*r,z:i+Math.sin(h)*d,vx:u*.4+Math.cos(h)*r*.35,vz:c*.4+Math.sin(h)*r*.35,vy:q(.5,3),L:q(.8,1.3),s0:r*.5,s1:r*q(.8,1.1),f0:1,f1:33,h:1.2,r:.17,g:.155,b:.145,dr:2,rot:q(-.6,.6),dl:q(0,.09)})}for(let f=0;f<o(a.sm===void 0?5:a.sm);f++)l.add({gy:s,x:t+q(-.2,.2)*r,y:e+q(.1,.4)*r,z:i+q(-.2,.2)*r,vx:u*.15+q(-.7,.7),vz:c*.15+q(-.7,.7),vy:q(1.2,3),L:q(2.2,3.8),s0:r*.55,s1:r*q(1.1,1.7),f0:19,f1:35,h:.5,r:.105,g:.1,b:.097,a:.85,rot:q(-1,1),vr:q(-.2,.2),dl:q(.15,.5)});for(let f=0;f<o(9);f++){let h=f/9*6.28+q(-.2,.2);l.add({gy:s,x:t+Math.cos(h)*r*.2,y:s+.4,z:i+Math.sin(h)*r*.2,vx:Math.cos(h)*r*1.9,vz:Math.sin(h)*r*1.9,vy:.3,dr:3.4,L:q(.7,1.1),s0:r*.18,s1:r*.55,f0:24,f1:35,h:0,r:.42,g:.41,b:.4,a:.25,rot:q(0,6)})}this.spk.burst(t,e+.3,i,o(a.sp||42),r*2.6,r*1.9,s,u*.4,c*.4,1),a.nosc||this.sc.add(t,s,i,r*.72,a.pt||0,a.ph||0),this.flash(t,e+1,i,r*34,.5,"#ff9a48"),this.part(t,e+.4,i,0,0,0,.09,r*.8,r*1.5,2.6,1.9,1.1,0,0)}flash(t,e,i,s,r,a){if(!this.pl.length)return;let l=this.pl[0];for(let o of this.pl)o.t<l.t&&(l=o);l.l.position.set(t,e,i),l.l.color.set(a),l.p=s,l.t=l.L=r}chunks(t,e,i,s,r,a,l,o=0,u=0){let c=this.cars[t],f=this.deb,h=ln("#101114"),d=ln("#a9c0c8");for(let p=0;p<Math.round(r*(this.std?1:.5));p++){let b=q(0,6.28),g=q(.25,1)*a;f.add(e,i,s,o+Math.cos(b)*g,q(1.5,1)*a*.55+q(0,3),u+Math.sin(b)*g,p%4===3?q(.05,.12):q(.14,.42),p%4===3?d:p%2&&c?c.col:h,l,p%4===3?1.6:4.2)}}part(t,e,i,s,r,a,l,o,u,c,f,h,d,p,b){this.P.length>1100&&this.P.shift(),this.P.push({x:t,y:e,z:i,vx:s,vy:r,vz:a,l,L:l,s0:o,s1:u,r:c,g:f,b:h,a:d,k:p||0,gr:b&&b.gr||0,dr:b&&b.dr||0,rot:b&&b.rot||0,gy:e-1})}ring(t,e,i,s,r,a){let l=this.rm[(this.ri=(this.ri||0)+1)%10];l.visible=!0,l.position.set(t,e,i),l.material.uniforms.c.value.set(a),this.rings=this.rings.filter(o=>o.m!==l),this.rings.push({m:l,r:s,l:r,L:r})}events(t){for(let e of t){let i=f=>Math.round(f*(this.std?1:.5)),s=e.c!==void 0&&this.cars[e.c];if(s&&e.t==="block"&&(s.blk=1),s&&e.t==="use"&&e.k==="tamir"){s.heal=1;for(let f of s.dm.uI.value)f.w*=.35}(e.t==="bolt"||e.t==="zap")&&this.bolt(e.x,e.y,e.z,e.t==="zap"?9:46);let r=s&&this.S&&this.S.cars[e.c],a=r?r.ry:(e.y||0)-1,l=this.flip,o=r?r.v*.6:0,u=r?Math.sin(r.h)*o:0,c=r?Math.cos(r.h)*o:0;if(e.t==="land"&&e.p>5){for(let f=0;f<i(Math.min(9,e.p*.7));f++){let h=q(0,6.28),d=q(2,5);l.add({gy:e.y,x:e.x+Math.cos(h),y:e.y+.3,z:e.z+Math.sin(h),vx:Math.cos(h)*d+u*.5,vz:Math.sin(h)*d+c*.5,vy:q(.2,1),dr:2,L:q(.6,1.1),s0:.7,s1:q(1.8,3),f0:25,f1:35,h:0,r:.62,g:.58,b:.52,a:.4,rot:q(0,6)})}e.p>12&&this.spk.burst(e.x,e.y+.1,e.z,i(18),7,3,e.y,u,c,.5)}if(e.t==="sbreak"){let f=on.kalkan;for(let h=0;h<i(e.q?8:34);h++){let d=q(0,6.28),p=q(3,10);this.spk.add(e.x+Math.cos(d)*1.5,e.y+q(.2,1.6),e.z+Math.sin(d)*1.5,u*1.4+Math.cos(d)*p,q(1,6),c*1.4+Math.sin(d)*p,q(.3,.7),e.y,.05,.9,f)}}if(e.t==="fall"&&zt.theme==="sahil")for(let f=0;f<i(24);f++)this.part(e.x+q(-2,2),-2,e.z+q(-2,2),q(-3,3),q(6,17),q(-3,3),q(.7,1.2),1,3,.5,.55,.6,.35,2,{gr:20});if(e.t==="boom"){let f=e.vx||0,h=e.vz||0;if(this.blast(e.x,e.y,e.z,a,8.2,{vx:f,vz:h,sp:60,sm:7,ph:r?r.h:0}),s){this.chunks(e.c,e.x,e.y+.2,e.z,26,10,a,f*.45,h*.45),s.wk={t:0,x:0,y:0,z:0,vx:f*.42,vy:q(7.5,9.5),vz:h*.42,rx:0,ry:0,rz:0,wx:q(2.5,4.5)*(Math.random()<.5?1:-1),wy:q(-1.6,1.6),wz:q(-3,3)};for(let d=0;d<6;d++)s.dm.uI.value[d].w<.2&&s.dm.uI.value[d].set(q(-1,1)*s.G.wd,q(.45,1),q(s.G.zb,s.G.zf),q(.18,.32));s.dm.uD.value=1;for(let d=0;d<(this.std?3:1);d++){let p=q(0,6.28);this.deb.add(e.x,e.y,e.z,f*.6+Math.cos(p)*7,q(5,11),h*.6+Math.sin(p)*7,1,s.col,a,4.5,{m:s.wm,r:s.G.wr})}}}else if(e.t==="burst"){let f=(e.y||0)-(e.k==="mayin"?.5:.9);if(e.k==="atis"){this.spk.burst(e.x,e.y,e.z,i(16),10,7,f,0,0,.4),l.add({x:e.x,y:e.y,z:e.z,vy:1,L:.4,s0:.8,s1:2.4,f0:3,f1:30,h:1.1,r:.4,g:.38,b:.36,a:.9});for(let h=0;h<2;h++)l.add({x:e.x+q(-.3,.3),y:e.y,z:e.z+q(-.3,.3),vy:q(.6,1.6),L:q(.6,1),s0:.8,s1:2.6,f0:22,f1:35,h:0,r:.4,g:.38,b:.36,a:.5,rot:q(0,6)});this.flash(e.x,e.y+.5,e.z,50,.16,"#ffb468")}else{this.blast(e.x,e.y,e.z,f,e.k==="varil"?7.4:e.k==="mayin"?6.2:5.4,{sp:e.k==="varil"?46:34,sm:e.k==="varil"?6:3});let h=on[e.k];if(h)this.flash(e.x,e.y+1.2,e.z,120,.22,di[e.k].col),this.part(e.x,e.y,e.z,0,0,0,.16,4,8,h.r*1.3+.3,h.g*1.3+.3,h.b*1.3+.3,0,0);else{let d=ln("#8c2a16");for(let p=0;p<i(7);p++)this.deb.add(e.x,e.y+.3,e.z,q(-9,9),q(5,11),q(-9,9),q(.3,.6),d,f,4)}}}else if(e.t==="hit"){if(s&&r){let f=q(0,6.28);e.p>.6&&this.dent(e.c,e.x+Math.cos(f)*2,e.y,e.z+Math.sin(f)*2,.07+.09*Math.min(1.6,e.p)),this.chunks(e.c,e.x,e.y,e.z,e.p>1.1?9:4,6,a,u,c)}}else if(e.t==="wave"){this.wv.push({c:e.c,r:1});for(let f=0;f<i(16);f++){let h=f/16*6.28;l.add({gy:e.y,x:e.x,y:e.y+.4,z:e.z,vx:Math.cos(h)*32+u,vz:Math.sin(h)*32+c,vy:.5,dr:2.6,L:q(.6,.9),s0:1,s1:4,f0:25,f1:35,h:0,r:.66,g:.6,b:.74,a:.4,rot:q(0,6)})}this.flash(e.x,e.y+1.4,e.z,150,.4,di.dalga.col)}else if(e.t==="scrape"){let f=e.p;if(this.spk.burst(e.x,e.y,e.z,Math.min(i(34),3+f*1.5|0),3+f*.35,2+f*.22,a,u,c,.55),f>4&&(this.dent(e.c,e.x,e.y,e.z,Math.min(.2,f*.0105)),e.o>=0&&this.dent(e.o,e.x,e.y,e.z,Math.min(.2,f*.0105))),f>8){this.chunks(e.c,e.x,e.y+.1,e.z,Math.min(12,f*.45),3+f*.16,a,u*.8,c*.8);for(let h=0;h<i(3);h++)l.add({x:e.x,y:e.y,z:e.z,vx:u*.5+q(-1,1),vz:c*.5+q(-1,1),vy:q(.5,1.5),dr:1.5,L:q(.6,1.1),s0:.6,s1:q(1.8,3),f0:24,f1:35,h:0,r:.55,g:.53,b:.5,a:.4,rot:q(0,6)})}f>15&&this.flash(e.x,e.y+.4,e.z,34,.1,"#ffd9a0")}else if(e.t==="spark")this.spk.burst(e.x,e.y,e.z,i(12),9,7,(e.y||0)-.8,0,0,.4);else if(e.t==="pick"){let f=on[e.k];for(let h=0;h<i(16);h++){let d=h/16*6.28;this.spk.add(e.x,e.y,e.z,u*1.3+Math.cos(d)*5,q(.5,5),c*1.3+Math.sin(d)*5,q(.25,.5),e.y-1.4,.035,.9,f)}this.part(e.x,e.y,e.z,u,0,c,.2,1.2,3,f.r*.5,f.g*.5,f.b*.5,0,0)}else if(e.t==="block")this.ring(e.x,e.y+.5,e.z,5,.3,di.kalkan.col);else if(e.t==="spawn"){if(s){s.wk=null;for(let f of s.dm.uI.value)f.w=0;s.dm.uB.value=0,s.dm.uD.value=0}for(let f=0;f<i(7);f++){let h=f/7*6.28;l.add({gy:e.y,x:e.x,y:e.y+.3,z:e.z,vx:Math.cos(h)*7,vz:Math.sin(h)*7,vy:.4,dr:3,L:.7,s0:.8,s1:2.6,f0:26,f1:35,h:0,r:.8,g:.8,b:.8,a:.32,rot:q(0,6)})}}else if(e.t==="use"&&(e.k==="atis"||e.k==="gudum")&&r){let f=e.b?-1:1,h=e.k==="atis"?2.7:2.9,d=e.x+Math.sin(r.h)*h*f,p=e.z+Math.cos(r.h)*h*f,b=e.y+.75,g=r.v;l.add({x:d,y:b,z:p,vx:Math.sin(r.h)*g,vz:Math.cos(r.h)*g,L:e.k==="atis"?.16:.3,s0:.5,s1:e.k==="atis"?1.3:2,f0:1,f1:13,h:1.4,r:.2,g:.19,b:.18,a:.95,rot:q(0,6)});for(let m=0;m<i(e.k==="atis"?2:5);m++)l.add({gy:e.y,x:d,y:b,z:p,vx:Math.sin(r.h)*g*.75+q(-1.5,1.5),vz:Math.cos(r.h)*g*.75+q(-1.5,1.5),vy:q(.2,1.2),dr:1.4,L:q(.35,.75),s0:.4,s1:q(1.1,1.9),f0:24,f1:35,h:0,r:.6,g:.59,b:.58,a:.35,rot:q(0,6)});this.spk.burst(d,b,p,i(9),6,3,e.y,Math.sin(r.h)*g,Math.cos(r.h)*g,.22),this.flash(d,b+.3,p,60,.12,"#ffbf78")}else if(e.t==="use"&&e.k==="tamir")for(let f=0;f<16;f++)this.part(e.x+q(-1.3,1.3),e.y+q(0,1),e.z+q(-1.6,1.6),0,q(4,9),0,.6,.6,.1,1.2,1.5,2,0,0);else if(e.t==="fin"){let f=Kt(0);for(let h=0;h<50;h++){let d=ln(Mi[h%10]);this.part(f.x+q(-9,9)*f.tz,f.y+8,f.z+q(-9,9)*-f.tx,q(-4,4),q(2,7),q(-4,4),q(1.4,2.6),.22,.2,d.r*.7,d.g*.7,d.b*.7,.9,2,{gr:6,dr:1.2})}}}}arc(t,e,i,s,r=1){let a=this.bl[this.bi=((this.bi||0)+1)%this.bl.length],l=a.m.geometry.attributes.position,o=l.array,u=e[0]-t[0],c=e[1]-t[1],f=e[2]-t[2],h=Math.hypot(u,c,f)||1,d=q(0,3.14),p=Math.abs(c)>h*.6,b=0,g=0,m=0,x=[];for(let y=0;y<15;y++){let _=y/14,S=Math.sin(_*Math.PI)*.75+.25*(1-_);y===0||y===14?b=g=m=0:(b=b*.55+q(-1,1)*h*.05*r*S,m=m*.55+q(-1,1)*h*.05*r*S,g=p?0:g*.55+q(-1,1)*h*.05*r*S);let M=t[0]+u*_+b,v=t[1]+c*_+g,w=t[2]+f*_+m;x.push([M,v,w]);for(let R of[0,1]){let E=(y*2+R)*3,L=(R?1:-1)*i*(1.15-_*.65);o[E]=M+(p?Math.cos(d)*L:0),o[E+1]=v+(p?0:L),o[E+2]=w+(p?Math.sin(d)*L:0)}}return l.needsUpdate=!0,a.l=s,a.m.visible=!0,x}bolt(t,e,i,s,r){let a=[t,e+.05,i];if(r){this.arc([t+q(-1.5,1.5),e+s,i+q(-1.5,1.5)],a,.06,.1,1.3),this.spk.burst(t,e+.1,i,3,5,4,e,0,0,.35);return}let l=[t+q(-.12,.12)*s,e+s,i+q(-.12,.12)*s],o=s>20?.27:.1,u=this.arc(l,a,o,.3);for(let c=0;c<(s>20?5:2);c++){let f=u[3+(Math.random()*8|0)],h=s*q(.1,.24);this.arc(f,[f[0]+q(-h,h),Math.max(e+.3,f[1]-s*q(.12,.3)),f[2]+q(-h,h)],o*.45,.18,1.2)}if(this.std)for(let c=2;c<14;c+=3){let f=u[c];this.part(f[0],f[1],f[2],0,0,0,.26,s*.16,s*.1,.09,.19,.36,0,0)}if(this.part(t,e+.5,i,0,0,0,.12,3,5,.7,1.3,2.4,0,0),this.flash(t,e+3,i,s>20?420:90,.3,"#8fc4ff"),s>20){this.sc.add(t,e,i,4);for(let c=0;c<22;c++){let f=q(0,6.28),h=q(3,11);this.spk.add(t,e+.2,i,Math.cos(f)*h,q(2,9),Math.sin(f)*h,q(.25,.7),e,.04,1.2,on.simsek)}for(let c=0;c<(this.std?5:2);c++)this.flip.add({gy:e,x:t+q(-.5,.5),y:e+.4,z:i+q(-.5,.5),vx:q(-2,2),vz:q(-2,2),vy:q(.6,2),dr:1.5,L:q(.8,1.4),s0:.8,s1:q(2.5,4),f0:23,f1:35,h:0,r:.4,g:.42,b:.46,a:.4,rot:q(0,6)})}}skid(t,e,i,s,r,a,l){let o=t*2+e,u=this.skL[o],c=.13,f=[i[0]-l*c,s,i[2]+a*c,i[0]+l*c,s,i[2]-a*c];if(r<=0){this.skL[o]=null;return}if(!(u&&Math.hypot(u.a[0]-f[0],u.a[2]-f[2])<.7)){if(u&&Math.hypot(u.a[0]-f[0],u.a[2]-f[2])<6){let h=this.skI=(this.skI+1)%this.skN,d=this.sk.geometry.attributes.position,p=this.sk.geometry.attributes.al;d.array.set(u.a,h*12),d.array.set(f,h*12+6),p.array.set([u.l,u.l,r,r],h*4),this.skD=1}this.skL[o]={a:f,l:r}}}update(t,e){this.S=t,this.time+=e;for(let o of this.wm)o[0].count=o[1].count=0;for(let o of this.pl)(o.t>0||o.l.intensity>0)&&(o.t=Math.max(0,o.t-e),o.l.intensity=o.p*(o.t/o.L)**2);this.world.tick(this.time),this.lines.material.uniforms.t.value=this.time;let i=this.sp,s=this.o,r=this.w,a=this.time;i.begin();for(let o of this.world.lamps)i.add(o[0],o[1],o[2],o[3]||1.7,.9*this.th.lamp,.68*this.th.lamp,.4*this.th.lamp,0,0);{let o=(Math.sin(a*3)*.5+.5)**2;for(let u of this.world.reds)i.add(u[0],u[1],u[2],1.3,1.5*o,.09*o,.05*o,0,0)}if(e>0)for(let o of Vl)Math.random()<.016*e*60&&this.flip.add({x:o[0],y:o[1],z:o[2],vx:q(2,4),vy:q(3.5,5.5),vz:q(-1,1),L:q(6,9),s0:6,s1:28,f0:18,f1:35,h:0,r:.7,g:.7,b:.69,a:.5,rot:q(-1,1)});t.hz.forEach(o=>{o.k==="alev"&&(o.on?(i.add(o.x,o.y+1,o.z,4,.22,.08,.015,0,0),e>0&&Math.random()<e*(this.std?34:14)&&this.flip.add({x:o.x+q(-.6,.6),y:o.y+.5,z:o.z+q(-.6,.6),vy:q(8,12),L:q(.45,.75),s0:1.6,s1:q(3.4,4.6),f0:3,f1:27,h:1.35,r:.2,g:.18,b:.17,a:.95,rot:q(-.7,.7)})):i.add(o.x,o.y+.4,o.z,2.6,.7,.22,.03,0,0))}),this.world.barrels.forEach((o,u)=>{o.visible=!t.solids[u].off});{let o=this.pd,u=0,c=0;t.pads.forEach((f,h)=>{let d=on[f.type];if((f.yer===void 0?f.yer=Math.abs(f.y-Kt(f.s,0).y)<2.4:f.yer)&&c<60&&(s.position.set(f.x,f.y+.05,f.z),s.rotation.set(0,0,0),s.scale.setScalar(1),s.updateMatrix(),o.taban.setMatrixAt(c,s.matrix),o.isik.setMatrixAt(c,s.matrix),o.isik.setColorAt(c++,this.tc.copy(d).multiplyScalar(f.cd>0?.12:1.3))),f.cd>0||u>=60)return;let b=f.y+1.3+Math.sin(a*2.1+h)*.09;s.position.set(f.x,b,f.z),s.rotation.set(0,a*1.5+h,0),s.scale.setScalar(1),s.updateMatrix(),o.halka.setMatrixAt(u,s.matrix),o.ic.setMatrixAt(u,s.matrix),o.ic.setColorAt(u++,this.tc.copy(d).multiplyScalar(1.15)),i.add(f.x,b,f.z,1.32,d.r*.95+.18,d.g*.95+.18,d.b*.95+.18,.55,8+br.indexOf(f.type)),i.add(f.x,b,f.z,2.3,d.r*.12,d.g*.12,d.b*.12,0,0)});for(let f in o){let h=o[f];h.count=f==="halka"||f==="ic"?u:c,h.visible=h.count>0,h.instanceMatrix.needsUpdate=!0,(f==="ic"||f==="isik")&&(h.instanceColor.needsUpdate=!0)}}let l={};{let o=t.cars.map((u,c)=>{let f=1e9;for(let h of this.views){let d=h.cam.position;f=Math.min(f,(d.x-u.x)**2+(d.z-u.z)**2)}return[f,c]}).sort((u,c)=>u[0]-c[0]);for(let u=0;u<Math.min(o.length,this.q==="yuksek"?6:this.views.length>1?4:3);u++)o[u][0]<3600&&(l[o[u][1]]=1)}e>0&&this.fl.begin(a),t.cars.forEach((o,u)=>{let c=this.cars[u];if(!c)return;let f=o.dead>0,h=f&&c.wk,d=!!h||!f&&!(o.ghost>0&&Math.floor(a*14)%2);c.g.visible=d;let p=c.G,b=o.air?o.ry:o.y,g=Math.max(0,o.y-b),m=Math.sin(o.h),x=Math.cos(o.h);e>0&&(c.ax+=((o.v-c.pv)/e-c.ax)*Math.min(1,e*7),c.pv=o.v);let y=Math.max(-.035,Math.min(.05,-c.ax*.0011));s.position.set(o.x,o.y,o.z),s.rotation.set(o.pitch,o.h,0),s.scale.setScalar(1),s.updateMatrix();let _=this.bm=(this.bm||new xe).copy(s.matrix);if(h){h.t+=e,h.vy-=18*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e,h.rx+=h.wx*e,h.ry+=h.wy*e,h.rz+=h.wz*e;let I=.25+.5*Math.abs(Math.sin(h.rz))+.35*(1-Math.abs(Math.cos(h.rz)))+.3*Math.abs(Math.sin(h.rx));h.y<I-.2&&h.vy<0&&(h.y=I-.2,h.vy<-3&&(this.spk.burst(o.x+h.x,o.ry+.1,o.z+h.z,this.std?26:9,8,5,o.ry,h.vx,h.vz,.7),this.chunks(u,o.x+h.x,o.ry+.4,o.z+h.z,5,6,o.ry,h.vx*.6,h.vz*.6)),h.vy*=-.3,h.vx*=.62,h.vz*=.62,h.wx*=.5,h.wy*=.6,h.wz*=.5),c.g.position.set(o.x+h.x,o.ry+h.y,o.z+h.z),c.g.rotation.set(h.rx,o.h+h.ry,h.rz),c.dm.uB.value=Math.min(1,h.t*2.4),c.dm.uD.value=1,e>0&&Math.random()<e*(this.std?26:10)&&this.flip.add({gy:o.ry,x:o.x+h.x+q(-.7,.7),y:o.ry+h.y+.6,z:o.z+h.z+q(-.9,.9),vx:h.vx*.4,vz:h.vz*.4,vy:q(2,4.5),L:q(.7,1.3),s0:1.5,s1:q(3.4,5),f0:4,f1:34,h:1.25,r:.085,g:.08,b:.077,a:.92,rot:q(-.8,.8)})}else{c.g.position.set(o.x,o.y+(o.sus||0)*.55,o.z),c.g.rotation.set(o.pitch+y,o.h,-o.roll);let I=1-o.hp/oi[o.car].hp;c.dm.uD.value+=(Math.max(0,I*1.05-.1)-c.dm.uD.value)*Math.min(1,e*4+.001),c.dm.uB.value=Math.max(0,I-.72)*.9}c.heal=Math.max(0,c.heal-e*1.4),c.paint.u.uH.value=c.heal>0?1:0,c.paint.u.uT.value=1-c.heal,c.blk=Math.max(0,(c.blk||0)-e*3.5),c.sh.uniforms.a.value=this.std?.85:.5,c.sh.uniforms.h.value=c.blk,c.sh.uniforms.t.value=a%100,c.spin+=o.v*e/p.wr;{let I=c.lv[0].userData.sw;I&&(I.rotation.z+=(o.in.st*1.7-I.rotation.z)*Math.min(1,e*12))}if(c.tl.color.setRGB(1,.03,.025).multiplyScalar(h?.05:o.in.b?5.5:.9),c.S.visible=o.shield>0,c.S.visible){let I=1+c.blk*.14;c.S.scale.set(1.6*I,p.top*.95*I,p.len*.58*I)}let S=d&&!h?1:0,M=o.air?0:o.pitch,v=S/(1+g*.16);s.position.set(o.x,b+.035,o.z),s.rotation.set(M,o.h,0),s.scale.set(3.5*v,1,p.len*1.36*v),s.updateMatrix(),this.dSh.setMatrixAt(u,s.matrix);let w=o.nitro>0||o.bo?c.nit:o.shock>0?on.simsek:o.shield>0?on.kalkan:null,R=w||c.neon||kv;s.scale.set(4.6*S,1,7*S),s.updateMatrix(),this.dUG.setMatrixAt(u,s.matrix),this.dUG.setColorAt(u,this.tc.copy(R).multiplyScalar((w?.17:.2)*(zt.theme==="sahil"?.6:1)/(1+g*.35)));let E=l[u]?1:0;if(s.scale.set(12*S*E,1,20*S*E*(o.air?.6:1)),s.position.x+=m*11.8,s.position.z+=x*11.8,s.position.y-=Math.sin(M)*11.8-.02,s.rotation.y=o.h+Math.PI,s.rotation.x=-M,s.updateMatrix(),this.dHL.setMatrixAt(u,zt.theme==="sahil"?this.ze:s.matrix),c.wi.length=0,d){let I=1e9;for(let N of this.views){let z=N.cam.position;I=Math.min(I,(z.x-o.x)**2+(z.z-o.z)**2)}let C=this.wm[c.wm][I<(this.views.length>2?120:380)?0:1];c.g.updateMatrix();for(let N=0;N<4;N++){if(h&&N!==1)continue;let z=N<2,W=N%2?1:-1,D=z?p.wr:p.wrr;r.position.set(W*p.tr[z?0:1],D-(o.air?.09:0),p.wb[z?0:1]),r.rotation.order="YXZ",r.rotation.set(W>0?c.spin%6.283:-c.spin%6.283,(z?-(o.air?0:Math.atan2(o.vl||0,Math.max(7,Math.abs(o.v)))*.85)-o.in.st*(.46-.3*Math.min(1,Math.abs(o.v)/55)):0)+(W>0?0:Math.PI),0),r.scale.setScalar(D),r.updateMatrix(),this.mm.multiplyMatrices(h?c.g.matrix:_,r.matrix),C.count<64&&(C.setMatrixAt(C.count,this.mm),c.wi.push(C,C.count++))}}if(!d||h)return;let L=(I,C,N)=>[o.x-x*I+m*N,o.y+C-N*Math.sin(o.pitch),o.z+m*I+x*N];for(let I of[1,-1]){let C=L(I*p.tl[0],p.tl[1],p.zb-.05);o.in.b&&i.add(C[0],C[1],C[2],.75,.62,.03,.02,0,0),zt.theme!=="sahil"&&(C=L(I*p.hl[0],p.hl[1],p.hl[2]+.04),i.add(C[0],C[1],C[2],.62,.34,.36,.36,0,0))}if(c.num&&i.add(o.x,o.y+p.top+1.45,o.z,1,c.col.r*1.2+.12,c.col.g*1.2+.12,c.col.b*1.2+.12,.9,15+c.num,0,-2-u),o.lock>=0&&t.cars[o.lock]&&!(o.dead>0)){let I=t.cars[o.lock],C=Math.min(1,o.lockT/.5),N=3.2+(1-C)*4;i.add(I.x,I.y+.8,I.z,N,2.4,C<1?1.6:.25,C<1?.5:.15,0,C<1?5:6,C<1?a*3:0,u)}if(e>0){let I=e*60;if(o.nitro>0||o.bo)for(let z of p.exc?[0]:[1,-1]){let W=c.nit,D=o.nitro>0?1.35:1,V=L(z*p.ex[0],p.ex[1],Math.min(p.ex[2],p.zb+.14)-.03),G=(1.7+Math.sin(a*47+u+z)*.2)*D;this.fl.add(V[0],V[1],V[2],V[0]-m*G,V[1]+.16,V[2]-x*G,.18*D,W,u*3.1+z),i.add(V[0]-m*.12,V[1],V[2]-x*.12,.34*D,1.1+W.r*.5,1.1+W.g*.5,1.2+W.b*.5,0,0),i.add(V[0]-m*.3,V[1],V[2]-x*.3,1.1*D,W.r*.24,W.g*.24,W.b*.24,0,0),Math.random()<.25*I&&this.spk.add(V[0],V[1],V[2],m*o.v*.55+q(-1.5,1.5),q(-.3,1.2),x*o.v*.55+q(-1.5,1.5),q(.15,.35),o.y,.025,.8,W)}let C=!o.air&&(o.drift>.3?Math.min(1,Math.abs(o.vl||0)/9):o.in.b&&o.v>24?.28:Math.abs(o.vl||0)>4.2?.3:0);for(let z of[0,1]){let W=L((z?1:-1)*p.tr[1],.2,p.wb[1]);if(this.skid(u,z,W,o.y+.028,C*.7,m,x),C>.12&&Math.random()<(this.std?.36:.18)*I*Math.min(1,C+.25)){let D=zt.theme==="sanayi"?.72:.86;this.flip.add({gy:o.y,x:W[0],y:W[1]+.1,z:W[2],vx:m*o.v*.3+q(-1,1),vz:x*o.v*.3+q(-1,1),vy:q(.5,1.7),dr:1.1,L:q(.8,1.7),s0:.6,s1:q(2.2,3.9),f0:24,f1:35,h:0,r:D,g:D*.99,b:D*.97,a:.3*C+.03,rot:q(0,6),vr:q(-.6,.6)})}}if(o.shock>0){if(Math.random()<.22*I){let z=L(q(-1,1),q(.2,p.top),q(p.zb,p.zf)),W=L(q(-1,1),q(.1,p.top),q(p.zb,p.zf));this.arc(z,W,.05,.08,.5)}if(Math.random()<.6*I){let z=L(q(-1,1),q(.3,1.2),q(-2,2));this.spk.add(z[0],z[1],z[2],m*o.v*.8+q(-4,4),q(0,4),x*o.v*.8+q(-4,4),q(.12,.3),o.y,.03,1.1,on.simsek)}}let N=o.hp/oi[o.car].hp;if(N<.45&&Math.random()<(this.std?.3:.14)*I*(1.2-N)){let z=L(q(-.3,.3),p.hood[1]-.2,p.wb[0]),W=N<.2;this.flip.add({x:z[0],y:z[1],z:z[2],vx:m*o.v*.62,vz:x*o.v*.62,vy:q(1,2.4),L:q(.6,1.1),s0:W?.7:.5,s1:q(1.8,3),f0:W?5:21,f1:35,h:W?1.2:0,r:.15,g:.145,b:.14,a:W?.9:.5,dr:.8,rot:q(-1,1)})}}}),e>0&&(this.fl.end(),this.flip.update(e),this.spk.update(e),this.deb.update(e,(o,u)=>{let c=this.wm[o][1];c.count<64&&c.setMatrixAt(c.count++,u)}));for(let o of this.wm)for(let u of o)u.visible=u.count>0,u.count&&(u.instanceMatrix.needsUpdate=!0);for(let o of[this.dSh,this.dUG,this.dHL])o.count=t.cars.length,o.visible=o.count>0,o.instanceMatrix.needsUpdate=!0;this.skD&&(this.skD=0,this.sk.geometry.attributes.position.needsUpdate=this.sk.geometry.attributes.al.needsUpdate=!0);for(let o of this.bl)o.l>0&&(o.l-=e,o.m.visible=o.l>0&&Math.random()<.8);this.wv=this.wv.filter(o=>{let u=t.cars[o.c];return o.r+=44*e,o.r<18&&u}),this.wave.forEach((o,u)=>{let c=this.wv[u];if(o.visible=!!c,c){let h=t.cars[c.c];o.position.set(h.x,h.y+.3,h.z),o.scale.set(c.r,c.r*.42,c.r),o.material.uniforms.a.value=.22*(1-c.r/19)}let f=this.sw[u];if(f.visible=!!c,c){let h=t.cars[c.c];f.position.set(h.x,h.ry+.12,h.z),f.rotation.set(h.air?0:h.pitch,h.h,0,"YXZ"),f.scale.setScalar(c.r),f.material.uniforms.a.value=1.5*(1-c.r/19),f.material.uniforms.t.value=a%50}}),this.dUG.instanceColor&&(this.dUG.instanceColor.needsUpdate=!0);{let o=0,u={};for(let c of t.shots){let f=on[c.k],h=this.lp[c.id]||[c.x,c.y,c.z],d=c.x-h[0],p=c.y-h[1],b=c.z-h[2],g=Math.hypot(d,p,b);if(u[c.id]=[c.x,c.y,c.z],c.k==="gudum"){let m=this.ms[o++];m&&(m.visible=!0,m.position.set(c.x,c.y,c.z),g>.05&&m.rotation.set(-Math.atan2(p,Math.hypot(d,b)),Math.atan2(d,b),a*5));let x=g>.05?d/g:0,y=g>.05?b/g:0;if(i.add(c.x-x*.75,c.y,c.z-y*.75,1.5,1.9,1.05,.4,0,0),i.add(c.x-x*.7,c.y,c.z-y*.7,.55,3.4,2.8,1.9,0,0),e>0)for(let _=0;_<(this.std?2:1);_++){let S=_/2;this.flip.add({x:c.x-d*S-x,y:c.y-p*S+q(-.06,.06),z:c.z-b*S-y,vx:q(-.5,.5),vy:q(.1,.7),vz:q(-.5,.5),L:q(.55,.95),s0:.4,s1:q(1.3,2),f0:_?22:7,f1:35,h:_?0:.9,r:.62,g:.61,b:.6,a:.42,rot:q(0,6)})}}else if(i.add(c.x,c.y,c.z,1.1,f.r*1.5,f.g*1.5,f.b*1.3,0,0),e>0&&g>.1)for(let m=0;m<2;m++)this.spk.add(c.x-d*m*.5,c.y,c.z-b*m*.5,d/e*.25,q(-.4,.6),b/e*.25,.12,c.y-2,.07,1.5)}for(this.lp=u;o<this.ms.length;o++)this.ms[o].visible=!1}this.mi.forEach((o,u)=>{let c=t.mines[u];if(o.visible=!!c,!c)return;o.position.set(c.x,c.y+.1,c.z);let f=on.mayin,h=Math.sin(a*9+c.x)>.1?1:.12;i.add(c.x,c.y+.42,c.z,.7*h+.2,2.6*h,.22*h,.16*h,0,0),i.add(c.x,c.y+.2,c.z,2.6,.26*h,.03*h,.03*h,0,0),i.add(c.x,c.y+1.7,c.z,.95,f.r*.8,f.g*.8,f.b*.8,.35,8+br.indexOf("mayin"))}),this.domes.forEach((o,u)=>{let c=t.domes[u];if(o.visible=!!c&&!(c.arm>0),c&&c.arm>0&&i.add(c.x,c.y+.5,c.z,9*(1+c.arm),.3,.9,2,0,1),o.visible){if(o.position.set(c.x,c.y,c.z),o.scale.set(4.6,5.2,4.6),e>0&&Math.random()<e*5){let f=q(0,6.28),h=q(.6,3.9);this.bolt(c.x+Math.cos(f)*h,c.y,c.z+Math.sin(f)*h,q(5,9),1)}i.add(c.x,c.y+.4,c.z,8,.03,.12,.3,0,0)}}),this.domeM.uniforms.a.value=.2+.1*Math.sin(a*17)*Math.sin(a*41);for(let o of this.P){if(o.l-=e,o.l<=0)continue;if(o.vy-=o.gr*e,o.dr){let h=Math.exp(-o.dr*e);o.vx*=h,o.vy*=h,o.vz*=h}o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e;let u=1-o.l/o.L,c=1-u*u,f=o.k===2&&o.a>0&&o.r<1?o.a*c*1.05:c;i.add(o.x,o.y,o.z,Dv(o.s0,o.s1,u),o.r*f,o.g*f,o.b*f,o.a*c,o.k,o.rot)}this.P=this.P.filter(o=>o.l>0),this.rings=this.rings.filter(o=>{if(o.l-=e,o.l<=0)return o.m.visible=!1,!1;let u=1-o.l/o.L,c=1-Math.pow(1-u,3);return o.m.scale.set(o.r*c,8*(1-u)+1,o.r*c),o.m.material.uniforms.a.value=(1-u)*2,!0}),i.end()}drawViews(t,e){let i=this.r;i.setScissorTest(!0);for(let s of this.views){let r=Math.round(s.rect[0]*t),a=Math.round(s.rect[1]*e),l=Math.round(s.rect[2]*t),o=Math.round(s.rect[3]*e),u=i.getRenderTarget();if(u?(u.viewport.set(r,a,l,o),u.scissor.set(r,a,l,o),u.scissorTest=!0,i.setRenderTarget(u)):(i.setViewport(r,a,l,o),i.setScissor(r,a,l,o)),s.cam.aspect!==l/o&&(s.cam.aspect=l/o),s.cam.updateProjectionMatrix(),this.world.sky.position.copy(s.cam.position),this.std){let p=this.views.length<=(this.q==="yuksek"?2:1);this.sun.castShadow!==p&&(this.sun.castShadow=p);let b=new H(0,0,-1).applyQuaternion(s.cam.quaternion);b.y=0,b.normalize().multiplyScalar(this.shK*.62);let g=2*this.shK/this.sun.shadow.mapSize.x,m=this.sun.target.position;m.copy(s.cam.position).add(b),m.x=Math.round(m.x/g/8)*g*8,m.y=Math.round(m.y*2)/2,m.z=Math.round(m.z/g/8)*g*8,this.sun.position.copy(m).addScaledVector(this.sd,210),this.sun.target.updateMatrixWorld()}for(let p of this.cars)for(let b of p.lv)for(let g of b.children)g.name==="glass"&&(g.visible=!(s.mode===3&&this.cars[s.own]===p));let c=s.own!==void 0&&this.cars[s.own],f=c&&s.mode===4&&c.g.visible;f&&this.hideCars([s.own],!0);let h=this.views.length>2?8:this.q==="yuksek"?15:10;for(let p of this.cars)p.lod.levels[1].distance=this.q==="dusuk"?c===p&&this.views.length===1?14:7:h;this.sp.m.material.uniforms.me.value=s.own===void 0?-1:s.own,this.lines.visible=(s.sp||0)>.02,this.lines.material.uniforms.a.value=s.sp||0,this.lines.material.uniforms.c.value.set(s.spc||"#ffffff"),this.sp.m.material.uniformsNeedUpdate=!0,i.clear();let d=[];if(s.own!==void 0&&!(s.mode>1)&&!s.back){let p=s.cam.position,b=this.cars[s.own].g,g=s.camH||0,m=Math.sin(g),x=Math.cos(g);this.cars.forEach((y,_)=>{if(_===s.own||!y.g.visible)return;let S=y.g.position.x-p.x,M=y.g.position.z-p.z,v=S*m+M*x,w=Math.abs(-S*x+M*m);v>-4&&v<4.3&&w<2.1&&d.push(_)}),d.length&&this.hideCars(d,!0)}{let p=this.q==="orta"&&this.views.length===1;i.shadowMap.autoUpdate=!p,p&&(this.sf=(this.sf||0)+1)%2&&(i.shadowMap.needsUpdate=!0)}i.render(this.s,s.cam),d.length&&this.hideCars(d,!1),f&&this.hideCars([s.own],!1),u&&(u.scissorTest=!1,u.viewport.set(0,0,t,e),u.scissor.set(0,0,t,e))}i.setScissorTest(!1),i.getRenderTarget()||i.setViewport(0,0,t,e)}hideCars(t,e){let i=this.zero||(this.zero=new xe().makeScale(0,0,0)),s=this.sv=this.sv||{};for(let r of t){let a=this.cars[r];a.g.visible=!e;for(let l=0;l<a.wi.length;l+=2){let o=a.wi[l],u=a.wi[l+1],c=r*8+l;e?(s[c]=s[c]||new xe,o.getMatrixAt(u,s[c]),o.setMatrixAt(u,i)):o.setMatrixAt(u,s[c]),o.instanceMatrix.needsUpdate=!0}}}draw(t){if(this.views=t,this.cmp){this.r.info.autoReset=!1,this.r.info.reset();let e=this.fin.u,i=t.length===1&&t[0].sp||0;e.b.value=Math.min(1,i*.9),e.vg.value=t.length===1?1:0,e.tm.value=this.time%1,this.cmp.render()}else this.drawViews(this.W,this.H)}},sp=["Yak\u0131n takip","Uzak takip","Kaput","\u0130\xE7eriden","Tampon"],Zl=class{constructor(){this.cam=new ai(60,1.7,.3,2600),this.h=null,this.sh=0,this.look=new H,this.dip=0,this.dv=0,this.n=0,this.e=new Xi(0,0,0,"YXZ"),this.pp=new H,this.lk=0}kick(t){this.sh=Math.min(1.2,this.sh+t)}land(t){this.dv-=Math.min(9,t*.45),t>11&&this.kick(Math.min(.5,(t-9)*.045))}update(t,e,i={}){let s=i.mode|0,r=Math.atan2(t.vl||0,Math.max(10,Math.abs(t.v)));(this.h===null||i.snap)&&(this.h=t.h,this.y=t.y,this.v=t.v,this.sd=0,this.nz=0,this.ph=t.h,this.yr=0);let a=t.h-r*.35-this.h;a=Math.atan2(Math.sin(a),Math.cos(a)),this.h+=a*(1-Math.exp(-e*(t.drift>.3?4.6:7)));let l=t.h-this.ph;l=Math.atan2(Math.sin(l),Math.cos(l)),this.ph=t.h,e>0&&(this.yr+=(l/e-this.yr)*(1-Math.exp(-e*3.6))),this.y+=(t.y-this.y)*(1-Math.exp(-e*(t.air?8:18))),this.v+=(t.v-this.v)*(1-Math.exp(-e*3.5)),this.sh*=Math.exp(-e*6);let o=t.nitro>0?1:t.bo?.6:0;this.nz+=(o-this.nz)*(1-Math.exp(-e*4)),this.dv+=(-120*this.dip-14*this.dv)*e,this.dip+=this.dv*e,this.n+=e*29;let u=Math.min(1.3,Math.max(0,this.v)/62),c=this.sh*this.sh*.42,f=b=>Math.sin(this.n*b)*Math.cos(this.n*b*.73+b)*c,h=i.geo,d=i.back?Math.PI:0,p;if(s<2||!h||t.dead>0){this.wr=(this.wr||0)+((t.dead>0?1:0)-(this.wr||0))*(1-Math.exp(-e*3));let b=s===1,g=h?Math.max(0,h.top-1.35)*.55:0,m=(b?7.9:5.5)+u*.55+this.nz*.45+g*1.6+this.wr*3.2+(h?Math.max(0,-h.zb-2.3)*.8:0),x=(b?2.75:1.95)+g+(t.air?.25:0)+this.wr*1.1,y=this.h+d,_=Math.sin(y),S=Math.cos(y),M=d?0:Math.max(-1.6,Math.min(1.6,-this.yr*1.8));this.cam.position.set(t.x-_*m+f(1.3),this.y+x+this.dip*.4+f(1.7),t.z-S*m+f(1.1)),this.look.set(t.x+_*8-S*M,this.y+(b?.9:1)+this.dip*.2,t.z+S*8+_*M),this.cam.near!==.3&&(this.cam.near=.3),this.cam.up.set(0,1,0),this.cam.lookAt(this.look),c>.01&&this.cam.rotateZ(f(.9)*.05),p=56+u*9+this.nz*7+(i.wide?4:0)}else{let b=s===2?h.hood:s===3?h.eye:h.front;this.e.set(t.pitch*(s===3?.85:1),t.h,-(t.roll||0)*(s===3?.7:1)),this.pp.set(b[0],b[1]+(t.sus||0)*.4+this.dip*.08,d&&s===4?h.back[0]-.1:b[2]).applyEuler(this.e),this.cam.position.set(t.x+this.pp.x+f(1.3)*.4,t.y+this.pp.y+f(1.7)*.4,t.z+this.pp.z+f(1.1)*.4),this.lk+=((d?0:-this.yr*.22-r*.3)-this.lk)*(1-Math.exp(-e*7)),this.e.set(-t.pitch*(s===3?.85:1)-.035,t.h+Math.PI+d+this.lk,(t.roll||0)*(s===3?.6:.85)),this.cam.quaternion.setFromEuler(this.e);let g=s===3?.05:.12;this.cam.near!==g&&(this.cam.near=g),p=(s===3?66:62)+u*8+this.nz*7}this.cam.fov+=(p-this.cam.fov)*(i.snap?1:1-Math.exp(-e*4.5)),this.sp=Math.max(0,u-.9)*.7+this.nz*.7}};function rp(n,t,e){if(e.c===t.n)e.t==="hit"?n.kick(.4*Math.min(1.6,e.p)):e.t==="boom"?n.kick(1.2):e.t==="land"?n.land(e.p):e.t==="scrape"&&e.p>7&&n.kick(Math.min(.35,e.p*.014));else if((e.t==="boom"||e.t==="burst"&&e.k!=="atis")&&e.x!==void 0){let i=Math.hypot(e.x-t.x,e.z-t.z);i<22&&n.kick(.75*(1-i/22))}}var $l=class{constructor(t){let e=this.r=new ma({canvas:t,antialias:!0});e.setPixelRatio(Math.min(2,devicePixelRatio||1)),e.toneMapping=fr,e.toneMappingExposure=.8,e.shadowMap.enabled=!0,e.shadowMap.type=es,this.s=new kn,this.s.background=new Dt("#15171a"),this.s.fog=new Gr("#15171a",11,24);let i=tu(e,Gl.sanayi,1024);this.s.environment=eu(e,i,1).texture,this.s.environmentIntensity=.62;let s=new ar("#fff1e0",2.6);s.position.set(4,7,3),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16}),s.shadow.bias=-6e-4,s.shadow.radius=5,this.s.add(s),this.cam=new ai(27,1.6,.1,60),this.hlm=new Xe({color:"#eef3f8"}),this.tl=new Xe({color:"#b3120f"}),this.a=.7,this.g=null;let r=new ie(new ys(26,48),new hi({color:"#2a2c2f",roughness:.42,metalness:.1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.s.add(r);let a=document.createElement("canvas");a.width=a.height=128;let l=a.getContext("2d"),o=l.createRadialGradient(64,64,20,64,64,64);o.addColorStop(0,"#fff"),o.addColorStop(1,"#000"),l.fillStyle=o,l.fillRect(0,0,128,128),this.ug=new ie(new Ue(4,6.4),new Xe({map:new sn(a),blending:fi,transparent:!0,depthWrite:!1})),this.ug.rotation.x=-Math.PI/2,this.ug.position.y=.01}set(t){let e=Hl(t.car),i=JSON.stringify(t)+e.has0;if(i===this.k)return;if(this.k=i,this.g){this.s.remove(this.g);for(let f of this.ms)f.dispose()}let s=lu("yuksek",Mi[t.col],t.kap),r=Ma("yuksek",null),a=e.has0?0:1,l=cu(e,a,s,this.hlm,this.tl);this.ms=[s.paint,s.det,s.glass,r];let o=su[t.rim|0],u=o<0?e:Hl(o);for(let f=0;f<4;f++){let h=new ie(u.wh[a],r),d=f<2,p=f%2?1:-1,b=d?e.wr:e.wrr;h.rotation.order="YXZ",h.position.set(p*e.tr[d?0:1],b,e.wb[d?0:1]),h.scale.setScalar(b),h.rotation.y=(d?.3:0)+(p>0?0:Math.PI),h.castShadow=!0,l.add(h)}let c=ya[t.neon|0][1];this.ug.visible=!!c,c&&this.ug.material.color.set(c==="oto"?Mi[t.col]:c).multiplyScalar(.4),l.add(this.ug),this.s.add(l),this.g=l}draw(t){let e=this.r.domElement,i=e.clientWidth,s=e.clientHeight;if(!i||!s||!this.g)return;(this.w!==i||this.h!==s)&&(this.w=i,this.h=s,this.r.setSize(i,s,!1),this.cam.aspect=i/s,this.cam.updateProjectionMatrix()),this.a+=t*.35;let r=Math.max(9,13.5/this.cam.aspect);this.cam.position.set(Math.sin(this.a)*r,1.9,Math.cos(this.a)*r),this.cam.lookAt(0,.62,0),this.r.render(this.s,this.cam)}};var op=new URLSearchParams(location.search),lp=window.VOLTAJ_AYAR||{},ap=op.get("mq"),Fv=ap?[ap]:lp.mqtt||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],Mr=new TextEncoder,zv=new TextDecoder,Ql=n=>{let t=Mr.encode(n);return[t.length>>8,t.length&255,...t]},tc=(n,t)=>{let e=t.length,i=[];do{let r=e&127;e>>=7,e&&(r|=128),i.push(r)}while(e);let s=new Uint8Array(1+i.length+t.length);return s[0]=n,s.set(i,1),s.set(t,1+i.length),s},Ov=self.crypto&&crypto.subtle,bu=class{constructor(t){this.q=Promise.resolve(),this.last=0,this.ready=Ov?(async()=>{let e=await crypto.subtle.importKey("raw",Mr.encode(t),"PBKDF2",!1,["deriveBits"]),i=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:Mr.encode("voltaj-v2"),iterations:6e4,hash:"SHA-256"},e,384));this.topic="voltaj/v2/"+[...i.slice(0,16)].map(s=>s.toString(16).padStart(2,"0")).join(""),this.k=await crypto.subtle.importKey("raw",i.slice(16),"AES-GCM",!1,["encrypt","decrypt"])})():Promise.reject(Error("https")),this.ready.catch(()=>{})}seal(t,e,i){t=Object.assign({},t,{_n:this.last=Math.max(this.last+1,Date.now())}),this.q=this.q.then(async()=>{let s=crypto.getRandomValues(new Uint8Array(12)),r=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:s,additionalData:Mr.encode(e)},this.k,Mr.encode(JSON.stringify(t)))),a=new Uint8Array(12+r.length);a.set(s),a.set(r,12),i(a)}).catch(()=>{})}async open(t,e){if(t.length<29||t.length>6e4)return null;try{return JSON.parse(zv.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12),additionalData:Mr.encode(e)},this.k,t.slice(12))))}catch{return null}}},vu=class{constructor(t,e,i,s){this.url=t,this.topics=e,this.on=i,this.up=s,this.ok=!1,this.dead=!1,this.open()}open(){if(this.dead)return;let t;try{t=this.w=new WebSocket(this.url,"mqtt")}catch{return}t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>t.send(tc(16,[...Ql("MQTT"),4,2,0,40,...Ql("vj"+Math.random().toString(36).slice(2,12))])),t.onmessage=e=>{let i=new Uint8Array(e.data),s=new Uint8Array(this.buf.length+i.length);s.set(this.buf),s.set(i,this.buf.length),this.buf=s,this.read()},t.onclose=()=>{this.ok=!1,clearInterval(this.pi),this.up&&this.up(!1),this.dead||setTimeout(()=>this.open(),2500)}}read(){for(;;){let t=this.buf;if(t.length<2)return;let e=1,i=0,s=0,r;do{if(e>=t.length)return;r=t[e++],i|=(r&127)<<s,s+=7}while(r&128);if(t.length<e+i)return;let a=t[0]>>4,l=t.slice(e,e+i);if(this.buf=t.slice(e+i),a===2){if(l[1]!==0)continue;let o=[0,1];for(let u of this.topics)o.push(...Ql(u),0);this.w.send(tc(130,o)),this.pi=setInterval(()=>{try{this.w.send(tc(192,[]))}catch{}},25e3)}else if(a===9)this.ok=!0,this.up&&this.up(!0);else if(a===3){let o=l[0]<<8|l[1];this.on(l.slice(2+o),this)}}}pub(t,e){if(!this.ok||this.w.readyState!==1)return;let i=Ql(t),s=new Uint8Array(i.length+e.length);s.set(i),s.set(e,i.length),this.w.send(tc(48,s))}close(){this.dead=!0;try{this.w.close()}catch{}}},Bv={iceServers:lp.ice||[{urls:"stun:stun.l.google.com:19302"}]},Gv=typeof RTCPeerConnection<"u"&&!op.has("nortc"),Vv=n=>new Promise(t=>{if(n.iceGatheringState==="complete")return t();let e=setTimeout(t,1800);n.addEventListener("icegatheringstatechange",()=>{n.iceGatheringState==="complete"&&(clearTimeout(e),t())})});var ec=class{constructor(t,e,i,s){this.id=e,this.key=i,this.h=s,this.last=0,this.ping=0,this.m=[],this.n=0,this.w=Math.random().toString(36).slice(2,9),this.box=new bu(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=Fv.map(r=>new vu(r,[this.T+"/p/"+e],(a,l)=>this.box.open(a,e).then(o=>{!o||!(o._n>this.n)||(this.n=o._n,!this.use&&o.t!=="q"&&(this.use=l),this.on(o))}),a=>{a&&s.up()}))},()=>s.fail()),this.iv=setInterval(()=>{!this.joined||this.off||(this.k=(this.k||0)+1,this.kt=performance.now(),this.send({t:"p",p:this.k}),Date.now()-this.last>4e3&&(this.use=null,s.lost()))},1e3)}stop(){this.off=!0,clearInterval(this.iv),this.pc&&this.pc.close();for(let t of this.m)t.close()}on(t){if(!this.off){if(this.last=Date.now(),t.t==="q"){t.k===this.k&&(this.ping=performance.now()-this.kt);return}if(t.t==="baska"){t.w!==this.w&&(this.stop(),this.h.other());return}if(t.t==="ans"){this.pc&&this.pc.signalingState==="have-local-offer"&&this.pc.setRemoteDescription({type:"answer",sdp:t.sdp}).catch(()=>{});return}this.h.msg(t)}}get direct(){return!!(this.r&&this.r.readyState==="open")}async rtc(){if(!(!Gv||this.direct||this.busy||this.off)){this.busy=!0;try{this.pc&&this.pc.close();let t=this.pc=new RTCPeerConnection(Bv),e=t.createDataChannel("f",{ordered:!1,maxRetransmits:0}),i=t.createDataChannel("r");e.onmessage=i.onmessage=s=>{try{this.on(JSON.parse(s.data))}catch{}},i.onopen=()=>{this.r=i,this.f=e,this.tries=0,this.h.direct(!0)},i.onclose=()=>{this.r===i&&(this.r=this.f=null,this.h.direct(!1),setTimeout(()=>this.rtc(),1200))},await t.setLocalDescription(await t.createOffer()),await Vv(t),this.relay({t:"offer",sdp:t.localDescription.sdp})}catch{}setTimeout(()=>{this.busy=!1,!this.direct&&(this.tries=(this.tries||0)+1)<4&&this.rtc()},7e3)}}relay(t){this.box.seal(Object.assign({},t,{_i:this.id,_k:this.key,_w:this.w}),"h",e=>{if(this.use)this.use.pub(this.T+"/h",e);else for(let i of this.m)i.pub(this.T+"/h",e)})}send(t,e){let i=e?this.f||this.r:this.r;i&&i.readyState==="open"?i.send(JSON.stringify(t.t==="hi"?Object.assign({_w:this.w},t):t)):this.relay(t)}};var An=(n,t,e)=>n<t?t:n>e?e:n,Sr=[1100,2e3,3200,4700,6400,8200],cp=[0,1,2,3,0,0,2,3,3,2,0,1],ic=[0,15,25,35.5,47,59,96],nc=class{constructor(){this.on=!0,this.eng=[],this.v={motor:.6,efekt:.8},this.B=null,this.last={}}get kapali(){return!this.x||this.x.state!=="running"}uyan(){if(this.x&&this.x.state!=="running"&&this.x.state!=="closed")try{let t=this.x.resume();t&&t.catch&&t.catch(()=>{})}catch{}}start(){if(this.x){this.uyan();return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-16,this.out.ratio.value=5,this.g=e.createGain(),this.g.gain.value=this.on?.85:0,this.out.connect(this.g),this.g.connect(e.destination),this.mo=e.createGain(),this.fx=e.createGain(),this.mo.connect(this.out),this.fx.connect(this.out),this.vol(),e.resume&&e.resume(),Kd().then(i=>{let s=new DataView(i),r=s.getUint32(0,!0),a=s.getUint32(4,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,r))),o=8+r;this.B={};for(let u of l){let c=new Int16Array(i,o+u.o*2,u.n),f=e.createBuffer(1,u.n,a),h=f.getChannelData(0);for(let d=0;d<u.n;d++)h[d]=c[d]/32768;this.B[u.k]=f}}).catch(()=>{})}vol(t,e){t!==void 0&&(this.v.motor=t),e!==void 0&&(this.v.efekt=e),this.x&&(this.mo.gain.value=this.v.motor*this.v.motor*1.5,this.fx.gain.value=this.v.efekt*this.v.efekt*1.35)}mute(t){this.on=!t,this.x&&(this.g.gain.value=t?0:.85)}loop(t,e){let i=this.x,s=i.createBufferSource(),r=i.createGain();return s.buffer=this.B[t],s.loop=!0,r.gain.value=0,s.connect(r),r.connect(e),s.start(0,Math.random()*s.buffer.duration*.9),{s,g:r}}play(t,e=1,i=1,s=0,r=0){if(!this.B||!this.B[t]||e<.02)return;let a=this.x,l=a.currentTime;if(this.last[t]&&l-this.last[t]<.045)return;this.last[t]=l;let o=a.createBufferSource(),u=a.createGain();o.buffer=this.B[t],o.playbackRate.value=i*(.96+Math.random()*.08),u.gain.value=Math.min(1,e);let c=o;if(r){let f=a.createBiquadFilter();f.type="lowpass",f.frequency.value=r,c.connect(f),c=f}if(s&&a.createStereoPanner){let f=a.createStereoPanner();f.pan.value=An(s,-.8,.8),c.connect(f),c=f}c.connect(u),u.connect(this.fx),o.start()}mk(t){let e=this.x,i=cp[t.car||0],s=e.createBiquadFilter(),r=e.createGain();return s.type="lowpass",s.frequency.value=900,s.Q.value=.3,r.gain.value=0,s.connect(r),r.connect(this.mo),{t:i,f:s,g:r,L:Sr.map(l=>this.loop("e"+i+"_"+l,s)),sk:this.loop("lastik",this.fx),wi:this.loop("ruzgar",this.fx),ro:this.loop("yol",this.fx),rpm:1100,gear:1,cut:0,ld:0}}kill(t){for(let e of[...t.L,t.sk,t.wi,t.ro]){try{e.s.stop()}catch{}e.g.disconnect()}t.g.disconnect()}engines(t,e=1){if(!this.x||!this.B)return;let i=this.x.currentTime,s=An(i-(this.te||i),0,.1);for(this.te=i;this.eng.length>t.length;)this.kill(this.eng.pop());t.forEach((r,a)=>{let l=this.eng[a];(!l||l.t!==cp[r.car||0])&&(l&&this.kill(l),l=this.eng[a]=this.mk(r)),isFinite(l.rpm)||(l.rpm=1100);let o=e/Math.sqrt(t.length),u=Math.max(0,Math.abs(r.v)||0),c=r.dead>0||r.dead===8||!isFinite(r.v),f=l.t===3?8300:l.t===0?7400:6300;!c&&!r.air&&(u>ic[l.gear]*1&&l.gear<6?(l.gear++,l.cut=.13,this.play("vites",.16*o)):l.gear>1&&u<ic[l.gear-1]*.86&&l.gear--);let h=ic[l.gear-1]*.52,d=An((u-h)/(ic[l.gear]-h),0,1),p=(r.in&&r.in.g||r.bo||r.nitro>0)&&!(r.in&&r.in.b&&!(r.drift>.3))?1:0,b=1050+(f-1050)*(.24+.76*d)*(l.gear===1?An(u/7+.3,.3,1):1);r.air&&p&&(b=f*.97),r.drift>.3&&(b=Math.min(f,b*1.08)),u<1.5&&(b=p?2600:1050),l.cut=Math.max(0,l.cut-s),l.rpm+=(b-l.rpm)*(1-Math.exp(-s*(l.cut>0?22:10))),l.ld+=((l.cut>0?.15:p?1:.28)-l.ld)*(1-Math.exp(-s*14));let g=An(l.rpm,900,9e3),m=0;for(;m<4&&g>Sr[m+1];)m++;let x=An((g-Sr[m])/(Sr[m+1]-Sr[m]),0,1);l.L.forEach((_,S)=>{_.s.playbackRate.setTargetAtTime(An(g/Sr[S],.45,2.2),i,.02),_.g.gain.setTargetAtTime(S===m?Math.cos(x*1.5708):S===m+1?Math.sin(x*1.5708):0,i,.03)}),l.f.frequency.setTargetAtTime((520+g*.36)*(.55+.75*l.ld),i,.04),l.g.gain.setTargetAtTime(c?0:(.13+.27*l.ld+.06*g/8e3)*o*(r.car===8?.3:1),i,.05);let y=r.drift>.3&&!r.air?An(Math.abs(r.vl||0)/17,0,1):r.in&&r.in.b&&u>18&&!r.air?.35:!r.air&&Math.abs(r.vl||0)>3.4?.16:0;l.sk.g.gain.setTargetAtTime(c?0:y*.17*o,i,.07),l.sk.s.playbackRate.setTargetAtTime(.82+y*.16+u/600,i,.08),l.wi.g.gain.setTargetAtTime(c?0:Math.pow(u/65,2)*.13*o*(r.bo||r.nitro>0?1.5:1),i,.1),l.wi.s.playbackRate.setTargetAtTime(.7+u/110,i,.1),l.ro.g.gain.setTargetAtTime(c||r.air?0:An(u/60,0,1)*.13*o,i,.05),l.ro.s.playbackRate.setTargetAtTime(.6+u/90,i,.1)})}events(t,e){if(!this.x||!this.B)return;let i=0;for(let s of t){let r=e(s),a=(o,u,c,f)=>this.play(o,u*r*r,c,0,f||(r<.55?1400+r*5e3:0)),l=r>.9;if(s.t==="beep"?this.play("say",.5):s.t==="go"&&this.play("basla",.6),s.t==="kill"&&l&&this.play("al",.5,.7),!(r<.12))switch(s.t){case"boom":a("patla",1),a("patla2",.55,.62),this.play("carp",.5*r*r,.7,0,r<.55?1800:0),setTimeout(()=>{a("kirik",.32,.9),a("carp2",.35,.75)},190),setTimeout(()=>a("carp",.3,.62),620);break;case"burst":s.k==="varil"?a("varil",.9):s.k==="atis"?a("carp2",.4,1.3):a("patla2",.8);break;case"wave":a("dalga",.7);break;case"hit":a(s.p>1.2?"carp":"carp2",.6,s.p>1.2?.85:1),s.p>1.2&&a("kirik",.22,1.1);break;case"scrape":i++<2&&(s.p>9?(a("carp",Math.min(.7,s.p*.03),1.05-Math.min(.35,s.p*.012)),s.p>16&&a("kirik",Math.min(.3,s.p*.011),1.05),a("surt",Math.min(.3,s.p*.014),.8)):a("surt",Math.min(.28,.05+s.p*.02)));break;case"pick":l&&this.play("al",.35);break;case"use":({nitro:()=>a("nitro",.65),gudum:()=>a("fuze",.6),atis:()=>a("atis",.5),kalkan:()=>a("kalkan",.45),tamir:()=>a("tamir",.45),mayin:()=>a("mayin",.5),simsek:()=>a("mayin",.3)}[s.k]||(()=>{}))();break;case"bolt":a("simsek",.75);break;case"zap":a("carp2",.4,1.4);break;case"block":a("kalkan",.4,1.3);break;case"sbreak":s.q||a("kirik",.55);break;case"land":s.p>4&&a("inis",Math.min(.6,s.p*.035));break;case"fall":a("patla2",.5,.6);break;case"near":case"dodge":l&&this.play("gec",.5);break;case"jumpok":break;case"lock":l&&this.play("kilit",.4);break;case"lap":l&&this.play("tur",.4);break;case"fin":l&&this.play("bitis",.6);break;case"cyc":l&&this.play("kilit",.22,1.3)}}}alarm(t){if(!this.x||!this.B)return;let e=this.x.currentTime;t<150&&e>(this.al||0)&&(this.al=e+An(t/110,.16,.7),this.play("uyari",.3,t<30?1.25:1))}ambient(t,e){if(!this.x||!this.B)return;let i=this.x.currentTime;if(!this.am){this.am={};for(let s of["deniz","sehir"])this.am[s]=this.loop(s,this.fx)}this.am.deniz.g.gain.setTargetAtTime(t==="sahil"?.09*e:0,i,.8),this.am.sehir.g.gain.setTargetAtTime(t==="sahil"?0:.07*e,i,.8)}};var me=(n,t,...e)=>{let i=document.createElement(n);t&&(i.className=t);for(let s of e)s!=null&&i.append(s);return i},Be=(n,t)=>{t=String(t),n._v!==t&&(n._v=t,n.textContent=t)};var sc=class{constructor(t=300){let e=1e9,i=-1e9,s=1e9,r=-1e9;for(let d=0;d<le;d++)e=Math.min(e,ei[d]),i=Math.max(i,ei[d]),s=Math.min(s,ii[d]),r=Math.max(r,ii[d]);e-=20,i+=20,s-=20,r+=20,this.x0=e,this.z0=s,this.c=me("canvas","map");let a=this.k=(t-28)/(i-e);this.c.width=t,this.c.height=Math.round((r-s)*a+28);let l=this.b=document.createElement("canvas");l.width=t,l.height=this.c.height;let o=l.getContext("2d");o.lineJoin="round";let u=()=>{o.beginPath();for(let d=0;d<=le;d+=4){let[p,b]=this.p(ei[d%le],ii[d%le]);d?o.lineTo(p,b):o.moveTo(p,b)}o.closePath()};u(),o.strokeStyle="rgba(14,16,18,.7)",o.lineWidth=12,o.stroke(),u(),o.strokeStyle="#eceef0",o.lineWidth=5,o.stroke(),o.lineWidth=3,o.strokeStyle="#e3bb4f",o.beginPath();let c=0;for(let d=0;d<le;d+=2){let p=Ii[d];if(p!==p||Math.abs(p)<9){c=0;continue}let[b,g]=this.p(ei[d]-Bi[d]*p,ii[d]+Oi[d]*p);c++?o.lineTo(b,g):o.moveTo(b,g)}o.stroke();let[f,h]=this.p(ei[0],ii[0]);o.fillStyle="#c8371f",o.fillRect(f-2.5,h-10,5,20)}p(t,e){return[this.c.width-14-(t-this.x0)*this.k,this.c.height-14-(e-this.z0)*this.k]}draw(t,e){let i=this.c.getContext("2d");i.clearRect(0,0,this.c.width,this.c.height),i.drawImage(this.b,0,0);let s=(r,a,l)=>{let[o,u]=this.p(r.x,r.z);i.beginPath(),i.arc(o,u,a,0,7),i.fillStyle=l,i.fill()};for(let r of t)r!==e&&!r.human&&s(r,4.5,Mi[r.col]);for(let r of t)r!==e&&r.human&&(s(r,8,"#fff"),s(r,6,Mi[r.col]));e&&(s(e,10,"#fff"),s(e,7,Mi[e.col]))}};var Hv=[["H\u0131z",n=>(n.top-58)/10],["\u0130vme",n=>(n.acc-19)/15],["Yol tutu\u015F",n=>(n.grip-36)/23],["Z\u0131rh",n=>n.hp/330],["Drift",n=>n.dr/1.65]],rc=class{constructor(t,e,i,s){this.o=e,this.xp=i,this.on=s;let r=this.cv=me("canvas","gcv");r.setAttribute("aria-label","Se\xE7ili ara\xE7"),this.nm=me("b","gn"),this.tg=me("span","gt"),this.kl=me("p","gk");let a=(u,c,f)=>{let h=me("button","",u);return h.type="button",h.setAttribute("aria-label",f),h.onclick=c,h};this.cm=me("div","gst"),this.list=me("div","gl",...oi.map((u,c)=>{let f=me("button","gc",me("b","",u.name),me("span","",u.tag));return f.type="button",f.onclick=()=>this.pick(c),f}));let l=(u,c,f)=>me("div","gr",me("small","",f),me("div","gsw",...c.map((h,d)=>{let p=me("button");return p.type="button",p._k=u,p._i=d,p.style.background=h==="oto"?"linear-gradient(135deg,#a3161c,#12427e)":h||"#3a4046",p.setAttribute("aria-label",f+" "+(d+1)),p.onclick=()=>{this.o[u]=d,this.draw(1)},p}))),o=(u,c,f)=>{let h=me("b"),d=me("div","gr gop",me("small","",f),me("div","",a("\u2039",()=>p(-1),"\xD6nceki "+f),h,a("\u203A",()=>p(1),"Sonraki "+f))),p=b=>{this.o[u]=(this.o[u]+b+c.length)%c.length,this.draw(1)};return d._u=()=>{h.textContent=c[this.o[u]]},d};this.ops=[o("kap",Vd,"Kaplama"),o("rim",Gd,"Jant")],this.sws=[l("col",Mi.slice(0,10),"Renk"),l("neon",ya.map(u=>u[1]),"Neon"),l("nit",kl.map(u=>u[1]),"Nitro")],t.replaceChildren(me("div","gv",r,me("div","gh",this.nm,this.tg),a("\u2039",()=>this.nav(-1),"\xD6nceki ara\xE7"),a("\u203A",()=>this.nav(1),"Sonraki ara\xE7")),this.kl,this.cm,this.list,...this.sws,...this.ops),t.querySelectorAll(".gv>button")[0].className="gp",t.querySelectorAll(".gv>button")[1].className="gp r",this.see=e.car,this.draw()}open(t){return this.xp()>=oi[t].xp}nav(t){this.pick((this.see+t+oi.length)%oi.length)}pick(t){this.see=t,this.open(t)?(this.o.car=t,this.draw(1)):this.draw()}draw(t){let e=oi[this.see],i=oi[this.o.car],s=this.open(this.see);this.nm.textContent=e.name,this.tg.textContent=e.tag,this.kl.textContent=s?"":`Kilitli: ${e.xp.toLocaleString("tr")} puanda a\xE7\u0131l\u0131r. \u015Eu an ${this.xp().toLocaleString("tr")} puan\u0131n var.`,this.cm.replaceChildren(...Hv.map(([r,a])=>{let l=Math.max(.04,Math.min(1,a(e))),o=Math.max(.04,Math.min(1,a(i))),u=me("u"),c=me("i");return u.style.width=l*100+"%",c.style.left=o*100+"%",me("div","",me("small","",r),me("p","",u,this.see!==this.o.car?c:null))})),[...this.list.children].forEach((r,a)=>{r.className="gc"+(a===this.see?" on":"")+(this.open(a)?"":" kl")});for(let r of this.sws)for(let a of r.lastChild.children)a.classList.toggle("on",this.o[a._k]===a._i);for(let r of this.ops)r._u();t===1&&this.on(this.o)}async start(){if(this.raf||this.go)return;this.go=1;try{if(await zl(!1),!this.go)return;this.sr||(this.sr=new $l(this.cv)),zl(!0).catch(()=>{})}catch{this.cv.style.display="none",this.go=0;return}if(this.go=0,this.raf)return;let t=performance.now(),e=i=>{this.raf=requestAnimationFrame(e),this.sr.set({...this.o,car:this.see}),this.sr.draw(Math.min(.1,(i-t)/1e3)),t=i};this.raf=requestAnimationFrame(e)}stop(){this.go=0,cancelAnimationFrame(this.raf),this.raf=0}},ac=n=>({car:Math.max(0,Math.min(oi.length-1,n.car|0)),col:Math.max(0,Math.min(9,n.col|0)),rim:Math.max(0,Math.min(3,n.rim|0)),neon:Math.max(0,Math.min(6,n.neon|0)),kap:Math.max(0,Math.min(5,n.kap|0)),nit:Math.max(0,Math.min(3,n.nit|0))});var xt=n=>document.getElementById(n),Di=document.body,Oe={get(n){try{return localStorage.getItem("voltaj."+n)}catch{return null}},set(n,t){try{localStorage.setItem("voltaj."+n,t)}catch{}}},pp=location.hash.slice(1).toUpperCase().split("."),Cs=pp[0].replace(/[^A-Z0-9]/g,""),pi=Math.max(-1,Math.min(3,+pp[1]||0)),fc=0,Ru=[0],fe=null,wi={st:0,g:0,b:0,n:0},hp="",yu=0,Wv=null,Ps=null,Si=null,wr=null,cs=null,oc=0,wa=[],Ti=new nc,cn=!1,Vi=!1,_u=null,Er=null,Ea=!1,up=n=>{let t=new Uint8Array(n);return(self.crypto||{getRandomValues:e=>e.forEach((i,s)=>e[s]=Math.random()*256)}).getRandomValues(t),[...t].map(e=>(e%36).toString(36)).join("")},lc=Oe.get("id"),cc=Oe.get("key");(!lc||!cc)&&(lc="t"+up(11),cc=up(20),Oe.set("id",lc),Oe.set("key",cc));var mc=()=>+(Oe.get("xp")||0),mp={};try{mp=JSON.parse(Oe.get("gorunum")||'{"col":1}')}catch{}var ae={name:Oe.get("ad")||"",...ac(mp),oto:Oe.get("oto")!=="0",tilt:!1,inv:Oe.get("ters")==="1",ph:Oe.get("telekran")==="1"};oi[ae.car].xp>mc()&&(ae.car=0);for(let n of["pointerdown","touchend"])addEventListener(n,()=>{Ti.x&&Ti.uyan()},{passive:!0});setInterval(()=>{Vi&&cn&&Ti.uyan()},2e3);window.K={get aud(){return Ti},get gar(){return ls},get net(){return fe},st:wi,get R(){return Ps},P:ae,get W(){return Si}};var os=n=>{let t=["dogrudan","kopuk","manuel","kaptan","durdu"].filter(e=>Di.classList.contains(e));n.split(" ")[0]!==Di.className.split(" ")[0]&&window.scrollTo(0,0),Di.className=n+" "+t.join(" ")},wu=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}};xt("ad").value=ae.name;xt("kodg").value=Cs;Cs&&(xt("kodk").style.display="none");var ls=new rc(xt("garaj"),ae,mc,()=>{Oe.set("gorunum",JSON.stringify(ac(ae))),fe&&fe.joined&&!Vi&&Sa()});ls.start();var Sa=()=>fe.send({t:"hi",name:ae.name,...ac(ae),xp:mc(),tv:pi,ph:ae.ph?1:0,tasindi:fc});xt("katil").onclick=()=>{if(ae.name=xt("ad").value.trim()||"Oyuncu",Cs=Cs||xt("kodg").value.toUpperCase().replace(/[^A-Z0-9]/g,""),Cs.length!==6){xt("hata").textContent="TV ekran\u0131ndaki 6 haneli kodu yaz.";return}Oe.set("ad",ae.name),Ti.start(),xt("hata").textContent="Ba\u011Flan\u0131yor\u2026",xt("katil").disabled=!0;try{let e=document.documentElement,i=e.requestFullscreen||e.webkitRequestFullscreen,s=i&&i.call(e);s&&s.then&&s.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}catch{}if(fe)return Sa();fe=new ec(Cs,lc,cc,{up(){Sa()},lost(){Ea=!0,_p=0,Di.classList.add("kopuk"),Sa()},other(){Ar(),Vi=!1,os("giris"),xt("hata").textContent="Bu telefon ba\u015Fka bir sekmede oyuna kat\u0131ld\u0131. Buradan devam etmek i\xE7in sayfay\u0131 yenile.",xt("katil").disabled=!0},fail(){xt("hata").textContent="Telefon ba\u011Flant\u0131s\u0131 i\xE7in adres https olmal\u0131."},direct(e){Di.classList.toggle("dogrudan",e),e&&(Ea=!1)},msg:Xv});let n=0,t=setInterval(()=>{if(fe.joined)return clearInterval(t);++n>9?(clearInterval(t),xt("hata").textContent="TV bulunamad\u0131. Kodu ve internet ba\u011Flant\u0131s\u0131n\u0131 kontrol edip sayfay\u0131 yenile.",xt("katil").disabled=!1):Sa()},1100)};var dc=(n,t)=>{Di.classList.toggle("durdu",!!n),n&&(Be(xt("dur-ad"),t?t+" oyunu durdurdu":"Oyun durdu"),Ti.engines([]),Di.classList.remove("menu"))};function qv(){if(fe){fe.send({t:"ayril"});let n=fe;n.joined=!1,setTimeout(()=>n.stop(),400)}fe=null,Vi=!1,fc=0,Ea=!1,Ar(),dc(0),Di.classList.remove("kopuk","menu"),os("giris"),xt("katil").disabled=!1,xt("hata").textContent="Oyundan ayr\u0131ld\u0131n. D\xF6nmek i\xE7in KATIL'a bas.";try{document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}catch{}ls.start()}var gp=(n,t)=>{let e=0,i=n.textContent;n.onclick=()=>{if(e){clearTimeout(e),e=0,n.textContent=i,t();return}n.textContent="Emin misin? Bir daha bas",e=setTimeout(()=>{e=0,n.textContent=i},2600)}};function Xv(n){if(Ea&&(Ea=!1,Di.classList.remove("kopuk")),n.t==="tasi"){fe.stop(),fe=null,Cs=n.room,pi=n.tv,fc=1,Vi=!1,Ar(),xt("hata").textContent="Di\u011Fer TV'nin yar\u0131\u015F\u0131na ge\xE7iliyor\u2026",os("giris"),xt("katil").disabled=!1,xt("katil").click();return}if(n.t==="dur"){dc(n.on,n.ad);return}if(n.t==="bilgi"){Be(xt("bilgi-m"),n.m);return}if(n.t==="dolu"){xt("hata").textContent="Oda dolu (10 oyuncu).";return}if(n.t==="lob"){fe.joined||(fe.joined=!0,fe.rtc()),(n.me.col!==ae.col||n.me.car!==ae.car)&&(ae.col=n.me.col,ae.car=n.me.car,ls.see=ae.car,ls.draw()),Be(xt("no"),n.me.n),xt("no").style.background=Mi[n.me.col],Be(xt("adim"),n.me.name),Wv=n,fc=0,pi=n.me.tv,ae.ph=!!n.me.ph,Ru=n.tvs||[0],Pu(),xt("tvekle").style.display=n.cap?"":"none",xt("kaptan").style.display=n.cap?"":"none",xt("bekle").style.display=n.cap?"none":"",Be(xt("k-bot"),n.cfg.bots),Be(xt("k-zor"),{kolay:"Kolay",orta:"Orta",zor:"Zor"}[n.cfg.diff]),Be(xt("k-tur"),n.cfg.laps),Be(xt("k-pist"),ba[n.cfg.pist].name),Be(xt("pistad"),ba[n.cfg.pist].name+" \xB7 "+n.cfg.laps+" tur"),xt("hata").textContent="",xt("ol").replaceChildren(...n.pl.map(t=>{let e=me("i");return e.style.background=Mi[t[2]],me("li",t[3]?"":"kop",e,t[0])})),xt("k-lobi").style.display=n.cap?"":"none",xt("k-tek").style.display=n.cap?"":"none",n.mode!=="yaris"&&dc(0),Di.classList.toggle("kaptan",!!n.cap),n.mode==="lobi"?(Vi=!1,Ar(),os("lobi"),ls.start()):n.mode==="yaris"&&!Vi&&os("lobi izle");return}if(n.t==="start"){Er=n;let t=!Vi||!Mu||Mu.no!==n.no,e=!t&&cn===n.view;if(Vi=!0,Mu=n,e)return;ls.stop(),cn=n.view,cs=n.me,wa=[],t&&(wi.st=0),os("yaris"+(cn?" gor":"")),xt("slotlar").replaceChildren(...[0,1,2].map(()=>{let i=me("img");return me("div","slot",i,me("u"))})),Be(xt("d-tur"),"TUR 1/"+n.laps),cn?jv(n):Ar(),pc();return}if(n.t==="h"){Kv(n);return}if(n.t==="s"){Ps&&Ps.push(n.s,performance.now());return}if(n.t==="e"){for(let t of n.e)wa.push(t),t.c===cs&&(t.t==="hit"||t.t==="boom")?wu(t.t==="boom"?[120,40,200]:60):t.c===cs&&/^(near|dtier|jumpok|land)$/.test(t.t)&&wu(18);cn||(wa=[]);return}if(n.t==="res"){if(Vi=!1,Ar(),os("son"),Be(xt("r-pos"),n.pos+"."),n.pts&&Oe.get("sonyaris")!==n.id){let t=mc(),e=t+n.pts;Oe.set("sonyaris",n.id),Oe.set("xp",e);let i=oi.filter(s=>s.xp>t&&s.xp<=e);Be(xt("r-xp"),`+${n.pts} puan, toplam ${e.toLocaleString("tr")}`+(i.length?". A\xE7\u0131lan ara\xE7: "+i.map(s=>s.name).join(", "):"")),ls.draw()}xt("r-l").replaceChildren(...n.res.map((t,e)=>{let i=me("i");return i.style.background=Mi[t[1]],me("li",t[4]===cs?"ben":"",me("em","",e+1),i,me("b","",t[0]),me("s","",t[2]))}));return}}var Mu=null,hc={},fp="";function Kv(n){Be(xt("d-pos"),n.p),Be(xt("d-n"),"/"+n.n),Be(xt("d-tur"),n.f?"B\u0130TT\u0130":"TUR "+n.l+"/"+(Er?Er.laps:3)),Be(xt("d-hiz"),n.v),xt("d-hp").style.width=n.hp+"%",xt("d-hp").style.background=n.hp<30?"#c9382c":n.hp<60?"#dba04a":"#8fd6a5",xt("d-bo").style.width=n.b+"%",xt("nitro").style.opacity=n.b>3?"":.45,hc=n;let t=n.w?"G\xDCD\xDCM "+n.wd+" m \xB7 KA\xC7":n.mi?"MAYIN "+n.mi+" m":"";Di.classList.toggle("uyari",!!t),t&&Be(xt("uyar"),t),n.w&&cn&&Ti.alarm(n.wd),Be(xt("d-pt"),n.pt+" puan");let e=n.s.join();if(e!==fp){fp=e,[...xt("slotlar").children].forEach((s,r)=>{let a=n.s[r];if(s.className="slot"+(a?" on":""),a){let l=a.slice(0,-1);s.firstChild.src=du(l),s.style.color=di[l].col,s.lastChild.textContent=l==="atis"?a.slice(-1):""}else s.lastChild.textContent=""});let i=n.s[0]&&n.s[0].slice(0,-1);xt("ates").style.color=i?di[i].col:"",Be(xt("ates-ad"),i?di[i].name:"Bo\u015F")}}var Tr=+(Oe.get("kamera")||0),Tu=!1,Ta=1,gc=()=>+(Oe.get("hassas")||1);async function jv(n){try{if(await jd("dusuk"),!Vi||!cn||!Er||Er.no!==n.no)return;n=Er,cs=n.me,Ta=1,Si||(Si=new Jl(xt("c"),"dusuk")),Si.load(n.track),_u=new sc(220),xt("mapw").replaceChildren(_u.c),Ps=new Dl(n.cars,n.track),Si.setCars(n.cars),Ps.laps=n.laps,wr=new Zl,pc(),cancelAnimationFrame(oc);let t=performance.now(),e=.75,i=0,s=0,r=0,a=l=>{oc=requestAnimationFrame(a);let o=Math.min(.1,(l-t)/1e3);t=l;let u=Ps.sample(performance.now());if(!u)return;let c=u.cars[cs];c.lock=hc.k===void 0?-1:hc.k,c.lockT=hc.kt||0;let f=wa;wa=[],Si.events(f),Si.update(u,o);for(let h of f)rp(wr,c,h);for(let h of f)h.t==="beep"&&Au(h.n),h.t==="go"&&Au("BAS GAZA!");if(wr.update(c,o,{mode:Tr,geo:Si.geo[c.car],back:Tu,snap:Ta}),Ta=0,Si.draw([{cam:wr.cam,rect:[0,0,1,1],own:cs,camH:wr.h,sp:wr.sp,mode:Tr,back:Tu}]),Ti.events(f,h=>h.c===cs?1:h.x===void 0?0:.6*(1-Math.hypot(h.x-c.x,h.z-c.z)/80)),Ti.engines([c]),Ti.x&&Ti.ambient(zt.theme,.7),r++%5===0&&_u.draw(u.cars,c),i+=o,s++,i>2){let h=i/s*1e3;i=s=0,h>22&&Si.qs>.45&&(Si.qs*=.82,pc())}};oc=requestAnimationFrame(a)}catch{cn=!1,os("yaris")}}function Ar(){cancelAnimationFrame(oc),Ti.engines([]),Ti.x&&Ti.ambient(zt.theme,0),Ps=null}var dp;function Au(n){let t=xt("soz");t.textContent=n,t.className="on",clearTimeout(dp),dp=setTimeout(()=>t.className="",900)}function pc(){if(Si){Si.qs=Si.qs||.8;let n=Math.min(devicePixelRatio||1,2),t=innerWidth*n,e=innerHeight*n,i=Math.min(1,1280/Math.max(t,e));Si.resize(t*i,e*i,Si.qs)}}addEventListener("resize",()=>setTimeout(pc,80));var Is=xt("dir"),Ra=null,Eu=0,xp=xt("topuz"),uc=xt("halka");Is.addEventListener("pointerdown",n=>{if(ae.tilt)return;Ra=n.pointerId;try{Is.setPointerCapture(Ra)}catch{}let t=Is.getBoundingClientRect();Eu=Math.max(t.left+100,Math.min(t.right-78,n.clientX)),uc.style.left=Eu-t.left+"px",uc.style.top=n.clientY-t.top+"px",uc.classList.add("on"),bp(n)});var bp=n=>{if(n.pointerId!==Ra)return;let t=Math.max(-1,Math.min(1,(n.clientX-Eu)/76));xp.style.transform=`translate(-50%,-50%) translateX(${t*62}px)`,wi.st=Math.max(-1,Math.min(1,Math.sign(t)*Math.pow(Math.max(0,Math.abs(t)-.05)/.95,1.45)*[.75,.95,1.2][gc()]))};Is.addEventListener("pointermove",bp);var vp=n=>{n.pointerId===Ra&&(Ra=null,wi.st=0,xp.style.transform="translate(-50%,-50%)",uc.classList.remove("on"))};Is.addEventListener("pointerup",vp);Is.addEventListener("pointercancel",vp);var hs=(n,t)=>{n.addEventListener("pointerdown",e=>{e.preventDefault();try{n.setPointerCapture(e.pointerId)}catch{}n.classList.add("bas"),t(1)});for(let e of["pointerup","pointercancel"])n.addEventListener(e,()=>{n.classList.remove("bas"),t(0)})},Cu=n=>t=>{t&&fe&&(fe.send({t:"a",k:n}),wu(12))};hs(xt("ates"),Cu("f"));hs(xt("arka"),Cu("b"));hs(xt("slotlar"),Cu("c"));var yp=0;hs(xt("gaz"),n=>yp=n);hs(xt("fren"),n=>wi.b=n);hs(xt("nitro"),n=>wi.n=n);hs(xt("kam"),n=>{n&&(Tr=(Tr+1)%5,Ta=1,Oe.set("kamera",Tr),cn?Yv(sp[Tr]):fe.send({t:"a",k:"v"}))});hs(xt("geri"),n=>{Tu=!!n,Ta=1,cn||fe.send({t:"a",k:n?"r":"R0"})});var Yv=n=>Au(n),_p=0,Jv=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function Zv(n){if(!ae.tilt)return;let t=n.accelerationIncludingGravity;if(!t||t.x===null)return;let e=(screen.orientation&&screen.orientation.angle!==void 0?screen.orientation.angle:window.orientation)||0,i,s=Jv?-1:1;e===90?i=t.y*s:e===270||e===-90?i=-t.y*s:i=-t.x*s;let r=Math.max(-1,Math.min(1,(ae.inv?-1:1)*i/[8,6.5,5][gc()])),a=Math.sign(r)*Math.max(0,Math.abs(r)-.05)/.95;wi.st+=(a-wi.st)*.45}var Pu=()=>{Be(xt("k-tv"),pi<0?"Yaln\u0131z telefon":"TV "+(pi+1)),Be(xt("k-ph"),pi<0||ae.ph?"A\xE7\u0131k":"Kapal\u0131"),xt("phs").style.opacity=pi<0?.5:1,xt("m-ekran").textContent="G\xF6r\xFCnt\xFC: "+(pi<0?"yaln\u0131z telefon":ae.ph?"TV ve telefon":"yaln\u0131z TV")},Aa=(n,t)=>{pi=n,ae.ph=t,Oe.set("telekran",t?"1":"0"),Pu(),fe&&fe.send({t:"ek",tv:pi,ph:t?1:0})};document.querySelectorAll("[data-tv]").forEach(n=>n.onclick=()=>{let t=[...Ru,-1];Aa(t[(Math.max(0,t.indexOf(pi))+ +n.dataset.tv+t.length)%t.length],ae.ph)});xt("phb").onclick=()=>{pi>=0&&Aa(pi,!ae.ph)};var Su=0;xt("m-ekran").onclick=()=>{pi>=0&&(Su=pi),pi<0?Aa(Ru.includes(Su)?Su:0,!1):ae.ph?Aa(-1,!0):Aa(pi,!0)};xt("tvek").onclick=()=>{let n=xt("tvkod").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(n.length!==6){Be(xt("bilgi-m"),"Di\u011Fer TV ekran\u0131ndaki 6 haneli kodu yaz.");return}Be(xt("bilgi-m"),"TV aran\u0131yor\u2026"),fe.send({t:"tvekle",kod:n})};var Ca=()=>{Di.classList.toggle("manuel",!ae.oto),xt("m-oto").textContent=ae.oto?"Otomatik gaz: a\xE7\u0131k":"Otomatik gaz: kapal\u0131",xt("m-egim").textContent=ae.tilt?"Direksiyon: telefonu e\u011F":"Direksiyon: dokunmatik",xt("m-hassas").textContent="Direksiyon hassasiyeti: "+["d\xFC\u015F\xFCk","orta","y\xFCksek"][gc()],xt("m-ters").style.display=ae.tilt?"":"none",xt("m-ters").textContent=ae.inv?"E\u011Fim y\xF6n\xFC: ters":"E\u011Fim y\xF6n\xFC: normal",Is.classList.toggle("egim",ae.tilt)};xt("m-hassas").onclick=()=>{Oe.set("hassas",(gc()+1)%3),Ca()};xt("m-oto").onclick=()=>{ae.oto=!ae.oto,Oe.set("oto",ae.oto?"1":"0"),Ca()};xt("m-ters").onclick=()=>{ae.inv=!ae.inv,Oe.set("ters",ae.inv?"1":"0"),Ca()};xt("m-egim").onclick=async()=>{if(!ae.tilt){try{if(typeof DeviceMotionEvent>"u"||DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=="granted")return}catch{return}addEventListener("devicemotion",Zv)}ae.tilt=!ae.tilt,wi.st=0,Ca()};for(let n of document.querySelectorAll("[data-durdur]"))n.onclick=()=>{Di.classList.remove("menu"),fe&&fe.send({t:"durdur",on:+n.dataset.durdur})};for(let n of document.querySelectorAll("[data-ayril]"))gp(n,qv);for(let n of document.querySelectorAll("[data-bitir]"))gp(n,()=>{dc(0),fe&&fe.send({t:"lob"})});var Mp=()=>{let n=Oe.get("telses")!=="0";Ti.mute(!n),xt("m-ses").textContent="Telefon sesi: "+(n?"a\xE7\u0131k":"kapal\u0131")};xt("m-ses").onclick=()=>{Oe.set("telses",Oe.get("telses")==="0"?"1":"0"),Ti.start(),Mp()};Mp();xt("ayar").onclick=()=>Di.classList.toggle("menu");document.querySelectorAll("[data-k]").forEach(n=>n.onclick=()=>{let[t,e]=n.dataset.k.split(",");fe.send({t:"set",k:t,d:+e})});xt("go").onclick=()=>fe.send({t:"go"});xt("k-tek").onclick=()=>fe.send({t:"go"});xt("k-lobi").onclick=()=>fe.send({t:"lob"});setInterval(()=>{if(!Vi||!fe)return;wi.g=ae.oto?wi.b&&Math.abs(wi.st)<.25?0:1:yp;let n=[Math.round(wi.st*100)/100,wi.g?1:0,wi.b?1:0,wi.n?1:0],t=n.join(),e=performance.now(),i=fe.direct?0:70,s=fe.direct?120:400;(t!==hp&&e-yu>=i||e-yu>s)&&(hp=t,yu=e,n.push(++_p),fe.send({t:"in",v:n},!0))},25);document.addEventListener("visibilitychange",()=>{if(!document.hidden){try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}catch{}fe&&fe.joined&&!fe.direct&&(fe.tries=0,fe.rtc())}});document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("touchmove",n=>{Vi&&!(n.target.closest&&n.target.closest("#kart"))&&n.preventDefault()},{passive:!1});document.addEventListener("dblclick",n=>n.preventDefault());Ca();Pu();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
