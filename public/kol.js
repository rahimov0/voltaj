(()=>{typeof globalThis>"u"&&(self.globalThis=self);if(!Array.prototype.at){let i=function(t){return t=Math.trunc(t)||0,t<0&&(t+=this.length),this[t]};for(let t of[Array,String,Float32Array,Uint16Array,Uint32Array])Object.defineProperty(t.prototype,"at",{value:i,writable:!0,configurable:!0})}self.queueMicrotask||(self.queueMicrotask=i=>Promise.resolve().then(i));Object.fromEntries||(Object.fromEntries=i=>{let t={};for(let[e,n]of i)t[e]=n;return t});Array.prototype.flat||Object.defineProperty(Array.prototype,"flat",{value:function(){return[].concat(...this)}});Element.prototype.replaceChildren||(Element.prototype.replaceChildren=function(...i){for(;this.firstChild;)this.removeChild(this.firstChild);this.append(...i)});var Nf=0,yh=1,Uf=2;var Qi=1,Ff=2,rr=3,ii=0,an=1,xe=2,Ni=0,ar=1,Vn=2,Mh=3,bh=4,rl=5;var _s=100,Of=101,Bf=102,kf=103,zf=104,Gf=200,al=201,Vf=202,Hf=203,Sh=204,ma=205,Wf=206,Xf=207,qf=208,Yf=209,Zf=210,Kf=211,Jf=212,$f=213,jf=214,bo=0,So=1,wo=2,Ws=3,To=4,Ao=5,Eo=6,Co=7,ol=0,Qf=1,td=2,Ln=0,wh=1,Th=2,Ah=3,or=4,Eh=5,Ch=6,Rh=7;var Ph=300,Ui=301,ts=302,ga=303,xa=304,Ci=1e3,hi=1001,Ro=1002,Be=1003,ll=1004;var Ih=1005;var tn=1006,ed=1007;var vs=1008;var An=1009,Lh=1010,Dh=1011,lr=1012,cl=1013,si=1014,bn=1015,Ve=1016,hl=1017,ul=1018,ys=1020,Nh=35902,Uh=35899,Fh=1021,Oh=1022,ri=1023,ui=1026,mi=1027,fl=1028,dl=1029,es=1030,pl=1031;var ml=1033,_a=33776,va=33777,ya=33778,Ma=33779,gl=35840,xl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,bl=37496,Sl=37488,wl=37489,ba=37490,Tl=37491,Al=37808,El=37809,Cl=37810,Rl=37811,Pl=37812,Il=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,kl=37821,zl=36492,Gl=36494,Vl=36495,Hl=36283,Wl=36284,Sa=36285,Xl=36286;var Fr=2300,Po=2301,vo=2302,ch=2303,hh=2400,uh=2401,fh=2402;var nd=3200;var wa=0,id=1,Dn="",sn="srgb",Or="srgb-linear",Br="linear",be="srgb";var yo=7680;var sd=519,rd=512,ad=513,od=514,Bh=515,ld=516,cd=517,kh=518,zh=519,hd=35044,Ta=35048;var Gh="300 es",Bn=2e3,Xs=2001;function Op(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bp.Float16Array=Float16Array);function kp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=qs("canvas");return i.style.display="block",i}var $u={},Ys=null;function Vh(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function fd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=fd(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=fd(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kn(...i){let t=i.join(" ");t in $u||($u[t]=!0,Qt(...i))}function dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pd={[bo]:bo,[wo]:Eo,[To]:To,[Ws]:Ao,[So]:So,[Eo]:wo,[Co]:Co,[Ao]:Ws},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fc=Math.PI/180,Io=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function zp(i,t){return(i%t+t)%t}function Oc(i,t,e){return(1-e)*i+e*t}function ql(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Kh=class Kh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kh.prototype.isVector2=!0;var dt=Kh,di=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jh=class Jh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bc.copy(this).projectOnVector(t),this.sub(Bc)}reflect(t){return this.sub(Bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jh.prototype.isVector3=!0;var B=Jh,Bc=new B,ju=new di,$h=class $h{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],A=s[2],S=s[5],x=s[8];return r[0]=a*_+o*v+l*A,r[3]=a*m+o*M+l*S,r[6]=a*g+o*y+l*x,r[1]=c*_+h*v+f*A,r[4]=c*m+h*M+f*S,r[7]=c*g+h*y+f*x,r[2]=u*_+d*v+p*A,r[5]=u*m+d*M+p*S,r[8]=u*g+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$h.prototype.isMatrix3=!0;var ie=$h,kc=new ie,Qu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tf=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:Qu,fromXYZ:tf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Qu,fromXYZ:tf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var ge=Hp();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,Lo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cs===void 0&&(Cs=qs("canvas")),Cs.width=t.width,Cs.height=t.height;let s=Cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wp=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zc(s[a].image)):r.push(zc(s[a]))}else r=zc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Xp=0,Gc=new B,dn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=tn,a=vs,o=ri,l=An,c=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=cr(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Ph;dn.DEFAULT_ANISOTROPY=1;var jh=class jh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,A=(g+1)/2,S=(h+u)/4,x=(f+_)/4,b=(p+m)/4;return M>y&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jh.prototype.isVector4=!0;var Ce=jh,Do=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends Do{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sl=class sl{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Yp)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Vi.crossVectors(n,Cn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Vi.crossVectors(n,Cn)),Vi.normalize(),Ha.crossVectors(Cn,Vi),s[0]=Vi.x,s[4]=Ha.x,s[8]=Cn.x,s[1]=Vi.y,s[5]=Ha.y,s[9]=Cn.y,s[2]=Vi.z,s[6]=Ha.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],A=n[15],S=s[0],x=s[4],b=s[8],C=s[12],E=s[1],L=s[5],D=s[9],P=s[13],O=s[2],W=s[6],K=s[10],I=s[14],q=s[3],z=s[7],Z=s[11],lt=s[15];return r[0]=a*S+o*E+l*O+c*q,r[4]=a*x+o*L+l*W+c*z,r[8]=a*b+o*D+l*K+c*Z,r[12]=a*C+o*P+l*I+c*lt,r[1]=h*S+f*E+u*O+d*q,r[5]=h*x+f*L+u*W+d*z,r[9]=h*b+f*D+u*K+d*Z,r[13]=h*C+f*P+u*I+d*lt,r[2]=p*S+_*E+m*O+g*q,r[6]=p*x+_*L+m*W+g*z,r[10]=p*b+_*D+m*K+g*Z,r[14]=p*C+_*P+m*I+g*lt,r[3]=v*S+M*E+y*O+A*q,r[7]=v*x+M*L+y*W+A*z,r[11]=v*b+M*D+y*K+A*Z,r[15]=v*C+M*P+y*I+A*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*d-c*u,M=o*d-c*f,y=o*u-l*f,A=a*d-c*h,S=a*u-l*h,x=a*f-o*h;return e*(_*v-m*M+g*y)-n*(p*v-m*A+g*S)+s*(p*M-_*A+g*x)-r*(p*y-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-n*a,M=e*l-s*a,y=e*c-r*a,A=n*l-s*o,S=n*c-r*o,x=s*c-r*l,b=h*_-f*p,C=h*m-u*p,E=h*g-d*p,L=f*m-u*_,D=f*g-d*_,P=u*g-d*m,O=v*P-M*D+y*L+A*E-S*C+x*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/O;return t[0]=(o*P-l*D+c*L)*W,t[1]=(s*D-n*P-r*L)*W,t[2]=(_*x-m*S+g*A)*W,t[3]=(u*S-f*x-d*A)*W,t[4]=(l*E-a*P-c*C)*W,t[5]=(e*P-s*E+r*C)*W,t[6]=(m*y-p*x-g*M)*W,t[7]=(h*x-u*y+d*M)*W,t[8]=(a*D-o*E+c*b)*W,t[9]=(n*E-e*D-r*b)*W,t[10]=(p*S-_*y+g*v)*W,t[11]=(f*y-h*S-d*v)*W,t[12]=(o*C-a*L-l*b)*W,t[13]=(e*L-n*C+s*b)*W,t[14]=(_*M-p*A-m*v)*W,t[15]=(h*A-f*M+u*v)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,m=a*f,g=o*f,v=l*c,M=l*h,y=l*f,A=n.x,S=n.y,x=n.z;return s[0]=(1-(_+g))*A,s[1]=(d+y)*A,s[2]=(p-M)*A,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+M)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),l=Rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/o,f=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,e.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Bn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Xs)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Bn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Xs)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};sl.prototype.isMatrix4=!0;var ye=sl,Rs=new B,$n=new ye,qp=new B(0,0,0),Yp=new B(1,1,1),Vi=new B,Ha=new B,Cn=new B,ef=new ye,nf=new di,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ef,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nf.setFromEuler(this),this.setFromQuaternion(nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zp=0,sf=new B,Ps=new di,bi=new ye,Wa=new B,Er=new B,Kp=new B,Jp=new di,rf=new B(1,0,0),af=new B(0,1,0),of=new B(0,0,1),lf={type:"added"},$p={type:"removed"},Is={type:"childadded",child:null},Vc={type:"childremoved",child:null},Hc=!0,Wc=!0,Ge=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new zn,n=new di,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ie}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Hc,this.matrixWorldAutoUpdate=Wc,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(rf,t)}rotateY(t){return this.rotateOnAxis(af,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return sf.copy(t).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rf,t)}translateY(t){return this.translateOnAxis(af,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Er,Wa,this.up):bi.lookAt(Wa,Er,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(bi),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lf),Is.child=t,this.dispatchEvent(Is),Is.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($p),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lf),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc=t}};Ge.DEFAULT_UP=new B(0,1,0);var wn=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},jp={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=zp(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xc(a,r,t+1/3),this.g=Xc(a,r,t),this.b=Xc(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ge.workingToColorSpace(un.copy(this),t),Math.round(he(un.r*255,0,255))*65536+Math.round(he(un.g*255,0,255))*256+Math.round(he(un.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=sn){ge.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(cs),jn.s===0&&(jn.h=cs.h),cs.s===0&&(cs.h=jn.h);let n=Oc(jn.h,cs.h,e),s=Oc(jn.s,cs.s,e),r=Oc(jn.l,cs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new zt;zt.NAMES=md;var Gr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Vr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ri=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new B,Si=new B,qc=new B,wi=new B,Ls=new B,Ds=new B,cf=new B,Yc=new B,Zc=new B,Kc=new B,Jc=new Ce,$c=new Ce,jc=new Ce,Hr=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Si.subVectors(n,e),qc.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Si),l=Qn.dot(qc),c=Si.dot(Si),h=Si.dot(qc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Jc.setScalar(0),$c.setScalar(0),jc.setScalar(0),Jc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,n),jc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector($c,r.y),a.addScaledVector(jc,r.z),a}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Si.subVectors(t,e),Qn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Qn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,n),Ds.subVectors(r,n),Yc.subVectors(t,n);let l=Ls.dot(Yc),c=Ds.dot(Yc);if(l<=0&&c<=0)return e.copy(n);Zc.subVectors(t,s);let h=Ls.dot(Zc),f=Ds.dot(Zc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ls,a);Kc.subVectors(t,r);let d=Ls.dot(Kc),p=Ds.dot(Kc);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ds,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return cf.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(cf,o);let g=1/(m+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Cr),qa.subVectors(this.max,Cr),Ns.subVectors(t.a,Cr),Us.subVectors(t.b,Cr),Fs.subVectors(t.c,Cr),!Qc(Qp,Ns,Us,Fs,qa)))return!1;Hi.subVectors(Us,Ns),Wi.subVectors(Fs,Us),hs.subVectors(Ns,Fs);let e=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-hs.z,hs.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,hs.z,0,-hs.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-hs.y,hs.x,0];return Qc(e,Ns,Us,Fs,qa)?(Ya.crossVectors(Hi,Wi),e=[Ya.x,Ya.y,Ya.z],Qc(e,Ns,Us,Fs,qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new B,new B,new B,new B,new B,new B,new B,new B],ti=new B,Xa=new pi,Ns=new B,Us=new B,Fs=new B,Hi=new B,Wi=new B,hs=new B,Cr=new B,qa=new B,Ya=new B,us=new B,Qp=[1,0,0,0,1,0,0,0,1];function Qc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var We=new B,Za=new dt,tm=0,De=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?Hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.array)}};var Js=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},em=new pi,Rr=new B,th=new B,qi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):em.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(th)),this.expandByPoint(Rr.copy(t.center).sub(th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nm=0,On=new ye,eh=new Ge,Os=new B,Rn=new pi,Pr=new pi,li=new B,Ka=new B,Ja=new B,Te=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?$s:Js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return eh.lookAt(t),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ka.addVectors(this.boundingBox.min,Rn.min),Ja.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ka),this.boundingBox.expandByPoint(Ja)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ka.addVectors(Rn.min,Pr.min),Ja.addVectors(Rn.max,Pr.max),Rn.expandByPoint(Ka),Rn.expandByPoint(Ja)):(Rn.expandByPoint(Pr.min),Rn.expandByPoint(Pr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)li.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(t,c),li.add(Os)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new B,l[C]=new B;let h=new B,f=new B,u=new B,d=new dt,p=new dt,_=new dt,m=new B,g=new B;function v(C,E,L){c[C]=c[E]=c[L]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,L),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(D),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(D),o[C].add(m),o[E].add(m),o[L].add(m),l[C].add(g),l[E].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,E=M.length;C<E;++C){let L=M[C],D=L.start,P=L.count;for(let O=D,W=Math.min(t.count,D+P);O<W;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new B,A=new B,S=new B,x=new B;function b(C){S.fromBufferAttribute(s,C),x.copy(S);let E=o[C];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),A.crossVectors(x,E);let D=A.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,E=n.count;C<E;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new De(u,h,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nh=new B,im=new B,sm=new ie,ei=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nh.subVectors(n,e).cross(im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sm.getNormalMatrix(t),s=this.coplanarPoint(nh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rm=0,Pi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=ar,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=ma,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $a=new B,hf=new B,Wr=class extends Ge{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){$a.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo($a);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){$a.setFromMatrixPosition(t.matrixWorld),hf.setFromMatrixPosition(this.matrixWorld);let n=$a.distanceTo(hf)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&this.transition===!1&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&e[s].hysteresis>0){let a=e[s].distance,o=a*(1-Math.min(e[s].hysteresis,1));n>o&&(e[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Ai=new B,ih=new B,ja=new B,Qa=new B,Uo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ih.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),Qa.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ja),o=Qa.dot(this.direction),l=-Qa.dot(ja),c=Qa.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ih).addScaledVector(ja,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),A=Math.abs(c),S=Math.abs(h),x,b,C,E,L,D,P,O,W,K,I,q;if(y>=A&&y>=S?(C=l,D=f,W=p,q=g,l>=0?(x=c,b=h,E=u,L=d,P=_,O=m,K=v,I=M):(x=h,b=c,E=d,L=u,P=m,O=_,K=M,I=v)):A>=S?(C=c,D=u,W=_,q=v,c>=0?(x=h,b=l,E=d,L=f,P=m,O=p,K=M,I=g):(x=l,b=h,E=f,L=d,P=p,O=m,K=g,I=M)):(C=h,D=d,W=m,q=M,h>=0?(x=l,b=c,E=f,L=u,P=p,O=_,K=g,I=v):(x=c,b=l,E=u,L=f,P=_,O=p,K=v,I=g)),C===0)return null;let z=x/C,Z=b/C,lt=1/C,ft=E-z*D,vt=L-Z*D,et=P-z*W,yt=O-Z*W,Mt=K-z*q,Pt=I-Z*q,mt=Mt*yt-Pt*et,F=ft*Pt-vt*Mt,nt=et*vt-yt*ft;if(s){if(mt<0||F<0||nt<0)return null}else if((mt<0||F<0||nt<0)&&(mt>0||F>0||nt>0))return null;let J=mt+F+nt;if(J===0)return null;let k=lt*(mt*D+F*W+nt*q);return(J>0?k<0:k>0)?null:this.at(k/J,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uf=new ye,fs=new Uo,to=new qi,ff=new B,eo=new B,no=new B,io=new B,df=new B,pf=new B,mf=new B,so=new dt,ro=new dt,ao=new dt,sh=new Ce,oo=new Ce,gf=new B,lo=new B,de=class extends Ge{constructor(t=new Te,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){oo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(sh.fromBufferAttribute(a[c],e),o?oo.addScaledVector(sh,f):oo.addScaledVector(sh.sub(n),f))}n.add(oo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(to.containsPoint(fs.origin)===!1&&(fs.intersectSphere(to,ff)===null||fs.origin.distanceToSquared(ff)>(t.far-t.near)**2))&&(uf.copy(r).invert(),fs.copy(t.ray).applyMatrix4(uf),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,A=M;y<A;y+=3){let S=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=co(this,g,t,n,c,h,f,S,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=co(this,a,t,n,c,h,f,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,A=M;y<A;y+=3){let S=y,x=y+1,b=y+2;s=co(this,g,t,n,c,h,f,S,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,M=m+1,y=m+2;s=co(this,a,t,n,c,h,f,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function am(i,t,e,n,s,r,a,o){let l;if(t.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ii,o),l===null)return null;lo.copy(o),lo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:i}}function co(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,eo),i.getVertexAttribute("position",l,no),i.getVertexAttribute("position",c,io);let h=am(i,t,e,n,eo,no,io,gf);if(h){let f=new B;Hr.getBarycoord(gf,eo,no,io,f),s&&(i.getVertexAttribute("uv",o,so),i.getVertexAttribute("uv",l,ro),i.getVertexAttribute("uv",c,ao),h.uv=new dt().addScaledVector(so,f.x).addScaledVector(ro,f.y).addScaledVector(ao,f.z)),r&&(i.getVertexAttribute("uv1",o,so),i.getVertexAttribute("uv1",l,ro),i.getVertexAttribute("uv1",c,ao),h.uv1=new dt().addScaledVector(so,f.x).addScaledVector(ro,f.y).addScaledVector(ao,f.z)),a&&(i.getVertexAttribute("normal",o,df),i.getVertexAttribute("normal",l,pf),i.getVertexAttribute("normal",c,mf),h.normal=new B().addScaledVector(df,f.x).addScaledVector(pf,f.y).addScaledVector(mf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Hr.getNormal(eo,no,io,u.normal),h.face=u,h.barycoord=f}return h}var Xr=class extends dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Be,h=Be,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new ye,xf=new ye,ho=[],_f=new pi,om=new ye,Ir=new de,Lr=new qi,Gn=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,om)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),_f.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(_f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Lr.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),xf.multiplyMatrices(n,Bs),Ir.matrixWorld=xf,Ir.raycast(t,ho);for(let a=0,o=ho.length;a<o;a++){let l=ho[a];l.instanceId=r,l.object=this,e.push(l)}ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,fl,bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ds=new qi,lm=new dt(.5,.5),uo=new B,Zi=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,g-p,A-v).normalize(),s[1].setComponents(c+a,d+h,g+p,A+v).normalize(),s[2].setComponents(c+o,d+f,g+_,A+M).normalize(),s[3].setComponents(c-o,d-f,g-_,A-M).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,g-m,A-y).normalize();else if(s[4].setComponents(c-l,d-u,g-m,A-y).normalize(),e===Bn)s[5].setComponents(c+l,d+u,g+m,A+y).normalize();else if(e===Xs)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=lm.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vf=new ye,Fo=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(vf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qr=class extends dn{constructor(t=[],e=Ui,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ii=class extends dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends dn{constructor(t,e,n=si,s,r,a,o=Be,l=Be,c,h=ui,f=1){if(h!==ui&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yr=class extends Li{constructor(t,e=si,n=Ui,s,r,a=Be,o=Be,l,c=ui){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xe=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function p(_,m,g,v,M,y,A,S,x,b,C){let E=y/x,L=A/b,D=y/2,P=A/2,O=S/2,W=x+1,K=b+1,I=0,q=0,z=new B;for(let Z=0;Z<K;Z++){let lt=Z*L-P;for(let ft=0;ft<W;ft++){let vt=ft*E-D;z[_]=vt*v,z[m]=lt*M,z[g]=O,c.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[g]=S>0?1:-1,h.push(z.x,z.y,z.z),f.push(ft/x),f.push(1-Z/b),I+=1}}for(let Z=0;Z<b;Z++)for(let lt=0;lt<x;lt++){let ft=u+lt+W*Z,vt=u+lt+W*(Z+1),et=u+(lt+1)+W*(Z+1),yt=u+(lt+1)+W*Z;l.push(ft,vt,yt),l.push(vt,et,yt),q+=6}o.addGroup(d,q,C),d+=q,u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ms=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Se=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function v(){let y=new B,A=new B,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let C=[],E=b/r,L=E*(e-t)+t;for(let D=0;D<=s;D++){let P=D/s,O=P*l+o,W=Math.sin(O),K=Math.cos(O);A.x=L*W,A.y=-E*n+m,A.z=L*K,f.push(A.x,A.y,A.z),y.set(W,x,K).normalize(),u.push(y.x,y.y,y.z),d.push(P,1-E),C.push(p++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let E=_[C][b],L=_[C+1][b],D=_[C+1][b+1],P=_[C][b+1];(t>0||C!==0)&&(h.push(E,L,P),S+=3),(e>0||C!==r-1)&&(h.push(L,D,P),S+=3)}c.addGroup(g,S,0),g+=S}function M(y){let A=p,S=new dt,x=new B,b=0,C=y===!0?t:e,E=y===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*E,0),u.push(0,E,0),d.push(.5,.5),p++;let L=p;for(let D=0;D<=s;D++){let O=D/s*l+o,W=Math.cos(O),K=Math.sin(O);x.x=C*K,x.y=m*E,x.z=C*W,f.push(x.x,x.y,x.z),u.push(0,E,0),S.x=W*.5+.5,S.y=K*.5*E+.5,d.push(S.x,S.y),p++}for(let D=0;D<s;D++){let P=A+D,O=L+D;y===!0?h.push(O,O+1,P):h.push(O+1,O,P),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gs=class i extends Se{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oo=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new B,y=new B,A=new B;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],y),d(e[S+2],A),l(M,y,A,v)}function l(v,M,y,A){let S=A+1,x=[];for(let b=0;b<=S;b++){x[b]=[];let C=v.clone().lerp(y,b/S),E=M.clone().lerp(y,b/S),L=S-b;for(let D=0;D<=L;D++)D===0&&b===S?x[b][D]=C:x[b][D]=C.clone().lerp(E,D/L)}for(let b=0;b<S;b++)for(let C=0;C<2*(S-b)-1;C++){let E=Math.floor(C/2);C%2===0?(u(x[b][E+1]),u(x[b+1][E]),u(x[b][E])):(u(x[b][E+1]),u(x[b+1][E+1]),u(x[b+1][E]))}}function c(v){let M=new B;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new B;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;a.push(y,1-A)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let M=a[v+0],y=a[v+2],A=a[v+4],S=Math.max(M,y,A),x=Math.min(M,y,A);S>.9&&x<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new B,M=new B,y=new B,A=new B,S=new dt,x=new dt,b=new dt;for(let C=0,E=0;C<r.length;C+=9,E+=6){v.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),S.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),A.copy(v).add(M).add(y).divideScalar(3);let L=m(A);_(S,E+0,v,L),_(x,E+2,M,L),_(b,E+4,y,L)}}function _(v,M,y,A){A<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new ye;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},js=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bo=class extends js{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var yf=new B,Mf=new B,rh=new Wh,ah=new Wh,oh=new Wh,Qs=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Mf.subVectors(s[0],s[1]).add(s[0]),c=Mf);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(yf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),rh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,m),ah.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,m),oh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(rh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ah.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),oh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(rh.calc(l),ah.calc(l),oh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function cm(i,t){let e=1-i;return e*e*t}function hm(i,t){return 2*(1-i)*i*t}function um(i,t){return i*i*t}function Nr(i,t,e,n){return cm(i,t)+hm(i,e)+um(i,n)}function fm(i,t){let e=1-i;return e*e*e*t}function dm(i,t){let e=1-i;return 3*e*e*i*t}function pm(i,t){return 3*(1-i)*i*i*t}function mm(i,t){return i*i*i*t}function Ur(i,t,e,n,s){return fm(i,t)+dm(i,e)+pm(i,n)+mm(i,s)}var Kr=class extends Pn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends Pn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y),Ur(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jr=class extends Pn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends Pn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Pn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(t,s.x,r.x,a.x),Nr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Pn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(t,s.x,r.x,a.x),Nr(t,s.y,r.y,a.y),Nr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(bf(o,l.x,c.x,h.x,f.x),bf(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:Qs,CubicBezierCurve:Kr,CubicBezierCurve3:ko,EllipseCurve:js,LineCurve:Jr,LineCurve3:zo,QuadraticBezierCurve:$r,QuadraticBezierCurve3:Go,SplineCurve:jr}),Vo=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new dh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qr=class extends Vo{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jr(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new $r(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Kr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new js(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},tr=class extends Qr{constructor(t){super(t),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qr().fromJSON(s))}return this}};function gm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=gd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Mm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ta(r,a,e,o,l,c,0),a}function gd(i,t,e,n,s){let r;if(s===Lm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Sf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Sf(a/n|0,i[a],i[a+1],r);return r&&er(r,r.next)&&(na(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(er(e,e.next)||Oe(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Am(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?_m(i,n,s,r):xm(i)){t.push(l.i,i.i,c.i),na(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=vm(xs(i),t),ta(i,t,e,n,s,r,2)):a===2&&ym(i,t,e,n,s,r):ta(xs(i),t,e,n,s,r,1);break}}}function xm(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Dr(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _m(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),_=Math.max(o,l,c),m=Math.max(h,f,u),g=ph(d,p,t,e,n),v=ph(_,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Dr(o,h,l,f,c,u,M.x,M.y)&&Oe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Dr(o,h,l,f,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Dr(o,h,l,f,c,u,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Dr(o,h,l,f,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!er(n,s)&&_d(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function ym(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rm(a,o)){let l=vd(a,o);a=xs(a,a.next),l=xs(l,l.next),ta(a,t,e,n,s,r,0),ta(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Mm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=gd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Cm(c))}s.sort(bm);for(let r=0;r<s.length;r++)e=Sm(s[r],e);return e}function bm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Sm(i,t){let e=wm(i,t);if(!e)return t;let n=vd(e,i);return xs(n,n.next),xs(e,e.next)}function wm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(er(i,e))return e;do{if(er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&xd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Tm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Tm(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Am(i,t,e,n){let s=i;do s.z===0&&(s.z=ph(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Em(s)}function Em(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ph(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Dr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&xd(i,t,e,n,s,r,a,o)}function Rm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pm(i,t)&&(ea(i,t)&&ea(t,i)&&Im(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||er(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function er(i,t){return i.x===t.x&&i.y===t.y}function _d(i,t,e,n){let s=po(Oe(i,t,e)),r=po(Oe(i,t,n)),a=po(Oe(e,n,i)),o=po(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&fo(i,e,t)||r===0&&fo(i,n,t)||a===0&&fo(e,i,n)||o===0&&fo(e,t,n))}function fo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function po(i){return i>0?1:i<0?-1:0}function Pm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_d(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function Im(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vd(i,t){let e=mh(i.i,i.x,i.y),n=mh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sf(i,t,e,n){let s=mh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var gh=class{static triangulate(t,e,n=2){return gm(t,e,n)}},ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wf(t),Tf(n,t);let a=t.length;e.forEach(wf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Tf(n,e[l]);let o=gh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Tf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ia=class i extends Te{constructor(t=new tr([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Dm,M,y=!1,A,S,x,b;if(g){M=g.getSpacedPoints(h),y=!0,u=!1;let X=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,X),S=new B,x=new B,b=new B}u||(m=0,d=0,p=0,_=0);let C=o.extractPoints(c),E=C.shape,L=C.holes;!ps.isClockWise(E)&&(E=E.reverse());for(let X=0,$=L.length;X<$;X++){let H=L[X];ps.isClockWise(H)&&(L[X]=H.reverse())}function P(X){let H=10000000000000001e-36,G=X[0];for(let Y=1;Y<=X.length;Y++){let ut=Y%X.length,ht=X[ut],wt=ht.x-G.x,Lt=ht.y-G.y,kt=wt*wt+Lt*Lt,U=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(G.x),Math.abs(G.y)),se=H*U*U;if(kt<=se){X.splice(ut,1),Y--;continue}G=ht}}P(E),L.forEach(P);let O=L.length,W=E;for(let X=0;X<O;X++){let $=L[X];E=E.concat($)}function K(X,$,H){return $||$t("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector($,H)}let I=E.length;function q(X,$,H){let G,Y,ut,ht=X.x-$.x,wt=X.y-$.y,Lt=H.x-X.x,kt=H.y-X.y,U=ht*ht+wt*wt,se=ht*kt-wt*Lt;if(Math.abs(se)>Number.EPSILON){let Kt=Math.sqrt(U),ae=Math.sqrt(Lt*Lt+kt*kt),bt=$.x-wt/Kt,we=$.y+ht/Kt,Gt=H.x-kt/ae,ne=H.y+Lt/ae,R=((Gt-bt)*kt-(ne-we)*Lt)/(ht*kt-wt*Lt);G=bt+ht*R-X.x,Y=we+wt*R-X.y;let w=G*G+Y*Y;if(w<=2)return new dt(G,Y);ut=Math.sqrt(w/2)}else{let Kt=!1;ht>Number.EPSILON?Lt>Number.EPSILON&&(Kt=!0):ht<-Number.EPSILON?Lt<-Number.EPSILON&&(Kt=!0):Math.sign(wt)===Math.sign(kt)&&(Kt=!0),Kt?(G=-wt,Y=ht,ut=Math.sqrt(U)):(G=ht,Y=wt,ut=Math.sqrt(U/2))}return new dt(G/ut,Y/ut)}let z=[];for(let X=0,$=W.length,H=$-1,G=X+1;X<$;X++,H++,G++)H===$&&(H=0),G===$&&(G=0),z[X]=q(W[X],W[H],W[G]);let Z=[],lt,ft=z.concat();for(let X=0,$=O;X<$;X++){let H=L[X];lt=[];for(let G=0,Y=H.length,ut=Y-1,ht=G+1;G<Y;G++,ut++,ht++)ut===Y&&(ut=0),ht===Y&&(ht=0),lt[G]=q(H[G],H[ut],H[ht]);Z.push(lt),ft=ft.concat(lt)}let vt;if(m===0)vt=ps.triangulateShape(W,L);else{let X=[],$=[];for(let H=0;H<m;H++){let G=H/m,Y=d*Math.cos(G*Math.PI/2),ut=p*Math.sin(G*Math.PI/2)+_;for(let ht=0,wt=W.length;ht<wt;ht++){let Lt=K(W[ht],z[ht],ut);F(Lt.x,Lt.y,-Y),G===0&&X.push(Lt)}for(let ht=0,wt=O;ht<wt;ht++){let Lt=L[ht];lt=Z[ht];let kt=[];for(let U=0,se=Lt.length;U<se;U++){let Kt=K(Lt[U],lt[U],ut);F(Kt.x,Kt.y,-Y),G===0&&kt.push(Kt)}G===0&&$.push(kt)}}vt=ps.triangulateShape(X,$)}let et=vt.length,yt=p+_;for(let X=0;X<I;X++){let $=u?K(E[X],ft[X],yt):E[X];y?(x.copy(A.normals[0]).multiplyScalar($.x),S.copy(A.binormals[0]).multiplyScalar($.y),b.copy(M[0]).add(x).add(S),F(b.x,b.y,b.z)):F($.x,$.y,0)}for(let X=1;X<=h;X++)for(let $=0;$<I;$++){let H=u?K(E[$],ft[$],yt):E[$];y?(x.copy(A.normals[X]).multiplyScalar(H.x),S.copy(A.binormals[X]).multiplyScalar(H.y),b.copy(M[X]).add(x).add(S),F(b.x,b.y,b.z)):F(H.x,H.y,f/h*X)}for(let X=m-1;X>=0;X--){let $=X/m,H=d*Math.cos($*Math.PI/2),G=p*Math.sin($*Math.PI/2)+_;for(let Y=0,ut=W.length;Y<ut;Y++){let ht=K(W[Y],z[Y],G);F(ht.x,ht.y,f+H)}for(let Y=0,ut=L.length;Y<ut;Y++){let ht=L[Y];lt=Z[Y];for(let wt=0,Lt=ht.length;wt<Lt;wt++){let kt=K(ht[wt],lt[wt],G);y?F(kt.x,kt.y+M[h-1].y,M[h-1].x+H):F(kt.x,kt.y,f+H)}}}Mt(),Pt();function Mt(){let X=s.length/3;if(u){let $=0,H=I*$;for(let G=0;G<et;G++){let Y=vt[G];nt(Y[2]+H,Y[1]+H,Y[0]+H)}$=h+m*2,H=I*$;for(let G=0;G<et;G++){let Y=vt[G];nt(Y[0]+H,Y[1]+H,Y[2]+H)}}else{for(let $=0;$<et;$++){let H=vt[$];nt(H[2],H[1],H[0])}for(let $=0;$<et;$++){let H=vt[$];nt(H[0]+I*h,H[1]+I*h,H[2]+I*h)}}n.addGroup(X,s.length/3-X,0)}function Pt(){let X=s.length/3,$=0;mt(W,$),$+=W.length;for(let H=0,G=L.length;H<G;H++){let Y=L[H];mt(Y,$),$+=Y.length}n.addGroup(X,s.length/3-X,1)}function mt(X,$){let H=X.length;for(;--H>=0;){let G=H,Y=H-1;Y<0&&(Y=X.length-1);for(let ut=0,ht=h+m*2;ut<ht;ut++){let wt=I*ut,Lt=I*(ut+1),kt=$+G+wt,U=$+Y+wt,se=$+Y+Lt,Kt=$+G+Lt;J(kt,U,se,Kt)}}}function F(X,$,H){l.push(X),l.push($),l.push(H)}function nt(X,$,H){k(X),k($),k(H);let G=s.length/3,Y=v.generateTopUV(n,s,G-3,G-2,G-1);st(Y[0]),st(Y[1]),st(Y[2])}function J(X,$,H,G){k(X),k($),k(G),k($),k(H),k(G);let Y=s.length/3,ut=v.generateSideWallUV(n,s,Y-6,Y-3,Y-2,Y-1);st(ut[0]),st(ut[1]),st(ut[3]),st(ut[1]),st(ut[2]),st(ut[3])}function k(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function st(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Nm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dh[s.type]().fromJSON(s)),new i(n,t.options)}},Dm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-f),new dt(u,1-p),new dt(_,1-g)]:[new dt(o,1-l),new dt(h,1-f),new dt(d,1-p),new dt(m,1-g)]}};function Nm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sa=class i extends Oo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ra=class i extends Te{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new B,u=new dt,d=new B,p=new B,_=new B,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*s,y=Math.sin(M),A=Math.cos(M);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*A,a.push(f.x,f.y,f.z),u.x=v/e,u.y=S/(t.length-1),o.push(u.x,u.y);let x=l[3*S+0]*y,b=l[3*S+1],C=l[3*S+0]*A;c.push(x,b,C)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let y=M+v*t.length,A=y,S=y+t.length,x=y+t.length+1,b=y+1;r.push(A,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var qe=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let M=0;M<c;M++){let y=M*f-r;p.push(y,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),A=v+1+c*(g+1),S=v+1+c*g;d.push(M,y,S),d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ki=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new B,u=new B,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,A=t*Math.cos(y),S=Math.sqrt(t*t-A*A),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let C=b/e,E=s+C*r;f.x=-S*Math.cos(E),f.y=A,f.z=S*Math.sin(E),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(C+x,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],A=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&d.push(M,y,S),(g!==n-1||l<Math.PI)&&d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var aa=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new B,d=new B,p=new B;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Af(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Af(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Af(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Um(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var bs={clone:Ms,merge:pn},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ho=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tn=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oa=class extends Tn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ni=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wo=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uh:r=t,o=2*e-n;break;case fh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:a=t,l=2*n-e;break;case fh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,M=(-1-d)*m+(1.5+d)*_+.5*p,y=d*m-d*_;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+v*a[c+A]+M*a[l+A]+y*a[f+A];return r}},Yo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Zo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ko=class extends Ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=d*u+p*2,v=f[g],M=f[g+1],y=t*u+p*2,A=h[y],S=h[y+1],x=km(n,e,v,A,s);r[p]=yd(x,_,M,S,m)}return r}};function yd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Bm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function km(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=yd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Bm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),mo(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case vo:e=this.InterpolantFactoryMethodSmooth;break;case ch:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;mo(this.settings)&&(Ef(this.settings.inTangents,t),Ef(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;mo(this.settings)&&(Cf(this.settings.inTangents,t),Cf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&kp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Po;var $i=class extends In{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Fr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="color";var $o=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="number";var jo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)di.slerpFlat(r,0,a,c-o,a,c,l);return r}},la=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends In{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Fr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="vector";var Mo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Rf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Rf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var tl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new tl,nr=class{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=new WeakMap,el=class extends nr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Mo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=zs.get(a);f===void 0&&(f=[],zs.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=qs("img");function l(){h(),e&&e(this);let f=zs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}zs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Mo.remove(`image:${t}`);let u=zs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ca=class extends nr{constructor(t){super(t)}load(t,e,n,s){let r=new dn,a=new el(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ha=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ua=class extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lh=new ye,Pf=new B,If=new B,nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pf),If.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(If),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(lh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},go=new B,xo=new di,ci=new B,fa=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,xo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(go,xo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xi=new B,Lf=new dt,Df=new dt,fn=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Lf,Df),e.subVectors(Df,Lf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Di=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xh=class extends nl{constructor(){super(new Di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var da=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Gs=-90,Vs=1,sr=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Gs,Vs,t,e);s.layers=this.layers,this.add(s);let r=new fn(Gs,Vs,t,e);r.layers=this.layers,this.add(r);let a=new fn(Gs,Vs,t,e);a.layers=this.layers,this.add(a);let o=new fn(Gs,Vs,t,e);o.layers=this.layers,this.add(o);let l=new fn(Gs,Vs,t,e);l.layers=this.layers,this.add(l);let c=new fn(Gs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},il=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},pa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=zm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function zm(){this._document.hidden===!1&&this.reset()}var qh="\\[\\]\\.:\\/",Gm=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",Vm="[^"+qh.replace("\\.","")+"]",Hm=/((?:WC+[\/:])*)/.source.replace("WC",Yh),Wm=/(WCOD+)?/.source.replace("WCOD",Vm),Xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),Ym=new RegExp("^"+Hm+Wm+Xm+qm+"$"),Zm=["material","materials","bones","map"],_o=["__proto__","constructor","prototype"],_h=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(t){let e=Ym.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(_o.includes(n)||_o.includes(e.objectIndex)||_o.includes(s)||_o.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=_h;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cy=new Float32Array(1);var Qh=class Qh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Qh.prototype.isMatrix2=!0;var vh=Qh;function Zh(i,t,e,n){let s=Km(n);switch(e){case Fh:return i*t;case fl:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case es:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case Oh:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case ml:return i*t*4/s.components*s.byteLength;case _a:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case yl:case Ml:case Sl:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case ba:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zl:case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Km(i){switch(i){case An:case Lh:return{byteLength:1,components:1};case lr:case Dh:case Ve:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case si:case cl:case bn:return{byteLength:4,components:1};case Nh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function i0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var s0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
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
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K0=`#ifdef USE_ANISOTROPY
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,eg=`uniform sampler2D dfgLUT;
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
}`,ng=`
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dg=`#if defined( USE_POINTS_UV )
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
#endif`,pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xg=`#if defined( USE_MORPHCOLORS )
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
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ag=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform float backgroundBlurriness;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
}`,ux=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,wx=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,Ax=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Px=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Nx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:s0,alphahash_pars_fragment:r0,alphamap_fragment:a0,alphamap_pars_fragment:o0,alphatest_fragment:l0,alphatest_pars_fragment:c0,aomap_fragment:h0,aomap_pars_fragment:u0,batching_pars_vertex:f0,batching_vertex:d0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:x0,bumpmap_pars_fragment:_0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:b0,color_fragment:S0,color_pars_fragment:w0,color_pars_vertex:T0,color_vertex:A0,common:E0,defaultnormal_vertex:C0,displacementmap_pars_vertex:R0,displacementmap_vertex:P0,emissivemap_fragment:I0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:N0,envmap_fragment:U0,envmap_common_pars_fragment:F0,envmap_pars_fragment:O0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:K0,envmap_vertex:k0,fog_vertex:z0,fog_pars_vertex:G0,fog_fragment:V0,fog_pars_fragment:H0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:Z0,lights_toon_fragment:J0,lights_toon_pars_fragment:$0,lights_phong_fragment:j0,lights_phong_pars_fragment:Q0,lights_physical_fragment:tg,lights_physical_pars_fragment:eg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,lightprobes_pars_fragment:rg,logdepthbuf_fragment:ag,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:lg,logdepthbuf_vertex:cg,map_fragment:hg,map_pars_fragment:ug,map_particle_fragment:fg,map_particle_pars_fragment:dg,metalnessmap_fragment:pg,metalnessmap_pars_fragment:mg,morphinstance_vertex:gg,morphcolor_vertex:xg,morphnormal_vertex:_g,morphtarget_pars_vertex:vg,morphtarget_vertex:yg,normal_fragment_begin:Mg,normal_fragment_maps:bg,normal_pars_fragment:Sg,normal_pars_vertex:wg,normal_vertex:Tg,normalmap_pars_fragment:Ag,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Cg,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Pg,opaque_fragment:Ig,packing:Lg,premultiplied_alpha_fragment:Dg,project_vertex:Ng,dithering_fragment:Ug,dithering_pars_fragment:Fg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:zg,shadowmap_vertex:Gg,shadowmask_pars_fragment:Vg,skinbase_vertex:Hg,skinning_pars_vertex:Wg,skinning_vertex:Xg,skinnormal_vertex:qg,specularmap_fragment:Yg,specularmap_pars_fragment:Zg,tonemapping_fragment:Kg,tonemapping_pars_fragment:Jg,transmission_fragment:$g,transmission_pars_fragment:jg,uv_pars_fragment:Qg,uv_pars_vertex:tx,uv_vertex:ex,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:rx,backgroundCube_frag:ax,cube_vert:ox,cube_frag:lx,depth_vert:cx,depth_frag:hx,distance_vert:ux,distance_frag:fx,equirect_vert:dx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:xx,meshbasic_frag:_x,meshlambert_vert:vx,meshlambert_frag:yx,meshmatcap_vert:Mx,meshmatcap_frag:bx,meshnormal_vert:Sx,meshnormal_frag:wx,meshphong_vert:Tx,meshphong_frag:Ax,meshphysical_vert:Ex,meshphysical_frag:Cx,meshtoon_vert:Rx,meshtoon_frag:Px,points_vert:Ix,points_frag:Lx,shadow_vert:Dx,shadow_frag:Nx,sprite_vert:Ux,sprite_frag:Fx},Ca=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xe(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ni});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===vs&&(e.minFilter=tn),new sr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new sr(1,10,null),this._boxMesh=new de(new Xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jl(i,t,e){return new Ca(i,{minFilter:vs,generateMipmaps:t,type:Ve,colorSpace:Or,depthBuffer:e})}function fr(i,t,e){return new Ae({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:an,blending:Ni,depthTest:!1,depthWrite:!1})}function bd(i){return fr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sd(i){return fr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ox=256,wd=256,Bx=512,nu=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ql(6/r),16),Ox),o=Math.min(2*a,wd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jl(a,!1,!1),n.texture.minFilter=tn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=kx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ql(s),wd),Bx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function kx(){return fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},xi={basic:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:pn([Ut.points,Ut.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:pn([Ut.common,Ut.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:pn([Ut.sprite,Ut.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:pn([Ut.lights,Ut.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};xi.physical={uniforms:pn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Yl={r:0,b:0,g:0},zx=new ye,Wd=new ie;Wd.set(-1,0,0,0,1,0,0,0,1);function Gx(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Ui||x===ts||x===ga||x===xa)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){let S=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let b=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new nu(i)),x.renderTarget=p.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(A){let S=!1,x=_(A);x===null?M(a,o):x&&x.isColor&&(M(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new de(new Xe(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Ms(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wd),c.material.toneMapped=ge.getTransfer(x.colorSpace)!==be,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new de(new qe(2,2),new Ae({name:"BackgroundMaterial",uniforms:Ms(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ge.getTransfer(x.colorSpace)!==be,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,S){A.getRGB(Yl,Xh(i)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:g,addToRenderList:v,dispose:y}}function Vx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,D,P,O,W){let K=!1,I=f(L,O,P,D);r!==I&&(r=I,c(r.object)),K=d(L,O,P,W),K&&p(L,O,P,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(L,D,P,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,D,P,O){let W=O.wireframe===!0,K=n[D.id];K===void 0&&(K={},n[D.id]=K);let I=L.isInstancedMesh===!0?L.id:0,q=K[I];q===void 0&&(q={},K[I]=q);let z=q[P.id];z===void 0&&(z={},q[P.id]=z);let Z=z[W];return Z===void 0&&(Z=u(l()),z[W]=Z),Z}function u(L){let D=[],P=[],O=[];for(let W=0;W<e;W++)D[W]=0,P[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,D,P,O){let W=r.attributes,K=D.attributes,I=0,q=P.getAttributes();for(let z in q)if(q[z].location>=0){let lt=W[z],ft=K[z];if(ft===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ft=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ft=L.instanceColor)),lt===void 0||lt.attribute!==ft||ft&&lt.data!==ft.data)return!0;I++}return r.attributesNum!==I||r.index!==O}function p(L,D,P,O){let W={},K=D.attributes,I=0,q=P.getAttributes();for(let z in q)if(q[z].location>=0){let lt=K[z];lt===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(lt=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(lt=L.instanceColor));let ft={};ft.attribute=lt,lt&&lt.data&&(ft.data=lt.data),W[z]=ft,I++}r.attributes=W,r.attributesNum=I,r.index=O}function _(){let L=r.newAttributes;for(let D=0,P=L.length;D<P;D++)L[D]=0}function m(L){g(L,0)}function g(L,D){let P=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;P[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),W[L]!==D&&(i.vertexAttribDivisor(L,D),W[L]=D)}function v(){let L=r.newAttributes,D=r.enabledAttributes;for(let P=0,O=D.length;P<O;P++)D[P]!==L[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function M(L,D,P,O,W,K,I){I===!0?i.vertexAttribIPointer(L,D,P,W,K):i.vertexAttribPointer(L,D,P,O,W,K)}function y(L,D,P,O){_();let W=O.attributes,K=P.getAttributes(),I=D.defaultAttributeValues;for(let q in K){let z=K[q];if(z.location>=0){let Z=W[q];if(Z===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let lt=Z.normalized,ft=Z.itemSize,vt=t.get(Z);if(vt===void 0)continue;let et=vt.buffer,yt=vt.type,Mt=vt.bytesPerElement,Pt=yt===i.INT||yt===i.UNSIGNED_INT||Z.gpuType===cl;if(Z.isInterleavedBufferAttribute){let mt=Z.data,F=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,nt=Z.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)g(z.location+J,mt.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let J=0;J<z.locationSize;J++)m(z.location+J);i.bindBuffer(i.ARRAY_BUFFER,et);for(let J=0;J<z.locationSize;J++)M(z.location+J,ft/z.locationSize,yt,lt,F*Mt,(nt+ft/z.locationSize*J)*Mt,Pt)}else{if(Z.isInstancedBufferAttribute){for(let mt=0;mt<z.locationSize;mt++)g(z.location+mt,Z.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let mt=0;mt<z.locationSize;mt++)m(z.location+mt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let mt=0;mt<z.locationSize;mt++)M(z.location+mt,ft/z.locationSize,yt,lt,ft*Mt,ft/z.locationSize*mt*Mt,Pt)}}else if(I!==void 0){let lt=I[q];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(z.location,lt);break;case 3:i.vertexAttrib3fv(z.location,lt);break;case 4:i.vertexAttrib4fv(z.location,lt);break;default:i.vertexAttrib1fv(z.location,lt)}}}}v()}function A(){C();for(let L in n){let D=n[L];for(let P in D){let O=D[P];for(let W in O){let K=O[W];for(let I in K)h(K[I].object),delete K[I];delete O[W]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let P in D){let O=D[P];for(let W in O){let K=O[W];for(let I in K)h(K[I].object),delete K[I];delete O[W]}}delete n[L.id]}function x(L){for(let D in n){let P=n[D];for(let O in P){let W=P[O];if(W[L.id]===void 0)continue;let K=W[L.id];for(let I in K)h(K[I].object),delete K[I];delete W[L.id]}}}function b(L){for(let D in n){let P=n[D],O=L.isInstancedMesh===!0?L.id:0,W=P[O];if(W!==void 0){for(let K in W){let I=W[K];for(let q in I)h(I[q].object),delete I[q];delete W[K]}delete P[O],Object.keys(P).length===0&&delete n[D]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Hx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ri&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Ve&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==An&&x!==bn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:S}}function Xx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(p,u,M,d);for(let A=0;A!==M;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==_;++M,y+=4)a.copy(f[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Td=256,qx=3,Yx=20,Xd=256,qd=16,Zx=3,Kx=new B,Jx=new zt,ur=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Kx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Jx));let m=new sr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Td,ql(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===ts?this._setSize(t.image.length===0?Td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Jl(t,!1,!1),n=Math.log2(t)-qx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$x(),this._integrationMaterial=jx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Zx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function $x(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xd}u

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
	`)}function jx(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qd}},`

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
	`)}function Qx(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yx}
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
	`)}function t_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ga||d===xa)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Ca(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===ga||d===xa,_=d===Ui||d===ts;if(p||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ur(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new ur(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===ga?u.mapping=Ui:d===xa&&(u.mapping=ts),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function e_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function n_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,M=m.count>=65535?$s:Js,y=new M(Math.ceil(v/3)*6,1),A=y.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,C=0;b<v;b+=3){let E=x[b+0],L=x[b+1],D=x[b+2];A[C++]=E,A[C++]=L,A[C++]=L,A[C++]=D,A[C++]=D,A[C++]=E}}else{g=m.version;for(let x=0,b=0;x<v;x+=3){let C=x+0,E=x+1,L=x+2;A[b++]=C,A[b++]=E,A[b++]=E,A[b++]=L,A[b++]=L,A[b++]=C}}y.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function i_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function s_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r_(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=o.attributes.position.count*M,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*A*4*f),x=new kr(S,y,A,f);x.type=bn,x.needsUpdate=!0;let b=M*4;for(let E=0;E<f;E++){let L=m[E],D=g[E],P=v[E],O=y*A*4*E;for(let W=0;W<L.count;W++){let K=W*b;d===!0&&(s.fromBufferAttribute(L,W),S[O+K+0]=s.x,S[O+K+1]=s.y,S[O+K+2]=s.z,S[O+K+3]=0),p===!0&&(s.fromBufferAttribute(D,W),S[O+K+4]=s.x,S[O+K+5]=s.y,S[O+K+6]=s.z,S[O+K+7]=0),_===!0&&(s.fromBufferAttribute(P,W),S[O+K+8]=s.x,S[O+K+9]=s.y,S[O+K+10]=s.z,S[O+K+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new dt(y,A)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function a_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var o_={[wh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[or]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function l_(i,t,e,n,s,r){let a=new ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Te;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let f=new Ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new de(h,f),d=new Di(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,M=[],y=!1,A=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<M.length;b++){let C=M[b];C.setSize&&C.setSize(S,x)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,b=a.height;M.length>0&&o===null&&(o=new ke(x,b,{type:Ve,depthBuffer:!1,stencilBuffer:!1}),l=new ke(x,b,{type:Ve,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Li(x,b),r===!0&&(c.format=mi,c.type=ys)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<M.length;E++){let L=M[E];L.setSize&&L.setSize(x,b),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Ln&&M.length===0)return!1;if(v=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Ln,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),b=(x-A)/1e3;A=x;let C=a,E=o;for(let L=0;L<M.length;L++){let D=M[L];D.enabled!==!1&&(D.render(S,E,C,b),D.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,f.defines={},ge.getTransfer(p)===be&&(f.defines.SRGB_TRANSFER="");let L=o_[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(v),S.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Yd=new dn,Zd=new Li(1,1),Kd=new Yr(1),Jd=new kr,$d=new No,jd=new qr,Ad=[],Ed=[],Cd=new Float32Array(16),Rd=new Float32Array(9),Pd=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $l(i,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),Je(e,n)}}function p_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),Je(e,n)}}function m_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),Je(e,n)}}function g_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function jl(i){return i.version===0&&(i.compareFunction=zh,i.needsUpdate=!0),i}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(Zd):r=Yd,e.setTexture2D(t||r,s)}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$d,s)}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(Kd):r=jd,e.setTextureCube(t||r,s)}function E_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jd,s)}function C_(i){switch(i){case 5126:return c_;case 35664:return h_;case 35665:return u_;case 35666:return f_;case 35674:return d_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return x_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return M_;case 36295:return b_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return E_}}function R_(i,t){i.uniform1fv(this.addr,t)}function P_(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function I_(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function L_(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function D_(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N_(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U_(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F_(i,t){i.uniform1iv(this.addr,t)}function O_(i,t){i.uniform2iv(this.addr,t)}function B_(i,t){i.uniform3iv(this.addr,t)}function k_(i,t){i.uniform4iv(this.addr,t)}function z_(i,t){i.uniform1uiv(this.addr,t)}function G_(i,t){i.uniform2uiv(this.addr,t)}function V_(i,t){i.uniform3uiv(this.addr,t)}function H_(i,t){i.uniform4uiv(this.addr,t)}function W_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jl(Zd):a=Yd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function X_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$d,r[a])}function q_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jl(Kd):a=jd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Y_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jd,r[a])}function Z_(i){switch(i){case 5126:return R_;case 35664:return P_;case 35665:return I_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return U_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return k_;case 5125:return z_;case 36294:return G_;case 36295:return V_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}var iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C_(e.type)}},su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z_(e.type)}},ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Id(i,t){i.seq.push(t),i.map[t.id]=t}function K_(i,t,e){let n=i.name,s=n.length;for(tu.lastIndex=0;;){let r=tu.exec(n),a=tu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Id(e,c===void 0?new iu(o,i,t):new su(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ru(o),Id(e,f)),e=f}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);K_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J_=37297,$_=0;function j_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Dd=new ie;function Q_(i){ge._getMatrix(Dd,ge.workingColorSpace,i);let t=`mat3( ${Dd.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+j_(i.getShaderSource(t),o)}else return r}function tv(i,t){let e=Q_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ev={[wh]:"Linear",[Th]:"Reinhard",[Ah]:"Cineon",[or]:"ACESFilmic",[Ch]:"AgX",[Rh]:"Neutral",[Eh]:"Custom"};function nv(i,t){let e=ev[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new B;function iv(){ge.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function av(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ea(i){return i!==""}function Ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(i){return i.replace(ov,lv)}function lv(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return au(e)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(cv,hv)}function hv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var uv={[Qi]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function fv(i){return uv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dv={[ts]:"ENVMAP_MODE_REFRACTION"};function pv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mv={[ol]:"ENVMAP_BLENDING_MULTIPLY",[Qf]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function gv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mv[i.combine]||"ENVMAP_BLENDING_NONE"}function xv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=fv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pv(e),f=gv(e),u=sv(e),d=rv(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ea).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ea).join(`
`),m.length>0&&(m+=`
`)):(_=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ln?nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,tv("linearToOutputTexel",e.outputColorSpace),iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=au(a),a=Ud(a,e),a=Fd(a,e),o=au(o),o=Ud(o,e),o=Fd(o,e),a=Od(a),o=Od(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,M=g+m+o,y=Ld(s,s.VERTEX_SHADER,v),A=Ld(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(A)||"",O=L.trim(),W=D.trim(),K=P.trim(),I=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,A);else{let z=Nd(s,y,"vertex"),Z=Nd(s,A,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+z+`
`+Z)}else O!==""?Qt("WebGLProgram: Program Info Log:",O):(W===""||K==="")&&(q=!1);q&&(E.diagnostics={runnable:I,programLog:O,vertexShader:{log:W,prefix:_},fragmentShader:{log:K,prefix:m}})}s.deleteShader(y),s.deleteShader(A),x=new hr(s,p),b=av(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,J_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var _v=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lu(t),e.set(t,n)),n}},lu=class{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}};function vv(i){return i===es||i===ba||i===Sa}function yv(i,t,e,n,s,r){let a=new zr,o=new ou,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,C,E,L,D){let P=E.fog,O=L.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=t.get(x.envMap||W,K),q=u[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&Qt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,lt=Z!==void 0?Z.length:0,ft=0;O.morphAttributes.position!==void 0&&(ft=1),O.morphAttributes.normal!==void 0&&(ft=2),O.morphAttributes.color!==void 0&&(ft=3);let vt,et,yt,Mt;if(q){let Nt=xi[q];vt=Nt.vertexShader,et=Nt.fragmentShader}else{vt=x.vertexShader,et=x.fragmentShader;let Nt=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,Nt,ce),yt=Nt.id,Mt=ce.id}let Pt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),F=L.isInstancedMesh===!0,nt=L.isBatchedMesh===!0,J=!!x.map,k=!!x.matcap,st=!!I,X=st&&I.isPMREMTexture===!0,$=!!x.aoMap,H=!!x.lightMap,G=!!x.bumpMap&&x.wireframe===!1,Y=!!x.normalMap,ut=!!x.displacementMap,ht=!!x.emissiveMap,wt=!!x.metalnessMap,Lt=!!x.roughnessMap,kt=x.anisotropy>0,U=x.clearcoat>0,se=x.diffuseRoughness>0,Kt=x.dispersion>0,ae=x.retroreflectivity>0,bt=x.iridescence>0,we=x.sheen>0,Gt=x.transmission>0,ne=kt&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,w=U&&!!x.clearcoatNormalMap,j=U&&!!x.clearcoatRoughnessMap,gt=se&&!!x.diffuseRoughnessMap,ct=bt&&!!x.iridescenceMap,Tt=bt&&!!x.iridescenceThicknessMap,Et=we&&!!x.sheenColorMap,at=we&&!!x.sheenRoughnessMap,ot=!!x.specularMap,At=!!x.specularColorMap,Vt=!!x.specularIntensityMap,N=Gt&&!!x.transmissionMap,rt=Gt&&!!x.thicknessMap,xt=!!x.gradientMap,St=!!x.alphaMap,It=x.alphaTest>0,Dt=!!x.alphaHash,jt=!!x.extensions,_t=Ln;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(_t=i.toneMapping);let oe=X?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Yt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:vt,fragmentShader:et,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:nt,batchingColor:nt&&L._colorsTexture!==null,instancing:F,instancingColor:F&&L.instanceColor!==null,instancingMorph:F&&L.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:J,matcap:k,envMap:st,envMapMode:st&&I.mapping,envMapPMREM:X,envMapMaxLod:X?oe.length-1:null,envMapSize:X?oe[0].width:null,aoMap:$,lightMap:H,bumpMap:G,normalMap:Y,displacementMap:ut,emissiveMap:ht,normalMapObjectSpace:Y&&x.normalMapType===id,normalMapTangentSpace:Y&&x.normalMapType===wa,packedNormalMap:Y&&x.normalMapType===wa&&vv(x.normalMap.format),metalnessMap:wt,roughnessMap:Lt,anisotropy:kt,anisotropyMap:ne,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:se,diffuseRoughnessMap:gt,dispersion:Kt,retroreflection:ae,iridescence:bt,iridescenceMap:ct,iridescenceThicknessMap:Tt,sheen:we,sheenColorMap:Et,sheenRoughnessMap:at,specularMap:ot,specularColorMap:At,specularIntensityMap:Vt,transmission:Gt,transmissionMap:N,thicknessMap:rt,gradientMap:xt,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:It,alphaHash:Dt,combine:x.combine,mapUv:J&&d(x.map.channel),aoMapUv:$&&d(x.aoMap.channel),lightMapUv:H&&d(x.lightMap.channel),bumpMapUv:G&&d(x.bumpMap.channel),normalMapUv:Y&&d(x.normalMap.channel),displacementMapUv:ut&&d(x.displacementMap.channel),emissiveMapUv:ht&&d(x.emissiveMap.channel),metalnessMapUv:wt&&d(x.metalnessMap.channel),roughnessMapUv:Lt&&d(x.roughnessMap.channel),anisotropyMapUv:ne&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(x.sheenRoughnessMap.channel),specularMapUv:ot&&d(x.specularMap.channel),specularColorMapUv:At&&d(x.specularColorMap.channel),specularIntensityMapUv:Vt&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:rt&&d(x.thicknessMap.channel),alphaMapUv:St&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Y||kt),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(J||St),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Y===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ft,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:J&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:ht&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xe,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&x.extensions.multiDraw===!0||nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=u[x.type],C;if(b){let E=xi[b];C=bs.clone(E.uniforms)}else C=x.uniforms;return C}function M(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new xv(i,b,x,s),c.push(C),h.set(b,C)),C}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:S}}function Mv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(u,d,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,d,p,_,m,g){let v=o(u,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||bv),n.length>1&&n.sort(d||kd),s.length>1&&s.sort(d||kd)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Sv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new zd,i.set(n,[a])):s>=r.length?(a=new zd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new zt};break;case"SpotLight":e={position:new B,direction:new B,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Tv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Av=0;function Ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cv(i){let t=new wv,e=Tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new ye,a=new ye;function o(c){let h=0,f=0,u=0,d=0,p=0,_=0,m=0,g=0,v=0,M=0,y=0,A=0,S=0,x=0,b=0,C=0;c.sort(Ev);for(let L=0,D=c.length;L<D;L++){let P=c[L],O=P.color,W=P.intensity,K=P.distance,I=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===es?I=P.shadow.map.texture:I=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*W,f+=O.g*W,u+=O.b*W;else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=I;let lt=z.getViewportCount();for(let ft=0;ft<lt;ft++)n.sunShadowMatrix[_+ft]=z.getMatrix(ft),n.sunShadowCascade[_+ft]=z._cascadeData[ft];_+=lt,p++}n.sun[d]=q,d++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=I,n.directionalShadowMatrix[m]=P.shadow.matrix,A++}n.directional[m]=q,m++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(O).multiplyScalar(W),q.distance=K,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[v]=q;let z=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,z.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=z.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=I,x++}v++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(O).multiplyScalar(W),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=q,M++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let z=P.shadow,Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=q,g++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(W),q.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[y]=q,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==A||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,E.sunLength=d,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=A,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=b,n.version=Av++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Gd(i){let t=new Cv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Rv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gd(i),t.set(s,[o])):r>=a.length?(o=new Gd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`,Lv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Dv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Vd=new ye,Aa=new B,eu=new B;function Nv(i,t,e){let n=new Zi,s=new dt,r=new dt,a=new Ce,o=new Wo,l=new Xo,c={},h=e.maxTextureSize,f={[ii]:an,[an]:ii,[xe]:xe},u=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Pv,fragmentShader:Iv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new de(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qi;let g=this.type;this.render=function(S,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Ff&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qi);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ni),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(W=>W.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,W=S.length;O<W;O++){let K=S[O],I=K.shadow;if(I===void 0){Qt("WebGLShadowMap:",K,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let q=I.getFrameExtents();s.multiply(q),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,I.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=z,I.map===null||P===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===rr){if(K.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new ke(s.x,s.y,{format:es,type:Ve,minFilter:tn,magFilter:tn,generateMipmaps:!1}),I.map.texture.name=K.name+".shadowMap",I.map.depthTexture=new Li(s.x,s.y,bn),I.map.depthTexture.name=K.name+".shadowMapDepth",I.map.depthTexture.format=ui,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Be,I.map.depthTexture.magFilter=Be}else K.isPointLight?(I.map=new Ca(s.x),I.map.depthTexture=new Yr(s.x,si)):(I.map=new ke(s.x,s.y),I.map.depthTexture=new Li(s.x,s.y,si)),I.map.depthTexture.name=K.name+".shadowMap",I.map.depthTexture.format=ui,this.type===Qi?(I.map.depthTexture.compareFunction=z?kh:Bh,I.map.depthTexture.minFilter=tn,I.map.depthTexture.magFilter=tn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Be,I.map.depthTexture.magFilter=Be);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let Z=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();K.isPointLight!==!0&&I.updateMatrices(K,b);let lt=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:b.layers;for(let ft=0;ft<Z;ft++){let vt=I.getCamera(ft);if(K.isPointLight){let et=I.camera,yt=I.matrix,Mt=K.distance||et.far;Mt!==et.far&&(et.far=Mt,et.updateProjectionMatrix()),Aa.setFromMatrixPosition(K.matrixWorld),et.position.copy(Aa),eu.copy(et.position),eu.add(Lv[ft]),et.up.copy(Dv[ft]),et.lookAt(eu),et.updateMatrixWorld(),yt.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Vd.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Vd,et.coordinateSystem,et.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(I.map),i.clear());let et=I.getViewport(ft);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),D.viewport(a)}n=I.getFrustum(ft),y(x,b,vt,K,lt,this.type)}I.isPointLightShadow!==!0&&this.type===rr&&v(I,b),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,E,L)};function v(S,x){let b=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new ke(s.x,s.y,{format:es,type:Ve}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function M(S,x,b,C){let E=null,L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)E=L;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=E.uuid,P=x.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let W=O[P];W===void 0&&(W=E.clone(),O[P]=W,x.addEventListener("dispose",A)),E=W}if(E.visible=x.visible,E.wireframe=x.wireframe,C===rr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=b}return E}function y(S,x,b,C,E,L){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===rr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let O=t.update(S),W=S.material;if(Array.isArray(W)){let K=O.groups;for(let I=0,q=K.length;I<q;I++){let z=K[I],Z=W[z.materialIndex];if(Z&&Z.visible){let lt=M(S,Z,C,L);S.onBeforeShadow(i,S,x,b,O,lt,z),i.renderBufferDirect(b,null,O,lt,S,z),S.onAfterShadow(i,S,x,b,O,lt,z)}}}else if(W.visible){let K=M(S,W,C,L);S.onBeforeShadow(i,S,x,b,O,K,null),i.renderBufferDirect(b,null,O,K,S,null),S.onAfterShadow(i,S,x,b,O,K,null)}}let P=S.children;for(let O=0,W=P.length;O<W;O++)y(P[O],x,b,C,E,L)}function A(S){S.target.removeEventListener("dispose",A);for(let b in c){let C=c[b],E=S.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function Uv(i,t){function e(){let N=!1,rt=new Ce,xt=null,St=new Ce(0,0,0,0);return{setMask:function(It){xt!==It&&!N&&(i.colorMask(It,It,It,It),xt=It)},setLocked:function(It){N=It},setClear:function(It,Dt,jt,_t,oe){oe===!0&&(It*=_t,Dt*=_t,jt*=_t),rt.set(It,Dt,jt,_t),St.equals(rt)===!1&&(i.clearColor(It,Dt,jt,_t),St.copy(rt))},reset:function(){N=!1,xt=null,St.set(-1,0,0,0)}}}function n(){let N=!1,rt=!1,xt=null,St=null,It=null;return{setReversed:function(Dt){if(rt!==Dt){let jt=t.get("EXT_clip_control");Dt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),rt=Dt;let _t=It;It=null,this.setClear(_t)}},getReversed:function(){return rt},setTest:function(Dt){Dt?mt(i.DEPTH_TEST):F(i.DEPTH_TEST)},setMask:function(Dt){xt!==Dt&&!N&&(i.depthMask(Dt),xt=Dt)},setFunc:function(Dt){if(rt&&(Dt=pd[Dt]),St!==Dt){switch(Dt){case bo:i.depthFunc(i.NEVER);break;case So:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Dt}},setLocked:function(Dt){N=Dt},setClear:function(Dt){It!==Dt&&(It=Dt,rt&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){N=!1,xt=null,St=null,It=null,rt=!1}}}function s(){let N=!1,rt=null,xt=null,St=null,It=null,Dt=null,jt=null,_t=null,oe=null;return{setTest:function(Yt){N||(Yt?mt(i.STENCIL_TEST):F(i.STENCIL_TEST))},setMask:function(Yt){rt!==Yt&&!N&&(i.stencilMask(Yt),rt=Yt)},setFunc:function(Yt,Nt,ce){(xt!==Yt||St!==Nt||It!==ce)&&(i.stencilFunc(Yt,Nt,ce),xt=Yt,St=Nt,It=ce)},setOp:function(Yt,Nt,ce){(Dt!==Yt||jt!==Nt||_t!==ce)&&(i.stencilOp(Yt,Nt,ce),Dt=Yt,jt=Nt,_t=ce)},setLocked:function(Yt){N=Yt},setClear:function(Yt){oe!==Yt&&(i.clearStencil(Yt),oe=Yt)},reset:function(){N=!1,rt=null,xt=null,St=null,It=null,Dt=null,jt=null,_t=null,oe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,A=null,S=null,x=null,b=new zt(0,0,0),C=0,E=!1,L=null,D=null,P=null,O=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=q>=2);let Z=null,lt={},ft=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),et=new Ce().fromArray(ft),yt=new Ce().fromArray(vt);function Mt(N,rt,xt,St){let It=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(N,Dt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<xt;jt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(rt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Dt}let Pt={};Pt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(Ws),Y(!1),ut(yh),mt(i.CULL_FACE),H(Ni);function mt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function F(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function nt(N,rt){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===rt&&u[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),u[i.DRAW_FRAMEBUFFER]=rt,u[i.READ_FRAMEBUFFER]=rt,!0):u[N]===rt?!1:(i.bindFramebuffer(N,rt),u[N]=rt,!0)}function J(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function k(N,rt){let xt=p,St=!1;if(N){xt=d.get(rt),xt===void 0&&(xt=[],d.set(rt,xt));let It=N.textures;if(xt.length!==It.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,jt=It.length;Dt<jt;Dt++)xt[Dt]=i.COLOR_ATTACHMENT0+Dt;xt.length=It.length,St=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,St=!0);St&&i.drawBuffers(xt)}function st(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let X={[_s]:i.FUNC_ADD,[Of]:i.FUNC_SUBTRACT,[Bf]:i.FUNC_REVERSE_SUBTRACT};X[kf]=i.MIN,X[zf]=i.MAX;let $={[Gf]:i.ZERO,[al]:i.ONE,[Vf]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[qf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Hf]:i.ONE_MINUS_SRC_COLOR,[ma]:i.ONE_MINUS_SRC_ALPHA,[Yf]:i.ONE_MINUS_DST_COLOR,[Xf]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[Jf]:i.ONE_MINUS_CONSTANT_COLOR,[$f]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function H(N,rt,xt,St,It,Dt,jt,_t,oe,Yt){if(N===Ni){m===!0&&(F(i.BLEND),m=!1);return}if(m===!1&&(mt(i.BLEND),m=!0),N!==rl){if(N!==g||Yt!==E){if((v!==_s||A!==_s)&&(i.blendEquation(i.FUNC_ADD),v=_s,A=_s),Yt)switch(N){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",N);break}else switch(N){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",N);break}M=null,y=null,S=null,x=null,b.set(0,0,0),C=0,g=N,E=Yt}return}It=It||rt,Dt=Dt||xt,jt=jt||St,(rt!==v||It!==A)&&(i.blendEquationSeparate(X[rt],X[It]),v=rt,A=It),(xt!==M||St!==y||Dt!==S||jt!==x)&&(i.blendFuncSeparate($[xt],$[St],$[Dt],$[jt]),M=xt,y=St,S=Dt,x=jt),(_t.equals(b)===!1||oe!==C)&&(i.blendColor(_t.r,_t.g,_t.b,oe),b.copy(_t),C=oe),g=N,E=!1}function G(N,rt){N.side===xe?F(i.CULL_FACE):mt(i.CULL_FACE);let xt=N.side===an;rt&&(xt=!xt),Y(xt),N.blending===ar&&N.transparent===!1?H(Ni):H(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let St=N.stencilWrite;o.setTest(St),St&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),wt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):F(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function ut(N){N!==Nf?(mt(i.CULL_FACE),N!==D&&(N===yh?i.cullFace(i.BACK):N===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):F(i.CULL_FACE),D=N}function ht(N){N!==P&&(I&&i.lineWidth(N),P=N)}function wt(N,rt,xt){N?(mt(i.POLYGON_OFFSET_FILL),(O!==rt||W!==xt)&&(O=rt,W=xt,a.getReversed()&&(rt=-rt,xt=-xt),i.polygonOffset(rt,xt))):F(i.POLYGON_OFFSET_FILL)}function Lt(N){N?mt(i.SCISSOR_TEST):F(i.SCISSOR_TEST)}function kt(N){N===void 0&&(N=i.TEXTURE0+K-1),Z!==N&&(i.activeTexture(N),Z=N)}function U(N,rt,xt){xt===void 0&&(Z===null?xt=i.TEXTURE0+K-1:xt=Z);let St=lt[xt];St===void 0&&(St={type:void 0,texture:void 0},lt[xt]=St),(St.type!==N||St.texture!==rt)&&(Z!==xt&&(i.activeTexture(xt),Z=xt),i.bindTexture(N,rt||Pt[N]),St.type=N,St.texture=rt)}function se(){let N=lt[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function bt(){try{i.texSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function we(){try{i.texSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function w(){try{i.texStorage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function j(){try{i.texImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function gt(){try{i.texImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function ct(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function Tt(N,rt){f[N]!==rt&&(i.pixelStorei(N,rt),f[N]=rt)}function Et(N){et.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),et.copy(N))}function at(N){yt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),yt.copy(N))}function ot(N,rt){let xt=c.get(rt);xt===void 0&&(xt=new WeakMap,c.set(rt,xt));let St=xt.get(N);St===void 0&&(St=i.getUniformBlockIndex(rt,N.name),i.uniformBlockBinding(rt,St,St),xt.set(N,St))}function At(N,rt,xt){let It=c.get(rt).get(N);l[It]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,xt),l[It]=xt)}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,lt={},u={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,A=null,S=null,x=null,b=new zt(0,0,0),C=0,E=!1,L=null,D=null,P=null,O=null,W=null,et.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:F,bindFramebuffer:nt,getBoundFramebuffer:J,drawBuffers:k,useProgram:st,setBlending:H,setMaterial:G,setFlipSided:Y,setCullFace:ut,setLineWidth:ht,setPolygonOffset:wt,setScissorTest:Lt,activeTexture:kt,bindTexture:U,unbindTexture:se,compressedTexImage2D:Kt,compressedTexImage3D:ae,texImage2D:j,texImage3D:gt,pixelStorei:Tt,getParameter:ct,updateUBOMapping:ot,uniformBlockBinding:At,texStorage2D:R,texStorage3D:w,texSubImage2D:bt,texSubImage3D:we,compressedTexSubImage2D:Gt,compressedTexSubImage3D:ne,scissor:Et,viewport:at,reset:Vt}}function Fv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):qs("canvas")}function v(R,w,j){let gt=1,ct=ne(R);if((ct.width>j||ct.height>j)&&(gt=j/Math.max(ct.width,ct.height)),gt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Tt=Math.floor(gt*ct.width),Et=Math.floor(gt*ct.height);u===void 0&&(u=g(Tt,Et));let at=w?g(Tt,Et):u;return at.width=Tt,at.height=Et,at.getContext("2d").drawImage(R,0,0,Tt,Et),Qt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+Tt+"x"+Et+")."),at}else return"data"in R&&Qt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),R;return R}function M(R){return R.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,w,j,gt,ct,Tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Et;gt&&(Et=t.get("EXT_texture_norm16"),Et||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=w;if(w===i.RED&&(j===i.FLOAT&&(at=i.R32F),j===i.HALF_FLOAT&&(at=i.R16F),j===i.UNSIGNED_BYTE&&(at=i.R8),j===i.UNSIGNED_SHORT&&Et&&(at=Et.R16_EXT),j===i.SHORT&&Et&&(at=Et.R16_SNORM_EXT)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.R8UI),j===i.UNSIGNED_SHORT&&(at=i.R16UI),j===i.UNSIGNED_INT&&(at=i.R32UI),j===i.BYTE&&(at=i.R8I),j===i.SHORT&&(at=i.R16I),j===i.INT&&(at=i.R32I)),w===i.RG&&(j===i.FLOAT&&(at=i.RG32F),j===i.HALF_FLOAT&&(at=i.RG16F),j===i.UNSIGNED_BYTE&&(at=i.RG8),j===i.UNSIGNED_SHORT&&Et&&(at=Et.RG16_EXT),j===i.SHORT&&Et&&(at=Et.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RG8UI),j===i.UNSIGNED_SHORT&&(at=i.RG16UI),j===i.UNSIGNED_INT&&(at=i.RG32UI),j===i.BYTE&&(at=i.RG8I),j===i.SHORT&&(at=i.RG16I),j===i.INT&&(at=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGB8UI),j===i.UNSIGNED_SHORT&&(at=i.RGB16UI),j===i.UNSIGNED_INT&&(at=i.RGB32UI),j===i.BYTE&&(at=i.RGB8I),j===i.SHORT&&(at=i.RGB16I),j===i.INT&&(at=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),j===i.UNSIGNED_INT&&(at=i.RGBA32UI),j===i.BYTE&&(at=i.RGBA8I),j===i.SHORT&&(at=i.RGBA16I),j===i.INT&&(at=i.RGBA32I)),w===i.RGB&&(j===i.UNSIGNED_SHORT&&Et&&(at=Et.RGB16_EXT),j===i.SHORT&&Et&&(at=Et.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),w===i.RGBA){let ot=Tt?Br:ge.getTransfer(ct);j===i.FLOAT&&(at=i.RGBA32F),j===i.HALF_FLOAT&&(at=i.RGBA16F),j===i.UNSIGNED_BYTE&&(at=ot===be?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Et&&(at=Et.RGBA16_EXT),j===i.SHORT&&Et&&(at=Et.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(R,w){let j;return R?w===null||w===si||w===ys?j=i.DEPTH24_STENCIL8:w===bn?j=i.DEPTH32F_STENCIL8:w===lr&&(j=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===si||w===ys?j=i.DEPTH_COMPONENT24:w===bn?j=i.DEPTH_COMPONENT32F:w===lr&&(j=i.DEPTH_COMPONENT16),j}function b(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Be&&R.minFilter!==tn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),_.register(R,w,w)}function E(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function L(R){P(R.target)}function D(R){O(R.target)}function P(R){R.removeEventListener("dispose",L),E(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function O(R){R.removeEventListener("dispose",D),E(R),q(R)}function W(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):P(w))}p.clear(),f.clear()}function K(R){let w=n.get(R);if(w.__webglInit===void 0)return;let j=R.source,gt=d.get(j);if(gt){let ct=gt[w.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&I(R),Object.keys(gt).length===0&&d.delete(j)}n.remove(R)}function I(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let j=R.source,gt=d.get(j);delete gt[w.__cacheKey],a.memory.textures--}function q(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let j=R.depthTexture;if(j&&j.renderTarget===R&&P(j),R.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(w.__webglFramebuffer[ct]))for(let Tt=0;Tt<w.__webglFramebuffer[ct].length;Tt++)i.deleteFramebuffer(w.__webglFramebuffer[ct][Tt]);else i.deleteFramebuffer(w.__webglFramebuffer[ct]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ct])}else{if(Array.isArray(w.__webglFramebuffer))for(let ct=0;ct<w.__webglFramebuffer.length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[ct]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ct=0;ct<w.__webglColorRenderbuffer.length;ct++)w.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ct]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let gt=R.textures;for(let ct=0,Tt=gt.length;ct<Tt;ct++){let Et=n.get(gt[ct]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(gt[ct])}n.remove(R)}let z=0;function Z(){z=0}function lt(){return z}function ft(R){z=R}function vt(){let R=z;return R>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function et(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function yt(R,w){let j=n.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&j.__version!==R.version){let gt=R.image;if(gt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{H(j,R,w);return}}else R.isExternalTexture&&(j.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function Mt(R,w){let j=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){H(j,R,w);return}else R.isExternalTexture&&(j.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function Pt(R,w){let j=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){H(j,R,w);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function mt(R,w){let j=n.get(R);if(R.version>0&&j.__version!==R.version){G(j,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let F={[Ci]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},nt={[Be]:i.NEAREST,[ll]:i.NEAREST_MIPMAP_NEAREST,[Ih]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[ed]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},J={[rd]:i.NEVER,[zh]:i.ALWAYS,[ad]:i.LESS,[Bh]:i.LEQUAL,[od]:i.EQUAL,[kh]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function k(R,w){let j=w.magFilter,gt=w.minFilter;if(w.type===bn&&w.format!==ui&&w.format!==mi&&t.has("OES_texture_float_linear")===!1&&((j!==Be||gt!==Be&&gt!==ll)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Be,gt=gt!==Be&&gt!==tn&&w.mipmaps.length>0?ll:Be),i.texParameteri(R,i.TEXTURE_WRAP_S,F[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,F[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,F[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,nt[j]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,nt[gt]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Be||w.minFilter!==Ih&&w.minFilter!==vs||w.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function st(R,w){let j=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",L),C(w));let gt=w.source,ct=d.get(gt);ct===void 0&&(ct={},d.set(gt,ct));let Tt=et(w);if(Tt!==R.__cacheKey){ct[Tt]===void 0&&(ct[Tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ct[Tt].usedTimes++;let Et=ct[R.__cacheKey];Et!==void 0&&(ct[R.__cacheKey].usedTimes--,Et.usedTimes===0&&I(w)),R.__cacheKey=Tt,R.__webglTexture=ct[Tt].texture}return j}function X(R,w,j){return Math.floor(Math.floor(R/j)/w)}function $(R,w,j,gt){let Tt=R.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,j,gt,w.data);else{Tt.sort((Vt,N)=>Vt.start-N.start);let Et=0;for(let Vt=1;Vt<Tt.length;Vt++){let N=Tt[Et],rt=Tt[Vt],xt=N.start+N.count,St=X(rt.start,w.width,4),It=X(N.start,w.width,4);rt.start<=xt+1&&St===It&&X(rt.start+rt.count-1,w.width,4)===St?N.count=Math.max(N.count,rt.start+rt.count-N.start):(++Et,Tt[Et]=rt)}Tt.length=Et+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Vt=0,N=Tt.length;Vt<N;Vt++){let rt=Tt[Vt],xt=Math.floor(rt.start/4),St=Math.ceil(rt.count/4),It=xt%w.width,Dt=Math.floor(xt/w.width),jt=St,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,It,Dt,jt,_t,j,gt,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function H(R,w,j){let gt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(gt=i.TEXTURE_3D);let ct=st(R,w),Tt=w.source;e.bindTexture(gt,R.__webglTexture,i.TEXTURE0+j);let Et=n.get(Tt);if(Tt.version!==Et.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let _t=ge.getPrimaries(ge.workingColorSpace),oe=w.colorSpace===Dn?null:ge.getPrimaries(w.colorSpace),Yt=w.colorSpace===Dn||_t===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ot=v(w.image,!1,s.maxTextureSize);ot=Gt(w,ot);let At=r.convert(w.format,w.colorSpace),Vt=r.convert(w.type),N=S(w.internalFormat,At,Vt,w.normalized,w.colorSpace,w.isVideoTexture);k(gt,w);let rt,xt=w.mipmaps,St=w.isVideoTexture!==!0,It=Et.__version===void 0||ct===!0,Dt=Tt.dataReady,jt=b(w,ot);if(w.isDepthTexture)N=x(w.format===mi,w.type),It&&(St?e.texStorage2D(i.TEXTURE_2D,1,N,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,N,ot.width,ot.height,0,At,Vt,null));else if(w.isDataTexture)if(xt.length>0){St&&It&&e.texStorage2D(i.TEXTURE_2D,jt,N,xt[0].width,xt[0].height);for(let _t=0,oe=xt.length;_t<oe;_t++)rt=xt[_t],St?Dt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,rt.width,rt.height,At,Vt,rt.data):e.texImage2D(i.TEXTURE_2D,_t,N,rt.width,rt.height,0,At,Vt,rt.data);w.generateMipmaps=!1}else St?(It&&e.texStorage2D(i.TEXTURE_2D,jt,N,ot.width,ot.height),Dt&&$(w,ot,At,Vt)):e.texImage2D(i.TEXTURE_2D,0,N,ot.width,ot.height,0,At,Vt,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){St&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,N,xt[0].width,xt[0].height,ot.depth);for(let _t=0,oe=xt.length;_t<oe;_t++)if(rt=xt[_t],w.format!==ri)if(At!==null)if(St){if(Dt)if(w.layerUpdates.size>0){let Yt=Zh(rt.width,rt.height,w.format,w.type);for(let Nt of w.layerUpdates){let ce=rt.data.subarray(Nt*Yt/rt.data.BYTES_PER_ELEMENT,(Nt+1)*Yt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Nt,rt.width,rt.height,1,At,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,rt.width,rt.height,ot.depth,At,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,N,rt.width,rt.height,ot.depth,0,rt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,rt.width,rt.height,ot.depth,At,Vt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,N,rt.width,rt.height,ot.depth,0,At,Vt,rt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{St&&It&&e.texStorage2D(i.TEXTURE_2D,jt,N,xt[0].width,xt[0].height);for(let _t=0,oe=xt.length;_t<oe;_t++)rt=xt[_t],w.format!==ri?At!==null?St?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,rt.width,rt.height,At,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,N,rt.width,rt.height,0,rt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Dt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,rt.width,rt.height,At,Vt,rt.data):e.texImage2D(i.TEXTURE_2D,_t,N,rt.width,rt.height,0,At,Vt,rt.data)}else if(w.isDataArrayTexture)if(St){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,N,ot.width,ot.height,ot.depth),Dt)if(w.layerUpdates.size>0){let _t=Zh(ot.width,ot.height,w.format,w.type);for(let oe of w.layerUpdates){let Yt=ot.data.subarray(oe*_t/ot.data.BYTES_PER_ELEMENT,(oe+1)*_t/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,ot.width,ot.height,1,At,Vt,Yt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,At,Vt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ot.width,ot.height,ot.depth,0,At,Vt,ot.data);else if(w.isData3DTexture)St?(It&&e.texStorage3D(i.TEXTURE_3D,jt,N,ot.width,ot.height,ot.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,At,Vt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,N,ot.width,ot.height,ot.depth,0,At,Vt,ot.data);else if(w.isFramebufferTexture){if(It)if(St)e.texStorage2D(i.TEXTURE_2D,jt,N,ot.width,ot.height);else{let _t=ot.width,oe=ot.height;for(let Yt=0;Yt<jt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,N,_t,oe,0,At,Vt,null),_t>>=1,oe>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==_t){_t.appendChild(ot),f.add(w),_t.onpaint=ce=>{let He=ce.changedElements;for(let Kn of f)He.includes(Kn.image)&&(Kn.needsUpdate=!0)},_t.requestPaint();return}let oe;try{oe=_t.getElementImageDefaultSize(ot)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;_t.requestPaint();return}let Yt=Math.ceil(oe.width),Nt=Math.ceil(oe.height);if(Yt===0||Nt===0)return;(It||R.__width!==Yt||R.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Yt,R.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:Yt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(St&&It){let _t=ne(xt[0]);e.texStorage2D(i.TEXTURE_2D,jt,N,_t.width,_t.height)}for(let _t=0,oe=xt.length;_t<oe;_t++)rt=xt[_t],St?Dt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,At,Vt,rt):e.texImage2D(i.TEXTURE_2D,_t,N,At,Vt,rt);w.generateMipmaps=!1}else if(St){if(It){let _t=ne(ot);e.texStorage2D(i.TEXTURE_2D,jt,N,_t.width,_t.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Vt,ot)}else e.texImage2D(i.TEXTURE_2D,0,N,At,Vt,ot);M(w)&&w.mipmapsAutoUpdate===!0&&y(gt),Et.__version=Tt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function G(R,w,j){if(w.image.length!==6)return;let gt=st(R,w),ct=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+j);let Tt=n.get(ct);if(ct.version!==Tt.__version||gt===!0){e.activeTexture(i.TEXTURE0+j);let Et=ge.getPrimaries(ge.workingColorSpace),at=w.colorSpace===Dn?null:ge.getPrimaries(w.colorSpace),ot=w.colorSpace===Dn||Et===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let At=w.isCompressedTexture||w.image[0].isCompressedTexture,Vt=w.image[0]&&w.image[0].isDataTexture,N=[];for(let Nt=0;Nt<6;Nt++)!At&&!Vt?N[Nt]=v(w.image[Nt],!0,s.maxCubemapSize):N[Nt]=Vt?w.image[Nt].image:w.image[Nt],N[Nt]=Gt(w,N[Nt]);let rt=N[0],xt=r.convert(w.format,w.colorSpace),St=r.convert(w.type),It=S(w.internalFormat,xt,St,w.normalized,w.colorSpace),Dt=w.isVideoTexture!==!0,jt=Tt.__version===void 0||gt===!0,_t=ct.dataReady,oe=b(w,rt);k(i.TEXTURE_CUBE_MAP,w);let Yt;if(w.isDepthTexture){if(It=x(w.format===mi,w.type),jt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,rt.width,rt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,rt.width,rt.height,0,xt,St,null)}else if(At){Dt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,It,rt.width,rt.height);for(let Nt=0;Nt<6;Nt++){Yt=N[Nt].mipmaps;for(let ce=0;ce<Yt.length;ce++){let He=Yt[ce];w.format!==ri?xt!==null?Dt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,He.width,He.height,xt,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,It,He.width,He.height,0,He.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,He.width,He.height,xt,St,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,It,He.width,He.height,0,xt,St,He.data)}}}else{if(Yt=w.mipmaps,Dt&&jt){Yt.length>0&&oe++;let Nt=ne(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,It,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Vt){Dt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,N[Nt].width,N[Nt].height,xt,St,N[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,N[Nt].width,N[Nt].height,0,xt,St,N[Nt].data);for(let ce=0;ce<Yt.length;ce++){let Kn=Yt[ce].image[Nt].image;Dt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,Kn.width,Kn.height,xt,St,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,It,Kn.width,Kn.height,0,xt,St,Kn.data)}}else{Dt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,xt,St,N[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,xt,St,N[Nt]);for(let ce=0;ce<Yt.length;ce++){let He=Yt[ce];Dt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,xt,St,He.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,It,xt,St,He.image[Nt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Tt.__version=ct.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Y(R,w,j,gt,ct,Tt){let Et=r.convert(j.format,j.colorSpace),at=r.convert(j.type),ot=S(j.internalFormat,Et,at,j.normalized,j.colorSpace),At=n.get(w),Vt=n.get(j);if(Vt.__renderTarget=w,!At.__hasExternalTextures){let N=Math.max(1,w.width>>Tt),rt=Math.max(1,w.height>>Tt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,Tt,ot,N,rt,w.depth,0,Et,at,null):e.texImage2D(ct,Tt,ot,N,rt,0,Et,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),bt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ct,Vt.__webglTexture,0,ae(w)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,ct,Vt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(R,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let gt=w.depthTexture,ct=gt&&gt.isDepthTexture?gt.type:null,Tt=x(w.stencilBuffer,ct),Et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(w),Tt,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(w),Tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,R)}else{let gt=w.textures;for(let ct=0;ct<gt.length;ct++){let Tt=gt[ct],Et=r.convert(Tt.format,Tt.colorSpace),at=r.convert(Tt.type),ot=S(Tt.internalFormat,Et,at,Tt.normalized,Tt.colorSpace);bt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(w),ot,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(w),ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ot,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(R,w,j){let gt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(w.depthTexture);ct.__renderTarget=w;let Tt=gt?w.depthTexture.image[0]:w.depthTexture.image;(!ct.__webglTexture||Tt.width!==w.width||Tt.height!==w.height)&&(Tt.width=w.width,Tt.height=w.height,w.depthTexture.needsUpdate=!0),gt?mt(w.depthTexture,0):yt(w.depthTexture,0);let Et=ct.__webglTexture,at=ae(w),ot=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,At=w.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ui)bt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ot,Et,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,At,ot,Et,0);else if(w.depthTexture.format===mi)bt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ot,Et,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,At,ot,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(R){let w=n.get(R),j=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let gt=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),gt){let ct=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,gt.removeEventListener("dispose",ct)};gt.addEventListener("dispose",ct),w.__depthDisposeCallback=ct}w.__boundDepthTexture=gt}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let gt=0;gt<6;gt++)ht(w.__webglFramebuffer[gt],R,gt);else R.texture.mipmaps.length>0?ht(w.__webglFramebuffer[0],R,0):ht(w.__webglFramebuffer,R,0);else if(j){w.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[gt]),w.__webglDepthbuffer[gt]===void 0)w.__webglDepthbuffer[gt]=i.createRenderbuffer(),ut(w.__webglDepthbuffer[gt],R,!1);else{let ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=w.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Tt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ut(w.__webglDepthbuffer,R,!1);else{let ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(R,w,j){let gt=n.get(R);w!==void 0&&Y(gt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&wt(R)}function kt(R){let w=R.texture,j=n.get(R),gt=n.get(w);R.addEventListener("dispose",D),C(R);let ct=R.textures,Tt=R.isWebGLCubeRenderTarget===!0,Et=ct.length>1;if(Et||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=w.version,a.memory.textures++),Tt){j.__webglFramebuffer=[];for(let at=0;at<6;at++)if(w.mipmaps.length>0){j.__webglFramebuffer[at]=[];for(let ot=0;ot<w.mipmaps.length;ot++)j.__webglFramebuffer[at][ot]=i.createFramebuffer()}else j.__webglFramebuffer[at]=i.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let at=0;at<w.mipmaps.length;at++)j.__webglFramebuffer[at]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Et)for(let at=0,ot=ct.length;at<ot;at++){let At=n.get(ct[at]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&bt(R)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let at=0;at<ct.length;at++){let ot=ct[at];j.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[at]);let At=r.convert(ot.format,ot.colorSpace),Vt=r.convert(ot.type),N=S(ot.internalFormat,At,Vt,ot.normalized,ot.colorSpace,R.isXRRenderTarget===!0),rt=ae(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,j.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(j.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),k(i.TEXTURE_CUBE_MAP,w);for(let at=0;at<6;at++)if(w.mipmaps.length>0)for(let ot=0;ot<w.mipmaps.length;ot++)Y(j.__webglFramebuffer[at][ot],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else Y(j.__webglFramebuffer[at],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);M(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let at=0,ot=ct.length;at<ot;at++){let At=ct[at],Vt=n.get(At),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Vt.__webglTexture),k(N,At),Y(j.__webglFramebuffer,R,At,i.COLOR_ATTACHMENT0+at,N,0),M(At)&&y(N)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,gt.__webglTexture),k(at,w),w.mipmaps.length>0)for(let ot=0;ot<w.mipmaps.length;ot++)Y(j.__webglFramebuffer[ot],R,w,i.COLOR_ATTACHMENT0,at,ot);else Y(j.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,at,0);M(w)?y(at):w.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&wt(R)}function U(R){let w=R.textures;for(let j=0,gt=w.length;j<gt;j++){let ct=w[j];if(M(ct)&&ct.mipmapsAutoUpdate===!0){let Tt=A(R),Et=n.get(ct).__webglTexture;e.bindTexture(Tt,Et),y(Tt),e.unbindTexture()}}}let se=[];function Kt(R){if(R.samples>0){if(bt(R)===!1){let w=R.textures,j=R.width,gt=R.height,ct=i.COLOR_BUFFER_BIT,Tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(R),at=w.length>1;if(at)for(let At=0;At<w.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let At=0;At<w.length;At++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[At]);let Vt=n.get(w[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Vt,0)}i.blitFramebuffer(0,0,j,gt,0,0,j,gt,ct,i.NEAREST),l===!0&&(se.length=0,se.push(i.COLOR_ATTACHMENT0+At),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&se.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let At=0;At<w.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Et.__webglColorRenderbuffer[At]);let Vt=n.get(w[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ae(R){return Math.min(s.maxSamples,R.samples)}function bt(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function we(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Gt(R,w){let j=R.colorSpace,gt=R.format,ct=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||j!==Or&&j!==Dn&&(ge.getTransfer(j)===be?(gt!==ri||ct!==An)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",j)),w}function ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=vt,this.resetTextureUnits=Z,this.getTextureUnits=lt,this.setTextureUnits=ft,this.setTexture2D=yt,this.setTexture2DArray=Mt,this.setTexture3D=Pt,this.setTextureCube=mt,this.rebindTextures=Lt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=bt,this.dispose=W}function Ov(i,t){function e(n,s=Dn){let r,a=ge.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Ve)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===ri)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===es)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===_a||n===va||n===ya||n===Ma)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===bl||n===Sl||n===wl||n===ba||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===El||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Gl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Wl||n===Sa||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:Bv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new cu,g={},v=e.getContextAttributes(),M=null,y=null,A=[],S=[],x=new dt,b=null,C=null,E=new fn;E.viewport=new Ce;let L=new fn;L.viewport=new Ce;let D=[E,L],P=new il,O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let yt=A[et];return yt===void 0&&(yt=new Ks,A[et]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(et){let yt=A[et];return yt===void 0&&(yt=new Ks,A[et]=yt),yt.getGripSpace()},this.getHand=function(et){let yt=A[et];return yt===void 0&&(yt=new Ks,A[et]=yt),yt.getHandSpace()};function K(et){let yt=S.indexOf(et.inputSource);if(yt===-1)return;let Mt=A[yt];Mt!==void 0&&(Mt.update(et.inputSource,et.frame,c||a),Mt.dispatchEvent({type:et.type,data:et.inputSource}))}function I(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",q);for(let et=0;et<A.length;et++){let yt=S[et];yt!==null&&(S[et]=null,A[et].disconnect(yt))}O=null,W=null,m.reset();for(let et in g)delete g[et];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,y=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let et=C.camera;et.fov=C.fov,et.zoom=C.zoom,et.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",I),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Pt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=v.stencil?mi:ui,Pt=v.stencil?ys:si);let F={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(F),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ke(u.textureWidth,u.textureHeight,{format:ri,type:An,depthTexture:new Li(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ke(d.framebufferWidth,d.framebufferHeight,{format:ri,type:An,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(et){for(let yt=0;yt<et.removed.length;yt++){let Mt=et.removed[yt],Pt=S.indexOf(Mt);Pt>=0&&(S[Pt]=null,A[Pt].disconnect(Mt))}for(let yt=0;yt<et.added.length;yt++){let Mt=et.added[yt],Pt=S.indexOf(Mt);if(Pt===-1){for(let F=0;F<A.length;F++)if(F>=S.length){S.push(Mt),Pt=F;break}else if(S[F]===null){S[F]=Mt,Pt=F;break}if(Pt===-1)break}let mt=A[Pt];mt&&mt.connect(Mt)}}function z(et,yt){yt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(yt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let yt=et.near,Mt=et.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),P.near=L.near=E.near=yt,P.far=L.far=E.far=Mt,(O!==P.near||W!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,W=P.far),P.layers.mask=et.layers.mask|6,E.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Pt=et.parent,mt=P.cameras;z(P,Pt);for(let F=0;F<mt.length;F++)z(mt[F],Pt);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&et.isPerspectiveCamera&&(C={camera:et,fov:et.fov,zoom:et.zoom}),Z(et,P,Pt)};function Z(et,yt,Mt){Mt===null?et.matrix.copy(yt.matrixWorld):(et.matrix.copy(Mt.matrixWorld),et.matrix.invert(),et.matrix.multiply(yt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(yt.projectionMatrix),et.projectionMatrixInverse.copy(yt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Io*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(et){l=et,u!==null&&(u.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(et){return g[et]};let lt=null;function ft(et,yt){if(h=yt.getViewerPose(c||a),p=yt,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Pt=!1;Mt.length!==P.cameras.length&&(P.cameras.length=0,Pt=!0);for(let J=0;J<Mt.length;J++){let k=Mt[J],st=null;if(d!==null)st=d.getViewport(k);else{let $=f.getViewSubImage(u,k);st=$.viewport,J===0&&(t.setRenderTargetTextures(y,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(y))}let X=D[J];X===void 0&&(X=new fn,X.layers.enable(J),X.viewport=new Ce,D[J]=X),X.matrix.fromArray(k.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(k.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(st.x,st.y,st.width,st.height),J===0&&(P.matrix.copy(X.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pt===!0&&P.cameras.push(X)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let J=f.getDepthInformation(Mt[0]);J&&J.isValid&&J.texture&&m.init(J,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let J=0;J<Mt.length;J++){let k=Mt[J].camera;if(k){let st=g[k];st||(st=new Zr,g[k]=st);let X=f.getCameraImage(k);st.sourceTexture=X}}}}for(let Mt=0;Mt<A.length;Mt++){let Pt=S[Mt],mt=A[Mt];Pt!==null&&mt!==void 0&&mt.update(Pt,yt,c||a)}lt&&lt(et,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}let vt=new Hd;vt.setAnimationLoop(ft),this.setAnimationLoop=function(et){lt=et},this.dispose=function(){}}},zv=new ye,Qd=new ie;Qd.set(-1,0,0,0,1,0,0,0,1);function Gv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Xh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===an&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===an&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vv(i,t,e,n){let s={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(v,A);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=i.createBuffer(),y=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=y.length;S<x;S++){let b=y[S];if(Array.isArray(b))for(let C=0,E=b.length;C<E;C++)h(b[C],S,C,A);else h(b,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,A){if(u(v,M,y,A)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let E=x[C],L=_(E,!0);f(E,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,A){let S=v.value,x=M+"_"+y;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let b=A[x],C=!1;for(let E=0;E<S.length;E++)d(S[E],b,E)===!0&&(C=!0);return C}return d(S,A,x)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let A=M[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,A=16;for(let x=0,b=M.length;x<b;x++){let C=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,L=C.length;E<L;E++){let D=C[E],P=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(M[x])||Array.isArray(D.value),W=y;for(let I=0,q=P.length;I<q;I++){let z=P[I],Z=_(z,O),lt=y%A,ft=lt%Z.boundary,vt=lt+ft;y+=ft,vt!==0&&A-vt<Z.storage&&(y+=A-vt),I===0&&(W=y),y+=Z.storage}let K=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new K((y-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let S=y%A;return S>0&&(y+=A-S),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Wv(){return gi===null&&(gi=new Xr(Hv,16,16,es,Ve),gi.name="DFG_LUT",gi.minFilter=tn,gi.magFilter=tn,gi.wrapS=hi,gi.wrapT=hi,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Ra=class{constructor(t={}){let{canvas:e=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=An}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([ml,pl,dl]),g=new Set([An,si,lr,ys,hl,ul]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,D=null,P=null,O=null,W=null;this._outputColorSpace=sn;let K=0,I=0,q=null,z=-1,Z=null,lt=new Ce,ft=new Ce,vt=null,et=new zt(0),yt=0,Mt=e.width,Pt=e.height,mt=1,F=null,nt=null,J=new Ce(0,0,Mt,Pt),k=new Ce(0,0,Mt,Pt),st=!1,X=new Zi,$=new Fo,H=!1,G=!1,Y=new ye,ut=new B,ht=new Ce,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function kt(){return q===null?mt:1}let U=n;function se(T,V){return e.getContext(T,V)}let Kt,ae,bt,we,Gt,ne,R,w,j,gt,ct,Tt,Et,at,ot,At,Vt,N,rt,xt,St,It,Dt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),U===null){let V="webgl2";if(U=se(V,T),U===null)throw se(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(T){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),$t("WebGLRenderer: "+T.message),T}function jt(){Kt=new e_(U),Kt.init(),St=new Ov(U,Kt),ae=new Wx(U,Kt,t,St),bt=new Uv(U,Kt),ae.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),P=U.createFramebuffer(),O=U.createFramebuffer(),W=U.createFramebuffer(),we=new s_(U),Gt=new Mv,ne=new Fv(U,Kt,bt,Gt,ae,St,we),R=new t_(E),w=new i0(U),It=new Vx(U,w),j=new n_(U,w,we,It),gt=new a_(U,j,w,It,we),N=new r_(U,ae,ne),ot=new Xx(Gt),ct=new yv(E,R,Kt,ae,It,ot),Tt=new Gv(E,Gt),Et=new Sv,at=new Rv(Kt),Vt=new Gx(E,R,bt,gt,p,l),At=new Nv(E,gt,ae),Dt=new Vv(U,we,ae,bt),rt=new Hx(U,Kt,we),xt=new i_(U,Kt,we),we.programs=ct.programs,E.capabilities=ae,E.extensions=Kt,E.properties=Gt,E.renderLists=Et,E.shadowMap=At,E.state=bt,E.info=we}_!==An&&(C=new l_(_,e.width,e.height,o,s,r));let _t=new hu(E,U);this.xr=_t,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(T){T===void 0||T===mt||(mt=T,this.setSize(Mt,Pt,!1))},this.getSize=function(T){return T.set(Mt,Pt)},this.setSize=function(T,V,it=!0){if(_t.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=T,Pt=V,e.width=Math.floor(T*mt),e.height=Math.floor(V*mt),it===!0&&(e.style.width=T+"px",e.style.height=V+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(Mt*mt,Pt*mt).floor()},this.setDrawingBufferSize=function(T,V,it){Mt=T,Pt=V,mt=it,e.width=Math.floor(T*it),e.height=Math.floor(V*it),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(_===An){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(lt)},this.getViewport=function(T){return T.copy(J)},this.setViewport=function(T,V,it,Q){T.isVector4?J.set(T.x,T.y,T.z,T.w):J.set(T,V,it,Q),bt.viewport(lt.copy(J).multiplyScalar(kt()).round())},this.getScissor=function(T){return T.copy(k)},this.setScissor=function(T,V,it,Q){T.isVector4?k.set(T.x,T.y,T.z,T.w):k.set(T,V,it,Q),bt.scissor(ft.copy(k).multiplyScalar(kt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(T){bt.setScissorTest(st=T)},this.setOpaqueSort=function(T){F=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,it=!0){let Q=0;if(T){let tt=!1;if(q!==null){let Ct=q.texture.format;tt=m.has(Ct)}if(tt){let Ct=q.texture.type,Ht=g.has(Ct),Rt=Vt.getClearColor(),Bt=Vt.getClearAlpha(),Jt=Rt.r,te=Rt.g,me=Rt.b;Ht?(v[0]=Jt,v[1]=te,v[2]=me,v[3]=Bt,U.clearBufferuiv(U.COLOR,0,v)):(M[0]=Jt,M[1]=te,M[2]=me,M[3]=Bt,U.clearBufferiv(U.COLOR,0,M))}else Q|=U.COLOR_BUFFER_BIT}V&&(Q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&U.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),C!==null&&C.dispose(),Vt.dispose(),Et.dispose(),at.dispose(),ne.dispose(),Gt.dispose(),R.dispose(),gt.dispose(),j.dispose(),It.dispose(),Dt.dispose(),ct.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Gu),_t.removeEventListener("sessionend",Vu),as.stop()};function oe(T){T.preventDefault(),Vh("WebGLRenderer: Context Lost."),L=!0}function Yt(){Vh("WebGLRenderer: Context Restored."),L=!1;let T=we.autoReset,V=At.enabled,it=At.autoUpdate,Q=At.needsUpdate,tt=At.type;jt(),we.autoReset=T,At.enabled=V,At.autoUpdate=it,At.needsUpdate=Q,At.type=tt}function Nt(T){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ce(T){let V=T.target;V.removeEventListener("dispose",ce),He(V)}function He(T){Kn(T),Gt.remove(T)}function Kn(T){let V=Gt.get(T).programs;V!==void 0&&(V.forEach(function(it){ct.releaseProgram(it)}),(T.isShaderMaterial||T.isNodeMaterial)&&ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,it,Q,tt,Ct){V===null&&(V=wt);let Ht=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Rt=Np(T,V,it,Q,tt);bt.setMaterial(Q,Ht);let Bt=it.index,Jt=1;if(Q.wireframe===!0){if(Bt=j.getWireframeAttribute(it),Bt===void 0)return;Jt=2}let te=it.drawRange,me=it.attributes.position,qt=te.start*Jt,fe=(te.start+te.count)*Jt;Ct!==null&&(qt=Math.max(qt,Ct.start*Jt),fe=Math.min(fe,(Ct.start+Ct.count)*Jt)),Bt!==null?(qt=Math.max(qt,0),fe=Math.min(fe,Bt.count)):me!=null&&(qt=Math.max(qt,0),fe=Math.min(fe,me.count));let ze=fe-qt;if(ze<0||ze===1/0)return;It.setup(tt,Q,Rt,it,Bt);let Le,Ee=rt;if(Bt!==null&&(Le=w.get(Bt),Ee=xt,Ee.setIndex(Le)),tt.isMesh)Q.wireframe===!0?(bt.setLineWidth(Q.wireframeLinewidth*kt()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(tt.isLine){let ln=Q.linewidth;ln===void 0&&(ln=1),bt.setLineWidth(ln*kt()),tt.isLineSegments?Ee.setMode(U.LINES):tt.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else tt.isPoints?Ee.setMode(U.POINTS):tt.isSprite&&Ee.setMode(U.TRIANGLES);if(tt.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let ln=tt._multiDrawStarts,Wt=tt._multiDrawCounts,Mn=tt._multiDrawCount,Me=Bt?w.get(Bt).bytesPerElement:1,os=Gt.get(Q).currentProgram.getUniforms();for(let cn=0;cn<Mn;cn++)os.setValue(U,"_gl_DrawID",cn),Ee.render(ln[cn]/Me,Wt[cn])}else if(tt.isInstancedMesh)Ee.renderInstances(qt,ze,tt.count);else if(it.isInstancedBufferGeometry){let ln=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Wt=Math.min(it.instanceCount,ln);Ee.renderInstances(qt,ze,Wt)}else Ee.render(qt,ze)};function zu(T,V,it,Q){D!==null&&T.isNodeMaterial&&D.setObject(Q,T),H===!0&&ot.setState(T,it,!1),T.transparent===!0&&T.side===xe&&T.forceSinglePass===!1?(T.side=an,T.needsUpdate=!0,Ar(T,V,Q),T.side=ii,T.needsUpdate=!0,Ar(T,V,Q),T.side=xe):Ar(T,V,Q)}this.compile=function(T,V,it=null){it===null&&(it=T),D!==null&&D.renderStart(T,V,it),S=at.get(it),S.init(V),b.push(S),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),T!==it&&T.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),G=this.localClippingEnabled,H=ot.init(this.clippingPlanes,G),H===!0&&ot.setGlobalState(this.clippingPlanes,V),D!==null&&At.render(S.state.shadowsArray,it,V);let Q=new Set;return T.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Ct=tt.material;if(Ct)if(Array.isArray(Ct))for(let Ht=0;Ht<Ct.length;Ht++){let Rt=Ct[Ht];zu(Rt,it,V,tt),Q.add(Rt)}else zu(Ct,it,V,tt),Q.add(Ct)}),S=b.pop(),D!==null&&D.renderEnd(),Q},this.compileAsync=function(T,V,it=null){let Q=this.compile(T,V,it);return new Promise(tt=>{function Ct(){if(Q.forEach(function(Ht){let Bt=Gt.get(Ht).currentProgram;(Bt===void 0||Bt.isReady())&&Q.delete(Ht)}),Q.size===0){tt(T);return}setTimeout(Ct,10)}Kt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Nc=null;function Lp(T){Nc&&Nc(T)}function Gu(){as.stop()}function Vu(){as.start()}let as=new Hd;as.setAnimationLoop(Lp),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(T){Nc=T,_t.setAnimationLoop(T),T===null?as.stop():as.start()},_t.addEventListener("sessionstart",Gu),_t.addEventListener("sessionend",Vu),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(T,V);let it=_t.enabled===!0&&_t.isPresenting===!0,Q=C!==null&&(q===null||it)&&C.begin(E,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(V),V=_t.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,V,q),S=at.get(T,b.length),S.init(V),S.state.textureUnits=ne.getTextureUnits(),b.push(S),Y.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?$.setFromArrayCamera(V):X.setFromProjectionMatrix(Y,Bn,V.reversedDepth),G=this.localClippingEnabled,H=ot.init(this.clippingPlanes,G),A=Et.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Ht=E.xr.getDepthSensingMesh();Ht!==null&&Uc(Ht,V,-1/0,E.sortObjects)}Uc(T,V,0,E.sortObjects),A.finish(),D!==null&&D.updateLights(S.state.lightsArray),E.sortObjects===!0&&A.sort(F,nt),Lt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Lt&&Vt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),H===!0&&ot.beginShadows();let tt=S.state.shadowsArray;if(At.render(tt,T,V),H===!0&&ot.endShadows(),(Q&&C.hasRenderPass())===!1){let Ht=A.opaque,Rt=A.transmissive;if(S.setupLights(),V.isArrayCamera){let Bt=V.cameras;if(Rt.length>0)for(let Jt=0,te=Bt.length;Jt<te;Jt++){let me=Bt[Jt];Wu(Ht,Rt,T,me)}Lt&&Vt.render(T);for(let Jt=0,te=Bt.length;Jt<te;Jt++){let me=Bt[Jt];Hu(A,T,me,me.viewport)}}else Rt.length>0&&Wu(Ht,Rt,T,V),Lt&&Vt.render(T),Hu(A,T,V)}q!==null&&I===0&&(ne.updateMultisampleRenderTarget(q),ne.updateRenderTargetMipmap(q)),Q&&C.end(E),T.isScene===!0&&T.onAfterRender(E,T,V),It.resetDefaultState(),z=-1,Z=null,b.pop(),b.length>0?(S=b[b.length-1],ne.setTextureUnits(S.state.textureUnits),H===!0&&ot.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,D!==null&&D.renderEnd()};function Uc(T,V,it,Q){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Ht=V.isArrayCamera?$:X;if(!T.frustumCulled||T.intersectsFrustum(Ht)){Q&&ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Y);let Rt=gt.update(T),Bt=T.material;Bt.visible&&A.push(T,Rt,Bt,it,ht.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let Ht=V.isArrayCamera?$:X;if(!T.frustumCulled||T.intersectsFrustum(Ht)){let Rt=gt.update(T),Bt=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ht.copy(T.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),ht.copy(Rt.boundingSphere.center)),ht.applyMatrix4(T.matrixWorld).applyMatrix4(Y)),Array.isArray(Bt)){let Jt=Rt.groups;for(let te=0,me=Jt.length;te<me;te++){let qt=Jt[te],fe=Bt[qt.materialIndex];fe&&fe.visible&&A.push(T,Rt,fe,it,ht.z,qt,V)}}else Bt.visible&&A.push(T,Rt,Bt,it,ht.z,null,V)}}}let Ct=T.children;for(let Ht=0,Rt=Ct.length;Ht<Rt;Ht++)Uc(Ct[Ht],V,it,Q)}function Hu(T,V,it,Q){let{opaque:tt,transmissive:Ct,transparent:Ht}=T;S.setupLightsView(it),H===!0&&ot.setGlobalState(E.clippingPlanes,it),Q&&bt.viewport(lt.copy(Q)),tt.length>0&&Ga(tt,V,it),Ct.length>0&&Ga(Ct,V,it),Ht.length>0&&Ga(Ht,V,it),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Wu(T,V,it,Q){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let qt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new ke(1,1,{generateMipmaps:!0,type:qt?Ve:An,minFilter:vs,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Ct=S.state.transmissionRenderTarget[Q.id],Ht=Q.viewport||lt;Ct.setSize(Ht.z*E.transmissionResolutionScale,Ht.w*E.transmissionResolutionScale);let Rt=E.getRenderTarget(),Bt=E.getActiveCubeFace(),Jt=E.getActiveMipmapLevel();E.setRenderTarget(Ct),E.getClearColor(et),yt=E.getClearAlpha(),yt<1&&E.setClearColor(16777215,.5),E.clear(),Lt&&Vt.render(it);let te=E.toneMapping;E.toneMapping=Ln;let me=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),H===!0&&ot.setGlobalState(E.clippingPlanes,Q),Ga(T,it,Q),ne.updateMultisampleRenderTarget(Ct),ne.updateRenderTargetMipmap(Ct),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let fe=0,ze=V.length;fe<ze;fe++){let Le=V[fe],{object:Ee,geometry:ln,material:Wt,group:Mn}=Le;if(Wt.side===xe&&Ee.layers.test(Q.layers)){let Me=Wt.side;Wt.side=an,Wt.needsUpdate=!0,Xu(Ee,it,Q,ln,Wt,Mn),Wt.side=Me,Wt.needsUpdate=!0,qt=!0}}qt===!0&&(ne.updateMultisampleRenderTarget(Ct),ne.updateRenderTargetMipmap(Ct))}E.setRenderTarget(Rt,Bt,Jt),E.setClearColor(et,yt),me!==void 0&&(Q.viewport=me),E.toneMapping=te}function Ga(T,V,it){let Q=V.isScene===!0?V.overrideMaterial:null;for(let tt=0,Ct=T.length;tt<Ct;tt++){let Ht=T[tt],{object:Rt,geometry:Bt,group:Jt}=Ht,te=Ht.material;te.allowOverride===!0&&Q!==null&&(te=Q),Rt.layers.test(it.layers)&&Xu(Rt,V,it,Bt,te,Jt)}}function Xu(T,V,it,Q,tt,Ct){D!==null&&tt.isNodeMaterial&&D.setObject(T,tt),T.onBeforeRender(E,V,it,Q,tt,Ct),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),tt.onBeforeRender(E,V,it,Q,T,Ct),tt.transparent===!0&&tt.side===xe&&tt.forceSinglePass===!1?(tt.side=an,tt.needsUpdate=!0,E.renderBufferDirect(it,V,Q,tt,T,Ct),tt.side=ii,tt.needsUpdate=!0,E.renderBufferDirect(it,V,Q,tt,T,Ct),tt.side=xe):E.renderBufferDirect(it,V,Q,tt,T,Ct),T.onAfterRender(E,V,it,Q,tt,Ct)}function qu(T){let V=0;for(let it of T)it.texture!==null&&V++;return V}function Ar(T,V,it){V.isScene!==!0&&(V=wt);let Q=Gt.get(T),tt=S.state.lights,Ct=S.state.shadowsArray,Ht=tt.state.version,Rt=ct.getParameters(T,tt.state,Ct,V,it,S.state.lightProbeGridArray),Bt=ct.getProgramCacheKey(Rt),Jt=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let te=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=R.get(T.envMap||Q.environment,te),Q.envMapRotation=Q.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Jt===void 0&&(T.addEventListener("dispose",ce),Jt=new Map,Q.programs=Jt,Q.programVariants=new Map);let me=Jt.get(Bt);if(me!==void 0){if(Q.currentProgram===me&&Q.lightsStateVersion===Ht)return Zu(T,Rt),me}else Rt.uniforms=ct.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,it,Rt),T.onBeforeCompile(Rt,E),me=ct.acquireProgram(Rt,Bt),Jt.set(Bt,me),Q.uniforms=Rt.uniforms;let qt=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=ot.uniform),Zu(T,Rt),Q.needsLights=Fp(T),Q.lightsStateVersion=Ht,Q.needsLights&&(qt.ambientLightColor.value=tt.state.ambient,qt.sunLights.value=tt.state.sun,qt.sunLightShadows.value=tt.state.sunShadow,qt.directionalLights.value=tt.state.directional,qt.directionalLightShadows.value=tt.state.directionalShadow,qt.spotLights.value=tt.state.spot,qt.spotLightShadows.value=tt.state.spotShadow,qt.rectAreaLights.value=tt.state.rectArea,qt.ltc_1.value=tt.state.rectAreaLTC1,qt.ltc_2.value=tt.state.rectAreaLTC2,qt.pointLights.value=tt.state.point,qt.pointLightShadows.value=tt.state.pointShadow,qt.hemisphereLights.value=tt.state.hemi,qt.sunShadowMatrix.value=tt.state.sunShadowMatrix,qt.sunShadowCascade.value=tt.state.sunShadowCascade,qt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,qt.spotLightMatrix.value=tt.state.spotLightMatrix,qt.spotLightMap.value=tt.state.spotLightMap,qt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=qu(S.state.lightProbeGridArray),Q.currentProgram=me,Q.uniformsList=null,me}function Dp(T,V,it,Q,tt){let Ct=Gt.get(T),Ht=Ct.currentProgram.id+","+Q+","+tt,Rt=Ct.programVariants.get(Ht);return Rt===void 0?(Rt=Ar(T,V,it),Ct.programVariants.set(Ht,Rt)):(Ct.currentProgram=Rt,Ct.uniformsList=null,Ct.outputColorSpace=Q,Ct.toneMapping=tt),Rt}function Yu(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=hr.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Zu(T,V){let it=Gt.get(T);it.outputColorSpace=V.outputColorSpace,it.batching=V.batching,it.batchingColor=V.batchingColor,it.instancing=V.instancing,it.instancingColor=V.instancingColor,it.instancingMorph=V.instancingMorph,it.skinning=V.skinning,it.morphTargets=V.morphTargets,it.morphNormals=V.morphNormals,it.morphColors=V.morphColors,it.morphTargetsCount=V.morphTargetsCount,it.numClippingPlanes=V.numClippingPlanes,it.numIntersection=V.numClipIntersection,it.vertexAlphas=V.vertexAlphas,it.vertexTangents=V.vertexTangents,it.toneMapping=V.toneMapping}function Np(T,V,it,Q,tt){V.isScene!==!0&&(V=wt),ne.resetTextureUnits();let Ct=V.fog,Ht=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,Rt=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ge.workingColorSpace,Bt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Jt=R.get(Q.envMap||Ht,Bt),te=Q.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,me=!!it.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),qt=!!it.morphAttributes.position,fe=!!it.morphAttributes.normal,ze=!!it.morphAttributes.color,Le=Ln;Q.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Le=E.toneMapping);let Ee=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,ln=Ee!==void 0?Ee.length:0,Wt=Gt.get(Q),Mn=S.state.lights;if(H===!0&&(G===!0||T!==Z)){let Ne=T===Z&&Q.id===z;ot.setState(Q,T,Ne)}let Me=!1,os=!1;Q.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Mn.state.version||tt.isBatchedMesh&&Wt.batching===!1||!tt.isBatchedMesh&&Wt.batching===!0||tt.isBatchedMesh&&Wt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Wt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Wt.instancing===!1||!tt.isInstancedMesh&&Wt.instancing===!0||tt.isSkinnedMesh&&Wt.skinning===!1||!tt.isSkinnedMesh&&Wt.skinning===!0||tt.isInstancedMesh&&Wt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Wt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Wt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Wt.instancingMorph===!1&&tt.morphTexture!==null||Wt.envMap!==Jt||Q.fog===!0&&Wt.fog!==Ct||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ot.numPlanes||Wt.numIntersection!==ot.numIntersection)||Wt.vertexAlphas!==te||Wt.vertexTangents!==me||Wt.morphTargets!==qt||Wt.morphNormals!==fe||Wt.morphColors!==ze||Wt.morphTargetsCount!==ln||Wt.numLightProbeGrids!==qu(S.state.lightProbeGridArray)?Me=!0:(Wt.outputColorSpace!==Rt||Wt.toneMapping!==Le)&&(os=!0):(Me=!0,Wt.__version=Q.version);let cn=Wt.currentProgram;(Me===!0||os===!0)&&(cn=os===!0?Dp(Q,V,tt,Rt,Le):Ar(Q,V,tt),D&&Q.isNodeMaterial&&D.onUpdateProgram(Q,cn,Wt));let Va=!1,Gi=!1,ls=!1,ve=cn.getUniforms(),Qe=Wt.uniforms;if(bt.useProgram(cn.program)&&(Va=!0,Gi=!0,ls=!0),Q.id!==z&&(z=Q.id,Gi=!0),Va||Z!==T){bt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ve.setValue(U,"projectionMatrix",T.projectionMatrix),ve.setValue(U,"viewMatrix",T.matrixWorldInverse);let Ze=ve.map.cameraPosition;Ze!==void 0&&Ze.setValue(U,ut.setFromMatrixPosition(T.matrixWorld)),ae.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ve.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Gi=!0,ls=!0)}if(Wt.needsLights&&(Mn.state.sunShadowMap.length>0&&ve.setValue(U,"sunShadowMap",Mn.state.sunShadowMap,ne),Mn.state.directionalShadowMap.length>0&&ve.setValue(U,"directionalShadowMap",Mn.state.directionalShadowMap,ne),Mn.state.spotShadowMap.length>0&&ve.setValue(U,"spotShadowMap",Mn.state.spotShadowMap,ne),Mn.state.pointShadowMap.length>0&&ve.setValue(U,"pointShadowMap",Mn.state.pointShadowMap,ne)),tt.isSkinnedMesh){ve.setOptional(U,tt,"bindMatrix"),ve.setOptional(U,tt,"bindMatrixInverse");let Ne=tt.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ve.setValue(U,"boneTexture",Ne.boneTexture,ne))}tt.isBatchedMesh&&(ve.setOptional(U,tt,"batchingTexture"),ve.setValue(U,"batchingTexture",tt._matricesTexture,ne),ve.setOptional(U,tt,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",tt._indirectTexture,ne),ve.setOptional(U,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",tt._colorsTexture,ne));let Jn=it.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&N.update(tt,it,cn),(Gi||Wt.receiveShadow!==tt.receiveShadow)&&(Wt.receiveShadow=tt.receiveShadow,ve.setValue(U,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(Qe.envMapIntensity.value=V.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Wv()),Gi){if(ve.setValue(U,"toneMappingExposure",E.toneMappingExposure),Wt.needsLights&&Up(Qe,ls),Ct&&Q.fog===!0&&Tt.refreshFogUniforms(Qe,Ct),Tt.refreshMaterialUniforms(Qe,Q,mt,Pt,S.state.transmissionRenderTarget[T.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ne=y,Ze=0;for(let oi of S.state.lightProbeGridArray)oi.texture!==null&&(Ne.textures[Ze]=oi.texture,Ne.min[Ze]=oi.boundingBox.min,Ne.max[Ze]=oi.boundingBox.max,Ne.resolution[Ze]=oi.resolution,Ne.intensity[Ze]=oi.intensity,Ze++);for(let oi in Ne)Ne[oi].length=Ze;Qe.probesSH.value=Ne.textures,Qe.probesMin.value=Ne.min,Qe.probesMax.value=Ne.max,Qe.probesResolution.value=Ne.resolution,Qe.probesIntensity.value=Ne.intensity}hr.upload(U,Yu(Wt),Qe,ne)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(hr.upload(U,Yu(Wt),Qe,ne),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ve.setValue(U,"center",tt.center),ve.setValue(U,"modelViewMatrix",tt.modelViewMatrix),ve.setValue(U,"normalMatrix",tt.normalMatrix),ve.setValue(U,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Ne=Q.uniformsGroups;for(let Ze=0,oi=Ne.length;Ze<oi;Ze++){let Ju=Ne[Ze];Dt.update(Ju,cn),Dt.bind(Ju,cn)}}return cn}function Up(T,V){T.ambientLightColor.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Fp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,V,it){let Q=Gt.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=V,Gt.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:it,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let it=Gt.get(T);it.__webglFramebuffer=V,it.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,it=0){q=T,K=V,I=it;let Q=null,tt=!1,Ct=!1;if(T){let Rt=Gt.get(T);if(Rt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(U.FRAMEBUFFER,Rt.__webglFramebuffer),lt.copy(T.viewport),ft.copy(T.scissor),vt=T.scissorTest,bt.viewport(lt),bt.scissor(ft),bt.setScissorTest(vt),z=-1;return}else if(Rt.__webglFramebuffer===void 0)ne.setupRenderTarget(T);else if(Rt.__hasExternalTextures)ne.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let te=T.depthTexture;if(Rt.__boundDepthTexture!==te){if(te!==null&&Gt.has(te)&&(T.width!==te.image.width||T.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(T)}}let Bt=T.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Ct=!0);let Jt=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[V])?Q=Jt[V][it]:Q=Jt[V],tt=!0):T.samples>0&&ne.useMultisampledRTT(T)===!1?Q=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?Q=Jt[it]:Q=Jt,lt.copy(T.viewport),ft.copy(T.scissor),vt=T.scissorTest}else lt.copy(J).multiplyScalar(mt).round(),ft.copy(k).multiplyScalar(mt).round(),vt=st;if(it!==0&&(Q=P),bt.bindFramebuffer(U.FRAMEBUFFER,Q)&&bt.drawBuffers(T,Q),bt.viewport(lt),bt.scissor(ft),bt.setScissorTest(vt),tt){let Rt=Gt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Rt.__webglTexture,it)}else if(Ct){let Rt=V;for(let Bt=0;Bt<T.textures.length;Bt++){let Jt=Gt.get(T.textures[Bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Bt,Jt.__webglTexture,it,Rt)}}else if(T!==null&&it!==0){let Rt=Gt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rt.__webglTexture,it)}z=-1};function Ku(T){let V=Gt.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=ae.textureFormatReadable(T.format),V.__typeReadable=ae.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,it,Q,tt,Ct,Ht,Rt=0){if(!(T&&T.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let Jt=bt.getBoundFramebuffer(U.READ_FRAMEBUFFER);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Bt);try{let te=T.textures[Rt],me=te.format,qt=te.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt);let fe=Ku(te);if(fe.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Q&&it>=0&&it<=T.height-tt&&U.readPixels(V,it,Q,tt,St.convert(me),St.convert(qt),Ct)}finally{bt.bindFramebuffer(U.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(T,V,it,Q,tt,Ct,Ht,Rt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(V>=0&&V<=T.width-Q&&it>=0&&it<=T.height-tt){let Jt=bt.getBoundFramebuffer(U.READ_FRAMEBUFFER);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Bt);let te=T.textures[Rt],me=te.format,qt=te.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt);let fe=Ku(te);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ze),U.bufferData(U.PIXEL_PACK_BUFFER,Ct.byteLength,U.STREAM_READ),U.readPixels(V,it,Q,tt,St.convert(me),St.convert(qt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(U.READ_FRAMEBUFFER,Jt);let Le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await dd(U,Le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ze),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ct),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ze),U.deleteSync(Le),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,it=0){let Q=Math.pow(2,-it),tt=Math.floor(T.image.width*Q),Ct=Math.floor(T.image.height*Q),Ht=V!==null?V.x:0,Rt=V!==null?V.y:0;ne.setTexture2D(T,0),bt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,it,0,0,Ht,Rt,tt,Ct),bt.unbindTexture()},this.copyTextureToTexture=function(T,V,it=null,Q=null,tt=0,Ct=0){let Ht,Rt,Bt,Jt,te,me,qt,fe,ze,Le=T.isCompressedTexture?T.mipmaps[Ct]:T.image;if(it!==null)Ht=it.max.x-it.min.x,Rt=it.max.y-it.min.y,Bt=it.isBox3?it.max.z-it.min.z:1,Jt=it.min.x,te=it.min.y,me=it.isBox3?it.min.z:0;else{let ve=Math.pow(2,-tt);Ht=Math.floor(T.width*ve),Rt=Math.floor(T.height*ve),T.isDataArrayTexture?Bt=Le.depth:T.isData3DTexture?Bt=Math.floor(Le.depth*ve):Bt=1,Jt=0,te=0,me=0}Q!==null?(qt=Q.x,fe=Q.y,ze=Q.z):(qt=0,fe=0,ze=0);let Ee=St.convert(V.format),ln=St.convert(V.type),Wt;V.isData3DTexture?(ne.setTexture3D(V,0),Wt=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ne.setTexture2DArray(V,0),Wt=U.TEXTURE_2D_ARRAY):(ne.setTexture2D(V,0),Wt=U.TEXTURE_2D),bt.activeTexture(U.TEXTURE0),bt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),bt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),bt.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let Mn=bt.getParameter(U.UNPACK_ROW_LENGTH),Me=bt.getParameter(U.UNPACK_IMAGE_HEIGHT),os=bt.getParameter(U.UNPACK_SKIP_PIXELS),cn=bt.getParameter(U.UNPACK_SKIP_ROWS),Va=bt.getParameter(U.UNPACK_SKIP_IMAGES);bt.pixelStorei(U.UNPACK_ROW_LENGTH,Le.width),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le.height),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,Jt),bt.pixelStorei(U.UNPACK_SKIP_ROWS,te),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,me);let Gi=T.isDataArrayTexture||T.isData3DTexture,ls=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let ve=Gt.get(T),Qe=Gt.get(V),Jn=Gt.get(ve.__renderTarget),Ne=Gt.get(Qe.__renderTarget);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Jn.__webglFramebuffer),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ze=0;Ze<Bt;Ze++)Gi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,tt,me+Ze),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(V).__webglTexture,Ct,ze+Ze)),U.blitFramebuffer(Jt,te,Jt+Ht,te+Rt,qt,fe,qt+Ht,fe+Rt,U.DEPTH_BUFFER_BIT,U.NEAREST);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(tt!==0||T.isRenderTargetTexture||Gt.has(T)){let ve=Gt.get(T),Qe=Gt.get(V);bt.bindFramebuffer(U.READ_FRAMEBUFFER,O),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Jn=0;Jn<Bt;Jn++)Gi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.__webglTexture,tt,me+Jn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ve.__webglTexture,tt),ls?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qe.__webglTexture,Ct,ze+Jn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qe.__webglTexture,Ct),tt!==0?U.blitFramebuffer(Jt,te,Jt+Ht,te+Rt,qt,fe,qt+Ht,fe+Rt,U.COLOR_BUFFER_BIT,U.NEAREST):ls?U.copyTexSubImage3D(Wt,Ct,qt,fe,ze+Jn,Jt,te,Ht,Rt):U.copyTexSubImage2D(Wt,Ct,qt,fe,Jt,te,Ht,Rt);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ls?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Wt,Ct,qt,fe,ze,Ht,Rt,Bt,Ee,ln,Le.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(Wt,Ct,qt,fe,ze,Le.width,Le.height,Bt,Ee,Le.data):U.texSubImage3D(Wt,Ct,qt,fe,ze,Ht,Rt,Bt,Ee,ln,Le):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ct,qt,fe,Ht,Rt,Ee,ln,Le.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ct,qt,fe,Le.width,Le.height,Ee,Le.data):U.texSubImage2D(U.TEXTURE_2D,Ct,qt,fe,Ht,Rt,Ee,ln,Le);bt.pixelStorei(U.UNPACK_ROW_LENGTH,Mn),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Me),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,os),bt.pixelStorei(U.UNPACK_SKIP_ROWS,cn),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,Va),Ct===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&U.generateMipmap(Wt),bt.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&ne.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ne.setTextureCube(T,0):T.isData3DTexture?ne.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ne.setTexture2DArray(T,0):ne.setTexture2D(T,0),bt.unbindTexture()},this.resetState=function(){K=0,I=0,q=null,bt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Ia=[{id:"neon",name:"Metropol",info:"G\xFCn bat\u0131m\u0131nda \u015Fehir. T\xFCnel, geni\u015F bulvar, rampalar. Dengeli.",theme:"neon",shift:.045,P:[[-250,0,-205],[-60,0,-212],[130,0,-210],[270,2,-195],[345,6,-125],[320,10,-30],[215,12,12],[178,9,90],[250,5,165],[235,2,255],[110,0,280],[10,3,205],[-60,7,105],[-150,8,115],[-200,5,225],[-310,1,245],[-385,0,130],[-375,0,-90],[-335,0,-180]],w:[[0,11],[260,12.5],[360,11],[1560,11],[1650,13],[2120,13],[2210,11]],tunnel:[1890,2060],alt:{a:392,b:712,o:31,w:5.6,ease:88},ramps:[{s:205,l:17,d:-5.5,w:4,h:2.3},{s:548,l:15,d:31,w:4.2,h:2.3,alt:1},{s:1262,l:15,d:4.5,w:4.2,h:2.1},{s:1745,l:19,d:0,w:4.6,h:2.9}],solids:[{k:"blok",s:905,d:0,w:1.4,l:3.2},{k:"blok",s:1090,d:-6.6,w:1.4,l:3.2},{k:"varil",s:1480,d:3},{k:"varil",s:1484,d:-4}],hazards:[],rows:[120,330,820,985,1160,1400,1600,1850,2085,2290]},{id:"sahil",name:"Coastal Run",info:"A\xE7\u0131k havada sahil yolu. Uzun d\xFCzl\xFCkler, k\xF6pr\xFCler. Y\u0131k\u0131k k\xF6pr\xFC kestirme ama riskli.",theme:"sahil",shift:.03,P:[[-430,4,-250],[-200,4,-262],[60,4,-258],[300,5,-250],[440,8,-190],[470,14,-60],[410,20,50],[300,24,85],[215,21,160],[250,14,260],[170,9,335],[20,7,330],[-120,8,262],[-190,12,150],[-290,14,95],[-400,11,150],[-500,7,120],[-545,5,0],[-530,4,-150]],w:[[0,12.5],[640,12.5],[760,10],[1160,10],[1300,12],[1800,12],[1900,10.5],[2400,10.5],[2520,12.5]],bridges:[[300,560],[1470,1700]],alt:{a:1890,b:2215,o:-36,w:6,ease:92,gap:[2052,2102]},ramps:[{s:2033,l:19,d:-36,w:5.6,h:1.9,alt:1},{s:455,l:19,d:6.5,w:4.6,h:2.8},{s:1610,l:18,d:-5,w:4.6,h:2.7}],solids:[{k:"blok",s:880,d:5.2,w:1.3,l:3},{k:"blok",s:1250,d:-4,w:1.3,l:3}],hazards:[{k:"yag",s:1075,d:-3.5,r:4},{k:"yag",s:2440,d:4,r:4.2}],rows:[140,360,700,960,1330,1520,1800,1985,2330,2560]},{id:"sanayi",name:"Industrial Zone",info:"Kapal\u0131 havada liman ve fabrikalar. Dar ge\xE7itler, alevler, variller. Kestirme \xE7ok, hata affetmez.",theme:"sanayi",shift:.04,P:[[-190,0,-190],[-40,0,-196],[110,0,-190],[205,1,-150],[222,3,-55],[150,5,5],[60,5,20],[25,4,90],[95,2,140],[205,1,165],[215,0,255],[110,0,295],[-30,0,285],[-115,2,225],[-130,4,130],[-205,4,75],[-300,2,95],[-355,0,20],[-335,0,-95],[-280,0,-170]],w:[[0,10.5],[210,10.5],[290,9],[520,9],[600,10],[700,8.2],[830,8.2],[920,10],[1180,10],[1260,9.2],[1420,9.2],[1500,9.6],[1750,10.5]],alt:{a:948,b:1238,o:28,w:5.4,ease:76},ramps:[{s:150,l:15,d:5,w:3.8,h:2.2},{s:1085,l:15,d:28,w:4.4,h:2.3,alt:1},{s:1585,l:17,d:-4,w:4.2,h:2.6}],solids:[{k:"konteyner",s:372,d:-5.4,w:1.4,l:6.2},{k:"konteyner",s:462,d:5.4,w:1.4,l:6.2},{k:"konteyner",s:1375,d:-5.4,w:1.4,l:6.2},{k:"varil",s:655,d:3},{k:"varil",s:660,d:-3.6},{k:"varil",s:1010,d:0},{k:"varil",s:1160,d:-5},{k:"varil",s:1164,d:5},{k:"varil",s:1700,d:0},{k:"varil",s:1703,d:4.5},{k:"blok",s:1505,d:3.5,w:1.4,l:3}],hazards:[{k:"alev",s:765,d:-3.6,r:3.1,t:0},{k:"alev",s:800,d:3.6,r:3.1,t:2.1},{k:"alev",s:1120,d:3.5,r:3.6,t:1},{k:"yag",s:565,d:-2.5,r:3.8},{k:"yag",s:1460,d:2.5,r:3.6}],rows:[105,300,540,720,880,1055,1290,1440,1650,1790]}],Xt=null,Fe=0,le=0,Re=2,$e,Hn,je,Nn,Un,ai,uu,Pe,Sn,fu=-1,Pa=i=>(i%le+le)%le,Xv=(i,t)=>{if(t<i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<i[e][0]){let n=(t-i[e-1][0])/(i[e][0]-i[e-1][0]);return i[e-1][1]+(i[e][1]-i[e-1][1])*n*n*(3-2*n)}return i[i.length-1][1]},tp=i=>(i=i<0?0:i>1?1:i,i*i*i*(i*(i*6-15)+10)),Ss=i=>{let t=Xt.alt;return!t||i<t.a||i>t.b?NaN:t.o*tp((i-t.a)/t.ease)*tp((t.b-i)/t.ease)};function La(i){if(i=Ia[i]?i:0,i===fu)return Xt;fu=i,Xt=Ia[i];let t=new Qs(Xt.P.map(s=>new B(s[0],s[1],s[2])),!0,"centripetal");t.arcLengthDivisions=4e3,Fe=t.getLength(),le=Math.floor(Fe/2),Re=Fe/le;let e=()=>new Float32Array(le);$e=e(),Hn=e(),je=e(),Nn=e(),Un=e(),ai=e(),uu=e(),Pe=e(),Sn=e();for(let s=0;s<le;s++){let r=t.getPointAt((s/le+Xt.shift)%1);$e[s]=r.x,Hn[s]=r.y,je[s]=r.z}for(let s=0;s<le;s++){let r=Pa(s-1),a=Pa(s+1),o=$e[a]-$e[r],l=je[a]-je[r],c=Math.hypot(o,l);Nn[s]=o/c,Un[s]=l/c,uu[s]=(Hn[a]-Hn[r])/(2*Re),Pe[s]=Xv(Xt.w,s*Re),Sn[s]=Ss(s*Re)}let n=e();for(let s=0;s<le;s++){let r=Pa(s-2),a=Pa(s+2);n[s]=(Nn[r]*Un[a]-Un[r]*Nn[a])/(4*Re)}for(let s=0;s<le;s++){let r=0;for(let a=-4;a<=4;a++)r+=n[Pa(s+a)];ai[s]=r/9}return Xt}var ep=()=>fu,en=i=>Math.floor(ns(i)/Re)%le,ns=i=>(i%Fe+Fe)%Fe;function np(i,t,e){e=e||{};let n=ns(i)/Re,s=Math.floor(n)%le,r=n-Math.floor(n),a=Pe[s]+(Pe[(s+1)%le]-Pe[s])*r,o=Ss(ns(i));if(e.lo=-a,e.hi=a,e.alt=0,e.split=!1,o===o){let l=Xt.alt.w,c=o-l,h=o+l;if(c<=a&&h>=-a)e.lo=Math.min(-a,c),e.hi=Math.max(a,h);else{e.split=!0;let f=o>0?(a+c)/2:(-a+h)/2;(o>0?t>f:t<f)&&(e.lo=c,e.hi=h,e.alt=1)}}return e}var qv=(i,t,e)=>{let n=ns(t-i.s);return n<=i.l&&Math.abs(e-i.d)<=i.w?n/i.l:-1};function du(i,t,e){for(let s of Xt.ramps){let r=qv(s,i,t);if(r>=0)return e+s.h*r*r*(1.55-.55*r)}let n=Xt.alt&&Xt.alt.gap;return n&&i>n[0]&&i<n[1]&&np(i,t).alt?e-60:e}function ee(i,t,e){e=e||{},i=ns(i);let n=i/Re,s=Math.floor(n)%le,r=(s+1)%le,a=n-Math.floor(n),o=$e[s]+($e[r]-$e[s])*a,l=je[s]+(je[r]-je[s])*a,c=Nn[s]+(Nn[r]-Nn[s])*a,h=Un[s]+(Un[r]-Un[s])*a,f=Math.hypot(c,h);return c/=f,h/=f,e.y=Hn[s]+(Hn[r]-Hn[s])*a,e.tx=c,e.tz=h,e.x=o-h*(t||0),e.z=l+c*(t||0),e.h=Math.atan2(c,h),e.k=ai[s],e.sl=uu[s],e}function mn(i,t){let e=1e18,n=0;for(let r=0;r<le;r+=2){let a=($e[r]-i)**2+(je[r]-t)**2;a<e&&(e=a,n=r)}let s=Math.sqrt(e)-Pe[n];if(Xt.alt)for(let r=Math.floor(Xt.alt.a/Re);r<Xt.alt.b/Re;r+=2){let a=Sn[r];if(a!==a)continue;let o=Math.hypot($e[r]-Un[r]*a-i,je[r]+Nn[r]*a-t)-Xt.alt.w;o<s&&(s=o)}return s}La(0);var on=[{id:"kor",name:"Kor GT",tag:"Dengeli",top:63,acc:25,grip:49,mass:1,hp:100,turn:9,dr:1,xp:0},{id:"boz",name:"Bozk\u0131r V8",tag:"H\u0131zl\u0131 kalk\u0131\u015F",top:62.5,acc:30,grip:44,mass:1.2,hp:110,turn:7.6,dr:1.25,xp:0},{id:"kale",name:"Kale 4x4",tag:"Dayan\u0131kl\u0131",top:61,acc:25,grip:55,mass:1.6,hp:145,turn:7.2,dr:.85,xp:0},{id:"sim",name:"Simge R",tag:"H\u0131zl\u0131 ve k\u0131r\u0131lgan",top:65.5,acc:24,grip:50,mass:.85,hp:82,turn:10,dr:.9,xp:0},{id:"cita",name:"\xC7\u0131ta RS",tag:"Viraj ustas\u0131",top:61,acc:29,grip:55,mass:.8,hp:88,turn:11.5,dr:1,xp:2500},{id:"tul",name:"Tulpar",tag:"Drift ustas\u0131",top:63.5,acc:26,grip:46,mass:1,hp:98,turn:9.6,dr:1.6,xp:6e3},{id:"bal",name:"Balaban",tag:"Tank gibi",top:61.5,acc:23,grip:44,mass:2,hp:180,turn:6.6,dr:.75,xp:11e3},{id:"met",name:"Meteor LM",tag:"En h\u0131zl\u0131",top:67,acc:23.5,grip:52,mass:.75,hp:70,turn:10.5,dr:.8,xp:18e3}],gn={gudum:{name:"G\xFCd\xFCm",col:"#f2503f"},dalga:{name:"Dalga",col:"#a878e8"},atis:{name:"At\u0131\u015F",col:"#f0a83c"},simsek:{name:"\u015Eim\u015Fek",col:"#4f9be8"},mayin:{name:"May\u0131n",col:"#e85fae"},nitro:{name:"Nitro",col:"#5fd487"},kalkan:{name:"Kalkan",col:"#6fd3e6"},tamir:{name:"Tamir",col:"#f3f6ff"}},pr=Object.keys(gn),xn=["#a3161c","#12427e","#c98a12","#1f5b3a","#d5d8da","#b8450f","#3f2c66","#15606b","#7d7f83","#6d7a1f","#16181c","#7a5230"],sp=["Be\u015F kol","Tel","Disk","Y\u0131ld\u0131z"],Da=[["Kapal\u0131",null],["Ara\xE7 rengi","oto"],["Buz","#5fe6ff"],["K\u0131rm\u0131z\u0131","#ff3a2a"],["Ye\u015Fil","#7fe04a"],["Turuncu","#ff8a2a"],["Mor","#8f6bff"]],rp=["D\xFCz","Yar\u0131\u015F \u015Feridi","\u0130ki renk","\xC7apraz","Petek","Y\u0131rt\u0131k"],ec=[["Ye\u015Fil","#46ff86"],["Mavi","#3da2ff"],["Alev","#ff8a2a"],["Pembe","#ff4fc0"]];var ip=["gudum","gudum","gudum","atis","atis","atis","dalga","dalga","mayin","mayin","mayin","nitro","nitro","kalkan","kalkan","tamir","tamir","simsek"],pu=(i,t,e)=>i<t?t:i>e?e:i;var Yv=i=>Math.atan2(Math.sin(i),Math.cos(i)),Zv=()=>ip[Math.random()*ip.length|0];function Kv(){let i=[],t=(e,n,s)=>{let r=ee(e,n);i.push({s:e,d:n,x:r.x,y:r.y+(s||0),z:r.z,type:Zv(),cd:0})};for(let e of Xt.rows){let n=Pe[en(e)]-3.6,s=Ss(e);for(let r=0;r<4;r++)t(e,-n+r*n*2/3);s===s&&Math.abs(s)>16&&t(e,s)}for(let e of Xt.ramps)t(ns(e.s+e.l+16),e.alt?Ss(ns(e.s+e.l+16)):e.d,3.6);return i}var tc=class{constructor(t,e){La(e|0),this.b=[],this.pads=Kv(),this.solids=Xt.solids.map(n=>{let s=ee(n.s,n.d);return{...n,x:s.x,y:s.y,z:s.z,h:s.h,off:0}}),this.hz=Xt.hazards.map(n=>{let s=ee(n.s,n.d);return{...n,x:s.x,y:s.y,z:s.z,on:!0}}),this.cars=t.map(n=>({...n,in:{st:0,b:0},x:0,y:0,z:0,ry:0,h:0,v:0,vl:0,sus:0,pitch:0,roll:0,hp:100,s:0,pos:1,lap:0,lock:-1,lockT:0})),this.off=null,this.jit=.02,this.shots=[],this.mines=[],this.domes=[]}push(t,e){let n=this.b;if(n.length&&t[0]<=n[n.length-1][0])return;let s=e/1e3-t[0];this.off===null&&(this.off=s),this.off=Math.min(s,this.off+8e-4),this.jit+=(s-this.off-this.jit)*.06,n.push(t),n.length>20&&n.shift()}sample(t){let e=this.b;if(!e.length)return null;let n=t/1e3-this.off-pu(.045+this.jit*1.6,.05,.2),s=e.length-1;for(;s>0&&e[s][0]>n;)s--;let r=e[s],a=e[Math.min(s+1,e.length-1)],o=a===r?0:pu((n-r[0])/(a[0]-r[0]),0,1),l=a===r?pu(n-r[0],0,.14):0;this.cars.forEach((h,f)=>{let u=r[1][f],d=a[1][f],p=Math.abs(u[0]-d[0])+Math.abs(u[2]-d[2])>25?1:o,_=g=>u[g]+(d[g]-u[g])*p;h.h=u[3]+Yv(d[3]-u[3])*p,h.v=_(4),h.vl=_(13),h.x=_(0)+(Math.sin(h.h)*h.v-Math.cos(h.h)*h.vl)*l,h.y=_(1),h.z=_(2)+(Math.cos(h.h)*h.v+Math.sin(h.h)*h.vl)*l,h.pitch=_(5),h.roll=_(6),h.in.st=_(7),h.hp=d[8];let m=d[9];h.nitro=m&1,h.shield=m&2,h.shock=m&4,h.dead=m&8,h.ghost=m&16,h.drift=m&32?1:0,h.in.b=m&64?1:0,h.done=m&128,h.bo=!!(m&256),h.air=!!(m&512),h.pos=d[10],h.lap=d[11],h.s=d[12],h.sus=_(14),h.ry=_(15)});let c=h=>a[h].map(f=>[f,r[h].find(u=>u[0]===f[0])||f]);return this.shots=c(2).map(([h,f])=>({id:h[0],k:h[1]?"atis":"gudum",x:f[2]+(h[2]-f[2])*o,y:f[3]+(h[3]-f[3])*o,z:f[4]+(h[4]-f[4])*o})),this.mines=a[3].map(h=>({x:h[1],y:h[2],z:h[3]})),this.domes=a[4].map(h=>({x:h[1],y:h[2],z:h[3],arm:h[4]})),[...a[5]].forEach((h,f)=>{let u=this.pads[f];u&&(u.cd=h==="-"?1:0,h!=="-"&&(u.type=pr[+h]))}),[...a[6]].forEach((h,f)=>this.solids[f].off=+h),[...a[7]].forEach((h,f)=>this.hz[f].on=h==="1"),this.t=n,this}};var mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Jv=new Di(-1,1,1,-1,0,1),mu=class extends Te{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}},$v=new mu,is=class{constructor(t){this._mesh=new de($v,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var nc=class extends Wn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=bs.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new is(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Na=class extends Wn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ic=class extends Wn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var sc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ve}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nc(mr),this.copyPass.material.blending=Ni,this.timer=new pa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Na!==void 0&&(a instanceof Na?n=!0:a instanceof ic&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ap={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gr=class i extends Wn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ke(r,a,{type:Ve,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new ke(r,a,{type:Ve,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new ke(r,a,{type:Ve,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=ap;this.highPassUniforms=bs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new dt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bs.clone(mr.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,premultipliedAlpha:!0,blending:Vn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new zt,this._oldClearAlpha=1,this._basic=new rn,this._fsQuad=new is(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ae({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};gr.BlurDirectionX=new dt(1,0);gr.BlurDirectionY=new dt(0,1);function Xn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Te;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=op(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);let p=op(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function op(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?bn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new De(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);o.setComponent(u+f,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var jv=new Float64Array(1),Kb=new Int32Array(jv.buffer);var lp="v/",rc={},cp=i=>rc[i]=rc[i]||fetch(lp+i).then(t=>{if(!t.ok)throw Error(i+" "+t.status);return t.arrayBuffer()}),_n={tex:{},car:null};function gu(){return rc.car_=rc.car_||cp("arac.bin").then(i=>{let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,t))),n=8+t+(4-(8+t)%4)%4;_n.car={};for(let s of e){let r=new Int16Array(i,n+s.p,s.v*3),a=new Float32Array(s.v*3);for(let f=0;f<a.length;f++)a[f]=r[f]/1e4;let o=new Int8Array(i,n+s.n,s.v*4),l=new Float32Array(s.v*3);for(let f=0;f<s.v;f++)for(let u=0;u<3;u++)l[f*3+u]=o[f*4+u]/127;let c=new Uint8Array(i,n+s.c,s.v*4),h=new Float32Array(s.v*3);for(let f=0;f<s.v;f++)for(let u=0;u<3;u++)h[f*3+u]=(c[f*4+u]/255)**2;(_n.car[s.g]=_n.car[s.g]||[])[s.l]={p:a,n:l,c:h,i:new Uint16Array(i.slice(n+s.x,n+s.x+s.i*2))}}return _n.car})}var hp=()=>cp("ses.bin"),Qv=["asfalt","beton","c0","c1","c2","c3","c4","c5","dukkan","cim","kaya"],ty=["asfalt_n","c0_n","c1_n","c2_n","c3_n","c4_n","c5_n","c0_o","c1_o","c2_o","c3_o","c4_o","c5_o","dukkan_o","dukkan_n","kaya_n"];function up(i,t){let e=[...Qv.map(r=>[r,"jpg",1]),["yaprak","png",1],["palmiye","png",1],...i==="dusuk"?[]:ty.map(r=>[r,"jpg",0])].filter(r=>!_n.tex[r[0]]),n=0,s=new ca;return Promise.all([gu(),...e.map(([r,a,o])=>new Promise((l,c)=>s.load(lp+r+"."+a,h=>{h.wrapS=h.wrapT=Ci,h.colorSpace=o?sn:Dn,h.anisotropy=i==="dusuk"?2:8,_n.tex[r]=h,t&&t(++n/e.length),l()},void 0,()=>c(Error(r)))))])}var oc=7,Zt=()=>(oc=(oc*1664525+1013904223)%4294967296,oc/4294967296),Ot=(i,t)=>i+Zt()*(t-i),_i=(i,t,e)=>(e=(e-i)/(t-i),e=e<0?0:e>1?1:e,e*e*(3-2*e)),qn=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},Yn=(i,t={})=>{let e=new Ii(i);return e.colorSpace=sn,t.rep&&(e.wrapS=e.wrapT=Ci),e.anisotropy=t.an||8,e},Fi=(i,t,e,n,s)=>{let r=new Te;return r.setAttribute("position",new re(i,3)),t&&r.setAttribute("uv",new re(t,2)),e&&r.setAttribute("color",new re(e,3)),s&&r.setAttribute("normal",new re(s,3)),n&&r.setIndex(n),r},lc={neon:{fog:"#b79a86",fd:.00165,sun:[[-.78,.3,-.55],"#ffc58c",4.3],hemi:["#8fa3c4","#8a7462",1],sky:{z:[.1,.19,.38],h:[.86,.6,.4],g:[.17,.145,.125],cl:.46,cs:1.5,cc:[1,.78,.6]},env:1.35,wet:.12,lamp:1,exp:1,bloom:.16,road:"#ffffff",night:.55,sat:.94},sahil:{fog:"#b4c9d8",fd:9e-4,sun:[[-.62,.72,-.42],"#fff0dc",4.6],hemi:["#a9c6e8","#8a7c62",.7],sky:{z:[.055,.17,.43],h:[.6,.74,.86],g:[.22,.2,.16],cl:.42,cs:1.15,cc:[1,.98,.95]},env:.95,wet:0,lamp:0,exp:.7,bloom:.1,road:"#fbf6ee",night:0,sat:.97},sanayi:{fog:"#a3a9aa",fd:.0024,sun:[[.55,.55,.36],"#fff1df",1.9],hemi:["#b9c2c8","#6f6a62",.95],sky:{z:[.3,.34,.38],h:[.66,.67,.66],g:[.2,.19,.175],cl:.66,cs:.8,cc:[.95,.95,.96]},env:.95,wet:.85,lamp:.6,exp:.78,bloom:.13,road:"#f2f1ee",night:.35,sat:.86}},Oi=(i,t)=>{let e=Sn[i],n=Pe[i];return e===e&&Math.sign(e)===t?Math.max(n,Math.abs(e)+Xt.alt.w):n},ac=i=>{let t=Sn[i];return t===t&&Math.abs(t)-Xt.alt.w>Pe[i]};function vi(i,t=0,e=le,n=20,s,r){let a=[],o=[],l=[],c=[],h=typeof i=="function"?i:()=>i,f=h(t%le).length;for(let d=t;d<=e;d++){let p=d%le,_=d*Re;for(let[m,g,v]of h(p))a.push($e[p]-Un[p]*m,Hn[p]+g,je[p]+Nn[p]*m),o.push(v||0,_/n),r&&c.push(r(p))}for(let d=0;d<e-t;d++)if(!(s&&!(s((d+t)%le)&&s((d+t+1)%le))))for(let p=0;p<f-1;p++){let _=d*f+p,m=_+f;l.push(_,_+1,m,_+1,m+1,m)}let u=Fi(a,o,null,l);return r&&u.setAttribute("hw",new re(c,1)),u.computeVertexNormals(),u}var ey=`varying vec2 vUv;uniform vec3 sd,sc,z0,h0,g0,cc;uniform float cl,cs;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<7;i++){s+=a*ns(p);p=m*p*2.03+7.1;a*=.5;}return s;}
float dn(vec2 p){float c=fb(p+fb(p*1.7)*.35);return smoothstep(1.-cl-.12,1.-cl+.26,c);}
void main(){float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.14159265;vec3 n=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));float y=max(n.y,0.),d=max(dot(n,sd),0.);
 vec3 c=mix(h0,z0,1.-exp(-y*4.2));c=mix(c,z0*.82,smoothstep(.35,1.,y));float lo=pow(1.-y,7.);c+=sc*(pow(d,5.)*.10*lo+pow(d,24.)*.13+pow(d,220.)*.55);
 if(n.y>.004){vec2 p=n.xz/(n.y+.10)*.62*cs+3.7;float a=dn(p);if(a>.002){vec2 l=normalize(sd.xz+1e-4)*.085;float s=dn(p+l)*.6+dn(p+l*2.3)*.4;float li=exp(-s*1.6);vec3 q=mix(z0*1.1+h0*.38,cc*(.62+.5*sc/max(sc.x,.01)),li);q+=sc*pow(d,10.)*.25*(1.-a);q=mix(q,c,exp(-y*9.)*.75);c=mix(c,q,a*smoothstep(.0,.09,n.y)*.93);}}
 if(n.y<0.)c=mix(h0*.72,g0,smoothstep(0.,-.12,n.y));gl_FragColor=vec4(c,1.);}`;function xu(i,t,e=3072){let n=t.sky,s=new B(...t.sun[0]).normalize(),r=new zt(t.sun[1]).multiplyScalar(t.sun[2]*.55),a=d=>new B(...d),o=new Ae({uniforms:{sd:{value:s},sc:{value:new B(r.r,r.g,r.b)},z0:{value:a(n.z)},h0:{value:a(n.h)},g0:{value:a(n.g)},cc:{value:a(n.cc)},cl:{value:n.cl},cs:{value:n.cs}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ey,depthTest:!1,depthWrite:!1}),l=new ke(e,e/2,{type:Ve,minFilter:tn,magFilter:tn,depthBuffer:!1});l.texture.wrapS=Ci;let c=new de(new qe(2,2),o),h=new Ri;h.add(c),c.frustumCulled=!1;let f=i.getRenderTarget(),u=i.toneMapping;return i.toneMapping=Ln,i.setRenderTarget(l),i.render(h,new Di(-1,1,1,-1,0,1)),i.setRenderTarget(f),i.toneMapping=u,o.dispose(),c.geometry.dispose(),l}var fp=i=>{let t=new de(new Ki(1500,40,20),new Ae({side:an,depthWrite:!1,uniforms:{t:{value:i}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D t;void main(){vec3 n=normalize(v);gl_FragColor=vec4(textureLod(t,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5),0.).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return t.renderOrder=-10,t};function _u(i,t,e){let n=new Ri;if(n.add(fp(t.texture)),e)for(let[o,l,c,h,f]of[[0,60,0,60,26],[60,30,20,10,50],[-60,30,-20,10,50]]){let u=new de(new qe(h,f),new rn({color:new zt(5,5,5),side:xe}));u.position.set(o,l,c),u.lookAt(0,0,0),n.add(u)}let s=new ur(i),r=i.toneMapping;i.toneMapping=Ln;let a=s.fromScene(n,0,.1,2e3);return i.toneMapping=r,s.dispose(),a}function ny(i,t){let e=i!=="dusuk",n=i==="yuksek",s=_n.tex,r=o=>{let l={};return o.map&&(l.map=o.map),l.color=o.color||"#ffffff",o.vc&&(l.vertexColors=!0),o.side&&(l.side=o.side),o.at&&(l.alphaTest=o.at),e?(l.roughness=o.r===void 0?.9:o.r,l.metalness=o.m||0,o.n&&(l.normalMap=o.n,l.normalScale=new dt(o.ns||1,o.ns||1)),o.o&&(l.roughnessMap=l.metalnessMap=o.o,l.roughness=l.metalness=1),new Tn(l)):new ni(l)};return{S:r,facade:o=>{let l=r({map:s[o],n:n?s[o+"_n"]:null,o:s[o+"_o"],vc:1});return e&&(l.envMapIntensity=1.15,l.onBeforeCompile=c=>{c.uniforms.uL={value:t.night},c.fragmentShader=`uniform float uL;
`+c.fragmentShader.replace("#include <emissivemap_fragment>","{float e=texture2D(roughnessMap,vRoughnessMapUv).r;vec2 c=floor(vRoughnessMapUv*8.);float r=fract(sin(dot(c,vec2(12.9,78.2)))*4375.5);totalEmissiveRadiance+="+(o==="dukkan"?"e*diffuseColor.rgb*(.25+uL*2.6)":"e*uL*(.3+.7*r)*step(.45,r)*mix(vec3(1.,.66,.34),vec3(1.,.86,.66),fract(r*7.))*.8")+";}").replace("uniform float uL;","uniform float uL;")},l.customProgramCacheKey=()=>"cephe"+t.night+(o==="dukkan")),l},std:e,hi:n}}function iy(i,t,e){let n=i.S({map:_n.tex.asfalt,n:i.std?_n.tex.asfalt_n:null,ns:.55,r:.92,color:t.road});return i.std&&(n.envMapIntensity=1),n.onBeforeCompile=s=>{s.uniforms.uW={value:i.std?t.wet:0},s.vertexShader=`attribute float hw;varying float vW;varying vec2 vQ;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW=hw;vQ=uv;`),s.fragmentShader=`varying float vW;varying vec2 vQ;uniform float uW;float pud=0.;float vh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
`+s.fragmentShader.replace("#include <map_fragment>",`vec2 q=vQ;vec3 a1=texture2D(map,q/4.1).rgb;vec3 a2=texture2D(map,vec2(q.y,q.x)/29.+.37).rgb;vec3 a3=texture2D(map,q/11.3+.13).rgb;float mac=clamp((a2.r/.045-1.)*2.4,-1.4,1.4);vec3 col=a1*2.35*(1.+mac*.16+(a3.r/.045-1.)*.5);
   float ad=abs(q.x),lane=vW*2./3.,lx=abs(mod(q.x+vW,lane)-lane*.5);float tr=exp(-pow((lx-.82)/.3,2.));col*=1.-.2*tr;
   float pt=step(.86,fract(sin(floor(q.y/9.)*17.3+floor((q.x+vW)/lane)*5.1)*43.7));col*=1.-.2*pt*step(.3,lx/lane*2.);
   float dash=smoothstep(.085,.06,abs(ad-lane*.5))*step(fract(q.y/11.),.36);float ed=smoothstep(.095,.07,abs(ad-(vW-.62)));float wr=smoothstep(.05,.6,.66+mac*.22+(a1.r/.045-1.)*.7);float ln=max(dash,ed)*wr;col=mix(col,vec3(.56,.55,.51),ln*.86);
   float pn=vn(q*vec2(.3,.085))*.62+vn(q*vec2(.9,.3)+9.)*.28+tr*.1+(a1.r/.045-1.)*.05;pud=smoothstep(.98-uW*.36,1.03-uW*.33,pn)*step(.5,uW);col*=mix(1.,.55,max(pud,uW*.55));diffuseColor.rgb*=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.94,.7,uW)-tr*.07,.04,pud);roughnessFactor=mix(roughnessFactor,.6,ln*.5*(1.-pud));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(mix(normal,nonPerturbedNormal,pud*.97));`)},n.customProgramCacheKey=()=>"yol"+e,n}function dp(i,t){oc=7,cc.length=0;let e=new wn,n=lc[Xt.theme],s=Xt.theme==="neon",r=Xt.theme==="sahil",a=Xt.theme==="sanayi",o=[],l=[],c=[],h=[],f=ny(i,n),{S:u,std:d}=f,p=_n.tex,_=(F,nt,J=3)=>{if(!F.length)return;let k=F.length>1?Xn(F.map(X=>X.index?X.toNonIndexed():X)):F[0],st=new de(k,nt);return st.castShadow=!!(J&1)&&i!=="orta",st.receiveShadow=!!(J&2),e.add(st),st},m=(F,nt,J,k,st,X,$,H,G)=>{let Y=new Xe(nt,J,k);if(G){let ut=Y.attributes.uv,ht=Y.attributes.position,wt=Y.attributes.normal;for(let Lt=0;Lt<ut.count;Lt++){let kt=Math.abs(wt.getX(Lt))>.5?ht.getZ(Lt):ht.getX(Lt),U=Math.abs(wt.getY(Lt))>.5?ht.getZ(Lt):ht.getY(Lt);ut.setXY(Lt,kt/G,U/G)}}return H&&Y.rotateY(H),Y.translate(st,X,$),F.push(Y),Y},g=F=>Oi(en(F),1),v=F=>Oi(en(F),-1),M=(F,nt)=>nt>0?g(F):-v(F),y=fp(t.texture);e.add(y);let x=[vi(F=>{let nt=Pe[F]+.25;return[-1,-.5,0,.5,1].map(J=>[J*nt,0,J*nt])},0,le,1,null,F=>Pe[F])],b=iy(f,n,i);if(Xt.alt){let F=Xt.alt,nt=Math.ceil(F.a/Re),J=Math.floor(F.b/Re),k=F.gap,st=X=>!k||X*Re<k[0]||X*Re>k[1];if(x.push(vi(X=>{let $=Sn[X]||0,H=F.w+.25;return[[$-H,-.03,-H],[$,-.03,0],[$+H,-.03,H]]},nt,J,1,st,()=>F.w)),k){let X=[];for(let $ of k){let H=ee($,Ss($));m(X,F.w*2,1.6,1,H.x,H.y-.85,H.z,H.h,4)}_(X,u({map:p.beton,color:"#8d8478"}))}}{let F=new de(Xn(x),b);F.receiveShadow=!0,e.add(F)}let C=[];for(let F of[1,-1])C.push(vi(nt=>[[F>0?Pe[nt]-.62:-Pe[nt]-.05,.012,0],[F>0?Pe[nt]+.05:-Pe[nt]+.62,.05,1]].map((J,k)=>F>0?J:[J[0],k?.012:.05,J[2]]),0,le,3.2,nt=>Math.abs(ai[nt])>.0085&&!(ac(nt)||Sn[nt]===Sn[nt]&&Math.abs(Sn[nt])>3)));_(C,u({map:Yn(qn(32,64,F=>{F.fillStyle="#a52a22",F.fillRect(0,0,32,32),F.fillStyle="#d6d2c8",F.fillRect(0,32,32,32),F.globalAlpha=.16;for(let nt=0;nt<90;nt++)F.fillStyle=Zt()<.7?"#111":"#fff",F.fillRect(Zt()*32,Zt()*64,Ot(1,7),1.4)}),{rep:1}),r:.8}),2);let E=[],L=[],D=[],P=(F,nt,J,k)=>{let st=X=>$=>X.map(([H,G,Y])=>[F($)+nt*H,G,Y]).sort((H,G)=>H[0]-G[0]);r?(L.push(vi(st([[.32,.42,0],[.25,.5,.1],[.33,.58,.2],[.25,.68,.3],[.32,.76,.4]]),0,le,4,J)),E.push(vi(st([[.1,-.02,0],[.18,.12,.06],[.62,.12,.2],[.66,-1.2,.6]]),0,le,4,J))):(E.push(vi(st([[.2,0,0],[.36,.26,.08],[.44,.92,.25],[.66,.92,.31]]),0,le,4,J)),E.push(vi(st([[.66,.92,.31],[.95,-1.4,.9]]),0,le,4,J)))};if(P(F=>Oi(F,1),1),P(F=>-Oi(F,-1),-1),Xt.alt){let F=Math.sign(Xt.alt.o);P(nt=>F*Pe[nt],F,ac),P(nt=>Sn[nt]===Sn[nt]?Sn[nt]-F*Xt.alt.w:0,-F,ac)}if(_(E,u({map:p.beton,color:a?"#a9a59a":"#c9c2b4",side:xe,r:.9})),r){_(L,u({color:"#b9bec2",r:.38,m:.75,side:xe}));for(let F=2;F<Fe;F+=4)for(let nt of[1,-1]){let J=ee(F,M(F,nt)+nt*.42);m(D,.09,.85,.12,J.x,J.y+.35,J.z,J.h)}_(D,u({color:"#8b8f92",r:.5,m:.6}))}let O=[["VOLTAJ","#12161c","#e9ecef"],["LODOS TIRES","#c8a21a","#15161a"],["MARTI OIL","#e8e6df","#a8281e"],["KIVILCIM","#1d3d63","#f0f2f4"],["BOZKIR MOTOR","#7d1f1a","#f3efe6"],["ANKA F\u0130LO","#24483a","#e8eee6"],["POYRAZ","#e6e8ea","#1c3f77"],["GECE FM","#2a2a2f","#e4b23c"]],W=Yn(qn(1024,512,F=>O.forEach(([nt,J,k],st)=>{let X=st%2*512,$=(st>>1)*128;F.fillStyle=J,F.fillRect(X,$,512,128),F.fillStyle=k,F.textAlign="center",F.textBaseline="middle";let H=82;do F.font=`700 ${H}px "Barlow Condensed","Arial Narrow",sans-serif`,H-=4;while(F.measureText(nt).width>440);F.fillText(nt,X+256,$+68),F.globalAlpha=.1;for(let G=0;G<60;G++)F.fillStyle=Zt()<.5?"#000":"#fff",F.fillRect(X+Zt()*512,$+Zt()*128,Ot(2,40),Ot(1,3));F.globalAlpha=1}))),K=[],I=Xt.tunnel||[-99,-99],q=F=>F>I[0]-14&&F<I[1]+14,z=0,Z=(F,nt)=>{let J=F.attributes.uv;for(let k=0;k<J.count;k++)J.setXY(k,nt%2*.5+J.getX(k)*.5,1-((nt>>1)+1)*.25+J.getY(k)*.25);return F};for(let F=0;F<Fe;F+=5){let nt=ai[en(F)],J=F<60||F>Fe-70;if(!(Math.abs(nt)>.009||J)||q(F)||r&&!J&&Math.abs(nt)<.013)continue;let k=nt>0?-1:1,st=M(F+2.5,k)+k*.42,X=ee(F+.15,M(F,k)+k*.42),$=ee(F+4.85,M(F+5,k)+k*.42),H=r?.8:.94,G=.92,Y=Math.floor(F/5)%8,ut=k>0?[0,2,1,1,2,3]:[0,1,2,1,3,2],ht=k>0?[1,0,0,0,1,1,0,1]:[0,0,1,0,0,1,1,1],wt=Fi([X.x,X.y+H,X.z,$.x,$.y+H,$.z,X.x,X.y+H+G,X.z,$.x,$.y+H+G,$.z],ht,null,ut);wt.computeVertexNormals(),K.push(Z(wt,Y))}if(K.length&&_(K,u({map:W,r:.6,side:xe})),!r){let F=[],nt=[],J=$=>{let H=$*Re;return Math.floor(H/210)%3!==1&&!q(H)&&Math.abs(ai[$])<.0135};for(let $ of[1,-1]){F.push(vi(H=>[[M(H*Re,$)+$*.6,.9,0],[M(H*Re,$)+$*.6,3.1,2.2]].sort((G,Y)=>G[2]-Y[2]),0,le,1,J));for(let H=0;H<Fe;H+=4)if(J(en(H))){let G=ee(H,M(H,$)+$*.64);m(nt,.07,2.4,.07,G.x,G.y+2,G.z,G.h)}}let k=Yn(qn(64,64,$=>{$.clearRect(0,0,64,64),$.strokeStyle="#aab0b2",$.lineWidth=4,$.beginPath(),$.moveTo(0,0),$.lineTo(64,64),$.moveTo(64,0),$.lineTo(0,64),$.stroke()}),{rep:1});k.repeat.set(5,5);let st=new ni({map:k,transparent:!0,opacity:.6,side:xe,depthWrite:!1,color:"#8d9294"}),X=_(F,st,0);X&&(X.renderOrder=3),_(nt,u({color:"#7d8284",r:.5,m:.5}),1)}let lt=(F,nt)=>{let J=1e18,k=0;for(let st=0;st<le;st+=3){let X=($e[st]-F)**2+(je[st]-nt)**2;X<J&&(J=X,k=st)}return[k,-(F-$e[k])*Un[k]+(nt-je[k])*Nn[k]]},ft=(F,nt)=>{let J=(Y,ut)=>{let ht=Math.sin(Y*127.1+ut*311.7)*43758.5;return ht-Math.floor(ht)},k=Math.floor(F),st=Math.floor(nt),X=F-k,$=nt-st,H=X*X*(3-2*X),G=$*$*(3-2*$);return(J(k,st)*(1-H)+J(k+1,st)*H)*(1-G)+(J(k,st+1)*(1-H)+J(k+1,st+1)*H)*G},vt=Xt.alt&&Xt.alt.gap,et=r?(F,nt)=>{let[J,k]=lt(F,nt),st=J*Re,X=mn(F,nt),$=k>0,H=Hn[J]-.55-.5*_i(2,8,X);$?H+=_i(9,95,X)*(15+46*ft(F/85+3,nt/85)+14*ft(F/28,nt/28)+5*ft(F/11,nt/11)):H+=(-Hn[J]-8.4)*_i(8,42,X)+_i(5,20,X)*ft(F/20,nt/20)*2.4;let G=0;for(let Y of Xt.bridges){let ut=(Y[0]+Y[1])/2,ht=(Y[1]-Y[0])/2;G=Math.max(G,1-_i(ht-14,ht+22,Math.abs(st-ut)))}if(G>0){let Y=G*(1-_i(70,170,$?X:0));H=H*(1-Y)-10*Y}return vt&&!$&&st>vt[0]-10&&st<vt[1]+10&&X<26&&(H=Math.min(H,-9)),H}:(F,nt)=>{let[J]=lt(F,nt),k=mn(F,nt);return(Hn[J]-.32)*(1-_i(40,170,k))-.1*_i(0,4,k)};{let F=r?[-770,-480,1410,1030]:[-760,-590,1420,1250],nt=r?11:14,J=Math.ceil(F[2]/nt),k=Math.ceil(F[3]/nt),st=[],X=[],$=[],H=[],G=[];for(let wt=0;wt<=k;wt++)for(let Lt=0;Lt<=J;Lt++){let kt=F[0]+Lt*nt,U=F[1]+wt*nt,se=et(kt,U);G.push(se),st.push(kt,se,U),X.push(kt,U),$.push(1,1,1)}for(let wt=0;wt<k;wt++)for(let Lt=0;Lt<J;Lt++){let kt=wt*(J+1)+Lt,U=kt+J+1;r&&Math.max(G[kt],G[kt+1],G[U],G[U+1])<-7||H.push(kt,U,kt+1,kt+1,U,U+1)}let Y=Fi(st,X,$,H);if(Y.computeVertexNormals(),r){let wt=Y.attributes.normal,Lt=Y.attributes.color;for(let kt=0;kt<G.length;kt++){let U=1-wt.getY(kt),se=st[kt*3],Kt=st[kt*3+2],ae=_i(.16,.34,U+.12*(ft(se/14,Kt/14)-.5)),bt=_i(2.4,.7,G[kt]+ft(se/9,Kt/9)*1.2)*(1-ae);Lt.setXYZ(kt,ae,bt,ft(se/60,Kt/60))}}let ut;if(r)ut=u({map:p.cim,vc:1,r:.95}),ut.onBeforeCompile=wt=>{wt.uniforms.uK={value:p.kaya},wt.fragmentShader=`uniform sampler2D uK;
`+wt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 g0=texture2D(map,q/5.).rgb;float gl=dot(g0,vec3(.3,.6,.1))*(.75+4.*texture2D(map,q/61.).g);vec3 gr=mix(vec3(1.55,1.22,.62),vec3(.82,1.02,.46),smoothstep(.25,.75,vColor.b))*gl*1.25;vec3 rk=texture2D(uK,q/13.).rgb*mix(vec3(.92,.85,.76),vec3(.75,.7,.64),texture2D(uK,q/57.).r)*1.15;vec3 sa=vec3(.62,.52,.38)*(.82+.7*texture2D(uK,q/7.).r*.5);float n=texture2D(uK,q/19.).r-.4;vec3 col=mix(gr,sa,smoothstep(.35,.65,vColor.g+n*.5));col=mix(col,rk,smoothstep(.35,.62,vColor.r+n*.6));diffuseColor.rgb*=col;").replace("#include <color_fragment>","")},ut.customProgramCacheKey=()=>"arazi"+d;else{let wt=a?p.beton:p.asfalt;ut=u({map:wt,r:.93,color:a?"#8f8a80":"#c9c4bc"}),ut.onBeforeCompile=Lt=>{Lt.fragmentShader=Lt.fragmentShader.replace("#include <map_fragment>",a?"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*(.35+2.*texture2D(map,q/47.).r);vec2 f=abs(fract(q/6.)-.5);c*=1.-.45*step(.49,max(f.x,f.y));c=mix(c,c*vec3(.55,.5,.42),smoothstep(.27,.36,texture2D(map,q/83.+.3).r));diffuseColor.rgb*=c;":"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*1.9*(.55+10.*texture2D(map,q/41.).r);diffuseColor.rgb*=c;")},ut.customProgramCacheKey=()=>"zemin"+Xt.theme+d}let ht=new de(Y,ut);if(ht.receiveShadow=!0,e.add(ht),!r){let wt=new de(new qe(5200,5200),u({color:a?"#5d5a54":"#4b4743"}));wt.rotation.x=-Math.PI/2,wt.position.y=-1.4,e.add(wt)}}if(!r){let F=[],nt=s?5.6:3.6;for(let k of[1,-1])F.push(vi(st=>[[M(st*Re,k)+k*.8,-.02,0],[M(st*Re,k)+k*(.8+nt),-.02,nt]].sort((X,$)=>X[0]-$[0]),0,le,1));let J=Yn(qn(256,256,k=>{k.fillStyle="#8b857b",k.fillRect(0,0,256,256);for(let st=0;st<4;st++)for(let X=0;X<4;X++)k.fillStyle=`rgba(${Zt()<.5?"0,0,0":"255,250,240"},${Ot(.02,.12)})`,k.fillRect(X*64,st*64,64,64);k.strokeStyle="rgba(30,28,25,.75)",k.lineWidth=2;for(let st=0;st<=4;st++)k.beginPath(),k.moveTo(st*64,0),k.lineTo(st*64,256),k.moveTo(0,st*64),k.lineTo(256,st*64),k.stroke();for(let st=0;st<700;st++)k.fillStyle=Zt()<.6?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)",k.fillRect(Zt()*256,Zt()*256,2,2)}),{rep:1});J.repeat.set(.42,.42),_(F,u({map:J,r:.88,color:s?"#ffffff":"#b9b3a6"}),2)}let yt=[],Mt=[],Pt=1;if(!r)for(let F=20;F<Fe-10;F+=38){if(Pt=-Pt,q(F))continue;let nt=M(F,Pt),J=ee(F,nt+Pt*1.5),k=new Se(.06,.1,8.2,8);k.translate(J.x,J.y+4.1,J.z),yt.push(k);let st=ee(F,nt-Pt*1.1);m(yt,2.8,.09,.09,(J.x+st.x)/2,J.y+8.15,(J.z+st.z)/2,J.h),m(yt,.7,.12,.26,st.x,J.y+8.1,st.z,J.h),m(Mt,.55,.03,.18,st.x,J.y+8.03,st.z,J.h),n.lamp&&l.push([st.x,J.y+7.95,st.z])}_(yt,u({color:"#4d5255",r:.5,m:.6}),1);{let F=new rn({color:"#ffdca8"});F.color.multiplyScalar(n.lamp?2.2:.8),_(Mt,F,0)}{let F=[],nt=[];for(let k of Xt.ramps){let X=[],$=[],H=[],G=[],Y=[],ut=[];for(let kt=0;kt<=12;kt++){let U=k.s+k.l*kt/12*.9999,se=ee(U,k.d-k.w),Kt=ee(U,k.d+k.w),ae=du(U,k.d,se.y)-se.y+.02;X.push(se.x,se.y+ae,se.z,Kt.x,Kt.y+ae,Kt.z),$.push(0,k.l*kt/12/4,1,k.l*kt/12/4),G.push(se.x,se.y+ae,se.z,se.x,se.y-.1,se.z,Kt.x,Kt.y+ae,Kt.z,Kt.x,Kt.y-.1,Kt.z);let bt=k.l*kt/12/2;if(ut.push(bt,ae/2,bt,0,bt,ae/2,bt,0),kt<12){let we=kt*2;H.push(we,we+1,we+2,we+1,we+3,we+2);let Gt=kt*4;Y.push(Gt,Gt+4,Gt+1,Gt+1,Gt+4,Gt+5,Gt+2,Gt+3,Gt+6,Gt+3,Gt+7,Gt+6)}}let ht=48;Y.push(ht,ht+2,ht+1,ht+1,ht+2,ht+3);let wt=Fi(X,$,null,H);wt.computeVertexNormals(),F.push(wt);let Lt=Fi(G,ut,null,Y);Lt.computeVertexNormals(),nt.push(Lt)}let J=Yn(qn(512,256,k=>{k.fillStyle="#5b5e60",k.fillRect(0,0,512,256);for(let st=0;st<1500;st++)k.fillStyle=Zt()<.5?"rgba(0,0,0,.14)":"rgba(255,255,255,.08)",k.fillRect(Zt()*512,Zt()*256,Ot(2,16),1.5);k.fillStyle="#d9a917",k.fillRect(0,0,34,256),k.fillRect(478,0,34,256),k.fillStyle="#17181a";for(let st=-1;st<5;st++)for(let X of[0,478])k.beginPath(),k.moveTo(X,st*64),k.lineTo(X+34,st*64+34),k.lineTo(X+34,st*64+66),k.lineTo(X,st*64+32),k.fill();k.fillStyle="rgba(225,222,210,.75)",k.beginPath(),k.moveTo(256,210),k.lineTo(330,130),k.lineTo(330,90),k.lineTo(256,168),k.lineTo(182,90),k.lineTo(182,130),k.fill(),k.fillStyle="rgba(15,15,15,.45)",k.fillRect(110,0,34,256),k.fillRect(368,0,34,256)}),{rep:1});_(F,u({map:J,r:.62,m:.35,side:xe})),_(nt,u({color:"#4a4d4f",r:.6,m:.5,side:xe}))}{let F=[],nt=[[],[],[]],J=new Se(.42,.42,1.12,18),k=Yn(qn(256,128,H=>{H.fillStyle="#a3281d",H.fillRect(0,0,256,128),H.fillStyle="rgba(0,0,0,.35)";for(let G of[2,42,84,122])H.fillRect(0,G,256,4);H.fillStyle="#d8b13a",H.fillRect(90,50,70,30),H.fillStyle="#111",H.font="700 22px sans-serif",H.fillText("YAKIT",94,73);for(let G=0;G<200;G++)H.fillStyle="rgba(40,18,8,.22)",H.fillRect(Zt()*256,Zt()*128,Ot(2,14),Ot(1,5))})),st=u({map:k,r:.5,m:.3}),X=Yn(qn(256,64,H=>{H.fillStyle="#cfcac0",H.fillRect(0,0,256,64),H.fillStyle="#b3352a";for(let G=0;G<5;G++)H.beginPath(),H.moveTo(G*64,64),H.lineTo(G*64+32,64),H.lineTo(G*64+64,0),H.lineTo(G*64+32,0),H.fill();for(let G=0;G<300;G++)H.fillStyle="rgba(20,18,16,.16)",H.fillRect(Zt()*256,Zt()*64,Ot(2,20),Ot(1,4))}));Xt.solids.forEach((H,G)=>{let Y=ee(H.s,H.d);if(H.k==="varil"){let ut=new wn;for(let[ht,wt]of[[-.5,0],[.5,.08],[0,.78],[-.05,-.82]]){let Lt=new de(J,st);Lt.position.set(ht,.56,wt),Lt.rotation.y=ht*9+wt*3,Lt.castShadow=i!=="orta",Lt.receiveShadow=!0,ut.add(Lt)}ut.position.set(Y.x,Y.y,Y.z),ut.rotation.y=G,e.add(ut),h[G]=ut}else if(H.k==="blok"){let ut=new Xe(H.w*2,1.05,H.l);ut.rotateY(Y.h),ut.translate(Y.x,Y.y+.52,Y.z),F.push(ut),c.push([Y.x,Y.y+1.35,Y.z])}else{let ut=new Xe(H.w*2,2.6,H.l);ut.rotateY(Y.h),ut.translate(Y.x,Y.y+1.3,Y.z),nt[G%3].push(ut)}}),_(F,u({map:X,r:.7})),nt.forEach((H,G)=>_(H,pp(u,G)));let $=[];for(let H of Xt.hazards){let G=ee(H.s,H.d);if(H.k==="yag"){let Y=new ms(H.r,28),ut=Y.attributes.position;for(let ht=1;ht<ut.count;ht++){let wt=.82+.2*Math.sin(ht*1.7)+.1*Math.sin(ht*3.1);ut.setXY(ht,ut.getX(ht)*wt,ut.getY(ht)*wt)}Y.rotateX(-Math.PI/2),Y.translate(G.x,G.y+.035,G.z),$.push(Y)}else{let Y=[];m(Y,2.4,.14,2.4,G.x,G.y+.05,G.z,G.h),_(Y,u({color:"#8a6a1c",r:.6,m:.4}));let ut=[];for(let ht=-4;ht<=4;ht++)m(ut,1.9,.18,.08,G.x+G.tx*ht*.22,G.y+.06,G.z+G.tz*ht*.22,G.h);_(ut,u({color:"#1a1816",r:.6,m:.5}))}}if($.length){let H=new Tn({color:"#070608",roughness:.06,metalness:.4,transparent:!0,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-3}),G=_($,H,2);G.renderOrder=1}}let mt={scene:e,ticks:o,mesh:_,addBox:m,lamps:l,reds:c,S:u,M:f,th:n,H:et,side:M,inTun:q,adT:W,adUV:Z,t:p,q:i,std:d,parked:[]};if(s&&ry(mt),r&&ay(mt),a&&oy(mt),Xt.tunnel){let F=Math.round(I[0]/Re),nt=Math.round(I[1]/Re),J=Pe[F]+1.7,k=[],st=0,X,$;for(let ut=0;ut<=16;ut++){let ht=ut/16*Math.PI,wt=-Math.cos(ht)*J,Lt=Math.pow(Math.sin(ht),.5)*7.6-.2;ut&&(st+=Math.hypot(wt-X,Lt-$)),X=wt,$=Lt,k.push([wt,Lt,st])}let H=u({map:p.beton,color:"#8f8b82",side:xe,r:.8});H.onBeforeCompile=ut=>{ut.fragmentShader=ut.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 c=texture2D(map,q/5.).rgb*(.55+.8*texture2D(map,q/23.).r);c*=1.-.35*step(.985,fract(q.y/5.));float ti=step(q.x,3.2)+step("+(st-3.2).toFixed(2)+",q.x);vec2 f=abs(fract(q*vec2(2.5,2.5))-.5);c=mix(c,vec3(.55,.56,.54)*(1.-.35*step(.46,max(f.x,f.y))),min(ti,1.));diffuseColor.rgb*=c;").replace("#include <emissivemap_fragment>","{float l="+(st/2).toFixed(2)+";float dd=min(abs(vMapUv.x-l+2.6),abs(vMapUv.x-l-2.6));float on=step(fract(vMapUv.y/6.),.42);totalEmissiveRadiance+=vec3(1.,.86,.66)*(step(dd,.14)*on*5.+diffuseColor.rgb*(.55*exp(-dd*.32)+.16));}")},H.customProgramCacheKey=()=>"tunel"+d;let G=_([vi(k,F,nt,1)],H,1),Y=[];for(let ut of I){let ht=ee(ut);for(let[wt,Lt,kt,U]of[[9,15,-J-4.4,5.2],[9,15,J+4.4,5.2],[J*2+17.8,5,0,10.2]]){let se=new Xe(wt,Lt,2.4),Kt=se.attributes.uv;for(let ae=0;ae<Kt.count;ae++)Kt.setXY(ae,Kt.getX(ae)*wt/5,Kt.getY(ae)*Lt/5);se.translate(-kt,U,0),se.rotateY(ht.h),se.translate(ht.x,ht.y,ht.z),Y.push(se)}}_(Y,u({map:p.beton,color:"#a39c90"}))}{let F=Yn(qn(128,128,k=>{k.fillStyle="#16181b",k.fillRect(0,0,128,128),k.fillStyle="#e9e6dd",k.beginPath(),k.moveTo(30,14),k.lineTo(66,14),k.lineTo(104,64),k.lineTo(66,114),k.lineTo(30,114),k.lineTo(68,64),k.fill()})),nt=[],J=[];for(let k=0;k<Fe;k+=12){let st=ai[en(k)];if(Math.abs(st)<.0135||q(k))continue;let X=st>0?-1:1,$=ee(k,M(k,X)+X*.95),H=new qe(1.15,1.15);if(st<0){let G=H.attributes.uv;for(let Y=0;Y<4;Y++)G.setX(Y,1-G.getX(Y))}H.rotateY($.h+Math.PI-X*-.85),H.translate($.x,$.y+2.55,$.z),nt.push(H),m(J,.07,2.6,.07,$.x+$.tx*.05,$.y+1.2,$.z+$.tz*.05)}_(nt,u({map:F,side:xe,r:.6})),_(J,u({color:"#666a6c"}))}if(Xt.alt){let F=Math.floor(Xt.alt.a/Re);for(;!ac(F);)F++;let nt=Math.sign(Xt.alt.o),J=F*Re+3,k=ee(J,nt*(Pe[F%le]+.7)),st=Yn(qn(512,256,G=>{G.fillStyle="#1f5a3c",G.fillRect(0,0,512,256),G.strokeStyle="#e8ece6",G.lineWidth=8,G.strokeRect(10,10,492,236),G.fillStyle="#eef0ea";for(let Y of[0,1])G.save(),G.translate(Y?512:0,0),Y&&G.scale(-1,1),G.beginPath(),G.moveTo(40,128),G.lineTo(130,44),G.lineTo(130,92),G.lineTo(218,92),G.lineTo(218,164),G.lineTo(130,164),G.lineTo(130,212),G.fill(),G.restore()})),X=new qe(4.2,2.1);X.rotateY(k.h+Math.PI),X.translate(k.x,k.y+3.3,k.z),_([X],u({map:st,side:xe,r:.6}));let $=[];for(let G of[-1.4,1.4])m($,.12,3.4,.12,k.x-k.tz*G,k.y+1.6,k.z+k.tx*G);let H=[];for(let G=0;G<5;G++){let Y=ee(J-2.2-G*.9,nt*(Pe[F%le]+.35)),ut=new Se(.42,.42,1,14);ut.translate(Y.x,Y.y+.5,Y.z),H.push(ut)}_($,u({color:"#6d7072"})),_(H,u({color:"#c9a21d",r:.85})),c.push([k.x,k.y+4.6,k.z])}{let F=Pe[0]+.2,nt=ee(0),J=[],k=(G,Y,ut,ht,wt,Lt,kt)=>{let U=new Xe(Y,ut,ht);return U.translate(-wt,Lt,kt),U.rotateY(nt.h),U.translate(nt.x,nt.y,nt.z),G.push(U),U};for(let G of[1,-1])for(let Y of[-.45,.45])for(let ut of[-.45,.45])k(J,.11,9.4,.11,G*(F+1.5)+Y,4.4,ut);for(let G=0;G<9;G+=1)for(let Y of[1,-1])k(J,.95,.07,.07,Y*(F+1.5),G,.45),k(J,.95,.07,.07,Y*(F+1.5),G,-.45),k(J,.07,.07,.95,Y*(F+1.5)+.45,G+.5,0),k(J,.07,.07,.95,Y*(F+1.5)-.45,G+.5,0);for(let G of[7,9.2])for(let Y of[-.45,.45])k(J,F*2+4,.11,.11,0,G,Y);for(let G=-F;G<=F;G+=1.1)k(J,.07,2.2,.07,G,8.1,-.45),k(J,.07,2.2,.07,G,8.1,.45);_(J,u({color:"#33373a",r:.45,m:.7}));let st=Yn(qn(2048,192,(G,Y,ut)=>{G.fillStyle="#e7e5df",G.fillRect(0,0,Y,ut),G.fillStyle="#15171a";for(let ht=0;ht<3;ht++)for(let wt=0;wt<6;wt++)(wt+ht)%2&&(G.fillRect(wt*64,ht*64,64,64),G.fillRect(Y-384+wt*64,ht*64,64,64));G.font='900 150px "Barlow Condensed","Arial Narrow",sans-serif',G.textAlign="center",G.textBaseline="middle",G.fillText(Xt.name.toUpperCase(),Y/2,ut/2+8,1150)}));for(let G of[-.52,.52]){let Y=new qe(F*2+3,2.05);G<0&&Y.rotateY(Math.PI),Y.translate(0,8.1,G),Y.rotateY(nt.h),Y.translate(nt.x,nt.y,nt.z),_([Y],u({map:st,r:.7}))}let X=Yn(qn(512,64,G=>{for(let Y=0;Y<4;Y++)for(let ut=0;ut<32;ut++)G.fillStyle=(ut+Y)%2?"#d9d7d0":"#17181a",G.fillRect(ut*16,Y*16,16,16)})),$=new qe(F*2,2);$.rotateX(-Math.PI/2),$.rotateY(nt.h),$.translate(nt.x,nt.y+.03,nt.z);let H=u({map:X,r:.75});H.polygonOffset=!0,H.polygonOffsetFactor=-1,_([$],H,2)}return{g:e,lamps:l,reds:c,sky:y,barrels:h,th:n,parked:mt.parked,tick:F=>{for(let nt of o)nt(F)}}}var sy=["#7d3a2c","#345a78","#5d6b52","#8a7a4c","#6b6e70"],pp=(i,t)=>i({map:Yn(qn(512,256,(e,n,s)=>{e.fillStyle=sy[t%5],e.fillRect(0,0,n,s);for(let r=0;r<40;r++){let a=e.createLinearGradient(r*12.8,0,r*12.8+12.8,0);a.addColorStop(0,"rgba(0,0,0,.34)"),a.addColorStop(.3,"rgba(255,255,255,.12)"),a.addColorStop(.55,"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,.3)"),e.fillStyle=a,e.fillRect(r*12.8,10,12.8,s-20)}e.fillStyle="rgba(0,0,0,.4)",e.fillRect(0,0,n,8),e.fillRect(0,s-8,n,8),e.fillStyle="rgba(235,232,222,.7)",e.font='700 54px "Barlow Condensed","Arial Narrow",sans-serif',e.fillText(["ANKA L\u0130NE","POYRAZ","LODOS","MARTI","KARGO 9"][t%5],110,120);for(let r=0;r<170;r++)e.fillStyle=`rgba(${Zt()<.6?"74,38,18":"20,18,16"},${Ot(.08,.35)})`,e.fillRect(Zt()*n,Zt()*s,Ot(2,9),Ot(3,60))})),r:.72,m:.2});function vu(i,t,e=1){let{S:n,t:s,scene:r}=i;if(!t.length)return;let a=[],o=[];{let p=new Se(.07,.17,3.6,7);p.translate(0,1.8,0),a.push(p);for(let _=0;_<4;_++){let m=new Se(.03,.07,1.9,5);m.translate(0,.95,0),m.rotateZ(.55),m.rotateY(_*1.7),m.translate(0,2.9,0),a.push(m)}for(let _=0;_<17;_++){let m=_*2.4,g=_/16,v=3.1+g*3.3,M=1.65*Math.sin(Math.min(1,.28+g*.8)*Math.PI)**.8*(_%3?1:.35),y=2.5+Zt()*.9,A=new qe(y,y);A.rotateZ(Zt()*6),A.rotateX(Ot(-.9,.5)),A.rotateY(m+Ot(-.6,.6));let S=Math.cos(m)*M,x=Math.sin(m)*M;A.translate(S,v,x);let b=A.attributes.normal,C=A.attributes.position;for(let E=0;E<4;E++){let L=new B(C.getX(E),C.getY(E)-4.2,C.getZ(E)).normalize();b.setXYZ(E,L.x,L.y*.8+.3,L.z)}o.push(A)}}let l=n({map:s.yaprak,at:.45,side:xe,r:.85}),c=(p,_,m)=>{let g=new Gn(Xn(p.map(v=>v.index?v.toNonIndexed():v)),_,t.length);return g.castShadow=m&&i.q!=="orta",g.receiveShadow=!0,g.frustumCulled=!1,r.add(g),g},h=c(a,n({color:"#5b4a3a"}),!0),f=c(o,l,!0),u=new Ge,d=new zt;t.forEach((p,_)=>{u.position.set(p[0],p[1],p[2]),u.rotation.set(0,Zt()*6.3,0),u.scale.setScalar(Ot(.8,1.3)*e*(p[3]||1)),u.updateMatrix(),h.setMatrixAt(_,u.matrix),f.setMatrixAt(_,u.matrix),d.setHSL(Ot(.14,.24),Ot(.25,.5),Ot(.75,.95)).multiplyScalar(1.2),f.setColorAt(_,d)})}function yu(i){let t=[[],[],[],[],[],[]],e=[],n=[],s=[],r=[],a=[["#ffffff","#e6d2c4","#d9c0b2"],["#ffffff","#efe6d6","#ddd6c9"],["#ffffff","#cfd8dc","#e2d8c8"],["#ffffff","#e5ddd0","#cfd0cf"],["#ffffff","#f0d7b4","#e8c9b4","#d7dcc8","#f3e6cf"],["#ffffff","#d8d2c4","#c4ccd0"]],o=new zt,l=(f,u,d,p,_,m,g,v,M,y,A)=>{let S=Math.hypot(d[0]-u[0],d[1]-u[1]),x=[(d[1]-u[1])/S,0,-(d[0]-u[0])/S],b=Math.max(1,Math.round(S/m*8))/8,C=(_-p)/g,E=[];for(let D=0;D<4;D++)E.push(-x[0],0,-x[2]);let L=[];for(let D of[A,A,1,1])L.push(y.r*D,y.g*D,y.b*D);f.push(Fi([u[0],p,u[1],d[0],p,d[1],d[0],_,d[1],u[0],_,u[1]],[v,M,v+b,M,v+b,M+C,v,M+C],L,[0,1,2,0,2,3],E))};return{put:(f,u,d,p,_,m,g,v={})=>{let M=v.y===void 0?i.H(f,u):v.y,y=Math.cos(m),A=Math.sin(m),S=(P,O)=>[f+P*y+O*A,u-P*A+O*y],x=[S(-d/2,p/2),S(d/2,p/2),S(d/2,-p/2),S(-d/2,-p/2)],b=a[g];o.set(b[Zt()*b.length|0]).multiplyScalar(Ot(.86,1.05));let C=v.shop?4.6:0,E=(Zt()*8|0)/8,L=(Zt()*8|0)/8;_=g===5?_:Math.max(1,Math.round((_-C)/3.2))*3.2+C;for(let P=0;P<4;P++){let O=x[P],W=x[(P+1)%4];if(v.shop){l(e,O,W,M-3,M+C,48,C+3,E,-3/(C+3)*1.65,new zt(1,1,1),.9);let K=e[e.length-1],I=K.attributes.uv,q=Math.hypot(W[0]-O[0],W[1]-O[1]),z=Math.max(1,Math.round(q/6))/8,Z=-3/C;I.setXY(0,E,Z),I.setXY(1,E+z,Z),I.setXY(2,E+z,.995),I.setXY(3,E,.995)}l(t[g],O,W,M+C-(v.shop?0:3),M+_,25.6,25.6,E,L-(v.shop?0:3/25.6),o,v.shop?.85:.6)}let D=(P,O,W,K,I)=>{let q=new Xe(P,O,W);q.rotateY(m),q.translate(f,K,u),I.push(q)};if(v.roof){let P=new gs(.7071,1,4);return P.rotateY(Math.PI/4),P.scale(d+1.2,v.roof,p+1.2),P.rotateY(m),P.translate(f,M+_+v.roof/2,u),s.push(P),M+_}if(D(d+.7,.55,p+.7,M+_-.1,n),v.shop&&D(d+.5,.35,p+.5,M+C,n),D(d-.3,.2,p-.3,M+_+.1,r),v.rich){D(d+.08,.9,.3,M+_+.5,[]);for(let[P,O,W,K]of[[0,p/2-.15,d,.3],[0,-p/2+.15,d,.3],[d/2-.15,0,.3,p],[-d/2+.15,0,.3,p]]){let I=S(P,O),q=new Xe(W,1,K);q.rotateY(m),q.translate(I[0],M+_+.6,I[1]),n.push(q)}for(let P=0;P<3;P++){let O=S(Ot(-d*.3,d*.3),Ot(-p*.3,p*.3)),W=new Xe(Ot(1.5,4),Ot(1.2,3),Ot(1.5,3.5));W.rotateY(m),W.translate(O[0],M+_+1.2,O[1]),r.push(W)}}return M+_},flush:()=>{let{mesh:f,M:u,S:d,t:p}=i;if(t.forEach((_,m)=>f(_,u.facade("c"+m))),e.length){let _=i.std?u.facade("dukkan"):d({map:p.dukkan});i.std&&(_.normalMap=u.hi?p.dukkan_n:null),f(e,_)}f(n,d({map:p.beton,color:"#cfc6b6",r:.85})),f(r,d({color:"#77767a",r:.8})),f(s,d({color:"#a4583c",r:.85}))}}}function ry(i){let{side:t,inTun:e,H:n,mesh:s,S:r,adT:a,adUV:o,addBox:l}=i,{put:c,flush:h}=yu(i),f=[],u=(m,g,v,M,y)=>{let A=Math.cos(y),S=Math.sin(y);for(let[b,C]of[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]){let E=b*v/2,L=C*M/2;if(mn(m+E*A+L*S,g-E*S+L*A)<6)return!0}let x=Math.min(v,M)/2;return f.some(b=>{let C=Math.hypot(b[0]-m,b[1]-g);return C<(b[2]+Math.min(v,M))*.52||C<(Math.max(v,M)+b[3])*.36})};for(let m of[1,-1]){let g=6;for(;g<Fe-6;){let v=Ot(15,30),M=Ot(14,22),y=g+v/2;if(Xt.tunnel&&y>Xt.tunnel[0]-4-v/2&&y<Xt.tunnel[1]+4+v/2){g+=8;continue}let A=ai[en(y)],S=ee(y,t(y,m)+m*(6.9+M/2));if(u(S.x,S.z,v*.96,M,S.h+Math.PI/2*0))g+=9;else{let x=Zt()<.2?Ot(34,62):Ot(15,32),b=x>33?Zt()<.6?2:3:[0,1,0,1,3,4][Zt()*6|0],C=c(S.x,S.z,v-.6,M,x,S.h+Math.PI/2,b,{shop:1,rich:1});if(f.push([S.x,S.z,Math.min(v,M),Math.max(v,M)]),Zt()<.13&&x<30){let E=o(new qe(10,5),Zt()*8|0),L=ee(y,t(y,m)+m*6.6);E.rotateY(S.h+(m>0?1:-1)*Math.PI/2),E.translate(L.x,n(S.x,S.z)+11,L.z),i.bill=i.bill||[],i.bill.push(E)}g+=v+Ot(0,1.4)}}}for(let m=-690;m<=640;m+=30)for(let g=-540;g<=620;g+=30){let v=m+Ot(-6,6),M=g+Ot(-6,6),y=Ot(17,27),A=Ot(17,27),S=mn(v,M);if(u(v,M,y,A,0)||Zt()<.06)continue;let x=S<90?Ot(16,40):Ot(24,78)*(Zt()<.15?1.6:1);c(v,M,y,A,x,0,x>48?Zt()<.7?2:3:Zt()*5|0,{rich:S<90}),f.push([v,M,Math.min(y,A),Math.max(y,A)])}for(let m=0;m<70;m++){let g=m/70*6.283+Ot(-.03,.03),v=Ot(800,1080);c(Math.cos(g)*v*1.05,Math.sin(g)*v+30,Ot(36,64),Ot(36,64),Ot(60,190),Ot(0,1.5),Zt()<.6?2:3,{y:-2})}h(),i.bill&&s(i.bill,r({map:a,side:xe,r:.55}));let d=[];for(let m=9;m<Fe;m+=13.5)for(let g of[1,-1]){if(e(m)||Zt()<.25)continue;let v=ee(m+Ot(-2,2),t(m,g)+g*2.6);mn(v.x,v.z)>1.9&&d.push([v.x,v.y-.05,v.z,.92])}vu(i,d);for(let m=16;m<Fe;m+=7.2)for(let g of[1,-1]){if(i.q==="dusuk"||e(m)||Zt()<.45||Math.abs(ai[en(m)])>.02)continue;let v=ee(m,t(m,g)+g*4.85);mn(v.x,v.z)<3.7||i.parked.push([v.x,v.y-.02,v.z,v.h+(g>0?0:Math.PI),Zt()*8|0,Zt()*6|0])}let p=[],_=[];for(let m=24;m<Fe;m+=31)for(let g of[1,-1]){if(e(m))continue;let v=ee(m,t(m,g)+g*1.9);if(!(mn(v.x,v.z)<1.4))if(Zt()<.5){let M=new Se(.27,.24,.9,10);M.translate(v.x,v.y+.45,v.z),p.push(M)}else l(_,.45,.07,1.7,v.x,v.y+.46,v.z,v.h),l(p,.4,.44,.07,v.x+v.tx*.7,v.y+.22,v.z+v.tz*.7,v.h),l(p,.4,.44,.07,v.x-v.tx*.7,v.y+.22,v.z-v.tz*.7,v.h)}s(p,r({color:"#3a4442",r:.6,m:.4}),1),s(_,r({color:"#7a5a3c"}),1)}function ay(i){let{mesh:t,S:e,H:n,side:s,t:r,ticks:a,scene:o,addBox:l,th:c,reds:h,adT:f,adUV:u}=i,{put:d,flush:p}=yu(i),_=I=>Xt.bridges.some(q=>I>q[0]-6&&I<q[1]+6),m=new B(...c.sun[0]).normalize(),g=new Ae({uniforms:{t:{value:0},sd:{value:m},sk:{value:o.children[0].material.uniforms.t.value},fc:{value:new zt(c.fog)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t;uniform vec3 sd,fc;uniform sampler2D sk;varying vec3 w;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float wv(vec2 p){float a=0.,k=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){a+=k*ns(p+t*vec2(.35,.22)*(1.+float(i)*.4));p=r*p*1.9;k*=.52;}return a;}
  vec3 sky(vec3 n){return textureLod(sk,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,.005,1.))/3.14159265+.5),0.).rgb;}
  void main(){vec3 v=normalize(w-cameraPosition);float d=length(w-cameraPosition);float e=.6;vec2 p=w.xz*.21;float a=wv(p),b=wv(p+vec2(e*.21,0.)),c=wv(p+vec2(0.,e*.21));float s=1.5*exp(-d*.0022)+.22;vec3 n=normalize(vec3((a-b)*s,1.*e*.5,(a-c)*s));vec3 r=reflect(v,n);r.y=abs(r.y);float f=.02+.98*pow(1.-max(dot(-v,n),0.),5.);vec3 deep=mix(vec3(.008,.06,.095),vec3(.015,.16,.19),smoothstep(.35,.75,a));vec3 col=mix(deep,sky(r),f);col+=vec3(1.,.93,.8)*pow(max(dot(r,sd),0.),420.)*9.;float fo=smoothstep(.72,.86,a+.1*ns(w.xz*1.4));col=mix(col,vec3(.8),fo*.4*exp(-d*.004));col=mix(col,fc,1.-exp(-d*d*.00000055));gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),v=new de(new qe(4200,4200),g);v.rotation.x=-Math.PI/2,v.position.y=-2.4,o.add(v),a.push(I=>{g.uniforms.t.value=I});let M=[],y=[];{let I=0;for(let z=0;z<7;z++){let Z=new Se(.13-.006*z,.155-.006*z,1.25,9);Z.rotateZ(-.03*z),Z.translate(I,z*1.2+.6,0),I+=.035*z,M.push(Z)}let q=[I,8.35];for(let z=0;z<17;z++){let Z=z*2.4,lt=.55-.075*(z*.75),ft=[],vt=[],et=[],yt=6;for(let mt=0;mt<=yt;mt++){let F=mt/yt,nt=F*3.7,J=Math.sin(lt)*nt-F*F*2*(1+z*.03),k=.72;for(let st of[-1,0,1])ft.push(q[0]+Math.cos(Z)*nt*Math.cos(lt)-Math.sin(Z)*k*st,q[1]+J-Math.abs(st)*.22,Math.sin(Z)*nt*Math.cos(lt)+Math.cos(Z)*k*st),vt.push(F*.985+.01,.5+st*.49);if(mt<yt)for(let st of[0,1]){let X=mt*3+st;et.push(X,X+1,X+3,X+1,X+4,X+3)}}let Mt=Fi(ft,vt,null,et);Mt.computeVertexNormals();let Pt=Mt.attributes.normal;for(let mt=0;mt<Pt.count;mt++)Pt.setY(mt,Math.abs(Pt.getY(mt))+.4);y.push(Mt)}}let A=[];for(let I=12;I<Fe&&A.length<230;I+=Ot(6,13)){if(_(I))continue;let q=Zt()<.6?-1:1,z=ee(I,s(I,q)+q*Ot(2.6,9));if(mn(z.x,z.z)<2)continue;let Z=n(z.x,z.z);Z<-.5||A.push([z.x,Z-.1,z.z])}let S=(I,q)=>{let z=new Gn(Xn(I.map(Z=>Z.index?Z.toNonIndexed():Z)),q,A.length);return z.castShadow=i.q!=="orta",z.receiveShadow=!0,z.frustumCulled=!1,o.add(z),z},x=S(M,e({color:"#8d7a62",r:.95})),b=S(y,e({map:r.palmiye,at:.4,side:xe,r:.7})),C=new Ge;A.forEach((I,q)=>{C.position.set(...I),C.rotation.set(Ot(-.07,.07),Zt()*6.3,Ot(-.07,.07)),C.scale.setScalar(Ot(.8,1.25)),C.updateMatrix(),x.setMatrixAt(q,C.matrix),b.setMatrixAt(q,C.matrix)});let E=[];for(let I=0;I<5200&&E.length<430;I++){let q=Zt()*Fe;if(_(q))continue;let z=ee(q,L(q)+Ot(3,85)),Z=n(z.x,z.z);mn(z.x,z.z)<3.2||Z<1.5||Z>58||E.push([z.x,Z-1.2,z.z,Ot(.55,1.15)])}function L(I){return s(I,1)}vu(i,E,.95);let D=[],P=0;for(let I=0;I<4200&&P<165;I++){let q=Zt()*Fe;if(_(q))continue;let z=ee(q,s(q,1)+Ot(13,88)),Z=Ot(8,14),lt=Ot(8,12);if(mn(z.x,z.z)<11||D.some(vt=>Math.hypot(vt[0]-z.x,vt[1]-z.z)<13))continue;let ft=n(z.x,z.z);ft>50||(P++,D.push([z.x,z.z]),d(z.x,z.z,Z,lt,Zt()<.6?6.4:9.6,z.h+Math.PI/2+Ot(-.2,.2),4,Zt()<.72?{y:ft-1.2,roof:Ot(1.8,2.8)}:{y:ft-1.2,rich:1}))}p();let O=[],W=[],K=[];for(let I of Xt.bridges){for(let Z=I[0]+10;Z<I[1];Z+=34){let lt=ee(Z,0),ft=Pe[en(Z)];l(O,ft*1.7,1.6,2.6,lt.x,lt.y-1.5,lt.z,lt.h,5);for(let vt of[-.55,.55]){let et=ee(Z,vt*ft);l(O,2.2,et.y+11,2.2,et.x,(et.y-11)/2-1.6,et.z,et.h,5)}}let q=I[0]+(I[1]-I[0])*.24,z=I[0]+(I[1]-I[0])*.76;for(let Z of[q,z]){for(let ft of[-1,1]){let vt=ee(Z,ft*(Pe[en(Z)]+1.9));l(W,1.5,41,2,vt.x,vt.y+9,vt.z,vt.h),h.push([vt.x,vt.y+30,vt.z])}let lt=ee(Z,0);for(let ft of[11.5,27])l(W,Pe[en(Z)]*2+4.6,1.5,1.5,lt.x,lt.y+ft,lt.z,lt.h)}for(let Z of[-1,1])for(let lt=I[0];lt<I[1];lt+=6){let ft=k=>k<q?1.5+27.5*Math.pow(Math.max(0,k-I[0])/(q-I[0]),1.4):k>z?1.5+27.5*Math.pow(Math.max(0,I[1]-k)/(I[1]-z),1.4):4+25*Math.pow(Math.abs(k-(q+z)/2)/((z-q)/2),2),vt=ee(lt,Z*(Pe[en(lt)]+1.9)),et=ee(lt+6,Z*(Pe[en(lt+6)]+1.9)),yt=vt.y+ft(lt),Mt=et.y+ft(lt+6),Pt=et.x-vt.x,mt=Mt-yt,F=et.z-vt.z,nt=Math.hypot(Pt,mt,F),J=new Se(.16,.16,nt,7);J.rotateX(Math.PI/2),J.rotateX(-Math.asin(mt/nt)),J.rotateY(Math.atan2(Pt,F)),J.translate((vt.x+et.x)/2,(yt+Mt)/2,(vt.z+et.z)/2),K.push(J),l(K,.07,ft(lt)-1,.07,vt.x,vt.y+ft(lt)/2+.5,vt.z)}}t(O,e({map:r.beton,color:"#c7bfb2"})),t(W,e({color:"#8a4a3c",r:.55,m:.25})),t(K,e({color:"#7d5247",r:.5,m:.4}));{let z=[],Z=[],lt=new Se(2.3,3.6,30,24);lt.translate(-640,13,-330),z.push(lt);for(let Mt of[7,18]){let Pt=new Se(3.4-Mt*.043,3.52-Mt*.043,4.2,24);Pt.translate(-640,Mt,-330),Z.push(Pt)}let ft=new gs(2.8,3,20);ft.translate(-640,32.4,-330),Z.push(ft),t(z,e({color:"#efeae0"})),t(Z,e({color:"#a5382b"}));let vt=[];for(let Mt=0;Mt<34;Mt++){let Pt=Zt()*Fe,mt=Mt<6?{x:-640+Ot(-14,14),z:-330+Ot(-10,10)}:ee(Pt,-(Oi(en(Pt),-1)+Ot(26,60))),F=new sa(Ot(3,9),2),nt=F.attributes.position;for(let J=0;J<nt.count;J++){let k=1+.45*(Math.sin(nt.getX(J)*1.3+Mt)*Math.cos(nt.getZ(J)*1.1+nt.getY(J)*.9));nt.setXYZ(J,nt.getX(J)*k,nt.getY(J)*k*.6,nt.getZ(J)*k)}F.computeVertexNormals(),F.translate(mt.x,-2.6,mt.z),!(mn(mt.x,mt.z)<14)&&vt.push(F)}t(vt,e({map:r.kaya,color:"#b9aa98"}));let et=[],yt=[];for(let[Mt,Pt]of[[-120,-400],[90,-440],[-330,-420],[560,-120],[600,120],[-690,60],[330,-410],[-560,-370]]){let mt=Fi([Mt,1,Pt,Mt,13,Pt,Mt+5,2,Pt+1.5,Mt-.3,1.5,Pt,Mt-.3,10,Pt,Mt-4,1.8,Pt-.8],null,null,[0,1,2,3,5,4]);mt.computeVertexNormals(),et.push(mt);let F=new Se(1.1,.3,8,8);F.rotateZ(Math.PI/2),F.scale(1,.8,1),F.translate(Mt+.5,-1.7,Pt),yt.push(F)}t(et,e({color:"#f2ede2",side:xe})),t(yt,e({color:"#e4e4e0",r:.4}))}for(let I=70;I<Fe;I+=9){if(_(I)||Zt()<.8)continue;let q=ee(I,s(I,1)+3.1);mn(q.x,q.z)<2.4||i.parked.push([q.x,n(q.x,q.z)+.25,q.z,q.h,Zt()*8|0,Zt()*6|0])}}var cc=[];function oy(i){let{mesh:t,S:e,H:n,side:s,t:r,scene:a,addBox:o,lamps:l,reds:c,M:h,std:f}=i,{put:u,flush:d}=yu(i),p=[],_=(C,E,L)=>mn(C,E)>L&&!p.some(D=>Math.hypot(D[0]-C,D[1]-E)<D[2]+L*.8),m=[],g=[],v=[],M=[],y=[],A=[];for(let C=0;C<2600&&p.length<74;C++){let E=Ot(-660,540),L=Ot(-490,580),D=Ot(30,64),P=Ot(24,42),O=Ot(11,22),W=Math.hypot(D,P)/2;if(!_(E,L,W+3.5))continue;p.push([E,L,W]);let K=Zt()<.25,I=n(E,L);if(u(E,L,D,P,O,0,K?0:5,{rich:1}),!K&&Zt()<.55){let q=Math.floor(D/8);for(let z=0;z<q;z++){let Z=-D/2+z*D/q,lt=Z+D/q;m.push(Fi([Z,O,-P/2,lt,O,-P/2,Z,O+3.6,-P/2,Z,O,P/2,lt,O,P/2,Z,O+3.6,P/2].map((ft,vt)=>ft+[E,I,L][vt%3]),null,null,[0,2,1,3,4,5,2,5,1,1,5,4,0,3,2,2,3,5]))}}if(Zt()<.34){let q=E+Ot(-D*.3,D*.3),z=L+Ot(-P*.3,P*.3),Z=Ot(36,64),lt=new Se(1.5,2.6,Z,20,1),ft=lt.attributes.uv;for(let vt=0;vt<ft.count;vt++)ft.setXY(vt,ft.getX(vt)*3,ft.getY(vt)*Z/6);lt.translate(q,Z/2,z),g.push(lt);for(let vt of[.965,.86]){let et=new Se(1.62+(1-vt)*1.1,1.68+(1-vt)*1.1,2.2,20,1,!0);et.translate(q,Z*vt,z),v.push(et)}c.push([q,Z+1.2,z]),cc.push([q,Z,z])}}d();for(let C=0;C<900&&M.length<54;C++){let E=Ot(-560,440),L=Ot(-400,480),D=Ot(4.5,9);if(!_(E,L,D+3.5))continue;p.push([E,L,D]);let P=n(E,L);if(Zt()<.3){let O=new Ki(D,26,18);O.translate(E,P+D+2.4,L),M.push(O);for(let W=0;W<7;W++){let K=W/7*6.283,I=new Se(.22,.22,D+2,7);I.translate(E+Math.cos(K)*D*.86,P+D/2,L+Math.sin(K)*D*.86),A.push(I)}}else{let O=Ot(8,15),W=new Se(D,D,O,30);W.translate(E,P+O/2-.5,L),M.push(W);let K=new gs(D*1.01,D*.22,30);K.translate(E,P+O-.5+D*.11,L),M.push(K)}}t(m.map(C=>(C=C.toNonIndexed(),C.computeVertexNormals(),C)),e({color:"#7b7f80",r:.6,m:.35,side:xe})),t(g,e({map:r.beton,color:"#b4a79a"})),t(v,e({color:"#9c3b2e",side:xe})),t(M,e({color:"#b9b8b0",r:.48,m:.35}));let S=[[],[],[],[],[]];for(let C=10;C<Fe;C+=8.3){let E=Math.floor(C/84)%2?1:-1;if(Math.floor(C/42)%4===3)continue;let L=ee(C,s(C,E)+E*3.4);if(mn(L.x,L.z)<2)continue;let D=1+(Zt()*3|0);for(let P=0;P<D;P++){let O=new Xe(2.7,2.65,7.7);O.rotateY(L.h+Ot(-.012,.012)),O.translate(L.x,L.y+1.3+P*2.68,L.z),S[Zt()*5|0].push(O)}}S.forEach((C,E)=>t(C,pp(e,E)));for(let C of[60,430,740,1010,1330,1560,1860,2040]){let E=en(C),L=Oi(E,1)+2,D=Oi(E,-1)+2,P=ee(C,(L-D)/2),O=L+D;[[.34,7.4],[.24,8.1],[.42,8.9]].forEach(([W,K],I)=>{let q=new Se(W,W,O+9,12);q.rotateZ(Math.PI/2),q.rotateY(P.h),q.translate(P.x+P.tx*(I-1)*.9,P.y+K,P.z+P.tz*(I-1)*.9),y.push(q)});for(let W of[L,-D])for(let K of[-.8,.8]){let I=ee(C+K,W);o(A,.28,10,.28,I.x,I.y+4.4,I.z,P.h)}for(let W of[6.95,8.4])for(let K of[-.8,.8]){let I=ee(C+K,(L-D)/2);o(A,O,.24,.2,I.x,P.y+W,I.z,P.h)}}let x=[];for(let C of[250,1230,1800]){let E=en(C),L=Oi(E,1)+7,D=Oi(E,-1)+7,P=ee(C,(L-D)/2);for(let W of[L,-D])for(let K of[-5,5]){let I=ee(C+K,W);o(x,.9,26,.9,I.x,I.y+11,I.z,P.h)}for(let W of[-5,5]){let K=ee(C+W,(L-D)/2);o(x,L+D+24,1.8,1,K.x,P.y+24.6,K.z,P.h);for(let I=-6;I<=6;I++){let q=ee(C+W,(L-D)/2+I*(L+D)/13);o(x,.2,1.6,.2,q.x,P.y+26.2,q.z,P.h)}o(x,L+D+24,.2,.2,K.x,P.y+27,K.z,P.h)}let O=ee(C,3);o(A,4,2.4,7,O.x,P.y+22.6,O.z,P.h),o(A,.1,9,.1,O.x,P.y+16.5,O.z),c.push([P.x,P.y+28,P.z])}t(y,e({color:"#a59d8b",r:.42,m:.6})),t(A,e({color:"#5e6466",r:.55,m:.5})),t(x,e({color:"#b8842a",r:.6,m:.2}));let b=[];for(let C=0;C<900&&b.length<90;C++){let E=Ot(-560,440),L=Ot(-400,480);mn(E,L)>9&&!p.some(D=>Math.hypot(D[0]-E,D[1]-L)<D[2]+2)&&b.push([E,n(E,L)-.1,L,Ot(.8,1.4)])}vu(i,b)}var En=(i,t,e,n,s,r,a=0,o=0,l=0)=>{let c=new Xe(i,t,e);return a&&c.rotateX(a),o&&c.rotateY(o),l&&c.rotateZ(l),c.translate(n,s,r),c},xr=(i,t,e,n,s,r="x",a=14)=>{let o=new Se(i,i,t,a);return r==="x"&&o.rotateZ(Math.PI/2),r==="z"&&o.rotateX(Math.PI/2),o.translate(e,n,s),o},Ua=(i,t,e,n,s,r=.12,a=.035)=>{let o=new tr;for(let c=0;c<=18;c++){let h=c/18*Math.PI*2,f=(1+Math.cos(h))/2,u=f*t,d=Math.sin(h)*a*(1.1-f*.75)*(1+f*.2)+Math.sin(f*Math.PI)*a*.9;c?o.lineTo(u,d):o.moveTo(u,d)}let l=new ia(o,{depth:i,bevelEnabled:!1,curveSegments:1});return l.rotateY(-Math.PI/2),l.translate(i/2,0,-t/2),l.rotateX(r),l.translate(e,n,s),l},Zn=(i,t,e)=>(e=(e-i)/(t-i),e=e<0?0:e>1?1:e,e*e*(3-2*e)),_r=1.49,vr=-1.31,mp=.385,ly={kor:{sx:.9,roof:1.12,hood:0,nose:.92,tail:1,lf:0,lr:0,ride:0,wr:.36,cab:0,sp:"kuyruk"},boz:{sx:.93,roof:1.3,hood:.1,nose:.95,tail:1.12,lf:.3,lr:-.06,ride:.03,wr:.37,cab:-.2,sp:"dudak"},kale:{sx:.92,roof:1.72,hood:.21,nose:.72,tail:.86,lf:.02,lr:-.04,ride:.16,wr:.415,cab:-.04,sp:"raf"},sim:{sx:.95,roof:.96,hood:-.03,nose:1.02,tail:1.04,lf:.04,lr:0,ride:-.02,wr:.36,cab:.04,sp:"kanat"},cita:{sx:.86,roof:1.5,hood:.06,nose:.74,tail:.72,lf:-.2,lr:.12,ride:.03,wr:.345,cab:-.12,sp:"cati"},tul:{sx:.89,roof:1.18,hood:.05,nose:1.14,tail:.98,lf:.42,lr:0,ride:0,wr:.365,cab:-.3,sp:"yok"},bal:{sx:1,roof:1.7,hood:.27,nose:.72,tail:1.05,lf:.12,lr:-.16,ride:.2,wr:.455,cab:.06,sp:"zirh"},met:{sx:.93,roof:.86,hood:-.08,nose:1.12,tail:1.16,lf:.16,lr:-.04,ride:-.03,wr:.35,cab:.12,sp:"lmp"}};function cy(i){let t=i.wr/mp;return(e,n,s)=>{for(let a of[_r,vr]){let o=n-mp,l=s-a,c=Math.hypot(o,l);if(c<.85&&Math.abs(e)>.5){let h=(1-Zn(.46,.85,c))*Zn(.5,.72,Math.abs(e)),f=(t-1)*.42*h/(c||1);n+=o*f,s+=l*f}}n>.8&&(s+=i.cab*Math.min(1,(n-.8)/.3)*Zn(1.75,1.1,s)*Zn(-1.75,-1.1,s)),n>.84&&(n=.84+(n-.84)*(1+(i.roof-1)*Zn(1.95,1.2,s)*Zn(-1.9,-1,s))),n+=i.hood*Zn(.5,.74,n)*Zn(.75,1.4,s)*(1-.45*Zn(1.75,2.4,s));let r=s;return s>_r&&(r=_r+(s-_r)*i.nose),s<vr&&(r=vr+(s-vr)*i.tail),r+=i.lf*Zn(.35,1.15,s)+i.lr*Zn(-.3,-.95,s),[e*i.sx,n+i.ride*Zn(.02,.22,n),r]}}var Mu={};function bu(i){if(Mu[i])return Mu[i];let t=ly[i],e=cy(t),n={wr:t.wr,wb:[_r+t.lf,vr+t.lr],tr:[],lod:[]},s=(v,M)=>{let y=v.p.length/3,A=new Float32Array(y*3),S=new Float32Array(y*3),x=.004;for(let C=0;C<y;C++){let E=v.p[C*3],L=v.p[C*3+1],D=v.p[C*3+2],P=e(E,L,D),O=e(E+x,L,D),W=e(E,L+x,D),K=e(E,L,D+x);A.set(P,C*3);let I=[O[0]-P[0],O[1]-P[1],O[2]-P[2],W[0]-P[0],W[1]-P[1],W[2]-P[2],K[0]-P[0],K[1]-P[1],K[2]-P[2]],q=v.n[C*3],z=v.n[C*3+1],Z=v.n[C*3+2],lt=(I[4]*I[8]-I[5]*I[7])*q+(I[7]*I[2]-I[8]*I[1])*z+(I[1]*I[5]-I[2]*I[4])*Z,ft=(I[5]*I[6]-I[3]*I[8])*q+(I[8]*I[0]-I[6]*I[2])*z+(I[2]*I[3]-I[0]*I[5])*Z,vt=(I[3]*I[7]-I[4]*I[6])*q+(I[6]*I[1]-I[7]*I[0])*z+(I[0]*I[4]-I[1]*I[3])*Z,et=Math.hypot(lt,ft,vt)||1;S[C*3]=lt/et,S[C*3+1]=ft/et,S[C*3+2]=vt/et}let b=new Te;return b.setAttribute("position",new De(A,3)),b.setAttribute("normal",new De(S,3)),M&&b.setAttribute("color",new De(v.c,3)),b.setIndex(new De(v.i,1)),b},r=(v,M)=>{v=(v.index,v);let y=v.attributes.position.count,A=new Float32Array(y*3);for(let S=0;S<y;S++)A.set(M,S*3);return v.setAttribute("color",new De(A,3)),v.deleteAttribute("uv"),v},a=[.02,.02,.023],o=[],l=[],c=e(0,1.14,-.1),h=e(0,.95,-1.7),f=e(0,.78,1.7),u=e(0,.5,-1.93)[2],d=e(0,.4,2.4)[2],p=1.1*t.sx,_=t.ride;if(t.sp==="kuyruk"&&l.push(Ua(1.5,.3,0,h[1]+.1,u+.12,-.2,.03)),t.sp==="dudak"&&(l.push(Ua(1.75,.24,0,h[1]+.07,u+.1,-.1,.04)),l.push(En(.5,.08,.5,0,f[1]+.02,f[2]+.12,.07)),o.push(En(.42,.05,.03,0,f[1]+.02,f[2]+.375))),t.sp==="kanat"){o.push(Ua(1.86,.36,0,h[1]+.34,u+.1,-.14,.035));for(let v of[1,-1])o.push(En(.03,.34,.18,v*.52,h[1]+.16,u+.16,.2),En(.02,.2,.42,v*.94,h[1]+.33,u+.1))}if(t.sp==="cati"&&l.push(Ua(1.25,.34,0,e(0,1.12,-.7)[1]+.03,e(0,1.12,-.7)[2]-.12,-.12,.03)),t.sp==="raf"||t.sp==="zirh"){let v=c[1]+.07,M=c[2];for(let y of[1,-1])o.push(xr(.022,1.5,y*.56,v,M,"z"));for(let y=-2;y<=2;y++)o.push(xr(.018,1.12,0,v,M+y*.32));o.push(En(1.1,.1,.1,0,v+.05,M+.78)),o.push(xr(.04,1.7,0,.62+_,d+.06),xr(.04,1.5,0,.36+_,d+.05));for(let y of[.5,-.5])o.push(xr(.035,.5,y,.5+_,d+.06,"y"));o.push(En(1.9,.06,.3,0,.2+_,d-.12))}if(t.sp==="zirh")for(let v of[1,-1])o.push(En(.05,.34,1.3,v*(p+.01),.48+_,.1),En(.12,.05,1.5,v*(p+.04),.2+_,.1));if(t.sp==="lmp"){o.push(Ua(1.98,.42,0,h[1]+.3,u+.02,-.1,.04));for(let v of[1,-1])o.push(En(.025,.5,.55,v*1,h[1]+.12,u+.04));l.push(En(.03,.4,1.25,0,h[1]+.16,u+.72,.05)),o.push(En(1.9,.03,.34,0,.1,d-.1))}o.push(En(1*t.sx,.13,.05,0,.56+_*.9,u+0),En(.44,.11,.02,0,.55+_*.9,u-.03));for(let v of[.46,-.46])o.push(xr(.05,.14,v,.3+_,u-.01,"z"));let m=v=>Xn(v.map(M=>(M=M.index?M.toNonIndexed():M,M.deleteAttribute("uv"),M))),g=[1,-1].map(v=>En(.34*t.sx,.045,.03,v*.72*t.sx,.6+_*.9,e(.72,.6,-1.88)[2]-.02,0,v*.16));for(let v of[0,1,2]){let M=_n.car,y={};for(let A of["paint","trim","glass","dark","hl","tl"]){let S=M[A][v]||M[A][1];y[A]=s(S,A==="dark"||A==="trim")}if(y.tl=Xn([y.tl.toNonIndexed(),...g.map(A=>(A=A.toNonIndexed(),A.deleteAttribute("uv"),A))]),v===0){let A=[y.dark,...["wip","sig","chrome"].map(S=>s(M[S][0],1))];o.length&&A.push(r(m(o),a)),y.dark=Xn(A.map(S=>S.toNonIndexed()))}else o.length&&v<2&&(y.dark=Xn([y.dark.toNonIndexed(),r(m(o),a)]));l.length&&(y.paint=Xn([y.paint.toNonIndexed(),(()=>{let A=m(l);return A.deleteAttribute("uv"),A})()])),n.lod[v]=y}for(let v of[_r,vr]){let M=0;for(let y of[_n.car.paint[0],_n.car.trim[0]])for(let A=0;A<y.p.length;A+=3)Math.abs(y.p[A+2]-v)<.5&&y.p[A+1]>.5&&y.p[A+1]<.85&&(M=Math.max(M,y.p[A]));n.tr.push(M*t.sx-.3*t.wr*.95-.02)}return n.hood=[0,Math.max(e(0,.8,1.5)[1],.8)+.3,e(0,.8,1.42)[2]],n.eye=[0,e(0,1.02,.42)[1]-.02,e(0,1,.42)[2]],n.front=[0,.62+_,d+.12],n.top=c[1],n.back=[u,h[1]-.06],n.fr=[d,.62+_+t.hood*.6],Mu[i]=n}function Su(){let i=[[.72,.31],[.93,.31],[.985,.25],[1,.18],[1,-.18],[.985,-.25],[.93,-.31],[.72,-.31],[.66,-.2],[.66,.2],[.72,.31]].map(([r,a])=>new dt(r,a)),t=new ra(i,30);t.rotateZ(Math.PI/2),t.computeVertexNormals();let e=r=>Xn(r.map(a=>{let o=a.index?a.toNonIndexed():a;return o.deleteAttribute("uv"),o})),n=r=>{let a=new Te;return a.setAttribute("position",new De(r.p.slice(),3)),a.setAttribute("normal",new De(r.n.slice(),3)),a.setIndex(new De(r.i,1)),a},s=[0,1,2,3].map(r=>{let a=[];for(let l of[1,-1]){if(r===0){for(let u of["rim","rim2"]){let d=n(_n.car[u][0]);d.scale(.88,.88,.88),l<0&&d.rotateY(Math.PI),a.push(d)}continue}let c=new aa(.68,.035,8,30);c.rotateY(Math.PI/2),c.translate(l*.29,0,0),a.push(c);let h=(u,d,p,_=.27,m=.6)=>{let g=new Xe(.07,d,u,1,1,1),v=g.attributes.position;for(let M=0;M<v.count;M++)v.getY(M)>0&&(v.setZ(M,v.getZ(M)*m),v.setX(M,v.getX(M)+.02));g.computeVertexNormals(),g.translate(l*_,d/2+.06,0),g.rotateX(p),a.push(g)};if(r===1)for(let u=0;u<10;u++)for(let d of[-.07,.07])h(.05,.62,u*Math.PI/5+d);if(r===2){let u=new Se(.66,.6,.06,30);u.rotateZ(l*-Math.PI/2),u.translate(l*.26,0,0),a.push(u);for(let d=0;d<9;d++){let p=new Xe(.05,.2,.045);p.translate(l*.29,.46,0),p.rotateX(d*Math.PI*2/9),a.push(p)}}if(r===3)for(let u=0;u<5;u++)h(.34,.62,u*Math.PI*.4,.26,.4);let f=new Se(.12,.15,.09,14);f.rotateZ(l*-Math.PI/2),f.translate(l*.29,0,0),a.push(f)}let o=new Se(.5,.5,.1,24);return o.rotateZ(Math.PI/2),a.push(o),e(a)});return{tire:t,rims:s}}function hc(i,t,e){let n={uK:{value:e||0},uD:{value:0},uC:{value:new zt},uH:{value:0},uT:{value:0}},s=new zt(t),r=s.r*.3+s.g*.6+s.b*.1;n.uC.value.set(r>.3?"#14161b":"#dfe2e6");let a={color:s},o=i==="yuksek"?new oa({...a,roughness:.42,metalness:.55,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1}):i==="orta"?new Tn({...a,roughness:.24,metalness:.45,envMapIntensity:1.05}):new ni(a),l=i!=="dusuk";return o.onBeforeCompile=c=>{Object.assign(c.uniforms,n),c.vertexShader=`varying vec3 vP;uniform float uD;
`+c.vertexShader.replace("#include <begin_vertex>","vec3 transformed=vec3(position);vP=position;float dn=sin(position.x*7.+position.z*5.3)*sin(position.y*9.+position.z*3.1);transformed-=normal*max(0.,dn)*uD*.13;"),c.fragmentShader=`varying vec3 vP;uniform float uK,uD,uH,uT;uniform vec3 uC;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float k=0.;float ax=abs(vP.x);if(uK>.5&&uK<1.5)k=step(.1,ax)*step(ax,.3);else if(uK<2.5&&uK>1.5)k=step(vP.y,.6);else if(uK<3.5&&uK>2.5)k=step(.0,sin((vP.z*1.+vP.y*1.6)*3.4))*step(vP.z,.6)*step(-1.7,vP.z);else if(uK<4.5&&uK>3.5){vec2 h=vec2(vP.z,vP.y+vP.x*.8)*7.;h.x+=.5*mod(floor(h.y),2.);vec2 f=abs(fract(h)-.5);k=step(max(f.x,f.y),.36)*smoothstep(.9,-1.2,vP.z);}else if(uK>4.5)k=step(.52,nn(vec2(vP.z*2.2+vP.x,vP.y*9.+vP.z*4.)))*step(vP.z,1.1);
  diffuseColor.rgb=mix(diffuseColor.rgb,uC,k);float sc=nn(vP.zy*5.+vP.x*3.)*.6+nn(vP.zy*17.)*.4;float dmg=smoothstep(1.-uD*.85,1.12-uD*.7,sc)*step(.02,uD);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.028,.026),dmg);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.85,dmg);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.35,.6,.8)*uH*(smoothstep(.16,0.,abs(vP.z-3.+uT*6.))*1.5+.05);`)},o.customProgramCacheKey=()=>"boya3"+i,o.u=n,o}function wu(i){let t=n=>i==="dusuk"?new ni({color:n.color,vertexColors:!!n.vertexColors}):new Tn(n),e=i==="yuksek";return{trim:t({color:"#0b0c0e",roughness:.32,metalness:.35}),dark:t({color:"#ffffff",vertexColors:!0,roughness:.68,metalness:.15}),glass:e?new Tn({color:"#0a0e11",roughness:.03,metalness:0,transparent:!0,opacity:.62,envMapIntensity:1.5,side:xe}):t({color:"#0b1014",roughness:.05,metalness:.6}),rim:t({color:"#8b9097",roughness:.28,metalness:.9}),tire:t({color:"#141414",roughness:.93,metalness:0}),hl:new rn({color:"#dfe9f2"})}}var hy={gudum(i){i.beginPath(),i.arc(.12,-.12,.36,0,7),i.fill(),i.lineWidth=.13,i.beginPath(),i.arc(.12,-.12,.62,2,3.9),i.stroke(),i.beginPath(),i.moveTo(-.38,.3),i.lineTo(-.78,.72),i.moveTo(-.1,.48),i.lineTo(-.36,.8),i.moveTo(-.58,.02),i.lineTo(-.84,.26),i.stroke()},dalga(i){i.lineWidth=.15;for(let t of[.3,.56,.82])i.beginPath(),i.arc(0,0,t,-.75,.75),i.stroke(),i.beginPath(),i.arc(0,0,t,Math.PI-.75,Math.PI+.75),i.stroke();i.beginPath(),i.arc(0,0,.13,0,7),i.fill()},atis(i){for(let t of[-.52,0,.52])i.beginPath(),i.moveTo(t,-.78+Math.abs(t)*.5),i.lineTo(t+.19,-.2+Math.abs(t)*.5),i.lineTo(t+.11,.5),i.lineTo(t-.11,.5),i.lineTo(t-.19,-.2+Math.abs(t)*.5),i.fill()},simsek(i){i.beginPath(),i.moveTo(.2,-.86),i.lineTo(-.5,.12),i.lineTo(-.06,.12),i.lineTo(-.24,.86),i.lineTo(.52,-.2),i.lineTo(.06,-.2),i.closePath(),i.fill()},mayin(i){i.beginPath(),i.arc(0,0,.4,0,7),i.fill(),i.lineWidth=.15;for(let t=0;t<8;t++){let e=t*Math.PI/4+.39;i.beginPath(),i.moveTo(Math.cos(e)*.4,Math.sin(e)*.4),i.lineTo(Math.cos(e)*.78,Math.sin(e)*.78),i.stroke()}},nitro(i){i.lineWidth=.2,i.lineJoin="miter";for(let t of[-.5,0,.5])i.beginPath(),i.moveTo(-.56,t+.32),i.lineTo(0,t-.14),i.lineTo(.56,t+.32),i.stroke()},kalkan(i){i.lineWidth=.15,i.beginPath(),i.moveTo(0,-.8),i.lineTo(.66,-.52),i.quadraticCurveTo(.66,.42,0,.84),i.quadraticCurveTo(-.66,.42,-.66,-.52),i.closePath(),i.stroke(),i.beginPath(),i.moveTo(0,-.5),i.lineTo(.36,-.34),i.quadraticCurveTo(.36,.24,0,.5),i.closePath(),i.fill()},tamir(i){i.beginPath(),i.rect(-.2,-.72,.4,1.44),i.rect(-.72,-.2,1.44,.4),i.fill()}};function Au(i,t,e,n,s,r){i.save(),i.translate(e,n),i.scale(s,s),i.fillStyle=i.strokeStyle=r,i.lineCap="butt",hy[t](i),i.restore()}var Tu={};function Eu(i){if(!Tu[i]){let t=document.createElement("canvas");t.width=t.height=96,Au(t.getContext("2d"),i,48,48,42,gn[i].col),Tu[i]=t.toDataURL()}return Tu[i]}var Bi=i=>new zt(i),uy=(i,t,e)=>i+(t-i)*e,pt=(i,t)=>i+Math.random()*(t-i),fy=Bi("#000"),Fn={};for(let i of pr)Fn[i]=Bi(gn[i].col);var Cu=class{constructor(t,e){this.n=e;let n=new da,s=new qe(1,1);n.index=s.index,n.setAttribute("position",s.attributes.position),n.setAttribute("uv",s.attributes.uv);let r=o=>{let l=new Yi(new Float32Array(e*o),o);return l.setUsage(Ta),l};this.p=r(4),this.c=r(4),this.k=r(3),n.setAttribute("ip",this.p),n.setAttribute("ic",this.c),n.setAttribute("ik",this.k);let a=new Ae({uniforms:{t:{value:t},me:{value:-1}},transparent:!0,depthWrite:!1,blending:rl,blendSrc:al,blendDst:ma,vertexShader:"uniform float me;attribute vec4 ip,ic;attribute vec3 ik;varying vec2 u;varying vec4 c;void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);m.xy+=mat2(o,s,-s,o)*position.xy*ip.w;gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.5,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}float i=ik.x;if(ik.z>=0.?abs(ik.z-me)>.5:(ik.z<-1.5&&abs(-ik.z-2.-me)<.5))gl_Position=vec4(9.,9.,9.,1.);u=(vec2(mod(i,8.),3.-floor(i/8.))+uv*.96+.02)/vec2(8.,4.);float f=exp(-pow(max(0.,-m.z)*.0028,2.));c=vec4(ic.rgb*f,ic.a*f);}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec4 c;void main(){vec4 a=texture2D(t,u);gl_FragColor=vec4(c.rgb*a.a,a.a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.m=new de(n,a),this.m.frustumCulled=!1,this.m.renderOrder=20,this.g=n,this.i=0}begin(){this.i=0}add(t,e,n,s,r,a,o,l,c,h,f=-1){let u=this.i;if(u>=this.n)return;this.i++;let d=this.p.array,p=this.c.array,_=u*4;d[_]=t,d[_+1]=e,d[_+2]=n,d[_+3]=s,p[_]=r,p[_+1]=a,p[_+2]=o,p[_+3]=l;let m=this.k.array;m[u*3]=c,m[u*3+1]=h||0,m[u*3+2]=f}end(){this.g.instanceCount=this.i;for(let t of[this.p,this.c,this.k])t.clearUpdateRanges(),t.addUpdateRange(0,this.i*t.itemSize),t.needsUpdate=!0}};function dy(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d"),e=128,n=(a,o)=>{t.save(),t.translate(a%8*e+64,(a>>3)*e+64),t.beginPath(),t.rect(-63,-63,126,126),t.clip(),o(),t.restore()},s=a=>{let o=t.createRadialGradient(0,0,0,0,0,62);a.forEach(([l,c])=>o.addColorStop(l,`rgba(255,255,255,${c})`)),t.fillStyle=o,t.fillRect(-64,-64,128,128)};n(0,()=>s([[0,1],[.12,.75],[.35,.22],[.7,.05],[1,0]])),n(1,()=>{t.strokeStyle="#fff",t.lineWidth=6,t.beginPath(),t.arc(0,0,54,0,7),t.stroke()}),n(2,()=>s([[0,.7],[.5,.42],[1,0]])),n(3,()=>{s([[0,1],[.08,.6],[.25,.1],[1,0]]);let a=t.createLinearGradient(-62,0,62,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(-62,-2.5,124,5)}),n(5,()=>{t.strokeStyle="#fff",t.lineWidth=7;for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.beginPath(),t.moveTo(-50,-22),t.lineTo(-50,-50),t.lineTo(-22,-50),t.stroke()}),n(6,()=>{t.strokeStyle="#fff",t.lineWidth=8,t.beginPath(),t.moveTo(0,-52),t.lineTo(52,0),t.lineTo(0,52),t.lineTo(-52,0),t.closePath(),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.arc(0,0,9,0,7),t.fill()}),n(4,()=>{let a=t.createLinearGradient(-60,0,60,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"#fff"),t.fillStyle=a,t.fillRect(-60,-4,120,8)}),pr.forEach((a,o)=>n(8+o,()=>{t.beginPath();for(let l=0;l<8;l++){let c=l*Math.PI/4+Math.PI/8;t.lineTo(Math.cos(c)*58,Math.sin(c)*58)}t.closePath(),t.fillStyle="rgba(255,255,255,.13)",t.fill(),t.strokeStyle="#fff",t.lineWidth=5,t.stroke(),Au(t,a,0,0,37,"#fff")}));for(let a=0;a<12;a++)n(16+a,()=>{t.fillStyle="#fff",t.beginPath(),t.moveTo(-34,-46),t.lineTo(34,-46),t.lineTo(34,12),t.lineTo(0,46),t.lineTo(-34,12),t.fill(),t.globalCompositeOperation="destination-out",t.font='900 52px "Barlow Condensed",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(a+1,0,-14)});let r=new Ii(i);return r.colorSpace=Dn,r}var Ru=class extends Wn{constructor(){super(),this.u={t:{value:null},toneMappingExposure:{value:1},b:{value:0},sat:{value:1},tm:{value:0},vg:{value:1}},this.q=new is(new Ae({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float b,sat,tm,vg;
#include <tonemapping_pars_fragment>
void main(){vec2 d=u-vec2(.5,.47);float r=dot(d,d);vec3 c=texture2D(t,u).rgb;if(b>.01){float k=b*smoothstep(.03,.34,r)*.075;for(int i=1;i<9;i++)c+=texture2D(t,u-d*k*float(i)/8.).rgb;c/=9.;}
  c=ACESFilmicToneMapping(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c*vec3(.965,1.,1.05),c*vec3(1.03,1.,.965),smoothstep(.05,.75,l));c*=1.-vg*r*.55;c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(u+tm,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;gl_FragColor=vec4(c,1.);}`})),this.needsSwap=!1,this.renderToScreen=!0}render(t,e,n){this.u.t.value=n.texture,this.u.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(null),this.q.render(t)}},Pu=class extends Wn{constructor(t){super(),this.w=t,this.needsSwap=!1}render(t,e,n){t.setRenderTarget(n),this.w.drawViews(n.width,n.height)}},uc=(i,t=xe)=>new Ae({uniforms:{c:{value:Bi(i)},a:{value:1}},transparent:!0,depthWrite:!1,side:t,blending:Vn,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float g=step(.93,fract(p.y*6.))*.25;gl_FragColor=vec4(c*(f*1.15+.03+g*f*.6)*a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),fc=class{constructor(t,e="yuksek"){this.q=e;let n=e==="yuksek",s=e!=="dusuk",r=this.r=new Ra({canvas:t,antialias:!n&&s,powerPreference:"high-performance",stencil:!1});r.shadowMap.enabled=s,r.shadowMap.type=Qi,r.setPixelRatio(1),r.toneMapping=or,r.toneMappingExposure=1.12,r.autoClear=!1;let a=this.s=new Ri;a.fog=new Gr("#000",.002),this.std=s,this.ti=-1;let o=dy();this.sp=new Cu(o,2600),a.add(this.sp.m),this.P=[],this.rings=[],this.views=[],this.time=0,this.geo=on.map(f=>bu(f.id)),this.mGl=s?new Tn({color:"#0a0f12",roughness:.06,metalness:.5}):new ni({color:"#0b1014"}),this.wg=Su(),this.M=wu(e),this.mTire=this.M.tire,this.mRim=this.M.rim,this.cars=[];let l=(f,u)=>{let d=new qe(1,1);d.rotateX(-Math.PI/2);let p=new Gn(d,new rn(Object.assign({map:f,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4},u)),12);return p.frustumCulled=!1,p.renderOrder=2,a.add(p),p},c=(f,u)=>{let d=document.createElement("canvas");return d.width=d.height=128,f(d.getContext("2d")),new Ii(d)};this.dSh=l(c(f=>{f.filter="blur(11px)",f.fillStyle="#000",f.fillRect(29,24,70,80)}),{opacity:s?.62:.85}),this.dUG=l(c(f=>{f.fillStyle="#000",f.fillRect(0,0,128,128);let u=f.createRadialGradient(64,64,10,64,64,64);u.addColorStop(0,"#fff"),u.addColorStop(.5,"#555"),u.addColorStop(1,"#000"),f.fillStyle=u,f.fillRect(0,0,128,128)}),{blending:Vn}),this.dHL=l(c(f=>{let u=f.createImageData(128,128);for(let d=0;d<128;d++)for(let p=0;p<128;p++){let _=1-d/127,m=(p-63.5)/64,g=.16+_*.75,v=Math.exp(-Math.pow(m/g,2)*2.6)*Math.pow(1-_,1.3)*Math.min(1,_*9)*1.1,M=(d*128+p)*4;u.data[M]=u.data[M+1]=u.data[M+2]=Math.min(255,v*255),u.data[M+3]=255}f.putImageData(u,0,0)}),{blending:Vn,color:"#2a2a28"}),this.dSh.renderOrder=1.5,this.wT=new Gn(this.wg.tire,this.mTire,48),this.wR=this.wg.rims.map(f=>new Gn(f,this.mRim,48)),this.wA=[this.wT,...this.wR];for(let f of this.wA)f.frustumCulled=!1,f.castShadow=!0,f.receiveShadow=!0,a.add(f);this.sun=new ir("#fff",1),this.hem=new ua("#fff","#fff",1),a.add(this.sun,this.sun.target,this.hem);{let f=this.sun.shadow,u=n?78:62;f.mapSize.set(n?3072:1536,n?3072:1536),Object.assign(f.camera,{left:-u,right:u,top:u,bottom:-u,near:20,far:420}),f.bias=-4e-4,f.normalBias=.06,this.shK=u}let h=new Ki(1,24,16);this.domeM=uc(gn.simsek.col,ii),this.domes=[...Array(12)].map(()=>{let f=new de(h,this.domeM);return f.visible=!1,f.renderOrder=10,a.add(f),f}),this.sph=h,this.rm=[...Array(10)].map(()=>{let f=new de(new Se(1,.96,.16,48,1,!0),uc("#ffffff"));return f.visible=!1,f.renderOrder=11,a.add(f),f}),this.wave=[...Array(4)].map(()=>{let f=new de(h,uc(gn.dalga.col,ii));return f.visible=!1,f.renderOrder=11,a.add(f),f}),this.wv=[];{let f=this.skN=900,u=new Te;u.setAttribute("position",new De(new Float32Array(f*12),3).setUsage(Ta)),u.setAttribute("al",new De(new Float32Array(f*4),1).setUsage(Ta));let d=[];for(let p=0;p<f;p++){let _=p*4;d.push(_,_+1,_+2,_+1,_+3,_+2)}u.setIndex(d),this.sk=new de(u,new Ae({transparent:!0,depthWrite:!1,side:xe,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"})),this.sk.frustumCulled=!1,this.sk.renderOrder=1.2,a.add(this.sk),this.skI=0,this.skL={}}this.bl=[...Array(6)].map(()=>{let f=new Te;f.setAttribute("position",new De(new Float32Array(90),3));let u=[];for(let p=0;p<14;p++)u.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2);f.setIndex(u);let d=new de(f,new rn({color:new zt(3,5,9),transparent:!0,blending:Vn,depthWrite:!1,side:xe,fog:!1}));return d.visible=!1,d.frustumCulled=!1,a.add(d),{m:d,l:0}});{let f=[],u=[];for(let p=0;p<64;p++){let _=p/64*6.283+Math.random()*.08,m=.006+Math.random()*.012,g=.62+Math.random()*.32;for(let[v,M]of[[g,0],[1.7,-m],[1.7,m]])f.push(Math.cos(_+M)*v,Math.sin(_+M)*v,0),u.push(p,v===g?0:1)}let d=new Te;d.setAttribute("position",new re(f,3)),d.setAttribute("q",new re(u,2)),this.lines=new de(d,new Ae({uniforms:{a:{value:0},t:{value:0},c:{value:new zt}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Vn,side:xe,vertexShader:"attribute vec2 q;varying float v;uniform float t;void main(){float n=fract(sin(q.x*12.99+floor(t*22.)*7.3)*4375.5);v=q.y*step(.52,n)*n;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying float v;uniform float a;uniform vec3 c;void main(){gl_FragColor=vec4(c*v*a*.09,1.);}"})),this.lines.frustumCulled=!1,this.lines.renderOrder=60,this.lines.visible=!1,a.add(this.lines)}n&&(this.rt=new ke(16,16,{type:Ve,samples:4}),this.cmp=new sc(r,this.rt),this.cmp.addPass(new Pu(this)),this.bloom=new gr(new dt(256,256),.15,.5,1.05),this.cmp.addPass(this.bloom),this.fin=new Ru,this.cmp.addPass(this.fin)),this.tc=new zt,this.ze=new ye().makeScale(0,0,0),this.mm=new ye,this.o=new Ge,this.o.rotation.order="YXZ",this.w=new Ge,this.nc=Da.map(f=>f[1]&&f[1]!=="oto"?Bi(f[1]):null),this.tcN=ec.map(f=>Bi(f[1])),this.load(ep())}load(t){if(t===this.ti)return;La(t),this.ti=t,this.world&&(this.s.remove(this.world.g),this.world.g.traverse(n=>{if(n.isInstancedMesh&&n.dispose(),n.geometry&&n.geometry.dispose(),n.material){for(let s of["map","roughnessMap","normalMap"])n.material[s]&&n.material[s].isCanvasTexture&&n.material[s].dispose();n.material.dispose()}}),this.envT&&this.envT.dispose(),this.skyT.dispose());let e=this.th=lc[Xt.theme];this.s.fog.color.set(e.fog),this.s.fog.density=e.fd,this.skyT=xu(this.r,e,this.q==="yuksek"?4096:2048),this.envT=this.std?_u(this.r,this.skyT):null,this.s.environment=this.envT&&this.envT.texture,this.s.environmentIntensity=e.env,this.r.toneMappingExposure=e.exp,this.bloom&&(this.bloom.strength=e.bloom),this.fin&&(this.fin.u.sat.value=e.sat),this.sd=new B(...e.sun[0]).normalize(),this.sun.color.set(e.sun[1]),this.sun.intensity=e.sun[2]*(this.std?1:.8),this.hem.color.set(e.hemi[0]),this.hem.groundColor.set(e.hemi[1]),this.hem.intensity=e.hemi[2]*(this.std?.5:3.6),this.world=dp(this.q,this.skyT),this.s.add(this.world.g),this.park(),this.P.length=0,this.sk.geometry.attributes.al.array.fill(0),this.sk.geometry.attributes.al.needsUpdate=!0,this.skL={}}park(){let t=this.world.parked;if(!t.length)return;let e=[0,1,4,5,2],n=["#c9ccce","#23262a","#6d7378","#5a2320","#24364d","#8b8574"],s=new Ge,r=this.world.g,a=f=>hc(this.q==="yuksek"?"orta":this.q,"#ffffff",0),o={};t.forEach((f,u)=>{let d=Math.floor(f[0]/190)+"_"+Math.floor(f[2]/190)+"_"+u%2;(o[d]=o[d]||[]).push(f)});let l=0,c=a(),h={trim:this.M.trim.clone(),dark:this.M.dark.clone(),glass:this.mGl.clone(),tire:this.M.tire.clone(),rim:this.M.rim.clone()};for(let f in o){let u=o[f],d=this.geo[e[l++%e.length]];for(let[p,_]of[["paint",c],["trim",h.trim],["dark",h.dark],["glass",h.glass]]){let m=new Gn(d.lod[2][p].clone(),_,u.length);u.forEach((g,v)=>{s.position.set(g[0],g[1],g[2]),s.rotation.set(0,g[3],0),s.scale.setScalar(1),s.updateMatrix(),m.setMatrixAt(v,s.matrix),_===c&&m.setColorAt(v,Bi(n[g[5]]))}),m.castShadow=p==="paint",m.receiveShadow=!0,m.computeBoundingSphere(),r.add(m)}for(let[p,_]of[[this.pTire=this.pTire||new Se(1,1,.6,14).rotateZ(Math.PI/2),h.tire],[this.pRim=this.pRim||new Se(.62,.62,.64,10).rotateZ(Math.PI/2),h.rim]]){let m=new Gn(p.clone(),_,u.length*4);u.forEach((g,v)=>{for(let M=0;M<4;M++){let y=M<2?0:1,A=(M%2?1:-1)*d.tr[y],S=d.wb[y],x=Math.sin(g[3]),b=Math.cos(g[3]);s.position.set(g[0]+b*A+x*S,g[1]+d.wr,g[2]-x*A+b*S),s.rotation.set(0,g[3],0),s.scale.setScalar(d.wr),s.updateMatrix(),m.setMatrixAt(v*4+M,s.matrix)}}),m.computeBoundingSphere(),r.add(m)}}}resize(t,e,n){let s=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));s===this.W&&r===this.H||(this.W=s,this.H=r,this.r.setSize(s,r,!1),this.cmp&&this.cmp.setSize(s,r))}setCars(t){for(let e of this.cars)this.s.remove(e.g),e.mats.forEach(n=>n.dispose());this.P.length=0,this.cars=t.map(e=>{let n=this.geo[e.car],s=new wn;s.rotation.order="YXZ";let r=Bi(xn[e.col]),a=hc(this.q,xn[e.col],e.kap),o=new rn({color:"#ff1a2a"}),l=uc(gn.kalkan.col),c=this.M,h=new Wr;for(let u of[0,1,2]){let d=new wn;for(let[p,_]of[["paint",a],["trim",c.trim],["dark",c.dark],["hl",c.hl],["tl",o],["glass",c.glass]]){let m=new de(n.lod[u][p],_);m.castShadow=p!=="hl"&&p!=="tl",m.receiveShadow=!0,d.add(m)}h.addLevel(d,[0,20,55][u],.05)}s.add(h);let f=new de(this.sph,l);return f.position.y=.65,f.visible=!1,f.renderOrder=12,s.add(f),this.s.add(s),{g:s,G:n,lod:h,col:r,tl:o,S:f,sh:l,paint:a,mats:[a,o,l],spin:0,num:e.num||0,rim:e.rim|0,neon:(e.neon|0)===1?r:this.nc[e.neon|0],nit:this.tcN[e.nit|0]||this.tcN[0],heal:0}}),this.rc=[0,0,0,0];for(let e of this.cars)e.rs=this.rc[e.rim]++;this.skL={}}part(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_){this.P.length>1100&&this.P.shift(),this.P.push({x:t,y:e,z:n,vx:s,vy:r,vz:a,l:o,L:o,s0:l,s1:c,r:h,g:f,b:u,a:d,k:p||0,gr:_&&_.gr||0,dr:_&&_.dr||0,rot:_&&_.rot||0,gy:e-1})}ring(t,e,n,s,r,a){let o=this.rm[(this.ri=(this.ri||0)+1)%10];o.visible=!0,o.position.set(t,e,n),o.material.uniforms.c.value.set(a),this.rings=this.rings.filter(l=>l.m!==o),this.rings.push({m:o,r:s,l:r,L:r})}events(t){for(let e of t){let n=r=>Math.round(r*(this.std?1:.5)),s=e.c!==void 0&&this.cars[e.c];if(s&&e.t==="block"&&(s.blk=1),s&&e.t==="use"&&e.k==="tamir"&&(s.heal=1),(e.t==="bolt"||e.t==="zap")&&this.bolt(e.x,e.y,e.z,e.t==="zap"?9:46),e.t==="land"&&e.p>5){for(let r=0;r<n(Math.min(16,e.p));r++){let a=pt(0,6.28),o=pt(2,6);this.part(e.x+Math.cos(a),e.y+.2,e.z+Math.sin(a),Math.cos(a)*o,pt(.3,1.6),Math.sin(a)*o,pt(.4,.8),.8,2.8,.45,.42,.38,.24,2)}if(e.p>13)for(let r=0;r<10;r++)this.part(e.x,e.y+.2,e.z,pt(-7,7),pt(1,4),pt(-7,7),.35,.22,.04,3,1.9,.7,0,0,{gr:20})}if(e.t==="sbreak"){let r=Fn.kalkan;for(let a=0;a<n(e.q?8:26);a++){let o=pt(0,6.28);this.part(e.x+Math.cos(o)*1.6,e.y+pt(.2,1.6),e.z+Math.sin(o)*1.6,Math.cos(o)*pt(3,11),pt(1,6),Math.sin(o)*pt(3,11),pt(.3,.6),.5,.05,r.r*2,r.g*2,r.b*2,0,3,{gr:12})}}if(e.t==="fall"&&Xt.theme==="sahil")for(let r=0;r<n(24);r++)this.part(e.x+pt(-2,2),-2,e.z+pt(-2,2),pt(-3,3),pt(6,17),pt(-3,3),pt(.7,1.2),1,3,.5,.55,.6,.35,2,{gr:20});if(e.t==="boom"){for(let r=0;r<n(40);r++){let a=pt(0,6.28),o=pt(4,20);this.part(e.x,e.y,e.z,Math.cos(a)*o,pt(2,16),Math.sin(a)*o,pt(.4,1.1),pt(.12,.32),.05,3,pt(.8,1.6),.35,0,0,{gr:22})}for(let r=0;r<n(16);r++){let a=pt(0,6.28),o=pt(1,8);this.part(e.x,e.y,e.z,Math.cos(a)*o,pt(1,7),Math.sin(a)*o,pt(.3,.6),1.6,pt(3.6,5.5),1.7,.62,.16,.35,2,{dr:2.4})}for(let r=0;r<n(12);r++)this.part(e.x+pt(-1,1),e.y,e.z+pt(-1,1),pt(-3,3),pt(2,6),pt(-3,3),pt(1.2,2.2),2.5,pt(7,11),.03,.03,.045,.6,2,{dr:1});this.part(e.x,e.y,e.z,0,0,0,.16,8,13,2.2,1.4,.7,0,0)}else if(e.t==="burst"){let r=e.k==="varil"?Bi("#ff7a1e"):Fn[e.k]||Fn.atis,a=e.k!=="atis";for(let o=0;o<n(a?26:12);o++){let l=pt(0,6.28),c=pt(4,a?18:11);this.part(e.x,e.y,e.z,Math.cos(l)*c,pt(1,11),Math.sin(l)*c,pt(.25,.7),pt(.12,.3),.04,r.r*1.6+1.1,r.g*1.6+.7,r.b*1.6+.3,0,0,{gr:18})}if(this.part(e.x,e.y,e.z,0,0,0,.15,a?5:2.4,a?8:3.6,r.r*1.2+.6,r.g*1.2+.4,r.b*1.2+.2,0,0),a){this.ring(e.x,e.y-.4,e.z,e.k==="varil"?10:8,.4,e.k==="varil"?"#ff8a3d":gn[e.k].col);for(let o=0;o<n(8);o++)this.part(e.x+pt(-1,1),e.y,e.z+pt(-1,1),pt(-3,3),pt(2,5),pt(-3,3),pt(.7,1.4),1.4,pt(3.4,6),.06,.055,.05,.45,2,{dr:1})}}else if(e.t==="wave"){this.wv.push({c:e.c,r:1}),this.ring(e.x,e.y+.2,e.z,19,.44,gn.dalga.col);let r=Fn.dalga;for(let a=0;a<n(30);a++){let o=a/30*6.28;this.part(e.x,e.y+.5,e.z,Math.cos(o)*30,pt(0,2),Math.sin(o)*30,.4,.6,.2,r.r*1.1,r.g*1.1,r.b*1.1,0,0)}}else if(e.t==="scrape")for(let r=0;r<Math.min(9,2+e.p*.4);r++)this.part(e.x,e.y,e.z,pt(-6,6),pt(1,7),pt(-6,6),pt(.15,.45),.1,.03,3,2,.9,0,0,{gr:20});else if(e.t==="spark")for(let r=0;r<6;r++)this.part(e.x,e.y,e.z,pt(-8,8),pt(1,8),pt(-8,8),.3,.1,.03,3,2,.9,0,0,{gr:18});else if(e.t==="pick"){let r=Fn[e.k];for(let a=0;a<12;a++){let o=a/12*6.28;this.part(e.x,e.y,e.z,Math.cos(o)*7,pt(1,6),Math.sin(o)*7,.3,.25,.04,r.r*1.4,r.g*1.4,r.b*1.4,0,0)}}else if(e.t==="block")this.ring(e.x,e.y+.5,e.z,5,.3,gn.kalkan.col);else if(e.t==="spawn")this.ring(e.x,e.y+.3,e.z,7,.5,"#ffffff");else if(e.t==="use"&&e.k==="tamir")for(let r=0;r<16;r++)this.part(e.x+pt(-1.3,1.3),e.y+pt(0,1),e.z+pt(-1.6,1.6),0,pt(4,9),0,.6,.6,.1,1.2,1.5,2,0,0);else if(e.t==="fin"){let r=ee(0);for(let a=0;a<50;a++){let o=Bi(xn[a%10]);this.part(r.x+pt(-9,9)*r.tz,r.y+8,r.z+pt(-9,9)*-r.tx,pt(-4,4),pt(2,7),pt(-4,4),pt(1.4,2.6),.22,.2,o.r*.7,o.g*.7,o.b*.7,.9,2,{gr:6,dr:1.2})}}}}bolt(t,e,n,s){let r=this.bl[this.bi=((this.bi||0)+1)%6],a=r.m.geometry.attributes.position,o=a.array,l=0,c=0,h=pt(0,3.14),f=s>20?.32:.12;for(let d=0;d<15;d++){let p=d/14;d<14?(l=pt(-1,1)*s*.055*Math.min(1,(1-p)*3),c=pt(-1,1)*s*.055*Math.min(1,(1-p)*3)):l=c=0;for(let _ of[0,1]){let m=(d*2+_)*3,g=(_?1:-1)*f*(1.2-p*.7);o[m]=t+l+Math.cos(h)*g,o[m+1]=e+s*(1-p),o[m+2]=n+c+Math.sin(h)*g}}a.needsUpdate=!0,r.l=.26,r.m.visible=!0,this.part(t,e+.5,n,0,0,0,.22,9,14,1,2,4,0,0);let u=Fn.simsek;for(let d=0;d<12;d++)this.part(t,e+.3,n,pt(-10,10),pt(2,10),pt(-10,10),.35,.4,.05,u.r*3,u.g*3,u.b*3,0,0,{gr:20})}skid(t,e,n,s,r,a,o){let l=t*2+e,c=this.skL[l],h=.13,f=[n[0]-o*h,s,n[2]+a*h,n[0]+o*h,s,n[2]-a*h];if(r<=0){this.skL[l]=null;return}if(!(c&&Math.hypot(c.a[0]-f[0],c.a[2]-f[2])<.7)){if(c&&Math.hypot(c.a[0]-f[0],c.a[2]-f[2])<6){let u=this.skI=(this.skI+1)%this.skN,d=this.sk.geometry.attributes.position,p=this.sk.geometry.attributes.al;d.array.set(c.a,u*12),d.array.set(f,u*12+6),p.array.set([c.l,c.l,r,r],u*4),this.skD=1}this.skL[l]={a:f,l:r}}}update(t,e){this.time+=e,this.world.tick(this.time),this.lines.material.uniforms.t.value=this.time;let n=this.sp,s=this.o,r=this.w,a=this.time;n.begin();for(let o of this.world.lamps)n.add(o[0],o[1],o[2],1.7,.9*this.th.lamp,.68*this.th.lamp,.4*this.th.lamp,0,0);{let o=(Math.sin(a*3)*.5+.5)**2;for(let l of this.world.reds)n.add(l[0],l[1],l[2],1.3,1.5*o,.09*o,.05*o,0,0)}if(e>0)for(let o of cc)Math.random()<.05*e*60&&this.part(o[0],o[1],o[2],pt(2,4),pt(4,6),pt(-1,1),pt(5,8),4,19,.42,.42,.41,.16,2);t.hz.forEach(o=>{if(o.k==="alev")if(o.on){if(n.add(o.x,o.y+1,o.z,4,.22,.08,.015,0,0),e>0)for(let l=0;l<(this.std?3:1);l++)this.part(o.x+pt(-.7,.7),o.y+.2,o.z+pt(-.7,.7),pt(-1.4,1.4),pt(9,16),pt(-1.4,1.4),pt(.25,.5),.9,pt(1.6,2.6),.8,.27,.045,.3,2)}else n.add(o.x,o.y+.4,o.z,2.6,.7,.22,.03,0,0)}),this.world.barrels.forEach((o,l)=>{o.visible=!t.solids[l].off}),t.pads.forEach((o,l)=>{if(o.cd>0)return;let c=Fn[o.type],h=o.y+1.25+Math.sin(a*2.1+l)*.1;n.add(o.x,h,o.z,2.5,c.r*.05,c.g*.05,c.b*.05,.62,2),n.add(o.x,h,o.z,1.75,c.r*1.25+.05,c.g*1.25+.05,c.b*1.25+.05,.25,8+pr.indexOf(o.type)),n.add(o.x,o.y+.12,o.z,1.7,c.r*.22,c.g*.22,c.b*.22,0,0)}),t.cars.forEach((o,l)=>{let c=this.cars[l];if(!c)return;let h=o.dead>0,f=!h&&!(o.ghost>0&&Math.floor(a*14)%2);c.g.visible=f;let u=c.G,d=o.air?o.ry:o.y,p=Math.max(0,o.y-d);c.g.position.set(o.x,o.y+(o.sus||0)*.55,o.z),c.g.rotation.set(o.pitch+(o.v>5&&o.in.b?.022:0)-(o.bo||o.nitro>0?.02:0),o.h,-o.roll);let _=1-o.hp/on[o.car].hp;if(c.paint.u.uD.value+=(Math.max(0,_*1.15-.12)-c.paint.u.uD.value)*Math.min(1,e*4+.001),c.heal=Math.max(0,c.heal-e*1.4),c.paint.u.uH.value=c.heal>0?1:0,c.paint.u.uT.value=1-c.heal,c.blk=Math.max(0,(c.blk||0)-e*3.5),c.sh.uniforms.a.value=.6+c.blk*1.6,c.spin+=o.v*e/u.wr,c.tl.color.setRGB(1,.035,.03).multiplyScalar(o.in.b?5:.75),c.S.visible=o.shield>0,c.S.visible){let b=1+c.blk*.14;c.S.scale.set(1.6*b,1.25*b,2.75*b)}let m=f?1:0,g=o.air?0:o.pitch,v=m/(1+p*.16);s.position.set(o.x,d+.035,o.z),s.rotation.set(g,o.h,0),s.scale.set(3.5*v,1,6.6*v),s.updateMatrix(),this.dSh.setMatrixAt(l,s.matrix);let M=o.nitro>0||o.bo?c.nit:o.shock>0?Fn.simsek:o.shield>0?Fn.kalkan:null,y=M||c.neon||fy;s.scale.set(4.6*m,1,7*m),s.updateMatrix(),this.dUG.setMatrixAt(l,s.matrix),this.dUG.setColorAt(l,this.tc.copy(y).multiplyScalar((M?.34:.24)*(Xt.theme==="sahil"?.6:1)/(1+p*.35))),s.scale.set(15*m,1,26*m*(o.air?.6:1)),s.position.x+=Math.sin(o.h)*14.6,s.position.z+=Math.cos(o.h)*14.6,s.position.y-=Math.sin(g)*14.6-.02,s.rotation.y=o.h+Math.PI,s.rotation.x=-g,s.updateMatrix(),this.dHL.setMatrixAt(l,Xt.theme==="sahil"?this.ze:s.matrix),c.g.updateMatrix();for(let b=0;b<4;b++){let C=b<2,E=b%2?1:-1;r.position.set(E*u.tr[C?0:1],u.wr-(o.sus||0)*.5-(o.air?.1:0),u.wb[C?0:1]),r.rotation.set(0,0,0),r.rotation.order="YXZ",r.rotation.y=C?-o.in.st*.42:0,r.rotation.x=c.spin%6.283,r.scale.setScalar(f?u.wr:0),r.updateMatrix(),this.mm.multiplyMatrices(c.g.matrix,r.matrix),this.wT.setMatrixAt(l*4+b,this.mm),this.wR[c.rim].setMatrixAt(c.rs*4+b,this.mm)}if(!f)return;let A=Math.sin(o.h),S=Math.cos(o.h),x=(b,C,E)=>[o.x-S*b+A*E,o.y+C-E*Math.sin(o.pitch),o.z+A*b+S*E];for(let b of[.62,-.62]){let C=x(b*.95,u.back[1],u.back[0]-.06);o.in.b&&n.add(C[0],C[1]-.1,C[2],.7,.62,.03,.02,0,0),Xt.theme!=="sahil"&&(C=x(b*.95,u.fr[1],u.fr[0]-.1),n.add(C[0],C[1],C[2],.75,.5,.52,.5,0,0))}if(c.num&&n.add(o.x,o.y+2.75,o.z,1,c.col.r*1.2+.12,c.col.g*1.2+.12,c.col.b*1.2+.12,.9,15+c.num,0,-2-l),o.lock>=0&&t.cars[o.lock]&&!(o.dead>0)){let b=t.cars[o.lock],C=Math.min(1,o.lockT/.5),E=3.2+(1-C)*4;n.add(b.x,b.y+.8,b.z,E,2.4,C<1?1.6:.25,C<1?.5:.15,0,C<1?5:6,C<1?a*3:0,l)}if(e>0){let b=e*60;if(o.nitro>0||o.bo)for(let L of[.5,-.5]){let D=c.nit,P=o.nitro>0?1.25:.85,O=x(L*.92,.32+(u.wr-.36),u.back[0]-.12);for(let W of[0,.5])this.part(O[0]-A*o.v*e*W,O[1],O[2]-S*o.v*e*W,A*o.v*.82,pt(-.2,.5),S*o.v*.82,.1*P,.42*P,.06,D.r*1.5+.25,D.g*1.5+.25,D.b*1.5+.25,0,0);n.add(O[0],O[1],O[2],.7*P,D.r*1.1+.35,D.g*1.1+.35,D.b*1.1+.35,0,0)}let C=!o.air&&(o.drift>.3?Math.min(1,Math.abs(o.vl||0)/9):o.in.b&&o.v>22?.55:0);for(let L of[0,1]){let D=x((L?1:-1)*u.tr[1],.2,u.wb[1]);if(this.skid(l,L,D,o.y+.028,C*.62,A,S),C>.12&&Math.random()<(this.std?1:.4)*b*Math.min(1,C+.4)){let P=Xt.theme==="sahil"?.62:Xt.theme==="sanayi"?.46:.38;this.part(D[0],D[1],D[2],A*o.v*.22+pt(-1.2,1.2),pt(.6,2.2),S*o.v*.22+pt(-1.2,1.2),pt(.7,1.5),.7,pt(3,5.4),P,P*.98,P,.2*C+.05,2)}}if(o.shock>0&&Math.random()<.7*b){let L=x(pt(-1,1),pt(.3,1.4),pt(-2,2));this.part(L[0],L[1],L[2],A*o.v+pt(-3,3),pt(-2,3),S*o.v+pt(-3,3),.18,1.5,.4,.5,1.4,3,0,4,{rot:pt(0,6)})}let E=o.hp/on[o.car].hp;if(E<.35&&Math.random()<.45*b){let L=x(0,.9,1.2);this.part(L[0],L[1],L[2],A*o.v*.5,pt(2,4),S*o.v*.5,.9,.7,2.8,.02,.02,.03,.5,2),E<.2&&this.part(L[0],L[1],L[2],A*o.v*.8,pt(1,3),S*o.v*.8,.25,.9,.2,2.4,.8,.15,0,0)}}});for(let o of[this.dSh,this.dUG,this.dHL,...this.wA]){let l=this.wR.indexOf(o);o.count=l>=0?this.rc[l]*4:t.cars.length*(o===this.wT?4:1),o.visible=o.count>0,o.instanceMatrix.needsUpdate=!0}this.skD&&(this.skD=0,this.sk.geometry.attributes.position.needsUpdate=this.sk.geometry.attributes.al.needsUpdate=!0);for(let o of this.bl)o.l>0&&(o.l-=e,o.m.visible=o.l>0&&Math.random()<.8);this.wv=this.wv.filter(o=>{let l=t.cars[o.c];return o.r+=44*e,o.r<18&&l}),this.wave.forEach((o,l)=>{let c=this.wv[l];if(o.visible=!!c,c){let h=t.cars[c.c];o.position.set(h.x,h.y+.3,h.z),o.scale.set(c.r,c.r*.42,c.r),o.material.uniforms.a.value=1.3*(1-c.r/19)}}),this.dUG.instanceColor&&(this.dUG.instanceColor.needsUpdate=!0);for(let o of t.shots){let l=Fn[o.k];o.k==="gudum"?(n.add(o.x,o.y,o.z,3,l.r*1,l.g*1,l.b*1,0,0),n.add(o.x,o.y,o.z,.8,3,2.4,2,0,0),n.add(o.x,o.y,o.z,1.4,l.r*1.6,l.g*1.6,l.b*1.6,0,1,a*6),e>0&&this.part(o.x+pt(-.3,.3),o.y+pt(-.3,.3),o.z+pt(-.3,.3),0,0,0,.35,.8,.15,l.r*1.1,l.g*1.1,l.b*1.1,0,0)):(n.add(o.x,o.y,o.z,1.4,l.r*2,l.g*2,l.b*2,0,0),n.add(o.x,o.y,o.z,.45,3,2.6,2,0,0),e>0&&this.part(o.x,o.y,o.z,0,0,0,.16,1,.2,l.r*1.6,l.g*1.6,l.b*1.6,0,0))}for(let o of t.mines){let l=Fn.mayin,c=.7+.5*Math.sin(a*9+o.x);n.add(o.x,o.y+.6,o.z,2.2,.02,.01,.02,.6,2),n.add(o.x,o.y+.6,o.z,1.5,l.r*1.7,l.g*1.7,l.b*1.7,0,8+pr.indexOf("mayin"),a*2),n.add(o.x,o.y+.6,o.z,2.6*c,l.r*.5,l.g*.5,l.b*.5,0,0),n.add(o.x,o.y+.25,o.z,3.4+1.6*((a*1.6+o.x)%1),l.r*.5,l.g*.5,l.b*.5,0,1)}this.domes.forEach((o,l)=>{let c=t.domes[l];if(o.visible=!!c&&!(c.arm>0),c&&c.arm>0&&n.add(c.x,c.y+.5,c.z,9*(1+c.arm),.3,.9,2,0,1),o.visible){if(o.position.set(c.x,c.y,c.z),o.scale.set(4.6,5.2,4.6),e>0&&Math.random()<.6){let h=Fn.simsek,f=pt(0,6.28);this.part(c.x+Math.cos(f)*3.4,c.y+pt(.3,4),c.z+Math.sin(f)*3.4,0,0,0,.14,3,1.5,h.r*2,h.g*2.4,h.b*2.6,0,4,{rot:pt(0,6)})}n.add(c.x,c.y+1.6,c.z,8,.05,.22,.55,0,0)}}),this.domeM.uniforms.a.value=.6+.2*Math.sin(a*17);for(let o of this.P){if(o.l-=e,o.l<=0)continue;if(o.vy-=o.gr*e,o.dr){let f=Math.exp(-o.dr*e);o.vx*=f,o.vy*=f,o.vz*=f}o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e;let l=1-o.l/o.L,c=1-l*l,h=o.k===2&&o.a>0&&o.r<1?o.a*c*1.05:c;n.add(o.x,o.y,o.z,uy(o.s0,o.s1,l),o.r*h,o.g*h,o.b*h,o.a*c,o.k,o.rot)}this.P=this.P.filter(o=>o.l>0),this.rings=this.rings.filter(o=>{if(o.l-=e,o.l<=0)return o.m.visible=!1,!1;let l=1-o.l/o.L,c=1-Math.pow(1-l,3);return o.m.scale.set(o.r*c,8*(1-l)+1,o.r*c),o.m.material.uniforms.a.value=(1-l)*2,!0}),n.end()}drawViews(t,e){let n=this.r;n.setScissorTest(!0);for(let s of this.views){let r=Math.round(s.rect[0]*t),a=Math.round(s.rect[1]*e),o=Math.round(s.rect[2]*t),l=Math.round(s.rect[3]*e),c=n.getRenderTarget();if(c?(c.viewport.set(r,a,o,l),c.scissor.set(r,a,o,l),c.scissorTest=!0,n.setRenderTarget(c)):(n.setViewport(r,a,o,l),n.setScissor(r,a,o,l)),s.cam.aspect!==o/l&&(s.cam.aspect=o/l),s.cam.updateProjectionMatrix(),this.world.sky.position.copy(s.cam.position),this.std){let p=this.views.length<=(this.q==="yuksek"?2:1);this.sun.castShadow!==p&&(this.sun.castShadow=p);let _=new B(0,0,-1).applyQuaternion(s.cam.quaternion);_.y=0,_.normalize().multiplyScalar(this.shK*.62);let m=2*this.shK/this.sun.shadow.mapSize.x,g=this.sun.target.position;g.copy(s.cam.position).add(_),g.x=Math.round(g.x/m/8)*m*8,g.y=Math.round(g.y*2)/2,g.z=Math.round(g.z/m/8)*m*8,this.sun.position.copy(g).addScaledVector(this.sd,210),this.sun.target.updateMatrixWorld()}for(let p of this.cars)for(let _ of p.lod.levels){let m=_.object.children;m[m.length-1].visible=!(s.mode===3&&!s.back&&this.cars[s.own]===p)}let h=s.own!==void 0&&this.cars[s.own],f=h&&s.mode===4&&h.g.visible;f&&this.hideCars([s.own],!0);let u=this.views.length>2?10:this.q==="yuksek"?20:12;for(let p of this.cars)p.lod.levels[1].distance=this.q==="dusuk"?h===p&&this.views.length===1?14:7:u;this.sp.m.material.uniforms.me.value=s.own===void 0?-1:s.own,this.lines.visible=(s.sp||0)>.02,this.lines.material.uniforms.a.value=s.sp||0,this.lines.material.uniforms.c.value.set(s.spc||"#ffffff"),this.sp.m.material.uniformsNeedUpdate=!0,n.clear();let d=[];if(s.own!==void 0&&!(s.mode>1)&&!s.back){let p=s.cam.position,_=this.cars[s.own].g,m=s.camH||0,g=Math.sin(m),v=Math.cos(m);this.cars.forEach((M,y)=>{if(y===s.own||!M.g.visible)return;let A=M.g.position.x-p.x,S=M.g.position.z-p.z,x=A*g+S*v,b=Math.abs(-A*v+S*g);x>-4&&x<4.3&&b<2.1&&d.push(y)}),d.length&&this.hideCars(d,!0)}n.render(this.s,s.cam),d.length&&this.hideCars(d,!1),f&&this.hideCars([s.own],!1),c&&(c.scissorTest=!1,c.viewport.set(0,0,t,e),c.scissor.set(0,0,t,e))}n.setScissorTest(!1),n.getRenderTarget()||n.setViewport(0,0,t,e)}hideCars(t,e){let n=this.zero||(this.zero=new ye().makeScale(0,0,0));for(let s of t)this.cars[s].g.visible=!e,[[this.wT,s],[this.wR[this.cars[s].rim],this.cars[s].rs]].forEach(([r,a],o)=>{let l=o?1+this.cars[s].rim:0;for(let c=a*4;c<a*4+4;c++){let h=l*100+c;e?((this.sv=this.sv||{})[h]=this.sv[h]||new ye,r.getMatrixAt(c,this.sv[h]),r.setMatrixAt(c,n)):r.setMatrixAt(c,this.sv[h])}});for(let s of this.wA)s.instanceMatrix.needsUpdate=!0}draw(t){if(this.views=t,this.cmp){this.r.info.autoReset=!1,this.r.info.reset();let e=this.fin.u,n=t.length===1&&t[0].sp||0;e.b.value=Math.min(1,n*.9),e.vg.value=t.length===1?1:0,e.tm.value=this.time%1,this.cmp.render()}else this.drawViews(this.W,this.H)}},gp=["Yak\u0131n takip","Uzak takip","Kaput","\u0130\xE7eriden","Tampon"],dc=class{constructor(){this.cam=new fn(60,1.7,.3,2600),this.h=null,this.sh=0,this.look=new B,this.dip=0,this.dv=0,this.n=0,this.e=new zn(0,0,0,"YXZ"),this.pp=new B,this.lk=0}kick(t){this.sh=Math.min(1.2,this.sh+t)}land(t){this.dv-=Math.min(9,t*.45),t>11&&this.kick(Math.min(.5,(t-9)*.045))}update(t,e,n={}){let s=n.mode|0,r=Math.atan2(t.vl||0,Math.max(10,Math.abs(t.v)));(this.h===null||n.snap)&&(this.h=t.h,this.y=t.y,this.v=t.v,this.sd=0,this.nz=0,this.ph=t.h,this.yr=0);let a=t.h-r*.35-this.h;a=Math.atan2(Math.sin(a),Math.cos(a)),this.h+=a*(1-Math.exp(-e*(t.drift>.3?5.5:9)));let o=t.h-this.ph;o=Math.atan2(Math.sin(o),Math.cos(o)),this.ph=t.h,e>0&&(this.yr+=(o/e-this.yr)*(1-Math.exp(-e*5))),this.y+=(t.y-this.y)*(1-Math.exp(-e*(t.air?8:18))),this.v+=(t.v-this.v)*(1-Math.exp(-e*3.5)),this.sh*=Math.exp(-e*6);let l=t.nitro>0?1:t.bo?.6:0;this.nz+=(l-this.nz)*(1-Math.exp(-e*4)),this.dv+=(-120*this.dip-14*this.dv)*e,this.dip+=this.dv*e,this.n+=e*29;let c=Math.min(1.3,Math.max(0,this.v)/62),h=this.sh*this.sh*.42,f=_=>Math.sin(this.n*_)*Math.cos(this.n*_*.73+_)*h,u=n.geo,d=n.back?Math.PI:0,p;if(s<2||!u){let _=s===1,m=(_?7.9:5.5)+c*.55+this.nz*.45,g=(_?2.75:1.95)+(t.air?.25:0),v=this.h+d,M=Math.sin(v),y=Math.cos(v),A=d?0:Math.max(-1.6,Math.min(1.6,-this.yr*2.1));this.cam.position.set(t.x-M*m+f(1.3),this.y+g+this.dip*.4+f(1.7),t.z-y*m+f(1.1)),this.look.set(t.x+M*8-y*A,this.y+(_?.9:1)+this.dip*.2,t.z+y*8+M*A),this.cam.near!==.3&&(this.cam.near=.3),this.cam.up.set(0,1,0),this.cam.lookAt(this.look),h>.01&&this.cam.rotateZ(f(.9)*.05),p=56+c*9+this.nz*7+(n.wide?4:0)}else{let _=s===2?u.hood:s===3?u.eye:u.front;this.e.set(t.pitch*(s===3?.85:1),t.h,-(t.roll||0)*(s===3?.7:1)),this.pp.set(_[0],_[1]+(t.sus||0)*.4+this.dip*.08,d&&s===4?u.back[0]-.1:_[2]).applyEuler(this.e),this.cam.position.set(t.x+this.pp.x+f(1.3)*.4,t.y+this.pp.y+f(1.7)*.4,t.z+this.pp.z+f(1.1)*.4),this.lk+=((d?0:-this.yr*.22-r*.3)-this.lk)*(1-Math.exp(-e*7)),this.e.set(-t.pitch*(s===3?.85:1)-.035,t.h+Math.PI+d+this.lk,(t.roll||0)*(s===3?.6:.85)),this.cam.quaternion.setFromEuler(this.e);let m=s===3?.05:.12;this.cam.near!==m&&(this.cam.near=m),p=(s===3?66:62)+c*8+this.nz*7}this.cam.fov+=(p-this.cam.fov)*(n.snap?1:1-Math.exp(-e*4.5)),this.sp=Math.max(0,c-.9)*.7+this.nz*.7}};function xp(i,t,e){if(e.c===t.n)e.t==="hit"?i.kick(.4*Math.min(1.6,e.p)):e.t==="boom"?i.kick(1.2):e.t==="land"?i.land(e.p):e.t==="scrape"&&e.p>7&&i.kick(Math.min(.35,e.p*.014));else if((e.t==="boom"||e.t==="burst"&&e.k!=="atis")&&e.x!==void 0){let n=Math.hypot(e.x-t.x,e.z-t.z);n<22&&i.kick(.75*(1-n/22))}}var pc=class{constructor(t){let e=this.r=new Ra({canvas:t,antialias:!0});e.setPixelRatio(Math.min(2,devicePixelRatio||1)),e.toneMapping=or,e.toneMappingExposure=.8,e.shadowMap.enabled=!0,e.shadowMap.type=Qi,this.s=new Ri,this.s.background=new zt("#15171a"),this.s.fog=new Vr("#15171a",11,24);let n=xu(e,lc.sanayi,1024);this.s.environment=_u(e,n,1).texture,this.s.environmentIntensity=.62;let s=new ir("#fff1e0",2.6);s.position.set(4,7,3),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16}),s.shadow.bias=-6e-4,s.shadow.radius=5,this.s.add(s),this.cam=new fn(27,1.6,.1,60),this.wg=Su(),this.M=wu("yuksek"),this.tl=new rn({color:"#b3120f"}),this.a=.7,this.g=null;let r=new de(new ms(26,48),new Tn({color:"#2a2c2f",roughness:.42,metalness:.1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.s.add(r);let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,20,64,64,64);l.addColorStop(0,"#fff"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,128,128),this.ug=new de(new qe(4,6.4),new rn({map:new Ii(a),blending:Vn,transparent:!0,depthWrite:!1})),this.ug.rotation.x=-Math.PI/2,this.ug.position.y=.01}set(t){let e=JSON.stringify(t);if(e===this.k)return;this.k=e;let n=bu(on[t.car].id),s=new wn;this.g&&(this.s.remove(this.g),this.pm.dispose());let r=this.pm=hc("yuksek",xn[t.col],t.kap),a=this.M;for(let[l,c]of[["paint",r],["trim",a.trim],["dark",a.dark],["hl",a.hl],["tl",this.tl],["glass",a.glass]]){let h=new de(n.lod[0][l],c);h.castShadow=!0,h.receiveShadow=!0,s.add(h)}for(let l=0;l<4;l++)for(let[c,h]of[[this.wg.tire,a.tire],[this.wg.rims[t.rim|0],a.rim]]){let f=new de(c,h);f.position.set((l%2?1:-1)*n.tr[l<2?0:1],n.wr,n.wb[l<2?0:1]),f.scale.setScalar(n.wr),l<2&&(f.rotation.y=.3),f.castShadow=!0,s.add(f)}let o=Da[t.neon|0][1];this.ug.visible=!!o,o&&this.ug.material.color.set(o==="oto"?xn[t.col]:o).multiplyScalar(.4),s.add(this.ug),this.s.add(s),this.g=s}draw(t){let e=this.r.domElement,n=e.clientWidth,s=e.clientHeight;if(!n||!s||!this.g)return;(this.w!==n||this.h!==s)&&(this.w=n,this.h=s,this.r.setSize(n,s,!1),this.cam.aspect=n/s,this.cam.updateProjectionMatrix()),this.a+=t*.35;let r=Math.max(9,13.5/this.cam.aspect);this.cam.position.set(Math.sin(this.a)*r,1.9,Math.cos(this.a)*r),this.cam.lookAt(0,.62,0),this.r.render(this.s,this.cam)}};var vp=new URLSearchParams(location.search),yp=window.VOLTAJ_AYAR||{},_p=vp.get("mq"),py=_p?[_p]:yp.mqtt||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],yr=new TextEncoder,my=new TextDecoder,mc=i=>{let t=yr.encode(i);return[t.length>>8,t.length&255,...t]},gc=(i,t)=>{let e=t.length,n=[];do{let r=e&127;e>>=7,e&&(r|=128),n.push(r)}while(e);let s=new Uint8Array(1+n.length+t.length);return s[0]=i,s.set(n,1),s.set(t,1+n.length),s},gy=self.crypto&&crypto.subtle,Iu=class{constructor(t){this.q=Promise.resolve(),this.last=0,this.ready=gy?(async()=>{let e=await crypto.subtle.importKey("raw",yr.encode(t),"PBKDF2",!1,["deriveBits"]),n=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:yr.encode("voltaj-v2"),iterations:6e4,hash:"SHA-256"},e,384));this.topic="voltaj/v2/"+[...n.slice(0,16)].map(s=>s.toString(16).padStart(2,"0")).join(""),this.k=await crypto.subtle.importKey("raw",n.slice(16),"AES-GCM",!1,["encrypt","decrypt"])})():Promise.reject(Error("https")),this.ready.catch(()=>{})}seal(t,e,n){t=Object.assign({},t,{_n:this.last=Math.max(this.last+1,Date.now())}),this.q=this.q.then(async()=>{let s=crypto.getRandomValues(new Uint8Array(12)),r=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:s,additionalData:yr.encode(e)},this.k,yr.encode(JSON.stringify(t)))),a=new Uint8Array(12+r.length);a.set(s),a.set(r,12),n(a)}).catch(()=>{})}async open(t,e){if(t.length<29||t.length>6e4)return null;try{return JSON.parse(my.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12),additionalData:yr.encode(e)},this.k,t.slice(12))))}catch{return null}}},Lu=class{constructor(t,e,n,s){this.url=t,this.topics=e,this.on=n,this.up=s,this.ok=!1,this.dead=!1,this.open()}open(){if(this.dead)return;let t;try{t=this.w=new WebSocket(this.url,"mqtt")}catch{return}t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>t.send(gc(16,[...mc("MQTT"),4,2,0,40,...mc("vj"+Math.random().toString(36).slice(2,12))])),t.onmessage=e=>{let n=new Uint8Array(e.data),s=new Uint8Array(this.buf.length+n.length);s.set(this.buf),s.set(n,this.buf.length),this.buf=s,this.read()},t.onclose=()=>{this.ok=!1,clearInterval(this.pi),this.up&&this.up(!1),this.dead||setTimeout(()=>this.open(),2500)}}read(){for(;;){let t=this.buf;if(t.length<2)return;let e=1,n=0,s=0,r;do{if(e>=t.length)return;r=t[e++],n|=(r&127)<<s,s+=7}while(r&128);if(t.length<e+n)return;let a=t[0]>>4,o=t.slice(e,e+n);if(this.buf=t.slice(e+n),a===2){if(o[1]!==0)continue;let l=[0,1];for(let c of this.topics)l.push(...mc(c),0);this.w.send(gc(130,l)),this.pi=setInterval(()=>{try{this.w.send(gc(192,[]))}catch{}},25e3)}else if(a===9)this.ok=!0,this.up&&this.up(!0);else if(a===3){let l=o[0]<<8|o[1];this.on(o.slice(2+l),this)}}}pub(t,e){if(!this.ok||this.w.readyState!==1)return;let n=mc(t),s=new Uint8Array(n.length+e.length);s.set(n),s.set(e,n.length),this.w.send(gc(48,s))}close(){this.dead=!0;try{this.w.close()}catch{}}},xy={iceServers:yp.ice||[{urls:"stun:stun.l.google.com:19302"}]},_y=typeof RTCPeerConnection<"u"&&!vp.has("nortc"),vy=i=>new Promise(t=>{if(i.iceGatheringState==="complete")return t();let e=setTimeout(t,1800);i.addEventListener("icegatheringstatechange",()=>{i.iceGatheringState==="complete"&&(clearTimeout(e),t())})});var xc=class{constructor(t,e,n,s){this.id=e,this.key=n,this.h=s,this.last=0,this.ping=0,this.m=[],this.n=0,this.w=Math.random().toString(36).slice(2,9),this.box=new Iu(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=py.map(r=>new Lu(r,[this.T+"/p/"+e],(a,o)=>this.box.open(a,e).then(l=>{!l||!(l._n>this.n)||(this.n=l._n,!this.use&&l.t!=="q"&&(this.use=o),this.on(l))}),a=>{a&&s.up()}))},()=>s.fail()),this.iv=setInterval(()=>{!this.joined||this.off||(this.k=(this.k||0)+1,this.kt=performance.now(),this.send({t:"p",p:this.k}),Date.now()-this.last>4e3&&(this.use=null,s.lost()))},1e3)}stop(){this.off=!0,clearInterval(this.iv),this.pc&&this.pc.close();for(let t of this.m)t.close()}on(t){if(!this.off){if(this.last=Date.now(),t.t==="q"){t.k===this.k&&(this.ping=performance.now()-this.kt);return}if(t.t==="baska"){t.w!==this.w&&(this.stop(),this.h.other());return}if(t.t==="ans"){this.pc&&this.pc.signalingState==="have-local-offer"&&this.pc.setRemoteDescription({type:"answer",sdp:t.sdp}).catch(()=>{});return}this.h.msg(t)}}get direct(){return!!(this.r&&this.r.readyState==="open")}async rtc(){if(!(!_y||this.direct||this.busy||this.off)){this.busy=!0;try{this.pc&&this.pc.close();let t=this.pc=new RTCPeerConnection(xy),e=t.createDataChannel("f",{ordered:!1,maxRetransmits:0}),n=t.createDataChannel("r");e.onmessage=n.onmessage=s=>{try{this.on(JSON.parse(s.data))}catch{}},n.onopen=()=>{this.r=n,this.f=e,this.tries=0,this.h.direct(!0)},n.onclose=()=>{this.r===n&&(this.r=this.f=null,this.h.direct(!1),setTimeout(()=>this.rtc(),1200))},await t.setLocalDescription(await t.createOffer()),await vy(t),this.relay({t:"offer",sdp:t.localDescription.sdp})}catch{}setTimeout(()=>{this.busy=!1,!this.direct&&(this.tries=(this.tries||0)+1)<4&&this.rtc()},7e3)}}relay(t){this.box.seal(Object.assign({},t,{_i:this.id,_k:this.key,_w:this.w}),"h",e=>{if(this.use)this.use.pub(this.T+"/h",e);else for(let n of this.m)n.pub(this.T+"/h",e)})}send(t,e){let n=e?this.f||this.r:this.r;n&&n.readyState==="open"?n.send(JSON.stringify(t.t==="hi"?Object.assign({_w:this.w},t):t)):this.relay(t)}};var yi=(i,t,e)=>i<t?t:i>e?e:i,Mr=[1100,2e3,3200,4700,6400,8200],Mp=[0,1,2,3,0,1,2,3],_c=[0,15,25,35.5,47,59,96],vc=class{constructor(){this.on=!0,this.eng=[],this.v={motor:.6,efekt:.8},this.B=null,this.last={}}start(){if(this.x){this.x.resume&&this.x.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-16,this.out.ratio.value=5,this.g=e.createGain(),this.g.gain.value=this.on?.85:0,this.out.connect(this.g),this.g.connect(e.destination),this.mo=e.createGain(),this.fx=e.createGain(),this.mo.connect(this.out),this.fx.connect(this.out),this.vol(),e.resume&&e.resume(),hp().then(n=>{let s=new DataView(n),r=s.getUint32(0,!0),a=s.getUint32(4,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,r))),l=8+r;this.B={};for(let c of o){let h=new Int16Array(n,l+c.o*2,c.n),f=e.createBuffer(1,c.n,a),u=f.getChannelData(0);for(let d=0;d<c.n;d++)u[d]=h[d]/32768;this.B[c.k]=f}}).catch(()=>{})}vol(t,e){t!==void 0&&(this.v.motor=t),e!==void 0&&(this.v.efekt=e),this.x&&(this.mo.gain.value=this.v.motor*this.v.motor*1.5,this.fx.gain.value=this.v.efekt*this.v.efekt*1.35)}mute(t){this.on=!t,this.x&&(this.g.gain.value=t?0:.85)}loop(t,e){let n=this.x,s=n.createBufferSource(),r=n.createGain();return s.buffer=this.B[t],s.loop=!0,r.gain.value=0,s.connect(r),r.connect(e),s.start(0,Math.random()*s.buffer.duration*.9),{s,g:r}}play(t,e=1,n=1,s=0,r=0){if(!this.B||!this.B[t]||e<.02)return;let a=this.x,o=a.currentTime;if(this.last[t]&&o-this.last[t]<.045)return;this.last[t]=o;let l=a.createBufferSource(),c=a.createGain();l.buffer=this.B[t],l.playbackRate.value=n*(.96+Math.random()*.08),c.gain.value=Math.min(1,e);let h=l;if(r){let f=a.createBiquadFilter();f.type="lowpass",f.frequency.value=r,h.connect(f),h=f}if(s&&a.createStereoPanner){let f=a.createStereoPanner();f.pan.value=yi(s,-.8,.8),h.connect(f),h=f}h.connect(c),c.connect(this.fx),l.start()}mk(t){let e=this.x,n=Mp[t.car||0],s=e.createBiquadFilter(),r=e.createGain();return s.type="lowpass",s.frequency.value=900,s.Q.value=.3,r.gain.value=0,s.connect(r),r.connect(this.mo),{t:n,f:s,g:r,L:Mr.map(o=>this.loop("e"+n+"_"+o,s)),sk:this.loop("lastik",this.fx),wi:this.loop("ruzgar",this.fx),ro:this.loop("yol",this.fx),rpm:1100,gear:1,cut:0,ld:0}}kill(t){for(let e of[...t.L,t.sk,t.wi,t.ro]){try{e.s.stop()}catch{}e.g.disconnect()}t.g.disconnect()}engines(t){if(!this.x||!this.B)return;let e=this.x.currentTime,n=yi(e-(this.te||e),0,.1);for(this.te=e;this.eng.length>t.length;)this.kill(this.eng.pop());t.forEach((s,r)=>{let a=this.eng[r];(!a||a.t!==Mp[s.car||0])&&(a&&this.kill(a),a=this.eng[r]=this.mk(s));let o=1/Math.sqrt(t.length),l=Math.max(0,Math.abs(s.v)),c=s.dead>0||s.dead===8,h=a.t===3?8300:a.t===0?7400:6300;!c&&!s.air&&(l>_c[a.gear]*1&&a.gear<6?(a.gear++,a.cut=.13,this.play("vites",.16*o)):a.gear>1&&l<_c[a.gear-1]*.86&&a.gear--);let f=_c[a.gear-1]*.52,u=yi((l-f)/(_c[a.gear]-f),0,1),d=(s.in&&s.in.g||s.bo||s.nitro>0)&&!(s.in&&s.in.b&&!(s.drift>.3))?1:0,p=1050+(h-1050)*(.24+.76*u)*(a.gear===1?yi(l/7+.3,.3,1):1);s.air&&d&&(p=h*.97),s.drift>.3&&(p=Math.min(h,p*1.08)),l<1.5&&(p=d?2600:1050),a.cut=Math.max(0,a.cut-n),a.rpm+=(p-a.rpm)*(1-Math.exp(-n*(a.cut>0?22:10))),a.ld+=((a.cut>0?.15:d?1:.28)-a.ld)*(1-Math.exp(-n*14));let _=yi(a.rpm,900,9e3),m=0;for(;m<4&&_>Mr[m+1];)m++;let g=yi((_-Mr[m])/(Mr[m+1]-Mr[m]),0,1);a.L.forEach((M,y)=>{M.s.playbackRate.setTargetAtTime(yi(_/Mr[y],.45,2.2),e,.02),M.g.gain.setTargetAtTime(y===m?Math.cos(g*1.5708):y===m+1?Math.sin(g*1.5708):0,e,.03)}),a.f.frequency.setTargetAtTime((520+_*.36)*(.55+.75*a.ld),e,.04),a.g.gain.setTargetAtTime(c?0:(.13+.27*a.ld+.06*_/8e3)*o,e,.05);let v=s.drift>.3&&!s.air?yi(Math.abs(s.vl||0)/13,0,1):s.in&&s.in.b&&l>18&&!s.air?.35:0;a.sk.g.gain.setTargetAtTime(c?0:v*.17*o,e,.07),a.sk.s.playbackRate.setTargetAtTime(.82+v*.16+l/600,e,.08),a.wi.g.gain.setTargetAtTime(c?0:Math.pow(l/65,2)*.13*o*(s.bo||s.nitro>0?1.5:1),e,.1),a.wi.s.playbackRate.setTargetAtTime(.7+l/110,e,.1),a.ro.g.gain.setTargetAtTime(c||s.air?0:yi(l/60,0,1)*.13*o,e,.05),a.ro.s.playbackRate.setTargetAtTime(.6+l/90,e,.1)})}events(t,e){if(!this.x||!this.B)return;let n=0;for(let s of t){let r=e(s),a=(l,c,h,f)=>this.play(l,c*r*r,h,0,f||(r<.55?1400+r*5e3:0)),o=r>.9;if(s.t==="beep"?this.play("say",.5):s.t==="go"&&this.play("basla",.6),s.t==="kill"&&o&&this.play("al",.5,.7),!(r<.12))switch(s.t){case"boom":a("patla",.95);break;case"burst":s.k==="varil"?a("varil",.9):s.k==="atis"?a("carp2",.4,1.3):a("patla2",.8);break;case"wave":a("dalga",.7);break;case"hit":a(s.p>1.2?"carp":"carp2",.55);break;case"scrape":n++<2&&(s.p>9?a("carp",Math.min(.6,s.p*.028),.9):a("surt",Math.min(.28,.05+s.p*.02)));break;case"pick":o&&this.play("al",.35);break;case"use":({nitro:()=>a("nitro",.65),gudum:()=>a("fuze",.6),atis:()=>a("atis",.5),kalkan:()=>a("kalkan",.45),tamir:()=>a("tamir",.45),mayin:()=>a("mayin",.5),simsek:()=>a("mayin",.3)}[s.k]||(()=>{}))();break;case"bolt":a("simsek",.75);break;case"zap":a("carp2",.4,1.4);break;case"block":a("kalkan",.4,1.3);break;case"sbreak":s.q||a("kirik",.55);break;case"land":s.p>4&&a("inis",Math.min(.6,s.p*.035));break;case"fall":a("patla2",.5,.6);break;case"near":case"dodge":o&&this.play("gec",.5);break;case"jumpok":break;case"lock":o&&this.play("kilit",.4);break;case"lap":o&&this.play("tur",.4);break;case"fin":o&&this.play("bitis",.6);break;case"cyc":o&&this.play("kilit",.22,1.3)}}}alarm(t){if(!this.x||!this.B)return;let e=this.x.currentTime;t<150&&e>(this.al||0)&&(this.al=e+yi(t/110,.16,.7),this.play("uyari",.3,t<30?1.25:1))}ambient(t,e){if(!this.x||!this.B)return;let n=this.x.currentTime;if(!this.am){this.am={};for(let s of["deniz","sehir"])this.am[s]=this.loop(s,this.fx)}this.am.deniz.g.gain.setTargetAtTime(t==="sahil"?.09*e:0,n,.8),this.am.sehir.g.gain.setTargetAtTime(t==="sahil"?0:.07*e,n,.8)}};var pe=(i,t,...e)=>{let n=document.createElement(i);t&&(n.className=t);for(let s of e)s!=null&&n.append(s);return n},nn=(i,t)=>{t=String(t),i._v!==t&&(i._v=t,i.textContent=t)};var yc=class{constructor(t=300){let e=1e9,n=-1e9,s=1e9,r=-1e9;for(let d=0;d<le;d++)e=Math.min(e,$e[d]),n=Math.max(n,$e[d]),s=Math.min(s,je[d]),r=Math.max(r,je[d]);e-=20,n+=20,s-=20,r+=20,this.x0=e,this.z0=s,this.c=pe("canvas","map");let a=this.k=(t-28)/(n-e);this.c.width=t,this.c.height=Math.round((r-s)*a+28);let o=this.b=document.createElement("canvas");o.width=t,o.height=this.c.height;let l=o.getContext("2d");l.lineJoin="round";let c=()=>{l.beginPath();for(let d=0;d<=le;d+=4){let[p,_]=this.p($e[d%le],je[d%le]);d?l.lineTo(p,_):l.moveTo(p,_)}l.closePath()};c(),l.strokeStyle="rgba(14,16,18,.7)",l.lineWidth=12,l.stroke(),c(),l.strokeStyle="#eceef0",l.lineWidth=5,l.stroke(),l.lineWidth=3,l.strokeStyle="#e3bb4f",l.beginPath();let h=0;for(let d=0;d<le;d+=2){let p=Sn[d];if(p!==p||Math.abs(p)<9){h=0;continue}let[_,m]=this.p($e[d]-Un[d]*p,je[d]+Nn[d]*p);h++?l.lineTo(_,m):l.moveTo(_,m)}l.stroke();let[f,u]=this.p($e[0],je[0]);l.fillStyle="#c8371f",l.fillRect(f-2.5,u-10,5,20)}p(t,e){return[this.c.width-14-(t-this.x0)*this.k,this.c.height-14-(e-this.z0)*this.k]}draw(t,e){let n=this.c.getContext("2d");n.clearRect(0,0,this.c.width,this.c.height),n.drawImage(this.b,0,0);let s=(r,a,o)=>{let[l,c]=this.p(r.x,r.z);n.beginPath(),n.arc(l,c,a,0,7),n.fillStyle=o,n.fill()};for(let r of t)r!==e&&!r.human&&s(r,4.5,xn[r.col]);for(let r of t)r!==e&&r.human&&(s(r,8,"#fff"),s(r,6,xn[r.col]));e&&(s(e,10,"#fff"),s(e,7,xn[e.col]))}};var yy=[["H\u0131z",i=>(i.top-58)/10],["\u0130vme",i=>(i.acc-19)/12],["Yol tutu\u015F",i=>(i.grip-31)/16],["Z\u0131rh",i=>i.hp/185],["Drift",i=>i.dr/1.65]],Mc=class{constructor(t,e,n,s){this.o=e,this.xp=n,this.on=s;let r=this.cv=pe("canvas","gcv");r.setAttribute("aria-label","Se\xE7ili ara\xE7"),this.nm=pe("b","gn"),this.tg=pe("span","gt"),this.kl=pe("p","gk");let a=(c,h,f)=>{let u=pe("button","",c);return u.type="button",u.setAttribute("aria-label",f),u.onclick=h,u};this.cm=pe("div","gst"),this.list=pe("div","gl",...on.map((c,h)=>{let f=pe("button","gc",pe("b","",c.name),pe("span","",c.tag));return f.type="button",f.onclick=()=>this.pick(h),f}));let o=(c,h,f)=>pe("div","gr",pe("small","",f),pe("div","gsw",...h.map((u,d)=>{let p=pe("button");return p.type="button",p._k=c,p._i=d,p.style.background=u==="oto"?"linear-gradient(135deg,#a3161c,#12427e)":u||"#3a4046",p.setAttribute("aria-label",f+" "+(d+1)),p.onclick=()=>{this.o[c]=d,this.draw(1)},p}))),l=(c,h,f)=>{let u=pe("b"),d=pe("div","gr gop",pe("small","",f),pe("div","",a("\u2039",()=>p(-1),"\xD6nceki "+f),u,a("\u203A",()=>p(1),"Sonraki "+f))),p=_=>{this.o[c]=(this.o[c]+_+h.length)%h.length,this.draw(1)};return d._u=()=>{u.textContent=h[this.o[c]]},d};this.ops=[l("kap",rp,"Kaplama"),l("rim",sp,"Jant")],this.sws=[o("col",xn.slice(0,10),"Renk"),o("neon",Da.map(c=>c[1]),"Neon"),o("nit",ec.map(c=>c[1]),"Nitro")],t.replaceChildren(pe("div","gv",r,pe("div","gh",this.nm,this.tg),a("\u2039",()=>this.nav(-1),"\xD6nceki ara\xE7"),a("\u203A",()=>this.nav(1),"Sonraki ara\xE7")),this.kl,this.cm,this.list,...this.sws,...this.ops),t.querySelectorAll(".gv>button")[0].className="gp",t.querySelectorAll(".gv>button")[1].className="gp r",this.see=e.car,this.draw()}open(t){return this.xp()>=on[t].xp}nav(t){this.pick((this.see+t+on.length)%on.length)}pick(t){this.see=t,this.open(t)?(this.o.car=t,this.draw(1)):this.draw()}draw(t){let e=on[this.see],n=on[this.o.car],s=this.open(this.see);this.nm.textContent=e.name,this.tg.textContent=e.tag,this.kl.textContent=s?"":`Kilitli: ${e.xp.toLocaleString("tr")} puanda a\xE7\u0131l\u0131r. \u015Eu an ${this.xp().toLocaleString("tr")} puan\u0131n var.`,this.cm.replaceChildren(...yy.map(([r,a])=>{let o=Math.max(.04,Math.min(1,a(e))),l=Math.max(.04,Math.min(1,a(n))),c=pe("u"),h=pe("i");return c.style.width=o*100+"%",h.style.left=l*100+"%",pe("div","",pe("small","",r),pe("p","",c,this.see!==this.o.car?h:null))})),[...this.list.children].forEach((r,a)=>{r.className="gc"+(a===this.see?" on":"")+(this.open(a)?"":" kl")});for(let r of this.sws)for(let a of r.lastChild.children)a.classList.toggle("on",this.o[a._k]===a._i);for(let r of this.ops)r._u();t===1&&this.on(this.o)}async start(){if(this.raf||this.go)return;this.go=1;try{if(await gu(),!this.go)return;this.sr||(this.sr=new pc(this.cv))}catch{this.cv.style.display="none",this.go=0;return}if(this.go=0,this.raf)return;let t=performance.now(),e=n=>{this.raf=requestAnimationFrame(e),this.sr.set({...this.o,car:this.see}),this.sr.draw(Math.min(.1,(n-t)/1e3)),t=n};this.raf=requestAnimationFrame(e)}stop(){this.go=0,cancelAnimationFrame(this.raf),this.raf=0}},bc=i=>({car:Math.max(0,Math.min(on.length-1,i.car|0)),col:Math.max(0,Math.min(9,i.col|0)),rim:Math.max(0,Math.min(3,i.rim|0)),neon:Math.max(0,Math.min(6,i.neon|0)),kap:Math.max(0,Math.min(5,i.kap|0)),nit:Math.max(0,Math.min(3,i.nit|0))});var Ft=i=>document.getElementById(i),zi=document.body,Ye={get(i){try{return localStorage.getItem("voltaj."+i)}catch{return null}},set(i,t){try{localStorage.setItem("voltaj."+i,t)}catch{}}},Sr=location.hash.slice(1).toUpperCase().replace(/[^A-Z0-9]/g,""),Ie=null,yn={st:0,g:0,b:0,n:0},bp="",Du=0,My=null,As=null,vn=null,br=null,Ts=null,Sc=0,Oa=[],ki=new vc,ss=!1,Mi=!1,Nu=null,Rc=null,Pc=!1,Sp=i=>{let t=new Uint8Array(i);return(self.crypto||{getRandomValues:e=>e.forEach((n,s)=>e[s]=Math.random()*256)}).getRandomValues(t),[...t].map(e=>(e%36).toString(36)).join("")},wc=Ye.get("id"),Tc=Ye.get("key");(!wc||!Tc)&&(wc="t"+Sp(11),Tc=Sp(20),Ye.set("id",wc),Ye.set("key",Tc));var Lc=()=>+(Ye.get("xp")||0),Ap={};try{Ap=JSON.parse(Ye.get("gorunum")||'{"col":1}')}catch{}var _e={name:Ye.get("ad")||"",...bc(Ap),oto:Ye.get("oto")!=="0",tilt:!1,inv:Ye.get("ters")==="1"};on[_e.car].xp>Lc()&&(_e.car=0);window.K={get gar(){return ws},get net(){return Ie},st:yn,get R(){return As},P:_e,get W(){return vn}};var wr=i=>{let t=["dogrudan","kopuk","manuel"].filter(e=>zi.classList.contains(e));i.split(" ")[0]!==zi.className.split(" ")[0]&&window.scrollTo(0,0),zi.className=i+" "+t.join(" ")},Uu=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}};Ft("ad").value=_e.name;Ft("kodg").value=Sr;Sr&&(Ft("kodk").style.display="none");var ws=new Mc(Ft("garaj"),_e,Lc,()=>{Ye.set("gorunum",JSON.stringify(bc(_e))),Ie&&Ie.joined&&!Mi&&Fa()});ws.start();var Fa=()=>Ie.send({t:"hi",name:_e.name,...bc(_e),xp:Lc()});Ft("katil").onclick=()=>{if(_e.name=Ft("ad").value.trim()||"Oyuncu",Sr=Sr||Ft("kodg").value.toUpperCase().replace(/[^A-Z0-9]/g,""),Sr.length!==6){Ft("hata").textContent="TV ekran\u0131ndaki 6 haneli kodu yaz.";return}Ye.set("ad",_e.name),ki.start(),Ft("hata").textContent="Ba\u011Flan\u0131yor\u2026",Ft("katil").disabled=!0;try{let e=document.documentElement,n=e.requestFullscreen||e.webkitRequestFullscreen,s=n&&n.call(e);s&&s.then&&s.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}catch{}if(Ie)return Fa();Ie=new xc(Sr,wc,Tc,{up(){Fa()},lost(){Pc=!0,Ip=0,zi.classList.add("kopuk"),Fa()},other(){Ec(),Mi=!1,wr("giris"),Ft("hata").textContent="Bu telefon ba\u015Fka bir sekmede oyuna kat\u0131ld\u0131. Buradan devam etmek i\xE7in sayfay\u0131 yenile.",Ft("katil").disabled=!0},fail(){Ft("hata").textContent="Telefon ba\u011Flant\u0131s\u0131 i\xE7in adres https olmal\u0131."},direct(e){zi.classList.toggle("dogrudan",e),e&&(Pc=!1)},msg:by});let i=0,t=setInterval(()=>{if(Ie.joined)return clearInterval(t);++i>9?(clearInterval(t),Ft("hata").textContent="TV bulunamad\u0131. Kodu ve internet ba\u011Flant\u0131s\u0131n\u0131 kontrol edip sayfay\u0131 yenile.",Ft("katil").disabled=!1):Fa()},1100)};function by(i){if(Pc&&(Pc=!1,zi.classList.remove("kopuk")),i.t==="dolu"){Ft("hata").textContent="Oda dolu (10 oyuncu).";return}if(i.t==="lob"){Ie.joined||(Ie.joined=!0,Ie.rtc()),(i.me.col!==_e.col||i.me.car!==_e.car)&&(_e.col=i.me.col,_e.car=i.me.car,ws.see=_e.car,ws.draw()),nn(Ft("no"),i.me.n),Ft("no").style.background=xn[i.me.col],nn(Ft("adim"),i.me.name),My=i,Ft("kaptan").style.display=i.cap?"":"none",Ft("bekle").style.display=i.cap?"none":"",nn(Ft("k-bot"),i.cfg.bots),nn(Ft("k-zor"),{kolay:"Kolay",orta:"Orta",zor:"Zor"}[i.cfg.diff]),nn(Ft("k-tur"),i.cfg.laps),nn(Ft("k-pist"),Ia[i.cfg.pist].name),nn(Ft("pistad"),Ia[i.cfg.pist].name+" \xB7 "+i.cfg.laps+" tur"),Ft("hata").textContent="",Ft("ol").replaceChildren(...i.pl.map(t=>{let e=pe("i");return e.style.background=xn[t[2]],pe("li",t[3]?"":"kop",e,t[0])})),Ft("k-lobi").style.display=i.cap?"":"none",Ft("k-tek").style.display=i.cap?"":"none",i.mode==="lobi"?(Mi=!1,Ec(),wr("lobi"),ws.start()):i.mode==="yaris"&&!Mi&&wr("lobi izle");return}if(i.t==="start"){Rc=i;let t=!Mi;Mi=!0,ws.stop(),ss=i.view,Ts=i.me,Oa=[],t&&(yn.st=0),wr("yaris"+(ss?" gor":"")),Ft("slotlar").replaceChildren(...[0,1,2].map(()=>{let e=pe("img");return pe("div","slot",e,pe("u"))})),nn(Ft("d-tur"),"TUR 1/"+i.laps),ss?wy(i):Ec(),Ic();return}if(i.t==="h"){Sy(i);return}if(i.t==="s"){As&&As.push(i.s,performance.now());return}if(i.t==="e"){for(let t of i.e)Oa.push(t),t.c===Ts&&(t.t==="hit"||t.t==="boom")?Uu(t.t==="boom"?[120,40,200]:60):t.c===Ts&&/^(near|dtier|jumpok|land)$/.test(t.t)&&Uu(18);ss||(Oa=[]);return}if(i.t==="res"){if(Mi=!1,Ec(),wr("son"),nn(Ft("r-pos"),i.pos+"."),i.pts&&Ye.get("sonyaris")!==i.id){let t=Lc(),e=t+i.pts;Ye.set("sonyaris",i.id),Ye.set("xp",e);let n=on.filter(s=>s.xp>t&&s.xp<=e);nn(Ft("r-xp"),`+${i.pts} puan, toplam ${e.toLocaleString("tr")}`+(n.length?". A\xE7\u0131lan ara\xE7: "+n.map(s=>s.name).join(", "):"")),ws.draw()}Ft("r-l").replaceChildren(...i.res.map((t,e)=>{let n=pe("i");return n.style.background=xn[t[1]],pe("li",t[4]===Ts?"ben":"",pe("em","",e+1),n,pe("b","",t[0]),pe("s","",t[2]))}));return}}var Ac={},wp="";function Sy(i){nn(Ft("d-pos"),i.p),nn(Ft("d-n"),"/"+i.n),nn(Ft("d-tur"),i.f?"B\u0130TT\u0130":"TUR "+i.l+"/"+(Rc?Rc.laps:3)),nn(Ft("d-hiz"),i.v),Ft("d-hp").style.width=i.hp+"%",Ft("d-hp").style.background=i.hp<30?"#c9382c":i.hp<60?"#dba04a":"#8fd6a5",Ft("d-bo").style.width=i.b+"%",Ft("nitro").style.opacity=i.b>3?"":.45,Ac=i;let t=i.w?"G\xDCD\xDCM "+i.wd+" m \xB7 KA\xC7":i.mi?"MAYIN "+i.mi+" m":"";zi.classList.toggle("uyari",!!t),t&&nn(Ft("uyar"),t),i.w&&ss&&ki.alarm(i.wd),nn(Ft("d-pt"),i.pt+" puan");let e=i.s.join();if(e!==wp){wp=e,[...Ft("slotlar").children].forEach((s,r)=>{let a=i.s[r];if(s.className="slot"+(a?" on":""),a){let o=a.slice(0,-1);s.firstChild.src=Eu(o),s.style.color=gn[o].col,s.lastChild.textContent=o==="atis"?a.slice(-1):""}else s.lastChild.textContent=""});let n=i.s[0]&&i.s[0].slice(0,-1);Ft("ates").style.color=n?gn[n].col:"",nn(Ft("ates-ad"),n?gn[n].name:"Bo\u015F")}}var Tr=+(Ye.get("kamera")||0),Fu=!1,Ba=1,Dc=()=>+(Ye.get("hassas")||1);async function wy(i){try{if(await up("dusuk"),!Mi||Rc!==i)return;Ba=1,vn||(vn=new fc(Ft("c"),"dusuk")),vn.load(i.track),Nu=new yc(220),Ft("mapw").replaceChildren(Nu.c),As=new tc(i.cars,i.track),vn.setCars(i.cars),As.laps=i.laps,br=new dc,Ic(),cancelAnimationFrame(Sc);let t=performance.now(),e=.75,n=0,s=0,r=0,a=o=>{Sc=requestAnimationFrame(a);let l=Math.min(.1,(o-t)/1e3);t=o;let c=As.sample(performance.now());if(!c)return;let h=c.cars[Ts];h.lock=Ac.k===void 0?-1:Ac.k,h.lockT=Ac.kt||0;let f=Oa;Oa=[],vn.events(f),vn.update(c,l);for(let u of f)xp(br,h,u);for(let u of f)u.t==="beep"&&Ou(u.n),u.t==="go"&&Ou("BAS GAZA!");if(br.update(h,l,{mode:Tr,geo:vn.geo[h.car],back:Fu,snap:Ba}),Ba=0,vn.draw([{cam:br.cam,rect:[0,0,1,1],own:Ts,camH:br.h,sp:br.sp,mode:Tr,back:Fu}]),ki.events(f,u=>u.c===Ts?1:u.x===void 0?0:.6*(1-Math.hypot(u.x-h.x,u.z-h.z)/80)),ki.engines([h]),ki.x&&ki.ambient(Xt.theme,.7),r++%5===0&&Nu.draw(c.cars,h),n+=l,s++,n>2){let u=n/s*1e3;n=s=0,u>22&&vn.qs>.45&&(vn.qs*=.82,Ic())}};Sc=requestAnimationFrame(a)}catch{ss=!1,wr("yaris")}}function Ec(){cancelAnimationFrame(Sc),ki.engines([]),ki.x&&ki.ambient(Xt.theme,0),As=null}var Tp;function Ou(i){let t=Ft("soz");t.textContent=i,t.className="on",clearTimeout(Tp),Tp=setTimeout(()=>t.className="",900)}function Ic(){if(vn){vn.qs=vn.qs||.8;let i=Math.min(devicePixelRatio||1,2),t=innerWidth*i,e=innerHeight*i,n=Math.min(1,1280/Math.max(t,e));vn.resize(t*n,e*n,vn.qs)}}addEventListener("resize",()=>setTimeout(Ic,80));var Es=Ft("dir"),ka=null,Bu=0,Ep=Ft("topuz"),Cc=Ft("halka");Es.addEventListener("pointerdown",i=>{if(_e.tilt)return;ka=i.pointerId;try{Es.setPointerCapture(ka)}catch{}let t=Es.getBoundingClientRect();Bu=Math.max(t.left+84,Math.min(t.right-60,i.clientX)),Cc.style.left=Bu-t.left+"px",Cc.style.top=i.clientY-t.top+"px",Cc.classList.add("on"),Cp(i)});var Cp=i=>{if(i.pointerId!==ka)return;let t=Math.max(-1,Math.min(1,(i.clientX-Bu)/62));Ep.style.transform=`translate(-50%,-50%) translateX(${t*52}px)`,yn.st=Math.max(-1,Math.min(1,Math.sign(t)*Math.pow(Math.max(0,Math.abs(t)-.05)/.95,1.35)*[.8,1,1.25][Dc()]))};Es.addEventListener("pointermove",Cp);var Rp=i=>{i.pointerId===ka&&(ka=null,yn.st=0,Ep.style.transform="translate(-50%,-50%)",Cc.classList.remove("on"))};Es.addEventListener("pointerup",Rp);Es.addEventListener("pointercancel",Rp);var rs=(i,t)=>{i.addEventListener("pointerdown",e=>{e.preventDefault();try{i.setPointerCapture(e.pointerId)}catch{}i.classList.add("bas"),t(1)});for(let e of["pointerup","pointercancel"])i.addEventListener(e,()=>{i.classList.remove("bas"),t(0)})},ku=i=>t=>{t&&Ie&&(Ie.send({t:"a",k:i}),Uu(12))};rs(Ft("ates"),ku("f"));rs(Ft("arka"),ku("b"));rs(Ft("slotlar"),ku("c"));var Pp=0;rs(Ft("gaz"),i=>Pp=i);rs(Ft("fren"),i=>yn.b=i);rs(Ft("nitro"),i=>yn.n=i);rs(Ft("kam"),i=>{i&&(Tr=(Tr+1)%5,Ba=1,Ye.set("kamera",Tr),ss?Ty(gp[Tr]):Ie.send({t:"a",k:"v"}))});rs(Ft("geri"),i=>{Fu=!!i,Ba=1,ss||Ie.send({t:"a",k:i?"r":"R0"})});var Ty=i=>Ou(i),Ip=0,Ay=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function Ey(i){if(!_e.tilt)return;let t=i.accelerationIncludingGravity;if(!t||t.x===null)return;let e=(screen.orientation&&screen.orientation.angle!==void 0?screen.orientation.angle:window.orientation)||0,n,s=Ay?-1:1;e===90?n=t.y*s:e===270||e===-90?n=-t.y*s:n=-t.x*s;let r=Math.max(-1,Math.min(1,(_e.inv?-1:1)*n/[6.6,5.2,4][Dc()])),a=Math.sign(r)*Math.max(0,Math.abs(r)-.05)/.95;yn.st+=(a-yn.st)*.45}var za=()=>{zi.classList.toggle("manuel",!_e.oto),Ft("m-oto").textContent=_e.oto?"Otomatik gaz: a\xE7\u0131k":"Otomatik gaz: kapal\u0131",Ft("m-egim").textContent=_e.tilt?"Direksiyon: telefonu e\u011F":"Direksiyon: dokunmatik",Ft("m-hassas").textContent="Direksiyon hassasiyeti: "+["d\xFC\u015F\xFCk","orta","y\xFCksek"][Dc()],Ft("m-ters").style.display=_e.tilt?"":"none",Ft("m-ters").textContent=_e.inv?"E\u011Fim y\xF6n\xFC: ters":"E\u011Fim y\xF6n\xFC: normal",Es.classList.toggle("egim",_e.tilt)};Ft("m-hassas").onclick=()=>{Ye.set("hassas",(Dc()+1)%3),za()};Ft("m-oto").onclick=()=>{_e.oto=!_e.oto,Ye.set("oto",_e.oto?"1":"0"),za()};Ft("m-ters").onclick=()=>{_e.inv=!_e.inv,Ye.set("ters",_e.inv?"1":"0"),za()};Ft("m-egim").onclick=async()=>{if(!_e.tilt){try{if(typeof DeviceMotionEvent>"u"||DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=="granted")return}catch{return}addEventListener("devicemotion",Ey)}_e.tilt=!_e.tilt,yn.st=0,za()};Ft("ayar").onclick=()=>zi.classList.toggle("menu");document.querySelectorAll("[data-k]").forEach(i=>i.onclick=()=>{let[t,e]=i.dataset.k.split(",");Ie.send({t:"set",k:t,d:+e})});Ft("go").onclick=()=>Ie.send({t:"go"});Ft("k-tek").onclick=()=>Ie.send({t:"go"});Ft("k-lobi").onclick=()=>Ie.send({t:"lob"});setInterval(()=>{if(!Mi||!Ie)return;yn.g=_e.oto?yn.b&&Math.abs(yn.st)<.25?0:1:Pp;let i=[Math.round(yn.st*100)/100,yn.g?1:0,yn.b?1:0,yn.n?1:0],t=i.join(),e=performance.now(),n=Ie.direct?0:70,s=Ie.direct?120:400;(t!==bp&&e-Du>=n||e-Du>s)&&(bp=t,Du=e,i.push(++Ip),Ie.send({t:"in",v:i},!0))},25);document.addEventListener("visibilitychange",()=>{if(!document.hidden){try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}catch{}Ie&&Ie.joined&&!Ie.direct&&(Ie.tries=0,Ie.rtc())}});document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("touchmove",i=>{Mi&&i.preventDefault()},{passive:!1});document.addEventListener("dblclick",i=>i.preventDefault());za();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
