(()=>{typeof globalThis>"u"&&(self.globalThis=self);if(!Array.prototype.at){let n=function(t){return t=Math.trunc(t)||0,t<0&&(t+=this.length),this[t]};for(let t of[Array,String,Float32Array,Uint16Array,Uint32Array])Object.defineProperty(t.prototype,"at",{value:n,writable:!0,configurable:!0})}self.queueMicrotask||(self.queueMicrotask=n=>Promise.resolve().then(n));Object.fromEntries||(Object.fromEntries=n=>{let t={};for(let[e,i]of n)t[e]=i;return t});Array.prototype.flat||Object.defineProperty(Array.prototype,"flat",{value:function(){return[].concat(...this)}});Element.prototype.replaceChildren||(Element.prototype.replaceChildren=function(...n){for(;this.firstChild;)this.removeChild(this.firstChild);this.append(...n)});var pf=0,Jc=1,mf=2;var $n=1,gf=2,nr=3,Di=0,li=1,_e=2,Nn=0,sr=1,Ei=2,Zc=3,$c=4,rr=5;var ms=100,bf=101,xf=102,vf=103,_f=104,yf=200,ar=201,Mf=202,Sf=203,Qc=204,gs=205,wf=206,Tf=207,Af=208,Ef=209,Rf=210,Cf=211,Pf=212,If=213,Lf=214,ao=0,oo=1,lo=2,qs=3,co=4,ho=5,uo=6,fo=7,Oo=0,Df=1,kf=2,ki=0,th=1,eh=2,ih=3,or=4,nh=5,sh=6,rh=7;var ah=300,Un=301,Qn=302,$r=303,Qr=304,Cn=1e3,cn=1001,po=1002,ze=1003,Bo=1004;var oh=1005;var si=1006,Nf=1007;var bs=1008;var Ri=1009,lh=1010,ch=1011,lr=1012,Go=1013,en=1014,wi=1015,qe=1016,Vo=1017,Ho=1018,xs=1020,hh=35902,uh=35899,fh=1021,dh=1022,nn=1023,hn=1026,gn=1027,Wo=1028,qo=1029,ts=1030,Xo=1031;var Ko=1033,ta=33776,ea=33777,ia=33778,na=33779,jo=35840,Yo=35841,Jo=35842,Zo=35843,$o=36196,Qo=37492,tl=37496,el=37488,il=37489,sa=37490,nl=37491,sl=37808,rl=37809,al=37810,ol=37811,ll=37812,cl=37813,hl=37814,ul=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,bl=37821,xl=36492,vl=36494,_l=36495,yl=36283,Ml=36284,ra=36285,Sl=36286;var Cr=2300,mo=2301,no=2302,Vc=2303,Hc=2400,Wc=2401,qc=2402;var Uf=3200;var aa=0,Ff=1,Ni="",ai="srgb",Pr="srgb-linear",Ir="linear",we="srgb";var so=7680;var zf=519,Of=512,Bf=513,Gf=514,ph=515,Vf=516,Hf=517,mh=518,gh=519,Wf=35044,vs=35048;var bh="300 es",Bi=2e3,Xs=2001;function xp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var vp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vp.Float16Array=Float16Array);function _p(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qf(){let n=Ks("canvas");return n.style.display="block",n}var Nu={},js=null;function xh(...n){let t="THREE."+n.shift();js?js("log",t,...n):console.log(t,...n)}function Xf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=Xf(n);let t="THREE."+n.shift();if(js)js("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=Xf(n);let t="THREE."+n.shift();if(js)js("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Gi(...n){let t=n.join(" ");t in Nu||(Nu[t]=!0,Zt(...n))}function Kf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var jf={[ao]:ao,[lo]:uo,[co]:co,[qs]:ho,[oo]:oo,[uo]:lo,[fo]:fo,[ho]:qs},un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,go=180/Math.PI;function oa(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[n&255]+pi[n>>8&255]+pi[n>>16&255]+pi[n>>24&255]+"-"+pi[t&255]+pi[t>>8&255]+"-"+pi[t>>16&15|64]+pi[t>>24&255]+"-"+pi[e&63|128]+pi[e>>8&255]+"-"+pi[e>>16&255]+pi[e>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function yp(n,t){return(n%t+t)%t}function gc(n,t,e){return(1-e)*n+e*t}function wl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function vh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Sp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Th=class Th{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Th.prototype.isVector2=!0;var Vt=Th,fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let o=i[s+0],h=i[s+1],c=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||o!==u||h!==d||c!==p){let g=o*u+h*d+c*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-l;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,l=Math.sin(l*x)/_,o=o*m+u*l,h=h*m+d*l,c=c*m+p*l,f=f*m+v*l}else{o=o*m+u*l,h=h*m+d*l,c=c*m+p*l,f=f*m+v*l;let x=1/Math.sqrt(o*o+h*h+c*c+f*f);o*=x,h*=x,c*=x,f*=x}}t[e]=o,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],o=i[s+1],h=i[s+2],c=i[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=l*p+c*f+o*d-h*u,t[e+1]=o*p+c*u+h*f-l*d,t[e+2]=h*p+c*d+l*u-o*f,t[e+3]=c*p-l*f-o*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,h=l(i/2),c=l(s/2),f=l(r/2),u=o(i/2),d=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=u*c*f+h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f-u*d*p;break;case"YXZ":this._x=u*c*f+h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f+u*d*p;break;case"ZXY":this._x=u*c*f-h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f-u*d*p;break;case"ZYX":this._x=u*c*f-h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f+u*d*p;break;case"YZX":this._x=u*c*f+h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f-u*d*p;break;case"XZY":this._x=u*c*f-h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f+u*d*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],h=e[2],c=e[6],f=e[10],u=i+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>l&&i>f){let d=2*Math.sqrt(1+i-l-f);this._w=(c-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(l>f){let d=2*Math.sqrt(1+l-i-f);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+f-i-l);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,h=e._z,c=e._w;return this._x=i*c+a*l+s*h-r*o,this._y=s*c+a*o+r*l-i*h,this._z=r*c+a*h+i*o-s*l,this._w=a*c-i*l-s*o-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let h=Math.acos(l),c=Math.sin(h);o=Math.sin(o*h)/c,e=Math.sin(e*h)/c,this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ah=class Ah{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,h=2*(a*s-l*i),c=2*(l*e-r*s),f=2*(r*i-a*e);return this.x=e+o*h+a*f-l*c,this.y=i+o*c+l*h-r*f,this.z=s+o*f+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ah.prototype.isVector3=!0;var V=Ah,bc=new V,Uu=new fn,Eh=class Eh{constructor(t,e,i,s,r,a,l,o,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,h)}set(t,e,i,s,r,a,l,o,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=l,c[3]=e,c[4]=r,c[5]=o,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],o=i[6],h=i[1],c=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=s[0],g=s[3],m=s[6],x=s[1],_=s[4],y=s[7],A=s[2],M=s[5],b=s[8];return r[0]=a*v+l*x+o*A,r[3]=a*g+l*_+o*M,r[6]=a*m+l*y+o*b,r[1]=h*v+c*x+f*A,r[4]=h*g+c*_+f*M,r[7]=h*m+c*y+f*b,r[2]=u*v+d*x+p*A,r[5]=u*g+d*_+p*M,r[8]=u*m+d*y+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8];return e*a*c-e*l*h-i*r*c+i*l*o+s*r*h-s*a*o}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],f=c*a-l*h,u=l*o-c*r,d=h*r-a*o,p=e*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*h-c*i)*v,t[2]=(l*i-s*a)*v,t[3]=u*v,t[4]=(c*e-s*o)*v,t[5]=(s*r-l*e)*v,t[6]=d*v,t[7]=(i*o-h*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let o=Math.cos(r),h=Math.sin(r);return this.set(i*o,i*h,-i*(o*a+h*l)+a+t,-s*h,s*o,-s*(-h*a+o*l)+l+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Eh.prototype.isMatrix3=!0;var ee=Eh,xc=new ee,Fu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pr]:{primaries:t,whitePoint:i,transfer:Ir,toXYZ:Fu,fromXYZ:zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Fu,fromXYZ:zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}var xe=wp();function Rn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cs,bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Cs===void 0&&(Cs=Ks("canvas")),Cs.width=t.width,Cs.height=t.height;let s=Cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Rn(e[i]/255)*255):e[i]=Rn(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tp=0,Ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=oa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(vc(s[a].image)):r.push(vc(s[a]))}else r=vc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function vc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Ap=0,_c=new V,gi=class n extends un{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cn,s=cn,r=si,a=bs,l=nn,o=Ri,h=n.DEFAULT_ANISOTROPY,c=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=oa(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cn:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cn:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=ah;gi.DEFAULT_ANISOTROPY=1;var Rh=class Rh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,o=t.elements,h=o[0],c=o[4],f=o[8],u=o[1],d=o[5],p=o[9],v=o[2],g=o[6],m=o[10];if(Math.abs(c-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,y=(d+1)/2,A=(m+1)/2,M=(c+u)/4,b=(f+v)/4,w=(p+g)/4;return _>y&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=b/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=b/r,s=w/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-c)*(u-c));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(f-v)/x,this.z=(u-c)/x,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rh.prototype.isVector4=!0;var Ae=Rh,xo=class extends un{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new gi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends xo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Lr=class extends gi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends gi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zo=class zo{constructor(t,e,i,s,r,a,l,o,h,c,f,u,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,h,c,f,u,d,p,v,g)}set(t,e,i,s,r,a,l,o,h,c,f,u,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=h,m[6]=c,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),a=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*c,d=a*f,p=l*c,v=l*f;e[0]=o*c,e[4]=-o*f,e[8]=h,e[1]=d+p*h,e[5]=u-v*h,e[9]=-l*o,e[2]=v-u*h,e[6]=p+d*h,e[10]=a*o}else if(t.order==="YXZ"){let u=o*c,d=o*f,p=h*c,v=h*f;e[0]=u+v*l,e[4]=p*l-d,e[8]=a*h,e[1]=a*f,e[5]=a*c,e[9]=-l,e[2]=d*l-p,e[6]=v+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*c,d=o*f,p=h*c,v=h*f;e[0]=u-v*l,e[4]=-a*f,e[8]=p+d*l,e[1]=d+p*l,e[5]=a*c,e[9]=v-u*l,e[2]=-a*h,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*c,d=a*f,p=l*c,v=l*f;e[0]=o*c,e[4]=p*h-d,e[8]=u*h+v,e[1]=o*f,e[5]=v*h+u,e[9]=d*h-p,e[2]=-h,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,d=a*h,p=l*o,v=l*h;e[0]=o*c,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*c,e[9]=-l*c,e[2]=-h*c,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*o,d=a*h,p=l*o,v=l*h;e[0]=o*c,e[4]=-f,e[8]=h*c,e[1]=u*f+v,e[5]=a*c,e[9]=d*f-p,e[2]=p*f-d,e[6]=l*c,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Rp)}lookAt(t,e,i){let s=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Hn.crossVectors(i,Ci),Hn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Hn.crossVectors(i,Ci)),Hn.normalize(),Pa.crossVectors(Ci,Hn),s[0]=Hn.x,s[4]=Pa.x,s[8]=Ci.x,s[1]=Hn.y,s[5]=Pa.y,s[9]=Ci.y,s[2]=Hn.z,s[6]=Pa.z,s[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],o=i[8],h=i[12],c=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],_=i[7],y=i[11],A=i[15],M=s[0],b=s[4],w=s[8],C=s[12],E=s[1],L=s[5],I=s[9],R=s[13],N=s[2],B=s[6],W=s[10],D=s[14],H=s[3],G=s[7],q=s[11],ct=s[15];return r[0]=a*M+l*E+o*N+h*H,r[4]=a*b+l*L+o*B+h*G,r[8]=a*w+l*I+o*W+h*q,r[12]=a*C+l*R+o*D+h*ct,r[1]=c*M+f*E+u*N+d*H,r[5]=c*b+f*L+u*B+d*G,r[9]=c*w+f*I+u*W+d*q,r[13]=c*C+f*R+u*D+d*ct,r[2]=p*M+v*E+g*N+m*H,r[6]=p*b+v*L+g*B+m*G,r[10]=p*w+v*I+g*W+m*q,r[14]=p*C+v*R+g*D+m*ct,r[3]=x*M+_*E+y*N+A*H,r[7]=x*b+_*L+y*B+A*G,r[11]=x*w+_*I+y*W+A*q,r[15]=x*C+_*R+y*D+A*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=o*d-h*u,_=l*d-h*f,y=l*u-o*f,A=a*d-h*c,M=a*u-o*c,b=a*f-l*c;return e*(v*x-g*_+m*y)-i*(p*x-g*A+m*M)+s*(p*_-v*A+m*b)-r*(p*y-v*M+g*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],h=t[6],c=t[10];return e*(a*c-l*h)-i*(r*c-l*o)+s*(r*h-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*l-i*a,_=e*o-s*a,y=e*h-r*a,A=i*o-s*l,M=i*h-r*l,b=s*h-r*o,w=c*v-f*p,C=c*g-u*p,E=c*m-d*p,L=f*g-u*v,I=f*m-d*v,R=u*m-d*g,N=x*R-_*I+y*L+A*E-M*C+b*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return t[0]=(l*R-o*I+h*L)*B,t[1]=(s*I-i*R-r*L)*B,t[2]=(v*b-g*M+m*A)*B,t[3]=(u*M-f*b-d*A)*B,t[4]=(o*E-a*R-h*C)*B,t[5]=(e*R-s*E+r*C)*B,t[6]=(g*y-p*b-m*_)*B,t[7]=(c*b-u*y+d*_)*B,t[8]=(a*I-l*E+h*w)*B,t[9]=(i*E-e*I-r*w)*B,t[10]=(p*M-v*y+m*x)*B,t[11]=(f*y-c*M-d*x)*B,t[12]=(l*C-a*L-o*w)*B,t[13]=(e*L-i*C+s*w)*B,t[14]=(v*_-p*A-g*x)*B,t[15]=(c*A-f*_+u*x)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,o=t.z,h=r*a,c=r*l;return this.set(h*a+i,h*l-s*o,h*o+s*l,0,h*l+s*o,c*l+i,c*o-s*a,0,h*o-s*l,c*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,h=r+r,c=a+a,f=l+l,u=r*h,d=r*c,p=r*f,v=a*c,g=a*f,m=l*f,x=o*h,_=o*c,y=o*f,A=i.x,M=i.y,b=i.z;return s[0]=(1-(v+m))*A,s[1]=(d+y)*A,s[2]=(p-_)*A,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(u+m))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(p+_)*b,s[9]=(g-x)*b,s[10]=(1-(u+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ps.set(s[0],s[1],s[2]).length(),l=Ps.set(s[4],s[5],s[6]).length(),o=Ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yi.copy(this);let h=1/a,c=1/l,f=1/o;return Yi.elements[0]*=h,Yi.elements[1]*=h,Yi.elements[2]*=h,Yi.elements[4]*=c,Yi.elements[5]*=c,Yi.elements[6]*=c,Yi.elements[8]*=f,Yi.elements[9]*=f,Yi.elements[10]*=f,e.setFromRotationMatrix(Yi),i.x=a,i.y=l,i.z=o,this}makePerspective(t,e,i,s,r,a,l=Bi,o=!1){let h=this.elements,c=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,v;if(o)p=r/(a-r),v=a*r/(a-r);else if(l===Bi)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===Xs)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=Bi,o=!1){let h=this.elements,c=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,v;if(o)p=1/(a-r),v=a/(a-r);else if(l===Bi)p=-2/(a-r),v=-(a+r)/(a-r);else if(l===Xs)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};zo.prototype.isMatrix4=!0;var me=zo,Ps=new V,Yi=new me,Ep=new V(0,0,0),Rp=new V(1,1,1),Hn=new V,Pa=new V,Ci=new V,Ou=new me,Bu=new fn,Vi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],h=s[5],c=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cp=0,Gu=new V,Is=new fn,Sn=new me,Ia=new V,Sr=new V,Pp=new V,Ip=new fn,Vu=new V(1,0,0),Hu=new V(0,1,0),Wu=new V(0,0,1),qu={type:"added"},Lp={type:"removed"},Ls={type:"childadded",child:null},yc={type:"childremoved",child:null},Mc=!0,Sc=!0,ke=class n extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Vi,i=new fn,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ee}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Mc,this.matrixWorldAutoUpdate=Sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Wu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ia.copy(t):Ia.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Sr,Ia,this.up):Sn.lookAt(Ia,Sr,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(Sn),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let h=0,c=o.length;h<c;h++){let f=o[h];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),h=a(t.textures),c=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(l){let o=[];for(let h in l){let c=l[h];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc=t}};ke.DEFAULT_UP=new V(0,1,0);var oi=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(h,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,p=.005;h.inputState.pinching&&u>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new oi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ls={h:0,s:0,l:0};function wc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=yp(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=ai){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let i=Yf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return xe.workingToColorSpace(mi.copy(this),t),Math.round(ue(mi.r*255,0,255))*65536+Math.round(ue(mi.g*255,0,255))*256+Math.round(ue(mi.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(mi.copy(this),e);let i=mi.r,s=mi.g,r=mi.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,h,c=(l+a)/2;if(l===a)o=0,h=0;else{let f=a-l;switch(h=c<=.5?f/(a+l):f/(2-a-l),a){case i:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-i)/f+2;break;case r:o=(i-s)/f+4;break}o/=6}return t.h=o,t.s=h,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(mi.copy(this),e),t.r=mi.r,t.g=mi.g,t.b=mi.b,t}getStyle(t=ai){xe.workingToColorSpace(mi.copy(this),t);let e=mi.r,i=mi.g,s=mi.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(ls),Ji.s===0&&(Ji.h=ls.h),ls.s===0&&(ls.h=Ji.h);let i=gc(Ji.h,ls.h,e),s=gc(Ji.s,ls.s,e),r=gc(Ji.l,ls.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new Ut;Ut.NAMES=Yf;var kr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Nr=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pn=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zi=new V,wn=new V,Tc=new V,Tn=new V,Ds=new V,ks=new V,Xu=new V,Ac=new V,Ec=new V,Rc=new V,Cc=new Ae,Pc=new Ae,Ic=new Ae,Ur=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zi.subVectors(t,e),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zi.subVectors(s,e),wn.subVectors(i,e),Tc.subVectors(t,e);let a=Zi.dot(Zi),l=Zi.dot(wn),o=Zi.dot(Tc),h=wn.dot(wn),c=wn.dot(Tc),f=a*h-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(h*o-l*c)*u,p=(a*c-l*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,i,s,r,a,l,o){return this.getBarycoord(t,e,i,s,Tn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Tn.x),o.addScaledVector(a,Tn.y),o.addScaledVector(l,Tn.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return Cc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(t,e),Pc.fromBufferAttribute(t,i),Ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(t,e,i,s){return Zi.subVectors(i,e),wn.subVectors(t,e),Zi.cross(wn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zi.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),Zi.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;Ds.subVectors(s,i),ks.subVectors(r,i),Ac.subVectors(t,i);let o=Ds.dot(Ac),h=ks.dot(Ac);if(o<=0&&h<=0)return e.copy(i);Ec.subVectors(t,s);let c=Ds.dot(Ec),f=ks.dot(Ec);if(c>=0&&f<=c)return e.copy(s);let u=o*f-c*h;if(u<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(i).addScaledVector(Ds,a);Rc.subVectors(t,r);let d=Ds.dot(Rc),p=ks.dot(Rc);if(p>=0&&d<=p)return e.copy(r);let v=d*h-o*p;if(v<=0&&h>=0&&p<=0)return l=h/(h-p),e.copy(i).addScaledVector(ks,l);let g=c*p-d*f;if(g<=0&&f-c>=0&&d-p>=0)return Xu.subVectors(r,s),l=(f-c)/(f-c+(d-p)),e.copy(s).addScaledVector(Xu,l);let m=1/(g+v+u);return a=v*m,l=u*m,e.copy(i).addScaledVector(Ds,a).addScaledVector(ks,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,$i):$i.fromBufferAttribute(r,a),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wr),Da.subVectors(this.max,wr),Ns.subVectors(t.a,wr),Us.subVectors(t.b,wr),Fs.subVectors(t.c,wr),!Lc(kp,Ns,Us,Fs,Da)))return!1;Wn.subVectors(Us,Ns),qn.subVectors(Fs,Us),cs.subVectors(Ns,Fs);let e=[0,-Wn.z,Wn.y,0,-qn.z,qn.y,0,-cs.z,cs.y,Wn.z,0,-Wn.x,qn.z,0,-qn.x,cs.z,0,-cs.x,-Wn.y,Wn.x,0,-qn.y,qn.x,0,-cs.y,cs.x,0];return Lc(e,Ns,Us,Fs,Da)?(ka.crossVectors(Wn,qn),e=[ka.x,ka.y,ka.z],Lc(e,Ns,Us,Fs,Da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},An=[new V,new V,new V,new V,new V,new V,new V,new V],$i=new V,La=new dn,Ns=new V,Us=new V,Fs=new V,Wn=new V,qn=new V,cs=new V,wr=new V,Da=new V,ka=new V,hs=new V,kp=[1,0,0,0,1,0,0,0,1];function Lc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hs.fromArray(n,r);let l=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),o=t.dot(hs),h=e.dot(hs),c=i.dot(hs);if(Math.max(-Math.max(o,h,c),Math.min(o,h,c))>l)return!1}return!0}var Ke=new V,Na=new Vt,Np=0,De=class extends un{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Np++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wf,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=t!==void 0?vh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sp(t,this.array)}};var Zs=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $s=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ge=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},Up=new dn,Tr=new V,Dc=new V,Kn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Up.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Dc)),this.expandByPoint(Tr.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fp=0,Oi=new me,kc=new ke,zs=new V,Pi=new dn,Ar=new dn,on=new V,Ua=new V,Fa=new V,Fe=class n extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xp(t)?$s:Zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,e,i){return Oi.makeTranslation(t,e,i),this.applyMatrix4(Oi),this}scale(t,e,i){return Oi.makeScale(t,e,i),this.applyMatrix4(Oi),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ua.addVectors(this.boundingBox.min,Pi.min),Fa.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Ua),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ar.setFromBufferAttribute(l),this.morphTargetsRelative?(Ua.addVectors(Pi.min,Ar.min),Fa.addVectors(Pi.max,Ar.max),Pi.expandByPoint(Ua),Pi.expandByPoint(Fa)):(Pi.expandByPoint(Ar.min),Pi.expandByPoint(Ar.max))}Pi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)on.fromBufferAttribute(l,h),o&&(zs.fromBufferAttribute(t,h),on.add(zs)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new De(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],h=new Uint8Array(i.count);for(let C=0;C<i.count;C++)l[C]=new V,o[C]=new V;let c=new V,f=new V,u=new V,d=new Vt,p=new Vt,v=new Vt,g=new V,m=new V;function x(C,E,L){h[C]=h[E]=h[L]=1,c.fromBufferAttribute(i,C),f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,L),f.sub(c),u.sub(c),p.sub(d),v.sub(d);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(I),l[C].add(g),l[E].add(g),l[L].add(g),o[C].add(m),o[E].add(m),o[L].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,E=_.length;C<E;++C){let L=_[C],I=L.start,R=L.count;for(let N=I,B=Math.min(t.count,I+R);N<B;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new V,A=new V,M=new V,b=new V;function w(C){M.fromBufferAttribute(s,C),b.copy(M);let E=l[C];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(b.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(b,y).normalize()),A.crossVectors(b,E);let I=A.dot(o[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,E=i.count;C<E;++C)h[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,l=new V,o=new V,h=new V,c=new V,f=new V;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),l.fromBufferAttribute(i,p),o.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),l.add(c),o.add(c),h.add(c),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(l,o){let h=l.array,c=l.itemSize,f=l.normalized,u=new h.constructor(o.length*c),d=0,p=0;for(let v=0,g=o.length;v<g;v++){l.isInterleavedBufferAttribute?d=o[v]*l.data.stride+l.offset:d=o[v]*c;for(let m=0;m<c;m++)u[p++]=h[d++]}return new De(u,c,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],h=t(o,i);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let o=[],h=r[l];for(let c=0,f=h.length;c<f;c++){let u=h[c],d=t(u,i);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let h in o)o[h]!==void 0&&(t[h]=o[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let h=i[o];t.data.attributes[o]=h.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let h=this.morphAttributes[o],c=[];for(let f=0,u=h.length;f<u;f++){let d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(s[o]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nc=new V,zp=new V,Op=new ee,Qi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nc.subVectors(i,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Op.getNormalMatrix(t),s=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bp=0,In=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=oa(),this.name="",this.type="Material",this.blending=sr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=gs,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var za=new V,Ku=new V,Fr=class extends ke{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,s=e.length;i<s;i++){let r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,i=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let s=e.splice(i,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,s;for(i=1,s=e.length;i<s;i++){let r=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){za.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(za);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){za.setFromMatrixPosition(t.matrixWorld),Ku.setFromMatrixPosition(this.matrixWorld);let i=za.distanceTo(Ku)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&this.transition===!1&&(a-=a*e[s].hysteresis),i>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&e[s].hysteresis>0){let a=e[s].distance,l=a*(1-Math.min(e[s].hysteresis,1));i>l&&(e[s].object.visible=!0,this._transitionProgress=(i-l)/(a-l),s++)}for(;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let i=this.levels;for(let s=0,r=i.length;s<r;s++){let a=i[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},En=new V,Uc=new V,Oa=new V,Ba=new V,_o=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Uc.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),Ba.copy(this.origin).sub(Uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Oa),l=Ba.dot(this.direction),o=-Ba.dot(Oa),h=Ba.lengthSq(),c=Math.abs(1-a*a),f,u,d,p;if(c>0)if(f=a*o-l,u=a*l-o,p=r*c,f>=0)if(u>=-p)if(u<=p){let v=1/c;f*=v,u*=v,d=f*(f+a*u+2*l)+u*(a*f+u+2*o)+h}else u=r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+h;else u=-r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+h;else u<=-p?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+h):u<=p?(f=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+h):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+h);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uc).addScaledVector(Oa,u),d}intersectSphere(t,e){if(t.radius<0)return null;En.subVectors(t.center,this.origin);let i=En.dot(this.direction),s=En.dot(En)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,o,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(i=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(i=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,l=this.direction,o=l.x,h=l.y,c=l.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=i.x-a.x,x=i.y-a.y,_=i.z-a.z,y=Math.abs(o),A=Math.abs(h),M=Math.abs(c),b,w,C,E,L,I,R,N,B,W,D,H;if(y>=A&&y>=M?(C=o,I=f,B=p,H=m,o>=0?(b=h,w=c,E=u,L=d,R=v,N=g,W=x,D=_):(b=c,w=h,E=d,L=u,R=g,N=v,W=_,D=x)):A>=M?(C=h,I=u,B=v,H=x,h>=0?(b=c,w=o,E=d,L=f,R=g,N=p,W=_,D=m):(b=o,w=c,E=f,L=d,R=p,N=g,W=m,D=_)):(C=c,I=d,B=g,H=_,c>=0?(b=o,w=h,E=f,L=u,R=p,N=v,W=m,D=x):(b=h,w=o,E=u,L=f,R=v,N=p,W=x,D=m)),C===0)return null;let G=b/C,q=w/C,ct=1/C,pt=E-G*I,St=L-q*I,Z=R-G*B,xt=N-q*B,gt=W-G*H,Ct=D-q*H,ht=gt*xt-Ct*Z,U=pt*Ct-St*gt,Q=Z*St-xt*pt;if(s){if(ht<0||U<0||Q<0)return null}else if((ht<0||U<0||Q<0)&&(ht>0||U>0||Q>0))return null;let X=ht+U+Q;if(X===0)return null;let O=ct*(ht*I+U*B+Q*H);return(X>0?O<0:O>0)?null:this.at(O/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ju=new me,us=new _o,Ga=new Kn,Yu=new V,Va=new V,Ha=new V,Wa=new V,Ju=new V,Zu=new V,$u=new V,qa=new Vt,Xa=new Vt,Ka=new Vt,Fc=new Ae,ja=new Ae,Qu=new V,Ya=new V,se=class extends ke{constructor(t=new Fe,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ja.setScalar(0);for(let h=0,c=a.length;h<c;h++){let f=o[h];f!==0&&(Fc.fromBufferAttribute(a[h],e),l?ja.addScaledVector(Fc,f):ja.addScaledVector(Fc.sub(i),f))}i.add(ja)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Ga.containsPoint(us.origin)===!1&&(us.intersectSphere(Ga,Yu)===null||us.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(ju.copy(r).invert(),us.copy(t.ray).applyMatrix4(ju),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,A=_;y<A;y+=3){let M=l.getX(y),b=l.getX(y+1),w=l.getX(y+2);s=Ja(this,m,t,i,h,c,f,M,b,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=l.getX(g),_=l.getX(g+1),y=l.getX(g+2);s=Ja(this,a,t,i,h,c,f,x,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,A=_;y<A;y+=3){let M=y,b=y+1,w=y+2;s=Ja(this,m,t,i,h,c,f,M,b,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=g,_=g+1,y=g+2;s=Ja(this,a,t,i,h,c,f,x,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Gp(n,t,e,i,s,r,a,l){let o;if(t.side===li?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,t.side===Di,l),o===null)return null;Ya.copy(l),Ya.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Ya);return h<e.near||h>e.far?null:{distance:h,point:Ya.clone(),object:n}}function Ja(n,t,e,i,s,r,a,l,o,h){n.getVertexAttribute("position",l,Va),n.getVertexAttribute("position",o,Ha),n.getVertexAttribute("position",h,Wa);let c=Gp(n,t,e,i,Va,Ha,Wa,Qu);if(c){let f=new V;Ur.getBarycoord(Qu,Va,Ha,Wa,f),s&&(n.getVertexAttribute("uv",l,qa),n.getVertexAttribute("uv",o,Xa),n.getVertexAttribute("uv",h,Ka),c.uv=new Vt().addScaledVector(qa,f.x).addScaledVector(Xa,f.y).addScaledVector(Ka,f.z)),r&&(n.getVertexAttribute("uv1",l,qa),n.getVertexAttribute("uv1",o,Xa),n.getVertexAttribute("uv1",h,Ka),c.uv1=new Vt().addScaledVector(qa,f.x).addScaledVector(Xa,f.y).addScaledVector(Ka,f.z)),a&&(n.getVertexAttribute("normal",l,Ju),n.getVertexAttribute("normal",o,Zu),n.getVertexAttribute("normal",h,$u),c.normal=new V().addScaledVector(Ju,f.x).addScaledVector(Zu,f.y).addScaledVector($u,f.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:l,b:o,c:h,normal:new V,materialIndex:0};Ur.getNormal(Va,Ha,Wa,u.normal),c.face=u,c.barycoord=f}return c}var zr=class extends gi{constructor(t=null,e=1,i=1,s,r,a,l,o,h=ze,c=ze,f,u){super(null,a,l,o,h,c,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new me,tf=new me,Za=[],ef=new dn,Vp=new me,Er=new se,Rr=new Kn,Ai=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Os),ef.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(ef)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Os),Rr.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(i),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),tf.multiplyMatrices(i,Os),Er.matrixWorld=tf,Er.raycast(t,Za);for(let a=0,l=Za.length;a<l;a++){let o=Za[a];o.instanceId=r,o.object=this,e.push(o)}Za.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(s*this.count),s,this.count,Wo,wi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new Kn,Hp=new Vt(.5,.5),$a=new V,jn=class{constructor(t=new Qi,e=new Qi,i=new Qi,s=new Qi,r=new Qi,a=new Qi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],h=r[3],c=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],_=r[13],y=r[14],A=r[15];if(s[0].setComponents(h-a,d-c,m-p,A-x).normalize(),s[1].setComponents(h+a,d+c,m+p,A+x).normalize(),s[2].setComponents(h+l,d+f,m+v,A+_).normalize(),s[3].setComponents(h-l,d-f,m-v,A-_).normalize(),i)s[4].setComponents(o,u,g,y).normalize(),s[5].setComponents(h-o,d-u,m-g,A-y).normalize();else if(s[4].setComponents(h-o,d-u,m-g,A-y).normalize(),e===Bi)s[5].setComponents(h+o,d+u,m+g,A+y).normalize();else if(e===Xs)s[5].setComponents(o,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=Hp.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nf=new me,yo=class n{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new jn),i[s].setFromProjectionMatrix(nf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new jn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Or=class extends gi{constructor(t=[],e=Un,i,s,r,a,l,o,h,c){super(t,e,i,s,r,a,l,o,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tn=class extends gi{constructor(t,e,i,s,r,a,l,o,h){super(t,e,i,s,r,a,l,o,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ln=class extends gi{constructor(t,e,i=en,s,r,a,l=ze,o=ze,h,c=hn,f=1){if(c!==hn&&c!==gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,l,o,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends Ln{constructor(t,e=en,i=Un,s,r,a=ze,l=ze,o,h=hn){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,i,s,r,a,l,o,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends gi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},We=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],h=[],c=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(f,2));function p(v,g,m,x,_,y,A,M,b,w,C){let E=y/b,L=A/w,I=y/2,R=A/2,N=M/2,B=b+1,W=w+1,D=0,H=0,G=new V;for(let q=0;q<W;q++){let ct=q*L-R;for(let pt=0;pt<B;pt++){let St=pt*E-I;G[v]=St*x,G[g]=ct*_,G[m]=N,h.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[m]=M>0?1:-1,c.push(G.x,G.y,G.z),f.push(pt/b),f.push(1-q/w),D+=1}}for(let q=0;q<w;q++)for(let ct=0;ct<b;ct++){let pt=u+ct+B*q,St=u+ct+B*(q+1),Z=u+(ct+1)+B*(q+1),xt=u+(ct+1)+B*q;o.push(pt,St,xt),o.push(St,Z,xt),H+=6}l.addGroup(d,H,C),d+=H,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ds=class n extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],o=[],h=new V,c=new Vt;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),l.push(0,0,1),c.x=(a[u]/t+1)/2,c.y=(a[u+1]/t+1)/2,o.push(c.x,c.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],u=[],d=[],p=0,v=[],g=i/2,m=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2));function x(){let y=new V,A=new V,M=0,b=(e-t)/i;for(let w=0;w<=r;w++){let C=[],E=w/r,L=E*(e-t)+t;for(let I=0;I<=s;I++){let R=I/s,N=R*o+l,B=Math.sin(N),W=Math.cos(N);A.x=L*B,A.y=-E*i+g,A.z=L*W,f.push(A.x,A.y,A.z),y.set(B,b,W).normalize(),u.push(y.x,y.y,y.z),d.push(R,1-E),C.push(p++)}v.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let E=v[C][w],L=v[C+1][w],I=v[C+1][w+1],R=v[C][w+1];(t>0||C!==0)&&(c.push(E,L,R),M+=3),(e>0||C!==r-1)&&(c.push(L,I,R),M+=3)}h.addGroup(m,M,0),m+=M}function _(y){let A=p,M=new Vt,b=new V,w=0,C=y===!0?t:e,E=y===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*E,0),u.push(0,E,0),d.push(.5,.5),p++;let L=p;for(let I=0;I<=s;I++){let N=I/s*o+l,B=Math.cos(N),W=Math.sin(N);b.x=C*W,b.y=g*E,b.z=C*B,f.push(b.x,b.y,b.z),u.push(0,E,0),M.x=B*.5+.5,M.y=W*.5*E+.5,d.push(M.x,M.y),p++}for(let I=0;I<s;I++){let R=A+I,N=L+I;y===!0?c.push(N,N+1,R):c.push(N+1,N,R),w+=3}h.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dn=class n extends Te{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mo=class n extends Fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];l(s),h(i),c(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(x){let _=new V,y=new V,A=new V;for(let M=0;M<e.length;M+=3)d(e[M+0],_),d(e[M+1],y),d(e[M+2],A),o(_,y,A,x)}function o(x,_,y,A){let M=A+1,b=[];for(let w=0;w<=M;w++){b[w]=[];let C=x.clone().lerp(y,w/M),E=_.clone().lerp(y,w/M),L=M-w;for(let I=0;I<=L;I++)I===0&&w===M?b[w][I]=C:b[w][I]=C.clone().lerp(E,I/L)}for(let w=0;w<M;w++)for(let C=0;C<2*(M-w)-1;C++){let E=Math.floor(C/2);C%2===0?(u(b[w][E+1]),u(b[w+1][E]),u(b[w][E])):(u(b[w][E+1]),u(b[w+1][E+1]),u(b[w+1][E]))}}function h(x){let _=new V;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function c(){let x=new V;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=g(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;a.push(y,1-A)}p(),f()}function f(){for(let x=0;x<a.length;x+=6){let _=a[x+0],y=a[x+2],A=a[x+4],M=Math.max(_,y,A),b=Math.min(_,y,A);M>.9&&b<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,_){let y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let x=new V,_=new V,y=new V,A=new V,M=new Vt,b=new Vt,w=new Vt;for(let C=0,E=0;C<r.length;C+=9,E+=6){x.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),M.set(a[E+0],a[E+1]),b.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),A.copy(x).add(_).add(y).divideScalar(3);let L=g(A);v(M,E+0,x,L),v(b,E+2,_,L),v(w,E+4,y,L)}}function v(x,_,y,A){A<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var So=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let l=0,o=r-1,h;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),h=i[s]-a,h<0)l=s+1;else if(h>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let c=i[s],u=i[s+1]-c,d=(a-c)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new Vt:new V);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],a=[],l=new V,o=new me;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new V)}r[0]=new V,a[0]=new V;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),u<=h&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function _h(){let n=0,t=0,e=0,i=0;function s(r,a,l,o){n=r,t=l,e=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,h){s(a,l,h*(l-r),h*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,h,c,f){let u=(a-r)/h-(l-r)/(h+c)+(l-a)/c,d=(l-a)/c-(o-a)/(c+f)+(o-l)/f;u*=c,d*=c,s(a,l,u,d)},calc:function(r){let a=r*r,l=a*r;return n+t*r+e*a+i*l}}}var sf=new V,rf=new V,zc=new _h,Oc=new _h,Bc=new _h,Vr=class extends So{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let h,c;this.closed||l>0?h=s[(l-1)%r]:(rf.subVectors(s[0],s[1]).add(s[0]),h=rf);let f=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?c=s[(l+2)%r]:(sf.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=sf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(c),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),zc.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,p,v,g),Oc.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,p,v,g),Bc.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,p,v,g)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),Oc.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),Bc.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return i.set(zc.calc(o),Oc.calc(o),Bc.calc(o)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Hr=class n extends Mo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Be=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),o=Math.floor(s),h=l+1,c=o+1,f=t/l,u=e/o,d=[],p=[],v=[],g=[];for(let m=0;m<c;m++){let x=m*u-a;for(let _=0;_<h;_++){let y=_*f-r;p.push(y,-x,0),v.push(0,0,1),g.push(_/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let x=0;x<l;x++){let _=x+h*m,y=x+h*(m+1),A=x+1+h*(m+1),M=x+1+h*m;d.push(_,y,M),d.push(y,A,M)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var mn=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),h=0,c=[],f=new V,u=new V,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let x=[],_=m/i,y=a+_*l,A=t*Math.cos(y),M=Math.sqrt(t*t-A*A),b=0;m===0&&a===0?b=.5/e:m===i&&o===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let C=w/e,E=s+C*r;f.x=-M*Math.cos(E),f.y=A,f.z=M*Math.sin(E),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(C+b,1-_),x.push(h++)}c.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let _=c[m][x+1],y=c[m][x],A=c[m+1][x],M=c[m+1][x+1];(m!==0||a>0)&&d.push(_,y,M),(m!==i-1||o<Math.PI)&&d.push(y,A,M)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function _s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(af(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(af(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function bi(n){let t={};for(let e=0;e<n.length;e++){let i=_s(n[e]);for(let s in i)t[s]=i[s]}return t}function af(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var ys={clone:_s,merge:bi},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Se=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wo=class extends Se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Si=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wr=class extends Si{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ii=class extends In{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},To=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Qa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Yn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Eo=class extends Yn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Wc:r=t,l=2*e-i;break;case qc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Wc:a=t,o=2*i-e;break;case qc:a=1,o=i+s[1]-s[0];break;default:a=t-1,o=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(o-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,x=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let A=0;A!==l;++A)r[A]=m*a[c+A]+x*a[h+A]+_*a[o+A]+y*a[f+A];return r}},Ro=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=(i-e)/(s-e),f=1-c;for(let u=0;u!==l;++u)r[u]=a[h+u]*f+a[o+u]*c;return r}},Co=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Po=class extends Yn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this.inTangents,f=this.outTangents;if(!c||!f){let p=(i-e)/(s-e),v=1-p;for(let g=0;g!==l;++g)r[g]=a[h+g]*v+a[o+g]*p;return r}let u=l*2,d=t-1;for(let p=0;p!==l;++p){let v=a[h+p],g=a[o+p],m=d*u+p*2,x=f[m],_=f[m+1],y=t*u+p*2,A=c[y],M=c[y+1],b=jp(i,e,x,A,s);r[p]=Jf(b,v,_,M,g)}return r}};function Jf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Kp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function jp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let l=Jf(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let o=Kp(r,t,e,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Qa(t.settings)&&(i.settings={inTangents:Bs(t.settings.inTangents,Array),outTangents:Bs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Po(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case mo:e=this.InterpolantFactoryMethodLinear;break;case no:e=this.InterpolantFactoryMethodSmooth;break;case Vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Qa(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Qa(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){Jt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Jt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&_p(s))for(let l=0,o=s.length;l!==o;++l){let h=s[l];if(isNaN(h)){Jt("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===no,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,h=t[l],c=t[l+1];if(h!==c&&(l!==1||h!==t[0]))if(s)o=!0;else{let f=l*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,o=a*i,h=0;h!==i;++h)e[o+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function of(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function lf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=mo;var Jn=class extends Li{constructor(t,e,i){super(t,e,i)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Cr;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};Io.prototype.ValueTypeName="color";var Lo=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};Lo.prototype.ValueTypeName="number";var Do=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-e)/(s-e),h=t*l;for(let c=h+l;h!==c;h+=4)fn.slerpFlat(r,0,a,h-l,a,h,o);return r}},qr=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends Li{constructor(t,e,i){super(t,e,i)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Cr;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};ko.prototype.ValueTypeName="vector";var ro={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(cf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!cf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function cf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var No=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,o,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){let d=h[f],p=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new No,Qs=class{constructor(t){this.manager=t!==void 0?t:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=new WeakMap,Uo=class extends Qs{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ro.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Gs.get(a);f===void 0&&(f=[],Gs.set(a,f)),f.push({onLoad:e,onError:s})}return a}let l=Ks("img");function o(){c(),e&&e(this);let f=Gs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Gs.delete(this),r.manager.itemEnd(t)}function h(f){c(),s&&s(f),ro.remove(`image:${t}`);let u=Gs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Gs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){l.removeEventListener("load",o,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),ro.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Xr=class extends Qs{constructor(t){super(t)}load(t,e,i,s){let r=new gi,a=new Uo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},tr=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Kr=class extends tr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gc=new me,hf=new V,uf=new V,jr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},to=new V,eo=new fn,ln=new V,Yr=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(to,eo,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(to,eo,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,ln.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xn=new V,ff=new Vt,df=new Vt,ni=class extends Yr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,ff,df),e.subVectors(df,ff)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/h,s*=a.width/o,i*=a.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xc=class extends jr{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}},Jr=class extends tr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},kn=class extends Yr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=c*this.view.offsetY,o=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kc=class extends jr{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ps=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Vs=-90,Hs=1,ir=class extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(Vs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new ni(Vs,Hs,t,e);r.layers=this.layers,this.add(r);let a=new ni(Vs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new ni(Vs,Hs,t,e);l.layers=this.layers,this.add(l);let o=new ni(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let h=new ni(Vs,Hs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,o]=e;for(let h of e)this.remove(h);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,h,c]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Fo=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Zr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Yp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Yp(){this._document.hidden===!1&&this.reset()}var Mh="\\[\\]\\.:\\/",Jp=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",Zp="[^"+Mh.replace("\\.","")+"]",$p=/((?:WC+[\/:])*)/.source.replace("WC",Sh),Qp=/(WCOD+)?/.source.replace("WCOD",Zp),tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),im=new RegExp("^"+$p+Qp+tm+em+"$"),nm=["material","materials","bones","map"],io=["__proto__","constructor","prototype"],jc=class{constructor(t,e,i){let s=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jp,"")}static parseTrackName(t){let e=im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);nm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=i(l.children);if(o)return o}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(io.includes(i)||io.includes(e.objectIndex)||io.includes(s)||io.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=jc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fv=new Float32Array(1);var Ch=class Ch{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Ch.prototype.isMatrix2=!0;var Yc=Ch;function wh(n,t,e,i){let s=sm(i);switch(e){case fh:return n*t;case Wo:return n*t/s.components*s.byteLength;case qo:return n*t/s.components*s.byteLength;case ts:return n*t*2/s.components*s.byteLength;case Xo:return n*t*2/s.components*s.byteLength;case dh:return n*t*3/s.components*s.byteLength;case nn:return n*t*4/s.components*s.byteLength;case Ko:return n*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ia:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Zo:return Math.max(n,16)*Math.max(t,8)/4;case jo:case Jo:return Math.max(n,8)*Math.max(t,8)/2;case $o:case Qo:case el:case il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tl:case sa:case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xl:case vl:case _l:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yl:case Ml:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ra:case Sl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sm(n){switch(n){case Ri:case lh:return{byteLength:1,components:1};case lr:case ch:case qe:return{byteLength:2,components:1};case Vo:case Ho:return{byteLength:2,components:4};case en:case Go:case wi:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function fm(n){let t=new WeakMap;function e(o,h){let c=o.array,f=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(h,d),n.bufferData(h,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,h,c){let f=h.array,u=h.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];n.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o,h){return o.start-h.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(n.deleteBuffer(h.buffer),t.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,h),c.version=o.version}}return{get:r,remove:a,update:l}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sg=`#ifdef USE_ANISOTROPY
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
}`,ug=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform float backgroundBlurriness;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,N0=`#define PHONG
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
}`,U0=`#define STANDARD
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
}`,F0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,O0=`#define TOON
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
}`,B0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,H0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:bm,alphatest_pars_fragment:xm,aomap_fragment:vm,aomap_pars_fragment:_m,batching_pars_vertex:ym,batching_vertex:Mm,begin_vertex:Sm,beginnormal_vertex:wm,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Em,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Im,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:km,color_vertex:Nm,common:Um,defaultnormal_vertex:Fm,displacementmap_pars_vertex:zm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:Gm,colorspace_fragment:Vm,colorspace_pars_fragment:Hm,envmap_fragment:Wm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Xm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:sg,envmap_vertex:jm,fog_vertex:Ym,fog_pars_vertex:Jm,fog_fragment:Zm,fog_pars_fragment:$m,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:tg,lights_lambert_fragment:eg,lights_lambert_pars_fragment:ig,lights_pars_begin:ng,lights_toon_fragment:rg,lights_toon_pars_fragment:ag,lights_phong_fragment:og,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:fg,lights_fragment_end:dg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:xg,map_fragment:vg,map_pars_fragment:_g,map_particle_fragment:yg,map_particle_pars_fragment:Mg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Tg,morphcolor_vertex:Ag,morphnormal_vertex:Eg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Pg,normal_fragment_maps:Ig,normal_pars_fragment:Lg,normal_pars_vertex:Dg,normal_vertex:kg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:Og,opaque_fragment:Bg,packing:Gg,premultiplied_alpha_fragment:Vg,project_vertex:Hg,dithering_fragment:Wg,dithering_pars_fragment:qg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:Yg,shadowmap_vertex:Jg,shadowmask_pars_fragment:Zg,skinbase_vertex:$g,skinning_pars_vertex:Qg,skinning_vertex:t0,skinnormal_vertex:e0,specularmap_fragment:i0,specularmap_pars_fragment:n0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:o0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:h0,worldpos_vertex:u0,background_vert:f0,background_frag:d0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:b0,depth_vert:x0,depth_frag:v0,distance_vert:_0,distance_frag:y0,equirect_vert:M0,equirect_frag:S0,linedashed_vert:w0,linedashed_frag:T0,meshbasic_vert:A0,meshbasic_frag:E0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:P0,meshmatcap_frag:I0,meshnormal_vert:L0,meshnormal_frag:D0,meshphong_vert:k0,meshphong_frag:N0,meshphysical_vert:U0,meshphysical_frag:F0,meshtoon_vert:z0,meshtoon_frag:O0,points_vert:B0,points_frag:G0,shadow_vert:V0,shadow_frag:H0,sprite_vert:W0,sprite_frag:q0},ha=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new Se({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:Nn});r.uniforms.tEquirect.value=e;let a=new se(s,r),l=e.minFilter;return e.minFilter===bs&&(e.minFilter=si),new ir(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},El=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ir(1,10,null),this._boxMesh=new se(new We(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Un||t.mapping===Qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rl(n,t,e){return new ha(n,{minFilter:bs,generateMipmaps:t,type:qe,colorSpace:Pr,depthBuffer:e})}function ur(n,t,e){return new Se({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:li,blending:Nn,depthTest:!1,depthWrite:!1})}function $f(n){return ur(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qf(n){return ur(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var X0=256,td=256,K0=512,Lh=class{constructor(t){this._cubeMapGenerator=new El(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wl(6/r),16),X0),l=Math.min(2*a,td),o=2/l,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-o*o/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Rl(a,!1,!1),i.texture.minFilter=si);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=j0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Un||t.mapping===Qn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wl(s),td),K0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function j0(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},xn={basic:{uniforms:bi([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:bi([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:bi([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:bi([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:bi([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:bi([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:bi([Dt.points,Dt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:bi([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:bi([Dt.common,Dt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:bi([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:bi([Dt.sprite,Dt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:bi([Dt.common,Dt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:bi([Dt.lights,Dt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};xn.physical={uniforms:bi([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Tl={r:0,b:0,g:0},Y0=new me,_d=new ee;_d.set(-1,0,0,0,1,0,0,0,1);function J0(n,t,e,i,s,r){let a=new Ut(0),l=s===!0?0:1,o,h,c=null,f=0,u=null,d=new WeakMap,p=null;function v(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let b=M.mapping;(b===Un||b===Qn||b===$r||b===Qr)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=t.get(M)}return M}function g(A){let M=A.background,b=d.get(A);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(A,b));let w=A.backgroundBlurriness;if(b.texture!==M||b.version!==M.pmremVersion||b.blurriness!==w){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Lh(n)),b.renderTarget=p.fromTexture(M,w,b.renderTarget),b.texture!==M&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),M.addEventListener("dispose",b.onTextureDispose),b.texture=M),b.version=M.pmremVersion,b.blurriness=w}return b.renderTarget.texture}function m(A){let M=!1,b=v(A);b===null?_(a,l):b&&b.isColor&&(_(b,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(A,M){let b=v(M);b&&b.isCubeTexture?(h===void 0&&(h=new se(new We(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:_s(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=b,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(_d),h.material.toneMapped=xe.getTransfer(b.colorSpace)!==we,(c!==b||f!==b.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,c=b,f=b.version,u=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(o===void 0&&(o=new se(new Be(2,2),new Se({name:"BackgroundMaterial",uniforms:_s(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=b,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=xe.getTransfer(b.colorSpace)!==we,b.matrixAutoUpdate===!0&&b.updateMatrix(),o.material.uniforms.uvTransform.value.copy(b.matrix),(c!==b||f!==b.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,c=b,f=b.version,u=n.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function _(A,M){A.getRGB(Tl,yh(n)),e.buffers.color.setClear(Tl.r,Tl.g,Tl.b,M,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),l=M,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,_(a,l)},render:m,addToRenderList:x,dispose:y}}function Z0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(L,I,R,N,B){let W=!1,D=f(L,N,R,I);r!==D&&(r=D,h(r.object)),W=d(L,N,R,B),W&&p(L,N,R,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(L,I,R,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function o(){return n.createVertexArray()}function h(L){return n.bindVertexArray(L)}function c(L){return n.deleteVertexArray(L)}function f(L,I,R,N){let B=N.wireframe===!0,W=i[I.id];W===void 0&&(W={},i[I.id]=W);let D=L.isInstancedMesh===!0?L.id:0,H=W[D];H===void 0&&(H={},W[D]=H);let G=H[R.id];G===void 0&&(G={},H[R.id]=G);let q=G[B];return q===void 0&&(q=u(o()),G[B]=q),q}function u(L){let I=[],R=[],N=[];for(let B=0;B<e;B++)I[B]=0,R[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:N,object:L,attributes:{},index:null}}function d(L,I,R,N){let B=r.attributes,W=I.attributes,D=0,H=R.getAttributes();for(let G in H)if(H[G].location>=0){let ct=B[G],pt=W[G];if(pt===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(pt=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(pt=L.instanceColor)),ct===void 0||ct.attribute!==pt||pt&&ct.data!==pt.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function p(L,I,R,N){let B={},W=I.attributes,D=0,H=R.getAttributes();for(let G in H)if(H[G].location>=0){let ct=W[G];ct===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor));let pt={};pt.attribute=ct,ct&&ct.data&&(pt.data=ct.data),B[G]=pt,D++}r.attributes=B,r.attributesNum=D,r.index=N}function v(){let L=r.newAttributes;for(let I=0,R=L.length;I<R;I++)L[I]=0}function g(L){m(L,0)}function m(L,I){let R=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;R[L]=1,N[L]===0&&(n.enableVertexAttribArray(L),N[L]=1),B[L]!==I&&(n.vertexAttribDivisor(L,I),B[L]=I)}function x(){let L=r.newAttributes,I=r.enabledAttributes;for(let R=0,N=I.length;R<N;R++)I[R]!==L[R]&&(n.disableVertexAttribArray(R),I[R]=0)}function _(L,I,R,N,B,W,D){D===!0?n.vertexAttribIPointer(L,I,R,B,W):n.vertexAttribPointer(L,I,R,N,B,W)}function y(L,I,R,N){v();let B=N.attributes,W=R.getAttributes(),D=I.defaultAttributeValues;for(let H in W){let G=W[H];if(G.location>=0){let q=B[H];if(q===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let ct=q.normalized,pt=q.itemSize,St=t.get(q);if(St===void 0)continue;let Z=St.buffer,xt=St.type,gt=St.bytesPerElement,Ct=xt===n.INT||xt===n.UNSIGNED_INT||q.gpuType===Go;if(q.isInterleavedBufferAttribute){let ht=q.data,U=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Q=q.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let X=0;X<G.locationSize;X++)m(G.location+X,ht.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let X=0;X<G.locationSize;X++)g(G.location+X);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let X=0;X<G.locationSize;X++)_(G.location+X,pt/G.locationSize,xt,ct,U*gt,(Q+pt/G.locationSize*X)*gt,Ct)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)m(G.location+ht,q.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ht=0;ht<G.locationSize;ht++)_(G.location+ht,pt/G.locationSize,xt,ct,pt*gt,pt/G.locationSize*ht*gt,Ct)}}else if(D!==void 0){let ct=D[H];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(G.location,ct);break;case 3:n.vertexAttrib3fv(G.location,ct);break;case 4:n.vertexAttrib4fv(G.location,ct);break;default:n.vertexAttrib1fv(G.location,ct)}}}}x()}function A(){C();for(let L in i){let I=i[L];for(let R in I){let N=I[R];for(let B in N){let W=N[B];for(let D in W)c(W[D].object),delete W[D];delete N[B]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let I=i[L.id];for(let R in I){let N=I[R];for(let B in N){let W=N[B];for(let D in W)c(W[D].object),delete W[D];delete N[B]}}delete i[L.id]}function b(L){for(let I in i){let R=i[I];for(let N in R){let B=R[N];if(B[L.id]===void 0)continue;let W=B[L.id];for(let D in W)c(W[D].object),delete W[D];delete B[L.id]}}}function w(L){for(let I in i){let R=i[I],N=L.isInstancedMesh===!0?L.id:0,B=R[N];if(B!==void 0){for(let W in B){let D=B[W];for(let H in D)c(D[H].object),delete D[H];delete B[W]}delete R[N],Object.keys(R).length===0&&delete i[I]}}}function C(){E(),a=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function $0(n,t,e){let i;function s(o){i=o}function r(o,h){n.drawArrays(i,o,h),e.update(h,i,1)}function a(o,h,c){c!==0&&(n.drawArraysInstanced(i,o,h,c),e.update(h,i,c))}function l(o,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Q0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==nn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(b){let w=b===qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Ri&&b!==wi&&!w&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=o(h);c!==h&&(Zt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:A,samples:M}}function tb(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Qi,l=new ee,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?c(null):h();else{let x=r?0:i,_=x*4,y=m.clippingState||null;o.value=y,y=c(p,u,_,d);for(let A=0;A!==_;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=o.value,p!==!0||g===null){let m=d+v*4,x=u.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==v;++_,y+=4)a.copy(f[_]).applyMatrix4(x,l),a.normal.toArray(g,y),g[y+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var ed=256,eb=3,ib=20,yd=256,Md=16,nb=3,sb=new V,rb=new Ut,hr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new El(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:l=sb}=r,o=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,v=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(t.background=o.getClearColor(rb));let g=new ir(i,s,c);return g.position.copy(l),g.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=p,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,wl(t))}_fromTexture(t,e){t.mapping===Un||t.mapping===Qn?this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Rl(t,!1,!1),i=Math.log2(t)-eb;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ab(),this._integrationMaterial=ob());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Md);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-nb)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(yd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function ab(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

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
	`)}function ob(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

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
	`)}function lb(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ib}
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
	`)}function cb(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===$r||d===Qr)if(t.has(u)){let p=t.get(u).texture;return l(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new ha(p.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",h),l(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===$r||d===Qr,v=d===Un||d===Qn;if(p||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new hr(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return p&&x&&x.height>0||v&&x&&o(x)?(i===null&&(i=new hr(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",c),g.texture):null}}}return u}function l(u,d){return d===$r?u.mapping=Un:d===Qr&&(u.mapping=Qn),u}function o(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function hb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Gi("WebGLRenderer: "+i+" extension not supported."),s}}}function ub(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function c(p){let v=p.attributes;for(let g in v)t.update(v[g],n.ARRAY_BUFFER)}function f(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=v!==null?v.count:g.count-1,_=g.count>=65535?$s:Zs,y=new _(Math.ceil(x/3)*6,1),A=y.array;if(v!==null){let b=v.array;m=v.version;for(let w=0,C=0;w<x;w+=3){let E=b[w+0],L=b[w+1],I=b[w+2];A[C++]=E,A[C++]=L,A[C++]=L,A[C++]=I,A[C++]=I,A[C++]=E}}else{m=g.version;for(let b=0,w=0;b<x;b+=3){let C=b+0,E=b+1,L=b+2;A[w++]=C,A[w++]=E,A[w++]=E,A[w++]=L,A[w++]=L,A[w++]=C}}y.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function u(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&o(v)}}return{get:h,update:c,getWireframeAttribute:u,dispose:d}}function fb(n,t,e){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function h(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function c(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function db(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function pb(n,t,e){let i=new WeakMap,s=new Ae;function r(a,l,o){let h=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=c!==void 0?c.length:0,u=i.get(l);if(u===void 0||u.count!==f){let C=function(){b.dispose(),i.delete(l),l.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let y=l.attributes.position.count*_,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*A*4*f),b=new Lr(M,y,A,f);b.type=wi,b.needsUpdate=!0;let w=_*4;for(let E=0;E<f;E++){let L=g[E],I=m[E],R=x[E],N=y*A*4*E;for(let B=0;B<L.count;B++){let W=B*w;d===!0&&(s.fromBufferAttribute(L,B),M[N+W+0]=s.x,M[N+W+1]=s.y,M[N+W+2]=s.z,M[N+W+3]=0),p===!0&&(s.fromBufferAttribute(I,B),M[N+W+4]=s.x,M[N+W+5]=s.y,M[N+W+6]=s.z,M[N+W+7]=0),v===!0&&(s.fromBufferAttribute(R,B),M[N+W+8]=s.x,M[N+W+9]=s.y,M[N+W+10]=s.z,M[N+W+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:b,size:new Vt(y,A)},i.set(l,u),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<h.length;v++)d+=h[v];let p=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",h)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function mb(n,t,e,i,s){let r=new WeakMap;function a(h){let c=s.render.frame,f=h.geometry,u=t.get(h,f);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==c&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function l(){r=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:l}}var gb={[th]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[or]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function bb(n,t,e,i,s,r){let a=new Oe(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,h=null,c=new Fe;c.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ge([0,2,0,0,2,0],2));let f=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(c,f),d=new kn(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,x=null,_=[],y=!1,A=performance.now();this.setSize=function(M,b){a.setSize(M,b),l!==null&&l.setSize(M,b),o!==null&&o.setSize(M,b);for(let w=0;w<_.length;w++){let C=_[w];C.setSize&&C.setSize(M,b)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let b=a.width,w=a.height;_.length>0&&l===null&&(l=new Oe(b,w,{type:qe,depthBuffer:!1,stencilBuffer:!1}),o=new Oe(b,w,{type:qe,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&_.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&h===null&&(h=new Ln(b,w),r===!0&&(h.format=gn,h.type=xs)),a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<_.length;E++){let L=_[E];L.setSize&&L.setSize(b,w),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(M,b){if(g||M.toneMapping===ki&&_.length===0)return!1;if(x=b,b!==null){let w=b.width,C=b.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=ki,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,g=!0;let b=performance.now(),w=(b-A)/1e3;A=b;let C=a,E=l;for(let L=0;L<_.length;L++){let I=_[L];I.enabled!==!1&&(I.render(M,E,C,w),I.needsSwap!==!1&&(C=E,E=E===l?o:l))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,f.defines={},xe.getTransfer(p)===we&&(f.defines.SRGB_TRANSFER="");let L=gb[v];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(x),M.render(u,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),f.dispose()}}var Sd=new gi,wd=new Ln(1,1),Td=new Br(1),Ad=new Lr,Ed=new vo,Rd=new Or,id=[],nd=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function fr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=id[s];if(r===void 0&&(r=new Float32Array(s),id[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Cl(n,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function _b(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function yb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function Mb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,i))return;ad.set(i),n.uniformMatrix2fv(this.addr,!1,ad),$e(e,i)}}function Sb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,i))return;rd.set(i),n.uniformMatrix3fv(this.addr,!1,rd),$e(e,i)}}function wb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,i))return;sd.set(i),n.uniformMatrix4fv(this.addr,!1,sd),$e(e,i)}}function Tb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function Eb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function Rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function Cb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Pb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function Ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function Lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function Pl(n){return n.version===0&&(n.compareFunction=gh,n.needsUpdate=!0),n}function Db(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Pl(wd):r=Sd,e.setTexture2D(t||r,s)}function kb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ed,s)}function Nb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Pl(Td):r=Rd,e.setTextureCube(t||r,s)}function Ub(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ad,s)}function Fb(n){switch(n){case 5126:return xb;case 35664:return vb;case 35665:return _b;case 35666:return yb;case 35674:return Mb;case 35675:return Sb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Ab;case 35668:case 35672:return Eb;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Ib;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return kb;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return Ub}}function zb(n,t){n.uniform1fv(this.addr,t)}function Ob(n,t){let e=fr(t,this.size,2);n.uniform2fv(this.addr,e)}function Bb(n,t){let e=fr(t,this.size,3);n.uniform3fv(this.addr,e)}function Gb(n,t){let e=fr(t,this.size,4);n.uniform4fv(this.addr,e)}function Vb(n,t){let e=fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Hb(n,t){let e=fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Wb(n,t){let e=fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function qb(n,t){n.uniform1iv(this.addr,t)}function Xb(n,t){n.uniform2iv(this.addr,t)}function Kb(n,t){n.uniform3iv(this.addr,t)}function jb(n,t){n.uniform4iv(this.addr,t)}function Yb(n,t){n.uniform1uiv(this.addr,t)}function Jb(n,t){n.uniform2uiv(this.addr,t)}function Zb(n,t){n.uniform3uiv(this.addr,t)}function $b(n,t){n.uniform4uiv(this.addr,t)}function Qb(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Pl(wd):a=Sd;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function tx(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ed,r[a])}function ex(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Pl(Td):a=Rd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function ix(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ad,r[a])}function nx(n){switch(n){case 5126:return zb;case 35664:return Ob;case 35665:return Bb;case 35666:return Gb;case 35674:return Vb;case 35675:return Hb;case 35676:return Wb;case 5124:case 35670:return qb;case 35667:case 35671:return Xb;case 35668:case 35672:return Kb;case 35669:case 35673:return jb;case 5125:return Yb;case 36294:return Jb;case 36295:return Zb;case 36296:return $b;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return ix}}var Dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Fb(e.type)}},kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nx(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function od(n,t){n.seq.push(t),n.map[t.id]=t}function sx(n,t,e){let i=n.name,s=i.length;for(Ph.lastIndex=0;;){let r=Ph.exec(i),a=Ph.lastIndex,l=r[1],o=r[2]==="]",h=r[3];if(o&&(l=l|0),h===void 0||h==="["&&a+2===s){od(e,h===void 0?new Dh(l,n,t):new kh(l,n,t));break}else{let f=e.map[l];f===void 0&&(f=new Nh(l),od(e,f)),e=f}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);sx(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ld(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var rx=37297,ax=0;function ox(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var cd=new ee;function lx(n){xe._getMatrix(cd,xe.workingColorSpace,n);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case Ir:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ox(n.getShaderSource(t),l)}else return r}function cx(n,t){let e=lx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hx={[th]:"Linear",[eh]:"Reinhard",[ih]:"Cineon",[or]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[nh]:"Custom"};function ux(n,t){let e=hx[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Al=new V;function fx(){xe.getLuminanceCoefficients(Al);let n=Al.x.toFixed(4),t=Al.y.toFixed(4),e=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function px(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function mx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function ca(n){return n!==""}function ud(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(n){return n.replace(gx,bx)}function bx(n,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uh(e)}var xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(n){return n.replace(xx,vx)}function vx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var _x={[$n]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function yx(n){return _x[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mx={[Qn]:"ENVMAP_MODE_REFRACTION"};function Sx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Mx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wx={[Oo]:"ENVMAP_BLENDING_MULTIPLY",[Df]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function Tx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ax(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=yx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Sx(e),f=Tx(e),u=dx(e),d=px(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ca).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ca).join(`
`),g.length>0&&(g+=`
`)):(v=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),g=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?he.tonemapping_pars_fragment:"",e.toneMapping!==ki?ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,cx("linearToOutputTexel",e.outputColorSpace),fx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),a=Uh(a),a=ud(a,e),a=fd(a,e),l=Uh(l),l=ud(l,e),l=fd(l,e),a=dd(a),l=dd(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+v+a,_=m+g+l,y=ld(s,s.VERTEX_SHADER,x),A=ld(s,s.FRAGMENT_SHADER,_);s.attachShader(p,y),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(y)||"",R=s.getShaderInfoLog(A)||"",N=L.trim(),B=I.trim(),W=R.trim(),D=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,A);else{let G=hd(s,y,"vertex"),q=hd(s,A,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+G+`
`+q)}else N!==""?Zt("WebGLProgram: Program Info Log:",N):(B===""||W==="")&&(H=!1);H&&(E.diagnostics={runnable:D,programLog:N,vertexShader:{log:B,prefix:v},fragmentShader:{log:W,prefix:g}})}s.deleteShader(y),s.deleteShader(A),b=new cr(s,p),w=mx(s,p)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,rx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ax++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var Ex=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new zh(t),e.set(t,i)),i}},zh=class{constructor(t){this.id=Ex++,this.code=t,this.usedTimes=0}};function Rx(n){return n===ts||n===sa||n===ra}function Cx(n,t,e,i,s,r){let a=new Dr,l=new Fh,o=new Set,h=[],c=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return o.add(b),b===0?"uv":`uv${b}`}function p(b,w,C,E,L,I){let R=E.fog,N=L.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?E.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,D=t.get(b.envMap||B,W),H=u[b.type],G=i.precision;b.precision!==null&&(G=i.getMaxPrecision(b.precision),G!==b.precision&&Zt("WebGLProgram.getParameters:",b.precision,"not supported, using",G,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ct=q!==void 0?q.length:0,pt=0;N.morphAttributes.position!==void 0&&(pt=1),N.morphAttributes.normal!==void 0&&(pt=2),N.morphAttributes.color!==void 0&&(pt=3);let St,Z,xt,gt;if(H){let Lt=xn[H];St=Lt.vertexShader,Z=Lt.fragmentShader}else{St=b.vertexShader,Z=b.fragmentShader;let Lt=l.getVertexShaderStage(b),ce=l.getFragmentShaderStage(b);l.update(b,Lt,ce),xt=Lt.id,gt=ce.id}let Ct=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),U=L.isInstancedMesh===!0,Q=L.isBatchedMesh===!0,X=!!b.map,O=!!b.matcap,rt=!!D,ot=rt&&D.isPMREMTexture===!0,mt=!!b.aoMap,et=!!b.lightMap,J=!!b.bumpMap&&b.wireframe===!1,at=!!b.normalMap,Pt=!!b.displacementMap,Nt=!!b.emissiveMap,zt=!!b.metalnessMap,jt=!!b.roughnessMap,te=b.anisotropy>0,F=b.clearcoat>0,pe=b.diffuseRoughness>0,ne=b.dispersion>0,le=b.retroreflectivity>0,_t=b.iridescence>0,Ie=b.sheen>0,Gt=b.transmission>0,ie=te&&!!b.anisotropyMap,P=F&&!!b.clearcoatMap,S=F&&!!b.clearcoatNormalMap,K=F&&!!b.clearcoatRoughnessMap,ut=pe&&!!b.diffuseRoughnessMap,lt=_t&&!!b.iridescenceMap,yt=_t&&!!b.iridescenceThicknessMap,wt=Ie&&!!b.sheenColorMap,nt=Ie&&!!b.sheenRoughnessMap,st=!!b.specularMap,Mt=!!b.specularColorMap,Ft=!!b.specularIntensityMap,k=Gt&&!!b.transmissionMap,it=Gt&&!!b.thicknessMap,ft=!!b.gradientMap,vt=!!b.alphaMap,Rt=b.alphaTest>0,It=!!b.alphaHash,Yt=!!b.extensions,dt=ki;b.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(dt=n.toneMapping);let ae=ot?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Xt={shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:St,fragmentShader:Z,defines:b.defines,customVertexShaderID:xt,customFragmentShaderID:gt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:G,batching:Q,batchingColor:Q&&L._colorsTexture!==null,instancing:U,instancingColor:U&&L.instanceColor!==null,instancingMorph:U&&L.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:X,matcap:O,envMap:rt,envMapMode:rt&&D.mapping,envMapPMREM:ot,envMapMaxLod:ot?ae.length-1:null,envMapSize:ot?ae[0].width:null,aoMap:mt,lightMap:et,bumpMap:J,normalMap:at,displacementMap:Pt,emissiveMap:Nt,normalMapObjectSpace:at&&b.normalMapType===Ff,normalMapTangentSpace:at&&b.normalMapType===aa,packedNormalMap:at&&b.normalMapType===aa&&Rx(b.normalMap.format),metalnessMap:zt,roughnessMap:jt,anisotropy:te,anisotropyMap:ie,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:K,diffuseRoughness:pe,diffuseRoughnessMap:ut,dispersion:ne,retroreflection:le,iridescence:_t,iridescenceMap:lt,iridescenceThicknessMap:yt,sheen:Ie,sheenColorMap:wt,sheenRoughnessMap:nt,specularMap:st,specularColorMap:Mt,specularIntensityMap:Ft,transmission:Gt,transmissionMap:k,thicknessMap:it,gradientMap:ft,opaque:b.transparent===!1&&b.blending===sr&&b.alphaToCoverage===!1,alphaMap:vt,alphaTest:Rt,alphaHash:It,combine:b.combine,mapUv:X&&d(b.map.channel),aoMapUv:mt&&d(b.aoMap.channel),lightMapUv:et&&d(b.lightMap.channel),bumpMapUv:J&&d(b.bumpMap.channel),normalMapUv:at&&d(b.normalMap.channel),displacementMapUv:Pt&&d(b.displacementMap.channel),emissiveMapUv:Nt&&d(b.emissiveMap.channel),metalnessMapUv:zt&&d(b.metalnessMap.channel),roughnessMapUv:jt&&d(b.roughnessMap.channel),anisotropyMapUv:ie&&d(b.anisotropyMap.channel),clearcoatMapUv:P&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(b.sheenRoughnessMap.channel),specularMapUv:st&&d(b.specularMap.channel),specularColorMapUv:Mt&&d(b.specularColorMap.channel),specularIntensityMapUv:Ft&&d(b.specularIntensityMap.channel),transmissionMapUv:k&&d(b.transmissionMap.channel),thicknessMapUv:it&&d(b.thicknessMap.channel),alphaMapUv:vt&&d(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(at||te),vertexNormals:!!N.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(X||vt),fog:!!R,useFog:b.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||N.attributes.normal===void 0&&at===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:pt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:X&&b.map.isVideoTexture===!0&&xe.getTransfer(b.map.colorSpace)===we,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&xe.getTransfer(b.emissiveMap.colorSpace)===we,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_e,flipSided:b.side===li,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Yt&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&b.extensions.multiDraw===!0||Q)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xt.vertexUv1s=o.has(1),Xt.vertexUv2s=o.has(2),Xt.vertexUv3s=o.has(3),o.clear(),Xt}function v(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)w.push(C),w.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(g(w,b),m(w,b)),w.push(b.customProgramCacheKey),w.join()}function g(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function m(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let w=u[b.type],C;if(w){let E=xn[w];C=ys.clone(E.uniforms)}else C=b.uniforms;return C}function _(b,w){let C=c.get(w);return C!==void 0?++C.usedTimes:(C=new Ax(n,w,b,s),h.push(C),c.set(w,C)),C}function y(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),c.delete(b.cacheKey),b.destroy()}}function A(b){l.remove(b)}function M(){l.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:A,programs:h,dispose:M}}function Px(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ix(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function md(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,p,v,g,m){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},n[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=p,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function o(u,d,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);let _=l(u,d,p,v,g,m);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):e.push(_)}function h(u,d,p,v,g,m){let x=l(u,d,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function c(u,d){e.length>1&&e.sort(u||Ix),i.length>1&&i.sort(d||md),s.length>1&&s.sort(d||md)}function f(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:h,finish:f,sort:c}}function Lx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new gd,n.set(i,[a])):s>=r.length?(a=new gd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Dx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Ut};break;case"SpotLight":e={position:new V,direction:new V,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function kx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Nx=0;function Ux(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Fx(n){let t=new Dx,e=kx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new me,a=new me;function l(h){let c=0,f=0,u=0,d=0,p=0,v=0,g=0,m=0,x=0,_=0,y=0,A=0,M=0,b=0,w=0,C=0;h.sort(Ux);for(let L=0,I=h.length;L<I;L++){let R=h[L],N=R.color,B=R.intensity,W=R.distance,D=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ts?D=R.shadow.map.texture:D=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)c+=N.r*B,f+=N.g*B,u+=N.b*B;else if(R.isSunLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,q=e.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=D;let ct=G.getViewportCount();for(let pt=0;pt<ct;pt++)i.sunShadowMatrix[v+pt]=G.getMatrix(pt),i.sunShadowCascade[v+pt]=G._cascadeData[pt];v+=ct,p++}i.sun[d]=H,d++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,q=e.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=D,i.directionalShadowMatrix[g]=R.shadow.matrix,A++}i.directional[g]=H,g++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(N).multiplyScalar(B),H.distance=W,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[x]=H;let G=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,G.updateMatrices(R),R.castShadow&&C++),i.spotLightMatrix[x]=G.matrix,R.castShadow){let q=e.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=D,b++}x++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(N).multiplyScalar(B),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[_]=H,_++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let G=R.shadow,q=e.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=R.shadow.matrix,M++}i.point[m]=H,m++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(B),H.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[y]=H,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.sunLength!==d||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==_||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==A||E.numPointShadows!==M||E.numSpotShadows!==b||E.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=g,i.spot.length=x,i.rectArea.length=_,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,E.sunLength=d,E.directionalLength=g,E.pointLength=m,E.spotLength=x,E.rectAreaLength=_,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=A,E.numPointShadows=M,E.numSpotShadows=b,E.numSpotMaps=w,i.version=Nx++)}function o(h,c){let f=0,u=0,d=0,p=0,v=0,g=0,m=c.matrixWorldInverse;for(let x=0,_=h.length;x<_;x++){let y=h[x];if(y.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(y.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:l,setupView:o,state:i}}function bd(n){let t=new Fx(n),e=[],i=[],s=[];function r(f){c.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){i.push(f)}function o(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function h(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:o,setupLightsView:h,pushLight:a,pushShadow:l}}function zx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new bd(n),t.set(s,[l])):r>=a.length?(l=new bd(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`,Gx=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Vx=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],xd=new me,la=new V,Ih=new V;function Hx(n,t,e){let i=new jn,s=new Vt,r=new Vt,a=new Ae,l=new To,o=new Ao,h={},c=e.maxTextureSize,f={[Di]:li,[li]:Di,[_e]:_e},u=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Ox,fragmentShader:Bx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new se(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$n;let m=this.type;this.render=function(M,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===gf&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$n);let C=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Nn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let R=m!==this.type;R&&b.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=M.length;N<B;N++){let W=M[N],D=W.shadow;if(D===void 0){Zt("WebGLShadowMap:",W,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let H=D.getFrameExtents();s.multiply(H),r.copy(D.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/H.x),s.x=r.x*H.x,D.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/H.y),s.y=r.y*H.y,D.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=G,D.map===null||R===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===nr){if(W.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Oe(s.x,s.y,{format:ts,type:qe,minFilter:si,magFilter:si,generateMipmaps:!1}),D.map.texture.name=W.name+".shadowMap",D.map.depthTexture=new Ln(s.x,s.y,wi),D.map.depthTexture.name=W.name+".shadowMapDepth",D.map.depthTexture.format=hn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ze,D.map.depthTexture.magFilter=ze}else W.isPointLight?(D.map=new ha(s.x),D.map.depthTexture=new Br(s.x,en)):(D.map=new Oe(s.x,s.y),D.map.depthTexture=new Ln(s.x,s.y,en)),D.map.depthTexture.name=W.name+".shadowMap",D.map.depthTexture.format=hn,this.type===$n?(D.map.depthTexture.compareFunction=G?mh:ph,D.map.depthTexture.minFilter=si,D.map.depthTexture.magFilter=si):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ze,D.map.depthTexture.magFilter=ze);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let q=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();W.isPointLight!==!0&&D.updateMatrices(W,w);let ct=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let pt=0;pt<q;pt++){let St=D.getCamera(pt);if(W.isPointLight){let Z=D.camera,xt=D.matrix,gt=W.distance||Z.far;gt!==Z.far&&(Z.far=gt,Z.updateProjectionMatrix()),la.setFromMatrixPosition(W.matrixWorld),Z.position.copy(la),Ih.copy(Z.position),Ih.add(Gx[pt]),Z.up.copy(Vx[pt]),Z.lookAt(Ih),Z.updateMatrixWorld(),xt.makeTranslation(-la.x,-la.y,-la.z),xd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),D._frustum.setFromProjectionMatrix(xd,Z.coordinateSystem,Z.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,pt),n.clear();else{pt===0&&(n.setRenderTarget(D.map),n.clear());let Z=D.getViewport(pt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(a)}i=D.getFrustum(pt),y(b,w,St,W,ct,this.type)}D.isPointLightShadow!==!0&&this.type===nr&&x(D,w),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(C,E,L)};function x(M,b){let w=t.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Oe(s.x,s.y,{format:ts,type:qe}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(b,null,w,u,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(b,null,w,d,v,null)}function _(M,b,w,C){let E=null,L=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)E=L;else if(E=w.isPointLight===!0?o:l,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let I=E.uuid,R=b.uuid,N=h[I];N===void 0&&(N={},h[I]=N);let B=N[R];B===void 0&&(B=E.clone(),N[R]=B,b.addEventListener("dispose",A)),E=B}if(E.visible=b.visible,E.wireframe=b.wireframe,C===nr?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:f[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=n.properties.get(E);I.light=w}return E}function y(M,b,w,C,E,L){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===nr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let N=t.update(M),B=M.material;if(Array.isArray(B)){let W=N.groups;for(let D=0,H=W.length;D<H;D++){let G=W[D],q=B[G.materialIndex];if(q&&q.visible){let ct=_(M,q,C,L);M.onBeforeShadow(n,M,b,w,N,ct,G),n.renderBufferDirect(w,null,N,ct,M,G),M.onAfterShadow(n,M,b,w,N,ct,G)}}}else if(B.visible){let W=_(M,B,C,L);M.onBeforeShadow(n,M,b,w,N,W,null),n.renderBufferDirect(w,null,N,W,M,null),M.onAfterShadow(n,M,b,w,N,W,null)}}let R=M.children;for(let N=0,B=R.length;N<B;N++)y(R[N],b,w,C,E,L)}function A(M){M.target.removeEventListener("dispose",A);for(let w in h){let C=h[w],E=M.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function Wx(n,t){function e(){let k=!1,it=new Ae,ft=null,vt=new Ae(0,0,0,0);return{setMask:function(Rt){ft!==Rt&&!k&&(n.colorMask(Rt,Rt,Rt,Rt),ft=Rt)},setLocked:function(Rt){k=Rt},setClear:function(Rt,It,Yt,dt,ae){ae===!0&&(Rt*=dt,It*=dt,Yt*=dt),it.set(Rt,It,Yt,dt),vt.equals(it)===!1&&(n.clearColor(Rt,It,Yt,dt),vt.copy(it))},reset:function(){k=!1,ft=null,vt.set(-1,0,0,0)}}}function i(){let k=!1,it=!1,ft=null,vt=null,Rt=null;return{setReversed:function(It){if(it!==It){let Yt=t.get("EXT_clip_control");It?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),it=It;let dt=Rt;Rt=null,this.setClear(dt)}},getReversed:function(){return it},setTest:function(It){It?ht(n.DEPTH_TEST):U(n.DEPTH_TEST)},setMask:function(It){ft!==It&&!k&&(n.depthMask(It),ft=It)},setFunc:function(It){if(it&&(It=jf[It]),vt!==It){switch(It){case ao:n.depthFunc(n.NEVER);break;case oo:n.depthFunc(n.ALWAYS);break;case lo:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case co:n.depthFunc(n.EQUAL);break;case ho:n.depthFunc(n.GEQUAL);break;case uo:n.depthFunc(n.GREATER);break;case fo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=It}},setLocked:function(It){k=It},setClear:function(It){Rt!==It&&(Rt=It,it&&(It=1-It),n.clearDepth(It))},reset:function(){k=!1,ft=null,vt=null,Rt=null,it=!1}}}function s(){let k=!1,it=null,ft=null,vt=null,Rt=null,It=null,Yt=null,dt=null,ae=null;return{setTest:function(Xt){k||(Xt?ht(n.STENCIL_TEST):U(n.STENCIL_TEST))},setMask:function(Xt){it!==Xt&&!k&&(n.stencilMask(Xt),it=Xt)},setFunc:function(Xt,Lt,ce){(ft!==Xt||vt!==Lt||Rt!==ce)&&(n.stencilFunc(Xt,Lt,ce),ft=Xt,vt=Lt,Rt=ce)},setOp:function(Xt,Lt,ce){(It!==Xt||Yt!==Lt||dt!==ce)&&(n.stencilOp(Xt,Lt,ce),It=Xt,Yt=Lt,dt=ce)},setLocked:function(Xt){k=Xt},setClear:function(Xt){ae!==Xt&&(n.clearStencil(Xt),ae=Xt)},reset:function(){k=!1,it=null,ft=null,vt=null,Rt=null,It=null,Yt=null,dt=null,ae=null}}}let r=new e,a=new i,l=new s,o={},h=new WeakMap,c={},f={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,x=null,_=null,y=null,A=null,M=null,b=null,w=new Ut(0,0,0),C=0,E=!1,L=null,I=null,R=null,N=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,H=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=H>=2);let q=null,ct={},pt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),Z=new Ae().fromArray(pt),xt=new Ae().fromArray(St);function gt(k,it,ft,vt){let Rt=new Uint8Array(4),It=n.createTexture();n.bindTexture(k,It),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<ft;Yt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(it+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return It}let Ct={};Ct[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ht(n.DEPTH_TEST),a.setFunc(qs),at(!1),Pt(Jc),ht(n.CULL_FACE),et(Nn);function ht(k){c[k]!==!0&&(n.enable(k),c[k]=!0)}function U(k){c[k]!==!1&&(n.disable(k),c[k]=!1)}function Q(k,it){return k===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===it&&u[n.READ_FRAMEBUFFER]===it?!1:(n.bindFramebuffer(n.FRAMEBUFFER,it),u[n.DRAW_FRAMEBUFFER]=it,u[n.READ_FRAMEBUFFER]=it,!0):u[k]===it?!1:(n.bindFramebuffer(k,it),u[k]=it,!0)}function X(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),u[k]||null}function O(k,it){let ft=p,vt=!1;if(k){ft=d.get(it),ft===void 0&&(ft=[],d.set(it,ft));let Rt=k.textures;if(ft.length!==Rt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let It=0,Yt=Rt.length;It<Yt;It++)ft[It]=n.COLOR_ATTACHMENT0+It;ft.length=Rt.length,vt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,vt=!0);vt&&n.drawBuffers(ft)}function rt(k){return v!==k?(n.useProgram(k),v=k,!0):!1}let ot={[ms]:n.FUNC_ADD,[bf]:n.FUNC_SUBTRACT,[xf]:n.FUNC_REVERSE_SUBTRACT};ot[vf]=n.MIN,ot[_f]=n.MAX;let mt={[yf]:n.ZERO,[ar]:n.ONE,[Mf]:n.SRC_COLOR,[Qc]:n.SRC_ALPHA,[Rf]:n.SRC_ALPHA_SATURATE,[Af]:n.DST_COLOR,[wf]:n.DST_ALPHA,[Sf]:n.ONE_MINUS_SRC_COLOR,[gs]:n.ONE_MINUS_SRC_ALPHA,[Ef]:n.ONE_MINUS_DST_COLOR,[Tf]:n.ONE_MINUS_DST_ALPHA,[Cf]:n.CONSTANT_COLOR,[Pf]:n.ONE_MINUS_CONSTANT_COLOR,[If]:n.CONSTANT_ALPHA,[Lf]:n.ONE_MINUS_CONSTANT_ALPHA};function et(k,it,ft,vt,Rt,It,Yt,dt,ae,Xt){if(k===Nn){g===!0&&(U(n.BLEND),g=!1);return}if(g===!1&&(ht(n.BLEND),g=!0),k!==rr){if(k!==m||Xt!==E){if((x!==ms||A!==ms)&&(n.blendEquation(n.FUNC_ADD),x=ms,A=ms),Xt)switch(k){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ei:n.blendFunc(n.ONE,n.ONE);break;case Zc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $c:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",k);break}else switch(k){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zc:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",k);break}_=null,y=null,M=null,b=null,w.set(0,0,0),C=0,m=k,E=Xt}return}Rt=Rt||it,It=It||ft,Yt=Yt||vt,(it!==x||Rt!==A)&&(n.blendEquationSeparate(ot[it],ot[Rt]),x=it,A=Rt),(ft!==_||vt!==y||It!==M||Yt!==b)&&(n.blendFuncSeparate(mt[ft],mt[vt],mt[It],mt[Yt]),_=ft,y=vt,M=It,b=Yt),(dt.equals(w)===!1||ae!==C)&&(n.blendColor(dt.r,dt.g,dt.b,ae),w.copy(dt),C=ae),m=k,E=!1}function J(k,it){k.side===_e?U(n.CULL_FACE):ht(n.CULL_FACE);let ft=k.side===li;it&&(ft=!ft),at(ft),k.blending===sr&&k.transparent===!1?et(Nn):et(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let vt=k.stencilWrite;l.setTest(vt),vt&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),zt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):U(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(k){L!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),L=k)}function Pt(k){k!==pf?(ht(n.CULL_FACE),k!==I&&(k===Jc?n.cullFace(n.BACK):k===mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):U(n.CULL_FACE),I=k}function Nt(k){k!==R&&(D&&n.lineWidth(k),R=k)}function zt(k,it,ft){k?(ht(n.POLYGON_OFFSET_FILL),(N!==it||B!==ft)&&(N=it,B=ft,a.getReversed()&&(it=-it,ft=-ft),n.polygonOffset(it,ft))):U(n.POLYGON_OFFSET_FILL)}function jt(k){k?ht(n.SCISSOR_TEST):U(n.SCISSOR_TEST)}function te(k){k===void 0&&(k=n.TEXTURE0+W-1),q!==k&&(n.activeTexture(k),q=k)}function F(k,it,ft){ft===void 0&&(q===null?ft=n.TEXTURE0+W-1:ft=q);let vt=ct[ft];vt===void 0&&(vt={type:void 0,texture:void 0},ct[ft]=vt),(vt.type!==k||vt.texture!==it)&&(q!==ft&&(n.activeTexture(ft),q=ft),n.bindTexture(k,it||Ct[k]),vt.type=k,vt.texture=it)}function pe(){let k=ct[q];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ne(){try{n.compressedTexImage2D(...arguments)}catch(k){Jt("WebGLState:",k)}}function le(){try{n.compressedTexImage3D(...arguments)}catch(k){Jt("WebGLState:",k)}}function _t(){try{n.texSubImage2D(...arguments)}catch(k){Jt("WebGLState:",k)}}function Ie(){try{n.texSubImage3D(...arguments)}catch(k){Jt("WebGLState:",k)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Jt("WebGLState:",k)}}function ie(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Jt("WebGLState:",k)}}function P(){try{n.texStorage2D(...arguments)}catch(k){Jt("WebGLState:",k)}}function S(){try{n.texStorage3D(...arguments)}catch(k){Jt("WebGLState:",k)}}function K(){try{n.texImage2D(...arguments)}catch(k){Jt("WebGLState:",k)}}function ut(){try{n.texImage3D(...arguments)}catch(k){Jt("WebGLState:",k)}}function lt(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function yt(k,it){f[k]!==it&&(n.pixelStorei(k,it),f[k]=it)}function wt(k){Z.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Z.copy(k))}function nt(k){xt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),xt.copy(k))}function st(k,it){let ft=h.get(it);ft===void 0&&(ft=new WeakMap,h.set(it,ft));let vt=ft.get(k);vt===void 0&&(vt=n.getUniformBlockIndex(it,k.name),n.uniformBlockBinding(it,vt,vt),ft.set(k,vt))}function Mt(k,it,ft){let Rt=h.get(it).get(k);o[Rt]!==ft&&(n.bindBufferBase(n.UNIFORM_BUFFER,Rt,ft),o[Rt]=ft)}function Ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},q=null,ct={},u={},o={},d=new WeakMap,p=[],v=null,g=!1,m=null,x=null,_=null,y=null,A=null,M=null,b=null,w=new Ut(0,0,0),C=0,E=!1,L=null,I=null,R=null,N=null,B=null,Z.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ht,disable:U,bindFramebuffer:Q,getBoundFramebuffer:X,drawBuffers:O,useProgram:rt,setBlending:et,setMaterial:J,setFlipSided:at,setCullFace:Pt,setLineWidth:Nt,setPolygonOffset:zt,setScissorTest:jt,activeTexture:te,bindTexture:F,unbindTexture:pe,compressedTexImage2D:ne,compressedTexImage3D:le,texImage2D:K,texImage3D:ut,pixelStorei:yt,getParameter:lt,updateUBOMapping:st,uniformBlockBinding:Mt,texStorage2D:P,texStorage3D:S,texSubImage2D:_t,texSubImage3D:Ie,compressedTexSubImage2D:Gt,compressedTexSubImage3D:ie,scissor:wt,viewport:nt,reset:Ft}}function qx(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Vt,c=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return g?new OffscreenCanvas(P,S):Ks("canvas")}function x(P,S,K){let ut=1,lt=ie(P);if((lt.width>K||lt.height>K)&&(ut=K/Math.max(lt.width,lt.height)),ut<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let yt=Math.floor(ut*lt.width),wt=Math.floor(ut*lt.height);u===void 0&&(u=m(yt,wt));let nt=S?m(yt,wt):u;return nt.width=yt,nt.height=wt,nt.getContext("2d").drawImage(P,0,0,yt,wt),Zt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+yt+"x"+wt+")."),nt}else return"data"in P&&Zt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function _(P){return P.type===wi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,S,K,ut,lt,yt=!1){if(P!==null){if(n[P]!==void 0)return n[P];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let wt;ut&&(wt=t.get("EXT_texture_norm16"),wt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=S;if(S===n.RED&&(K===n.FLOAT&&(nt=n.R32F),K===n.HALF_FLOAT&&(nt=n.R16F),K===n.UNSIGNED_BYTE&&(nt=n.R8),K===n.UNSIGNED_SHORT&&wt&&(nt=wt.R16_EXT),K===n.SHORT&&wt&&(nt=wt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(nt=n.R8UI),K===n.UNSIGNED_SHORT&&(nt=n.R16UI),K===n.UNSIGNED_INT&&(nt=n.R32UI),K===n.BYTE&&(nt=n.R8I),K===n.SHORT&&(nt=n.R16I),K===n.INT&&(nt=n.R32I)),S===n.RG&&(K===n.FLOAT&&(nt=n.RG32F),K===n.HALF_FLOAT&&(nt=n.RG16F),K===n.UNSIGNED_BYTE&&(nt=n.RG8),K===n.UNSIGNED_SHORT&&wt&&(nt=wt.RG16_EXT),K===n.SHORT&&wt&&(nt=wt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(nt=n.RG8UI),K===n.UNSIGNED_SHORT&&(nt=n.RG16UI),K===n.UNSIGNED_INT&&(nt=n.RG32UI),K===n.BYTE&&(nt=n.RG8I),K===n.SHORT&&(nt=n.RG16I),K===n.INT&&(nt=n.RG32I)),S===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),K===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),K===n.UNSIGNED_INT&&(nt=n.RGB32UI),K===n.BYTE&&(nt=n.RGB8I),K===n.SHORT&&(nt=n.RGB16I),K===n.INT&&(nt=n.RGB32I)),S===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),K===n.UNSIGNED_INT&&(nt=n.RGBA32UI),K===n.BYTE&&(nt=n.RGBA8I),K===n.SHORT&&(nt=n.RGBA16I),K===n.INT&&(nt=n.RGBA32I)),S===n.RGB&&(K===n.UNSIGNED_SHORT&&wt&&(nt=wt.RGB16_EXT),K===n.SHORT&&wt&&(nt=wt.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),S===n.RGBA){let st=yt?Ir:xe.getTransfer(lt);K===n.FLOAT&&(nt=n.RGBA32F),K===n.HALF_FLOAT&&(nt=n.RGBA16F),K===n.UNSIGNED_BYTE&&(nt=st===we?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&wt&&(nt=wt.RGBA16_EXT),K===n.SHORT&&wt&&(nt=wt.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function b(P,S){let K;return P?S===null||S===en||S===xs?K=n.DEPTH24_STENCIL8:S===wi?K=n.DEPTH32F_STENCIL8:S===lr&&(K=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===en||S===xs?K=n.DEPTH_COMPONENT24:S===wi?K=n.DEPTH_COMPONENT32F:S===lr&&(K=n.DEPTH_COMPONENT16),K}function w(P,S){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==ze&&P.minFilter!==si?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function C(P){let S=new WeakRef(P);i.get(P).__ref=S,p.add(S),v.register(P,S,S)}function E(P){let S=i.get(P).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function L(P){R(P.target)}function I(P){N(P.target)}function R(P){P.removeEventListener("dispose",L),E(P),W(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&f.delete(P)}function N(P){P.removeEventListener("dispose",I),E(P),H(P)}function B(){for(let P of p){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):R(S))}p.clear(),f.clear()}function W(P){let S=i.get(P);if(S.__webglInit===void 0)return;let K=P.source,ut=d.get(K);if(ut){let lt=ut[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&D(P),Object.keys(ut).length===0&&d.delete(K)}i.remove(P)}function D(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let K=P.source,ut=d.get(K);delete ut[S.__cacheKey],a.memory.textures--}function H(P){let S=i.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let K=P.depthTexture;if(K&&K.renderTarget===P&&R(K),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(S.__webglFramebuffer[lt]))for(let yt=0;yt<S.__webglFramebuffer[lt].length;yt++)n.deleteFramebuffer(S.__webglFramebuffer[lt][yt]);else n.deleteFramebuffer(S.__webglFramebuffer[lt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[lt])}else{if(Array.isArray(S.__webglFramebuffer))for(let lt=0;lt<S.__webglFramebuffer.length;lt++)n.deleteFramebuffer(S.__webglFramebuffer[lt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let lt=0;lt<S.__webglColorRenderbuffer.length;lt++)S.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[lt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ut=P.textures;for(let lt=0,yt=ut.length;lt<yt;lt++){let wt=i.get(ut[lt]);wt.__webglTexture&&(n.deleteTexture(wt.__webglTexture),a.memory.textures--),i.remove(ut[lt])}i.remove(P)}let G=0;function q(){G=0}function ct(){return G}function pt(P){G=P}function St(){let P=G;return P>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,P}function Z(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function xt(P,S){let K=i.get(P);if(P.isVideoTexture&&Ie(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let ut=P.image;if(ut===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{et(K,P,S);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+S)}function gt(P,S){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){et(K,P,S);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+S)}function Ct(P,S){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){et(K,P,S);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+S)}function ht(P,S){let K=i.get(P);if(P.version>0&&K.__version!==P.version){J(K,P,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+S)}let U={[Cn]:n.REPEAT,[cn]:n.CLAMP_TO_EDGE,[po]:n.MIRRORED_REPEAT},Q={[ze]:n.NEAREST,[Bo]:n.NEAREST_MIPMAP_NEAREST,[oh]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Nf]:n.LINEAR_MIPMAP_NEAREST,[bs]:n.LINEAR_MIPMAP_LINEAR},X={[Of]:n.NEVER,[gh]:n.ALWAYS,[Bf]:n.LESS,[ph]:n.LEQUAL,[Gf]:n.EQUAL,[mh]:n.GEQUAL,[Vf]:n.GREATER,[Hf]:n.NOTEQUAL};function O(P,S){let K=S.magFilter,ut=S.minFilter;if(S.type===wi&&S.format!==hn&&S.format!==gn&&t.has("OES_texture_float_linear")===!1&&((K!==ze||ut!==ze&&ut!==Bo)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=ze,ut=ut!==ze&&ut!==si&&S.mipmaps.length>0?Bo:ze),n.texParameteri(P,n.TEXTURE_WRAP_S,U[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,U[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,U[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Q[K]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Q[ut]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,X[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ze||S.minFilter!==oh&&S.minFilter!==bs||S.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function rt(P,S){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",L),C(S));let ut=S.source,lt=d.get(ut);lt===void 0&&(lt={},d.set(ut,lt));let yt=Z(S);if(yt!==P.__cacheKey){lt[yt]===void 0&&(lt[yt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),lt[yt].usedTimes++;let wt=lt[P.__cacheKey];wt!==void 0&&(lt[P.__cacheKey].usedTimes--,wt.usedTimes===0&&D(S)),P.__cacheKey=yt,P.__webglTexture=lt[yt].texture}return K}function ot(P,S,K){return Math.floor(Math.floor(P/K)/S)}function mt(P,S,K,ut){let yt=P.updateRanges;if(yt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,K,ut,S.data);else{yt.sort((Ft,k)=>Ft.start-k.start);let wt=0;for(let Ft=1;Ft<yt.length;Ft++){let k=yt[wt],it=yt[Ft],ft=k.start+k.count,vt=ot(it.start,S.width,4),Rt=ot(k.start,S.width,4);it.start<=ft+1&&vt===Rt&&ot(it.start+it.count-1,S.width,4)===vt?k.count=Math.max(k.count,it.start+it.count-k.start):(++wt,yt[wt]=it)}yt.length=wt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),Mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Ft=0,k=yt.length;Ft<k;Ft++){let it=yt[Ft],ft=Math.floor(it.start/4),vt=Math.ceil(it.count/4),Rt=ft%S.width,It=Math.floor(ft/S.width),Yt=vt,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,It),e.texSubImage2D(n.TEXTURE_2D,0,Rt,It,Yt,dt,K,ut,S.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function et(P,S,K){let ut=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ut=n.TEXTURE_3D);let lt=rt(P,S),yt=S.source;e.bindTexture(ut,P.__webglTexture,n.TEXTURE0+K);let wt=i.get(yt);if(yt.version!==wt.__version||lt===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let dt=xe.getPrimaries(xe.workingColorSpace),ae=S.colorSpace===Ni?null:xe.getPrimaries(S.colorSpace),Xt=S.colorSpace===Ni||dt===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let st=x(S.image,!1,s.maxTextureSize);st=Gt(S,st);let Mt=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type),k=M(S.internalFormat,Mt,Ft,S.normalized,S.colorSpace,S.isVideoTexture);O(ut,S);let it,ft=S.mipmaps,vt=S.isVideoTexture!==!0,Rt=wt.__version===void 0||lt===!0,It=yt.dataReady,Yt=w(S,st);if(S.isDepthTexture)k=b(S.format===gn,S.type),Rt&&(vt?e.texStorage2D(n.TEXTURE_2D,1,k,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,k,st.width,st.height,0,Mt,Ft,null));else if(S.isDataTexture)if(ft.length>0){vt&&Rt&&e.texStorage2D(n.TEXTURE_2D,Yt,k,ft[0].width,ft[0].height);for(let dt=0,ae=ft.length;dt<ae;dt++)it=ft[dt],vt?It&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,it.width,it.height,Mt,Ft,it.data):e.texImage2D(n.TEXTURE_2D,dt,k,it.width,it.height,0,Mt,Ft,it.data);S.generateMipmaps=!1}else vt?(Rt&&e.texStorage2D(n.TEXTURE_2D,Yt,k,st.width,st.height),It&&mt(S,st,Mt,Ft)):e.texImage2D(n.TEXTURE_2D,0,k,st.width,st.height,0,Mt,Ft,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){vt&&Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,k,ft[0].width,ft[0].height,st.depth);for(let dt=0,ae=ft.length;dt<ae;dt++)if(it=ft[dt],S.format!==nn)if(Mt!==null)if(vt){if(It)if(S.layerUpdates.size>0){let Xt=wh(it.width,it.height,S.format,S.type);for(let Lt of S.layerUpdates){let ce=it.data.subarray(Lt*Xt/it.data.BYTES_PER_ELEMENT,(Lt+1)*Xt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,Lt,it.width,it.height,1,Mt,ce)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,it.width,it.height,st.depth,Mt,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,k,it.width,it.height,st.depth,0,it.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?It&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,it.width,it.height,st.depth,Mt,Ft,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,k,it.width,it.height,st.depth,0,Mt,Ft,it.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{vt&&Rt&&e.texStorage2D(n.TEXTURE_2D,Yt,k,ft[0].width,ft[0].height);for(let dt=0,ae=ft.length;dt<ae;dt++)it=ft[dt],S.format!==nn?Mt!==null?vt?It&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,it.width,it.height,Mt,it.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,k,it.width,it.height,0,it.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?It&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,it.width,it.height,Mt,Ft,it.data):e.texImage2D(n.TEXTURE_2D,dt,k,it.width,it.height,0,Mt,Ft,it.data)}else if(S.isDataArrayTexture)if(vt){if(Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,k,st.width,st.height,st.depth),It)if(S.layerUpdates.size>0){let dt=wh(st.width,st.height,S.format,S.type);for(let ae of S.layerUpdates){let Xt=st.data.subarray(ae*dt/st.data.BYTES_PER_ELEMENT,(ae+1)*dt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,st.width,st.height,1,Mt,Ft,Xt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,Ft,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,k,st.width,st.height,st.depth,0,Mt,Ft,st.data);else if(S.isData3DTexture)vt?(Rt&&e.texStorage3D(n.TEXTURE_3D,Yt,k,st.width,st.height,st.depth),It&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,Ft,st.data)):e.texImage3D(n.TEXTURE_3D,0,k,st.width,st.height,st.depth,0,Mt,Ft,st.data);else if(S.isFramebufferTexture){if(Rt)if(vt)e.texStorage2D(n.TEXTURE_2D,Yt,k,st.width,st.height);else{let dt=st.width,ae=st.height;for(let Xt=0;Xt<Yt;Xt++)e.texImage2D(n.TEXTURE_2D,Xt,k,dt,ae,0,Mt,Ft,null),dt>>=1,ae>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let dt=n.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==dt){dt.appendChild(st),f.add(S),dt.onpaint=ce=>{let Xe=ce.changedElements;for(let Ki of f)Xe.includes(Ki.image)&&(Ki.needsUpdate=!0)},dt.requestPaint();return}let ae;try{ae=dt.getElementImageDefaultSize(st)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;dt.requestPaint();return}let Xt=Math.ceil(ae.width),Lt=Math.ceil(ae.height);if(Xt===0||Lt===0)return;(Rt||P.__width!==Xt||P.__height!==Lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Xt,Lt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Xt,P.__height=Lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,st,{width:Xt,height:Lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ft.length>0){if(vt&&Rt){let dt=ie(ft[0]);e.texStorage2D(n.TEXTURE_2D,Yt,k,dt.width,dt.height)}for(let dt=0,ae=ft.length;dt<ae;dt++)it=ft[dt],vt?It&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Mt,Ft,it):e.texImage2D(n.TEXTURE_2D,dt,k,Mt,Ft,it);S.generateMipmaps=!1}else if(vt){if(Rt){let dt=ie(st);e.texStorage2D(n.TEXTURE_2D,Yt,k,dt.width,dt.height)}It&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Ft,st)}else e.texImage2D(n.TEXTURE_2D,0,k,Mt,Ft,st);_(S)&&S.mipmapsAutoUpdate===!0&&y(ut),wt.__version=yt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function J(P,S,K){if(S.image.length!==6)return;let ut=rt(P,S),lt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+K);let yt=i.get(lt);if(lt.version!==yt.__version||ut===!0){e.activeTexture(n.TEXTURE0+K);let wt=xe.getPrimaries(xe.workingColorSpace),nt=S.colorSpace===Ni?null:xe.getPrimaries(S.colorSpace),st=S.colorSpace===Ni||wt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Mt=S.isCompressedTexture||S.image[0].isCompressedTexture,Ft=S.image[0]&&S.image[0].isDataTexture,k=[];for(let Lt=0;Lt<6;Lt++)!Mt&&!Ft?k[Lt]=x(S.image[Lt],!0,s.maxCubemapSize):k[Lt]=Ft?S.image[Lt].image:S.image[Lt],k[Lt]=Gt(S,k[Lt]);let it=k[0],ft=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),Rt=M(S.internalFormat,ft,vt,S.normalized,S.colorSpace),It=S.isVideoTexture!==!0,Yt=yt.__version===void 0||ut===!0,dt=lt.dataReady,ae=w(S,it);O(n.TEXTURE_CUBE_MAP,S);let Xt;if(S.isDepthTexture){if(Rt=b(S.format===gn,S.type),Yt)if(It)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Rt,it.width,it.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,it.width,it.height,0,ft,vt,null)}else if(Mt){It&&Yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Rt,it.width,it.height);for(let Lt=0;Lt<6;Lt++){Xt=k[Lt].mipmaps;for(let ce=0;ce<Xt.length;ce++){let Xe=Xt[ce];S.format!==nn?ft!==null?It?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ce,0,0,Xe.width,Xe.height,ft,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ce,Rt,Xe.width,Xe.height,0,Xe.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ce,0,0,Xe.width,Xe.height,ft,vt,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ce,Rt,Xe.width,Xe.height,0,ft,vt,Xe.data)}}}else{if(Xt=S.mipmaps,It&&Yt){Xt.length>0&&ae++;let Lt=ie(k[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Rt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(Ft){It?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,k[Lt].width,k[Lt].height,ft,vt,k[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,k[Lt].width,k[Lt].height,0,ft,vt,k[Lt].data);for(let ce=0;ce<Xt.length;ce++){let Ki=Xt[ce].image[Lt].image;It?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ce+1,0,0,Ki.width,Ki.height,ft,vt,Ki.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ce+1,Rt,Ki.width,Ki.height,0,ft,vt,Ki.data)}}else{It?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,ft,vt,k[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,ft,vt,k[Lt]);for(let ce=0;ce<Xt.length;ce++){let Xe=Xt[ce];It?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ce+1,0,0,ft,vt,Xe.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ce+1,Rt,ft,vt,Xe.image[Lt])}}}_(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),yt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function at(P,S,K,ut,lt,yt){let wt=r.convert(K.format,K.colorSpace),nt=r.convert(K.type),st=M(K.internalFormat,wt,nt,K.normalized,K.colorSpace),Mt=i.get(S),Ft=i.get(K);if(Ft.__renderTarget=S,!Mt.__hasExternalTextures){let k=Math.max(1,S.width>>yt),it=Math.max(1,S.height>>yt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,yt,st,k,it,S.depth,0,wt,nt,null):e.texImage2D(lt,yt,st,k,it,0,wt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),_t(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,lt,Ft.__webglTexture,0,le(S)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,lt,Ft.__webglTexture,yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(P,S,K){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let ut=S.depthTexture,lt=ut&&ut.isDepthTexture?ut.type:null,yt=b(S.stencilBuffer,lt),wt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le(S),yt,S.width,S.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,le(S),yt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,yt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,P)}else{let ut=S.textures;for(let lt=0;lt<ut.length;lt++){let yt=ut[lt],wt=r.convert(yt.format,yt.colorSpace),nt=r.convert(yt.type),st=M(yt.internalFormat,wt,nt,yt.normalized,yt.colorSpace);_t(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le(S),st,S.width,S.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,le(S),st,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,st,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(P,S,K){let ut=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=i.get(S.depthTexture);lt.__renderTarget=S;let yt=ut?S.depthTexture.image[0]:S.depthTexture.image;(!lt.__webglTexture||yt.width!==S.width||yt.height!==S.height)&&(yt.width=S.width,yt.height=S.height,S.depthTexture.needsUpdate=!0),ut?ht(S.depthTexture,0):xt(S.depthTexture,0);let wt=lt.__webglTexture,nt=le(S),st=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Mt=S.depthTexture.format===gn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===hn)_t(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,st,wt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,st,wt,0);else if(S.depthTexture.format===gn)_t(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,st,wt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,st,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(P){let S=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ut=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ut){let lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ut.removeEventListener("dispose",lt)};ut.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=ut}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let ut=0;ut<6;ut++)Nt(S.__webglFramebuffer[ut],P,ut);else P.texture.mipmaps.length>0?Nt(S.__webglFramebuffer[0],P,0):Nt(S.__webglFramebuffer,P,0);else if(K){S.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ut]),S.__webglDepthbuffer[ut]===void 0)S.__webglDepthbuffer[ut]=n.createRenderbuffer(),Pt(S.__webglDepthbuffer[ut],P,!1);else{let lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,yt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Pt(S.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,yt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(P,S,K){let ut=i.get(P);S!==void 0&&at(ut.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&zt(P)}function te(P){let S=P.texture,K=i.get(P),ut=i.get(S);P.addEventListener("dispose",I),C(P);let lt=P.textures,yt=P.isWebGLCubeRenderTarget===!0,wt=lt.length>1;if(wt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=S.version,a.memory.textures++),yt){K.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0){K.__webglFramebuffer[nt]=[];for(let st=0;st<S.mipmaps.length;st++)K.__webglFramebuffer[nt][st]=n.createFramebuffer()}else K.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(S.mipmaps.length>0){K.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)K.__webglFramebuffer[nt]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(wt)for(let nt=0,st=lt.length;nt<st;nt++){let Mt=i.get(lt[nt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&_t(P)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let nt=0;nt<lt.length;nt++){let st=lt[nt];K.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[nt]);let Mt=r.convert(st.format,st.colorSpace),Ft=r.convert(st.type),k=M(st.internalFormat,Mt,Ft,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),it=le(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,k,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,K.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(K.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),O(n.TEXTURE_CUBE_MAP,S);for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)at(K.__webglFramebuffer[nt][st],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else at(K.__webglFramebuffer[nt],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);_(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let nt=0,st=lt.length;nt<st;nt++){let Mt=lt[nt],Ft=i.get(Mt),k=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,Ft.__webglTexture),O(k,Mt),at(K.__webglFramebuffer,P,Mt,n.COLOR_ATTACHMENT0+nt,k,0),_(Mt)&&y(k)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,ut.__webglTexture),O(nt,S),S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)at(K.__webglFramebuffer[st],P,S,n.COLOR_ATTACHMENT0,nt,st);else at(K.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,nt,0);_(S)?y(nt):S.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&zt(P)}function F(P){let S=P.textures;for(let K=0,ut=S.length;K<ut;K++){let lt=S[K];if(_(lt)&&lt.mipmapsAutoUpdate===!0){let yt=A(P),wt=i.get(lt).__webglTexture;e.bindTexture(yt,wt),y(yt),e.unbindTexture()}}}let pe=[];function ne(P){if(P.samples>0){if(_t(P)===!1){let S=P.textures,K=P.width,ut=P.height,lt=n.COLOR_BUFFER_BIT,yt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(P),nt=S.length>1;if(nt)for(let Mt=0;Mt<S.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<S.length;Mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let Ft=i.get(S[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,K,ut,0,0,K,ut,lt,n.NEAREST),o===!0&&(pe.length=0,pe.push(n.COLOR_ATTACHMENT0+Mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&pe.push(yt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let Mt=0;Mt<S.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let Ft=i.get(S[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&o){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function le(P){return Math.min(s.maxSamples,P.samples)}function _t(P){let S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(P){let S=a.render.frame;c.get(P)!==S&&(c.set(P,S),P.update())}function Gt(P,S){let K=P.colorSpace,ut=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Pr&&K!==Ni&&(xe.getTransfer(K)===we?(ut!==nn||lt!==Ri)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",K)),S}function ie(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=St,this.resetTextureUnits=q,this.getTextureUnits=ct,this.setTextureUnits=pt,this.setTexture2D=xt,this.setTexture2DArray=gt,this.setTexture3D=Ct,this.setTextureCube=ht,this.rebindTextures=jt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=_t,this.dispose=B}function Xx(n,t){function e(i,s=Ni){let r,a=xe.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===Vo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ho)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lh)return n.BYTE;if(i===ch)return n.SHORT;if(i===lr)return n.UNSIGNED_SHORT;if(i===Go)return n.INT;if(i===en)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===qe)return n.HALF_FLOAT;if(i===fh)return n.ALPHA;if(i===dh)return n.RGB;if(i===nn)return n.RGBA;if(i===hn)return n.DEPTH_COMPONENT;if(i===gn)return n.DEPTH_STENCIL;if(i===Wo)return n.RED;if(i===qo)return n.RED_INTEGER;if(i===ts)return n.RG;if(i===Xo)return n.RG_INTEGER;if(i===Ko)return n.RGBA_INTEGER;if(i===ta||i===ea||i===ia||i===na)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jo||i===Yo||i===Jo||i===Zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$o||i===Qo||i===tl||i===el||i===il||i===sa||i===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$o||i===Qo)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===el)return r.COMPRESSED_R11_EAC;if(i===il)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sa)return r.COMPRESSED_RG11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===al)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ol)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ll)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ml)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xl||i===vl||i===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xl)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yl||i===Ml||i===ra||i===Sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Se({vertexShader:Kx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Be(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends un{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,h=null,c=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Oh,m={},x=e.getContextAttributes(),_=null,y=null,A=[],M=[],b=new Vt,w=null,C=null,E=new ni;E.viewport=new Ae;let L=new ni;L.viewport=new Ae;let I=[E,L],R=new Fo,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xt=A[Z];return xt===void 0&&(xt=new Js,A[Z]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Z){let xt=A[Z];return xt===void 0&&(xt=new Js,A[Z]=xt),xt.getGripSpace()},this.getHand=function(Z){let xt=A[Z];return xt===void 0&&(xt=new Js,A[Z]=xt),xt.getHandSpace()};function W(Z){let xt=M.indexOf(Z.inputSource);if(xt===-1)return;let gt=A[xt];gt!==void 0&&(gt.update(Z.inputSource,Z.frame,h||a),gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",H);for(let Z=0;Z<A.length;Z++){let xt=M[Z];xt!==null&&(M[Z]=null,A[Z].disconnect(xt))}N=null,B=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(_),d=null,u=null,f=null,s=null,y=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",D),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Ct=null,ht=null;x.depth&&(ht=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=x.stencil?gn:hn,Ct=x.stencil?xs:en);let U={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(U),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Oe(u.textureWidth,u.textureHeight,{format:nn,type:Ri,depthTexture:new Ln(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Oe(d.framebufferWidth,d.framebufferHeight,{format:nn,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),h=null,a=await s.requestReferenceSpace(l),St.setContext(s),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Z){for(let xt=0;xt<Z.removed.length;xt++){let gt=Z.removed[xt],Ct=M.indexOf(gt);Ct>=0&&(M[Ct]=null,A[Ct].disconnect(gt))}for(let xt=0;xt<Z.added.length;xt++){let gt=Z.added[xt],Ct=M.indexOf(gt);if(Ct===-1){for(let U=0;U<A.length;U++)if(U>=M.length){M.push(gt),Ct=U;break}else if(M[U]===null){M[U]=gt,Ct=U;break}if(Ct===-1)break}let ht=A[Ct];ht&&ht.connect(gt)}}function G(Z,xt){xt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let xt=Z.near,gt=Z.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),R.near=L.near=E.near=xt,R.far=L.far=E.far=gt,(N!==R.near||B!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,B=R.far),R.layers.mask=Z.layers.mask|6,E.layers.mask=R.layers.mask&-5,L.layers.mask=R.layers.mask&-3;let Ct=Z.parent,ht=R.cameras;G(R,Ct);for(let U=0;U<ht.length;U++)G(ht[U],Ct);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,R,Ct)};function q(Z,xt,gt){gt===null?Z.matrix.copy(xt.matrixWorld):(Z.matrix.copy(gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xt.projectionMatrix),Z.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=go*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(Z){o=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(Z){return m[Z]};let ct=null;function pt(Z,xt){if(c=xt.getViewerPose(h||a),p=xt,c!==null){let gt=c.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ct=!1;gt.length!==R.cameras.length&&(R.cameras.length=0,Ct=!0);for(let X=0;X<gt.length;X++){let O=gt[X],rt=null;if(d!==null)rt=d.getViewport(O);else{let mt=f.getViewSubImage(u,O);rt=mt.viewport,X===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let ot=I[X];ot===void 0&&(ot=new ni,ot.layers.enable(X),ot.viewport=new Ae,I[X]=ot),ot.matrix.fromArray(O.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(O.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(rt.x,rt.y,rt.width,rt.height),X===0&&(R.matrix.copy(ot.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ct===!0&&R.cameras.push(ot)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let X=f.getDepthInformation(gt[0]);X&&X.isValid&&X.texture&&g.init(X,s.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let X=0;X<gt.length;X++){let O=gt[X].camera;if(O){let rt=m[O];rt||(rt=new Gr,m[O]=rt);let ot=f.getCameraImage(O);rt.sourceTexture=ot}}}}for(let gt=0;gt<A.length;gt++){let Ct=M[gt],ht=A[gt];Ct!==null&&ht!==void 0&&ht.update(Ct,xt,h||a)}ct&&ct(Z,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),p=null}let St=new vd;St.setAnimationLoop(pt),this.setAnimationLoop=function(Z){ct=Z},this.dispose=function(){}}},Yx=new me,Cd=new ee;Cd.set(-1,0,0,0,1,0,0,0,1);function Jx(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,yh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),c(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?o(g,m,x,_):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===li&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===li&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===li&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zx(n,t,e,i){let s={},r={};function a(x,_){let y=_.program;i.uniformBlockBinding(x,y,s[x.id])}function l(x,_){let y=s[x.id];y===void 0&&(p(x),y=o(x),s[x.id]=y,x.addEventListener("dispose",g));let A=_.program;i.updateUBOMapping(x,A);let M=t.render.frame;r[x.id]!==M&&(h(x),r[x.id]=M)}function o(x){let _=n.createBuffer(),y=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function h(x){let _=s[x.id],y=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,b=y.length;M<b;M++){let w=y[M];if(Array.isArray(w))for(let C=0,E=w.length;C<E;C++)c(w[C],M,C,A);else c(w,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(x,_,y,A){if(u(x,_,y,A)===!0){let M=x.__offset,b=x.value;if(Array.isArray(b)){let w=0;for(let C=0;C<b.length;C++){let E=b[C],L=v(E,!0);f(E,x.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,x.__data)}}function f(x,_,y){typeof x=="number"||typeof x=="boolean"?_[y]=x:x.isMatrix3?(_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-y),y):x.toArray(_,y)}function u(x,_,y,A){let M=x.value,b=_+"_"+y;if(Array.isArray(M)){A[b]===void 0&&(A[b]=[]);let w=A[b],C=!1;for(let E=0;E<M.length;E++)d(M[E],w,E)===!0&&(C=!0);return C}return d(M,A,b)}function d(x,_,y){if(_[y]===void 0)return typeof x=="number"||typeof x=="boolean"?_[y]=x:ArrayBuffer.isView(x)?_[y]=x.slice():_[y]=x.clone(),!0;{let A=_[y];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return _[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function p(x){let _=x.uniforms,y=0,A=16;for(let b=0,w=_.length;b<w;b++){let C=Array.isArray(_[b])?_[b]:[_[b]];for(let E=0,L=C.length;E<L;E++){let I=C[E],R=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(_[b])||Array.isArray(I.value),B=y;for(let D=0,H=R.length;D<H;D++){let G=R[D],q=v(G,N),ct=y%A,pt=ct%q.boundary,St=ct+pt;y+=pt,St!==0&&A-St<q.storage&&(y+=A-St),D===0&&(B=y),y+=q.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((y-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let M=y%A;return M>0&&(y+=A-M),x.__size=y,x.__cache={},this}function v(x,_){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let _=x.target;_.removeEventListener("dispose",g),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:l,dispose:m}}var $x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function Qx(){return bn===null&&(bn=new zr($x,16,16,ts,qe),bn.name="DFG_LUT",bn.minFilter=si,bn.magFilter=si,bn.wrapS=cn,bn.wrapT=cn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var ua=class{constructor(t={}){let{canvas:e=qf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ri}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,g=new Set([Ko,Xo,qo]),m=new Set([Ri,en,lr,xs,Vo,Ho]),x=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,b=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,I=null,R=null,N=null,B=null;this._outputColorSpace=ai;let W=0,D=0,H=null,G=-1,q=null,ct=new Ae,pt=new Ae,St=null,Z=new Ut(0),xt=0,gt=e.width,Ct=e.height,ht=1,U=null,Q=null,X=new Ae(0,0,gt,Ct),O=new Ae(0,0,gt,Ct),rt=!1,ot=new jn,mt=new yo,et=!1,J=!1,at=new me,Pt=new V,Nt=new Ae,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function te(){return H===null?ht:1}let F=i;function pe(T,z){return e.getContext(T,z)}let ne,le,_t,Ie,Gt,ie,P,S,K,ut,lt,yt,wt,nt,st,Mt,Ft,k,it,ft,vt,Rt,It;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),F===null){let z="webgl2";if(F=pe(z,T),F===null)throw pe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(T){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Jt("WebGLRenderer: "+T.message),T}function Yt(){ne=new hb(F),ne.init(),vt=new Xx(F,ne),le=new Q0(F,ne,t,vt),_t=new Wx(F,ne),le.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),R=F.createFramebuffer(),N=F.createFramebuffer(),B=F.createFramebuffer(),Ie=new db(F),Gt=new Px,ie=new qx(F,ne,_t,Gt,le,vt,Ie),P=new cb(E),S=new fm(F),Rt=new Z0(F,S),K=new ub(F,S,Ie,Rt),ut=new mb(F,K,S,Rt,Ie),k=new pb(F,le,ie),st=new tb(Gt),lt=new Cx(E,P,ne,le,Rt,st),yt=new Jx(E,Gt),wt=new Lx,nt=new zx(ne),Ft=new J0(E,P,_t,ut,p,o),Mt=new Hx(E,ut,le),It=new Zx(F,Ie,le,_t),it=new $0(F,ne,Ie),ft=new fb(F,ne,Ie),Ie.programs=lt.programs,E.capabilities=le,E.extensions=ne,E.properties=Gt,E.renderLists=wt,E.shadowMap=Mt,E.state=_t,E.info=Ie}v!==Ri&&(C=new bb(v,e.width,e.height,l,s,r));let dt=new Bh(E,F);this.xr=dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(T){T===void 0||T===ht||(ht=T,this.setSize(gt,Ct,!1))},this.getSize=function(T){return T.set(gt,Ct)},this.setSize=function(T,z,$=!0){if(dt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=T,Ct=z,e.width=Math.floor(T*ht),e.height=Math.floor(z*ht),$===!0&&(e.style.width=T+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(gt*ht,Ct*ht).floor()},this.setDrawingBufferSize=function(T,z,$){gt=T,Ct=z,ht=$,e.width=Math.floor(T*$),e.height=Math.floor(z*$),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(v===Ri){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ct)},this.getViewport=function(T){return T.copy(X)},this.setViewport=function(T,z,$,j){T.isVector4?X.set(T.x,T.y,T.z,T.w):X.set(T,z,$,j),_t.viewport(ct.copy(X).multiplyScalar(te()).round())},this.getScissor=function(T){return T.copy(O)},this.setScissor=function(T,z,$,j){T.isVector4?O.set(T.x,T.y,T.z,T.w):O.set(T,z,$,j),_t.scissor(pt.copy(O).multiplyScalar(te()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(T){_t.setScissorTest(rt=T)},this.setOpaqueSort=function(T){U=T},this.setTransparentSort=function(T){Q=T},this.getClearColor=function(T){return T.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,$=!0){let j=0;if(T){let Y=!1;if(H!==null){let Tt=H.texture.format;Y=g.has(Tt)}if(Y){let Tt=H.texture.type,Ot=m.has(Tt),At=Ft.getClearColor(),kt=Ft.getClearAlpha(),Kt=At.r,Qt=At.g,be=At.b;Ot?(x[0]=Kt,x[1]=Qt,x[2]=be,x[3]=kt,F.clearBufferuiv(F.COLOR,0,x)):(_[0]=Kt,_[1]=Qt,_[2]=be,_[3]=kt,F.clearBufferiv(F.COLOR,0,_))}else j|=F.COLOR_BUFFER_BIT}z&&(j|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(j|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&F.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),C!==null&&C.dispose(),Ft.dispose(),wt.dispose(),nt.dispose(),ie.dispose(),Gt.dispose(),P.dispose(),ut.dispose(),K.dispose(),Rt.dispose(),It.dispose(),lt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Tu),dt.removeEventListener("sessionend",Au),rs.stop()};function ae(T){T.preventDefault(),xh("WebGLRenderer: Context Lost."),L=!0}function Xt(){xh("WebGLRenderer: Context Restored."),L=!1;let T=Ie.autoReset,z=Mt.enabled,$=Mt.autoUpdate,j=Mt.needsUpdate,Y=Mt.type;Yt(),Ie.autoReset=T,Mt.enabled=z,Mt.autoUpdate=$,Mt.needsUpdate=j,Mt.type=Y}function Lt(T){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ce(T){let z=T.target;z.removeEventListener("dispose",ce),Xe(z)}function Xe(T){Ki(T),Gt.remove(T)}function Ki(T){let z=Gt.get(T).programs;z!==void 0&&(z.forEach(function($){lt.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&lt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,$,j,Y,Tt){z===null&&(z=zt);let Ot=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,At=mp(T,z,$,j,Y);_t.setMaterial(j,Ot);let kt=$.index,Kt=1;if(j.wireframe===!0){if(kt=K.getWireframeAttribute($),kt===void 0)return;Kt=2}let Qt=$.drawRange,be=$.attributes.position,qt=Qt.start*Kt,fe=(Qt.start+Qt.count)*Kt;Tt!==null&&(qt=Math.max(qt,Tt.start*Kt),fe=Math.min(fe,(Tt.start+Tt.count)*Kt)),kt!==null?(qt=Math.max(qt,0),fe=Math.min(fe,kt.count)):be!=null&&(qt=Math.max(qt,0),fe=Math.min(fe,be.count));let Ve=fe-qt;if(Ve<0||Ve===1/0)return;Rt.setup(Y,j,At,$,kt);let Le,Re=it;if(kt!==null&&(Le=S.get(kt),Re=ft,Re.setIndex(Le)),Y.isMesh)j.wireframe===!0?(_t.setLineWidth(j.wireframeLinewidth*te()),Re.setMode(F.LINES)):Re.setMode(F.TRIANGLES);else if(Y.isLine){let fi=j.linewidth;fi===void 0&&(fi=1),_t.setLineWidth(fi*te()),Y.isLineSegments?Re.setMode(F.LINES):Y.isLineLoop?Re.setMode(F.LINE_LOOP):Re.setMode(F.LINE_STRIP)}else Y.isPoints?Re.setMode(F.POINTS):Y.isSprite&&Re.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let fi=Y._multiDrawStarts,Bt=Y._multiDrawCounts,Mi=Y._multiDrawCount,Me=kt?S.get(kt).bytesPerElement:1,as=Gt.get(j).currentProgram.getUniforms();for(let di=0;di<Mi;di++)as.setValue(F,"_gl_DrawID",di),Re.render(fi[di]/Me,Bt[di])}else if(Y.isInstancedMesh)Re.renderInstances(qt,Ve,Y.count);else if($.isInstancedBufferGeometry){let fi=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Bt=Math.min($.instanceCount,fi);Re.renderInstances(qt,Ve,Bt)}else Re.render(qt,Ve)};function wu(T,z,$,j){I!==null&&T.isNodeMaterial&&I.setObject(j,T),et===!0&&st.setState(T,$,!1),T.transparent===!0&&T.side===_e&&T.forceSinglePass===!1?(T.side=li,T.needsUpdate=!0,Mr(T,z,j),T.side=Di,T.needsUpdate=!0,Mr(T,z,j),T.side=_e):Mr(T,z,j)}this.compile=function(T,z,$=null){$===null&&($=T),I!==null&&I.renderStart(T,z,$),M=nt.get($),M.init(z),w.push(M),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),T!==$&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),J=this.localClippingEnabled,et=st.init(this.clippingPlanes,J),et===!0&&st.setGlobalState(this.clippingPlanes,z),I!==null&&Mt.render(M.state.shadowsArray,$,z);let j=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let Ot=0;Ot<Tt.length;Ot++){let At=Tt[Ot];wu(At,$,z,Y),j.add(At)}else wu(Tt,$,z,Y),j.add(Tt)}),M=w.pop(),I!==null&&I.renderEnd(),j},this.compileAsync=function(T,z,$=null){let j=this.compile(T,z,$);return new Promise(Y=>{function Tt(){if(j.forEach(function(Ot){let kt=Gt.get(Ot).currentProgram;(kt===void 0||kt.isReady())&&j.delete(Ot)}),j.size===0){Y(T);return}setTimeout(Tt,10)}ne.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let dc=null;function dp(T){dc&&dc(T)}function Tu(){rs.stop()}function Au(){rs.start()}let rs=new vd;rs.setAnimationLoop(dp),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(T){dc=T,dt.setAnimationLoop(T),T===null?rs.stop():rs.start()},dt.addEventListener("sessionstart",Tu),dt.addEventListener("sessionend",Au),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(T,z);let $=dt.enabled===!0&&dt.isPresenting===!0,j=C!==null&&(H===null||$)&&C.begin(E,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(z),z=dt.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,z,H),M=nt.get(T,w.length),M.init(z),M.state.textureUnits=ie.getTextureUnits(),w.push(M),at.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?mt.setFromArrayCamera(z):ot.setFromProjectionMatrix(at,Bi,z.reversedDepth),J=this.localClippingEnabled,et=st.init(this.clippingPlanes,J),A=wt.get(T,b.length),A.init(),b.push(A),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Ot=E.xr.getDepthSensingMesh();Ot!==null&&pc(Ot,z,-1/0,E.sortObjects)}pc(T,z,0,E.sortObjects),A.finish(),I!==null&&I.updateLights(M.state.lightsArray),E.sortObjects===!0&&A.sort(U,Q),jt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,jt&&Ft.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),et===!0&&st.beginShadows();let Y=M.state.shadowsArray;if(Mt.render(Y,T,z),et===!0&&st.endShadows(),(j&&C.hasRenderPass())===!1){let Ot=A.opaque,At=A.transmissive;if(M.setupLights(),z.isArrayCamera){let kt=z.cameras;if(At.length>0)for(let Kt=0,Qt=kt.length;Kt<Qt;Kt++){let be=kt[Kt];Ru(Ot,At,T,be)}jt&&Ft.render(T);for(let Kt=0,Qt=kt.length;Kt<Qt;Kt++){let be=kt[Kt];Eu(A,T,be,be.viewport)}}else At.length>0&&Ru(Ot,At,T,z),jt&&Ft.render(T),Eu(A,T,z)}H!==null&&D===0&&(ie.updateMultisampleRenderTarget(H),ie.updateRenderTargetMipmap(H)),j&&C.end(E),T.isScene===!0&&T.onAfterRender(E,T,z),Rt.resetDefaultState(),G=-1,q=null,w.pop(),w.length>0?(M=w[w.length-1],ie.setTextureUnits(M.state.textureUnits),et===!0&&st.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?A=b[b.length-1]:A=null,I!==null&&I.renderEnd()};function pc(T,z,$,j){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ot=z.isArrayCamera?mt:ot;if(!T.frustumCulled||T.intersectsFrustum(Ot)){j&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(at);let At=ut.update(T),kt=T.material;kt.visible&&A.push(T,At,kt,$,Nt.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Ot=z.isArrayCamera?mt:ot;if(!T.frustumCulled||T.intersectsFrustum(Ot)){let At=ut.update(T),kt=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Nt.copy(At.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(at)),Array.isArray(kt)){let Kt=At.groups;for(let Qt=0,be=Kt.length;Qt<be;Qt++){let qt=Kt[Qt],fe=kt[qt.materialIndex];fe&&fe.visible&&A.push(T,At,fe,$,Nt.z,qt,z)}}else kt.visible&&A.push(T,At,kt,$,Nt.z,null,z)}}}let Tt=T.children;for(let Ot=0,At=Tt.length;Ot<At;Ot++)pc(Tt[Ot],z,$,j)}function Eu(T,z,$,j){let{opaque:Y,transmissive:Tt,transparent:Ot}=T;M.setupLightsView($),et===!0&&st.setGlobalState(E.clippingPlanes,$),j&&_t.viewport(ct.copy(j)),Y.length>0&&Ra(Y,z,$),Tt.length>0&&Ra(Tt,z,$),Ot.length>0&&Ra(Ot,z,$),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Ru(T,z,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){let qt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new Oe(1,1,{generateMipmaps:!0,type:qt?qe:Ri,minFilter:bs,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Tt=M.state.transmissionRenderTarget[j.id],Ot=j.viewport||ct;Tt.setSize(Ot.z*E.transmissionResolutionScale,Ot.w*E.transmissionResolutionScale);let At=E.getRenderTarget(),kt=E.getActiveCubeFace(),Kt=E.getActiveMipmapLevel();E.setRenderTarget(Tt),E.getClearColor(Z),xt=E.getClearAlpha(),xt<1&&E.setClearColor(16777215,.5),E.clear(),jt&&Ft.render($);let Qt=E.toneMapping;E.toneMapping=ki;let be=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),et===!0&&st.setGlobalState(E.clippingPlanes,j),Ra(T,$,j),ie.updateMultisampleRenderTarget(Tt),ie.updateRenderTargetMipmap(Tt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let fe=0,Ve=z.length;fe<Ve;fe++){let Le=z[fe],{object:Re,geometry:fi,material:Bt,group:Mi}=Le;if(Bt.side===_e&&Re.layers.test(j.layers)){let Me=Bt.side;Bt.side=li,Bt.needsUpdate=!0,Cu(Re,$,j,fi,Bt,Mi),Bt.side=Me,Bt.needsUpdate=!0,qt=!0}}qt===!0&&(ie.updateMultisampleRenderTarget(Tt),ie.updateRenderTargetMipmap(Tt))}E.setRenderTarget(At,kt,Kt),E.setClearColor(Z,xt),be!==void 0&&(j.viewport=be),E.toneMapping=Qt}function Ra(T,z,$){let j=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Tt=T.length;Y<Tt;Y++){let Ot=T[Y],{object:At,geometry:kt,group:Kt}=Ot,Qt=Ot.material;Qt.allowOverride===!0&&j!==null&&(Qt=j),At.layers.test($.layers)&&Cu(At,z,$,kt,Qt,Kt)}}function Cu(T,z,$,j,Y,Tt){I!==null&&Y.isNodeMaterial&&I.setObject(T,Y),T.onBeforeRender(E,z,$,j,Y,Tt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(E,z,$,j,T,Tt),Y.transparent===!0&&Y.side===_e&&Y.forceSinglePass===!1?(Y.side=li,Y.needsUpdate=!0,E.renderBufferDirect($,z,j,Y,T,Tt),Y.side=Di,Y.needsUpdate=!0,E.renderBufferDirect($,z,j,Y,T,Tt),Y.side=_e):E.renderBufferDirect($,z,j,Y,T,Tt),T.onAfterRender(E,z,$,j,Y,Tt)}function Pu(T){let z=0;for(let $ of T)$.texture!==null&&z++;return z}function Mr(T,z,$){z.isScene!==!0&&(z=zt);let j=Gt.get(T),Y=M.state.lights,Tt=M.state.shadowsArray,Ot=Y.state.version,At=lt.getParameters(T,Y.state,Tt,z,$,M.state.lightProbeGridArray),kt=lt.getProgramCacheKey(At),Kt=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,j.fog=z.fog;let Qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=P.get(T.envMap||j.environment,Qt),j.envMapRotation=j.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Kt===void 0&&(T.addEventListener("dispose",ce),Kt=new Map,j.programs=Kt,j.programVariants=new Map);let be=Kt.get(kt);if(be!==void 0){if(j.currentProgram===be&&j.lightsStateVersion===Ot)return Lu(T,At),be}else At.uniforms=lt.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,$,At),T.onBeforeCompile(At,E),be=lt.acquireProgram(At,kt),Kt.set(kt,be),j.uniforms=At.uniforms;let qt=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=st.uniform),Lu(T,At),j.needsLights=bp(T),j.lightsStateVersion=Ot,j.needsLights&&(qt.ambientLightColor.value=Y.state.ambient,qt.sunLights.value=Y.state.sun,qt.sunLightShadows.value=Y.state.sunShadow,qt.directionalLights.value=Y.state.directional,qt.directionalLightShadows.value=Y.state.directionalShadow,qt.spotLights.value=Y.state.spot,qt.spotLightShadows.value=Y.state.spotShadow,qt.rectAreaLights.value=Y.state.rectArea,qt.ltc_1.value=Y.state.rectAreaLTC1,qt.ltc_2.value=Y.state.rectAreaLTC2,qt.pointLights.value=Y.state.point,qt.pointLightShadows.value=Y.state.pointShadow,qt.hemisphereLights.value=Y.state.hemi,qt.sunShadowMatrix.value=Y.state.sunShadowMatrix,qt.sunShadowCascade.value=Y.state.sunShadowCascade,qt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,qt.spotLightMatrix.value=Y.state.spotLightMatrix,qt.spotLightMap.value=Y.state.spotLightMap,qt.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.numLightProbeGrids=Pu(M.state.lightProbeGridArray),j.currentProgram=be,j.uniformsList=null,be}function pp(T,z,$,j,Y){let Tt=Gt.get(T),Ot=Tt.currentProgram.id+","+j+","+Y,At=Tt.programVariants.get(Ot);return At===void 0?(At=Mr(T,z,$),Tt.programVariants.set(Ot,At)):(Tt.currentProgram=At,Tt.uniformsList=null,Tt.outputColorSpace=j,Tt.toneMapping=Y),At}function Iu(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=cr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Lu(T,z){let $=Gt.get(T);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function mp(T,z,$,j,Y){z.isScene!==!0&&(z=zt),ie.resetTextureUnits();let Tt=z.fog,Ot=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?z.environment:null,At=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:xe.workingColorSpace,kt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Kt=P.get(j.envMap||Ot,kt),Qt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,be=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),qt=!!$.morphAttributes.position,fe=!!$.morphAttributes.normal,Ve=!!$.morphAttributes.color,Le=ki;j.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Le=E.toneMapping);let Re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,fi=Re!==void 0?Re.length:0,Bt=Gt.get(j),Mi=M.state.lights;if(et===!0&&(J===!0||T!==q)){let Ne=T===q&&j.id===G;st.setState(j,T,Ne)}let Me=!1,as=!1;j.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Mi.state.version||Y.isBatchedMesh&&Bt.batching===!1||!Y.isBatchedMesh&&Bt.batching===!0||Y.isBatchedMesh&&Bt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Bt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Bt.instancing===!1||!Y.isInstancedMesh&&Bt.instancing===!0||Y.isSkinnedMesh&&Bt.skinning===!1||!Y.isSkinnedMesh&&Bt.skinning===!0||Y.isInstancedMesh&&Bt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Bt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Bt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Bt.instancingMorph===!1&&Y.morphTexture!==null||Bt.envMap!==Kt||j.fog===!0&&Bt.fog!==Tt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==st.numPlanes||Bt.numIntersection!==st.numIntersection)||Bt.vertexAlphas!==Qt||Bt.vertexTangents!==be||Bt.morphTargets!==qt||Bt.morphNormals!==fe||Bt.morphColors!==Ve||Bt.morphTargetsCount!==fi||Bt.numLightProbeGrids!==Pu(M.state.lightProbeGridArray)?Me=!0:(Bt.outputColorSpace!==At||Bt.toneMapping!==Le)&&(as=!0):(Me=!0,Bt.__version=j.version);let di=Bt.currentProgram;(Me===!0||as===!0)&&(di=as===!0?pp(j,z,Y,At,Le):Mr(j,z,Y),I&&j.isNodeMaterial&&I.onUpdateProgram(j,di,Bt));let Ca=!1,Vn=!1,os=!1,ve=di.getUniforms(),ii=Bt.uniforms;if(_t.useProgram(di.program)&&(Ca=!0,Vn=!0,os=!0),j.id!==G&&(G=j.id,Vn=!0),Ca||q!==T){_t.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ve.setValue(F,"projectionMatrix",T.projectionMatrix),ve.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ye=ve.map.cameraPosition;Ye!==void 0&&Ye.setValue(F,Pt.setFromMatrixPosition(T.matrixWorld)),le.logarithmicDepthBuffer&&ve.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ve.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,Vn=!0,os=!0)}if(Bt.needsLights&&(Mi.state.sunShadowMap.length>0&&ve.setValue(F,"sunShadowMap",Mi.state.sunShadowMap,ie),Mi.state.directionalShadowMap.length>0&&ve.setValue(F,"directionalShadowMap",Mi.state.directionalShadowMap,ie),Mi.state.spotShadowMap.length>0&&ve.setValue(F,"spotShadowMap",Mi.state.spotShadowMap,ie),Mi.state.pointShadowMap.length>0&&ve.setValue(F,"pointShadowMap",Mi.state.pointShadowMap,ie)),Y.isSkinnedMesh){ve.setOptional(F,Y,"bindMatrix"),ve.setOptional(F,Y,"bindMatrixInverse");let Ne=Y.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ve.setValue(F,"boneTexture",Ne.boneTexture,ie))}Y.isBatchedMesh&&(ve.setOptional(F,Y,"batchingTexture"),ve.setValue(F,"batchingTexture",Y._matricesTexture,ie),ve.setOptional(F,Y,"batchingIdTexture"),ve.setValue(F,"batchingIdTexture",Y._indirectTexture,ie),ve.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ve.setValue(F,"batchingColorTexture",Y._colorsTexture,ie));let ji=$.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&k.update(Y,$,di),(Vn||Bt.receiveShadow!==Y.receiveShadow)&&(Bt.receiveShadow=Y.receiveShadow,ve.setValue(F,"receiveShadow",Y.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&z.environment!==null&&(ii.envMapIntensity.value=z.environmentIntensity),ii.dfgLUT!==void 0&&(ii.dfgLUT.value=Qx()),Vn){if(ve.setValue(F,"toneMappingExposure",E.toneMappingExposure),Bt.needsLights&&gp(ii,os),Tt&&j.fog===!0&&yt.refreshFogUniforms(ii,Tt),yt.refreshMaterialUniforms(ii,j,ht,Ct,M.state.transmissionRenderTarget[T.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ne=y,Ye=0;for(let an of M.state.lightProbeGridArray)an.texture!==null&&(Ne.textures[Ye]=an.texture,Ne.min[Ye]=an.boundingBox.min,Ne.max[Ye]=an.boundingBox.max,Ne.resolution[Ye]=an.resolution,Ne.intensity[Ye]=an.intensity,Ye++);for(let an in Ne)Ne[an].length=Ye;ii.probesSH.value=Ne.textures,ii.probesMin.value=Ne.min,ii.probesMax.value=Ne.max,ii.probesResolution.value=Ne.resolution,ii.probesIntensity.value=Ne.intensity}cr.upload(F,Iu(Bt),ii,ie)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(cr.upload(F,Iu(Bt),ii,ie),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ve.setValue(F,"center",Y.center),ve.setValue(F,"modelViewMatrix",Y.modelViewMatrix),ve.setValue(F,"normalMatrix",Y.normalMatrix),ve.setValue(F,"modelMatrix",Y.matrixWorld),j.uniformsGroups!==void 0){let Ne=j.uniformsGroups;for(let Ye=0,an=Ne.length;Ye<an;Ye++){let ku=Ne[Ye];It.update(ku,di),It.bind(ku,di)}}return di}function gp(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function bp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,z,$){let j=Gt.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=z,Gt.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let $=Gt.get(T);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,$=0){H=T,W=z,D=$;let j=null,Y=!1,Tt=!1;if(T){let At=Gt.get(T);if(At.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(F.FRAMEBUFFER,At.__webglFramebuffer),ct.copy(T.viewport),pt.copy(T.scissor),St=T.scissorTest,_t.viewport(ct),_t.scissor(pt),_t.setScissorTest(St),G=-1;return}else if(At.__webglFramebuffer===void 0)ie.setupRenderTarget(T);else if(At.__hasExternalTextures)ie.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qt=T.depthTexture;if(At.__boundDepthTexture!==Qt){if(Qt!==null&&Gt.has(Qt)&&(T.width!==Qt.image.width||T.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(T)}}let kt=T.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Tt=!0);let Kt=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Kt[z])?j=Kt[z][$]:j=Kt[z],Y=!0):T.samples>0&&ie.useMultisampledRTT(T)===!1?j=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(Kt)?j=Kt[$]:j=Kt,ct.copy(T.viewport),pt.copy(T.scissor),St=T.scissorTest}else ct.copy(X).multiplyScalar(ht).round(),pt.copy(O).multiplyScalar(ht).round(),St=rt;if($!==0&&(j=R),_t.bindFramebuffer(F.FRAMEBUFFER,j)&&_t.drawBuffers(T,j),_t.viewport(ct),_t.scissor(pt),_t.setScissorTest(St),Y){let At=Gt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,$)}else if(Tt){let At=z;for(let kt=0;kt<T.textures.length;kt++){let Kt=Gt.get(T.textures[kt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+kt,Kt.__webglTexture,$,At)}}else if(T!==null&&$!==0){let At=Gt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,At.__webglTexture,$)}G=-1};function Du(T){let z=Gt.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=le.textureFormatReadable(T.format),z.__typeReadable=le.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,$,j,Y,Tt,Ot,At=0){if(!(T&&T.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(kt=kt[Ot]),Array.isArray(kt)&&(kt=kt[0]),kt){let Kt=_t.getBoundFramebuffer(F.READ_FRAMEBUFFER);_t.bindFramebuffer(F.READ_FRAMEBUFFER,kt);try{let Qt=T.textures[At],be=Qt.format,qt=Qt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+At);let fe=Du(Qt);if(fe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-j&&$>=0&&$<=T.height-Y&&F.readPixels(z,$,j,Y,vt.convert(be),vt.convert(qt),Tt)}finally{_t.bindFramebuffer(F.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(T,z,$,j,Y,Tt,Ot,At=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(kt=kt[Ot]),Array.isArray(kt)&&(kt=kt[0]),kt)if(z>=0&&z<=T.width-j&&$>=0&&$<=T.height-Y){let Kt=_t.getBoundFramebuffer(F.READ_FRAMEBUFFER);_t.bindFramebuffer(F.READ_FRAMEBUFFER,kt);let Qt=T.textures[At],be=Qt.format,qt=Qt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+At);let fe=Du(Qt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),F.readPixels(z,$,j,Y,vt.convert(be),vt.convert(qt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(F.READ_FRAMEBUFFER,Kt);let Le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Kf(F,Le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ve),F.deleteSync(Le),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,$=0){let j=Math.pow(2,-$),Y=Math.floor(T.image.width*j),Tt=Math.floor(T.image.height*j),Ot=z!==null?z.x:0,At=z!==null?z.y:0;ie.setTexture2D(T,0),_t.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ot,At,Y,Tt),_t.unbindTexture()},this.copyTextureToTexture=function(T,z,$=null,j=null,Y=0,Tt=0){let Ot,At,kt,Kt,Qt,be,qt,fe,Ve,Le=T.isCompressedTexture?T.mipmaps[Tt]:T.image;if($!==null)Ot=$.max.x-$.min.x,At=$.max.y-$.min.y,kt=$.isBox3?$.max.z-$.min.z:1,Kt=$.min.x,Qt=$.min.y,be=$.isBox3?$.min.z:0;else{let ve=Math.pow(2,-Y);Ot=Math.floor(T.width*ve),At=Math.floor(T.height*ve),T.isDataArrayTexture?kt=Le.depth:T.isData3DTexture?kt=Math.floor(Le.depth*ve):kt=1,Kt=0,Qt=0,be=0}j!==null?(qt=j.x,fe=j.y,Ve=j.z):(qt=0,fe=0,Ve=0);let Re=vt.convert(z.format),fi=vt.convert(z.type),Bt;z.isData3DTexture?(ie.setTexture3D(z,0),Bt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ie.setTexture2DArray(z,0),Bt=F.TEXTURE_2D_ARRAY):(ie.setTexture2D(z,0),Bt=F.TEXTURE_2D),_t.activeTexture(F.TEXTURE0),_t.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),_t.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_t.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let Mi=_t.getParameter(F.UNPACK_ROW_LENGTH),Me=_t.getParameter(F.UNPACK_IMAGE_HEIGHT),as=_t.getParameter(F.UNPACK_SKIP_PIXELS),di=_t.getParameter(F.UNPACK_SKIP_ROWS),Ca=_t.getParameter(F.UNPACK_SKIP_IMAGES);_t.pixelStorei(F.UNPACK_ROW_LENGTH,Le.width),_t.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Le.height),_t.pixelStorei(F.UNPACK_SKIP_PIXELS,Kt),_t.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),_t.pixelStorei(F.UNPACK_SKIP_IMAGES,be);let Vn=T.isDataArrayTexture||T.isData3DTexture,os=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let ve=Gt.get(T),ii=Gt.get(z),ji=Gt.get(ve.__renderTarget),Ne=Gt.get(ii.__renderTarget);_t.bindFramebuffer(F.READ_FRAMEBUFFER,ji.__webglFramebuffer),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ye=0;Ye<kt;Ye++)Vn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,Y,be+Ye),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(z).__webglTexture,Tt,Ve+Ye)),F.blitFramebuffer(Kt,Qt,Kt+Ot,Qt+At,qt,fe,qt+Ot,fe+At,F.DEPTH_BUFFER_BIT,F.NEAREST);_t.bindFramebuffer(F.READ_FRAMEBUFFER,null),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Gt.has(T)){let ve=Gt.get(T),ii=Gt.get(z);_t.bindFramebuffer(F.READ_FRAMEBUFFER,N),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let ji=0;ji<kt;ji++)Vn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.__webglTexture,Y,be+ji):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ve.__webglTexture,Y),os?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ii.__webglTexture,Tt,Ve+ji):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ii.__webglTexture,Tt),Y!==0?F.blitFramebuffer(Kt,Qt,Kt+Ot,Qt+At,qt,fe,qt+Ot,fe+At,F.COLOR_BUFFER_BIT,F.NEAREST):os?F.copyTexSubImage3D(Bt,Tt,qt,fe,Ve+ji,Kt,Qt,Ot,At):F.copyTexSubImage2D(Bt,Tt,qt,fe,Kt,Qt,Ot,At);_t.bindFramebuffer(F.READ_FRAMEBUFFER,null),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else os?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Bt,Tt,qt,fe,Ve,Ot,At,kt,Re,fi,Le.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Bt,Tt,qt,fe,Ve,Le.width,Le.height,kt,Re,Le.data):F.texSubImage3D(Bt,Tt,qt,fe,Ve,Ot,At,kt,Re,fi,Le):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Tt,qt,fe,Ot,At,Re,fi,Le.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Tt,qt,fe,Le.width,Le.height,Re,Le.data):F.texSubImage2D(F.TEXTURE_2D,Tt,qt,fe,Ot,At,Re,fi,Le);_t.pixelStorei(F.UNPACK_ROW_LENGTH,Mi),_t.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me),_t.pixelStorei(F.UNPACK_SKIP_PIXELS,as),_t.pixelStorei(F.UNPACK_SKIP_ROWS,di),_t.pixelStorei(F.UNPACK_SKIP_IMAGES,Ca),Tt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(Bt),_t.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&ie.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ie.setTextureCube(T,0):T.isData3DTexture?ie.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ie.setTexture2DArray(T,0):ie.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){W=0,D=0,H=null,_t.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var pa=[{id:"neon",name:"Metropol",info:"G\xFCn bat\u0131m\u0131nda \u015Fehir. T\xFCnel, geni\u015F bulvar, rampalar. Dengeli.",theme:"neon",shift:.045,P:[[-250,0,-205],[-60,0,-212],[130,0,-210],[270,2,-195],[345,6,-125],[320,10,-30],[215,12,12],[178,9,90],[250,5,165],[235,2,255],[110,0,280],[10,3,205],[-60,7,105],[-150,8,115],[-200,5,225],[-310,1,245],[-385,0,130],[-375,0,-90],[-335,0,-180]],w:[[0,11],[260,12.5],[360,11],[1560,11],[1650,13],[2120,13],[2210,11]],tunnel:[1890,2060],alt:{a:392,b:712,o:31,w:5.6,ease:88},ramps:[{s:205,l:17,d:-5.5,w:4,h:2.3},{s:548,l:15,d:31,w:4.2,h:2.3,alt:1},{s:1262,l:15,d:4.5,w:4.2,h:2.1},{s:1745,l:19,d:0,w:4.6,h:2.9}],solids:[{k:"blok",s:905,d:0,w:1.4,l:3.2},{k:"blok",s:1090,d:-6.6,w:1.4,l:3.2},{k:"varil",s:1480,d:3},{k:"varil",s:1484,d:-4}],hazards:[],rows:[120,330,820,985,1160,1400,1600,1850,2085,2290]},{id:"sahil",name:"Coastal Run",info:"A\xE7\u0131k havada sahil yolu. Uzun d\xFCzl\xFCkler, k\xF6pr\xFCler. Y\u0131k\u0131k k\xF6pr\xFC kestirme ama riskli.",theme:"sahil",shift:.03,P:[[-430,4,-250],[-200,4,-262],[60,4,-258],[300,5,-250],[440,8,-190],[470,14,-60],[410,20,50],[300,24,85],[215,21,160],[250,14,260],[170,9,335],[20,7,330],[-120,8,262],[-190,12,150],[-290,14,95],[-400,11,150],[-500,7,120],[-545,5,0],[-530,4,-150]],w:[[0,12.5],[640,12.5],[760,10],[1160,10],[1300,12],[1800,12],[1900,10.5],[2400,10.5],[2520,12.5]],bridges:[[300,560],[1470,1700]],alt:{a:1890,b:2215,o:-36,w:6,ease:92,gap:[2052,2102]},ramps:[{s:2033,l:19,d:-36,w:5.6,h:1.9,alt:1},{s:455,l:19,d:6.5,w:4.6,h:2.8},{s:1610,l:18,d:-5,w:4.6,h:2.7}],solids:[{k:"blok",s:880,d:5.2,w:1.3,l:3},{k:"blok",s:1250,d:-4,w:1.3,l:3}],hazards:[{k:"yag",s:1075,d:-3.5,r:4},{k:"yag",s:2440,d:4,r:4.2}],rows:[140,360,700,960,1330,1520,1800,1985,2330,2560]},{id:"sanayi",name:"Industrial Zone",info:"Kapal\u0131 havada liman ve fabrikalar. Dar ge\xE7itler, alevler, variller. Kestirme \xE7ok, hata affetmez.",theme:"sanayi",shift:.04,P:[[-190,0,-190],[-40,0,-196],[110,0,-190],[205,1,-150],[222,3,-55],[150,5,5],[60,5,20],[25,4,90],[95,2,140],[205,1,165],[215,0,255],[110,0,295],[-30,0,285],[-115,2,225],[-130,4,130],[-205,4,75],[-300,2,95],[-355,0,20],[-335,0,-95],[-280,0,-170]],w:[[0,10.5],[210,10.5],[290,9],[520,9],[600,10],[700,8.2],[830,8.2],[920,10],[1180,10],[1260,9.2],[1420,9.2],[1500,9.6],[1750,10.5]],alt:{a:948,b:1238,o:28,w:5.4,ease:76},ramps:[{s:150,l:15,d:5,w:3.8,h:2.2},{s:1085,l:15,d:28,w:4.4,h:2.3,alt:1},{s:1585,l:17,d:-4,w:4.2,h:2.6}],solids:[{k:"konteyner",s:372,d:-5.4,w:1.4,l:6.2},{k:"konteyner",s:462,d:5.4,w:1.4,l:6.2},{k:"konteyner",s:1375,d:-5.4,w:1.4,l:6.2},{k:"varil",s:655,d:3},{k:"varil",s:660,d:-3.6},{k:"varil",s:1010,d:0},{k:"varil",s:1160,d:-5},{k:"varil",s:1164,d:5},{k:"varil",s:1700,d:0},{k:"varil",s:1703,d:4.5},{k:"blok",s:1505,d:3.5,w:1.4,l:3}],hazards:[{k:"alev",s:765,d:-3.6,r:3.1,t:0},{k:"alev",s:800,d:3.6,r:3.1,t:2.1},{k:"alev",s:1120,d:3.5,r:3.6,t:1},{k:"yag",s:565,d:-2.5,r:3.8},{k:"yag",s:1460,d:2.5,r:3.6}],rows:[105,300,540,720,880,1055,1290,1440,1650,1790]}],Ht=null,Ee=0,oe=0,Ce=2,Qe,Hi,ti,Ui,Fi,zi,Gh,Pe,Ti,Vh=-1,da=n=>(n%oe+oe)%oe,tv=(n,t)=>{if(t<n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0]){let i=(t-n[e-1][0])/(n[e][0]-n[e-1][0]);return n[e-1][1]+(n[e][1]-n[e-1][1])*i*i*(3-2*i)}return n[n.length-1][1]},Pd=n=>(n=n<0?0:n>1?1:n,n*n*n*(n*(n*6-15)+10)),Ms=n=>{let t=Ht.alt;return!t||n<t.a||n>t.b?NaN:t.o*Pd((n-t.a)/t.ease)*Pd((t.b-n)/t.ease)};function ma(n){if(n=pa[n]?n:0,n===Vh)return Ht;Vh=n,Ht=pa[n];let t=new Vr(Ht.P.map(s=>new V(s[0],s[1],s[2])),!0,"centripetal");t.arcLengthDivisions=4e3,Ee=t.getLength(),oe=Math.floor(Ee/2),Ce=Ee/oe;let e=()=>new Float32Array(oe);Qe=e(),Hi=e(),ti=e(),Ui=e(),Fi=e(),zi=e(),Gh=e(),Pe=e(),Ti=e();for(let s=0;s<oe;s++){let r=t.getPointAt((s/oe+Ht.shift)%1);Qe[s]=r.x,Hi[s]=r.y,ti[s]=r.z}for(let s=0;s<oe;s++){let r=da(s-1),a=da(s+1),l=Qe[a]-Qe[r],o=ti[a]-ti[r],h=Math.hypot(l,o);Ui[s]=l/h,Fi[s]=o/h,Gh[s]=(Hi[a]-Hi[r])/(2*Ce),Pe[s]=tv(Ht.w,s*Ce),Ti[s]=Ms(s*Ce)}let i=e();for(let s=0;s<oe;s++){let r=da(s-2),a=da(s+2);i[s]=(Ui[r]*Fi[a]-Fi[r]*Ui[a])/(4*Ce)}for(let s=0;s<oe;s++){let r=0;for(let a=-4;a<=4;a++)r+=i[da(s+a)];zi[s]=r/9}return Ht}var Id=()=>Vh,je=n=>Math.floor(es(n)/Ce)%oe,es=n=>(n%Ee+Ee)%Ee;function Ld(n,t,e){e=e||{};let i=es(n)/Ce,s=Math.floor(i)%oe,r=i-Math.floor(i),a=Pe[s]+(Pe[(s+1)%oe]-Pe[s])*r,l=Ms(es(n));if(e.lo=-a,e.hi=a,e.alt=0,e.split=!1,l===l){let o=Ht.alt.w,h=l-o,c=l+o;if(h<=a&&c>=-a)e.lo=Math.min(-a,h),e.hi=Math.max(a,c);else{e.split=!0;let f=l>0?(a+h)/2:(-a+c)/2;(l>0?t>f:t<f)&&(e.lo=h,e.hi=c,e.alt=1)}}return e}var ev=(n,t,e)=>{let i=es(t-n.s);return i<=n.l&&Math.abs(e-n.d)<=n.w?i/n.l:-1};function Hh(n,t,e){for(let s of Ht.ramps){let r=ev(s,n,t);if(r>=0)return e+s.h*r*r*(1.55-.55*r)}let i=Ht.alt&&Ht.alt.gap;return i&&n>i[0]&&n<i[1]&&Ld(n,t).alt?e-60:e}function $t(n,t,e){e=e||{},n=es(n);let i=n/Ce,s=Math.floor(i)%oe,r=(s+1)%oe,a=i-Math.floor(i),l=Qe[s]+(Qe[r]-Qe[s])*a,o=ti[s]+(ti[r]-ti[s])*a,h=Ui[s]+(Ui[r]-Ui[s])*a,c=Fi[s]+(Fi[r]-Fi[s])*a,f=Math.hypot(h,c);return h/=f,c/=f,e.y=Hi[s]+(Hi[r]-Hi[s])*a,e.tx=h,e.tz=c,e.x=l-c*(t||0),e.z=o+h*(t||0),e.h=Math.atan2(h,c),e.k=zi[s],e.sl=Gh[s],e}function ci(n,t){let e=1e18,i=0;for(let r=0;r<oe;r+=2){let a=(Qe[r]-n)**2+(ti[r]-t)**2;a<e&&(e=a,i=r)}let s=Math.sqrt(e)-Pe[i];if(Ht.alt)for(let r=Math.floor(Ht.alt.a/Ce);r<Ht.alt.b/Ce;r+=2){let a=Ti[r];if(a!==a)continue;let l=Math.hypot(Qe[r]-Fi[r]*a-n,ti[r]+Ui[r]*a-t)-Ht.alt.w;l<s&&(s=l)}return s}ma(0);var ri=[{id:"kor",name:"Kor GT",tag:"Dengeli",top:63,acc:25,grip:49,mass:1,hp:180,turn:9,dr:1,xp:0},{id:"boz",name:"Bozk\u0131r V8",tag:"H\u0131zl\u0131 kalk\u0131\u015F",top:62.5,acc:30,grip:44,mass:1.2,hp:198,turn:7.6,dr:1.25,xp:0},{id:"kale",name:"Kale 4x4",tag:"Dayan\u0131kl\u0131",top:61,acc:25,grip:55,mass:1.6,hp:261,turn:7.2,dr:.85,xp:0},{id:"sim",name:"Simge R",tag:"H\u0131zl\u0131 ve k\u0131r\u0131lgan",top:65.5,acc:24,grip:50,mass:.85,hp:148,turn:10,dr:.9,xp:0},{id:"cita",name:"\xC7\u0131ta RS",tag:"Viraj ustas\u0131",top:61,acc:29,grip:55,mass:.8,hp:158,turn:11.5,dr:1,xp:2500},{id:"tul",name:"Tulpar",tag:"Drift ustas\u0131",top:63.5,acc:26,grip:46,mass:1,hp:176,turn:9.6,dr:1.6,xp:6e3},{id:"bal",name:"Balaban",tag:"Tank gibi",top:61.5,acc:23,grip:44,mass:2,hp:324,turn:6.6,dr:.75,xp:11e3},{id:"met",name:"Meteor LM",tag:"En h\u0131zl\u0131",top:67,acc:23.5,grip:52,mass:.75,hp:126,turn:10.5,dr:.8,xp:18e3},{id:"vol",name:"Volta E",tag:"An\u0131nda tork",top:62,acc:33,grip:49,mass:1.25,hp:180,turn:9,dr:.9,xp:4e3},{id:"vez",name:"Vezir",tag:"A\u011F\u0131r ve dengeli",top:63,acc:25,grip:50,mass:1.35,hp:216,turn:7.8,dr:1.05,xp:0},{id:"fin",name:"F\u0131nd\u0131k",tag:"Minik ve \xE7evik",top:59.5,acc:31,grip:58,mass:.6,hp:133,turn:13,dr:1.1,xp:1200},{id:"sal",name:"Saltanat",tag:"Uzun ve heybetli",top:62,acc:24,grip:46,mass:1.8,hp:288,turn:6.8,dr:1.35,xp:9e3}],xi={gudum:{name:"G\xFCd\xFCm",col:"#f2503f"},dalga:{name:"Dalga",col:"#a878e8"},atis:{name:"At\u0131\u015F",col:"#f0a83c"},simsek:{name:"\u015Eim\u015Fek",col:"#4f9be8"},mayin:{name:"May\u0131n",col:"#e85fae"},nitro:{name:"Nitro",col:"#5fd487"},kalkan:{name:"Kalkan",col:"#6fd3e6"},tamir:{name:"Tamir",col:"#f3f6ff"}},dr=Object.keys(xi),vi=["#a3161c","#12427e","#c98a12","#1f5b3a","#d5d8da","#b8450f","#3f2c66","#15606b","#7d7f83","#6d7a1f","#16181c","#7a5230"],kd=["Orijinal","Spor","Be\u015F kol","Aero"],ga=[["Kapal\u0131",null],["Ara\xE7 rengi","oto"],["Buz","#5fe6ff"],["K\u0131rm\u0131z\u0131","#ff3a2a"],["Ye\u015Fil","#7fe04a"],["Turuncu","#ff8a2a"],["Mor","#8f6bff"]],Nd=["D\xFCz","Yar\u0131\u015F \u015Feridi","\u0130ki renk","\xC7apraz","Petek","Y\u0131rt\u0131k"],Ll=[["Ye\u015Fil","#46ff86"],["Mavi","#3da2ff"],["Alev","#ff8a2a"],["Pembe","#ff4fc0"]];var Dd=["gudum","gudum","gudum","atis","atis","atis","dalga","dalga","mayin","mayin","mayin","nitro","nitro","kalkan","kalkan","tamir","tamir","simsek"],Wh=(n,t,e)=>n<t?t:n>e?e:n;var iv=n=>Math.atan2(Math.sin(n),Math.cos(n)),nv=()=>Dd[Math.random()*Dd.length|0];function sv(){let n=[],t=(e,i,s)=>{let r=$t(e,i);n.push({s:e,d:i,x:r.x,y:r.y+(s||0),z:r.z,type:nv(),cd:0})};for(let e of Ht.rows){let i=Pe[je(e)]-3.6,s=Ms(e);for(let r=0;r<4;r++)t(e,-i+r*i*2/3);s===s&&Math.abs(s)>16&&t(e,s)}for(let e of Ht.ramps)t(es(e.s+e.l+16),e.alt?Ms(es(e.s+e.l+16)):e.d,3.6);return n}var Il=class{constructor(t,e){ma(e|0),this.b=[],this.pads=sv(),this.solids=Ht.solids.map(i=>{let s=$t(i.s,i.d);return{...i,x:s.x,y:s.y,z:s.z,h:s.h,off:0}}),this.hz=Ht.hazards.map(i=>{let s=$t(i.s,i.d);return{...i,x:s.x,y:s.y,z:s.z,on:!0}}),this.cars=t.map(i=>({...i,in:{st:0,b:0},x:0,y:0,z:0,ry:0,h:0,v:0,vl:0,sus:0,pitch:0,roll:0,hp:100,s:0,pos:1,lap:0,lock:-1,lockT:0})),this.off=null,this.jit=.02,this.iv=.033,this.shots=[],this.mines=[],this.domes=[]}push(t,e){let i=this.b;if(i.length&&t[0]<=i[i.length-1][0])return;let s=e/1e3-t[0];this.off===null&&(this.off=s),this.off=Math.min(s,this.off+8e-4),this.jit+=(s-this.off-this.jit)*.06,i.length&&(this.iv+=(Math.min(.3,t[0]-i[i.length-1][0])-this.iv)*.1),i.push(t),i.length>20&&i.shift()}sample(t){let e=this.b;if(!e.length)return null;let i=t/1e3-this.off-Wh(.012+this.iv+this.jit*1.6,.05,.5),s=e.length-1;for(;s>0&&e[s][0]>i;)s--;let r=e[s],a=e[Math.min(s+1,e.length-1)],l=a===r?0:Wh((i-r[0])/(a[0]-r[0]),0,1),o=a===r?Wh(i-r[0],0,.14):0;this.cars.forEach((c,f)=>{let u=r[1][f],d=a[1][f],p=Math.abs(u[0]-d[0])+Math.abs(u[2]-d[2])>25?1:l,v=m=>u[m]+(d[m]-u[m])*p;c.h=u[3]+iv(d[3]-u[3])*p,c.v=v(4),c.vl=v(13),c.x=v(0)+(Math.sin(c.h)*c.v-Math.cos(c.h)*c.vl)*o,c.y=v(1),c.z=v(2)+(Math.cos(c.h)*c.v+Math.sin(c.h)*c.vl)*o,c.pitch=v(5),c.roll=v(6),c.in.st=v(7),c.hp=d[8];let g=d[9];c.nitro=g&1,c.shield=g&2,c.shock=g&4,c.dead=g&8,c.ghost=g&16,c.drift=g&32?1:0,c.in.b=g&64?1:0,c.done=g&128,c.bo=!!(g&256),c.air=!!(g&512),c.pos=d[10],c.lap=d[11],c.s=d[12],c.sus=v(14),c.ry=v(15)});let h=c=>a[c].map(f=>[f,r[c].find(u=>u[0]===f[0])||f]);return this.shots=h(2).map(([c,f])=>({id:c[0],k:c[1]?"atis":"gudum",x:f[2]+(c[2]-f[2])*l,y:f[3]+(c[3]-f[3])*l,z:f[4]+(c[4]-f[4])*l})),this.mines=a[3].map(c=>({x:c[1],y:c[2],z:c[3]})),this.domes=a[4].map(c=>({x:c[1],y:c[2],z:c[3],arm:c[4]})),[...a[5]].forEach((c,f)=>{let u=this.pads[f];u&&(u.cd=c==="-"?1:0,c!=="-"&&(u.type=dr[+c]))}),[...a[6]].forEach((c,f)=>this.solids[f].off=+c),[...a[7]].forEach((c,f)=>this.hz[f].on=c==="1"),this.t=i,this}};var pr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rv=new kn(-1,1,1,-1,0,1),qh=class extends Fe{constructor(){super(),this.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ge([0,2,0,0,2,0],2))}},av=new qh,is=class{constructor(t){this._mesh=new se(av,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,rv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Dl=class extends Wi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Se?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ys.clone(t.uniforms),this.material=new Se({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new is(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ba=class extends Wi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},kl=class extends Wi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Nl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Vt);this._width=i.width,this._height=i.height,e=new Oe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dl(pr),this.copyPass.material.blending=Nn,this.timer=new Zr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}ba!==void 0&&(a instanceof ba?i=!0:a instanceof kl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ud={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var mr=class n extends Wi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Vt(t.x,t.y):new Vt(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Oe(r,a,{type:qe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let f=new Oe(r,a,{type:qe,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Oe(r,a,{type:qe,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let l=Ud;this.highPassUniforms=ys.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Se({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Vt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ys.clone(pr.uniforms),this.blendMaterial=new Se({uniforms:this.copyUniforms,vertexShader:pr.vertexShader,fragmentShader:pr.fragmentShader,premultipliedAlpha:!0,blending:Ei,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new Je,this._fsQuad=new is(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Vt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[o]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[o]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<t;a+=2){let l=e[a],o=a+1<t?e[a+1]:0,h=l+o;s.push((a*l+(a+1)*o)/h),r.push(h)}return new Se({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Vt(.5,.5)},direction:{value:new Vt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Se({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};mr.BlurDirectionX=new Vt(1,0);mr.BlurDirectionY=new Vt(0,1);function gr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new Fe;o.morphTargetsRelative=l;let h=0;for(let c=0;c<n.length;++c){let f=n[c],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;o.addGroup(h,p,c),h+=p}}if(e){let c=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+c);c+=n[u].attributes.position.count}o.setIndex(f)}for(let c in r){let f=Fd(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;o.setAttribute(c,f)}for(let c in a){let f=a[c][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[c]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<a[c].length;++v)d.push(a[c][v][u]);let p=Fd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;o.morphAttributes[c].push(p)}}}return o}function Fd(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=c.isInterleavedBufferAttribute?wi:c.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),l=new De(a,e,i),o=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute){let f=o/e;for(let u=0,d=c.count;u<d;u++)for(let p=0;p<e;p++){let v=c.getComponent(u,p);l.setComponent(u+f,p,v)}}else a.set(c.array,o);o+=c.count*e}return s!==void 0&&(l.gpuType=s),l}var ov=new Float64Array(1),vM=new Int32Array(ov.buffer);var Xh=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?l(t):l(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function l(m){for(var x=new Uint8Array(m.length),_=0;_<m.length;++_){var y=m.charCodeAt(_);x[_]=y>96?y-97:y>64?y-39:y+4}for(var A=0,_=0;_<m.length;++_)x[A++]=x[_]<60?i[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,A)}function o(m,x,_,y,A,M,b){var w=m.exports.sbrk,C=y+3&-4,E=w(C*A),L=w(M.length),I=new Uint8Array(m.exports.memory.buffer);I.set(M,L);var R=x(E,y,A,L,M.length);if(R==0&&b&&b(E,C,A),_.set(I.subarray(E,E+y*A)),w(E-w(0)),R!=0)throw new Error("Malformed buffer data: "+R)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},c={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(_){var y=_.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function p(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),_=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(_),A=f.length;A<m;++A)f[A]=d(y);for(var A=m;A<f.length;++A)f[A].object.postMessage({});f.length=m,URL.revokeObjectURL(y)}function v(m,x,_,y,A){for(var M=f[0],b=1;b<f.length;++b)f[b].pending<M.pending&&(M=f[b]);return new Promise(function(w,C){var E=new Uint8Array(_),L=++u;M.pending+=m,M.requests[L]={resolve:w,reject:C},M.object.postMessage({id:L,count:m,size:x,source:E,mode:y,filter:A},[E.buffer])})}function g(m){var x=m.data;self.ready.then(function(_){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);o(_,_.exports[x.mode],y,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(A){self.postMessage({id:x.id,count:x.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,x,_,y,A){o(r,r.exports.meshopt_decodeVertexBuffer,m,x,_,y,r.exports[h[A]])},decodeIndexBuffer:function(m,x,_,y){o(r,r.exports.meshopt_decodeIndexBuffer,m,x,_,y)},decodeIndexSequence:function(m,x,_,y){o(r,r.exports.meshopt_decodeIndexSequence,m,x,_,y)},decodeGltfBuffer:function(m,x,_,y,A,M){o(r,r.exports[c[A]],m,x,_,y,r.exports[h[M]])},decodeGltfBufferAsync:function(m,x,_,y,A){return f.length>0?v(m,x,_,c[y],h[A]):a.then(function(){var M=new Uint8Array(m*x);return o(r,r.exports[c[y]],M,m,x,_,r.exports[h[A]]),M})}}})();var Od="v/",br={},Kh=n=>br[n]=br[n]||fetch(Od+n).then(t=>{if(!t.ok)throw Error(n+" "+t.status);return t.arrayBuffer()}),hi={tex:{},car:null},zd=n=>Xh.ready.then(()=>{let t=new DataView(n).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,t))),i=8+t+(4-(8+t)%4)%4,s=Xh,r=a=>new Uint8Array(n,i+a[0],a[1]);hi.car=hi.car||{meta:e.meta,m:e.meta.map(()=>({}))};for(let a of e.L){let l=new Int16Array(a.v*4),o=new Int8Array(a.v*4),h=new Uint8Array(a.v*4),c=a.v>65535?new Uint32Array(a.i):new Uint16Array(a.i),f=m=>new Uint8Array(m.buffer);s.decodeVertexBuffer(f(l),a.v,8,r(a.p)),s.decodeVertexBuffer(f(o),a.v,4,r(a.n)),s.decodeVertexBuffer(h,a.v,4,r(a.c)),s.decodeIndexBuffer(f(c),a.i,a.v>65535?4:2,r(a.x));let u=new Float32Array(a.v*3),d=new Float32Array(a.v*3),p=new Float32Array(a.v*4),v=new Uint8Array(a.v*4);for(let m=0;m<a.v;m++){for(let x=0;x<3;x++)u[m*3+x]=l[m*4+x]/1e4,d[m*3+x]=o[m*4+x]/127,p[m*4+x]=(h[m*4+x]/255)**2;p[m*4+3]=h[m*4+3]/255,v[m*4]=o[m*4+3]*2,v[m*4+1]=h[m*4+3]}let g=hi.car.m[a.m];(g[a.g]=g[a.g]||[])[a.l]={p:u,n:d,c:p,r:v,i:c}}return hi.car}),Ul=(n=!0)=>{let t=br.car_=br.car_||Kh("araclar.bin").then(zd);return n?br.car0=br.car0||t.then(()=>Kh("araclar0.bin")).then(zd):t},Bd=()=>Kh("ses.bin"),lv=["asfalt","beton","c0","c1","c2","c3","c4","c5","dukkan","cim","kaya"],cv=["asfalt_n","c0_n","c1_n","c2_n","c3_n","c4_n","c5_n","c0_o","c1_o","c2_o","c3_o","c4_o","c5_o","dukkan_o","dukkan_n","kaya_n"];function Gd(n,t){let e=[...lv.map(r=>[r,"jpg",1]),["yaprak","png",1],["palmiye","png",1],["patlama","jpg",0],...n==="dusuk"?[]:cv.filter(r=>n==="yuksek"||!/_n$/.test(r)).map(r=>[r,"jpg",0])].filter(r=>!hi.tex[r[0]]),i=0,s=new Xr;return Promise.all([Ul(n!=="dusuk"),...e.map(([r,a,l])=>new Promise((o,h)=>s.load(Od+r+"."+a,c=>{c.wrapS=c.wrapT=Cn,c.colorSpace=l?ai:Ni,c.anisotropy=n==="dusuk"?2:n==="orta"?4:8,hi.tex[r]=c,t&&t(++i/e.length),o()},void 0,()=>h(Error(r)))))])}var zl=7,Wt=()=>(zl=(zl*1664525+1013904223)%4294967296,zl/4294967296),Et=(n,t)=>n+Wt()*(t-n),vn=(n,t,e)=>(e=(e-n)/(t-n),e=e<0?0:e>1?1:e,e*e*(3-2*e)),qi=(n,t,e)=>{let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i},Xi=(n,t={})=>{let e=new tn(n);return e.colorSpace=ai,t.rep&&(e.wrapS=e.wrapT=Cn),e.anisotropy=t.an||8,e},Fn=(n,t,e,i,s)=>{let r=new Fe;return r.setAttribute("position",new ge(n,3)),t&&r.setAttribute("uv",new ge(t,2)),e&&r.setAttribute("color",new ge(e,3)),s&&r.setAttribute("normal",new ge(s,3)),i&&r.setIndex(i),r},Ol={neon:{fog:"#b79a86",fd:.00165,sun:[[-.78,.3,-.55],"#ffc58c",4.3],hemi:["#8fa3c4","#8a7462",1],sky:{z:[.1,.19,.38],h:[.86,.6,.4],g:[.17,.145,.125],cl:.46,cs:1.5,cc:[1,.78,.6]},env:1.35,wet:.12,lamp:1,exp:1,bloom:.16,road:"#ffffff",night:.55,sat:.94},sahil:{fog:"#b4c9d8",fd:9e-4,sun:[[-.62,.72,-.42],"#fff0dc",4.6],hemi:["#a9c6e8","#8a7c62",.7],sky:{z:[.055,.17,.43],h:[.6,.74,.86],g:[.22,.2,.16],cl:.42,cs:1.15,cc:[1,.98,.95]},env:.95,wet:0,lamp:0,exp:.7,bloom:.1,road:"#fbf6ee",night:0,sat:.97},sanayi:{fog:"#a3a9aa",fd:.0024,sun:[[.55,.55,.36],"#fff1df",1.9],hemi:["#b9c2c8","#6f6a62",.95],sky:{z:[.3,.34,.38],h:[.66,.67,.66],g:[.2,.19,.175],cl:.66,cs:.8,cc:[.95,.95,.96]},env:.95,wet:.85,lamp:.6,exp:.78,bloom:.13,road:"#f2f1ee",night:.35,sat:.86}},zn=(n,t)=>{let e=Ti[n],i=Pe[n];return e===e&&Math.sign(e)===t?Math.max(i,Math.abs(e)+Ht.alt.w):i},Fl=n=>{let t=Ti[n];return t===t&&Math.abs(t)-Ht.alt.w>Pe[n]};function _n(n,t=0,e=oe,i=20,s,r){let a=[],l=[],o=[],h=[],c=typeof n=="function"?n:()=>n,f=c(t%oe).length;for(let d=t;d<=e;d++){let p=d%oe,v=d*Ce;for(let[g,m,x]of c(p))a.push(Qe[p]-Fi[p]*g,Hi[p]+m,ti[p]+Ui[p]*g),l.push(x||0,v/i),r&&h.push(r(p))}for(let d=0;d<e-t;d++)if(!(s&&!(s((d+t)%oe)&&s((d+t+1)%oe))))for(let p=0;p<f-1;p++){let v=d*f+p,g=v+f;o.push(v,v+1,g,v+1,g+1,g)}let u=Fn(a,l,null,o);return r&&u.setAttribute("hw",new ge(h,1)),u.computeVertexNormals(),u}var hv=`varying vec2 vUv;uniform vec3 sd,sc,z0,h0,g0,cc;uniform float cl,cs;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<7;i++){s+=a*ns(p);p=m*p*2.03+7.1;a*=.5;}return s;}
float dn(vec2 p){float c=fb(p+fb(p*1.7)*.35);return smoothstep(1.-cl-.12,1.-cl+.26,c);}
void main(){float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.14159265;vec3 n=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));float y=max(n.y,0.),d=max(dot(n,sd),0.);
 vec3 c=mix(h0,z0,1.-exp(-y*4.2));c=mix(c,z0*.82,smoothstep(.35,1.,y));float lo=pow(1.-y,7.);c+=sc*(pow(d,5.)*.10*lo+pow(d,24.)*.13+pow(d,220.)*.55);
 if(n.y>.004){vec2 p=n.xz/(n.y+.10)*.62*cs+3.7;float a=dn(p);if(a>.002){vec2 l=normalize(sd.xz+1e-4)*.085;float s=dn(p+l)*.6+dn(p+l*2.3)*.4;float li=exp(-s*1.6);vec3 q=mix(z0*1.1+h0*.38,cc*(.62+.5*sc/max(sc.x,.01)),li);q+=sc*pow(d,10.)*.25*(1.-a);q=mix(q,c,exp(-y*9.)*.75);c=mix(c,q,a*smoothstep(.0,.09,n.y)*.93);}}
 if(n.y<0.)c=mix(h0*.72,g0,smoothstep(0.,-.12,n.y));gl_FragColor=vec4(c,1.);}`;function jh(n,t,e=3072){let i=t.sky,s=new V(...t.sun[0]).normalize(),r=new Ut(t.sun[1]).multiplyScalar(t.sun[2]*.55),a=d=>new V(...d),l=new Se({uniforms:{sd:{value:s},sc:{value:new V(r.r,r.g,r.b)},z0:{value:a(i.z)},h0:{value:a(i.h)},g0:{value:a(i.g)},cc:{value:a(i.cc)},cl:{value:i.cl},cs:{value:i.cs}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:hv,depthTest:!1,depthWrite:!1}),o=new Oe(e,e/2,{type:qe,minFilter:si,magFilter:si,depthBuffer:!1});o.texture.wrapS=Cn;let h=new se(new Be(2,2),l),c=new Pn;c.add(h),h.frustumCulled=!1;let f=n.getRenderTarget(),u=n.toneMapping;return n.toneMapping=ki,n.setRenderTarget(o),n.render(c,new kn(-1,1,1,-1,0,1)),n.setRenderTarget(f),n.toneMapping=u,l.dispose(),h.geometry.dispose(),o}var Vd=n=>{let t=new se(new mn(1500,40,20),new Se({side:li,depthWrite:!1,uniforms:{t:{value:n}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D t;void main(){vec3 n=normalize(v);gl_FragColor=vec4(textureLod(t,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5),0.).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return t.renderOrder=-10,t};function Yh(n,t,e){let i=new Pn;if(i.add(Vd(t.texture)),e)for(let[l,o,h,c,f]of[[0,60,0,60,26],[60,30,20,10,50],[-60,30,-20,10,50]]){let u=new se(new Be(c,f),new Je({color:new Ut(5,5,5),side:_e}));u.position.set(l,o,h),u.lookAt(0,0,0),i.add(u)}let s=new hr(n),r=n.toneMapping;n.toneMapping=ki;let a=s.fromScene(i,0,.1,2e3);return n.toneMapping=r,s.dispose(),a}function uv(n,t){let e=n!=="dusuk",i=n==="yuksek",s=hi.tex,r=l=>{let o={};return l.map&&(o.map=l.map),o.color=l.color||"#ffffff",l.vc&&(o.vertexColors=!0),l.side&&(o.side=l.side),l.at&&(o.alphaTest=l.at),e?(o.roughness=l.r===void 0?.9:l.r,o.metalness=l.m||0,l.n&&i&&(o.normalMap=l.n,o.normalScale=new Vt(l.ns||1,l.ns||1)),l.o&&(o.roughnessMap=o.metalnessMap=l.o,o.roughness=o.metalness=1),new Si(o)):new Ii(o)};return{S:r,facade:l=>{let o=r({map:s[l],n:i?s[l+"_n"]:null,o:s[l+"_o"],vc:1});return e&&(o.envMapIntensity=1.15,o.onBeforeCompile=h=>{h.uniforms.uL={value:t.night},h.fragmentShader=`uniform float uL;
`+h.fragmentShader.replace("#include <emissivemap_fragment>","{float e=texture2D(roughnessMap,vRoughnessMapUv).r;vec2 c=floor(vRoughnessMapUv*8.);float r=fract(sin(dot(c,vec2(12.9,78.2)))*4375.5);totalEmissiveRadiance+="+(l==="dukkan"?"e*diffuseColor.rgb*(.25+uL*2.6)":"e*uL*(.3+.7*r)*step(.45,r)*mix(vec3(1.,.66,.34),vec3(1.,.86,.66),fract(r*7.))*.8")+";}").replace("uniform float uL;","uniform float uL;")},o.customProgramCacheKey=()=>"cephe"+t.night+(l==="dukkan")),o},std:e,hi:i}}function fv(n,t,e){let i=n.S({map:hi.tex.asfalt,n:n.std?hi.tex.asfalt_n:null,ns:.55,r:.92,color:t.road});return n.std&&(i.envMapIntensity=1),i.onBeforeCompile=s=>{s.uniforms.uW={value:n.std?t.wet:0},s.vertexShader=`attribute float hw;varying float vW;varying vec2 vQ;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW=hw;vQ=uv;`),s.fragmentShader=`varying float vW;varying vec2 vQ;uniform float uW;float pud=0.;float vh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
`+s.fragmentShader.replace("#include <map_fragment>",`vec2 q=vQ;vec3 a1=texture2D(map,q/4.1).rgb;vec3 a2=texture2D(map,vec2(q.y,q.x)/29.+.37).rgb;vec3 a3=texture2D(map,q/11.3+.13).rgb;float mac=clamp((a2.r/.045-1.)*2.4,-1.4,1.4);vec3 col=a1*2.35*(1.+mac*.16+(a3.r/.045-1.)*.5);
   float ad=abs(q.x),lane=vW*2./3.,lx=abs(mod(q.x+vW,lane)-lane*.5);float tr=exp(-pow((lx-.82)/.3,2.));col*=1.-.2*tr;
   float pt=step(.86,fract(sin(floor(q.y/9.)*17.3+floor((q.x+vW)/lane)*5.1)*43.7));col*=1.-.2*pt*step(.3,lx/lane*2.);
   float dash=smoothstep(.085,.06,abs(ad-lane*.5))*step(fract(q.y/11.),.36);float ed=smoothstep(.095,.07,abs(ad-(vW-.62)));float wr=smoothstep(.05,.6,.66+mac*.22+(a1.r/.045-1.)*.7);float ln=max(dash,ed)*wr;col=mix(col,vec3(.56,.55,.51),ln*.86);
   float pn=vn(q*vec2(.3,.085))*.62+vn(q*vec2(.9,.3)+9.)*.28+tr*.1+(a1.r/.045-1.)*.05;pud=smoothstep(.98-uW*.36,1.03-uW*.33,pn)*step(.5,uW);col*=mix(1.,.55,max(pud,uW*.55));diffuseColor.rgb*=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.94,.7,uW)-tr*.07,.04,pud);roughnessFactor=mix(roughnessFactor,.6,ln*.5*(1.-pud));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(mix(normal,nonPerturbedNormal,pud*.97));`)},i.customProgramCacheKey=()=>"yol"+e,i}function Hd(n,t){zl=7,Bl.length=0;let e=new oi,i=Ol[Ht.theme],s=Ht.theme==="neon",r=Ht.theme==="sahil",a=Ht.theme==="sanayi",l=[],o=[],h=[],c=[],f=uv(n,i),{S:u,std:d}=f,p=hi.tex,v=(U,Q,X=3)=>{if(!U.length)return;let O=U.length>1?gr(U.map(ot=>ot.index?ot.toNonIndexed():ot)):U[0],rt=new se(O,Q);return rt.castShadow=!!(X&1)&&n!=="orta",rt.receiveShadow=!!(X&2),e.add(rt),rt},g=(U,Q,X,O,rt,ot,mt,et,J)=>{let at=new We(Q,X,O);if(J){let Pt=at.attributes.uv,Nt=at.attributes.position,zt=at.attributes.normal;for(let jt=0;jt<Pt.count;jt++){let te=Math.abs(zt.getX(jt))>.5?Nt.getZ(jt):Nt.getX(jt),F=Math.abs(zt.getY(jt))>.5?Nt.getZ(jt):Nt.getY(jt);Pt.setXY(jt,te/J,F/J)}}return et&&at.rotateY(et),at.translate(rt,ot,mt),U.push(at),at},m=U=>zn(je(U),1),x=U=>zn(je(U),-1),_=(U,Q)=>Q>0?m(U):-x(U),y=Vd(t.texture);e.add(y);let b=[_n(U=>{let Q=Pe[U]+.25;return[-1,-.5,0,.5,1].map(X=>[X*Q,0,X*Q])},0,oe,1,null,U=>Pe[U])],w=fv(f,i,n);if(Ht.alt){let U=Ht.alt,Q=Math.ceil(U.a/Ce),X=Math.floor(U.b/Ce),O=U.gap,rt=ot=>!O||ot*Ce<O[0]||ot*Ce>O[1];if(b.push(_n(ot=>{let mt=Ti[ot]||0,et=U.w+.25;return[[mt-et,-.03,-et],[mt,-.03,0],[mt+et,-.03,et]]},Q,X,1,rt,()=>U.w)),O){let ot=[];for(let mt of O){let et=$t(mt,Ms(mt));g(ot,U.w*2,1.6,1,et.x,et.y-.85,et.z,et.h,4)}v(ot,u({map:p.beton,color:"#8d8478"}))}}{let U=new se(gr(b),w);U.receiveShadow=!0,e.add(U)}let C=[];for(let U of[1,-1])C.push(_n(Q=>[[U>0?Pe[Q]-.62:-Pe[Q]-.05,.012,0],[U>0?Pe[Q]+.05:-Pe[Q]+.62,.05,1]].map((X,O)=>U>0?X:[X[0],O?.012:.05,X[2]]),0,oe,3.2,Q=>Math.abs(zi[Q])>.0085&&!(Fl(Q)||Ti[Q]===Ti[Q]&&Math.abs(Ti[Q])>3)));v(C,u({map:Xi(qi(32,64,U=>{U.fillStyle="#a52a22",U.fillRect(0,0,32,32),U.fillStyle="#d6d2c8",U.fillRect(0,32,32,32),U.globalAlpha=.16;for(let Q=0;Q<90;Q++)U.fillStyle=Wt()<.7?"#111":"#fff",U.fillRect(Wt()*32,Wt()*64,Et(1,7),1.4)}),{rep:1}),r:.8}),2);let E=[],L=[],I=[],R=(U,Q,X,O)=>{let rt=ot=>mt=>ot.map(([et,J,at])=>[U(mt)+Q*et,J,at]).sort((et,J)=>et[0]-J[0]);r?(L.push(_n(rt([[.32,.42,0],[.25,.5,.1],[.33,.58,.2],[.25,.68,.3],[.32,.76,.4]]),0,oe,4,X)),E.push(_n(rt([[.1,-.02,0],[.18,.12,.06],[.62,.12,.2],[.66,-1.2,.6]]),0,oe,4,X))):(E.push(_n(rt([[.2,0,0],[.36,.26,.08],[.44,.92,.25],[.66,.92,.31]]),0,oe,4,X)),E.push(_n(rt([[.66,.92,.31],[.95,-1.4,.9]]),0,oe,4,X)))};if(R(U=>zn(U,1),1),R(U=>-zn(U,-1),-1),Ht.alt){let U=Math.sign(Ht.alt.o);R(Q=>U*Pe[Q],U,Fl),R(Q=>Ti[Q]===Ti[Q]?Ti[Q]-U*Ht.alt.w:0,-U,Fl)}if(v(E,u({map:p.beton,color:a?"#a9a59a":"#c9c2b4",side:_e,r:.9})),r){v(L,u({color:"#b9bec2",r:.38,m:.75,side:_e}));for(let U=2;U<Ee;U+=4)for(let Q of[1,-1]){let X=$t(U,_(U,Q)+Q*.42);g(I,.09,.85,.12,X.x,X.y+.35,X.z,X.h)}v(I,u({color:"#8b8f92",r:.5,m:.6}))}let N=[["VOLTAJ","#12161c","#e9ecef"],["LODOS TIRES","#c8a21a","#15161a"],["MARTI OIL","#e8e6df","#a8281e"],["KIVILCIM","#1d3d63","#f0f2f4"],["BOZKIR MOTOR","#7d1f1a","#f3efe6"],["ANKA F\u0130LO","#24483a","#e8eee6"],["POYRAZ","#e6e8ea","#1c3f77"],["GECE FM","#2a2a2f","#e4b23c"]],B=Xi(qi(1024,512,U=>N.forEach(([Q,X,O],rt)=>{let ot=rt%2*512,mt=(rt>>1)*128;U.fillStyle=X,U.fillRect(ot,mt,512,128),U.fillStyle=O,U.textAlign="center",U.textBaseline="middle";let et=82;do U.font=`700 ${et}px "Barlow Condensed","Arial Narrow",sans-serif`,et-=4;while(U.measureText(Q).width>440);U.fillText(Q,ot+256,mt+68),U.globalAlpha=.1;for(let J=0;J<60;J++)U.fillStyle=Wt()<.5?"#000":"#fff",U.fillRect(ot+Wt()*512,mt+Wt()*128,Et(2,40),Et(1,3));U.globalAlpha=1}))),W=[],D=Ht.tunnel||[-99,-99],H=U=>U>D[0]-14&&U<D[1]+14,G=0,q=(U,Q)=>{let X=U.attributes.uv;for(let O=0;O<X.count;O++)X.setXY(O,Q%2*.5+X.getX(O)*.5,1-((Q>>1)+1)*.25+X.getY(O)*.25);return U};for(let U=0;U<Ee;U+=5){let Q=zi[je(U)],X=U<60||U>Ee-70;if(!(Math.abs(Q)>.009||X)||H(U)||r&&!X&&Math.abs(Q)<.013)continue;let O=Q>0?-1:1,rt=_(U+2.5,O)+O*.42,ot=$t(U+.15,_(U,O)+O*.42),mt=$t(U+4.85,_(U+5,O)+O*.42),et=r?.8:.94,J=.92,at=Math.floor(U/5)%8,Pt=O>0?[0,2,1,1,2,3]:[0,1,2,1,3,2],Nt=O>0?[1,0,0,0,1,1,0,1]:[0,0,1,0,0,1,1,1],zt=Fn([ot.x,ot.y+et,ot.z,mt.x,mt.y+et,mt.z,ot.x,ot.y+et+J,ot.z,mt.x,mt.y+et+J,mt.z],Nt,null,Pt);zt.computeVertexNormals(),W.push(q(zt,at))}if(W.length&&v(W,u({map:B,r:.6,side:_e})),!r){let U=[],Q=[],X=mt=>{let et=mt*Ce;return Math.floor(et/210)%3!==1&&!H(et)&&Math.abs(zi[mt])<.0135};for(let mt of[1,-1]){U.push(_n(et=>[[_(et*Ce,mt)+mt*.6,.9,0],[_(et*Ce,mt)+mt*.6,3.1,2.2]].sort((J,at)=>J[2]-at[2]),0,oe,1,X));for(let et=0;et<Ee;et+=4)if(X(je(et))){let J=$t(et,_(et,mt)+mt*.64);g(Q,.07,2.4,.07,J.x,J.y+2,J.z,J.h)}}let O=Xi(qi(64,64,mt=>{mt.clearRect(0,0,64,64),mt.strokeStyle="#aab0b2",mt.lineWidth=4,mt.beginPath(),mt.moveTo(0,0),mt.lineTo(64,64),mt.moveTo(64,0),mt.lineTo(0,64),mt.stroke()}),{rep:1});O.repeat.set(5,5);let rt=new Ii({map:O,transparent:!0,opacity:.6,side:_e,depthWrite:!1,color:"#8d9294"}),ot=v(U,rt,0);ot&&(ot.renderOrder=3),v(Q,u({color:"#7d8284",r:.5,m:.5}),1)}let ct=(U,Q)=>{let X=1e18,O=0;for(let rt=0;rt<oe;rt+=3){let ot=(Qe[rt]-U)**2+(ti[rt]-Q)**2;ot<X&&(X=ot,O=rt)}return[O,-(U-Qe[O])*Fi[O]+(Q-ti[O])*Ui[O]]},pt=(U,Q)=>{let X=(at,Pt)=>{let Nt=Math.sin(at*127.1+Pt*311.7)*43758.5;return Nt-Math.floor(Nt)},O=Math.floor(U),rt=Math.floor(Q),ot=U-O,mt=Q-rt,et=ot*ot*(3-2*ot),J=mt*mt*(3-2*mt);return(X(O,rt)*(1-et)+X(O+1,rt)*et)*(1-J)+(X(O,rt+1)*(1-et)+X(O+1,rt+1)*et)*J},St=Ht.alt&&Ht.alt.gap,Z=r?(U,Q)=>{let[X,O]=ct(U,Q),rt=X*Ce,ot=ci(U,Q),mt=O>0,et=Hi[X]-.55-.5*vn(2,8,ot);mt?et+=vn(9,95,ot)*(15+46*pt(U/85+3,Q/85)+14*pt(U/28,Q/28)+5*pt(U/11,Q/11)):et+=(-Hi[X]-8.4)*vn(8,42,ot)+vn(5,20,ot)*pt(U/20,Q/20)*2.4;let J=0;for(let at of Ht.bridges){let Pt=(at[0]+at[1])/2,Nt=(at[1]-at[0])/2;J=Math.max(J,1-vn(Nt-14,Nt+22,Math.abs(rt-Pt)))}if(J>0){let at=J*(1-vn(70,170,mt?ot:0));et=et*(1-at)-10*at}return St&&!mt&&rt>St[0]-10&&rt<St[1]+10&&ot<26&&(et=Math.min(et,-9)),et}:(U,Q)=>{let[X]=ct(U,Q),O=ci(U,Q);return(Hi[X]-.32)*(1-vn(40,170,O))-.1*vn(0,4,O)};{let U=r?[-770,-480,1410,1030]:[-760,-590,1420,1250],Q=r?11:14,X=Math.ceil(U[2]/Q),O=Math.ceil(U[3]/Q),rt=[],ot=[],mt=[],et=[],J=[];for(let zt=0;zt<=O;zt++)for(let jt=0;jt<=X;jt++){let te=U[0]+jt*Q,F=U[1]+zt*Q,pe=Z(te,F);J.push(pe),rt.push(te,pe,F),ot.push(te,F),mt.push(1,1,1)}for(let zt=0;zt<O;zt++)for(let jt=0;jt<X;jt++){let te=zt*(X+1)+jt,F=te+X+1;r&&Math.max(J[te],J[te+1],J[F],J[F+1])<-7||et.push(te,F,te+1,te+1,F,F+1)}let at=Fn(rt,ot,mt,et);if(at.computeVertexNormals(),r){let zt=at.attributes.normal,jt=at.attributes.color;for(let te=0;te<J.length;te++){let F=1-zt.getY(te),pe=rt[te*3],ne=rt[te*3+2],le=vn(.16,.34,F+.12*(pt(pe/14,ne/14)-.5)),_t=vn(2.4,.7,J[te]+pt(pe/9,ne/9)*1.2)*(1-le);jt.setXYZ(te,le,_t,pt(pe/60,ne/60))}}let Pt;if(r)Pt=u({map:p.cim,vc:1,r:.95}),Pt.onBeforeCompile=zt=>{zt.uniforms.uK={value:p.kaya},zt.fragmentShader=`uniform sampler2D uK;
`+zt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 g0=texture2D(map,q/5.).rgb;float gl=dot(g0,vec3(.3,.6,.1))*(.75+4.*texture2D(map,q/61.).g);vec3 gr=mix(vec3(1.55,1.22,.62),vec3(.82,1.02,.46),smoothstep(.25,.75,vColor.b))*gl*1.25;vec3 rk=texture2D(uK,q/13.).rgb*mix(vec3(.92,.85,.76),vec3(.75,.7,.64),texture2D(uK,q/57.).r)*1.15;vec3 sa=vec3(.62,.52,.38)*(.82+.7*texture2D(uK,q/7.).r*.5);float n=texture2D(uK,q/19.).r-.4;vec3 col=mix(gr,sa,smoothstep(.35,.65,vColor.g+n*.5));col=mix(col,rk,smoothstep(.35,.62,vColor.r+n*.6));diffuseColor.rgb*=col;").replace("#include <color_fragment>","")},Pt.customProgramCacheKey=()=>"arazi"+d;else{let zt=a?p.beton:p.asfalt;Pt=u({map:zt,r:.93,color:a?"#8f8a80":"#c9c4bc"}),Pt.onBeforeCompile=jt=>{jt.fragmentShader=jt.fragmentShader.replace("#include <map_fragment>",a?"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*(.35+2.*texture2D(map,q/47.).r);vec2 f=abs(fract(q/6.)-.5);c*=1.-.45*step(.49,max(f.x,f.y));c=mix(c,c*vec3(.55,.5,.42),smoothstep(.27,.36,texture2D(map,q/83.+.3).r));diffuseColor.rgb*=c;":"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*1.9*(.55+10.*texture2D(map,q/41.).r);diffuseColor.rgb*=c;")},Pt.customProgramCacheKey=()=>"zemin"+Ht.theme+d}let Nt=new se(at,Pt);if(Nt.receiveShadow=!0,e.add(Nt),!r){let zt=new se(new Be(5200,5200),u({color:a?"#5d5a54":"#4b4743"}));zt.rotation.x=-Math.PI/2,zt.position.y=-1.4,e.add(zt)}}if(!r){let U=[],Q=s?5.6:3.6;for(let O of[1,-1])U.push(_n(rt=>[[_(rt*Ce,O)+O*.8,-.02,0],[_(rt*Ce,O)+O*(.8+Q),-.02,Q]].sort((ot,mt)=>ot[0]-mt[0]),0,oe,1));let X=Xi(qi(256,256,O=>{O.fillStyle="#8b857b",O.fillRect(0,0,256,256);for(let rt=0;rt<4;rt++)for(let ot=0;ot<4;ot++)O.fillStyle=`rgba(${Wt()<.5?"0,0,0":"255,250,240"},${Et(.02,.12)})`,O.fillRect(ot*64,rt*64,64,64);O.strokeStyle="rgba(30,28,25,.75)",O.lineWidth=2;for(let rt=0;rt<=4;rt++)O.beginPath(),O.moveTo(rt*64,0),O.lineTo(rt*64,256),O.moveTo(0,rt*64),O.lineTo(256,rt*64),O.stroke();for(let rt=0;rt<700;rt++)O.fillStyle=Wt()<.6?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)",O.fillRect(Wt()*256,Wt()*256,2,2)}),{rep:1});X.repeat.set(.42,.42),v(U,u({map:X,r:.88,color:s?"#ffffff":"#b9b3a6"}),2)}let xt=[],gt=[],Ct=1;if(!r)for(let U=20;U<Ee-10;U+=38){if(Ct=-Ct,H(U))continue;let Q=_(U,Ct),X=$t(U,Q+Ct*1.5),O=new Te(.06,.1,8.2,8);O.translate(X.x,X.y+4.1,X.z),xt.push(O);let rt=$t(U,Q-Ct*1.1);g(xt,2.8,.09,.09,(X.x+rt.x)/2,X.y+8.15,(X.z+rt.z)/2,X.h),g(xt,.7,.12,.26,rt.x,X.y+8.1,rt.z,X.h),g(gt,.55,.03,.18,rt.x,X.y+8.03,rt.z,X.h),i.lamp&&o.push([rt.x,X.y+7.95,rt.z])}v(xt,u({color:"#4d5255",r:.5,m:.6}),1);{let U=new Je({color:"#ffdca8"});U.color.multiplyScalar(i.lamp?2.2:.8),v(gt,U,0)}{let U=[],Q=[];for(let O of Ht.ramps){let ot=[],mt=[],et=[],J=[],at=[],Pt=[];for(let te=0;te<=12;te++){let F=O.s+O.l*te/12*.9999,pe=$t(F,O.d-O.w),ne=$t(F,O.d+O.w),le=Hh(F,O.d,pe.y)-pe.y+.02;ot.push(pe.x,pe.y+le,pe.z,ne.x,ne.y+le,ne.z),mt.push(0,O.l*te/12/4,1,O.l*te/12/4),J.push(pe.x,pe.y+le,pe.z,pe.x,pe.y-.1,pe.z,ne.x,ne.y+le,ne.z,ne.x,ne.y-.1,ne.z);let _t=O.l*te/12/2;if(Pt.push(_t,le/2,_t,0,_t,le/2,_t,0),te<12){let Ie=te*2;et.push(Ie,Ie+1,Ie+2,Ie+1,Ie+3,Ie+2);let Gt=te*4;at.push(Gt,Gt+4,Gt+1,Gt+1,Gt+4,Gt+5,Gt+2,Gt+3,Gt+6,Gt+3,Gt+7,Gt+6)}}let Nt=48;at.push(Nt,Nt+2,Nt+1,Nt+1,Nt+2,Nt+3);let zt=Fn(ot,mt,null,et);zt.computeVertexNormals(),U.push(zt);let jt=Fn(J,Pt,null,at);jt.computeVertexNormals(),Q.push(jt)}let X=Xi(qi(512,256,O=>{O.fillStyle="#5b5e60",O.fillRect(0,0,512,256);for(let rt=0;rt<1500;rt++)O.fillStyle=Wt()<.5?"rgba(0,0,0,.14)":"rgba(255,255,255,.08)",O.fillRect(Wt()*512,Wt()*256,Et(2,16),1.5);O.fillStyle="#d9a917",O.fillRect(0,0,34,256),O.fillRect(478,0,34,256),O.fillStyle="#17181a";for(let rt=-1;rt<5;rt++)for(let ot of[0,478])O.beginPath(),O.moveTo(ot,rt*64),O.lineTo(ot+34,rt*64+34),O.lineTo(ot+34,rt*64+66),O.lineTo(ot,rt*64+32),O.fill();O.fillStyle="rgba(225,222,210,.75)",O.beginPath(),O.moveTo(256,210),O.lineTo(330,130),O.lineTo(330,90),O.lineTo(256,168),O.lineTo(182,90),O.lineTo(182,130),O.fill(),O.fillStyle="rgba(15,15,15,.45)",O.fillRect(110,0,34,256),O.fillRect(368,0,34,256)}),{rep:1});v(U,u({map:X,r:.62,m:.35,side:_e})),v(Q,u({color:"#4a4d4f",r:.6,m:.5,side:_e}))}{let U=[],Q=[[],[],[]],X=new Te(.42,.42,1.12,18),O=Xi(qi(256,128,et=>{et.fillStyle="#a3281d",et.fillRect(0,0,256,128),et.fillStyle="rgba(0,0,0,.35)";for(let J of[2,42,84,122])et.fillRect(0,J,256,4);et.fillStyle="#d8b13a",et.fillRect(90,50,70,30),et.fillStyle="#111",et.font="700 22px sans-serif",et.fillText("YAKIT",94,73);for(let J=0;J<200;J++)et.fillStyle="rgba(40,18,8,.22)",et.fillRect(Wt()*256,Wt()*128,Et(2,14),Et(1,5))})),rt=u({map:O,r:.5,m:.3}),ot=Xi(qi(256,64,et=>{et.fillStyle="#cfcac0",et.fillRect(0,0,256,64),et.fillStyle="#b3352a";for(let J=0;J<5;J++)et.beginPath(),et.moveTo(J*64,64),et.lineTo(J*64+32,64),et.lineTo(J*64+64,0),et.lineTo(J*64+32,0),et.fill();for(let J=0;J<300;J++)et.fillStyle="rgba(20,18,16,.16)",et.fillRect(Wt()*256,Wt()*64,Et(2,20),Et(1,4))}));Ht.solids.forEach((et,J)=>{let at=$t(et.s,et.d);if(et.k==="varil"){let Pt=new oi;for(let[Nt,zt]of[[-.5,0],[.5,.08],[0,.78],[-.05,-.82]]){let jt=new se(X,rt);jt.position.set(Nt,.56,zt),jt.rotation.y=Nt*9+zt*3,jt.castShadow=n!=="orta",jt.receiveShadow=!0,Pt.add(jt)}Pt.position.set(at.x,at.y,at.z),Pt.rotation.y=J,e.add(Pt),c[J]=Pt}else if(et.k==="blok"){let Pt=new We(et.w*2,1.05,et.l);Pt.rotateY(at.h),Pt.translate(at.x,at.y+.52,at.z),U.push(Pt),h.push([at.x,at.y+1.35,at.z])}else{let Pt=new We(et.w*2,2.6,et.l);Pt.rotateY(at.h),Pt.translate(at.x,at.y+1.3,at.z),Q[J%3].push(Pt)}}),v(U,u({map:ot,r:.7})),Q.forEach((et,J)=>v(et,Wd(u,J)));let mt=[];for(let et of Ht.hazards){let J=$t(et.s,et.d);if(et.k==="yag"){let at=new ds(et.r,28),Pt=at.attributes.position;for(let Nt=1;Nt<Pt.count;Nt++){let zt=.82+.2*Math.sin(Nt*1.7)+.1*Math.sin(Nt*3.1);Pt.setXY(Nt,Pt.getX(Nt)*zt,Pt.getY(Nt)*zt)}at.rotateX(-Math.PI/2),at.translate(J.x,J.y+.035,J.z),mt.push(at)}else{let at=[];g(at,2.4,.14,2.4,J.x,J.y+.05,J.z,J.h),v(at,u({color:"#8a6a1c",r:.6,m:.4}));let Pt=[];for(let Nt=-4;Nt<=4;Nt++)g(Pt,1.9,.18,.08,J.x+J.tx*Nt*.22,J.y+.06,J.z+J.tz*Nt*.22,J.h);v(Pt,u({color:"#1a1816",r:.6,m:.5}))}}if(mt.length){let et=new Si({color:"#070608",roughness:.06,metalness:.4,transparent:!0,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-3}),J=v(mt,et,2);J.renderOrder=1}}let ht={scene:e,ticks:l,mesh:v,addBox:g,lamps:o,reds:h,S:u,M:f,th:i,H:Z,side:_,inTun:H,adT:B,adUV:q,t:p,q:n,std:d,parked:[]};if(s&&mv(ht),r&&gv(ht),a&&bv(ht),pv(ht,s),Ht.tunnel){let U=Math.round(D[0]/Ce),Q=Math.round(D[1]/Ce),X=Pe[U]+1.7,O=[],rt=0,ot,mt;for(let Pt=0;Pt<=16;Pt++){let Nt=Pt/16*Math.PI,zt=-Math.cos(Nt)*X,jt=Math.pow(Math.sin(Nt),.5)*7.6-.2;Pt&&(rt+=Math.hypot(zt-ot,jt-mt)),ot=zt,mt=jt,O.push([zt,jt,rt])}let et=u({map:p.beton,color:"#8f8b82",side:_e,r:.8});et.onBeforeCompile=Pt=>{Pt.fragmentShader=Pt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 c=texture2D(map,q/5.).rgb*(.55+.8*texture2D(map,q/23.).r);c*=1.-.35*step(.985,fract(q.y/5.));float ti=step(q.x,3.2)+step("+(rt-3.2).toFixed(2)+",q.x);vec2 f=abs(fract(q*vec2(2.5,2.5))-.5);c=mix(c,vec3(.55,.56,.54)*(1.-.35*step(.46,max(f.x,f.y))),min(ti,1.));diffuseColor.rgb*=c;").replace("#include <emissivemap_fragment>","{float l="+(rt/2).toFixed(2)+";float dd=min(abs(vMapUv.x-l+2.6),abs(vMapUv.x-l-2.6));float on=step(fract(vMapUv.y/6.),.42);totalEmissiveRadiance+=vec3(1.,.86,.66)*(step(dd,.14)*on*5.+diffuseColor.rgb*(.55*exp(-dd*.32)+.16));}")},et.customProgramCacheKey=()=>"tunel"+d;let J=v([_n(O,U,Q,1)],et,1),at=[];for(let Pt of D){let Nt=$t(Pt);for(let[zt,jt,te,F]of[[9,15,-X-4.4,5.2],[9,15,X+4.4,5.2],[X*2+17.8,5,0,10.2]]){let pe=new We(zt,jt,2.4),ne=pe.attributes.uv;for(let le=0;le<ne.count;le++)ne.setXY(le,ne.getX(le)*zt/5,ne.getY(le)*jt/5);pe.translate(-te,F,0),pe.rotateY(Nt.h),pe.translate(Nt.x,Nt.y,Nt.z),at.push(pe)}}v(at,u({map:p.beton,color:"#a39c90"}))}{let U=Xi(qi(128,128,O=>{O.fillStyle="#16181b",O.fillRect(0,0,128,128),O.fillStyle="#e9e6dd",O.beginPath(),O.moveTo(30,14),O.lineTo(66,14),O.lineTo(104,64),O.lineTo(66,114),O.lineTo(30,114),O.lineTo(68,64),O.fill()})),Q=[],X=[];for(let O=0;O<Ee;O+=12){let rt=zi[je(O)];if(Math.abs(rt)<.0135||H(O))continue;let ot=rt>0?-1:1,mt=$t(O,_(O,ot)+ot*.95),et=new Be(1.15,1.15);if(rt<0){let J=et.attributes.uv;for(let at=0;at<4;at++)J.setX(at,1-J.getX(at))}et.rotateY(mt.h+Math.PI-ot*-.85),et.translate(mt.x,mt.y+2.55,mt.z),Q.push(et),g(X,.07,2.6,.07,mt.x+mt.tx*.05,mt.y+1.2,mt.z+mt.tz*.05)}v(Q,u({map:U,side:_e,r:.6})),v(X,u({color:"#666a6c"}))}if(Ht.alt){let U=Math.floor(Ht.alt.a/Ce);for(;!Fl(U);)U++;let Q=Math.sign(Ht.alt.o),X=U*Ce+3,O=$t(X,Q*(Pe[U%oe]+.7)),rt=Xi(qi(512,256,J=>{J.fillStyle="#1f5a3c",J.fillRect(0,0,512,256),J.strokeStyle="#e8ece6",J.lineWidth=8,J.strokeRect(10,10,492,236),J.fillStyle="#eef0ea";for(let at of[0,1])J.save(),J.translate(at?512:0,0),at&&J.scale(-1,1),J.beginPath(),J.moveTo(40,128),J.lineTo(130,44),J.lineTo(130,92),J.lineTo(218,92),J.lineTo(218,164),J.lineTo(130,164),J.lineTo(130,212),J.fill(),J.restore()})),ot=new Be(4.2,2.1);ot.rotateY(O.h+Math.PI),ot.translate(O.x,O.y+3.3,O.z),v([ot],u({map:rt,side:_e,r:.6}));let mt=[];for(let J of[-1.4,1.4])g(mt,.12,3.4,.12,O.x-O.tz*J,O.y+1.6,O.z+O.tx*J);let et=[];for(let J=0;J<5;J++){let at=$t(X-2.2-J*.9,Q*(Pe[U%oe]+.35)),Pt=new Te(.42,.42,1,14);Pt.translate(at.x,at.y+.5,at.z),et.push(Pt)}v(mt,u({color:"#6d7072"})),v(et,u({color:"#c9a21d",r:.85})),h.push([O.x,O.y+4.6,O.z])}{let U=Pe[0]+.2,Q=$t(0),X=[],O=(J,at,Pt,Nt,zt,jt,te)=>{let F=new We(at,Pt,Nt);return F.translate(-zt,jt,te),F.rotateY(Q.h),F.translate(Q.x,Q.y,Q.z),J.push(F),F};for(let J of[1,-1])for(let at of[-.45,.45])for(let Pt of[-.45,.45])O(X,.11,9.4,.11,J*(U+1.5)+at,4.4,Pt);for(let J=0;J<9;J+=1)for(let at of[1,-1])O(X,.95,.07,.07,at*(U+1.5),J,.45),O(X,.95,.07,.07,at*(U+1.5),J,-.45),O(X,.07,.07,.95,at*(U+1.5)+.45,J+.5,0),O(X,.07,.07,.95,at*(U+1.5)-.45,J+.5,0);for(let J of[7,9.2])for(let at of[-.45,.45])O(X,U*2+4,.11,.11,0,J,at);for(let J=-U;J<=U;J+=1.1)O(X,.07,2.2,.07,J,8.1,-.45),O(X,.07,2.2,.07,J,8.1,.45);v(X,u({color:"#33373a",r:.45,m:.7}));let rt=Xi(qi(2048,192,(J,at,Pt)=>{J.fillStyle="#e7e5df",J.fillRect(0,0,at,Pt),J.fillStyle="#15171a";for(let Nt=0;Nt<3;Nt++)for(let zt=0;zt<6;zt++)(zt+Nt)%2&&(J.fillRect(zt*64,Nt*64,64,64),J.fillRect(at-384+zt*64,Nt*64,64,64));J.font='900 150px "Barlow Condensed","Arial Narrow",sans-serif',J.textAlign="center",J.textBaseline="middle",J.fillText(Ht.name.toUpperCase(),at/2,Pt/2+8,1150)}));for(let J of[-.52,.52]){let at=new Be(U*2+3,2.05);J<0&&at.rotateY(Math.PI),at.translate(0,8.1,J),at.rotateY(Q.h),at.translate(Q.x,Q.y,Q.z),v([at],u({map:rt,r:.7}))}let ot=Xi(qi(512,64,J=>{for(let at=0;at<4;at++)for(let Pt=0;Pt<32;Pt++)J.fillStyle=(Pt+at)%2?"#d9d7d0":"#17181a",J.fillRect(Pt*16,at*16,16,16)})),mt=new Be(U*2,2);mt.rotateX(-Math.PI/2),mt.rotateY(Q.h),mt.translate(Q.x,Q.y+.03,Q.z);let et=u({map:ot,r:.75});et.polygonOffset=!0,et.polygonOffsetFactor=-1,v([mt],et,2)}return{g:e,lamps:o,reds:h,sky:y,barrels:c,th:i,parked:ht.parked,tick:U=>{for(let Q of l)Q(U)}}}var dv=["#7d3a2c","#345a78","#5d6b52","#8a7a4c","#6b6e70"],Wd=(n,t)=>n({map:Xi(qi(512,256,(e,i,s)=>{e.fillStyle=dv[t%5],e.fillRect(0,0,i,s);for(let r=0;r<40;r++){let a=e.createLinearGradient(r*12.8,0,r*12.8+12.8,0);a.addColorStop(0,"rgba(0,0,0,.34)"),a.addColorStop(.3,"rgba(255,255,255,.12)"),a.addColorStop(.55,"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,.3)"),e.fillStyle=a,e.fillRect(r*12.8,10,12.8,s-20)}e.fillStyle="rgba(0,0,0,.4)",e.fillRect(0,0,i,8),e.fillRect(0,s-8,i,8),e.fillStyle="rgba(235,232,222,.7)",e.font='700 54px "Barlow Condensed","Arial Narrow",sans-serif',e.fillText(["ANKA L\u0130NE","POYRAZ","LODOS","MARTI","KARGO 9"][t%5],110,120);for(let r=0;r<170;r++)e.fillStyle=`rgba(${Wt()<.6?"74,38,18":"20,18,16"},${Et(.08,.35)})`,e.fillRect(Wt()*i,Wt()*s,Et(2,9),Et(3,60))})),r:.72,m:.2});function pv(n,t){let{scene:e,side:i,inTun:s,H:r,ticks:a}=n;if(n.q==="dusuk")return;let l=m=>(Ht.bridges||[]).some(x=>m>x[0]-8&&m<x[1]+8),o=[],h=[[-62,74]];for(let m of Ht.ramps)m.alt||h.push([m.s+14,m.s+58]);for(let m=0;m<Ee;m+=30)Math.abs(zi[je(m)])>.013&&Math.abs(zi[je(m+22)])>.013&&h.push([m-6,m+24]);for(let[m,x]of h)for(let _=m;_<x;_+=.62)for(let y of[1,-1]){let A=(_%Ee+Ee)%Ee;if(s(A)||l(A)||Wt()<(m<0?.18:.55))continue;let M=$t(A+Et(-.2,.2),i(A,y)+y*(t?Et(1.15,2.7):Et(1.7,3.6)));if(ci(M.x,M.z)<(t?.9:1.4))continue;let b=t?M.y-.02:r(M.x,M.z);Math.abs(b-M.y)>3||o.push([M.x,b,M.z,Math.atan2(-y*-M.tz,-y*M.tx)])}let c=n.q==="yuksek"?560:260;for(;o.length>c;)o.splice(Wt()*o.length|0,1);if(!o.length)return;let f=m=>{let x=[],_=(b,w)=>{let C=b.attributes.position.count,E=new Float32Array(C*3);for(let L=0;L<C;L++)E.set(w,L*3);b.setAttribute("color",new De(E,3)),b.deleteAttribute("uv"),x.push(b.index?b.toNonIndexed():b)},y=[.045,.055,.085],A=[.5,.31,.21],M=[1,1,1];for(let b of[-.09,.09])_(new Te(.075,.06,.86,6).translate(b,.43,0),y);_(new Te(.2,.155,.6,8).scale(1,1,.62).translate(0,1.14,0),M),_(new mn(.112,8,6).scale(.92,1.15,1).translate(0,1.6,0),A),_(new mn(.12,8,5,0,6.3,0,1.5).translate(0,1.63,-.015),m?[.03,.022,.016]:[.12,.07,.035]);for(let b of[-1,1]){let w=m===2||m===1&&b>0,C=new Te(.045,.04,.58,5).translate(0,-.29,0);C.rotateX(w?-2.75:-.12),C.rotateZ(b*(w?-.28:.12)),C.translate(b*.22,1.38,0),_(C,w?A:M)}return gr(x)},u={value:0},d=n.S({vc:1,r:.9});d.onBeforeCompile=m=>{m.uniforms.uT=u,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3;transformed.y+=max(0.,sin(uT*(5.+fract(ph)*3.)+ph))*.13*step(.45,fract(ph*.37));transformed.x+=sin(uT*2.1+ph)*.03*position.y;`)},d.customProgramCacheKey=()=>"seyirci",a.push(m=>u.value=m);let p=["#b23a2e","#2f5d8a","#e2ddd2","#2b2d31","#d0a13a","#4a7a52","#8b8f94","#7a3f5e","#c96f33","#dfe5ea"],v=new Ut,g=new ke;for(let m of[0,1,2]){let x=o.filter((y,A)=>A%3===m);if(!x.length)continue;let _=new Ai(f(m),d,x.length);x.forEach((y,A)=>{g.position.set(y[0],y[1],y[2]),g.rotation.set(0,y[3]+Et(-.5,.5),0),g.scale.setScalar(Et(.9,1.08)),g.updateMatrix(),_.setMatrixAt(A,g.matrix),_.setColorAt(A,v.set(p[Wt()*p.length|0]).multiplyScalar(Et(.75,1.05)))}),_.castShadow=n.q==="yuksek",_.receiveShadow=!0,_.computeBoundingSphere(),e.add(_)}}function Jh(n,t,e=1){let{S:i,t:s,scene:r}=n;if(!t.length)return;let a=[],l=[];{let p=new Te(.07,.17,3.6,7);p.translate(0,1.8,0),a.push(p);for(let v=0;v<4;v++){let g=new Te(.03,.07,1.9,5);g.translate(0,.95,0),g.rotateZ(.55),g.rotateY(v*1.7),g.translate(0,2.9,0),a.push(g)}for(let v=0;v<17;v++){let g=v*2.4,m=v/16,x=3.1+m*3.3,_=1.65*Math.sin(Math.min(1,.28+m*.8)*Math.PI)**.8*(v%3?1:.35),y=2.5+Wt()*.9,A=new Be(y,y);A.rotateZ(Wt()*6),A.rotateX(Et(-.9,.5)),A.rotateY(g+Et(-.6,.6));let M=Math.cos(g)*_,b=Math.sin(g)*_;A.translate(M,x,b);let w=A.attributes.normal,C=A.attributes.position;for(let E=0;E<4;E++){let L=new V(C.getX(E),C.getY(E)-4.2,C.getZ(E)).normalize();w.setXYZ(E,L.x,L.y*.8+.3,L.z)}l.push(A)}}let o=i({map:s.yaprak,at:.45,side:_e,r:.85}),h=(p,v,g)=>{let m=new Ai(gr(p.map(x=>x.index?x.toNonIndexed():x)),v,t.length);return m.castShadow=g&&n.q!=="orta",m.receiveShadow=!0,m.frustumCulled=!1,r.add(m),m},c=h(a,i({color:"#5b4a3a"}),!0),f=h(l,o,!0),u=new ke,d=new Ut;t.forEach((p,v)=>{u.position.set(p[0],p[1],p[2]),u.rotation.set(0,Wt()*6.3,0),u.scale.setScalar(Et(.8,1.3)*e*(p[3]||1)),u.updateMatrix(),c.setMatrixAt(v,u.matrix),f.setMatrixAt(v,u.matrix),d.setHSL(Et(.14,.24),Et(.25,.5),Et(.75,.95)).multiplyScalar(1.2),f.setColorAt(v,d)})}function Zh(n){let t=[[],[],[],[],[],[]],e=[],i=[],s=[],r=[],a=[["#ffffff","#e6d2c4","#d9c0b2"],["#ffffff","#efe6d6","#ddd6c9"],["#ffffff","#cfd8dc","#e2d8c8"],["#ffffff","#e5ddd0","#cfd0cf"],["#ffffff","#f0d7b4","#e8c9b4","#d7dcc8","#f3e6cf"],["#ffffff","#d8d2c4","#c4ccd0"]],l=new Ut,o=(f,u,d,p,v,g,m,x,_,y,A)=>{let M=Math.hypot(d[0]-u[0],d[1]-u[1]),b=[(d[1]-u[1])/M,0,-(d[0]-u[0])/M],w=Math.max(1,Math.round(M/g*8))/8,C=(v-p)/m,E=[];for(let I=0;I<4;I++)E.push(-b[0],0,-b[2]);let L=[];for(let I of[A,A,1,1])L.push(y.r*I,y.g*I,y.b*I);f.push(Fn([u[0],p,u[1],d[0],p,d[1],d[0],v,d[1],u[0],v,u[1]],[x,_,x+w,_,x+w,_+C,x,_+C],L,[0,1,2,0,2,3],E))};return{put:(f,u,d,p,v,g,m,x={})=>{let _=x.y===void 0?n.H(f,u):x.y,y=Math.cos(g),A=Math.sin(g),M=(R,N)=>[f+R*y+N*A,u-R*A+N*y],b=[M(-d/2,p/2),M(d/2,p/2),M(d/2,-p/2),M(-d/2,-p/2)],w=a[m];l.set(w[Wt()*w.length|0]).multiplyScalar(Et(.86,1.05));let C=x.shop?4.6:0,E=(Wt()*8|0)/8,L=(Wt()*8|0)/8;v=m===5?v:Math.max(1,Math.round((v-C)/3.2))*3.2+C;for(let R=0;R<4;R++){let N=b[R],B=b[(R+1)%4];if(x.shop){o(e,N,B,_-3,_+C,48,C+3,E,-3/(C+3)*1.65,new Ut(1,1,1),.9);let W=e[e.length-1],D=W.attributes.uv,H=Math.hypot(B[0]-N[0],B[1]-N[1]),G=Math.max(1,Math.round(H/6))/8,q=-3/C;D.setXY(0,E,q),D.setXY(1,E+G,q),D.setXY(2,E+G,.995),D.setXY(3,E,.995)}o(t[m],N,B,_+C-(x.shop?0:3),_+v,25.6,25.6,E,L-(x.shop?0:3/25.6),l,x.shop?.85:.6)}let I=(R,N,B,W,D)=>{let H=new We(R,N,B);H.rotateY(g),H.translate(f,W,u),D.push(H)};if(x.roof){let R=new Dn(.7071,1,4);return R.rotateY(Math.PI/4),R.scale(d+1.2,x.roof,p+1.2),R.rotateY(g),R.translate(f,_+v+x.roof/2,u),s.push(R),_+v}if(I(d+.7,.55,p+.7,_+v-.1,i),x.shop&&I(d+.5,.35,p+.5,_+C,i),I(d-.3,.2,p-.3,_+v+.1,r),x.rich){I(d+.08,.9,.3,_+v+.5,[]);for(let[R,N,B,W]of[[0,p/2-.15,d,.3],[0,-p/2+.15,d,.3],[d/2-.15,0,.3,p],[-d/2+.15,0,.3,p]]){let D=M(R,N),H=new We(B,1,W);H.rotateY(g),H.translate(D[0],_+v+.6,D[1]),i.push(H)}for(let R=0;R<3;R++){let N=M(Et(-d*.3,d*.3),Et(-p*.3,p*.3)),B=new We(Et(1.5,4),Et(1.2,3),Et(1.5,3.5));B.rotateY(g),B.translate(N[0],_+v+1.2,N[1]),r.push(B)}}return _+v},flush:()=>{let{mesh:f,M:u,S:d,t:p}=n;if(t.forEach((v,g)=>f(v,u.facade("c"+g))),e.length){let v=n.std?u.facade("dukkan"):d({map:p.dukkan});n.std&&(v.normalMap=u.hi?p.dukkan_n:null),f(e,v)}f(i,d({map:p.beton,color:"#cfc6b6",r:.85})),f(r,d({color:"#77767a",r:.8})),f(s,d({color:"#a4583c",r:.85}))}}}function mv(n){let{side:t,inTun:e,H:i,mesh:s,S:r,adT:a,adUV:l,addBox:o}=n,{put:h,flush:c}=Zh(n),f=[],u=(g,m,x,_,y)=>{let A=Math.cos(y),M=Math.sin(y);for(let[w,C]of[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]){let E=w*x/2,L=C*_/2;if(ci(g+E*A+L*M,m-E*M+L*A)<6)return!0}let b=Math.min(x,_)/2;return f.some(w=>{let C=Math.hypot(w[0]-g,w[1]-m);return C<(w[2]+Math.min(x,_))*.52||C<(Math.max(x,_)+w[3])*.36})};for(let g of[1,-1]){let m=6;for(;m<Ee-6;){let x=Et(15,30),_=Et(14,22),y=m+x/2;if(Ht.tunnel&&y>Ht.tunnel[0]-4-x/2&&y<Ht.tunnel[1]+4+x/2){m+=8;continue}let A=zi[je(y)],M=$t(y,t(y,g)+g*(6.9+_/2));if(u(M.x,M.z,x*.96,_,M.h+Math.PI/2*0))m+=9;else{let b=Wt()<.2?Et(34,62):Et(15,32),w=b>33?Wt()<.6?2:3:[0,1,0,1,3,4][Wt()*6|0],C=h(M.x,M.z,x-.6,_,b,M.h+Math.PI/2,w,{shop:1,rich:1});if(f.push([M.x,M.z,Math.min(x,_),Math.max(x,_)]),Wt()<.13&&b<30){let E=l(new Be(10,5),Wt()*8|0),L=$t(y,t(y,g)+g*6.6);E.rotateY(M.h+(g>0?1:-1)*Math.PI/2),E.translate(L.x,i(M.x,M.z)+11,L.z),n.bill=n.bill||[],n.bill.push(E)}m+=x+Et(0,1.4)}}}for(let g=-690;g<=640;g+=30)for(let m=-540;m<=620;m+=30){let x=g+Et(-6,6),_=m+Et(-6,6),y=Et(17,27),A=Et(17,27),M=ci(x,_);if(u(x,_,y,A,0)||Wt()<.06)continue;let b=M<90?Et(16,40):Et(24,78)*(Wt()<.15?1.6:1);h(x,_,y,A,b,0,b>48?Wt()<.7?2:3:Wt()*5|0,{rich:M<90}),f.push([x,_,Math.min(y,A),Math.max(y,A)])}for(let g=0;g<70;g++){let m=g/70*6.283+Et(-.03,.03),x=Et(800,1080);h(Math.cos(m)*x*1.05,Math.sin(m)*x+30,Et(36,64),Et(36,64),Et(60,190),Et(0,1.5),Wt()<.6?2:3,{y:-2})}c(),n.bill&&s(n.bill,r({map:a,side:_e,r:.55}));let d=[];for(let g=9;g<Ee;g+=13.5)for(let m of[1,-1]){if(e(g)||Wt()<.25)continue;let x=$t(g+Et(-2,2),t(g,m)+m*2.6);ci(x.x,x.z)>1.9&&d.push([x.x,x.y-.05,x.z,.92])}Jh(n,d);for(let g=16;g<Ee;g+=7.2)for(let m of[1,-1]){if(n.q==="dusuk"||e(g)||Wt()<.45||Math.abs(zi[je(g)])>.02)continue;let x=$t(g,t(g,m)+m*4.85);ci(x.x,x.z)<3.7||n.parked.push([x.x,x.y-.02,x.z,x.h+(m>0?0:Math.PI),Wt()*8|0,Wt()*6|0])}let p=[],v=[];for(let g=24;g<Ee;g+=31)for(let m of[1,-1]){if(e(g))continue;let x=$t(g,t(g,m)+m*1.9);if(!(ci(x.x,x.z)<1.4))if(Wt()<.5){let _=new Te(.27,.24,.9,10);_.translate(x.x,x.y+.45,x.z),p.push(_)}else o(v,.45,.07,1.7,x.x,x.y+.46,x.z,x.h),o(p,.4,.44,.07,x.x+x.tx*.7,x.y+.22,x.z+x.tz*.7,x.h),o(p,.4,.44,.07,x.x-x.tx*.7,x.y+.22,x.z-x.tz*.7,x.h)}s(p,r({color:"#3a4442",r:.6,m:.4}),1),s(v,r({color:"#7a5a3c"}),1)}function gv(n){let{mesh:t,S:e,H:i,side:s,t:r,ticks:a,scene:l,addBox:o,th:h,reds:c,adT:f,adUV:u}=n,{put:d,flush:p}=Zh(n),v=D=>Ht.bridges.some(H=>D>H[0]-6&&D<H[1]+6),g=new V(...h.sun[0]).normalize(),m=new Se({uniforms:{t:{value:0},sd:{value:g},sk:{value:l.children[0].material.uniforms.t.value},fc:{value:new Ut(h.fog)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t;uniform vec3 sd,fc;uniform sampler2D sk;varying vec3 w;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float wv(vec2 p){float a=0.,k=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){a+=k*ns(p+t*vec2(.35,.22)*(1.+float(i)*.4));p=r*p*1.9;k*=.52;}return a;}
  vec3 sky(vec3 n){return textureLod(sk,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,.005,1.))/3.14159265+.5),0.).rgb;}
  void main(){vec3 v=normalize(w-cameraPosition);float d=length(w-cameraPosition);float e=.6;vec2 p=w.xz*.21;float a=wv(p),b=wv(p+vec2(e*.21,0.)),c=wv(p+vec2(0.,e*.21));float s=1.5*exp(-d*.0022)+.22;vec3 n=normalize(vec3((a-b)*s,1.*e*.5,(a-c)*s));vec3 r=reflect(v,n);r.y=abs(r.y);float f=.02+.98*pow(1.-max(dot(-v,n),0.),5.);vec3 deep=mix(vec3(.008,.06,.095),vec3(.015,.16,.19),smoothstep(.35,.75,a));vec3 col=mix(deep,sky(r),f);col+=vec3(1.,.93,.8)*pow(max(dot(r,sd),0.),420.)*9.;float fo=smoothstep(.72,.86,a+.1*ns(w.xz*1.4));col=mix(col,vec3(.8),fo*.4*exp(-d*.004));col=mix(col,fc,1.-exp(-d*d*.00000055));gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),x=new se(new Be(4200,4200),m);x.rotation.x=-Math.PI/2,x.position.y=-2.4,l.add(x),a.push(D=>{m.uniforms.t.value=D});let _=[],y=[];{let D=0;for(let G=0;G<7;G++){let q=new Te(.13-.006*G,.155-.006*G,1.25,9);q.rotateZ(-.03*G),q.translate(D,G*1.2+.6,0),D+=.035*G,_.push(q)}let H=[D,8.35];for(let G=0;G<17;G++){let q=G*2.4,ct=.55-.075*(G*.75),pt=[],St=[],Z=[],xt=6;for(let ht=0;ht<=xt;ht++){let U=ht/xt,Q=U*3.7,X=Math.sin(ct)*Q-U*U*2*(1+G*.03),O=.72;for(let rt of[-1,0,1])pt.push(H[0]+Math.cos(q)*Q*Math.cos(ct)-Math.sin(q)*O*rt,H[1]+X-Math.abs(rt)*.22,Math.sin(q)*Q*Math.cos(ct)+Math.cos(q)*O*rt),St.push(U*.985+.01,.5+rt*.49);if(ht<xt)for(let rt of[0,1]){let ot=ht*3+rt;Z.push(ot,ot+1,ot+3,ot+1,ot+4,ot+3)}}let gt=Fn(pt,St,null,Z);gt.computeVertexNormals();let Ct=gt.attributes.normal;for(let ht=0;ht<Ct.count;ht++)Ct.setY(ht,Math.abs(Ct.getY(ht))+.4);y.push(gt)}}let A=[];for(let D=12;D<Ee&&A.length<230;D+=Et(6,13)){if(v(D))continue;let H=Wt()<.6?-1:1,G=$t(D,s(D,H)+H*Et(2.6,9));if(ci(G.x,G.z)<2)continue;let q=i(G.x,G.z);q<-.5||A.push([G.x,q-.1,G.z])}let M=(D,H)=>{let G=new Ai(gr(D.map(q=>q.index?q.toNonIndexed():q)),H,A.length);return G.castShadow=n.q!=="orta",G.receiveShadow=!0,G.frustumCulled=!1,l.add(G),G},b=M(_,e({color:"#8d7a62",r:.95})),w=M(y,e({map:r.palmiye,at:.4,side:_e,r:.7})),C=new ke;A.forEach((D,H)=>{C.position.set(...D),C.rotation.set(Et(-.07,.07),Wt()*6.3,Et(-.07,.07)),C.scale.setScalar(Et(.8,1.25)),C.updateMatrix(),b.setMatrixAt(H,C.matrix),w.setMatrixAt(H,C.matrix)});let E=[];for(let D=0;D<5200&&E.length<430;D++){let H=Wt()*Ee;if(v(H))continue;let G=$t(H,L(H)+Et(3,85)),q=i(G.x,G.z);ci(G.x,G.z)<3.2||q<1.5||q>58||E.push([G.x,q-1.2,G.z,Et(.55,1.15)])}function L(D){return s(D,1)}Jh(n,E,.95);let I=[],R=0;for(let D=0;D<4200&&R<165;D++){let H=Wt()*Ee;if(v(H))continue;let G=$t(H,s(H,1)+Et(13,88)),q=Et(8,14),ct=Et(8,12);if(ci(G.x,G.z)<11||I.some(St=>Math.hypot(St[0]-G.x,St[1]-G.z)<13))continue;let pt=i(G.x,G.z);pt>50||(R++,I.push([G.x,G.z]),d(G.x,G.z,q,ct,Wt()<.6?6.4:9.6,G.h+Math.PI/2+Et(-.2,.2),4,Wt()<.72?{y:pt-1.2,roof:Et(1.8,2.8)}:{y:pt-1.2,rich:1}))}p();let N=[],B=[],W=[];for(let D of Ht.bridges){for(let q=D[0]+10;q<D[1];q+=34){let ct=$t(q,0),pt=Pe[je(q)];o(N,pt*1.7,1.6,2.6,ct.x,ct.y-1.5,ct.z,ct.h,5);for(let St of[-.55,.55]){let Z=$t(q,St*pt);o(N,2.2,Z.y+11,2.2,Z.x,(Z.y-11)/2-1.6,Z.z,Z.h,5)}}let H=D[0]+(D[1]-D[0])*.24,G=D[0]+(D[1]-D[0])*.76;for(let q of[H,G]){for(let pt of[-1,1]){let St=$t(q,pt*(Pe[je(q)]+1.9));o(B,1.5,41,2,St.x,St.y+9,St.z,St.h),c.push([St.x,St.y+30,St.z])}let ct=$t(q,0);for(let pt of[11.5,27])o(B,Pe[je(q)]*2+4.6,1.5,1.5,ct.x,ct.y+pt,ct.z,ct.h)}for(let q of[-1,1])for(let ct=D[0];ct<D[1];ct+=6){let pt=O=>O<H?1.5+27.5*Math.pow(Math.max(0,O-D[0])/(H-D[0]),1.4):O>G?1.5+27.5*Math.pow(Math.max(0,D[1]-O)/(D[1]-G),1.4):4+25*Math.pow(Math.abs(O-(H+G)/2)/((G-H)/2),2),St=$t(ct,q*(Pe[je(ct)]+1.9)),Z=$t(ct+6,q*(Pe[je(ct+6)]+1.9)),xt=St.y+pt(ct),gt=Z.y+pt(ct+6),Ct=Z.x-St.x,ht=gt-xt,U=Z.z-St.z,Q=Math.hypot(Ct,ht,U),X=new Te(.16,.16,Q,7);X.rotateX(Math.PI/2),X.rotateX(-Math.asin(ht/Q)),X.rotateY(Math.atan2(Ct,U)),X.translate((St.x+Z.x)/2,(xt+gt)/2,(St.z+Z.z)/2),W.push(X),o(W,.07,pt(ct)-1,.07,St.x,St.y+pt(ct)/2+.5,St.z)}}t(N,e({map:r.beton,color:"#c7bfb2"})),t(B,e({color:"#8a4a3c",r:.55,m:.25})),t(W,e({color:"#7d5247",r:.5,m:.4}));{let G=[],q=[],ct=new Te(2.3,3.6,30,24);ct.translate(-640,13,-330),G.push(ct);for(let gt of[7,18]){let Ct=new Te(3.4-gt*.043,3.52-gt*.043,4.2,24);Ct.translate(-640,gt,-330),q.push(Ct)}let pt=new Dn(2.8,3,20);pt.translate(-640,32.4,-330),q.push(pt),t(G,e({color:"#efeae0"})),t(q,e({color:"#a5382b"}));let St=[];for(let gt=0;gt<34;gt++){let Ct=Wt()*Ee,ht=gt<6?{x:-640+Et(-14,14),z:-330+Et(-10,10)}:$t(Ct,-(zn(je(Ct),-1)+Et(26,60))),U=new Hr(Et(3,9),2),Q=U.attributes.position;for(let X=0;X<Q.count;X++){let O=1+.45*(Math.sin(Q.getX(X)*1.3+gt)*Math.cos(Q.getZ(X)*1.1+Q.getY(X)*.9));Q.setXYZ(X,Q.getX(X)*O,Q.getY(X)*O*.6,Q.getZ(X)*O)}U.computeVertexNormals(),U.translate(ht.x,-2.6,ht.z),!(ci(ht.x,ht.z)<14)&&St.push(U)}t(St,e({map:r.kaya,color:"#b9aa98"}));let Z=[],xt=[];for(let[gt,Ct]of[[-120,-400],[90,-440],[-330,-420],[560,-120],[600,120],[-690,60],[330,-410],[-560,-370]]){let ht=Fn([gt,1,Ct,gt,13,Ct,gt+5,2,Ct+1.5,gt-.3,1.5,Ct,gt-.3,10,Ct,gt-4,1.8,Ct-.8],null,null,[0,1,2,3,5,4]);ht.computeVertexNormals(),Z.push(ht);let U=new Te(1.1,.3,8,8);U.rotateZ(Math.PI/2),U.scale(1,.8,1),U.translate(gt+.5,-1.7,Ct),xt.push(U)}t(Z,e({color:"#f2ede2",side:_e})),t(xt,e({color:"#e4e4e0",r:.4}))}for(let D=70;D<Ee;D+=9){if(v(D)||Wt()<.8)continue;let H=$t(D,s(D,1)+3.1);ci(H.x,H.z)<2.4||n.parked.push([H.x,i(H.x,H.z)+.25,H.z,H.h,Wt()*8|0,Wt()*6|0])}}var Bl=[];function bv(n){let{mesh:t,S:e,H:i,side:s,t:r,scene:a,addBox:l,lamps:o,reds:h,M:c,std:f}=n,{put:u,flush:d}=Zh(n),p=[],v=(C,E,L)=>ci(C,E)>L&&!p.some(I=>Math.hypot(I[0]-C,I[1]-E)<I[2]+L*.8),g=[],m=[],x=[],_=[],y=[],A=[];for(let C=0;C<2600&&p.length<74;C++){let E=Et(-660,540),L=Et(-490,580),I=Et(30,64),R=Et(24,42),N=Et(11,22),B=Math.hypot(I,R)/2;if(!v(E,L,B+3.5))continue;p.push([E,L,B]);let W=Wt()<.25,D=i(E,L);if(u(E,L,I,R,N,0,W?0:5,{rich:1}),!W&&Wt()<.55){let H=Math.floor(I/8);for(let G=0;G<H;G++){let q=-I/2+G*I/H,ct=q+I/H;g.push(Fn([q,N,-R/2,ct,N,-R/2,q,N+3.6,-R/2,q,N,R/2,ct,N,R/2,q,N+3.6,R/2].map((pt,St)=>pt+[E,D,L][St%3]),null,null,[0,2,1,3,4,5,2,5,1,1,5,4,0,3,2,2,3,5]))}}if(Wt()<.34){let H=E+Et(-I*.3,I*.3),G=L+Et(-R*.3,R*.3),q=Et(36,64),ct=new Te(1.5,2.6,q,20,1),pt=ct.attributes.uv;for(let St=0;St<pt.count;St++)pt.setXY(St,pt.getX(St)*3,pt.getY(St)*q/6);ct.translate(H,q/2,G),m.push(ct);for(let St of[.965,.86]){let Z=new Te(1.62+(1-St)*1.1,1.68+(1-St)*1.1,2.2,20,1,!0);Z.translate(H,q*St,G),x.push(Z)}h.push([H,q+1.2,G]),Bl.push([H,q,G])}}d();for(let C=0;C<900&&_.length<54;C++){let E=Et(-560,440),L=Et(-400,480),I=Et(4.5,9);if(!v(E,L,I+3.5))continue;p.push([E,L,I]);let R=i(E,L);if(Wt()<.3){let N=new mn(I,26,18);N.translate(E,R+I+2.4,L),_.push(N);for(let B=0;B<7;B++){let W=B/7*6.283,D=new Te(.22,.22,I+2,7);D.translate(E+Math.cos(W)*I*.86,R+I/2,L+Math.sin(W)*I*.86),A.push(D)}}else{let N=Et(8,15),B=new Te(I,I,N,30);B.translate(E,R+N/2-.5,L),_.push(B);let W=new Dn(I*1.01,I*.22,30);W.translate(E,R+N-.5+I*.11,L),_.push(W)}}t(g.map(C=>(C=C.toNonIndexed(),C.computeVertexNormals(),C)),e({color:"#7b7f80",r:.6,m:.35,side:_e})),t(m,e({map:r.beton,color:"#b4a79a"})),t(x,e({color:"#9c3b2e",side:_e})),t(_,e({color:"#b9b8b0",r:.48,m:.35}));let M=[[],[],[],[],[]];for(let C=10;C<Ee;C+=8.3){let E=Math.floor(C/84)%2?1:-1;if(Math.floor(C/42)%4===3)continue;let L=$t(C,s(C,E)+E*3.4);if(ci(L.x,L.z)<2)continue;let I=1+(Wt()*3|0);for(let R=0;R<I;R++){let N=new We(2.7,2.65,7.7);N.rotateY(L.h+Et(-.012,.012)),N.translate(L.x,L.y+1.3+R*2.68,L.z),M[Wt()*5|0].push(N)}}M.forEach((C,E)=>t(C,Wd(e,E)));for(let C of[60,430,740,1010,1330,1560,1860,2040]){let E=je(C),L=zn(E,1)+2,I=zn(E,-1)+2,R=$t(C,(L-I)/2),N=L+I;[[.34,7.4],[.24,8.1],[.42,8.9]].forEach(([B,W],D)=>{let H=new Te(B,B,N+9,12);H.rotateZ(Math.PI/2),H.rotateY(R.h),H.translate(R.x+R.tx*(D-1)*.9,R.y+W,R.z+R.tz*(D-1)*.9),y.push(H)});for(let B of[L,-I])for(let W of[-.8,.8]){let D=$t(C+W,B);l(A,.28,10,.28,D.x,D.y+4.4,D.z,R.h)}for(let B of[6.95,8.4])for(let W of[-.8,.8]){let D=$t(C+W,(L-I)/2);l(A,N,.24,.2,D.x,R.y+B,D.z,R.h)}}let b=[];for(let C of[250,1230,1800]){let E=je(C),L=zn(E,1)+7,I=zn(E,-1)+7,R=$t(C,(L-I)/2);for(let B of[L,-I])for(let W of[-5,5]){let D=$t(C+W,B);l(b,.9,26,.9,D.x,D.y+11,D.z,R.h)}for(let B of[-5,5]){let W=$t(C+B,(L-I)/2);l(b,L+I+24,1.8,1,W.x,R.y+24.6,W.z,R.h);for(let D=-6;D<=6;D++){let H=$t(C+B,(L-I)/2+D*(L+I)/13);l(b,.2,1.6,.2,H.x,R.y+26.2,H.z,R.h)}l(b,L+I+24,.2,.2,W.x,R.y+27,W.z,R.h)}let N=$t(C,3);l(A,4,2.4,7,N.x,R.y+22.6,N.z,R.h),l(A,.1,9,.1,N.x,R.y+16.5,N.z),h.push([R.x,R.y+28,R.z])}t(y,e({color:"#a59d8b",r:.42,m:.6})),t(A,e({color:"#5e6466",r:.55,m:.5})),t(b,e({color:"#b8842a",r:.6,m:.2}));let w=[];for(let C=0;C<900&&w.length<90;C++){let E=Et(-560,440),L=Et(-400,480);ci(E,L)>9&&!p.some(I=>Math.hypot(I[0]-E,I[1]-L)<I[2]+2)&&w.push([E,i(E,L)-.1,L,Et(.8,1.4)])}Jh(n,w)}var xa=[],qd=(n,t,e)=>{if(!n)return null;let i=new Fe;if(i.setAttribute("position",new De(n.p,3)),i.setAttribute("normal",new De(n.n,3)),i.setIndex(new De(n.i,1)),t==="glass"){let s=e?n.c.slice():n.c;if(e)for(let r=3;r<s.length;r+=4)s[r]=Math.max(s[r],s[r-3]>.1&&s[r-2]<.05?.6:.9);i.setAttribute("color",new De(s,4))}else if(t!=="paint"){let s=n.p.length/3,r=new Float32Array(s*3);for(let a=0;a<s;a++)r.set(n.c.subarray(a*4,a*4+3),a*3);i.setAttribute("color",new De(r,3)),i.setAttribute("rm",new De(n.r,4,!0))}return i},$h=[-1,5,1,8];function Gl(n){typeof n=="string"&&(n=ri.findIndex(u=>u.id===n));let t=!!hi.car.m[n].paint[0];if(xa[n]&&xa[n].has0===t)return xa[n];let e=hi.car.m[n],i=hi.car.meta[n],s=xa[n],r={i:n,has0:t,lod:[],wh:[]};for(let u of[0,1,2]){if(s&&s.lod[u]&&!(u===0&&t)){r.lod[u]=s.lod[u],r.wh[u]=s.wh[u];continue}let d=u===0&&!t?1:u,p={};for(let g of["paint","det","int","hl","tl","glass","sw"]){let m=qd(e[g]&&e[g][d],g,d);m&&(p[g]=m)}r.lod[u]=p;let v=e.w0[d];r.wh[u]=qd(v,"det",d)}let a=u=>i.w.find(d=>d[0]===u),l=a("Wheel_FL"),o=a("Wheel_RL"),h=i.bb[0],c=i.bb[1];r.wb=[l[3],o[3]],r.tr=[l[1],o[1]],r.wr=l[2],r.wrr=o[2],r.top=c[1],r.len=c[2]-h[2],r.zf=c[2],r.zb=h[2],r.wd=Math.min(1.02,c[0]-.06);let f=i.sw.t;return r.sw=i.sw,r.hood=[0,i.hy+.25,l[3]-.35],r.eye=[f[0],f[1]+.33,f[2]-.56],r.front=[0,.55,c[2]+.12],r.hl=i.hl,r.tl=i.tl,r.ex=i.ex||[.45,.3,h[2]+.1],r.exc=Math.abs(r.ex[0])<.12,r.back=[h[2],i.tl[1]],r.fr=[i.hl[2],i.hl[1]],xa[n]=r}var xv=`uniform vec4 uI[6];uniform float uD;varying float vC;
float dh(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,17.7)))*43758.5);}
float dn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z);}
void ezik(inout vec3 p,inout vec3 n){vC=0.;if(uI[0].w+uI[1].w+uI[2].w+uI[3].w+uI[4].w+uI[5].w<.004)return;vec3 q=p,b=vec3(0.);float t=0.;for(int i=0;i<6;i++){vec4 I=uI[i];if(I.w<.004)continue;float k=smoothstep(1.15,.05,distance(q*vec3(1.,1.15,1.),I.xyz*vec3(1.,1.15,1.)))*I.w;if(k<=0.)continue;b+=normalize(vec3(0.,.55,I.z*.45)-I.xyz)*k;t+=k;}
 if(t<=0.)return;vec3 w=vec3(dn(q*6.3),dn(q*6.3+31.),dn(q*6.3+77.))-.5;p+=b*(.95+dn(q*4.7)*.8)+w*t*.55;n=normalize(n+w*min(1.,t*4.2)*1.7);vC=min(1.,t*3.2);}
`,Qh=(n,t="")=>n.replace("#include <common>",`#include <common>
`+xv+t).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 dP=position;ezik(dP,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=dP;"),Xd=()=>({uI:{value:[...Array(6)].map(()=>new Ae(0,0,0,0))},uD:{value:0},uB:{value:0}}),Kd=`float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`;function tu(n,t,e,i=Xd()){let s={uK:{value:e||0},uC:{value:new Ut},uH:{value:0},uT:{value:0},...i},r=new Ut(t),a=r.r*.3+r.g*.6+r.b*.1;s.uC.value.set(a>.3?"#14161b":"#dfe2e6");let l={color:r},o=n==="yuksek"?new Wr({...l,roughness:.42,metalness:.55,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1}):n==="orta"?new Si({...l,roughness:.22,metalness:.42,envMapIntensity:1.08}):new Ii(l);return o.onBeforeCompile=h=>{Object.assign(h.uniforms,s),h.vertexShader=Qh(h.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),h.fragmentShader="varying vec3 vP;varying float vC;uniform float uK,uD,uH,uT,uB;uniform vec3 uC;"+Kd+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float k=0.;float ax=abs(vP.x);if(uK>.5&&uK<1.5)k=step(.1,ax)*step(ax,.3);else if(uK<2.5&&uK>1.5)k=step(vP.y,.6);else if(uK<3.5&&uK>2.5)k=step(.0,sin((vP.z*1.+vP.y*1.6)*3.4))*step(vP.z,.6)*step(-1.7,vP.z);else if(uK<4.5&&uK>3.5){vec2 h=vec2(vP.z,vP.y+vP.x*.8)*7.;h.x+=.5*mod(floor(h.y),2.);vec2 f=abs(fract(h)-.5);k=step(max(f.x,f.y),.36)*smoothstep(.9,-1.2,vP.z);}else if(uK>4.5)k=step(.52,nn(vec2(vP.z*2.2+vP.x,vP.y*9.+vP.z*4.)))*step(vP.z,1.1);
  diffuseColor.rgb=mix(diffuseColor.rgb,uC,k);
  float sx=nn(vec2(vP.z*3.,vP.y*46.+vP.x*9.)),sy=nn(vP.zy*13.+vP.x*7.);float dmg=smoothstep(.72,1.02,sx*.5+sy*.42+vC*.4-(1.-uD)*.36)*step(.02,uD+vC)*.72;
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.2,.2,.205),vec3(.085,.08,.078),sy),dmg);float is=clamp(uB*1.25-nn(vP.zx*2.3+vP.y)*.35,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.011,.01),is);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.62,max(dmg,is));`).replace("#include <clearcoat_pars_fragment>","#include <clearcoat_pars_fragment>").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat*=1.-max(dmg,is);
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.35,.6,.8)*uH*(smoothstep(.16,0.,abs(vP.z-3.+uT*6.))*1.5+.05);`)},o.customProgramCacheKey=()=>"boya4"+n,o.u=s,o}function va(n,t,e={}){let i=n==="dusuk",s=i?new Ii({vertexColors:!0}):new Si({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:e.env||1});return s.onBeforeCompile=r=>{t&&(Object.assign(r.uniforms,t),r.vertexShader=Qh(r.vertexShader)),r.vertexShader=`attribute vec4 rm;varying vec2 vR;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=rm.xy;`).replace("vec3 transformed=dP;","vec3 transformed=dP;vR=rm.xy;"),r.fragmentShader=`varying vec2 vR;uniform float uB;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vR.x,.85,__B);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vR.y*(1.-__B);").replace("#include <color_fragment>",`#include <color_fragment>
`+(i?"diffuseColor.rgb*=1.-vR.y*.35;":"")+"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.012,.011),__B);").replace(/__B/g,t?"uB*.92":"0.")},s.customProgramCacheKey=()=>"det4"+n+(t?1:0),s}function eu(n,t){let e=n==="dusuk",i=e?new Ii({vertexColors:!0,transparent:!0}):new Si({vertexColors:!0,roughness:.03,metalness:0,transparent:!0,envMapIntensity:n==="yuksek"?1.25:1.1,premultipliedAlpha:!0,side:Di});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=Qh(s.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),s.fragmentShader="varying vec3 vP;uniform float uD,uB;"+Kd+`float cat(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(hh(i+g),hh(i+g+7.));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float cr=0.;if(uD>.3){float w=smoothstep(.3,1.,uD);cr=(1.-smoothstep(.015,.07,cat(vP.zy*vec2(4.,6.)+vP.x*3.)))*step(nn(vP.zy*1.7+vP.x),.25+w*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.6,.62),cr*.8);diffuseColor.a=max(diffuseColor.a,cr*.75);}diffuseColor.rgb*=1.-uB*.8;`).replace("#include <opaque_fragment>",e?"#include <opaque_fragment>":"gl_FragColor=vec4(totalDiffuse*diffuseColor.a+totalSpecular,min(1.,diffuseColor.a+dot(totalSpecular,vec3(.33))));").replace("#include <premultiplied_alpha_fragment>",e?"#include <premultiplied_alpha_fragment>":"")},i.customProgramCacheKey=()=>"cam4"+n,i}var iu=(n,t,e)=>{let i=Xd(),s=tu(n,t,e,i);return{dm:i,paint:s,det:va(n,i),glass:eu(n,i)}};function nu(n,t,e,i,s){let r=new oi;for(let[a,l]of[["paint",e.paint],["det",e.det],["int",e.det],["hl",i],["tl",s],["glass",e.glass]]){let o=n.lod[t][a];if(!o)continue;let h=new se(o,l);h.name=a,h.castShadow=a==="paint"||a==="det",h.receiveShadow=a!=="hl"&&a!=="tl",a==="glass"&&(h.renderOrder=3),r.add(h)}if(t===0&&n.lod[0].sw){let a=new oi,l=new se(n.lod[0].sw,e.det);a.position.set(...n.sw.t),a.quaternion.set(...n.sw.r),l.name="sw",a.add(l),a.name="swp",r.add(a),r.userData.sw=l}return r}var ei=(n,t)=>n+Math.random()*(t-n),Ss=(n,t)=>{let e=new pn(new Float32Array(n*t),t);return e.setUsage(vs),e},jd=(n,t)=>{for(let e of n)e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0},Yd=()=>{let n=new ps,t=new Be(1,1);return n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv),n},Vl=class{constructor(t,e){this.n=e,this.L=[];let i=this.g=Yd();this.p=Ss(e,4),this.k=Ss(e,4),this.c=Ss(e,4),this.y=Ss(e,1),i.setAttribute("ip",this.p),i.setAttribute("ik",this.k),i.setAttribute("ic",this.c),i.setAttribute("iy",this.y),this.u={t:{value:hi.tex.patlama},sun:{value:new Ut(1,1,1)},amb:{value:new Ut(.4,.4,.4)},fog:{value:new Ut},fd:{value:0}};let s=new Se({uniforms:this.u,transparent:!0,depthWrite:!1,blending:rr,blendSrc:ar,blendDst:gs,vertexShader:`attribute vec4 ip,ik,ic;attribute float iy;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;uniform float fd;vec2 cell(float f,vec2 q){return (vec2(mod(f,6.),5.-floor(f/6.))+q)/6.;}
void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);vec2 e=mat2(o,s,-s,o)*position.xy*ip.w;m.xy+=e;sf=(ip.y+e.y-iy)/max(.25,ip.w*.2);gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.38,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}
 vec2 q=uv*.984+.008;if(ik.z<0.)q.x=1.-q.x;float f=clamp(ik.x,0.,35.),i=floor(f);w=f-i;a=cell(i,q);b=cell(min(35.,i+1.),q);h=ik.w;c=ic;c.a*=smoothstep(1.2,5.2,-m.z);fg=1.-exp(-fd*fd*m.z*m.z);}`,fragmentShader:`uniform sampler2D t;uniform vec3 sun,amb,fog;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;void main(){vec3 s=mix(texture2D(t,a).rgb,texture2D(t,b).rgb,w);float al=smoothstep(.04,.96,s.r)*c.a*clamp(sf,0.,1.);if(al<.004)discard;
 vec3 q=c.rgb*(amb+sun*s.b*s.b*.8);q=mix(q,fog,fg);float e=s.g*h;vec3 f=vec3(smoothstep(.1,.5,e)*2.9,smoothstep(.24,.86,e)*2.1,smoothstep(.55,1.15,e)*1.5)*(.35+e);gl_FragColor=vec4((q+f)*al,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new se(i,s),this.m.frustumCulled=!1,this.m.renderOrder=18,t.add(this.m)}add(t){this.L.length>=this.n&&this.L.shift();let e={x:0,y:0,z:0,vx:0,vy:0,vz:0,L:1,s0:1,s1:2,f0:0,f1:35,rot:0,vr:0,fl:Math.random()<.5?1:-1,r:.3,g:.3,b:.3,a:1,h:1,dr:0,dl:0,gy:-1e4,...t};e.l=0,this.L.push(e)}update(t){let e=this.p.array,i=this.k.array,s=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.dl>0)return a.dl-=t,!0;if(a.l+=t,a.l>=a.L)return!1;if(a.dr){let h=Math.exp(-a.dr*t);a.vx*=h,a.vy*=h,a.vz*=h}a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.rot+=a.vr*t;let l=a.l/a.L,o=r++*4;return e[o]=a.x,e[o+1]=a.y,e[o+2]=a.z,e[o+3]=a.s0+(a.s1-a.s0)*(1-(1-l)*(1-l)),i[o]=a.f0+(a.f1-a.f0)*l,i[o+1]=a.rot,i[o+2]=a.fl,i[o+3]=a.h,this.y.array[r-1]=a.gy,s[o]=a.r,s[o+1]=a.g,s[o+2]=a.b,s[o+3]=a.a*Math.min(1,a.f0>3?l*9:1)*(l>.62?1-(l-.62)/.38:1),!0}),this.g.instanceCount=r,this.m.visible=r>0,jd([this.p,this.k,this.c,this.y],r)}},Hl=class{constructor(t,e){this.n=e,this.L=[];let i=this.g=Yd();this.a=Ss(e,4),this.b=Ss(e,3),this.c=Ss(e,3),i.setAttribute("ia",this.a),i.setAttribute("ib",this.b),i.setAttribute("ic",this.c);let s=new Se({transparent:!0,depthWrite:!1,blending:Ei,vertexShader:"attribute vec4 ia;attribute vec3 ib,ic;varying vec2 u;varying vec3 c;void main(){vec4 p=viewMatrix*vec4(ia.xyz,1.),q=viewMatrix*vec4(ib,1.);vec2 d=p.xy-q.xy;float l=length(d);d=l>1e-4?d/l:vec2(0.,1.);vec4 m=mix(q,p,uv.y);float w=max(ia.w,-m.z*.0011);m.xy+=vec2(-d.y,d.x)*position.x*w+d*(uv.y-.5)*w;gl_Position=projectionMatrix*m;u=uv;c=ic*(ia.w/w);}",fragmentShader:`varying vec2 u;varying vec3 c;void main(){float a=1.-abs(u.x*2.-1.);gl_FragColor=vec4(c*a*a*(.15+.85*u.y),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new se(i,s),this.m.frustumCulled=!1,this.m.renderOrder=21,t.add(this.m)}add(t,e,i,s,r,a,l,o,h=.035,c=1){this.L.length>=this.n&&this.L.shift(),this.L.push({x:t,y:e,z:i,vx:s,vy:r,vz:a,l:0,L:l,gy:o,w:h,k:c})}burst(t,e,i,s,r,a,l,o=0,h=0,c=.7){for(let f=0;f<s;f++){let u=ei(0,6.283),d=r*Math.pow(Math.random(),.6);this.add(t,e,i,Math.cos(u)*d+o,ei(.1,1)*a,Math.sin(u)*d+h,ei(.3,1)*c,l,ei(.022,.05),ei(.7,1.4))}}update(t){let e=this.a.array,i=this.b.array,s=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.l+=t,a.l>=a.L)return!1;a.vy-=17*t;let l=Math.exp(-.9*t);a.vx*=l,a.vz*=l,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<a.gy+.03&&a.vy<0&&(a.y=a.gy+.03,a.vy*=-.38,a.vx*=.6,a.vz*=.6);let o=a.l/a.L,h=.028,c=r*3,f=r++*4;e[f]=a.x,e[f+1]=a.y,e[f+2]=a.z,e[f+3]=a.w,i[c]=a.x-a.vx*h,i[c+1]=a.y-a.vy*h,i[c+2]=a.z-a.vz*h;let u=a.k*(1-o*o)*3.4;return s[c]=u*1.5,s[c+1]=u*(.95-.72*o),s[c+2]=u*Math.max(0,.55-.95*o),!0}),this.g.instanceCount=r,this.m.visible=r>0,jd([this.a,this.b,this.c],r)}},Wl=class{constructor(t,e,i){this.n=e,this.L=[];let s=new We(1,.09,.7,3,1,2),r=s.attributes.position;for(let a=0;a<r.count;a++){let l=r.getX(a),o=r.getZ(a);r.setY(a,r.getY(a)+Math.sin(l*4+1)*.12+o*o*.35),r.setX(a,l+Math.sin(o*7+l*3)*.16),r.setZ(a,o+Math.sin(l*5)*.13)}s.computeVertexNormals(),this.m=new Ai(s,i,e),this.m.frustumCulled=!1,this.m.count=0,this.m.setColorAt(0,new Ut(1,1,1)),this.m.castShadow=!0,t.add(this.m),this.o=new ke,this.c=new Ut}add(t,e,i,s,r,a,l,o,h,c=4,f=null){if(this.L.length>=this.n){let d=this.L.shift();d.w=null}let u={x:t,y:e,z:i,vx:s,vy:r,vz:a,s:[l*ei(.6,1.4),l*ei(.7,1.5),l*ei(.4,1.1)],r:ei(.8,1.2)*o.r,g:ei(.8,1.2)*o.g,b:ei(.8,1.2)*o.b,rx:ei(0,6),ry:ei(0,6),wx:ei(-14,14),wy:ei(-9,9),l:c*ei(.7,1.1),gy:h,w:f};return this.L.push(u),u}update(t,e){let i=0,s=this.o;this.L=this.L.filter(r=>{if(r.l-=t,r.l<=0)return!1;r.vy-=20*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t;let a=r.w?r.w.r:.05;if(r.y<r.gy+a&&r.vy<0){r.y=r.gy+a;let o=r.w?.56:.34;r.vy<-1.6?(r.vy*=-o,r.wx*=.7,r.wy=ei(-6,6)):(r.vy=0,r.wx*=Math.exp(-t*(r.w?1:9)),r.wy*=Math.exp(-t*6));let h=Math.exp(-t*(r.w?.5:3.2));r.vx*=h,r.vz*=h}r.rx+=r.wx*t,r.ry+=r.wy*t;let l=Math.min(1,r.l*3);return s.position.set(r.x,r.y,r.z),r.w?(s.rotation.set(r.rx,r.ry,r.vy===0?0:r.wy*.06,"YXZ"),s.scale.setScalar(r.w.r*l),s.updateMatrix(),e(r.w.m,s.matrix),!0):(s.rotation.set(r.rx,r.ry,r.rx*.7),s.scale.set(r.s[0]*l,r.s[1]*l,r.s[2]*l),s.updateMatrix(),this.m.setMatrixAt(i,s.matrix),this.m.setColorAt(i++,this.c.setRGB(r.r,r.g,r.b)),!0)}),this.m.count=i,this.m.visible=i>0,i&&(this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor.needsUpdate=!0)}},ql=class{constructor(t,e=26){let i=document.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d"),r=s.createImageData(256,256),a=[...Array(64)].map(()=>ei(.55,1));for(let o=0;o<256;o++)for(let h=0;h<256;h++){let c=(h-128)/128,f=(o-128)/128,u=Math.hypot(c,f),d=(Math.atan2(f,c)/6.2832+.5)*64,p=d|0,v=d-p,g=a[p%64]*(1-v)+a[(p+1)%64]*v,m=Math.max(0,1-Math.pow(u/g,1.5))*(.8+.2*Math.random());r.data[(o*256+h)*4+3]=Math.min(255,m*300)}s.putImageData(r,0,0);let l=new Be(1,1);l.rotateX(-Math.PI/2),this.m=new Ai(l,new Je({map:new tn(i),color:"#0a0908",transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),e),this.m.frustumCulled=!1,this.m.renderOrder=1.3,this.n=e,this.i=0,this.o=new ke,this.clear(),t.add(this.m)}clear(){let t=new me().makeScale(0,0,0);for(let e=0;e<this.n;e++)this.m.setMatrixAt(e,t);this.m.instanceMatrix.needsUpdate=!0}add(t,e,i,s,r=0,a=0){let l=this.o;l.position.set(t,e+.045,i),l.rotation.set(r,a,0,"YXZ"),l.scale.set(s,1,s*ei(.8,1.2)),l.updateMatrix(),this.m.setMatrixAt(this.i=(this.i+1)%this.n,l.matrix),this.m.instanceMatrix.needsUpdate=!0}};var vv={gudum(n){n.beginPath(),n.arc(.12,-.12,.36,0,7),n.fill(),n.lineWidth=.13,n.beginPath(),n.arc(.12,-.12,.62,2,3.9),n.stroke(),n.beginPath(),n.moveTo(-.38,.3),n.lineTo(-.78,.72),n.moveTo(-.1,.48),n.lineTo(-.36,.8),n.moveTo(-.58,.02),n.lineTo(-.84,.26),n.stroke()},dalga(n){n.lineWidth=.15;for(let t of[.3,.56,.82])n.beginPath(),n.arc(0,0,t,-.75,.75),n.stroke(),n.beginPath(),n.arc(0,0,t,Math.PI-.75,Math.PI+.75),n.stroke();n.beginPath(),n.arc(0,0,.13,0,7),n.fill()},atis(n){for(let t of[-.52,0,.52])n.beginPath(),n.moveTo(t,-.78+Math.abs(t)*.5),n.lineTo(t+.19,-.2+Math.abs(t)*.5),n.lineTo(t+.11,.5),n.lineTo(t-.11,.5),n.lineTo(t-.19,-.2+Math.abs(t)*.5),n.fill()},simsek(n){n.beginPath(),n.moveTo(.2,-.86),n.lineTo(-.5,.12),n.lineTo(-.06,.12),n.lineTo(-.24,.86),n.lineTo(.52,-.2),n.lineTo(.06,-.2),n.closePath(),n.fill()},mayin(n){n.beginPath(),n.arc(0,0,.4,0,7),n.fill(),n.lineWidth=.15;for(let t=0;t<8;t++){let e=t*Math.PI/4+.39;n.beginPath(),n.moveTo(Math.cos(e)*.4,Math.sin(e)*.4),n.lineTo(Math.cos(e)*.78,Math.sin(e)*.78),n.stroke()}},nitro(n){n.lineWidth=.2,n.lineJoin="miter";for(let t of[-.5,0,.5])n.beginPath(),n.moveTo(-.56,t+.32),n.lineTo(0,t-.14),n.lineTo(.56,t+.32),n.stroke()},kalkan(n){n.lineWidth=.15,n.beginPath(),n.moveTo(0,-.8),n.lineTo(.66,-.52),n.quadraticCurveTo(.66,.42,0,.84),n.quadraticCurveTo(-.66,.42,-.66,-.52),n.closePath(),n.stroke(),n.beginPath(),n.moveTo(0,-.5),n.lineTo(.36,-.34),n.quadraticCurveTo(.36,.24,0,.5),n.closePath(),n.fill()},tamir(n){n.beginPath(),n.rect(-.2,-.72,.4,1.44),n.rect(-.72,-.2,1.44,.4),n.fill()}};function ru(n,t,e,i,s,r){n.save(),n.translate(e,i),n.scale(s,s),n.fillStyle=n.strokeStyle=r,n.lineCap="butt",vv[t](n),n.restore()}var su={};function au(n){if(!su[n]){let t=document.createElement("canvas");t.width=t.height=96,ru(t.getContext("2d"),n,48,48,42,xi[n].col),su[n]=t.toDataURL()}return su[n]}var sn=n=>new Ut(n),_v=(n,t,e)=>n+(t-n)*e,tt=(n,t)=>n+Math.random()*(t-n),yv=sn("#000"),yn={};for(let n of dr)yn[n]=sn(xi[n].col);var ou=class{constructor(t,e){this.n=e;let i=new ps,s=new Be(1,1);i.index=s.index,i.setAttribute("position",s.attributes.position),i.setAttribute("uv",s.attributes.uv);let r=l=>{let o=new pn(new Float32Array(e*l),l);return o.setUsage(vs),o};this.p=r(4),this.c=r(4),this.k=r(3),i.setAttribute("ip",this.p),i.setAttribute("ic",this.c),i.setAttribute("ik",this.k);let a=new Se({uniforms:{t:{value:t},me:{value:-1}},transparent:!0,depthWrite:!1,blending:rr,blendSrc:ar,blendDst:gs,vertexShader:"uniform float me;attribute vec4 ip,ic;attribute vec3 ik;varying vec2 u;varying vec4 c;void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);m.xy+=mat2(o,s,-s,o)*position.xy*ip.w;gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.5,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}float i=ik.x;if(ik.z>=0.?abs(ik.z-me)>.5:(ik.z<-1.5&&abs(-ik.z-2.-me)<.5))gl_Position=vec4(9.,9.,9.,1.);u=(vec2(mod(i,8.),3.-floor(i/8.))+uv*.96+.02)/vec2(8.,4.);float f=exp(-pow(max(0.,-m.z)*.0028,2.));c=vec4(ic.rgb*f,ic.a*f);}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec4 c;void main(){vec4 a=texture2D(t,u);gl_FragColor=vec4(c.rgb*a.a,a.a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.m=new se(i,a),this.m.frustumCulled=!1,this.m.renderOrder=20,this.g=i,this.i=0}begin(){this.i=0}add(t,e,i,s,r,a,l,o,h,c,f=-1){let u=this.i;if(u>=this.n)return;this.i++;let d=this.p.array,p=this.c.array,v=u*4;d[v]=t,d[v+1]=e,d[v+2]=i,d[v+3]=s,p[v]=r,p[v+1]=a,p[v+2]=l,p[v+3]=o;let g=this.k.array;g[u*3]=h,g[u*3+1]=c||0,g[u*3+2]=f}end(){this.g.instanceCount=this.i;for(let t of[this.p,this.c,this.k])t.clearUpdateRanges(),t.addUpdateRange(0,this.i*t.itemSize),t.needsUpdate=!0}};function Mv(){let n=document.createElement("canvas");n.width=1024,n.height=512;let t=n.getContext("2d"),e=128,i=(a,l)=>{t.save(),t.translate(a%8*e+64,(a>>3)*e+64),t.beginPath(),t.rect(-63,-63,126,126),t.clip(),l(),t.restore()},s=a=>{let l=t.createRadialGradient(0,0,0,0,0,62);a.forEach(([o,h])=>l.addColorStop(o,`rgba(255,255,255,${h})`)),t.fillStyle=l,t.fillRect(-64,-64,128,128)};i(0,()=>s([[0,1],[.12,.75],[.35,.22],[.7,.05],[1,0]])),i(1,()=>{t.strokeStyle="#fff",t.lineWidth=6,t.beginPath(),t.arc(0,0,54,0,7),t.stroke()}),i(2,()=>s([[0,.7],[.5,.42],[1,0]])),i(3,()=>{s([[0,1],[.08,.6],[.25,.1],[1,0]]);let a=t.createLinearGradient(-62,0,62,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(-62,-2.5,124,5)}),i(5,()=>{t.strokeStyle="#fff",t.lineWidth=7;for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.beginPath(),t.moveTo(-50,-22),t.lineTo(-50,-50),t.lineTo(-22,-50),t.stroke()}),i(6,()=>{t.strokeStyle="#fff",t.lineWidth=8,t.beginPath(),t.moveTo(0,-52),t.lineTo(52,0),t.lineTo(0,52),t.lineTo(-52,0),t.closePath(),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.arc(0,0,9,0,7),t.fill()}),i(4,()=>{let a=t.createLinearGradient(-60,0,60,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"#fff"),t.fillStyle=a,t.fillRect(-60,-4,120,8)}),dr.forEach((a,l)=>i(8+l,()=>{t.beginPath();for(let o=0;o<8;o++){let h=o*Math.PI/4+Math.PI/8;t.lineTo(Math.cos(h)*58,Math.sin(h)*58)}t.closePath(),t.fillStyle="rgba(255,255,255,.13)",t.fill(),t.strokeStyle="#fff",t.lineWidth=5,t.stroke(),ru(t,a,0,0,37,"#fff")}));for(let a=0;a<12;a++)i(16+a,()=>{t.fillStyle="#fff",t.beginPath(),t.moveTo(-34,-46),t.lineTo(34,-46),t.lineTo(34,12),t.lineTo(0,46),t.lineTo(-34,12),t.fill(),t.globalCompositeOperation="destination-out",t.font='900 52px "Barlow Condensed",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(a+1,0,-14)});let r=new tn(n);return r.colorSpace=Ni,r}var lu=class extends Wi{constructor(){super(),this.u={t:{value:null},toneMappingExposure:{value:1},b:{value:0},sat:{value:1},tm:{value:0},vg:{value:1}},this.q=new is(new Se({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float b,sat,tm,vg;
#include <tonemapping_pars_fragment>
void main(){vec2 d=u-vec2(.5,.47);float r=dot(d,d);vec3 c=texture2D(t,u).rgb;if(b>.01){float k=b*smoothstep(.03,.34,r)*.075;for(int i=1;i<9;i++)c+=texture2D(t,u-d*k*float(i)/8.).rgb;c/=9.;}
  c=ACESFilmicToneMapping(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c*vec3(.965,1.,1.05),c*vec3(1.03,1.,.965),smoothstep(.05,.75,l));c*=1.-vg*r*.55;c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(u+tm,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;gl_FragColor=vec4(c,1.);}`})),this.needsSwap=!1,this.renderToScreen=!0}render(t,e,i){this.u.t.value=i.texture,this.u.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(null),this.q.render(t)}},cu=class extends Wi{constructor(t){super(),this.w=t,this.needsSwap=!1}render(t,e,i){t.setRenderTarget(i),this.w.drawViews(i.width,i.height)}},Xl=(n,t=_e)=>new Se({uniforms:{c:{value:sn(n)},a:{value:1}},transparent:!0,depthWrite:!1,side:t,blending:Ei,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float g=step(.93,fract(p.y*6.))*.25;gl_FragColor=vec4(c*(f*1.15+.03+g*f*.6)*a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Kl=class{constructor(t,e="yuksek"){this.q=e;let i=e==="yuksek",s=e!=="dusuk",r=this.r=new ua({canvas:t,antialias:!i&&s,powerPreference:"high-performance",stencil:!1});r.shadowMap.enabled=s,r.shadowMap.type=$n,r.setPixelRatio(1),r.toneMapping=or,r.toneMappingExposure=1.12,r.autoClear=!1;let a=this.s=new Pn;a.fog=new kr("#000",.002),this.std=s,this.ti=-1;let l=Mv();this.sp=new ou(l,2600),a.add(this.sp.m),this.P=[],this.rings=[],this.views=[],this.time=0,this.geo=ri.map((f,u)=>Gl(u)),this.mW=va(e,null),this.mHL=new Je({color:"#e6edf5"}),this.cars=[],this.flip=new Vl(a,s?460:200),this.spk=new Hl(a,s?700:260),this.deb=new Wl(a,s?170:60,s?new Si({color:"#fff",roughness:.45,metalness:.35}):new Ii({color:"#fff"})),this.sc=new ql(a),this.pl=[...Array(i?2:0)].map(()=>{let f=new Jr("#ff9a48",0,46,1.7);return a.add(f),{l:f,t:0,L:1,p:0}});let o=(f,u)=>{let d=new Be(1,1);d.rotateX(-Math.PI/2);let p=new Ai(d,new Je(Object.assign({map:f,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4},u)),12);return p.frustumCulled=!1,p.renderOrder=2,a.add(p),p},h=(f,u)=>{let d=document.createElement("canvas");return d.width=d.height=128,f(d.getContext("2d")),new tn(d)};this.dSh=o(h(f=>{f.filter="blur(11px)",f.fillStyle="#000",f.fillRect(29,24,70,80)}),{opacity:s?.62:.85}),this.dUG=o(h(f=>{f.fillStyle="#000",f.fillRect(0,0,128,128);let u=f.createRadialGradient(64,64,10,64,64,64);u.addColorStop(0,"#fff"),u.addColorStop(.5,"#555"),u.addColorStop(1,"#000"),f.fillStyle=u,f.fillRect(0,0,128,128)}),{blending:Ei}),this.dHL=o(h(f=>{let u=f.createImageData(128,128);for(let d=0;d<128;d++)for(let p=0;p<128;p++){let v=1-d/127,g=(p-63.5)/64,m=.16+v*.75,x=Math.exp(-Math.pow(g/m,2)*2.6)*Math.pow(1-v,1.3)*Math.min(1,v*9)*1.1,_=(d*128+p)*4;u.data[_]=u.data[_+1]=u.data[_+2]=Math.min(255,x*255),u.data[_+3]=255}f.putImageData(u,0,0)}),{blending:Ei,color:"#2a2a28"}),this.dSh.renderOrder=1.5,this.wm=this.geo.map(f=>[0,1].map(u=>{let d=new Ai(f.wh[u],this.mW,64);return d.frustumCulled=!1,d.castShadow=s,d.receiveShadow=!0,d.count=0,d.visible=!1,a.add(d),d})),this.ry=new me().makeRotationY(Math.PI),this.sun=new er("#fff",1),this.hem=new Kr("#fff","#fff",1),a.add(this.sun,this.sun.target,this.hem);{let f=this.sun.shadow,u=i?78:62;f.mapSize.set(i?3072:1536,i?3072:1536),Object.assign(f.camera,{left:-u,right:u,top:u,bottom:-u,near:20,far:420}),f.bias=-4e-4,f.normalBias=.06,this.shK=u}let c=new mn(1,24,16);this.domeM=Xl(xi.simsek.col,Di),this.domes=[...Array(12)].map(()=>{let f=new se(c,this.domeM);return f.visible=!1,f.renderOrder=10,a.add(f),f}),this.sph=c,this.rm=[...Array(10)].map(()=>{let f=new se(new Te(1,.96,.16,48,1,!0),Xl("#ffffff"));return f.visible=!1,f.renderOrder=11,a.add(f),f});{let f=new Te(.11,.11,.9,10).rotateX(Math.PI/2),u=new Dn(.11,.34,10).rotateX(Math.PI/2).translate(0,0,.62),d=[],p=(m,x)=>new se(m,s?new Si({color:x,roughness:.35,metalness:.5}):new Ii({color:x})),v=new We(.5,.02,.24).translate(0,0,-.38),g=new We(.02,.5,.24).translate(0,0,-.38);this.ms=[...Array(10)].map(()=>{let m=new oi;return m.add(p(f,"#d9dbdd"),p(u,"#b3261a"),p(v,"#2a2d31"),p(g,"#2a2d31")),m.visible=!1,m.rotation.order="YXZ",a.add(m),m}),this.mi=[...Array(26)].map(()=>{let m=new oi,x=p(new Te(.62,.72,.2,18),"#23262a");m.add(x);let _=p(new Te(.34,.44,.12,16),"#3a3e44");_.position.y=.15,m.add(_);for(let y=0;y<6;y++){let A=p(new Te(.035,.05,.2,6),"#777d84"),M=y/6*6.283;A.position.set(Math.cos(M)*.5,.17,Math.sin(M)*.5),m.add(A)}return m.visible=!1,a.add(m),m}),this.lp={}}this.wave=[...Array(4)].map(()=>{let f=new se(c,Xl(xi.dalga.col,Di));return f.visible=!1,f.renderOrder=11,a.add(f),f}),this.wv=[];{let f=this.skN=900,u=new Fe;u.setAttribute("position",new De(new Float32Array(f*12),3).setUsage(vs)),u.setAttribute("al",new De(new Float32Array(f*4),1).setUsage(vs));let d=[];for(let p=0;p<f;p++){let v=p*4;d.push(v,v+1,v+2,v+1,v+3,v+2)}u.setIndex(d),this.sk=new se(u,new Se({transparent:!0,depthWrite:!1,side:_e,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"})),this.sk.frustumCulled=!1,this.sk.renderOrder=1.2,a.add(this.sk),this.skI=0,this.skL={}}this.bl=[...Array(6)].map(()=>{let f=new Fe;f.setAttribute("position",new De(new Float32Array(90),3));let u=[];for(let p=0;p<14;p++)u.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2);f.setIndex(u);let d=new se(f,new Je({color:new Ut(3,5,9),transparent:!0,blending:Ei,depthWrite:!1,side:_e,fog:!1}));return d.visible=!1,d.frustumCulled=!1,a.add(d),{m:d,l:0}});{let f=[],u=[];for(let p=0;p<64;p++){let v=p/64*6.283+Math.random()*.08,g=.006+Math.random()*.012,m=.62+Math.random()*.32;for(let[x,_]of[[m,0],[1.7,-g],[1.7,g]])f.push(Math.cos(v+_)*x,Math.sin(v+_)*x,0),u.push(p,x===m?0:1)}let d=new Fe;d.setAttribute("position",new ge(f,3)),d.setAttribute("q",new ge(u,2)),this.lines=new se(d,new Se({uniforms:{a:{value:0},t:{value:0},c:{value:new Ut}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Ei,side:_e,vertexShader:"attribute vec2 q;varying float v;uniform float t;void main(){float n=fract(sin(q.x*12.99+floor(t*22.)*7.3)*4375.5);v=q.y*step(.52,n)*n;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying float v;uniform float a;uniform vec3 c;void main(){gl_FragColor=vec4(c*v*a*.09,1.);}"})),this.lines.frustumCulled=!1,this.lines.renderOrder=60,this.lines.visible=!1,a.add(this.lines)}i&&(this.rt=new Oe(16,16,{type:qe,samples:4}),this.cmp=new Nl(r,this.rt),this.cmp.addPass(new cu(this)),this.bloom=new mr(new Vt(256,256),.15,.5,1.05),this.cmp.addPass(this.bloom),this.fin=new lu,this.cmp.addPass(this.fin)),this.tc=new Ut,this.ze=new me().makeScale(0,0,0),this.mm=new me,this.o=new ke,this.o.rotation.order="YXZ",this.w=new ke,this.nc=ga.map(f=>f[1]&&f[1]!=="oto"?sn(f[1]):null),this.tcN=Ll.map(f=>sn(f[1])),this.load(Id())}load(t){if(t===this.ti)return;ma(t),this.ti=t,this.world&&(this.s.remove(this.world.g),this.world.g.traverse(i=>{if(i.isInstancedMesh&&i.dispose(),i.geometry&&i.geometry.dispose(),i.material){for(let s of["map","roughnessMap","normalMap"])i.material[s]&&i.material[s].isCanvasTexture&&i.material[s].dispose();i.material.dispose()}}),this.envT&&this.envT.dispose(),this.skyT.dispose());let e=this.th=Ol[Ht.theme];this.s.fog.color.set(e.fog),this.s.fog.density=e.fd,this.skyT=jh(this.r,e,this.q==="yuksek"?4096:2048),this.envT=this.std?Yh(this.r,this.skyT):null,this.s.environment=this.envT&&this.envT.texture,this.s.environmentIntensity=e.env,this.r.toneMappingExposure=e.exp,this.bloom&&(this.bloom.strength=e.bloom),this.fin&&(this.fin.u.sat.value=e.sat),this.sd=new V(...e.sun[0]).normalize(),this.sun.color.set(e.sun[1]),this.sun.intensity=e.sun[2]*(this.std?1:.8),this.hem.color.set(e.hemi[0]),this.hem.groundColor.set(e.hemi[1]),this.hem.intensity=e.hemi[2]*(this.std?.5:3.6),this.sc.clear(),this.flip.L.length=this.spk.L.length=this.deb.L.length=0;{let i=this.flip.u,s=e.sun[2]*.2;i.sun.value.set(e.sun[1]).multiplyScalar(s*3.1),i.amb.value.set(e.hemi[0]).multiplyScalar(.34*e.env),i.fog.value.set(e.fog),i.fd.value=e.fd}this.world=Hd(this.q,this.skyT),this.s.add(this.world.g),this.park(),this.P.length=0,this.sk.geometry.attributes.al.array.fill(0),this.sk.geometry.attributes.al.needsUpdate=!0,this.skL={}}park(){let t=this.world.parked;if(!t.length)return;let e=[9,10,4,8,2,5,3],i=["#c9ccce","#23262a","#6d7378","#5a2320","#24364d","#8b8574"],s=new ke,r=this.world.g,a={};t.forEach((u,d)=>{let p=Math.floor(u[0]/190)+"_"+Math.floor(u[2]/190)+"_"+d%2;(a[p]=a[p]||[]).push(u)});let l=0,o=this.q==="yuksek"?"orta":this.q,h=tu(o,"#ffffff",0),c=va(o,null),f=eu(o,h.u);for(let u in a){let d=a[u],p=this.geo[e[l++%e.length]],v=(m,x,_,y)=>{let A=new Ai(m.clone(),x,_);return y(A),A.receiveShadow=!0,A.computeBoundingSphere(),r.add(A),A},g=m=>d.forEach((x,_)=>{s.position.set(x[0],x[1],x[2]),s.rotation.set(0,x[3],0),s.scale.setScalar(1),s.updateMatrix(),m.setMatrixAt(_,s.matrix),m.material===h&&m.setColorAt(_,sn(i[x[5]]))});for(let[m,x]of[["paint",h],["det",c],["glass",f]])if(p.lod[2][m]){let _=v(p.lod[2][m],x,d.length,g);_.castShadow=m==="paint"}v(p.wh[2],c,d.length*4,m=>d.forEach((x,_)=>{for(let y=0;y<4;y++){let A=y<2?0:1,M=(y%2?1:-1)*p.tr[A],b=p.wb[A],w=Math.sin(x[3]),C=Math.cos(x[3]);s.position.set(x[0]+C*M+w*b,x[1]+p.wr,x[2]-w*M+C*b),s.rotation.set(0,x[3]+(y%2?0:Math.PI),0),s.scale.setScalar(p.wr),s.updateMatrix(),m.setMatrixAt(_*4+y,s.matrix)}}))}}resize(t,e,i){let s=Math.max(2,Math.round(t*i)),r=Math.max(2,Math.round(e*i));s===this.W&&r===this.H||(this.W=s,this.H=r,this.r.setSize(s,r,!1),this.cmp&&this.cmp.setSize(s,r))}setCars(t){for(let e of this.cars)this.s.remove(e.g),e.mats.forEach(i=>i.dispose());this.P.length=0,this.cars=t.map(e=>{let i=this.geo[e.car],s=new oi;s.rotation.order="YXZ";let r=sn(vi[e.col]),a=iu(this.q,vi[e.col],e.kap),l=new Je({color:"#ff1a2a"}),o=Xl(xi.kalkan.col),h=new Fr,c=[0,1,2].map(d=>{let p=nu(i,d,a,this.mHL,l);return h.addLevel(p,[0,20,55][d],.05),p});s.add(h);let f=$h[e.rim|0],u=new se(this.sph,o);return u.position.y=.65,u.visible=!1,u.renderOrder=12,s.add(u),this.s.add(s),{g:s,G:i,lod:h,lv:c,car:e.car,wk:null,wm:f<0||f===void 0?e.car:f,wi:[],col:r,tl:l,S:u,sh:o,paint:a.paint,dm:a.dm,mats:[a.paint,a.det,a.glass,l,o],spin:0,ax:0,pv:0,num:e.num||0,neon:(e.neon|0)===1?r:this.nc[e.neon|0],nit:this.tcN[e.nit|0]||this.tcN[0],heal:0}}),this.skL={},this.deb.L.length=0;try{this.r.compile(this.s,this.cc=this.cc||new ni)}catch{}}dent(t,e,i,s,r){let a=this.cars[t],l=this.S&&this.S.cars[t];if(!a||!l||l.shield>0)return;let o=a.G,h=Math.sin(l.h),c=Math.cos(l.h),f=e-l.x,u=s-l.z,d=(_,y,A)=>_<y?y:_>A?A:_,p=f*c-u*h,v=f*h+u*c;p=d(p,-o.wd,o.wd),v=d(v,o.zb+.1,o.zf-.1),Math.abs(p)<o.wd*.7&&Math.abs(v)<o.zf*.7&&(Math.abs(p)/o.wd>Math.abs(v)/o.zf?p=Math.sign(p||1)*o.wd:v=v>0?o.zf-.1:o.zb+.1);let g=d(i-l.y,.45,.85),m=a.dm.uI.value,x=0;for(let _=0;_<6;_++){if(m[_].w>.01&&Math.hypot(m[_].x-p,m[_].z-v)<.75){m[_].w=Math.min(.36,m[_].w+r*.7);return}m[_].w<m[x].w&&(x=_)}m[x].set(p,g,v,Math.min(.34,r))}blast(t,e,i,s,r,a={}){let l=this.flip,o=f=>Math.round(f*(this.std?1:.45)),h=a.vx||0,c=a.vz||0;l.add({gy:s,x:t,y:e+r*.2,z:i,vx:h*.35,vz:c*.35,vy:1.4,L:tt(1.25,1.5),s0:r*1.05,s1:r*1.6,f0:0,f1:34,h:1.28,r:.2,g:.18,b:.17,dr:1.2});for(let f=0;f<o(4);f++){let u=tt(0,6.28),d=tt(.12,.3)*r;l.add({gy:s,x:t+Math.cos(u)*d,y:e+tt(0,.25)*r,z:i+Math.sin(u)*d,vx:h*.4+Math.cos(u)*r*.35,vz:c*.4+Math.sin(u)*r*.35,vy:tt(.5,3),L:tt(.8,1.3),s0:r*.5,s1:r*tt(.8,1.1),f0:1,f1:33,h:1.2,r:.17,g:.155,b:.145,dr:2,rot:tt(-.6,.6),dl:tt(0,.09)})}for(let f=0;f<o(a.sm===void 0?5:a.sm);f++)l.add({gy:s,x:t+tt(-.2,.2)*r,y:e+tt(.1,.4)*r,z:i+tt(-.2,.2)*r,vx:h*.15+tt(-.7,.7),vz:c*.15+tt(-.7,.7),vy:tt(1.2,3),L:tt(2.2,3.8),s0:r*.55,s1:r*tt(1.1,1.7),f0:19,f1:35,h:.5,r:.105,g:.1,b:.097,a:.85,rot:tt(-1,1),vr:tt(-.2,.2),dl:tt(.15,.5)});for(let f=0;f<o(9);f++){let u=f/9*6.28+tt(-.2,.2);l.add({gy:s,x:t+Math.cos(u)*r*.2,y:s+.4,z:i+Math.sin(u)*r*.2,vx:Math.cos(u)*r*1.9,vz:Math.sin(u)*r*1.9,vy:.3,dr:3.4,L:tt(.7,1.1),s0:r*.18,s1:r*.55,f0:24,f1:35,h:0,r:.42,g:.41,b:.4,a:.25,rot:tt(0,6)})}this.spk.burst(t,e+.3,i,o(a.sp||42),r*2.6,r*1.9,s,h*.4,c*.4,1),a.nosc||this.sc.add(t,s,i,r*.72,a.pt||0,a.ph||0),this.flash(t,e+1,i,r*34,.5,"#ff9a48"),this.part(t,e+.4,i,0,0,0,.09,r*.8,r*1.5,2.6,1.9,1.1,0,0)}flash(t,e,i,s,r,a){if(!this.pl.length)return;let l=this.pl[0];for(let o of this.pl)o.t<l.t&&(l=o);l.l.position.set(t,e,i),l.l.color.set(a),l.p=s,l.t=l.L=r}chunks(t,e,i,s,r,a,l,o=0,h=0){let c=this.cars[t],f=this.deb,u=sn("#101114"),d=sn("#a9c0c8");for(let p=0;p<Math.round(r*(this.std?1:.5));p++){let v=tt(0,6.28),g=tt(.25,1)*a;f.add(e,i,s,o+Math.cos(v)*g,tt(1.5,1)*a*.55+tt(0,3),h+Math.sin(v)*g,p%4===3?tt(.05,.12):tt(.14,.42),p%4===3?d:p%2&&c?c.col:u,l,p%4===3?1.6:4.2)}}part(t,e,i,s,r,a,l,o,h,c,f,u,d,p,v){this.P.length>1100&&this.P.shift(),this.P.push({x:t,y:e,z:i,vx:s,vy:r,vz:a,l,L:l,s0:o,s1:h,r:c,g:f,b:u,a:d,k:p||0,gr:v&&v.gr||0,dr:v&&v.dr||0,rot:v&&v.rot||0,gy:e-1})}ring(t,e,i,s,r,a){let l=this.rm[(this.ri=(this.ri||0)+1)%10];l.visible=!0,l.position.set(t,e,i),l.material.uniforms.c.value.set(a),this.rings=this.rings.filter(o=>o.m!==l),this.rings.push({m:l,r:s,l:r,L:r})}events(t){for(let e of t){let i=f=>Math.round(f*(this.std?1:.5)),s=e.c!==void 0&&this.cars[e.c];if(s&&e.t==="block"&&(s.blk=1),s&&e.t==="use"&&e.k==="tamir"){s.heal=1;for(let f of s.dm.uI.value)f.w*=.35}(e.t==="bolt"||e.t==="zap")&&this.bolt(e.x,e.y,e.z,e.t==="zap"?9:46);let r=s&&this.S&&this.S.cars[e.c],a=r?r.ry:(e.y||0)-1,l=this.flip,o=r?r.v*.6:0,h=r?Math.sin(r.h)*o:0,c=r?Math.cos(r.h)*o:0;if(e.t==="land"&&e.p>5){for(let f=0;f<i(Math.min(9,e.p*.7));f++){let u=tt(0,6.28),d=tt(2,5);l.add({gy:e.y,x:e.x+Math.cos(u),y:e.y+.3,z:e.z+Math.sin(u),vx:Math.cos(u)*d+h*.5,vz:Math.sin(u)*d+c*.5,vy:tt(.2,1),dr:2,L:tt(.6,1.1),s0:.7,s1:tt(1.8,3),f0:25,f1:35,h:0,r:.62,g:.58,b:.52,a:.4,rot:tt(0,6)})}e.p>12&&this.spk.burst(e.x,e.y+.1,e.z,i(18),7,3,e.y,h,c,.5)}if(e.t==="sbreak"){let f=yn.kalkan;for(let u=0;u<i(e.q?8:26);u++){let d=tt(0,6.28);this.part(e.x+Math.cos(d)*1.6,e.y+tt(.2,1.6),e.z+Math.sin(d)*1.6,Math.cos(d)*tt(3,11),tt(1,6),Math.sin(d)*tt(3,11),tt(.3,.6),.5,.05,f.r*2,f.g*2,f.b*2,0,3,{gr:12})}}if(e.t==="fall"&&Ht.theme==="sahil")for(let f=0;f<i(24);f++)this.part(e.x+tt(-2,2),-2,e.z+tt(-2,2),tt(-3,3),tt(6,17),tt(-3,3),tt(.7,1.2),1,3,.5,.55,.6,.35,2,{gr:20});if(e.t==="boom"){let f=e.vx||0,u=e.vz||0;if(this.blast(e.x,e.y,e.z,a,8.2,{vx:f,vz:u,sp:60,sm:7,ph:r?r.h:0}),s){this.chunks(e.c,e.x,e.y+.2,e.z,26,10,a,f*.45,u*.45),s.wk={t:0,x:0,y:0,z:0,vx:f*.42,vy:tt(7.5,9.5),vz:u*.42,rx:0,ry:0,rz:0,wx:tt(2.5,4.5)*(Math.random()<.5?1:-1),wy:tt(-1.6,1.6),wz:tt(-3,3)};for(let d=0;d<6;d++)s.dm.uI.value[d].w<.2&&s.dm.uI.value[d].set(tt(-1,1)*s.G.wd,tt(.45,1),tt(s.G.zb,s.G.zf),tt(.18,.32));s.dm.uD.value=1;for(let d=0;d<(this.std?3:1);d++){let p=tt(0,6.28);this.deb.add(e.x,e.y,e.z,f*.6+Math.cos(p)*7,tt(5,11),u*.6+Math.sin(p)*7,1,s.col,a,4.5,{m:s.wm,r:s.G.wr})}}}else if(e.t==="burst"){let f=(e.y||0)-(e.k==="mayin"?.5:.9);if(e.k==="atis"){this.spk.burst(e.x,e.y,e.z,i(16),10,7,f,0,0,.4),l.add({x:e.x,y:e.y,z:e.z,vy:1,L:.4,s0:.8,s1:2.4,f0:3,f1:30,h:1.1,r:.4,g:.38,b:.36,a:.9});for(let u=0;u<2;u++)l.add({x:e.x+tt(-.3,.3),y:e.y,z:e.z+tt(-.3,.3),vy:tt(.6,1.6),L:tt(.6,1),s0:.8,s1:2.6,f0:22,f1:35,h:0,r:.4,g:.38,b:.36,a:.5,rot:tt(0,6)});this.flash(e.x,e.y+.5,e.z,50,.16,"#ffb468")}else{this.blast(e.x,e.y,e.z,f,e.k==="varil"?7.4:e.k==="mayin"?6.2:5.4,{sp:e.k==="varil"?46:34,sm:e.k==="varil"?6:3});let u=yn[e.k];if(u)this.flash(e.x,e.y+1.2,e.z,120,.22,xi[e.k].col),this.part(e.x,e.y,e.z,0,0,0,.16,4,8,u.r*1.3+.3,u.g*1.3+.3,u.b*1.3+.3,0,0);else{let d=sn("#8c2a16");for(let p=0;p<i(7);p++)this.deb.add(e.x,e.y+.3,e.z,tt(-9,9),tt(5,11),tt(-9,9),tt(.3,.6),d,f,4)}}}else if(e.t==="hit"){if(s&&r){let f=tt(0,6.28);e.p>.6&&this.dent(e.c,e.x+Math.cos(f)*2,e.y,e.z+Math.sin(f)*2,.07+.09*Math.min(1.6,e.p)),this.chunks(e.c,e.x,e.y,e.z,e.p>1.1?9:4,6,a,h,c)}}else if(e.t==="wave"){this.wv.push({c:e.c,r:1});for(let f=0;f<i(16);f++){let u=f/16*6.28;l.add({gy:e.y,x:e.x,y:e.y+.4,z:e.z,vx:Math.cos(u)*32+h,vz:Math.sin(u)*32+c,vy:.5,dr:2.6,L:tt(.6,.9),s0:1,s1:4,f0:25,f1:35,h:0,r:.66,g:.6,b:.74,a:.4,rot:tt(0,6)})}this.flash(e.x,e.y+1.4,e.z,150,.4,xi.dalga.col)}else if(e.t==="scrape"){let f=e.p;if(this.spk.burst(e.x,e.y,e.z,Math.min(i(34),3+f*1.5|0),3+f*.35,2+f*.22,a,h,c,.55),f>4&&(this.dent(e.c,e.x,e.y,e.z,Math.min(.2,f*.0105)),e.o>=0&&this.dent(e.o,e.x,e.y,e.z,Math.min(.2,f*.0105))),f>8){this.chunks(e.c,e.x,e.y+.1,e.z,Math.min(12,f*.45),3+f*.16,a,h*.8,c*.8);for(let u=0;u<i(3);u++)l.add({x:e.x,y:e.y,z:e.z,vx:h*.5+tt(-1,1),vz:c*.5+tt(-1,1),vy:tt(.5,1.5),dr:1.5,L:tt(.6,1.1),s0:.6,s1:tt(1.8,3),f0:24,f1:35,h:0,r:.55,g:.53,b:.5,a:.4,rot:tt(0,6)})}f>15&&this.flash(e.x,e.y+.4,e.z,34,.1,"#ffd9a0")}else if(e.t==="spark")this.spk.burst(e.x,e.y,e.z,i(12),9,7,(e.y||0)-.8,0,0,.4);else if(e.t==="pick"){let f=yn[e.k];for(let u=0;u<12;u++){let d=u/12*6.28;this.part(e.x,e.y,e.z,Math.cos(d)*7,tt(1,6),Math.sin(d)*7,.3,.25,.04,f.r*1.4,f.g*1.4,f.b*1.4,0,0)}}else if(e.t==="block")this.ring(e.x,e.y+.5,e.z,5,.3,xi.kalkan.col);else if(e.t==="spawn"){if(s){s.wk=null;for(let f of s.dm.uI.value)f.w=0;s.dm.uB.value=0,s.dm.uD.value=0}for(let f=0;f<i(7);f++){let u=f/7*6.28;l.add({gy:e.y,x:e.x,y:e.y+.3,z:e.z,vx:Math.cos(u)*7,vz:Math.sin(u)*7,vy:.4,dr:3,L:.7,s0:.8,s1:2.6,f0:26,f1:35,h:0,r:.8,g:.8,b:.8,a:.32,rot:tt(0,6)})}}else if(e.t==="use"&&e.k==="tamir")for(let f=0;f<16;f++)this.part(e.x+tt(-1.3,1.3),e.y+tt(0,1),e.z+tt(-1.6,1.6),0,tt(4,9),0,.6,.6,.1,1.2,1.5,2,0,0);else if(e.t==="fin"){let f=$t(0);for(let u=0;u<50;u++){let d=sn(vi[u%10]);this.part(f.x+tt(-9,9)*f.tz,f.y+8,f.z+tt(-9,9)*-f.tx,tt(-4,4),tt(2,7),tt(-4,4),tt(1.4,2.6),.22,.2,d.r*.7,d.g*.7,d.b*.7,.9,2,{gr:6,dr:1.2})}}}}bolt(t,e,i,s,r){let a=this.bl[this.bi=((this.bi||0)+1)%6],l=a.m.geometry.attributes.position,o=l.array,h=0,c=0,f=tt(0,3.14),u=s>20?.32:.12;for(let d=0;d<15;d++){let p=d/14;d<14?(h=tt(-1,1)*s*.055*Math.min(1,(1-p)*3),c=tt(-1,1)*s*.055*Math.min(1,(1-p)*3)):h=c=0;for(let v of[0,1]){let g=(d*2+v)*3,m=(v?1:-1)*u*(1.2-p*.7);o[g]=t+h+Math.cos(f)*m,o[g+1]=e+s*(1-p),o[g+2]=i+c+Math.sin(f)*m}}if(l.needsUpdate=!0,a.l=r?.09:.26,a.m.visible=!0,r){this.spk.burst(t,e+.1,i,3,5,4,e,0,0,.35);return}this.part(t,e+.5,i,0,0,0,.12,3.4,5.5,.8,1.5,2.8,0,0),this.flash(t,e+3,i,s>20?420:90,.3,"#8fc4ff"),s>20&&(this.sc.add(t,e,i,4),this.spk.burst(t,e+.2,i,26,10,8,e,0,0,.7))}skid(t,e,i,s,r,a,l){let o=t*2+e,h=this.skL[o],c=.13,f=[i[0]-l*c,s,i[2]+a*c,i[0]+l*c,s,i[2]-a*c];if(r<=0){this.skL[o]=null;return}if(!(h&&Math.hypot(h.a[0]-f[0],h.a[2]-f[2])<.7)){if(h&&Math.hypot(h.a[0]-f[0],h.a[2]-f[2])<6){let u=this.skI=(this.skI+1)%this.skN,d=this.sk.geometry.attributes.position,p=this.sk.geometry.attributes.al;d.array.set(h.a,u*12),d.array.set(f,u*12+6),p.array.set([h.l,h.l,r,r],u*4),this.skD=1}this.skL[o]={a:f,l:r}}}update(t,e){this.S=t,this.time+=e;for(let o of this.wm)o[0].count=o[1].count=0;for(let o of this.pl)(o.t>0||o.l.intensity>0)&&(o.t=Math.max(0,o.t-e),o.l.intensity=o.p*(o.t/o.L)**2);this.world.tick(this.time),this.lines.material.uniforms.t.value=this.time;let i=this.sp,s=this.o,r=this.w,a=this.time;i.begin();for(let o of this.world.lamps)i.add(o[0],o[1],o[2],1.7,.9*this.th.lamp,.68*this.th.lamp,.4*this.th.lamp,0,0);{let o=(Math.sin(a*3)*.5+.5)**2;for(let h of this.world.reds)i.add(h[0],h[1],h[2],1.3,1.5*o,.09*o,.05*o,0,0)}if(e>0)for(let o of Bl)Math.random()<.016*e*60&&this.flip.add({x:o[0],y:o[1],z:o[2],vx:tt(2,4),vy:tt(3.5,5.5),vz:tt(-1,1),L:tt(6,9),s0:6,s1:28,f0:18,f1:35,h:0,r:.7,g:.7,b:.69,a:.5,rot:tt(-1,1)});t.hz.forEach(o=>{o.k==="alev"&&(o.on?(i.add(o.x,o.y+1,o.z,4,.22,.08,.015,0,0),e>0&&Math.random()<e*(this.std?34:14)&&this.flip.add({x:o.x+tt(-.6,.6),y:o.y+.5,z:o.z+tt(-.6,.6),vy:tt(8,12),L:tt(.45,.75),s0:1.6,s1:tt(3.4,4.6),f0:3,f1:27,h:1.35,r:.2,g:.18,b:.17,a:.95,rot:tt(-.7,.7)})):i.add(o.x,o.y+.4,o.z,2.6,.7,.22,.03,0,0))}),this.world.barrels.forEach((o,h)=>{o.visible=!t.solids[h].off}),t.pads.forEach((o,h)=>{if(o.cd>0)return;let c=yn[o.type],f=o.y+1.25+Math.sin(a*2.1+h)*.1;i.add(o.x,f,o.z,2.5,c.r*.05,c.g*.05,c.b*.05,.62,2),i.add(o.x,f,o.z,1.75,c.r*1.25+.05,c.g*1.25+.05,c.b*1.25+.05,.25,8+dr.indexOf(o.type)),i.add(o.x,o.y+.12,o.z,1.7,c.r*.22,c.g*.22,c.b*.22,0,0)});let l={};{let o=t.cars.map((h,c)=>{let f=1e9;for(let u of this.views){let d=u.cam.position;f=Math.min(f,(d.x-h.x)**2+(d.z-h.z)**2)}return[f,c]}).sort((h,c)=>h[0]-c[0]);for(let h=0;h<Math.min(o.length,this.q==="yuksek"?6:this.views.length>1?4:3);h++)o[h][0]<3600&&(l[o[h][1]]=1)}t.cars.forEach((o,h)=>{let c=this.cars[h];if(!c)return;let f=o.dead>0,u=f&&c.wk,d=!!u||!f&&!(o.ghost>0&&Math.floor(a*14)%2);c.g.visible=d;let p=c.G,v=o.air?o.ry:o.y,g=Math.max(0,o.y-v),m=Math.sin(o.h),x=Math.cos(o.h);e>0&&(c.ax+=((o.v-c.pv)/e-c.ax)*Math.min(1,e*7),c.pv=o.v);let _=Math.max(-.035,Math.min(.05,-c.ax*.0011));s.position.set(o.x,o.y,o.z),s.rotation.set(o.pitch,o.h,0),s.scale.setScalar(1),s.updateMatrix();let y=this.bm=(this.bm||new me).copy(s.matrix);if(u){u.t+=e,u.vy-=18*e,u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e,u.rx+=u.wx*e,u.ry+=u.wy*e,u.rz+=u.wz*e;let I=.25+.5*Math.abs(Math.sin(u.rz))+.35*(1-Math.abs(Math.cos(u.rz)))+.3*Math.abs(Math.sin(u.rx));u.y<I-.2&&u.vy<0&&(u.y=I-.2,u.vy<-3&&(this.spk.burst(o.x+u.x,o.ry+.1,o.z+u.z,this.std?26:9,8,5,o.ry,u.vx,u.vz,.7),this.chunks(h,o.x+u.x,o.ry+.4,o.z+u.z,5,6,o.ry,u.vx*.6,u.vz*.6)),u.vy*=-.3,u.vx*=.62,u.vz*=.62,u.wx*=.5,u.wy*=.6,u.wz*=.5),c.g.position.set(o.x+u.x,o.ry+u.y,o.z+u.z),c.g.rotation.set(u.rx,o.h+u.ry,u.rz),c.dm.uB.value=Math.min(1,u.t*2.4),c.dm.uD.value=1,e>0&&Math.random()<e*(this.std?26:10)&&this.flip.add({gy:o.ry,x:o.x+u.x+tt(-.7,.7),y:o.ry+u.y+.6,z:o.z+u.z+tt(-.9,.9),vx:u.vx*.4,vz:u.vz*.4,vy:tt(2,4.5),L:tt(.7,1.3),s0:1.5,s1:tt(3.4,5),f0:4,f1:34,h:1.25,r:.085,g:.08,b:.077,a:.92,rot:tt(-.8,.8)})}else{c.g.position.set(o.x,o.y+(o.sus||0)*.55,o.z),c.g.rotation.set(o.pitch+_,o.h,-o.roll);let I=1-o.hp/ri[o.car].hp;c.dm.uD.value+=(Math.max(0,I*1.05-.1)-c.dm.uD.value)*Math.min(1,e*4+.001),c.dm.uB.value=Math.max(0,I-.72)*.9}c.heal=Math.max(0,c.heal-e*1.4),c.paint.u.uH.value=c.heal>0?1:0,c.paint.u.uT.value=1-c.heal,c.blk=Math.max(0,(c.blk||0)-e*3.5),c.sh.uniforms.a.value=(this.std?.42:.26)+c.blk*1.2,c.spin+=o.v*e/p.wr;{let I=c.lv[0].userData.sw;I&&(I.rotation.z+=(o.in.st*1.7-I.rotation.z)*Math.min(1,e*12))}if(c.tl.color.setRGB(1,.03,.025).multiplyScalar(u?.05:o.in.b?5.5:.9),c.S.visible=o.shield>0,c.S.visible){let I=1+c.blk*.14;c.S.scale.set(1.6*I,p.top*.95*I,p.len*.58*I)}let A=d&&!u?1:0,M=o.air?0:o.pitch,b=A/(1+g*.16);s.position.set(o.x,v+.035,o.z),s.rotation.set(M,o.h,0),s.scale.set(3.5*b,1,p.len*1.36*b),s.updateMatrix(),this.dSh.setMatrixAt(h,s.matrix);let w=o.nitro>0||o.bo?c.nit:o.shock>0?yn.simsek:o.shield>0?yn.kalkan:null,C=w||c.neon||yv;s.scale.set(4.6*A,1,7*A),s.updateMatrix(),this.dUG.setMatrixAt(h,s.matrix),this.dUG.setColorAt(h,this.tc.copy(C).multiplyScalar((w?.34:.24)*(Ht.theme==="sahil"?.6:1)/(1+g*.35)));let E=l[h]?1:0;if(s.scale.set(12*A*E,1,20*A*E*(o.air?.6:1)),s.position.x+=m*11.8,s.position.z+=x*11.8,s.position.y-=Math.sin(M)*11.8-.02,s.rotation.y=o.h+Math.PI,s.rotation.x=-M,s.updateMatrix(),this.dHL.setMatrixAt(h,Ht.theme==="sahil"?this.ze:s.matrix),c.wi.length=0,d){let I=1e9;for(let N of this.views){let B=N.cam.position;I=Math.min(I,(B.x-o.x)**2+(B.z-o.z)**2)}let R=this.wm[c.wm][I<(this.views.length>2?120:380)?0:1];c.g.updateMatrix();for(let N=0;N<4;N++){if(u&&N!==1)continue;let B=N<2,W=N%2?1:-1,D=B?p.wr:p.wrr;r.position.set(W*p.tr[B?0:1],D-(o.air?.09:0),p.wb[B?0:1]),r.rotation.order="YXZ",r.rotation.set(W>0?c.spin%6.283:-c.spin%6.283,(B?-(o.air?0:Math.atan2(o.vl||0,Math.max(7,Math.abs(o.v)))*.85)-o.in.st*(.46-.3*Math.min(1,Math.abs(o.v)/55)):0)+(W>0?0:Math.PI),0),r.scale.setScalar(D),r.updateMatrix(),this.mm.multiplyMatrices(u?c.g.matrix:y,r.matrix),R.count<64&&(R.setMatrixAt(R.count,this.mm),c.wi.push(R,R.count++))}}if(!d||u)return;let L=(I,R,N)=>[o.x-x*I+m*N,o.y+R-N*Math.sin(o.pitch),o.z+m*I+x*N];for(let I of[1,-1]){let R=L(I*p.tl[0],p.tl[1],p.zb-.05);o.in.b&&i.add(R[0],R[1],R[2],.75,.62,.03,.02,0,0),Ht.theme!=="sahil"&&(R=L(I*p.hl[0],p.hl[1],p.hl[2]+.04),i.add(R[0],R[1],R[2],.62,.34,.36,.36,0,0))}if(c.num&&i.add(o.x,o.y+p.top+1.45,o.z,1,c.col.r*1.2+.12,c.col.g*1.2+.12,c.col.b*1.2+.12,.9,15+c.num,0,-2-h),o.lock>=0&&t.cars[o.lock]&&!(o.dead>0)){let I=t.cars[o.lock],R=Math.min(1,o.lockT/.5),N=3.2+(1-R)*4;i.add(I.x,I.y+.8,I.z,N,2.4,R<1?1.6:.25,R<1?.5:.15,0,R<1?5:6,R<1?a*3:0,h)}if(e>0){let I=e*60;if(o.nitro>0||o.bo)for(let B of p.exc?[0]:[1,-1]){let W=c.nit,D=o.nitro>0?1.25:.85,H=L(B*p.ex[0],p.ex[1],Math.min(p.ex[2],p.zb+.12)-.06);for(let G of[0,.5])this.part(H[0]-m*o.v*e*G,H[1],H[2]-x*o.v*e*G,m*o.v*.82,tt(-.2,.5),x*o.v*.82,.1*D,.36*D,.05,W.r*1.5+.25,W.g*1.5+.25,W.b*1.5+.25,0,0);i.add(H[0],H[1],H[2],.55*D,W.r*1.1+.5,W.g*1.1+.5,W.b*1.1+.5,0,0)}let R=!o.air&&(o.drift>.3?Math.min(1,Math.abs(o.vl||0)/9):o.in.b&&o.v>24?.28:Math.abs(o.vl||0)>4.2?.3:0);for(let B of[0,1]){let W=L((B?1:-1)*p.tr[1],.2,p.wb[1]);if(this.skid(h,B,W,o.y+.028,R*.7,m,x),R>.12&&Math.random()<(this.std?.36:.18)*I*Math.min(1,R+.25)){let D=Ht.theme==="sanayi"?.72:.86;this.flip.add({gy:o.y,x:W[0],y:W[1]+.1,z:W[2],vx:m*o.v*.3+tt(-1,1),vz:x*o.v*.3+tt(-1,1),vy:tt(.5,1.7),dr:1.1,L:tt(.8,1.7),s0:.6,s1:tt(2.2,3.9),f0:24,f1:35,h:0,r:D,g:D*.99,b:D*.97,a:.3*R+.03,rot:tt(0,6),vr:tt(-.6,.6)})}}if(o.shock>0&&Math.random()<.7*I){let B=L(tt(-1,1),tt(.3,1.4),tt(-2,2));this.part(B[0],B[1],B[2],m*o.v+tt(-3,3),tt(-2,3),x*o.v+tt(-3,3),.18,1.5,.4,.5,1.4,3,0,4,{rot:tt(0,6)})}let N=o.hp/ri[o.car].hp;if(N<.45&&Math.random()<(this.std?.3:.14)*I*(1.2-N)){let B=L(tt(-.3,.3),p.hood[1]-.2,p.wb[0]),W=N<.2;this.flip.add({x:B[0],y:B[1],z:B[2],vx:m*o.v*.62,vz:x*o.v*.62,vy:tt(1,2.4),L:tt(.6,1.1),s0:W?.7:.5,s1:tt(1.8,3),f0:W?5:21,f1:35,h:W?1.2:0,r:.15,g:.145,b:.14,a:W?.9:.5,dr:.8,rot:tt(-1,1)})}}}),e>0&&(this.flip.update(e),this.spk.update(e),this.deb.update(e,(o,h)=>{let c=this.wm[o][1];c.count<64&&c.setMatrixAt(c.count++,h)}));for(let o of this.wm)for(let h of o)h.visible=h.count>0,h.count&&(h.instanceMatrix.needsUpdate=!0);for(let o of[this.dSh,this.dUG,this.dHL])o.count=t.cars.length,o.visible=o.count>0,o.instanceMatrix.needsUpdate=!0;this.skD&&(this.skD=0,this.sk.geometry.attributes.position.needsUpdate=this.sk.geometry.attributes.al.needsUpdate=!0);for(let o of this.bl)o.l>0&&(o.l-=e,o.m.visible=o.l>0&&Math.random()<.8);this.wv=this.wv.filter(o=>{let h=t.cars[o.c];return o.r+=44*e,o.r<18&&h}),this.wave.forEach((o,h)=>{let c=this.wv[h];if(o.visible=!!c,c){let f=t.cars[c.c];o.position.set(f.x,f.y+.3,f.z),o.scale.set(c.r,c.r*.42,c.r),o.material.uniforms.a.value=.55*(1-c.r/19)}}),this.dUG.instanceColor&&(this.dUG.instanceColor.needsUpdate=!0);{let o=0,h={};for(let c of t.shots){let f=yn[c.k],u=this.lp[c.id]||[c.x,c.y,c.z],d=c.x-u[0],p=c.y-u[1],v=c.z-u[2],g=Math.hypot(d,p,v);if(h[c.id]=[c.x,c.y,c.z],c.k==="gudum"){let m=this.ms[o++];m&&(m.visible=!0,m.position.set(c.x,c.y,c.z),g>.05&&m.rotation.set(-Math.atan2(p,Math.hypot(d,v)),Math.atan2(d,v),a*5));let x=g>.05?d/g:0,_=g>.05?v/g:0;if(i.add(c.x-x*.75,c.y,c.z-_*.75,1.5,1.9,1.05,.4,0,0),i.add(c.x-x*.7,c.y,c.z-_*.7,.55,3.4,2.8,1.9,0,0),e>0)for(let y=0;y<(this.std?2:1);y++){let A=y/2;this.flip.add({x:c.x-d*A-x,y:c.y-p*A+tt(-.06,.06),z:c.z-v*A-_,vx:tt(-.5,.5),vy:tt(.1,.7),vz:tt(-.5,.5),L:tt(.55,.95),s0:.4,s1:tt(1.3,2),f0:y?22:7,f1:35,h:y?0:.9,r:.62,g:.61,b:.6,a:.42,rot:tt(0,6)})}}else if(i.add(c.x,c.y,c.z,1.1,f.r*1.5,f.g*1.5,f.b*1.3,0,0),e>0&&g>.1)for(let m=0;m<2;m++)this.spk.add(c.x-d*m*.5,c.y,c.z-v*m*.5,d/e*.25,tt(-.4,.6),v/e*.25,.12,c.y-2,.07,1.5)}for(this.lp=h;o<this.ms.length;o++)this.ms[o].visible=!1}this.mi.forEach((o,h)=>{let c=t.mines[h];if(o.visible=!!c,!c)return;o.position.set(c.x,c.y+.1,c.z);let f=yn.mayin,u=Math.sin(a*9+c.x)>.1?1:.12;i.add(c.x,c.y+.42,c.z,.7*u+.2,2.6*u,.22*u,.16*u,0,0),i.add(c.x,c.y+.2,c.z,2.6,.26*u,.03*u,.03*u,0,0),i.add(c.x,c.y+1.7,c.z,.95,f.r*.8,f.g*.8,f.b*.8,.35,8+dr.indexOf("mayin"))}),this.domes.forEach((o,h)=>{let c=t.domes[h];if(o.visible=!!c&&!(c.arm>0),c&&c.arm>0&&i.add(c.x,c.y+.5,c.z,9*(1+c.arm),.3,.9,2,0,1),o.visible){if(o.position.set(c.x,c.y,c.z),o.scale.set(4.6,5.2,4.6),e>0&&Math.random()<e*5){let f=tt(0,6.28),u=tt(.6,3.9);this.bolt(c.x+Math.cos(f)*u,c.y,c.z+Math.sin(f)*u,tt(5,9),1)}if(e>0&&Math.random()<.35){let f=yn.simsek,u=tt(0,6.28);this.part(c.x+Math.cos(u)*3.4,c.y+tt(.3,4),c.z+Math.sin(u)*3.4,0,0,0,.14,3,1.5,f.r*2,f.g*2.4,f.b*2.6,0,4,{rot:tt(0,6)})}i.add(c.x,c.y+.4,c.z,8,.03,.12,.3,0,0)}}),this.domeM.uniforms.a.value=.2+.1*Math.sin(a*17)*Math.sin(a*41);for(let o of this.P){if(o.l-=e,o.l<=0)continue;if(o.vy-=o.gr*e,o.dr){let u=Math.exp(-o.dr*e);o.vx*=u,o.vy*=u,o.vz*=u}o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e;let h=1-o.l/o.L,c=1-h*h,f=o.k===2&&o.a>0&&o.r<1?o.a*c*1.05:c;i.add(o.x,o.y,o.z,_v(o.s0,o.s1,h),o.r*f,o.g*f,o.b*f,o.a*c,o.k,o.rot)}this.P=this.P.filter(o=>o.l>0),this.rings=this.rings.filter(o=>{if(o.l-=e,o.l<=0)return o.m.visible=!1,!1;let h=1-o.l/o.L,c=1-Math.pow(1-h,3);return o.m.scale.set(o.r*c,8*(1-h)+1,o.r*c),o.m.material.uniforms.a.value=(1-h)*2,!0}),i.end()}drawViews(t,e){let i=this.r;i.setScissorTest(!0);for(let s of this.views){let r=Math.round(s.rect[0]*t),a=Math.round(s.rect[1]*e),l=Math.round(s.rect[2]*t),o=Math.round(s.rect[3]*e),h=i.getRenderTarget();if(h?(h.viewport.set(r,a,l,o),h.scissor.set(r,a,l,o),h.scissorTest=!0,i.setRenderTarget(h)):(i.setViewport(r,a,l,o),i.setScissor(r,a,l,o)),s.cam.aspect!==l/o&&(s.cam.aspect=l/o),s.cam.updateProjectionMatrix(),this.world.sky.position.copy(s.cam.position),this.std){let p=this.views.length<=(this.q==="yuksek"?2:1);this.sun.castShadow!==p&&(this.sun.castShadow=p);let v=new V(0,0,-1).applyQuaternion(s.cam.quaternion);v.y=0,v.normalize().multiplyScalar(this.shK*.62);let g=2*this.shK/this.sun.shadow.mapSize.x,m=this.sun.target.position;m.copy(s.cam.position).add(v),m.x=Math.round(m.x/g/8)*g*8,m.y=Math.round(m.y*2)/2,m.z=Math.round(m.z/g/8)*g*8,this.sun.position.copy(m).addScaledVector(this.sd,210),this.sun.target.updateMatrixWorld()}for(let p of this.cars)for(let v of p.lv)for(let g of v.children)g.name==="glass"&&(g.visible=!(s.mode===3&&this.cars[s.own]===p));let c=s.own!==void 0&&this.cars[s.own],f=c&&s.mode===4&&c.g.visible;f&&this.hideCars([s.own],!0);let u=this.views.length>2?8:this.q==="yuksek"?15:10;for(let p of this.cars)p.lod.levels[1].distance=this.q==="dusuk"?c===p&&this.views.length===1?14:7:u;this.sp.m.material.uniforms.me.value=s.own===void 0?-1:s.own,this.lines.visible=(s.sp||0)>.02,this.lines.material.uniforms.a.value=s.sp||0,this.lines.material.uniforms.c.value.set(s.spc||"#ffffff"),this.sp.m.material.uniformsNeedUpdate=!0,i.clear();let d=[];if(s.own!==void 0&&!(s.mode>1)&&!s.back){let p=s.cam.position,v=this.cars[s.own].g,g=s.camH||0,m=Math.sin(g),x=Math.cos(g);this.cars.forEach((_,y)=>{if(y===s.own||!_.g.visible)return;let A=_.g.position.x-p.x,M=_.g.position.z-p.z,b=A*m+M*x,w=Math.abs(-A*x+M*m);b>-4&&b<4.3&&w<2.1&&d.push(y)}),d.length&&this.hideCars(d,!0)}{let p=this.q==="orta"&&this.views.length===1;i.shadowMap.autoUpdate=!p,p&&(this.sf=(this.sf||0)+1)%2&&(i.shadowMap.needsUpdate=!0)}i.render(this.s,s.cam),d.length&&this.hideCars(d,!1),f&&this.hideCars([s.own],!1),h&&(h.scissorTest=!1,h.viewport.set(0,0,t,e),h.scissor.set(0,0,t,e))}i.setScissorTest(!1),i.getRenderTarget()||i.setViewport(0,0,t,e)}hideCars(t,e){let i=this.zero||(this.zero=new me().makeScale(0,0,0)),s=this.sv=this.sv||{};for(let r of t){let a=this.cars[r];a.g.visible=!e;for(let l=0;l<a.wi.length;l+=2){let o=a.wi[l],h=a.wi[l+1],c=r*8+l;e?(s[c]=s[c]||new me,o.getMatrixAt(h,s[c]),o.setMatrixAt(h,i)):o.setMatrixAt(h,s[c]),o.instanceMatrix.needsUpdate=!0}}}draw(t){if(this.views=t,this.cmp){this.r.info.autoReset=!1,this.r.info.reset();let e=this.fin.u,i=t.length===1&&t[0].sp||0;e.b.value=Math.min(1,i*.9),e.vg.value=t.length===1?1:0,e.tm.value=this.time%1,this.cmp.render()}else this.drawViews(this.W,this.H)}},Jd=["Yak\u0131n takip","Uzak takip","Kaput","\u0130\xE7eriden","Tampon"],jl=class{constructor(){this.cam=new ni(60,1.7,.3,2600),this.h=null,this.sh=0,this.look=new V,this.dip=0,this.dv=0,this.n=0,this.e=new Vi(0,0,0,"YXZ"),this.pp=new V,this.lk=0}kick(t){this.sh=Math.min(1.2,this.sh+t)}land(t){this.dv-=Math.min(9,t*.45),t>11&&this.kick(Math.min(.5,(t-9)*.045))}update(t,e,i={}){let s=i.mode|0,r=Math.atan2(t.vl||0,Math.max(10,Math.abs(t.v)));(this.h===null||i.snap)&&(this.h=t.h,this.y=t.y,this.v=t.v,this.sd=0,this.nz=0,this.ph=t.h,this.yr=0);let a=t.h-r*.35-this.h;a=Math.atan2(Math.sin(a),Math.cos(a)),this.h+=a*(1-Math.exp(-e*(t.drift>.3?5.5:9)));let l=t.h-this.ph;l=Math.atan2(Math.sin(l),Math.cos(l)),this.ph=t.h,e>0&&(this.yr+=(l/e-this.yr)*(1-Math.exp(-e*5))),this.y+=(t.y-this.y)*(1-Math.exp(-e*(t.air?8:18))),this.v+=(t.v-this.v)*(1-Math.exp(-e*3.5)),this.sh*=Math.exp(-e*6);let o=t.nitro>0?1:t.bo?.6:0;this.nz+=(o-this.nz)*(1-Math.exp(-e*4)),this.dv+=(-120*this.dip-14*this.dv)*e,this.dip+=this.dv*e,this.n+=e*29;let h=Math.min(1.3,Math.max(0,this.v)/62),c=this.sh*this.sh*.42,f=v=>Math.sin(this.n*v)*Math.cos(this.n*v*.73+v)*c,u=i.geo,d=i.back?Math.PI:0,p;if(s<2||!u||t.dead>0){this.wr=(this.wr||0)+((t.dead>0?1:0)-(this.wr||0))*(1-Math.exp(-e*3));let v=s===1,g=u?Math.max(0,u.top-1.35)*.55:0,m=(v?7.9:5.5)+h*.55+this.nz*.45+g*1.6+this.wr*3.2+(u?Math.max(0,-u.zb-2.3)*.8:0),x=(v?2.75:1.95)+g+(t.air?.25:0)+this.wr*1.1,_=this.h+d,y=Math.sin(_),A=Math.cos(_),M=d?0:Math.max(-1.6,Math.min(1.6,-this.yr*2.1));this.cam.position.set(t.x-y*m+f(1.3),this.y+x+this.dip*.4+f(1.7),t.z-A*m+f(1.1)),this.look.set(t.x+y*8-A*M,this.y+(v?.9:1)+this.dip*.2,t.z+A*8+y*M),this.cam.near!==.3&&(this.cam.near=.3),this.cam.up.set(0,1,0),this.cam.lookAt(this.look),c>.01&&this.cam.rotateZ(f(.9)*.05),p=56+h*9+this.nz*7+(i.wide?4:0)}else{let v=s===2?u.hood:s===3?u.eye:u.front;this.e.set(t.pitch*(s===3?.85:1),t.h,-(t.roll||0)*(s===3?.7:1)),this.pp.set(v[0],v[1]+(t.sus||0)*.4+this.dip*.08,d&&s===4?u.back[0]-.1:v[2]).applyEuler(this.e),this.cam.position.set(t.x+this.pp.x+f(1.3)*.4,t.y+this.pp.y+f(1.7)*.4,t.z+this.pp.z+f(1.1)*.4),this.lk+=((d?0:-this.yr*.22-r*.3)-this.lk)*(1-Math.exp(-e*7)),this.e.set(-t.pitch*(s===3?.85:1)-.035,t.h+Math.PI+d+this.lk,(t.roll||0)*(s===3?.6:.85)),this.cam.quaternion.setFromEuler(this.e);let g=s===3?.05:.12;this.cam.near!==g&&(this.cam.near=g),p=(s===3?66:62)+h*8+this.nz*7}this.cam.fov+=(p-this.cam.fov)*(i.snap?1:1-Math.exp(-e*4.5)),this.sp=Math.max(0,h-.9)*.7+this.nz*.7}};function Zd(n,t,e){if(e.c===t.n)e.t==="hit"?n.kick(.4*Math.min(1.6,e.p)):e.t==="boom"?n.kick(1.2):e.t==="land"?n.land(e.p):e.t==="scrape"&&e.p>7&&n.kick(Math.min(.35,e.p*.014));else if((e.t==="boom"||e.t==="burst"&&e.k!=="atis")&&e.x!==void 0){let i=Math.hypot(e.x-t.x,e.z-t.z);i<22&&n.kick(.75*(1-i/22))}}var Yl=class{constructor(t){let e=this.r=new ua({canvas:t,antialias:!0});e.setPixelRatio(Math.min(2,devicePixelRatio||1)),e.toneMapping=or,e.toneMappingExposure=.8,e.shadowMap.enabled=!0,e.shadowMap.type=$n,this.s=new Pn,this.s.background=new Ut("#15171a"),this.s.fog=new Nr("#15171a",11,24);let i=jh(e,Ol.sanayi,1024);this.s.environment=Yh(e,i,1).texture,this.s.environmentIntensity=.62;let s=new er("#fff1e0",2.6);s.position.set(4,7,3),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16}),s.shadow.bias=-6e-4,s.shadow.radius=5,this.s.add(s),this.cam=new ni(27,1.6,.1,60),this.hlm=new Je({color:"#eef3f8"}),this.tl=new Je({color:"#b3120f"}),this.a=.7,this.g=null;let r=new se(new ds(26,48),new Si({color:"#2a2c2f",roughness:.42,metalness:.1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.s.add(r);let a=document.createElement("canvas");a.width=a.height=128;let l=a.getContext("2d"),o=l.createRadialGradient(64,64,20,64,64,64);o.addColorStop(0,"#fff"),o.addColorStop(1,"#000"),l.fillStyle=o,l.fillRect(0,0,128,128),this.ug=new se(new Be(4,6.4),new Je({map:new tn(a),blending:Ei,transparent:!0,depthWrite:!1})),this.ug.rotation.x=-Math.PI/2,this.ug.position.y=.01}set(t){let e=Gl(t.car),i=JSON.stringify(t)+e.has0;if(i===this.k)return;if(this.k=i,this.g){this.s.remove(this.g);for(let f of this.ms)f.dispose()}let s=iu("yuksek",vi[t.col],t.kap),r=va("yuksek",null),a=e.has0?0:1,l=nu(e,a,s,this.hlm,this.tl);this.ms=[s.paint,s.det,s.glass,r];let o=$h[t.rim|0],h=o<0?e:Gl(o);for(let f=0;f<4;f++){let u=new se(h.wh[a],r),d=f<2,p=f%2?1:-1,v=d?e.wr:e.wrr;u.rotation.order="YXZ",u.position.set(p*e.tr[d?0:1],v,e.wb[d?0:1]),u.scale.setScalar(v),u.rotation.y=(d?.3:0)+(p>0?0:Math.PI),u.castShadow=!0,l.add(u)}let c=ga[t.neon|0][1];this.ug.visible=!!c,c&&this.ug.material.color.set(c==="oto"?vi[t.col]:c).multiplyScalar(.4),l.add(this.ug),this.s.add(l),this.g=l}draw(t){let e=this.r.domElement,i=e.clientWidth,s=e.clientHeight;if(!i||!s||!this.g)return;(this.w!==i||this.h!==s)&&(this.w=i,this.h=s,this.r.setSize(i,s,!1),this.cam.aspect=i/s,this.cam.updateProjectionMatrix()),this.a+=t*.35;let r=Math.max(9,13.5/this.cam.aspect);this.cam.position.set(Math.sin(this.a)*r,1.9,Math.cos(this.a)*r),this.cam.lookAt(0,.62,0),this.r.render(this.s,this.cam)}};var Qd=new URLSearchParams(location.search),tp=window.VOLTAJ_AYAR||{},$d=Qd.get("mq"),Sv=$d?[$d]:tp.mqtt||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],xr=new TextEncoder,wv=new TextDecoder,Jl=n=>{let t=xr.encode(n);return[t.length>>8,t.length&255,...t]},Zl=(n,t)=>{let e=t.length,i=[];do{let r=e&127;e>>=7,e&&(r|=128),i.push(r)}while(e);let s=new Uint8Array(1+i.length+t.length);return s[0]=n,s.set(i,1),s.set(t,1+i.length),s},Tv=self.crypto&&crypto.subtle,hu=class{constructor(t){this.q=Promise.resolve(),this.last=0,this.ready=Tv?(async()=>{let e=await crypto.subtle.importKey("raw",xr.encode(t),"PBKDF2",!1,["deriveBits"]),i=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:xr.encode("voltaj-v2"),iterations:6e4,hash:"SHA-256"},e,384));this.topic="voltaj/v2/"+[...i.slice(0,16)].map(s=>s.toString(16).padStart(2,"0")).join(""),this.k=await crypto.subtle.importKey("raw",i.slice(16),"AES-GCM",!1,["encrypt","decrypt"])})():Promise.reject(Error("https")),this.ready.catch(()=>{})}seal(t,e,i){t=Object.assign({},t,{_n:this.last=Math.max(this.last+1,Date.now())}),this.q=this.q.then(async()=>{let s=crypto.getRandomValues(new Uint8Array(12)),r=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:s,additionalData:xr.encode(e)},this.k,xr.encode(JSON.stringify(t)))),a=new Uint8Array(12+r.length);a.set(s),a.set(r,12),i(a)}).catch(()=>{})}async open(t,e){if(t.length<29||t.length>6e4)return null;try{return JSON.parse(wv.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12),additionalData:xr.encode(e)},this.k,t.slice(12))))}catch{return null}}},uu=class{constructor(t,e,i,s){this.url=t,this.topics=e,this.on=i,this.up=s,this.ok=!1,this.dead=!1,this.open()}open(){if(this.dead)return;let t;try{t=this.w=new WebSocket(this.url,"mqtt")}catch{return}t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>t.send(Zl(16,[...Jl("MQTT"),4,2,0,40,...Jl("vj"+Math.random().toString(36).slice(2,12))])),t.onmessage=e=>{let i=new Uint8Array(e.data),s=new Uint8Array(this.buf.length+i.length);s.set(this.buf),s.set(i,this.buf.length),this.buf=s,this.read()},t.onclose=()=>{this.ok=!1,clearInterval(this.pi),this.up&&this.up(!1),this.dead||setTimeout(()=>this.open(),2500)}}read(){for(;;){let t=this.buf;if(t.length<2)return;let e=1,i=0,s=0,r;do{if(e>=t.length)return;r=t[e++],i|=(r&127)<<s,s+=7}while(r&128);if(t.length<e+i)return;let a=t[0]>>4,l=t.slice(e,e+i);if(this.buf=t.slice(e+i),a===2){if(l[1]!==0)continue;let o=[0,1];for(let h of this.topics)o.push(...Jl(h),0);this.w.send(Zl(130,o)),this.pi=setInterval(()=>{try{this.w.send(Zl(192,[]))}catch{}},25e3)}else if(a===9)this.ok=!0,this.up&&this.up(!0);else if(a===3){let o=l[0]<<8|l[1];this.on(l.slice(2+o),this)}}}pub(t,e){if(!this.ok||this.w.readyState!==1)return;let i=Jl(t),s=new Uint8Array(i.length+e.length);s.set(i),s.set(e,i.length),this.w.send(Zl(48,s))}close(){this.dead=!0;try{this.w.close()}catch{}}},Av={iceServers:tp.ice||[{urls:"stun:stun.l.google.com:19302"}]},Ev=typeof RTCPeerConnection<"u"&&!Qd.has("nortc"),Rv=n=>new Promise(t=>{if(n.iceGatheringState==="complete")return t();let e=setTimeout(t,1800);n.addEventListener("icegatheringstatechange",()=>{n.iceGatheringState==="complete"&&(clearTimeout(e),t())})});var $l=class{constructor(t,e,i,s){this.id=e,this.key=i,this.h=s,this.last=0,this.ping=0,this.m=[],this.n=0,this.w=Math.random().toString(36).slice(2,9),this.box=new hu(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=Sv.map(r=>new uu(r,[this.T+"/p/"+e],(a,l)=>this.box.open(a,e).then(o=>{!o||!(o._n>this.n)||(this.n=o._n,!this.use&&o.t!=="q"&&(this.use=l),this.on(o))}),a=>{a&&s.up()}))},()=>s.fail()),this.iv=setInterval(()=>{!this.joined||this.off||(this.k=(this.k||0)+1,this.kt=performance.now(),this.send({t:"p",p:this.k}),Date.now()-this.last>4e3&&(this.use=null,s.lost()))},1e3)}stop(){this.off=!0,clearInterval(this.iv),this.pc&&this.pc.close();for(let t of this.m)t.close()}on(t){if(!this.off){if(this.last=Date.now(),t.t==="q"){t.k===this.k&&(this.ping=performance.now()-this.kt);return}if(t.t==="baska"){t.w!==this.w&&(this.stop(),this.h.other());return}if(t.t==="ans"){this.pc&&this.pc.signalingState==="have-local-offer"&&this.pc.setRemoteDescription({type:"answer",sdp:t.sdp}).catch(()=>{});return}this.h.msg(t)}}get direct(){return!!(this.r&&this.r.readyState==="open")}async rtc(){if(!(!Ev||this.direct||this.busy||this.off)){this.busy=!0;try{this.pc&&this.pc.close();let t=this.pc=new RTCPeerConnection(Av),e=t.createDataChannel("f",{ordered:!1,maxRetransmits:0}),i=t.createDataChannel("r");e.onmessage=i.onmessage=s=>{try{this.on(JSON.parse(s.data))}catch{}},i.onopen=()=>{this.r=i,this.f=e,this.tries=0,this.h.direct(!0)},i.onclose=()=>{this.r===i&&(this.r=this.f=null,this.h.direct(!1),setTimeout(()=>this.rtc(),1200))},await t.setLocalDescription(await t.createOffer()),await Rv(t),this.relay({t:"offer",sdp:t.localDescription.sdp})}catch{}setTimeout(()=>{this.busy=!1,!this.direct&&(this.tries=(this.tries||0)+1)<4&&this.rtc()},7e3)}}relay(t){this.box.seal(Object.assign({},t,{_i:this.id,_k:this.key,_w:this.w}),"h",e=>{if(this.use)this.use.pub(this.T+"/h",e);else for(let i of this.m)i.pub(this.T+"/h",e)})}send(t,e){let i=e?this.f||this.r:this.r;i&&i.readyState==="open"?i.send(JSON.stringify(t.t==="hi"?Object.assign({_w:this.w},t):t)):this.relay(t)}};var Mn=(n,t,e)=>n<t?t:n>e?e:n,vr=[1100,2e3,3200,4700,6400,8200],ep=[0,1,2,3,0,0,2,3,3,2,0,1],Ql=[0,15,25,35.5,47,59,96],tc=class{constructor(){this.on=!0,this.eng=[],this.v={motor:.6,efekt:.8},this.B=null,this.last={}}start(){if(this.x){this.x.resume&&this.x.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-16,this.out.ratio.value=5,this.g=e.createGain(),this.g.gain.value=this.on?.85:0,this.out.connect(this.g),this.g.connect(e.destination),this.mo=e.createGain(),this.fx=e.createGain(),this.mo.connect(this.out),this.fx.connect(this.out),this.vol(),e.resume&&e.resume(),Bd().then(i=>{let s=new DataView(i),r=s.getUint32(0,!0),a=s.getUint32(4,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,r))),o=8+r;this.B={};for(let h of l){let c=new Int16Array(i,o+h.o*2,h.n),f=e.createBuffer(1,h.n,a),u=f.getChannelData(0);for(let d=0;d<h.n;d++)u[d]=c[d]/32768;this.B[h.k]=f}}).catch(()=>{})}vol(t,e){t!==void 0&&(this.v.motor=t),e!==void 0&&(this.v.efekt=e),this.x&&(this.mo.gain.value=this.v.motor*this.v.motor*1.5,this.fx.gain.value=this.v.efekt*this.v.efekt*1.35)}mute(t){this.on=!t,this.x&&(this.g.gain.value=t?0:.85)}loop(t,e){let i=this.x,s=i.createBufferSource(),r=i.createGain();return s.buffer=this.B[t],s.loop=!0,r.gain.value=0,s.connect(r),r.connect(e),s.start(0,Math.random()*s.buffer.duration*.9),{s,g:r}}play(t,e=1,i=1,s=0,r=0){if(!this.B||!this.B[t]||e<.02)return;let a=this.x,l=a.currentTime;if(this.last[t]&&l-this.last[t]<.045)return;this.last[t]=l;let o=a.createBufferSource(),h=a.createGain();o.buffer=this.B[t],o.playbackRate.value=i*(.96+Math.random()*.08),h.gain.value=Math.min(1,e);let c=o;if(r){let f=a.createBiquadFilter();f.type="lowpass",f.frequency.value=r,c.connect(f),c=f}if(s&&a.createStereoPanner){let f=a.createStereoPanner();f.pan.value=Mn(s,-.8,.8),c.connect(f),c=f}c.connect(h),h.connect(this.fx),o.start()}mk(t){let e=this.x,i=ep[t.car||0],s=e.createBiquadFilter(),r=e.createGain();return s.type="lowpass",s.frequency.value=900,s.Q.value=.3,r.gain.value=0,s.connect(r),r.connect(this.mo),{t:i,f:s,g:r,L:vr.map(l=>this.loop("e"+i+"_"+l,s)),sk:this.loop("lastik",this.fx),wi:this.loop("ruzgar",this.fx),ro:this.loop("yol",this.fx),rpm:1100,gear:1,cut:0,ld:0}}kill(t){for(let e of[...t.L,t.sk,t.wi,t.ro]){try{e.s.stop()}catch{}e.g.disconnect()}t.g.disconnect()}engines(t){if(!this.x||!this.B)return;let e=this.x.currentTime,i=Mn(e-(this.te||e),0,.1);for(this.te=e;this.eng.length>t.length;)this.kill(this.eng.pop());t.forEach((s,r)=>{let a=this.eng[r];(!a||a.t!==ep[s.car||0])&&(a&&this.kill(a),a=this.eng[r]=this.mk(s));let l=1/Math.sqrt(t.length),o=Math.max(0,Math.abs(s.v)),h=s.dead>0||s.dead===8,c=a.t===3?8300:a.t===0?7400:6300;!h&&!s.air&&(o>Ql[a.gear]*1&&a.gear<6?(a.gear++,a.cut=.13,this.play("vites",.16*l)):a.gear>1&&o<Ql[a.gear-1]*.86&&a.gear--);let f=Ql[a.gear-1]*.52,u=Mn((o-f)/(Ql[a.gear]-f),0,1),d=(s.in&&s.in.g||s.bo||s.nitro>0)&&!(s.in&&s.in.b&&!(s.drift>.3))?1:0,p=1050+(c-1050)*(.24+.76*u)*(a.gear===1?Mn(o/7+.3,.3,1):1);s.air&&d&&(p=c*.97),s.drift>.3&&(p=Math.min(c,p*1.08)),o<1.5&&(p=d?2600:1050),a.cut=Math.max(0,a.cut-i),a.rpm+=(p-a.rpm)*(1-Math.exp(-i*(a.cut>0?22:10))),a.ld+=((a.cut>0?.15:d?1:.28)-a.ld)*(1-Math.exp(-i*14));let v=Mn(a.rpm,900,9e3),g=0;for(;g<4&&v>vr[g+1];)g++;let m=Mn((v-vr[g])/(vr[g+1]-vr[g]),0,1);a.L.forEach((_,y)=>{_.s.playbackRate.setTargetAtTime(Mn(v/vr[y],.45,2.2),e,.02),_.g.gain.setTargetAtTime(y===g?Math.cos(m*1.5708):y===g+1?Math.sin(m*1.5708):0,e,.03)}),a.f.frequency.setTargetAtTime((520+v*.36)*(.55+.75*a.ld),e,.04),a.g.gain.setTargetAtTime(h?0:(.13+.27*a.ld+.06*v/8e3)*l*(s.car===8?.3:1),e,.05);let x=s.drift>.3&&!s.air?Mn(Math.abs(s.vl||0)/17,0,1):s.in&&s.in.b&&o>18&&!s.air?.35:!s.air&&Math.abs(s.vl||0)>3.4?.16:0;a.sk.g.gain.setTargetAtTime(h?0:x*.17*l,e,.07),a.sk.s.playbackRate.setTargetAtTime(.82+x*.16+o/600,e,.08),a.wi.g.gain.setTargetAtTime(h?0:Math.pow(o/65,2)*.13*l*(s.bo||s.nitro>0?1.5:1),e,.1),a.wi.s.playbackRate.setTargetAtTime(.7+o/110,e,.1),a.ro.g.gain.setTargetAtTime(h||s.air?0:Mn(o/60,0,1)*.13*l,e,.05),a.ro.s.playbackRate.setTargetAtTime(.6+o/90,e,.1)})}events(t,e){if(!this.x||!this.B)return;let i=0;for(let s of t){let r=e(s),a=(o,h,c,f)=>this.play(o,h*r*r,c,0,f||(r<.55?1400+r*5e3:0)),l=r>.9;if(s.t==="beep"?this.play("say",.5):s.t==="go"&&this.play("basla",.6),s.t==="kill"&&l&&this.play("al",.5,.7),!(r<.12))switch(s.t){case"boom":a("patla",1),a("patla2",.55,.62),this.play("carp",.5*r*r,.7,0,r<.55?1800:0),setTimeout(()=>{a("kirik",.32,.9),a("carp2",.35,.75)},190),setTimeout(()=>a("carp",.3,.62),620);break;case"burst":s.k==="varil"?a("varil",.9):s.k==="atis"?a("carp2",.4,1.3):a("patla2",.8);break;case"wave":a("dalga",.7);break;case"hit":a(s.p>1.2?"carp":"carp2",.6,s.p>1.2?.85:1),s.p>1.2&&a("kirik",.22,1.1);break;case"scrape":i++<2&&(s.p>9?(a("carp",Math.min(.7,s.p*.03),1.05-Math.min(.35,s.p*.012)),s.p>16&&a("kirik",Math.min(.3,s.p*.011),1.05),a("surt",Math.min(.3,s.p*.014),.8)):a("surt",Math.min(.28,.05+s.p*.02)));break;case"pick":l&&this.play("al",.35);break;case"use":({nitro:()=>a("nitro",.65),gudum:()=>a("fuze",.6),atis:()=>a("atis",.5),kalkan:()=>a("kalkan",.45),tamir:()=>a("tamir",.45),mayin:()=>a("mayin",.5),simsek:()=>a("mayin",.3)}[s.k]||(()=>{}))();break;case"bolt":a("simsek",.75);break;case"zap":a("carp2",.4,1.4);break;case"block":a("kalkan",.4,1.3);break;case"sbreak":s.q||a("kirik",.55);break;case"land":s.p>4&&a("inis",Math.min(.6,s.p*.035));break;case"fall":a("patla2",.5,.6);break;case"near":case"dodge":l&&this.play("gec",.5);break;case"jumpok":break;case"lock":l&&this.play("kilit",.4);break;case"lap":l&&this.play("tur",.4);break;case"fin":l&&this.play("bitis",.6);break;case"cyc":l&&this.play("kilit",.22,1.3)}}}alarm(t){if(!this.x||!this.B)return;let e=this.x.currentTime;t<150&&e>(this.al||0)&&(this.al=e+Mn(t/110,.16,.7),this.play("uyari",.3,t<30?1.25:1))}ambient(t,e){if(!this.x||!this.B)return;let i=this.x.currentTime;if(!this.am){this.am={};for(let s of["deniz","sehir"])this.am[s]=this.loop(s,this.fx)}this.am.deniz.g.gain.setTargetAtTime(t==="sahil"?.09*e:0,i,.8),this.am.sehir.g.gain.setTargetAtTime(t==="sahil"?0:.07*e,i,.8)}};var de=(n,t,...e)=>{let i=document.createElement(n);t&&(i.className=t);for(let s of e)s!=null&&i.append(s);return i},Ge=(n,t)=>{t=String(t),n._v!==t&&(n._v=t,n.textContent=t)};var ec=class{constructor(t=300){let e=1e9,i=-1e9,s=1e9,r=-1e9;for(let d=0;d<oe;d++)e=Math.min(e,Qe[d]),i=Math.max(i,Qe[d]),s=Math.min(s,ti[d]),r=Math.max(r,ti[d]);e-=20,i+=20,s-=20,r+=20,this.x0=e,this.z0=s,this.c=de("canvas","map");let a=this.k=(t-28)/(i-e);this.c.width=t,this.c.height=Math.round((r-s)*a+28);let l=this.b=document.createElement("canvas");l.width=t,l.height=this.c.height;let o=l.getContext("2d");o.lineJoin="round";let h=()=>{o.beginPath();for(let d=0;d<=oe;d+=4){let[p,v]=this.p(Qe[d%oe],ti[d%oe]);d?o.lineTo(p,v):o.moveTo(p,v)}o.closePath()};h(),o.strokeStyle="rgba(14,16,18,.7)",o.lineWidth=12,o.stroke(),h(),o.strokeStyle="#eceef0",o.lineWidth=5,o.stroke(),o.lineWidth=3,o.strokeStyle="#e3bb4f",o.beginPath();let c=0;for(let d=0;d<oe;d+=2){let p=Ti[d];if(p!==p||Math.abs(p)<9){c=0;continue}let[v,g]=this.p(Qe[d]-Fi[d]*p,ti[d]+Ui[d]*p);c++?o.lineTo(v,g):o.moveTo(v,g)}o.stroke();let[f,u]=this.p(Qe[0],ti[0]);o.fillStyle="#c8371f",o.fillRect(f-2.5,u-10,5,20)}p(t,e){return[this.c.width-14-(t-this.x0)*this.k,this.c.height-14-(e-this.z0)*this.k]}draw(t,e){let i=this.c.getContext("2d");i.clearRect(0,0,this.c.width,this.c.height),i.drawImage(this.b,0,0);let s=(r,a,l)=>{let[o,h]=this.p(r.x,r.z);i.beginPath(),i.arc(o,h,a,0,7),i.fillStyle=l,i.fill()};for(let r of t)r!==e&&!r.human&&s(r,4.5,vi[r.col]);for(let r of t)r!==e&&r.human&&(s(r,8,"#fff"),s(r,6,vi[r.col]));e&&(s(e,10,"#fff"),s(e,7,vi[e.col]))}};var Cv=[["H\u0131z",n=>(n.top-58)/10],["\u0130vme",n=>(n.acc-19)/15],["Yol tutu\u015F",n=>(n.grip-36)/23],["Z\u0131rh",n=>n.hp/330],["Drift",n=>n.dr/1.65]],ic=class{constructor(t,e,i,s){this.o=e,this.xp=i,this.on=s;let r=this.cv=de("canvas","gcv");r.setAttribute("aria-label","Se\xE7ili ara\xE7"),this.nm=de("b","gn"),this.tg=de("span","gt"),this.kl=de("p","gk");let a=(h,c,f)=>{let u=de("button","",h);return u.type="button",u.setAttribute("aria-label",f),u.onclick=c,u};this.cm=de("div","gst"),this.list=de("div","gl",...ri.map((h,c)=>{let f=de("button","gc",de("b","",h.name),de("span","",h.tag));return f.type="button",f.onclick=()=>this.pick(c),f}));let l=(h,c,f)=>de("div","gr",de("small","",f),de("div","gsw",...c.map((u,d)=>{let p=de("button");return p.type="button",p._k=h,p._i=d,p.style.background=u==="oto"?"linear-gradient(135deg,#a3161c,#12427e)":u||"#3a4046",p.setAttribute("aria-label",f+" "+(d+1)),p.onclick=()=>{this.o[h]=d,this.draw(1)},p}))),o=(h,c,f)=>{let u=de("b"),d=de("div","gr gop",de("small","",f),de("div","",a("\u2039",()=>p(-1),"\xD6nceki "+f),u,a("\u203A",()=>p(1),"Sonraki "+f))),p=v=>{this.o[h]=(this.o[h]+v+c.length)%c.length,this.draw(1)};return d._u=()=>{u.textContent=c[this.o[h]]},d};this.ops=[o("kap",Nd,"Kaplama"),o("rim",kd,"Jant")],this.sws=[l("col",vi.slice(0,10),"Renk"),l("neon",ga.map(h=>h[1]),"Neon"),l("nit",Ll.map(h=>h[1]),"Nitro")],t.replaceChildren(de("div","gv",r,de("div","gh",this.nm,this.tg),a("\u2039",()=>this.nav(-1),"\xD6nceki ara\xE7"),a("\u203A",()=>this.nav(1),"Sonraki ara\xE7")),this.kl,this.cm,this.list,...this.sws,...this.ops),t.querySelectorAll(".gv>button")[0].className="gp",t.querySelectorAll(".gv>button")[1].className="gp r",this.see=e.car,this.draw()}open(t){return this.xp()>=ri[t].xp}nav(t){this.pick((this.see+t+ri.length)%ri.length)}pick(t){this.see=t,this.open(t)?(this.o.car=t,this.draw(1)):this.draw()}draw(t){let e=ri[this.see],i=ri[this.o.car],s=this.open(this.see);this.nm.textContent=e.name,this.tg.textContent=e.tag,this.kl.textContent=s?"":`Kilitli: ${e.xp.toLocaleString("tr")} puanda a\xE7\u0131l\u0131r. \u015Eu an ${this.xp().toLocaleString("tr")} puan\u0131n var.`,this.cm.replaceChildren(...Cv.map(([r,a])=>{let l=Math.max(.04,Math.min(1,a(e))),o=Math.max(.04,Math.min(1,a(i))),h=de("u"),c=de("i");return h.style.width=l*100+"%",c.style.left=o*100+"%",de("div","",de("small","",r),de("p","",h,this.see!==this.o.car?c:null))})),[...this.list.children].forEach((r,a)=>{r.className="gc"+(a===this.see?" on":"")+(this.open(a)?"":" kl")});for(let r of this.sws)for(let a of r.lastChild.children)a.classList.toggle("on",this.o[a._k]===a._i);for(let r of this.ops)r._u();t===1&&this.on(this.o)}async start(){if(this.raf||this.go)return;this.go=1;try{if(await Ul(!1),!this.go)return;this.sr||(this.sr=new Yl(this.cv)),Ul(!0).catch(()=>{})}catch{this.cv.style.display="none",this.go=0;return}if(this.go=0,this.raf)return;let t=performance.now(),e=i=>{this.raf=requestAnimationFrame(e),this.sr.set({...this.o,car:this.see}),this.sr.draw(Math.min(.1,(i-t)/1e3)),t=i};this.raf=requestAnimationFrame(e)}stop(){this.go=0,cancelAnimationFrame(this.raf),this.raf=0}},nc=n=>({car:Math.max(0,Math.min(ri.length-1,n.car|0)),col:Math.max(0,Math.min(9,n.col|0)),rim:Math.max(0,Math.min(3,n.rim|0)),neon:Math.max(0,Math.min(6,n.neon|0)),kap:Math.max(0,Math.min(5,n.kap|0)),nit:Math.max(0,Math.min(3,n.nit|0))});var bt=n=>document.getElementById(n),Gn=document.body,He={get(n){try{return localStorage.getItem("voltaj."+n)}catch{return null}},set(n,t){try{localStorage.setItem("voltaj."+n,t)}catch{}}},ap=location.hash.slice(1).toUpperCase().split("."),As=ap[0].replace(/[^A-Z0-9]/g,""),ui=Math.max(-1,Math.min(3,+ap[1]||0)),gu=0,yu=[0],ye=null,yi={st:0,g:0,b:0,n:0},ip="",fu=0,Pv=null,ns=null,_i=null,_r=null,Es=null,sc=0,Ma=[],Bn=new tc,On=!1,rn=!1,du=null,Ta=null,cc=!1,np=n=>{let t=new Uint8Array(n);return(self.crypto||{getRandomValues:e=>e.forEach((i,s)=>e[s]=Math.random()*256)}).getRandomValues(t),[...t].map(e=>(e%36).toString(36)).join("")},rc=He.get("id"),ac=He.get("key");(!rc||!ac)&&(rc="t"+np(11),ac=np(20),He.set("id",rc),He.set("key",ac));var uc=()=>+(He.get("xp")||0),op={};try{op=JSON.parse(He.get("gorunum")||'{"col":1}')}catch{}var re={name:He.get("ad")||"",...nc(op),oto:He.get("oto")!=="0",tilt:!1,inv:He.get("ters")==="1",ph:He.get("telekran")==="1"};ri[re.car].xp>uc()&&(re.car=0);window.K={get gar(){return Ts},get net(){return ye},st:yi,get R(){return ns},P:re,get W(){return _i}};var ws=n=>{let t=["dogrudan","kopuk","manuel"].filter(e=>Gn.classList.contains(e));n.split(" ")[0]!==Gn.className.split(" ")[0]&&window.scrollTo(0,0),Gn.className=n+" "+t.join(" ")},bu=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}};bt("ad").value=re.name;bt("kodg").value=As;As&&(bt("kodk").style.display="none");var Ts=new ic(bt("garaj"),re,uc,()=>{He.set("gorunum",JSON.stringify(nc(re))),ye&&ye.joined&&!rn&&_a()});Ts.start();var _a=()=>ye.send({t:"hi",name:re.name,...nc(re),xp:uc(),tv:ui,ph:re.ph?1:0,tasindi:gu});bt("katil").onclick=()=>{if(re.name=bt("ad").value.trim()||"Oyuncu",As=As||bt("kodg").value.toUpperCase().replace(/[^A-Z0-9]/g,""),As.length!==6){bt("hata").textContent="TV ekran\u0131ndaki 6 haneli kodu yaz.";return}He.set("ad",re.name),Bn.start(),bt("hata").textContent="Ba\u011Flan\u0131yor\u2026",bt("katil").disabled=!0;try{let e=document.documentElement,i=e.requestFullscreen||e.webkitRequestFullscreen,s=i&&i.call(e);s&&s.then&&s.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}catch{}if(ye)return _a();ye=new $l(As,rc,ac,{up(){_a()},lost(){cc=!0,fp=0,Gn.classList.add("kopuk"),_a()},other(){ya(),rn=!1,ws("giris"),bt("hata").textContent="Bu telefon ba\u015Fka bir sekmede oyuna kat\u0131ld\u0131. Buradan devam etmek i\xE7in sayfay\u0131 yenile.",bt("katil").disabled=!0},fail(){bt("hata").textContent="Telefon ba\u011Flant\u0131s\u0131 i\xE7in adres https olmal\u0131."},direct(e){Gn.classList.toggle("dogrudan",e),e&&(cc=!1)},msg:Iv});let n=0,t=setInterval(()=>{if(ye.joined)return clearInterval(t);++n>9?(clearInterval(t),bt("hata").textContent="TV bulunamad\u0131. Kodu ve internet ba\u011Flant\u0131s\u0131n\u0131 kontrol edip sayfay\u0131 yenile.",bt("katil").disabled=!1):_a()},1100)};function Iv(n){if(cc&&(cc=!1,Gn.classList.remove("kopuk")),n.t==="tasi"){ye.stop(),ye=null,As=n.room,ui=n.tv,gu=1,rn=!1,ya(),bt("hata").textContent="Di\u011Fer TV'nin yar\u0131\u015F\u0131na ge\xE7iliyor\u2026",ws("giris"),bt("katil").disabled=!1,bt("katil").click();return}if(n.t==="bilgi"){Ge(bt("bilgi-m"),n.m);return}if(n.t==="dolu"){bt("hata").textContent="Oda dolu (10 oyuncu).";return}if(n.t==="lob"){ye.joined||(ye.joined=!0,ye.rtc()),(n.me.col!==re.col||n.me.car!==re.car)&&(re.col=n.me.col,re.car=n.me.car,Ts.see=re.car,Ts.draw()),Ge(bt("no"),n.me.n),bt("no").style.background=vi[n.me.col],Ge(bt("adim"),n.me.name),Pv=n,gu=0,ui=n.me.tv,re.ph=!!n.me.ph,yu=n.tvs||[0],Su(),bt("tvekle").style.display=n.cap?"":"none",bt("kaptan").style.display=n.cap?"":"none",bt("bekle").style.display=n.cap?"none":"",Ge(bt("k-bot"),n.cfg.bots),Ge(bt("k-zor"),{kolay:"Kolay",orta:"Orta",zor:"Zor"}[n.cfg.diff]),Ge(bt("k-tur"),n.cfg.laps),Ge(bt("k-pist"),pa[n.cfg.pist].name),Ge(bt("pistad"),pa[n.cfg.pist].name+" \xB7 "+n.cfg.laps+" tur"),bt("hata").textContent="",bt("ol").replaceChildren(...n.pl.map(t=>{let e=de("i");return e.style.background=vi[t[2]],de("li",t[3]?"":"kop",e,t[0])})),bt("k-lobi").style.display=n.cap?"":"none",bt("k-tek").style.display=n.cap?"":"none",n.mode==="lobi"?(rn=!1,ya(),ws("lobi"),Ts.start()):n.mode==="yaris"&&!rn&&ws("lobi izle");return}if(n.t==="start"){Ta=n;let t=!rn||!pu||pu.no!==n.no,e=!t&&On===n.view;if(rn=!0,pu=n,e){ns&&(Ta=n);return}Ts.stop(),On=n.view,Es=n.me,Ma=[],t&&(yi.st=0),ws("yaris"+(On?" gor":"")),bt("slotlar").replaceChildren(...[0,1,2].map(()=>{let i=de("img");return de("div","slot",i,de("u"))})),Ge(bt("d-tur"),"TUR 1/"+n.laps),On?Dv(n):ya(),hc();return}if(n.t==="h"){Lv(n);return}if(n.t==="s"){ns&&ns.push(n.s,performance.now());return}if(n.t==="e"){for(let t of n.e)Ma.push(t),t.c===Es&&(t.t==="hit"||t.t==="boom")?bu(t.t==="boom"?[120,40,200]:60):t.c===Es&&/^(near|dtier|jumpok|land)$/.test(t.t)&&bu(18);On||(Ma=[]);return}if(n.t==="res"){if(rn=!1,ya(),ws("son"),Ge(bt("r-pos"),n.pos+"."),n.pts&&He.get("sonyaris")!==n.id){let t=uc(),e=t+n.pts;He.set("sonyaris",n.id),He.set("xp",e);let i=ri.filter(s=>s.xp>t&&s.xp<=e);Ge(bt("r-xp"),`+${n.pts} puan, toplam ${e.toLocaleString("tr")}`+(i.length?". A\xE7\u0131lan ara\xE7: "+i.map(s=>s.name).join(", "):"")),Ts.draw()}bt("r-l").replaceChildren(...n.res.map((t,e)=>{let i=de("i");return i.style.background=vi[t[1]],de("li",t[4]===Es?"ben":"",de("em","",e+1),i,de("b","",t[0]),de("s","",t[2]))}));return}}var pu=null,oc={},sp="";function Lv(n){Ge(bt("d-pos"),n.p),Ge(bt("d-n"),"/"+n.n),Ge(bt("d-tur"),n.f?"B\u0130TT\u0130":"TUR "+n.l+"/"+(Ta?Ta.laps:3)),Ge(bt("d-hiz"),n.v),bt("d-hp").style.width=n.hp+"%",bt("d-hp").style.background=n.hp<30?"#c9382c":n.hp<60?"#dba04a":"#8fd6a5",bt("d-bo").style.width=n.b+"%",bt("nitro").style.opacity=n.b>3?"":.45,oc=n;let t=n.w?"G\xDCD\xDCM "+n.wd+" m \xB7 KA\xC7":n.mi?"MAYIN "+n.mi+" m":"";Gn.classList.toggle("uyari",!!t),t&&Ge(bt("uyar"),t),n.w&&On&&Bn.alarm(n.wd),Ge(bt("d-pt"),n.pt+" puan");let e=n.s.join();if(e!==sp){sp=e,[...bt("slotlar").children].forEach((s,r)=>{let a=n.s[r];if(s.className="slot"+(a?" on":""),a){let l=a.slice(0,-1);s.firstChild.src=au(l),s.style.color=xi[l].col,s.lastChild.textContent=l==="atis"?a.slice(-1):""}else s.lastChild.textContent=""});let i=n.s[0]&&n.s[0].slice(0,-1);bt("ates").style.color=i?xi[i].col:"",Ge(bt("ates-ad"),i?xi[i].name:"Bo\u015F")}}var yr=+(He.get("kamera")||0),xu=!1,Sa=1,fc=()=>+(He.get("hassas")||1);async function Dv(n){try{if(await Gd("dusuk"),!rn||Ta!==n)return;Sa=1,_i||(_i=new Kl(bt("c"),"dusuk")),_i.load(n.track),du=new ec(220),bt("mapw").replaceChildren(du.c),ns=new Il(n.cars,n.track),_i.setCars(n.cars),ns.laps=n.laps,_r=new jl,hc(),cancelAnimationFrame(sc);let t=performance.now(),e=.75,i=0,s=0,r=0,a=l=>{sc=requestAnimationFrame(a);let o=Math.min(.1,(l-t)/1e3);t=l;let h=ns.sample(performance.now());if(!h)return;let c=h.cars[Es];c.lock=oc.k===void 0?-1:oc.k,c.lockT=oc.kt||0;let f=Ma;Ma=[],_i.events(f),_i.update(h,o);for(let u of f)Zd(_r,c,u);for(let u of f)u.t==="beep"&&vu(u.n),u.t==="go"&&vu("BAS GAZA!");if(_r.update(c,o,{mode:yr,geo:_i.geo[c.car],back:xu,snap:Sa}),Sa=0,_i.draw([{cam:_r.cam,rect:[0,0,1,1],own:Es,camH:_r.h,sp:_r.sp,mode:yr,back:xu}]),Bn.events(f,u=>u.c===Es?1:u.x===void 0?0:.6*(1-Math.hypot(u.x-c.x,u.z-c.z)/80)),Bn.engines([c]),Bn.x&&Bn.ambient(Ht.theme,.7),r++%5===0&&du.draw(h.cars,c),i+=o,s++,i>2){let u=i/s*1e3;i=s=0,u>22&&_i.qs>.45&&(_i.qs*=.82,hc())}};sc=requestAnimationFrame(a)}catch{On=!1,ws("yaris")}}function ya(){cancelAnimationFrame(sc),Bn.engines([]),Bn.x&&Bn.ambient(Ht.theme,0),ns=null}var rp;function vu(n){let t=bt("soz");t.textContent=n,t.className="on",clearTimeout(rp),rp=setTimeout(()=>t.className="",900)}function hc(){if(_i){_i.qs=_i.qs||.8;let n=Math.min(devicePixelRatio||1,2),t=innerWidth*n,e=innerHeight*n,i=Math.min(1,1280/Math.max(t,e));_i.resize(t*i,e*i,_i.qs)}}addEventListener("resize",()=>setTimeout(hc,80));var Rs=bt("dir"),Aa=null,_u=0,lp=bt("topuz"),lc=bt("halka");Rs.addEventListener("pointerdown",n=>{if(re.tilt)return;Aa=n.pointerId;try{Rs.setPointerCapture(Aa)}catch{}let t=Rs.getBoundingClientRect();_u=Math.max(t.left+84,Math.min(t.right-60,n.clientX)),lc.style.left=_u-t.left+"px",lc.style.top=n.clientY-t.top+"px",lc.classList.add("on"),cp(n)});var cp=n=>{if(n.pointerId!==Aa)return;let t=Math.max(-1,Math.min(1,(n.clientX-_u)/62));lp.style.transform=`translate(-50%,-50%) translateX(${t*52}px)`,yi.st=Math.max(-1,Math.min(1,Math.sign(t)*Math.pow(Math.max(0,Math.abs(t)-.05)/.95,1.35)*[.8,1,1.25][fc()]))};Rs.addEventListener("pointermove",cp);var hp=n=>{n.pointerId===Aa&&(Aa=null,yi.st=0,lp.style.transform="translate(-50%,-50%)",lc.classList.remove("on"))};Rs.addEventListener("pointerup",hp);Rs.addEventListener("pointercancel",hp);var ss=(n,t)=>{n.addEventListener("pointerdown",e=>{e.preventDefault();try{n.setPointerCapture(e.pointerId)}catch{}n.classList.add("bas"),t(1)});for(let e of["pointerup","pointercancel"])n.addEventListener(e,()=>{n.classList.remove("bas"),t(0)})},Mu=n=>t=>{t&&ye&&(ye.send({t:"a",k:n}),bu(12))};ss(bt("ates"),Mu("f"));ss(bt("arka"),Mu("b"));ss(bt("slotlar"),Mu("c"));var up=0;ss(bt("gaz"),n=>up=n);ss(bt("fren"),n=>yi.b=n);ss(bt("nitro"),n=>yi.n=n);ss(bt("kam"),n=>{n&&(yr=(yr+1)%5,Sa=1,He.set("kamera",yr),On?kv(Jd[yr]):ye.send({t:"a",k:"v"}))});ss(bt("geri"),n=>{xu=!!n,Sa=1,On||ye.send({t:"a",k:n?"r":"R0"})});var kv=n=>vu(n),fp=0,Nv=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function Uv(n){if(!re.tilt)return;let t=n.accelerationIncludingGravity;if(!t||t.x===null)return;let e=(screen.orientation&&screen.orientation.angle!==void 0?screen.orientation.angle:window.orientation)||0,i,s=Nv?-1:1;e===90?i=t.y*s:e===270||e===-90?i=-t.y*s:i=-t.x*s;let r=Math.max(-1,Math.min(1,(re.inv?-1:1)*i/[6.6,5.2,4][fc()])),a=Math.sign(r)*Math.max(0,Math.abs(r)-.05)/.95;yi.st+=(a-yi.st)*.45}var Su=()=>{Ge(bt("k-tv"),ui<0?"Yaln\u0131z telefon":"TV "+(ui+1)),Ge(bt("k-ph"),ui<0||re.ph?"A\xE7\u0131k":"Kapal\u0131"),bt("phs").style.opacity=ui<0?.5:1,bt("m-ekran").textContent="G\xF6r\xFCnt\xFC: "+(ui<0?"yaln\u0131z telefon":re.ph?"TV ve telefon":"yaln\u0131z TV")},wa=(n,t)=>{ui=n,re.ph=t,He.set("telekran",t?"1":"0"),Su(),ye&&ye.send({t:"ek",tv:ui,ph:t?1:0})};document.querySelectorAll("[data-tv]").forEach(n=>n.onclick=()=>{let t=[...yu,-1];wa(t[(Math.max(0,t.indexOf(ui))+ +n.dataset.tv+t.length)%t.length],re.ph)});bt("phb").onclick=()=>{ui>=0&&wa(ui,!re.ph)};var mu=0;bt("m-ekran").onclick=()=>{ui>=0&&(mu=ui),ui<0?wa(yu.includes(mu)?mu:0,!1):re.ph?wa(-1,!0):wa(ui,!0)};bt("tvek").onclick=()=>{let n=bt("tvkod").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(n.length!==6){Ge(bt("bilgi-m"),"Di\u011Fer TV ekran\u0131ndaki 6 haneli kodu yaz.");return}Ge(bt("bilgi-m"),"TV aran\u0131yor\u2026"),ye.send({t:"tvekle",kod:n})};var Ea=()=>{Gn.classList.toggle("manuel",!re.oto),bt("m-oto").textContent=re.oto?"Otomatik gaz: a\xE7\u0131k":"Otomatik gaz: kapal\u0131",bt("m-egim").textContent=re.tilt?"Direksiyon: telefonu e\u011F":"Direksiyon: dokunmatik",bt("m-hassas").textContent="Direksiyon hassasiyeti: "+["d\xFC\u015F\xFCk","orta","y\xFCksek"][fc()],bt("m-ters").style.display=re.tilt?"":"none",bt("m-ters").textContent=re.inv?"E\u011Fim y\xF6n\xFC: ters":"E\u011Fim y\xF6n\xFC: normal",Rs.classList.toggle("egim",re.tilt)};bt("m-hassas").onclick=()=>{He.set("hassas",(fc()+1)%3),Ea()};bt("m-oto").onclick=()=>{re.oto=!re.oto,He.set("oto",re.oto?"1":"0"),Ea()};bt("m-ters").onclick=()=>{re.inv=!re.inv,He.set("ters",re.inv?"1":"0"),Ea()};bt("m-egim").onclick=async()=>{if(!re.tilt){try{if(typeof DeviceMotionEvent>"u"||DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=="granted")return}catch{return}addEventListener("devicemotion",Uv)}re.tilt=!re.tilt,yi.st=0,Ea()};bt("ayar").onclick=()=>Gn.classList.toggle("menu");document.querySelectorAll("[data-k]").forEach(n=>n.onclick=()=>{let[t,e]=n.dataset.k.split(",");ye.send({t:"set",k:t,d:+e})});bt("go").onclick=()=>ye.send({t:"go"});bt("k-tek").onclick=()=>ye.send({t:"go"});bt("k-lobi").onclick=()=>ye.send({t:"lob"});setInterval(()=>{if(!rn||!ye)return;yi.g=re.oto?yi.b&&Math.abs(yi.st)<.25?0:1:up;let n=[Math.round(yi.st*100)/100,yi.g?1:0,yi.b?1:0,yi.n?1:0],t=n.join(),e=performance.now(),i=ye.direct?0:70,s=ye.direct?120:400;(t!==ip&&e-fu>=i||e-fu>s)&&(ip=t,fu=e,n.push(++fp),ye.send({t:"in",v:n},!0))},25);document.addEventListener("visibilitychange",()=>{if(!document.hidden){try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}catch{}ye&&ye.joined&&!ye.direct&&(ye.tries=0,ye.rtc())}});document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("touchmove",n=>{rn&&n.preventDefault()},{passive:!1});document.addEventListener("dblclick",n=>n.preventDefault());Ea();Su();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
