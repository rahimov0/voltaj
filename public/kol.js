(()=>{typeof globalThis>"u"&&(self.globalThis=self);if(!Array.prototype.at){let s=function(t){return t=Math.trunc(t)||0,t<0&&(t+=this.length),this[t]};for(let t of[Array,String,Float32Array,Uint16Array,Uint32Array])Object.defineProperty(t.prototype,"at",{value:s,writable:!0,configurable:!0})}self.queueMicrotask||(self.queueMicrotask=s=>Promise.resolve().then(s));Object.fromEntries||(Object.fromEntries=s=>{let t={};for(let[e,i]of s)t[e]=i;return t});Array.prototype.flat||Object.defineProperty(Array.prototype,"flat",{value:function(){return[].concat(...this)}});{let s=(e,i)=>{let n=document.createDocumentFragment();for(let r of i)n.appendChild(r instanceof Node?r:document.createTextNode(String(r)));return n},t=Element.prototype;if(!t.append)for(let e of[t,DocumentFragment.prototype])e.append=function(...i){this.appendChild(s(this,i))};t.replaceWith||(t.replaceWith=function(...e){this.parentNode&&this.parentNode.replaceChild(s(this,e),this)}),NodeList.prototype.forEach||(NodeList.prototype.forEach=Array.prototype.forEach)}Object.entries||(Object.entries=s=>Object.keys(s).map(t=>[t,s[t]]));Object.values||(Object.values=s=>Object.keys(s).map(t=>s[t]));String.prototype.padStart||(String.prototype.padStart=function(s,t){let e=String(this);for(t=t===void 0?" ":String(t);e.length<s;)e=t+e;return e});Array.prototype.flatMap||Object.defineProperty(Array.prototype,"flatMap",{value:function(s){return[].concat(...this.map(s))}});Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(s){return this.indexOf(s)>=0}});self.AbortController||(self.AbortController=function(){this.signal=void 0,this.abort=()=>{}});Element.prototype.replaceChildren||(Element.prototype.replaceChildren=function(...s){for(;this.firstChild;)this.removeChild(this.firstChild);this.append(...s)});var cd=0,Fh=1,hd=2;var fs=1,ud=2,Pr=3,Bi=0,Mi=1,ye=2,Xn=0,Ir=1,Si=2,Uh=3,zh=4,Lr=5;var qs=100,fd=101,dd=102,pd=103,md=104,gd=200,Dr=201,bd=202,xd=203,Bh=204,Xs=205,vd=206,yd=207,_d=208,Md=209,Sd=210,wd=211,Td=212,Ad=213,Ed=214,Uo=0,zo=1,Bo=2,gr=3,Oo=4,Go=5,Vo=6,Ho=7,ml=0,Rd=1,Cd=2,Yi=0,Oh=1,Gh=2,Vh=3,kr=4,Hh=5,Wh=6,qh=7;var Xh=300,Yn=301,ds=302,Ra=303,Ca=304,On=1e3,yn=1001,Wo=1002,Ke=1003,gl=1004;var Yh=1005;var ui=1006,Pd=1007;var Kn=1008;var Hi=1009,Kh=1010,jh=1011,Nr=1012,bl=1013,un=1014,Oi=1015,ei=1016,xl=1017,vl=1018,Ys=1020,Jh=35902,Zh=35899,$h=1021,Qh=1022,fn=1023,_n=1026,En=1027,yl=1028,_l=1029,ps=1030,Ml=1031;var Sl=1033,Pa=33776,Ia=33777,La=33778,Da=33779,wl=35840,Tl=35841,Al=35842,El=35843,Rl=36196,Cl=37492,Pl=37496,Il=37488,Ll=37489,ka=37490,Dl=37491,kl=37808,Nl=37809,Fl=37810,Ul=37811,zl=37812,Bl=37813,Ol=37814,Gl=37815,Vl=37816,Hl=37817,Wl=37818,ql=37819,Xl=37820,Yl=37821,Kl=36492,jl=36494,Jl=36495,Zl=36283,$l=36284,Na=36285,Ql=36286;var la=2300,qo=2301,ko=2302,Rh=2303,Ch=2400,Ph=2401,Ih=2402;var Id=3200;var Fa=0,Ld=1,Ki="",gi="srgb",ca="srgb-linear",ha="linear",Ie="srgb";var No=7680;var Dd=519,kd=512,Nd=513,Fd=514,tu=515,Ud=516,zd=517,eu=518,iu=519,Bd=35044,Ks=35048;var nu="300 es",Zi=2e3,br=2001;function Vm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Hm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hm.Float16Array=Float16Array);function Wm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Od(){let s=xr("canvas");return s.style.display="block",s}var If={},vr=null;function su(...s){let t="THREE."+s.shift();vr?vr("log",t,...s):console.log(t,...s)}function Gd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Qt(...s){s=Gd(s);let t="THREE."+s.shift();if(vr)vr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function $t(...s){s=Gd(s);let t="THREE."+s.shift();if(vr)vr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function $i(...s){let t=s.join(" ");t in If||(If[t]=!0,Qt(...s))}function Vd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Hd={[Uo]:Uo,[Bo]:Vo,[Oo]:Oo,[gr]:Go,[zo]:zo,[Vo]:Bo,[Ho]:Ho,[Go]:gr},Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eh=Math.PI/180,Xo=180/Math.PI;function Ua(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ri[s&255]+Ri[s>>8&255]+Ri[s>>16&255]+Ri[s>>24&255]+"-"+Ri[t&255]+Ri[t>>8&255]+"-"+Ri[t>>16&15|64]+Ri[t>>24&255]+"-"+Ri[e&63|128]+Ri[e>>8&255]+"-"+Ri[e>>16&255]+Ri[e>>24&255]+Ri[i&255]+Ri[i>>8&255]+Ri[i>>16&255]+Ri[i>>24&255]).toLowerCase()}function pe(s,t,e){return Math.max(t,Math.min(e,s))}function qm(s,t){return(s%t+t)%t}function ih(s,t,e){return(1-e)*s+e*t}function tc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ru(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ym(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var uu=class uu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uu.prototype.isVector2=!0;var qt=uu,Sn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],u=i[n+1],h=i[n+2],f=i[n+3],c=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==c||u!==d||h!==p){let g=l*c+u*d+h*p+f*x;g<0&&(c=-c,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+c*o,u=u*m+d*o,h=h*m+p*o,f=f*m+x*o}else{l=l*m+c*o,u=u*m+d*o,h=h*m+p*o,f=f*m+x*o;let v=1/Math.sqrt(l*l+u*u+h*h+f*f);l*=v,u*=v,h*=v,f*=v}}t[e]=l,t[e+1]=u,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],u=i[n+2],h=i[n+3],f=r[a],c=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-u*c,t[e+1]=l*p+h*c+u*f-o*d,t[e+2]=u*p+h*d+o*c-l*f,t[e+3]=h*p-o*f-l*c-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,u=o(i/2),h=o(n/2),f=o(r/2),c=l(i/2),d=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=c*h*f+u*d*p,this._y=u*d*f-c*h*p,this._z=u*h*p+c*d*f,this._w=u*h*f-c*d*p;break;case"YXZ":this._x=c*h*f+u*d*p,this._y=u*d*f-c*h*p,this._z=u*h*p-c*d*f,this._w=u*h*f+c*d*p;break;case"ZXY":this._x=c*h*f-u*d*p,this._y=u*d*f+c*h*p,this._z=u*h*p+c*d*f,this._w=u*h*f-c*d*p;break;case"ZYX":this._x=c*h*f-u*d*p,this._y=u*d*f+c*h*p,this._z=u*h*p-c*d*f,this._w=u*h*f+c*d*p;break;case"YZX":this._x=c*h*f+u*d*p,this._y=u*d*f+c*h*p,this._z=u*h*p-c*d*f,this._w=u*h*f-c*d*p;break;case"XZY":this._x=c*h*f-u*d*p,this._y=u*d*f-c*h*p,this._z=u*h*p+c*d*f,this._w=u*h*f+c*d*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],u=e[2],h=e[6],f=e[10],c=i+o+f;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-u)*d,this._z=(a-n)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+u)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-u)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-n)/d,this._x=(r+u)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,u=e._z,h=e._w;return this._x=i*h+a*o+n*u-r*l,this._y=n*h+a*l+r*o-i*u,this._z=r*h+a*u+i*l-n*o,this._w=a*h-i*o-n*l-r*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let u=Math.acos(o),h=Math.sin(u);l=Math.sin(l*u)/h,e=Math.sin(e*u)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fu=class fu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,u=2*(a*n-o*i),h=2*(o*e-r*n),f=2*(r*i-a*e);return this.x=e+l*u+a*f-o*h,this.y=i+l*h+o*u-r*f,this.z=n+l*f+r*h-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fu.prototype.isVector3=!0;var q=fu,nh=new q,Lf=new Sn,du=class du{constructor(t,e,i,n,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,u)}set(t,e,i,n,r,a,o,l,u){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],h=i[4],f=i[7],c=i[2],d=i[5],p=i[8],x=n[0],g=n[3],m=n[6],v=n[1],M=n[4],S=n[7],R=n[2],E=n[5],b=n[8];return r[0]=a*x+o*v+l*R,r[3]=a*g+o*M+l*E,r[6]=a*m+o*S+l*b,r[1]=u*x+h*v+f*R,r[4]=u*g+h*M+f*E,r[7]=u*m+h*S+f*b,r[2]=c*x+d*v+p*R,r[5]=c*g+d*M+p*E,r[8]=c*m+d*S+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],h=t[8];return e*a*h-e*o*u-i*r*h+i*o*l+n*r*u-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],h=t[8],f=h*a-o*u,c=o*l-h*r,d=u*r-a*l,p=e*f+i*c+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(n*u-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=c*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=d*x,t[7]=(i*l-u*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*a+u*o)+a+t,-n*u,n*l,-n*(-u*a+l*o)+o+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};du.prototype.isMatrix3=!0;var ie=du,sh=new ie,Df=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Km(){let s={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(n.r=Bn(n.r),n.g=Bn(n.g),n.b=Bn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(n.r=mr(n.r),n.g=mr(n.g),n.b=mr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ki?ha:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ca]:{primaries:t,whitePoint:i,transfer:ha,toXYZ:Df,fromXYZ:kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Df,fromXYZ:kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),s}var Me=Km();function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var tr,Yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{tr===void 0&&(tr=xr("canvas")),tr.width=t.width,tr.height=t.height;let n=tr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=tr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bn(e[i]/255)*255):e[i]=Bn(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jm=0,yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Ua(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(rh(n[a].image)):r.push(rh(n[a]))}else r=rh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function rh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Jm=0,ah=new q,Pi=class s extends Mn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=yn,n=yn,r=ui,a=Kn,o=fn,l=Hi,u=s.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Ua(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case On:t.x=t.x-Math.floor(t.x);break;case yn:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case On:t.y=t.y-Math.floor(t.y);break;case yn:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pi.DEFAULT_IMAGE=null;Pi.DEFAULT_MAPPING=Xh;Pi.DEFAULT_ANISOTROPY=1;var pu=class pu{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,u=l[0],h=l[4],f=l[8],c=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-c)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+c)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(u+1)/2,S=(d+1)/2,R=(m+1)/2,E=(h+c)/4,b=(f+x)/4,w=(p+g)/4;return M>S&&M>R?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=E/i,r=b/i):S>R?S<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(S),i=E/n,r=w/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=b/r,n=w/r),this.set(i,n,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(c-h)*(c-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(c-h)/v,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pu.prototype.isVector4=!0;var De=pu,Ko=class extends Mn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Pi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new yr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Ko{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ua=class extends Pi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends Pi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pl=class pl{constructor(t,e,i,n,r,a,o,l,u,h,f,c,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,u,h,f,c,d,p,x,g)}set(t,e,i,n,r,a,o,l,u,h,f,c,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=u,m[6]=h,m[10]=f,m[14]=c,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),u=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=u,e[1]=d+p*u,e[5]=c-x*u,e[9]=-o*l,e[2]=x-c*u,e[6]=p+d*u,e[10]=a*l}else if(t.order==="YXZ"){let c=l*h,d=l*f,p=u*h,x=u*f;e[0]=c+x*o,e[4]=p*o-d,e[8]=a*u,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*h,d=l*f,p=u*h,x=u*f;e[0]=c-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-c*o,e[2]=-a*u,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=p*u-d,e[8]=c*u+x,e[1]=l*f,e[5]=x*u+c,e[9]=d*u-p,e[2]=-u,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,d=a*u,p=o*l,x=o*u;e[0]=l*h,e[4]=x-c*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-u*h,e[6]=d*f+p,e[10]=c-x*f}else if(t.order==="XZY"){let c=a*l,d=a*u,p=o*l,x=o*u;e[0]=l*h,e[4]=-f,e[8]=u*h,e[1]=c*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=x*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zm,t,$m)}lookAt(t,e,i){let n=this.elements;return Wi.subVectors(t,e),Wi.lengthSq()===0&&(Wi.z=1),Wi.normalize(),ns.crossVectors(i,Wi),ns.lengthSq()===0&&(Math.abs(i.z)===1?Wi.x+=1e-4:Wi.z+=1e-4,Wi.normalize(),ns.crossVectors(i,Wi)),ns.normalize(),ao.crossVectors(Wi,ns),n[0]=ns.x,n[4]=ao.x,n[8]=Wi.x,n[1]=ns.y,n[5]=ao.y,n[9]=Wi.y,n[2]=ns.z,n[6]=ao.z,n[10]=Wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],h=i[1],f=i[5],c=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],M=i[7],S=i[11],R=i[15],E=n[0],b=n[4],w=n[8],C=n[12],y=n[1],_=n[5],A=n[9],T=n[13],P=n[2],k=n[6],U=n[10],L=n[14],N=n[3],z=n[7],W=n[11],nt=n[15];return r[0]=a*E+o*y+l*P+u*N,r[4]=a*b+o*_+l*k+u*z,r[8]=a*w+o*A+l*U+u*W,r[12]=a*C+o*T+l*L+u*nt,r[1]=h*E+f*y+c*P+d*N,r[5]=h*b+f*_+c*k+d*z,r[9]=h*w+f*A+c*U+d*W,r[13]=h*C+f*T+c*L+d*nt,r[2]=p*E+x*y+g*P+m*N,r[6]=p*b+x*_+g*k+m*z,r[10]=p*w+x*A+g*U+m*W,r[14]=p*C+x*T+g*L+m*nt,r[3]=v*E+M*y+S*P+R*N,r[7]=v*b+M*_+S*k+R*z,r[11]=v*w+M*A+S*U+R*W,r[15]=v*C+M*T+S*L+R*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],u=t[13],h=t[2],f=t[6],c=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*d-u*c,M=o*d-u*f,S=o*c-l*f,R=a*d-u*h,E=a*c-l*h,b=a*f-o*h;return e*(x*v-g*M+m*S)-i*(p*v-g*R+m*E)+n*(p*M-x*R+m*b)-r*(p*S-x*E+g*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],u=t[6],h=t[10];return e*(a*h-o*u)-i*(r*h-o*l)+n*(r*u-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],h=t[8],f=t[9],c=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,M=e*l-n*a,S=e*u-r*a,R=i*l-n*o,E=i*u-r*o,b=n*u-r*l,w=h*x-f*p,C=h*g-c*p,y=h*m-d*p,_=f*g-c*x,A=f*m-d*x,T=c*m-d*g,P=v*T-M*A+S*_+R*y-E*C+b*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return t[0]=(o*T-l*A+u*_)*k,t[1]=(n*A-i*T-r*_)*k,t[2]=(x*b-g*E+m*R)*k,t[3]=(c*E-f*b-d*R)*k,t[4]=(l*y-a*T-u*C)*k,t[5]=(e*T-n*y+r*C)*k,t[6]=(g*S-p*b-m*M)*k,t[7]=(h*b-c*S+d*M)*k,t[8]=(a*A-o*y+u*w)*k,t[9]=(i*y-e*A-r*w)*k,t[10]=(p*E-x*S+m*v)*k,t[11]=(f*S-h*E-d*v)*k,t[12]=(o*C-a*_-l*w)*k,t[13]=(e*_-i*C+n*w)*k,t[14]=(x*M-p*R-g*v)*k,t[15]=(h*R-f*M+c*v)*k,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,u=r*a,h=r*o;return this.set(u*a+i,u*o-n*l,u*l+n*o,0,u*o+n*l,h*o+i,h*l-n*a,0,u*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,u=r+r,h=a+a,f=o+o,c=r*u,d=r*h,p=r*f,x=a*h,g=a*f,m=o*f,v=l*u,M=l*h,S=l*f,R=i.x,E=i.y,b=i.z;return n[0]=(1-(x+m))*R,n[1]=(d+S)*R,n[2]=(p-M)*R,n[3]=0,n[4]=(d-S)*E,n[5]=(1-(c+m))*E,n[6]=(g+v)*E,n[7]=0,n[8]=(p+M)*b,n[9]=(g-v)*b,n[10]=(1-(c+x))*b,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=er.set(n[0],n[1],n[2]).length(),o=er.set(n[4],n[5],n[6]).length(),l=er.set(n[8],n[9],n[10]).length();r<0&&(a=-a),rn.copy(this);let u=1/a,h=1/o,f=1/l;return rn.elements[0]*=u,rn.elements[1]*=u,rn.elements[2]*=u,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=f,rn.elements[9]*=f,rn.elements[10]*=f,e.setFromRotationMatrix(rn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Zi,l=!1){let u=this.elements,h=2*r/(e-t),f=2*r/(i-n),c=(e+t)/(e-t),d=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Zi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===br)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=f,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Zi,l=!1){let u=this.elements,h=2/(e-t),f=2/(i-n),c=-(e+t)/(e-t),d=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Zi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===br)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=f,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};pl.prototype.isMatrix4=!0;var fe=pl,er=new q,rn=new fe,Zm=new q(0,0,0),$m=new q(1,1,1),ns=new q,ao=new q,Wi=new q,Nf=new fe,Ff=new Sn,Qi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],u=n[5],h=n[9],f=n[2],c=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qm=0,Uf=new q,ir=new Sn,kn=new fe,oo=new q,ia=new q,t0=new q,e0=new Sn,zf=new q(1,0,0),Bf=new q(0,1,0),Of=new q(0,0,1),Gf={type:"added"},i0={type:"removed"},nr={type:"childadded",child:null},oh={type:"childremoved",child:null},lh=!0,ch=!0,Le=class s extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new q,e=new Qi,i=new Sn,n=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new fe},normalMatrix:{value:new ie}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=lh,this.matrixWorldAutoUpdate=ch,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(Bf,t)}rotateZ(t){return this.rotateOnAxis(Of,t)}translateOnAxis(t,e){return Uf.copy(t).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(Bf,t)}translateZ(t){return this.translateOnAxis(Of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oo.copy(t):oo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(ia,oo,this.up):kn.lookAt(oo,ia,this.up),this.quaternion.setFromRotationMatrix(kn),n&&(kn.extractRotation(n.matrixWorld),ir.setFromRotationMatrix(kn),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gf),nr.child=t,this.dispatchEvent(nr),nr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(i0),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gf),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,t0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let f=l[u];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),u=a(t.textures),h=a(t.images),f=a(t.shapes),c=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),c.length>0&&(i.skeletons=c),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch=t}};Le.DEFAULT_UP=new q(0,1,0);var hi=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},n0={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(u,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],c=h.position.distanceTo(f.position),d=.02,p=.005;u.inputState.pinching&&c>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new hi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function hh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Me.workingColorSpace){if(t=qm(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=hh(a,r,t+1/3),this.g=hh(a,r,t),this.b=hh(a,r,t-1/3)}return Me.colorSpaceToWorking(this,n),this}setStyle(t,e=gi){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gi){let i=Wd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gi){return Me.workingToColorSpace(Ci.copy(this),t),Math.round(pe(Ci.r*255,0,255))*65536+Math.round(pe(Ci.g*255,0,255))*256+Math.round(pe(Ci.b*255,0,255))}getHexString(t=gi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Ci.copy(this),e);let i=Ci.r,n=Ci.g,r=Ci.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let f=a-o;switch(u=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=u,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Ci.copy(this),e),t.r=Ci.r,t.g=Ci.g,t.b=Ci.b,t}getStyle(t=gi){Me.workingToColorSpace(Ci.copy(this),t);let e=Ci.r,i=Ci.g,n=Ci.b;return t!==gi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(an),this.setHSL(an.h+t,an.s+e,an.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(an),t.getHSL(Fs),an.s===0&&(an.h=Fs.h),Fs.s===0&&(Fs.h=an.h);let i=ih(an.h,Fs.h,e),n=ih(an.s,Fs.s,e),r=ih(an.l,Fs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new It;It.NAMES=Wd;var da=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},pa=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gn=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},on=new q,Nn=new q,uh=new q,Fn=new q,sr=new q,rr=new q,Vf=new q,fh=new q,dh=new q,ph=new q,mh=new De,gh=new De,bh=new De,ma=class s{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),on.subVectors(t,e),n.cross(on);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){on.subVectors(n,e),Nn.subVectors(i,e),uh.subVectors(t,e);let a=on.dot(on),o=on.dot(Nn),l=on.dot(uh),u=Nn.dot(Nn),h=Nn.dot(uh),f=a*u-o*o;if(f===0)return r.set(0,0,0),null;let c=1/f,d=(u*l-o*h)*c,p=(a*h-o*l)*c;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return mh.setScalar(0),gh.setScalar(0),bh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,i),bh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(mh,r.x),a.addScaledVector(gh,r.y),a.addScaledVector(bh,r.z),a}static isFrontFacing(t,e,i,n){return on.subVectors(i,e),Nn.subVectors(t,e),on.cross(Nn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),on.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;sr.subVectors(n,i),rr.subVectors(r,i),fh.subVectors(t,i);let l=sr.dot(fh),u=rr.dot(fh);if(l<=0&&u<=0)return e.copy(i);dh.subVectors(t,n);let h=sr.dot(dh),f=rr.dot(dh);if(h>=0&&f<=h)return e.copy(n);let c=l*f-h*u;if(c<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(sr,a);ph.subVectors(t,r);let d=sr.dot(ph),p=rr.dot(ph);if(p>=0&&d<=p)return e.copy(r);let x=d*u-l*p;if(x<=0&&u>=0&&p<=0)return o=u/(u-p),e.copy(i).addScaledVector(rr,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Vf.subVectors(r,n),o=(f-h)/(f-h+(d-p)),e.copy(n).addScaledVector(Vf,o);let m=1/(g+x+c);return a=x*m,o=c*m,e.copy(i).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(na),co.subVectors(this.max,na),ar.subVectors(t.a,na),or.subVectors(t.b,na),lr.subVectors(t.c,na),!xh(s0,ar,or,lr,co)))return!1;ss.subVectors(or,ar),rs.subVectors(lr,or),Us.subVectors(ar,lr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Us.z,Us.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Us.z,0,-Us.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Us.y,Us.x,0];return xh(e,ar,or,lr,co)?(ho.crossVectors(ss,rs),e=[ho.x,ho.y,ho.z],xh(e,ar,or,lr,co)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new q,new q,new q,new q,new q,new q,new q,new q],ln=new q,lo=new wn,ar=new q,or=new q,lr=new q,ss=new q,rs=new q,Us=new q,na=new q,co=new q,ho=new q,zs=new q,s0=[1,0,0,0,1,0,0,0,1];function xh(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){zs.fromArray(s,r);let o=n.x*Math.abs(zs.x)+n.y*Math.abs(zs.y)+n.z*Math.abs(zs.z),l=t.dot(zs),u=e.dot(zs),h=i.dot(zs);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var ri=new q,uo=new qt,r0=0,Ve=class extends Mn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bd,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=t!==void 0?ru(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix3(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ym(t,this.array)}};var Mr=class extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sr=class extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},a0=new wn,sa=new q,vh=new q,os=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):a0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(sa,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(vh)),this.expandByPoint(sa.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},o0=0,Ji=new fe,yh=new Le,cr=new q,qi=new wn,ra=new wn,xn=new q,fo=new q,po=new q,ke=class s extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vm(t)?Sr:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ji.makeRotationFromQuaternion(t),this.applyMatrix4(Ji),this}rotateX(t){return Ji.makeRotationX(t),this.applyMatrix4(Ji),this}rotateY(t){return Ji.makeRotationY(t),this.applyMatrix4(Ji),this}rotateZ(t){return Ji.makeRotationZ(t),this.applyMatrix4(Ji),this}translate(t,e,i){return Ji.makeTranslation(t,e,i),this.applyMatrix4(Ji),this}scale(t,e,i){return Ji.makeScale(t,e,i),this.applyMatrix4(Ji),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];qi.setFromBufferAttribute(r),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,qi.min),po.addVectors(this.boundingBox.max,qi.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(qi.min),this.boundingBox.expandByPoint(qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(qi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(fo.addVectors(qi.min,ra.min),po.addVectors(qi.max,ra.max),qi.expandByPoint(fo),qi.expandByPoint(po)):(qi.expandByPoint(ra.min),qi.expandByPoint(ra.max))}qi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)xn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(xn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)xn.fromBufferAttribute(o,u),l&&(cr.fromBufferAttribute(t,u),xn.add(cr)),n=Math.max(n,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new q,l[C]=new q;let h=new q,f=new q,c=new q,d=new qt,p=new qt,x=new qt,g=new q,m=new q;function v(C,y,_){u[C]=u[y]=u[_]=1,h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,y),c.fromBufferAttribute(i,_),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,y),x.fromBufferAttribute(r,_),f.sub(h),c.sub(h),p.sub(d),x.sub(d);let A=1/(p.x*x.y-x.x*p.y);isFinite(A)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(c,-p.y).multiplyScalar(A),m.copy(c).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(A),o[C].add(g),o[y].add(g),o[_].add(g),l[C].add(m),l[y].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,y=M.length;C<y;++C){let _=M[C],A=_.start,T=_.count;for(let P=A,k=Math.min(t.count,A+T);P<k;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new q,R=new q,E=new q,b=new q;function w(C){E.fromBufferAttribute(n,C),b.copy(E);let y=o[C];S.copy(y),S.sub(E.multiplyScalar(E.dot(y))).normalize(),S.lengthSq()===0&&(Math.abs(b.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(b,S).normalize()),R.crossVectors(b,y);let A=R.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,A)}for(let C=0,y=i.count;C<y;++C)u[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,d=i.count;c<d;c++)i.setXYZ(c,0,0,0);let n=new q,r=new q,a=new q,o=new q,l=new q,u=new q,h=new q,f=new q;if(t)for(let c=0,d=t.count;c<d;c+=3){let p=t.getX(c+0),x=t.getX(c+1),g=t.getX(c+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),o.add(h),l.add(h),u.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let c=0,d=e.count;c<d;c+=3)n.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),i.setXYZ(c+0,h.x,h.y,h.z),i.setXYZ(c+1,h.x,h.y,h.z),i.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(o,l){let u=o.array,h=o.itemSize,f=o.normalized,c=new u.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)c[p++]=u[d++]}return new Ve(c,h,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],u=t(l,i);e.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,f=u.length;h<f;h++){let c=u[h],d=t(c,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let f=0,c=u.length;f<c;f++){let d=u[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let u in n){let h=n[u];this.setAttribute(u,h.clone(e))}let r=t.morphAttributes;for(let u in r){let h=[],f=r[u];for(let c=0,d=f.length;c<d;c++)h.push(f[c].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,h=a.length;u<h;u++){let f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _h=new q,l0=new q,c0=new ie,cn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=_h.subVectors(i,e).cross(l0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(_h),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||c0.getNormalMatrix(t),n=this.coplanarPoint(_h).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},h0=0,Vn=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Ua(),this.name="",this.type="Material",this.blending=Ir,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=Xs,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new cn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var mo=new q,Hf=new q,ga=class extends Le{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,n=e.length;i<n;i++){let r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,i=0){e=Math.abs(e);let n=this.levels,r;for(r=0;r<n.length&&!(e<n[r].distance);r++);return n.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let n=e.splice(i,1);return this.remove(n[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,n;for(i=1,n=e.length;i<n;i++){let r=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){mo.setFromMatrixPosition(this.matrixWorld);let n=t.ray.origin.distanceTo(mo);this.getObjectForDistance(n).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){mo.setFromMatrixPosition(t.matrixWorld),Hf.setFromMatrixPosition(this.matrixWorld);let i=mo.distanceTo(Hf)/t.zoom;e[0].object.visible=!0;let n,r;for(n=1,r=e.length;n<r;n++){let a=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(a-=a*e[n].hysteresis),i>=a)e[n-1].object.visible=!1,e[n].object.visible=!0;else break}if(this._currentLevel=n-1,this._transitionProgress=0,this.transition===!0&&n<r&&e[n].hysteresis>0){let a=e[n].distance,o=a*(1-Math.min(e[n].hysteresis,1));i>o&&(e[n].object.visible=!0,this._transitionProgress=(i-o)/(a-o),n++)}for(;n<r;n++)e[n].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let i=this.levels;for(let n=0,r=i.length;n<r;n++){let a=i[n];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},zn=new q,Mh=new q,go=new q,bo=new q,Jo=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Mh.copy(t).add(e).multiplyScalar(.5),go.copy(e).sub(t).normalize(),bo.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(go),o=bo.dot(this.direction),l=-bo.dot(go),u=bo.lengthSq(),h=Math.abs(1-a*a),f,c,d,p;if(h>0)if(f=a*l-o,c=a*o-l,p=r*h,f>=0)if(c>=-p)if(c<=p){let x=1/h;f*=x,c*=x,d=f*(f+a*c+2*o)+c*(a*f+c+2*l)+u}else c=r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+u;else c=-r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+u;else c<=-p?(f=Math.max(0,-(-a*r+o)),c=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+u):c<=p?(f=0,c=Math.min(Math.max(-r,-l),r),d=c*(c+2*l)+u):(f=Math.max(0,-(a*r+o)),c=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+u);else c=a>0?-r:r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Mh).addScaledVector(go,c),d}intersectSphere(t,e){if(t.radius<0)return null;zn.subVectors(t.center,this.origin);let i=zn.dot(this.direction),n=zn.dot(zn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,c=this.origin;return u>=0?(i=(t.min.x-c.x)*u,n=(t.max.x-c.x)*u):(i=(t.max.x-c.x)*u,n=(t.min.x-c.x)*u),h>=0?(r=(t.min.y-c.y)*h,a=(t.max.y-c.y)*h):(r=(t.max.y-c.y)*h,a=(t.min.y-c.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-c.z)*f,l=(t.max.z-c.z)*f):(o=(t.max.z-c.z)*f,l=(t.min.z-c.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,h=o.z,f=t.x-a.x,c=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,M=i.z-a.z,S=Math.abs(l),R=Math.abs(u),E=Math.abs(h),b,w,C,y,_,A,T,P,k,U,L,N;if(S>=R&&S>=E?(C=l,A=f,k=p,N=m,l>=0?(b=u,w=h,y=c,_=d,T=x,P=g,U=v,L=M):(b=h,w=u,y=d,_=c,T=g,P=x,U=M,L=v)):R>=E?(C=u,A=c,k=x,N=v,u>=0?(b=h,w=l,y=d,_=f,T=g,P=p,U=M,L=m):(b=l,w=h,y=f,_=d,T=p,P=g,U=m,L=M)):(C=h,A=d,k=g,N=M,h>=0?(b=l,w=u,y=f,_=c,T=p,P=x,U=m,L=v):(b=u,w=l,y=c,_=f,T=x,P=p,U=v,L=m)),C===0)return null;let z=b/C,W=w/C,nt=1/C,ct=y-z*A,dt=_-W*A,K=T-z*k,gt=P-W*k,bt=U-z*N,_t=L-W*N,st=bt*gt-_t*K,B=ct*_t-dt*bt,$=K*dt-gt*ct;if(n){if(st<0||B<0||$<0)return null}else if((st<0||B<0||$<0)&&(st>0||B>0||$>0))return null;let X=st+B+$;if(X===0)return null;let V=nt*(st*A+B*k+$*N);return(X>0?V<0:V>0)?null:this.at(V/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wf=new fe,Bs=new Jo,xo=new os,qf=new q,vo=new q,yo=new q,_o=new q,Xf=new q,Yf=new q,Kf=new q,Mo=new qt,So=new qt,wo=new qt,Sh=new De,To=new De,jf=new q,Ao=new q,ne=class extends Le{constructor(t=new ke,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){To.setScalar(0);for(let u=0,h=a.length;u<h;u++){let f=l[u];f!==0&&(Sh.fromBufferAttribute(a[u],e),o?To.addScaledVector(Sh,f):To.addScaledVector(Sh.sub(i),f))}i.add(To)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(xo.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(xo,qf)===null||Bs.origin.distanceToSquared(qf)>(t.far-t.near)**2))&&(Wf.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Wf),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,c=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=c.length;p<x;p++){let g=c[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,R=M;S<R;S+=3){let E=o.getX(S),b=o.getX(S+1),w=o.getX(S+2);n=Eo(this,m,t,i,u,h,f,E,b,w),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),M=o.getX(g+1),S=o.getX(g+2);n=Eo(this,a,t,i,u,h,f,v,M,S),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=c.length;p<x;p++){let g=c[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,R=M;S<R;S+=3){let E=S,b=S+1,w=S+2;n=Eo(this,m,t,i,u,h,f,E,b,w),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,M=g+1,S=g+2;n=Eo(this,a,t,i,u,h,f,v,M,S),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function u0(s,t,e,i,n,r,a,o){let l;if(t.side===Mi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Bi,o),l===null)return null;Ao.copy(o),Ao.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(Ao);return u<e.near||u>e.far?null:{distance:u,point:Ao.clone(),object:s}}function Eo(s,t,e,i,n,r,a,o,l,u){s.getVertexAttribute("position",o,vo),s.getVertexAttribute("position",l,yo),s.getVertexAttribute("position",u,_o);let h=u0(s,t,e,i,vo,yo,_o,jf);if(h){let f=new q;ma.getBarycoord(jf,vo,yo,_o,f),n&&(s.getVertexAttribute("uv",o,Mo),s.getVertexAttribute("uv",l,So),s.getVertexAttribute("uv",u,wo),h.uv=new qt().addScaledVector(Mo,f.x).addScaledVector(So,f.y).addScaledVector(wo,f.z)),r&&(s.getVertexAttribute("uv1",o,Mo),s.getVertexAttribute("uv1",l,So),s.getVertexAttribute("uv1",u,wo),h.uv1=new qt().addScaledVector(Mo,f.x).addScaledVector(So,f.y).addScaledVector(wo,f.z)),a&&(s.getVertexAttribute("normal",o,Xf),s.getVertexAttribute("normal",l,Yf),s.getVertexAttribute("normal",u,Kf),h.normal=new q().addScaledVector(Xf,f.x).addScaledVector(Yf,f.y).addScaledVector(Kf,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let c={a:o,b:l,c:u,normal:new q,materialIndex:0};ma.getNormal(vo,yo,_o,c.normal),h.face=c,h.barycoord=f}return h}var Gs=class extends Pi{constructor(t=null,e=1,i=1,n,r,a,o,l,u=Ke,h=Ke,f,c){super(null,a,o,l,u,h,n,r,f,c),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class extends Ve{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new fe,Jf=new fe,Ro=[],Zf=new wn,f0=new fe,aa=new ne,oa=new os,Ii=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,f0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),Zf.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(Zf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),oa.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(i),t.ray.intersectsSphere(oa)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,hr),Jf.multiplyMatrices(i,hr),aa.matrixWorld=Jf,aa.raycast(t,Ro);for(let a=0,o=Ro.length;a<o;a++){let l=Ro[a];l.instanceId=r,l.object=this,e.push(l)}Ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(n*this.count),n,this.count,yl,Oi));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new os,d0=new qt(.5,.5),Co=new q,ls=class{constructor(t=new cn,e=new cn,i=new cn,n=new cn,r=new cn,a=new cn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],u=r[3],h=r[4],f=r[5],c=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],M=r[13],S=r[14],R=r[15];if(n[0].setComponents(u-a,d-h,m-p,R-v).normalize(),n[1].setComponents(u+a,d+h,m+p,R+v).normalize(),n[2].setComponents(u+o,d+f,m+x,R+M).normalize(),n[3].setComponents(u-o,d-f,m-x,R-M).normalize(),i)n[4].setComponents(l,c,g,S).normalize(),n[5].setComponents(u-l,d-c,m-g,R-S).normalize();else if(n[4].setComponents(u-l,d-c,m-g,R-S).normalize(),e===Zi)n[5].setComponents(u+l,d+c,m+g,R+S).normalize();else if(e===br)n[5].setComponents(l,c,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=d0.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Co.x=n.normal.x>0?t.max.x:t.min.x,Co.y=n.normal.y>0?t.max.y:t.min.y,Co.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$f=new fe,Zo=class s{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];$f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new ls),i[n].setFromProjectionMatrix($f,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ls),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ba=class extends Pi{constructor(t=[],e=Yn,i,n,r,a,o,l,u,h){super(t,e,i,n,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hn=class extends Pi{constructor(t,e,i,n,r,a,o,l,u){super(t,e,i,n,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hn=class extends Pi{constructor(t,e,i=un,n,r,a,o=Ke,l=Ke,u,h=_n,f=1){if(h!==_n&&h!==En)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:f};super(c,n,r,a,o,l,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xa=class extends Hn{constructor(t,e=un,i=Yn,n,r,a=Ke,o=Ke,l,u=_n){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},va=class extends Pi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$e=class s extends ke{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],f=[],c=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function p(x,g,m,v,M,S,R,E,b,w,C){let y=S/b,_=R/w,A=S/2,T=R/2,P=E/2,k=b+1,U=w+1,L=0,N=0,z=new q;for(let W=0;W<U;W++){let nt=W*_-T;for(let ct=0;ct<k;ct++){let dt=ct*y-A;z[x]=dt*v,z[g]=nt*M,z[m]=P,u.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=E>0?1:-1,h.push(z.x,z.y,z.z),f.push(ct/b),f.push(1-W/w),L+=1}}for(let W=0;W<w;W++)for(let nt=0;nt<b;nt++){let ct=c+nt+k*W,dt=c+nt+k*(W+1),K=c+(nt+1)+k*(W+1),gt=c+(nt+1)+k*W;l.push(ct,dt,gt),l.push(dt,K,gt),N+=6}o.addGroup(d,N,C),d+=N,c+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vs=class s extends ke{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],u=new q,h=new qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,c=3;f<=e;f++,c+=3){let d=i+f/e*n;u.x=t*Math.cos(d),u.y=t*Math.sin(d),a.push(u.x,u.y,u.z),o.push(0,0,1),h.x=(a[c]/t+1)/2,h.y=(a[c+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ae=class s extends ke{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;n=Math.floor(n),r=Math.floor(r);let h=[],f=[],c=[],d=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(d,2));function v(){let S=new q,R=new q,E=0,b=(e-t)/i;for(let w=0;w<=r;w++){let C=[],y=w/r,_=y*(e-t)+t;for(let A=0;A<=n;A++){let T=A/n,P=T*l+o,k=Math.sin(P),U=Math.cos(P);R.x=_*k,R.y=-y*i+g,R.z=_*U,f.push(R.x,R.y,R.z),S.set(k,b,U).normalize(),c.push(S.x,S.y,S.z),d.push(T,1-y),C.push(p++)}x.push(C)}for(let w=0;w<n;w++)for(let C=0;C<r;C++){let y=x[C][w],_=x[C+1][w],A=x[C+1][w+1],T=x[C][w+1];(t>0||C!==0)&&(h.push(y,_,T),E+=3),(e>0||C!==r-1)&&(h.push(_,A,T),E+=3)}u.addGroup(m,E,0),m+=E}function M(S){let R=p,E=new qt,b=new q,w=0,C=S===!0?t:e,y=S===!0?1:-1;for(let A=1;A<=n;A++)f.push(0,g*y,0),c.push(0,y,0),d.push(.5,.5),p++;let _=p;for(let A=0;A<=n;A++){let P=A/n*l+o,k=Math.cos(P),U=Math.sin(P);b.x=C*U,b.y=g*y,b.z=C*k,f.push(b.x,b.y,b.z),c.push(0,y,0),E.x=k*.5+.5,E.y=U*.5*y+.5,d.push(E.x,E.y),p++}for(let A=0;A<n;A++){let T=R+A,P=_+A;S===!0?h.push(P,P+1,T):h.push(P+1,P,T),w+=3}u.addGroup(m,w,S===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wn=class s extends Ae{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$o=class s extends ke{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),u(i),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new q,S=new q,R=new q;for(let E=0;E<e.length;E+=3)d(e[E+0],M),d(e[E+1],S),d(e[E+2],R),l(M,S,R,v)}function l(v,M,S,R){let E=R+1,b=[];for(let w=0;w<=E;w++){b[w]=[];let C=v.clone().lerp(S,w/E),y=M.clone().lerp(S,w/E),_=E-w;for(let A=0;A<=_;A++)A===0&&w===E?b[w][A]=C:b[w][A]=C.clone().lerp(y,A/_)}for(let w=0;w<E;w++)for(let C=0;C<2*(E-w)-1;C++){let y=Math.floor(C/2);C%2===0?(c(b[w][y+1]),c(b[w+1][y]),c(b[w][y])):(c(b[w][y+1]),c(b[w+1][y+1]),c(b[w+1][y]))}}function u(v){let M=new q;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(v),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){let v=new q;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let S=g(v)/2/Math.PI+.5,R=m(v)/Math.PI+.5;a.push(S,1-R)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let M=a[v+0],S=a[v+2],R=a[v+4],E=Math.max(M,S,R),b=Math.min(M,S,R);E>.9&&b<.1&&(M<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function c(v){r.push(v.x,v.y,v.z)}function d(v,M){let S=v*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function p(){let v=new q,M=new q,S=new q,R=new q,E=new qt,b=new qt,w=new qt;for(let C=0,y=0;C<r.length;C+=9,y+=6){v.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),E.set(a[y+0],a[y+1]),b.set(a[y+2],a[y+3]),w.set(a[y+4],a[y+5]),R.copy(v).add(M).add(S).divideScalar(3);let _=g(R);x(E,y+0,v,_),x(b,y+2,M,_),x(w,y+4,S,_)}}function x(v,M,S,R){R<0&&v.x===1&&(a[M]=v.x-1),S.x===0&&S.z===0&&(a[M]=R/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Qo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,u;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),u=i[n]-a,u<0)o=n+1;else if(u>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],c=i[n+1]-h,d=(a-h)/c;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new qt:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new q,n=[],r=[],a=[],o=new q,l=new fe;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new q)}r[0]=new q,a[0]=new q;let u=Number.MAX_VALUE,h=Math.abs(n[0].x),f=Math.abs(n[0].y),c=Math.abs(n[0].z);h<=u&&(u=h,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),c<=u&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(pe(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(pe(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function au(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){n(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,f){let c=(a-r)/u-(o-r)/(u+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;c*=h,d*=h,n(a,o,c,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Qf=new q,td=new q,wh=new au,Th=new au,Ah=new au,ya=class extends Qo{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new q){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=n[(o-1)%r]:(td.subVectors(n[0],n[1]).add(n[0]),u=td);let f=n[o%r],c=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Qf.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Qf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),wh.initNonuniformCatmullRom(u.x,f.x,c.x,h.x,p,x,g),Th.initNonuniformCatmullRom(u.y,f.y,c.y,h.y,p,x,g),Ah.initNonuniformCatmullRom(u.z,f.z,c.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(u.x,f.x,c.x,h.x,this.tension),Th.initCatmullRom(u.y,f.y,c.y,h.y,this.tension),Ah.initCatmullRom(u.z,f.z,c.z,h.z,this.tension));return i.set(wh.calc(l),Th.calc(l),Ah.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new q().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var wr=class s extends $o{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var He=class s extends ke{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),u=o+1,h=l+1,f=t/o,c=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*c-a;for(let M=0;M<u;M++){let S=M*f-r;p.push(S,-v,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let M=v+u*m,S=v+u*(m+1),R=v+1+u*(m+1),E=v+1+u*m;d.push(M,S,E),d.push(S,R,E)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var An=class s extends ke{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),u=0,h=[],f=new q,c=new q,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],M=m/i,S=a+M*o,R=t*Math.cos(S),E=Math.sqrt(t*t-R*R),b=0;m===0&&a===0?b=.5/e:m===i&&l===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let C=w/e,y=n+C*r;f.x=-E*Math.cos(y),f.y=R,f.z=E*Math.sin(y),p.push(f.x,f.y,f.z),c.copy(f).normalize(),x.push(c.x,c.y,c.z),g.push(C+b,1-M),v.push(u++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let M=h[m][v+1],S=h[m][v],R=h[m+1][v],E=h[m+1][v+1];(m!==0||a>0)&&d.push(M,S,E),(m!==i-1||l<Math.PI)&&d.push(S,R,E)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tr=class s extends ke{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],u=[],h=[],f=[],c=new q,d=new q,p=new q;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=n;m++){let v=m/n*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),u.push(d.x,d.y,d.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),p.subVectors(d,c).normalize(),h.push(p.x,p.y,p.z),f.push(m/n),f.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){let m=(n+1)*x+g-1,v=(n+1)*(x-1)+g-1,M=(n+1)*(x-1)+g,S=(n+1)*x+g;l.push(m,v,S),l.push(v,M,S)}this.setIndex(l),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function js(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(ed(n))n.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(ed(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Li(s){let t={};for(let e=0;e<s.length;e++){let i=js(s[e]);for(let n in i)t[n]=i[n]}return t}function ed(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function p0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ou(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Js={clone:js,merge:Li},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=p0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(n.value);break;case"v2":this.uniforms[i].value=new qt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new q().fromArray(n.value);break;case"v4":this.uniforms[i].value=new De().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new fe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tl=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_i=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_a=class extends _i{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return $i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){$i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var zi=class extends Vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},el=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ur(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Po(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var cs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends cs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,o=2*e-i;break;case Ih:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:a=t,l=2*i-e;break;case Ih:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let u=(i-e)*.5,h=this.valueSize;this._weightPrev=u/(e-o),this._weightNext=u/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,h=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),x=p*p,g=x*p,m=-c*g+2*c*x-c*p,v=(1+c)*g+(-1.5-2*c)*x+(-.5+c)*p+1,M=(-1-d)*g+(1.5+d)*x+.5*p,S=d*g-d*x;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+v*a[u+R]+M*a[l+R]+S*a[f+R];return r}},sl=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,h=(i-e)/(n-e),f=1-h;for(let c=0;c!==o;++c)r[c]=a[u+c]*f+a[l+c]*h;return r}},rl=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends cs{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(n-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[u+g]*x+a[l+g]*p;return r}let c=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[u+p],g=a[l+p],m=d*c+p*2,v=f[m],M=f[m+1],S=t*c+p*2,R=h[S],E=h[S+1],b=x0(i,e,v,R,n);r[p]=qd(b,x,M,E,g)}return r}};function qd(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function b0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function x0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=qd(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=b0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(e,this.TimeBufferType),this.values=ur(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Po(t.settings)&&(i.settings={inTangents:ur(t.settings.inTangents,Array),outTangents:ur(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case la:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case ko:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Po(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Po(this.settings)&&(nd(this.settings.inTangents,t),nd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Wm(n))for(let o=0,l=n.length;o!==l;++o){let u=n[o];if(isNaN(u)){$t("KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ko,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=t[o],h=t[o+1];if(u!==h&&(o!==1||u!==t[0]))if(n)l=!0;else{let f=o*i,c=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[c+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,c=a*i;for(let d=0;d!==i;++d)e[c+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,u=0;u!==i;++u)e[l+u]=e[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Po(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function id(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function nd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Xi.prototype.ValueTypeName="";Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=qo;var hs=class extends Xi{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=la;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Xi{constructor(t,e,i,n){super(t,e,i,n)}};ol.prototype.ValueTypeName="color";var ll=class extends Xi{constructor(t,e,i,n){super(t,e,i,n)}};ll.prototype.ValueTypeName="number";var cl=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),u=t*o;for(let h=u+o;u!==h;u+=4)Sn.slerpFlat(r,0,a,u-o,a,u,l);return r}},Ma=class extends Xi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Xi{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=la;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Xi{constructor(t,e,i,n){super(t,e,i,n)}};hl.prototype.ValueTypeName="vector";var Fo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(sd(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!sd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function sd(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ul=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return u.push(h,f),this},this.removeHandler=function(h){let f=u.indexOf(h);return f!==-1&&u.splice(f,2),this},this.getHandler=function(h){for(let f=0,c=u.length;f<c;f+=2){let d=u[f],p=u[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xd=new ul,Ar=class{constructor(t){this.manager=t!==void 0?t:Xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=new WeakMap,fl=class extends Ar{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Fo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=fr.get(a);f===void 0&&(f=[],fr.set(a,f)),f.push({onLoad:e,onError:n})}return a}let o=xr("img");function l(){h(),e&&e(this);let f=fr.get(this)||[];for(let c=0;c<f.length;c++){let d=f[c];d.onLoad&&d.onLoad(this)}fr.delete(this),r.manager.itemEnd(t)}function u(f){h(),n&&n(f),Fo.remove(`image:${t}`);let c=fr.get(this)||[];for(let d=0;d<c.length;d++){let p=c[d];p.onError&&p.onError(f)}fr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Hs=class extends Ar{constructor(t){super(t)}load(t,e,i,n){let r=new Pi,a=new fl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Er=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sa=class extends Er{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Eh=new fe,rd=new q,ad=new q,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(rd),ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ad),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,u=n?n.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),e.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Io=new q,Lo=new Sn,vn=new q,Ta=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Io,Lo,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Io,Lo,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,vn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},as=new q,od=new qt,ld=new qt,bi=class extends Ta{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,od,ld),e.subVectors(ld,od)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eh*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/u,n*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lh=class extends wa{constructor(){super(new bi(90,1,.5,500)),this.isPointLightShadow=!0}},Aa=class extends Er{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qn=class extends Ta{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dh=class extends wa{constructor(){super(new qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ws=class extends ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var dr=-90,pr=1,Cr=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new bi(dr,pr,t,e);n.layers=this.layers,this.add(n);let r=new bi(dr,pr,t,e);r.layers=this.layers,this.add(r);let a=new bi(dr,pr,t,e);a.layers=this.layers,this.add(a);let o=new bi(dr,pr,t,e);o.layers=this.layers,this.add(o);let l=new bi(dr,pr,t,e);l.layers=this.layers,this.add(l);let u=new bi(dr,pr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let u of e)this.remove(u);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,c,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},dl=class extends bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ea=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=v0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function v0(){this._document.hidden===!1&&this.reset()}var lu="\\[\\]\\.:\\/",y0=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",_0="[^"+lu.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",cu),S0=/(WCOD+)?/.source.replace("WCOD",_0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),T0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),A0=new RegExp("^"+M0+S0+w0+T0+"$"),E0=["material","materials","bones","map"],Do=["__proto__","constructor","prototype"],kh=class{constructor(t,e,i){let n=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(y0,"")}static parseTrackName(t){let e=A0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);E0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Do.includes(i)||Do.includes(e.objectIndex)||Do.includes(n)||Do.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[n];if(a===void 0){let u=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+u+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=kh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);var mu=class mu{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};mu.prototype.isMatrix2=!0;var Nh=mu;function hu(s,t,e,i){let n=R0(i);switch(e){case $h:return s*t;case yl:return s*t/n.components*n.byteLength;case _l:return s*t/n.components*n.byteLength;case ps:return s*t*2/n.components*n.byteLength;case Ml:return s*t*2/n.components*n.byteLength;case Qh:return s*t*3/n.components*n.byteLength;case fn:return s*t*4/n.components*n.byteLength;case Sl:return s*t*4/n.components*n.byteLength;case Pa:case Ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tl:case El:return Math.max(s,16)*Math.max(t,8)/4;case wl:case Al:return Math.max(s,8)*Math.max(t,8)/2;case Rl:case Cl:case Il:case Ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pl:case ka:case Dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Kl:case jl:case Jl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Zl:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Na:case Ql:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function R0(s){switch(s){case Hi:case Kh:return{byteLength:1,components:1};case Nr:case jh:case ei:return{byteLength:2,components:1};case xl:case vl:return{byteLength:2,components:4};case un:case bl:case Oi:return{byteLength:4,components:1};case Jh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pp(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function F0(s){let t=new WeakMap;function e(l,u){let h=l.array,f=l.usage,c=h.byteLength,d=s.createBuffer();s.bindBuffer(u,d),s.bufferData(u,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:c}}function i(l,u,h){let f=u.array,c=u.updateRanges;if(s.bindBuffer(h,l),c.length===0)s.bufferSubData(h,0,f);else{c.sort(n);let d=0;for(let p=1;p<c.length;p++){let x=c[d],g=c[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,c[d]=g)}c.length=d+1;for(let p=0,x=c.length;p<x;p++){let g=c[p];s.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function n(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(s.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,u),h.version=l.version}}return{get:r,remove:a,update:o}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q0=`#ifdef USE_BATCHING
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
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,og=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rg=`#ifdef USE_ANISOTROPY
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
#endif`,Cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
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
#endif`,kg=`uniform sampler2D dfgLUT;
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
}`,Ng=`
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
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
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rb=`#ifdef USE_NORMALMAP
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
#endif`,ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ob=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ub=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,db=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_b=`float getShadowMask() {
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
}`,Mb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sb=`#ifdef USE_SKINNING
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
#endif`,wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tb=`#ifdef USE_SKINNING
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
#endif`,Ab=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pb=`#ifdef USE_TRANSMISSION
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
#endif`,Ib=`#ifdef USE_TRANSMISSION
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
#endif`,Lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ub=`uniform sampler2D t2D;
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bb=`uniform float backgroundBlurriness;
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
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vb=`#include <common>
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
}`,Hb=`#if DEPTH_PACKING == 3200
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
}`,Wb=`#define DISTANCE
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
}`,qb=`#define DISTANCE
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
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kb=`uniform float scale;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,Zb=`uniform vec3 diffuse;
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
}`,$b=`#define LAMBERT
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
}`,Qb=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,ex=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,nx=`#define NORMAL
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
}`,sx=`#define PHONG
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
}`,rx=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,ox=`#define STANDARD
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
}`,lx=`#define TOON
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
}`,cx=`#define TOON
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
}`,hx=`uniform float size;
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,dx=`uniform vec3 color;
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
}`,px=`uniform float rotation;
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
}`,mx=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:U0,alphahash_pars_fragment:z0,alphamap_fragment:B0,alphamap_pars_fragment:O0,alphatest_fragment:G0,alphatest_pars_fragment:V0,aomap_fragment:H0,aomap_pars_fragment:W0,batching_pars_vertex:q0,batching_vertex:X0,begin_vertex:Y0,beginnormal_vertex:K0,bsdfs:j0,iridescence_fragment:J0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:Q0,clipping_planes_pars_vertex:tg,clipping_planes_vertex:eg,color_fragment:ig,color_pars_fragment:ng,color_pars_vertex:sg,color_vertex:rg,common:ag,defaultnormal_vertex:og,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:hg,emissivemap_pars_fragment:ug,colorspace_fragment:fg,colorspace_pars_fragment:dg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Rg,envmap_vertex:xg,fog_vertex:vg,fog_pars_vertex:yg,fog_fragment:_g,fog_pars_fragment:Mg,gradientmap_pars_fragment:Sg,lightmap_pars_fragment:wg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Eg,lights_toon_fragment:Cg,lights_toon_pars_fragment:Pg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Lg,lights_physical_fragment:Dg,lights_physical_pars_fragment:kg,lights_fragment_begin:Ng,lights_fragment_maps:Fg,lights_fragment_end:Ug,lightprobes_pars_fragment:zg,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Vg,map_fragment:Hg,map_pars_fragment:Wg,map_particle_fragment:qg,map_particle_pars_fragment:Xg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:jg,morphcolor_vertex:Jg,morphnormal_vertex:Zg,morphtarget_pars_vertex:$g,morphtarget_vertex:Qg,normal_fragment_begin:tb,normal_fragment_maps:eb,normal_pars_fragment:ib,normal_pars_vertex:nb,normal_vertex:sb,normalmap_pars_fragment:rb,clearcoat_normal_fragment_begin:ab,clearcoat_normal_fragment_maps:ob,clearcoat_pars_fragment:lb,iridescence_pars_fragment:cb,opaque_fragment:hb,packing:ub,premultiplied_alpha_fragment:fb,project_vertex:db,dithering_fragment:pb,dithering_pars_fragment:mb,roughnessmap_fragment:gb,roughnessmap_pars_fragment:bb,shadowmap_pars_fragment:xb,shadowmap_pars_vertex:vb,shadowmap_vertex:yb,shadowmask_pars_fragment:_b,skinbase_vertex:Mb,skinning_pars_vertex:Sb,skinning_vertex:wb,skinnormal_vertex:Tb,specularmap_fragment:Ab,specularmap_pars_fragment:Eb,tonemapping_fragment:Rb,tonemapping_pars_fragment:Cb,transmission_fragment:Pb,transmission_pars_fragment:Ib,uv_pars_fragment:Lb,uv_pars_vertex:Db,uv_vertex:kb,worldpos_vertex:Nb,background_vert:Fb,background_frag:Ub,backgroundCube_vert:zb,backgroundCube_frag:Bb,cube_vert:Ob,cube_frag:Gb,depth_vert:Vb,depth_frag:Hb,distance_vert:Wb,distance_frag:qb,equirect_vert:Xb,equirect_frag:Yb,linedashed_vert:Kb,linedashed_frag:jb,meshbasic_vert:Jb,meshbasic_frag:Zb,meshlambert_vert:$b,meshlambert_frag:Qb,meshmatcap_vert:tx,meshmatcap_frag:ex,meshnormal_vert:ix,meshnormal_frag:nx,meshphong_vert:sx,meshphong_frag:rx,meshphysical_vert:ax,meshphysical_frag:ox,meshtoon_vert:lx,meshtoon_frag:cx,points_vert:hx,points_frag:ux,shadow_vert:fx,shadow_frag:dx,sprite_vert:px,sprite_frag:mx},Oa=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ba(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new $e(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:Xn});r.uniforms.tEquirect.value=e;let a=new ne(n,r),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=ui),new Cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},nc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new ne(new $e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Yn||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(s,t,e){return new Oa(s,{minFilter:Kn,generateMipmaps:t,type:ei,colorSpace:ca,depthBuffer:e})}function zr(s,t,e){return new we({name:s,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:Mi,blending:Xn,depthTest:!1,depthWrite:!1})}function Yd(s){return zr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kd(s){return zr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gx=256,jd=256,bx=512,xu=class{constructor(t){this._cubeMapGenerator=new nc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(tc(6/r),16),gx),o=Math.min(2*a,jd),l=2/o,u=2/a,h=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=sc(a,!1,!1),i.texture.minFilter=ui);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=xx());let c=this._blurMaterial.uniforms;return c.envMap.value=f.texture,c.falloff.value=-.5/(h*h),c.level.value=Math.log2(f.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Yn||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tc(n),jd),bx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function xx(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Cn={basic:{uniforms:Li([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Li([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Li([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Li([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Li([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Li([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Li([Nt.points,Nt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Li([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Li([Nt.common,Nt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Li([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Li([Nt.sprite,Nt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Li([Nt.common,Nt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Li([Nt.lights,Nt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Cn.physical={uniforms:Li([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var ec={r:0,b:0,g:0},vx=new fe,mp=new ie;mp.set(-1,0,0,0,1,0,0,0,1);function yx(s,t,e,i,n,r){let a=new It(0),o=n===!0?0:1,l,u,h=null,f=0,c=null,d=new WeakMap,p=null;function x(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let b=E.mapping;(b===Yn||b===ds||b===Ra||b===Ca)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(R):E=t.get(E)}return E}function g(R){let E=R.background,b=d.get(R);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(R,b));let w=R.backgroundBlurriness;if(b.texture!==E||b.version!==E.pmremVersion||b.blurriness!==w){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new xu(s)),b.renderTarget=p.fromTexture(E,w,b.renderTarget),b.texture!==E&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),E.addEventListener("dispose",b.onTextureDispose),b.texture=E),b.version=E.pmremVersion,b.blurriness=w}return b.renderTarget.texture}function m(R){let E=!1,b=x(R);b===null?M(a,o):b&&b.isColor&&(M(b,1),E=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(R,E){let b=x(E);b&&b.isCubeTexture?(u===void 0&&(u=new ne(new $e(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:js(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=b,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(vx.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(mp),u.material.toneMapped=Me.getTransfer(b.colorSpace)!==Ie,(h!==b||f!==b.version||c!==s.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,c=s.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ne(new He(2,2),new we({name:"BackgroundMaterial",uniforms:js(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Me.getTransfer(b.colorSpace)!==Ie,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||c!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,c=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function M(R,E){R.getRGB(ec,ou(s)),e.buffers.color.setClear(ec.r,ec.g,ec.b,E,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,M(a,o)},render:m,addToRenderList:v,dispose:S}}function _x(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=c(null),r=n,a=!1;function o(_,A,T,P,k){let U=!1,L=f(_,P,T,A);r!==L&&(r=L,u(r.object)),U=d(_,P,T,k),U&&p(_,P,T,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,S(_,A,T,P),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function u(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function f(_,A,T,P){let k=P.wireframe===!0,U=i[A.id];U===void 0&&(U={},i[A.id]=U);let L=_.isInstancedMesh===!0?_.id:0,N=U[L];N===void 0&&(N={},U[L]=N);let z=N[T.id];z===void 0&&(z={},N[T.id]=z);let W=z[k];return W===void 0&&(W=c(l()),z[k]=W),W}function c(_){let A=[],T=[],P=[];for(let k=0;k<e;k++)A[k]=0,T[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:T,attributeDivisors:P,object:_,attributes:{},index:null}}function d(_,A,T,P){let k=r.attributes,U=A.attributes,L=0,N=T.getAttributes();for(let z in N)if(N[z].location>=0){let nt=k[z],ct=U[z];if(ct===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor)),nt===void 0||nt.attribute!==ct||ct&&nt.data!==ct.data)return!0;L++}return r.attributesNum!==L||r.index!==P}function p(_,A,T,P){let k={},U=A.attributes,L=0,N=T.getAttributes();for(let z in N)if(N[z].location>=0){let nt=U[z];nt===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor));let ct={};ct.attribute=nt,nt&&nt.data&&(ct.data=nt.data),k[z]=ct,L++}r.attributes=k,r.attributesNum=L,r.index=P}function x(){let _=r.newAttributes;for(let A=0,T=_.length;A<T;A++)_[A]=0}function g(_){m(_,0)}function m(_,A){let T=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;T[_]=1,P[_]===0&&(s.enableVertexAttribArray(_),P[_]=1),k[_]!==A&&(s.vertexAttribDivisor(_,A),k[_]=A)}function v(){let _=r.newAttributes,A=r.enabledAttributes;for(let T=0,P=A.length;T<P;T++)A[T]!==_[T]&&(s.disableVertexAttribArray(T),A[T]=0)}function M(_,A,T,P,k,U,L){L===!0?s.vertexAttribIPointer(_,A,T,k,U):s.vertexAttribPointer(_,A,T,P,k,U)}function S(_,A,T,P){x();let k=P.attributes,U=T.getAttributes(),L=A.defaultAttributeValues;for(let N in U){let z=U[N];if(z.location>=0){let W=k[N];if(W===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),W!==void 0){let nt=W.normalized,ct=W.itemSize,dt=t.get(W);if(dt===void 0)continue;let K=dt.buffer,gt=dt.type,bt=dt.bytesPerElement,_t=gt===s.INT||gt===s.UNSIGNED_INT||W.gpuType===bl;if(W.isInterleavedBufferAttribute){let st=W.data,B=st.isInterleavedBuffer===!0?st.stride:st.itemSize,$=W.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let X=0;X<z.locationSize;X++)m(z.location+X,st.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let X=0;X<z.locationSize;X++)g(z.location+X);s.bindBuffer(s.ARRAY_BUFFER,K);for(let X=0;X<z.locationSize;X++)M(z.location+X,ct/z.locationSize,gt,nt,B*bt,($+ct/z.locationSize*X)*bt,_t)}else{if(W.isInstancedBufferAttribute){for(let st=0;st<z.locationSize;st++)m(z.location+st,W.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let st=0;st<z.locationSize;st++)g(z.location+st);s.bindBuffer(s.ARRAY_BUFFER,K);for(let st=0;st<z.locationSize;st++)M(z.location+st,ct/z.locationSize,gt,nt,ct*bt,ct/z.locationSize*st*bt,_t)}}else if(L!==void 0){let nt=L[N];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(z.location,nt);break;case 3:s.vertexAttrib3fv(z.location,nt);break;case 4:s.vertexAttrib4fv(z.location,nt);break;default:s.vertexAttrib1fv(z.location,nt)}}}}v()}function R(){C();for(let _ in i){let A=i[_];for(let T in A){let P=A[T];for(let k in P){let U=P[k];for(let L in U)h(U[L].object),delete U[L];delete P[k]}}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let T in A){let P=A[T];for(let k in P){let U=P[k];for(let L in U)h(U[L].object),delete U[L];delete P[k]}}delete i[_.id]}function b(_){for(let A in i){let T=i[A];for(let P in T){let k=T[P];if(k[_.id]===void 0)continue;let U=k[_.id];for(let L in U)h(U[L].object),delete U[L];delete k[_.id]}}}function w(_){for(let A in i){let T=i[A],P=_.isInstancedMesh===!0?_.id:0,k=T[P];if(k!==void 0){for(let U in k){let L=k[U];for(let N in L)h(L[N].object),delete L[N];delete k[U]}delete T[P],Object.keys(T).length===0&&delete i[A]}}}function C(){y(),a=!0,r!==n&&(r=n,u(r.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Mx(s,t,e){let i;function n(l){i=l}function r(l,u){s.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,h){h!==0&&(s.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let c=0;for(let d=0;d<h;d++)c+=u[d];e.update(c,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(b){return!(b!==fn&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Hi&&b!==Oi&&!w&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",h=l(u);h!==u&&(Qt("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:R,samples:E}}function wx(s){let t=this,e=null,i=0,n=!1,r=!1,a=new cn,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let d=f.length!==0||c||i!==0||n;return n=c,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=h(f,c,0)},this.setState=function(f,c,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=s.get(f);if(!n||p===null||p.length===0||r&&!g)r?h(null):u();else{let v=r?0:i,M=v*4,S=m.clippingState||null;l.value=S,S=h(p,c,M,d);for(let R=0;R!==M;++R)S[R]=e[R];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,c,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=c.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,S=d;M!==x;++M,S+=4)a.copy(f[M]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Jd=256,Tx=3,Ax=20,gp=256,bp=16,Ex=3,Rx=new q,Cx=new It,Ur=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Rx}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,c=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Cx));let g=new Cr(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=c,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jd,tc(t))}_fromTexture(t,e){t.mapping===Yn||t.mapping===ds?this._setSize(t.image.length===0?Jd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),i=Math.log2(t)-Tx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Px(),this._integrationMaterial=Ix());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bp);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Ex)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Px(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function Ix(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bp}},`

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
	`)}function Lx(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ax}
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
	`)}function Dx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(c,d=!1){return c==null?null:d?a(c):r(c)}function r(c){if(c&&c.isTexture){let d=c.mapping;if(d===Ra||d===Ca)if(t.has(c)){let p=t.get(c).texture;return o(p,c.mapping)}else{let p=c.image;if(p&&p.height>0){let x=new Oa(p.height);return x.fromEquirectangularTexture(s,c),t.set(c,x),c.addEventListener("dispose",u),o(x.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let d=c.mapping,p=d===Ra||d===Ca,x=d===Yn||d===ds;if(p||x){let g=e.get(c),m=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return i===null&&(i=new Ur(s)),g=p?i.fromEquirectangular(c,g):i.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),g.texture;if(g!==void 0)return g.texture;{let v=c.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Ur(s)),g=p?i.fromEquirectangular(c):i.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),c.addEventListener("dispose",h),g.texture):null}}}return c}function o(c,d){return d===Ra?c.mapping=Yn:d===Ca&&(c.mapping=ds),c}function l(c){let d=0,p=6;for(let x=0;x<p;x++)c[x]!==void 0&&d++;return d===p}function u(c){let d=c.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(c){let d=c.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function kx(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&$i("WebGLRenderer: "+i+" extension not supported."),n}}}function Nx(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function u(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,M=g.count>=65535?Sr:Mr,S=new M(Math.ceil(v/3)*6,1),R=S.array;if(x!==null){let b=x.array;m=x.version;for(let w=0,C=0;w<v;w+=3){let y=b[w+0],_=b[w+1],A=b[w+2];R[C++]=y,R[C++]=_,R[C++]=_,R[C++]=A,R[C++]=A,R[C++]=y}}else{m=g.version;for(let b=0,w=0;b<v;b+=3){let C=b+0,y=b+1,_=b+2;R[w++]=C,R[w++]=y,R[w++]=y,R[w++]=_,R[w++]=_,R[w++]=C}}S.version=m;let E=r.get(p);E&&t.remove(E),r.set(p,S)}function c(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:u,update:h,getWireframeAttribute:c,dispose:d}}function Fx(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,c){s.drawElements(i,c,r,f*a),e.update(c,i,1)}function u(f,c,d){d!==0&&(s.drawElementsInstanced(i,c,r,f*a,d),e.update(c,i,d))}function h(f,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=c[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function Ux(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function zx(s,t,e){let i=new WeakMap,n=new De;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,c=i.get(o);if(c===void 0||c.count!==f){let C=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",C)};c!==void 0&&c.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let S=o.attributes.position.count*M,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*R*4*f),b=new ua(E,S,R,f);b.type=Oi,b.needsUpdate=!0;let w=M*4;for(let y=0;y<f;y++){let _=g[y],A=m[y],T=v[y],P=S*R*4*y;for(let k=0;k<_.count;k++){let U=k*w;d===!0&&(n.fromBufferAttribute(_,k),E[P+U+0]=n.x,E[P+U+1]=n.y,E[P+U+2]=n.z,E[P+U+3]=0),p===!0&&(n.fromBufferAttribute(A,k),E[P+U+4]=n.x,E[P+U+5]=n.y,E[P+U+6]=n.z,E[P+U+7]=0),x===!0&&(n.fromBufferAttribute(T,k),E[P+U+8]=n.x,E[P+U+9]=n.y,E[P+U+10]=n.z,E[P+U+11]=T.itemSize===4?n.w:1)}}c={count:f,texture:b,size:new qt(S,R)},i.set(o,c),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<u.length;x++)d+=u[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",u)}l.getUniforms().setValue(s,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",c.size)}return{update:r}}function Bx(s,t,e,i,n){let r=new WeakMap;function a(u){let h=n.render.frame,f=u.geometry,c=t.get(u,f);if(r.get(c)!==h&&(t.update(c),r.set(c,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==h&&(e.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return c}function o(){r=new WeakMap}function l(u){let h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ox={[Oh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[kr]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};function Gx(s,t,e,i,n,r){let a=new je(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,h=new ke;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let f=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ne(h,f),d=new qn(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,M=[],S=!1,R=performance.now();this.setSize=function(E,b){a.setSize(E,b),o!==null&&o.setSize(E,b),l!==null&&l.setSize(E,b);for(let w=0;w<M.length;w++){let C=M[w];C.setSize&&C.setSize(E,b)}},this.setEffects=function(E){M=E,S=M.length>0&&M[0].isRenderPass===!0;let b=a.width,w=a.height;M.length>0&&o===null&&(o=new je(b,w,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new je(b,w,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&M.some(y=>y.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&u===null&&(u=new Hn(b,w),r===!0&&(u.format=En,u.type=Ys)),a.dispose(),a.depthTexture=C?u:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let y=0;y<M.length;y++){let _=M[y];_.setSize&&_.setSize(b,w),C&&_.needsDepthTexture===!0&&_.setDepthTexture&&_.setDepthTexture(u)}},this.begin=function(E,b){if(g||E.toneMapping===Yi&&M.length===0)return!1;if(v=b,b!==null){let w=b.width,C=b.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return S===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Yi,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=m,g=!0;let b=performance.now(),w=(b-R)/1e3;R=b;let C=a,y=o;for(let _=0;_<M.length;_++){let A=M[_];A.enabled!==!1&&(A.render(E,y,C,w),A.needsSwap!==!1&&(C=y,y=y===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,f.defines={},Me.getTransfer(p)===Ie&&(f.defines.SRGB_TRANSFER="");let _=Ox[x];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(v),E.render(c,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h.dispose(),f.dispose()}}var xp=new Pi,vp=new Hn(1,1),yp=new xa(1),_p=new ua,Mp=new jo,Sp=new ba,Zd=[],$d=[],Qd=new Float32Array(16),tp=new Float32Array(9),ep=new Float32Array(4);function Br(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Zd[n];if(r===void 0&&(r=new Float32Array(n),Zd[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function fi(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function di(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function rc(s,t){let e=$d[t];e===void 0&&(e=new Int32Array(t),$d[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Vx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;s.uniform2fv(this.addr,t),di(e,t)}}function Wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fi(e,t))return;s.uniform3fv(this.addr,t),di(e,t)}}function qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;s.uniform4fv(this.addr,t),di(e,t)}}function Xx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;ep.set(i),s.uniformMatrix2fv(this.addr,!1,ep),di(e,i)}}function Yx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;tp.set(i),s.uniformMatrix3fv(this.addr,!1,tp),di(e,i)}}function Kx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;Qd.set(i),s.uniformMatrix4fv(this.addr,!1,Qd),di(e,i)}}function jx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;s.uniform2iv(this.addr,t),di(e,t)}}function Zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;s.uniform3iv(this.addr,t),di(e,t)}}function $x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;s.uniform4iv(this.addr,t),di(e,t)}}function Qx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function tv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;s.uniform2uiv(this.addr,t),di(e,t)}}function ev(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;s.uniform3uiv(this.addr,t),di(e,t)}}function iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;s.uniform4uiv(this.addr,t),di(e,t)}}function ac(s){return s.version===0&&(s.compareFunction=iu,s.needsUpdate=!0),s}function nv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=ac(vp):r=xp,e.setTexture2D(t||r,n)}function sv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Mp,n)}function rv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ac(yp):r=Sp,e.setTextureCube(t||r,n)}function av(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||_p,n)}function ov(s){switch(s){case 5126:return Vx;case 35664:return Hx;case 35665:return Wx;case 35666:return qx;case 35674:return Xx;case 35675:return Yx;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Jx;case 35668:case 35672:return Zx;case 35669:case 35673:return $x;case 5125:return Qx;case 36294:return tv;case 36295:return ev;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return av}}function lv(s,t){s.uniform1fv(this.addr,t)}function cv(s,t){let e=Br(t,this.size,2);s.uniform2fv(this.addr,e)}function hv(s,t){let e=Br(t,this.size,3);s.uniform3fv(this.addr,e)}function uv(s,t){let e=Br(t,this.size,4);s.uniform4fv(this.addr,e)}function fv(s,t){let e=Br(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function dv(s,t){let e=Br(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function pv(s,t){let e=Br(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function mv(s,t){s.uniform1iv(this.addr,t)}function gv(s,t){s.uniform2iv(this.addr,t)}function bv(s,t){s.uniform3iv(this.addr,t)}function xv(s,t){s.uniform4iv(this.addr,t)}function vv(s,t){s.uniform1uiv(this.addr,t)}function yv(s,t){s.uniform2uiv(this.addr,t)}function _v(s,t){s.uniform3uiv(this.addr,t)}function Mv(s,t){s.uniform4uiv(this.addr,t)}function Sv(s,t,e){let i=this.cache,n=t.length,r=rc(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ac(vp):a=xp;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function wv(s,t,e){let i=this.cache,n=t.length,r=rc(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Mp,r[a])}function Tv(s,t,e){let i=this.cache,n=t.length,r=rc(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ac(yp):a=Sp;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Av(s,t,e){let i=this.cache,n=t.length,r=rc(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||_p,r[a])}function Ev(s){switch(s){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return bv;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return yv;case 36295:return _v;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}var vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ov(e.type)}},yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ev(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},gu=/(\w+)(\])?(\[|\.)?/g;function ip(s,t){s.seq.push(t),s.map[t.id]=t}function Rv(s,t,e){let i=s.name,n=i.length;for(gu.lastIndex=0;;){let r=gu.exec(i),a=gu.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===n){ip(e,u===void 0?new vu(o,s,t):new yu(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new _u(o),ip(e,f)),e=f}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Rv(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function np(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Cv=37297,Pv=0;function Iv(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var sp=new ie;function Lv(s){Me._getMatrix(sp,Me.workingColorSpace,s);let t=`mat3( ${sp.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case ha:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function rp(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Iv(s.getShaderSource(t),o)}else return r}function Dv(s,t){let e=Lv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kv={[Oh]:"Linear",[Gh]:"Reinhard",[Vh]:"Cineon",[kr]:"ACESFilmic",[Wh]:"AgX",[qh]:"Neutral",[Hh]:"Custom"};function Nv(s,t){let e=kv[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ic=new q;function Fv(){Me.getLuminanceCoefficients(ic);let s=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function zv(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Bv(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ba(s){return s!==""}function ap(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function op(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(s){return s.replace(Ov,Gv)}function Gv(s,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mu(e)}var Vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(s){return s.replace(Vv,Hv)}function Hv(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function cp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Wv={[fs]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function qv(s){return Wv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xv={[ds]:"ENVMAP_MODE_REFRACTION"};function Yv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Xv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kv={[ml]:"ENVMAP_BLENDING_MULTIPLY",[Rd]:"ENVMAP_BLENDING_MIX",[Cd]:"ENVMAP_BLENDING_ADD"};function jv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Kv[s.combine]||"ENVMAP_BLENDING_NONE"}function Jv(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=qv(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yv(e),f=jv(e),c=Uv(e),d=zv(r),p=n.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ba).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ba).join(`
`),g.length>0&&(g+=`
`)):(x=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),g=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?de.tonemapping_pars_fragment:"",e.toneMapping!==Yi?Nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Dv("linearToOutputTexel",e.outputColorSpace),Fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),a=Mu(a),a=ap(a,e),a=op(a,e),o=Mu(o),o=ap(o,e),o=op(o,e),a=lp(a),o=lp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,M=m+g+o,S=np(n,n.VERTEX_SHADER,v),R=np(n,n.FRAGMENT_SHADER,M);n.attachShader(p,S),n.attachShader(p,R),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function E(y){if(s.debug.checkShaderErrors){let _=n.getProgramInfoLog(p)||"",A=n.getShaderInfoLog(S)||"",T=n.getShaderInfoLog(R)||"",P=_.trim(),k=A.trim(),U=T.trim(),L=!0,N=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,S,R);else{let z=rp(n,S,"vertex"),W=rp(n,R,"fragment");$t("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+P+`
`+z+`
`+W)}else P!==""?Qt("WebGLProgram: Program Info Log:",P):(k===""||U==="")&&(N=!1);N&&(y.diagnostics={runnable:L,programLog:P,vertexShader:{log:k,prefix:x},fragmentShader:{log:U,prefix:g}})}n.deleteShader(S),n.deleteShader(R),b=new Fr(n,p),w=Bv(n,p)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,Cv)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=R,this}var Zv=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wu(t),e.set(t,i)),i}},wu=class{constructor(t){this.id=Zv++,this.code=t,this.usedTimes=0}};function $v(s){return s===ps||s===ka||s===Na}function Qv(s,t,e,i,n,r){let a=new fa,o=new Su,l=new Set,u=[],h=new Map,f=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,w,C,y,_,A){let T=y.fog,P=_.geometry,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?y.environment:null,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,L=t.get(b.envMap||k,U),N=c[b.type],z=i.precision;b.precision!==null&&(z=i.getMaxPrecision(b.precision),z!==b.precision&&Qt("WebGLProgram.getParameters:",b.precision,"not supported, using",z,"instead."));let W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,nt=W!==void 0?W.length:0,ct=0;P.morphAttributes.position!==void 0&&(ct=1),P.morphAttributes.normal!==void 0&&(ct=2),P.morphAttributes.color!==void 0&&(ct=3);let dt,K,gt,bt;if(N){let kt=Cn[N];dt=kt.vertexShader,K=kt.fragmentShader}else{dt=b.vertexShader,K=b.fragmentShader;let kt=o.getVertexShaderStage(b),ue=o.getFragmentShaderStage(b);o.update(b,kt,ue),gt=kt.id,bt=ue.id}let _t=s.getRenderTarget(),st=s.state.buffers.depth.getReversed(),B=_.isInstancedMesh===!0,$=_.isBatchedMesh===!0,X=!!b.map,V=!!b.matcap,it=!!L,ot=it&&L.isPMREMTexture===!0,ut=!!b.aoMap,tt=!!b.lightMap,j=!!b.bumpMap&&b.wireframe===!1,at=!!b.normalMap,Tt=!!b.displacementMap,zt=!!b.emissiveMap,Gt=!!b.metalnessMap,jt=!!b.roughnessMap,ee=b.anisotropy>0,G=b.clearcoat>0,ve=b.diffuseRoughness>0,ae=b.dispersion>0,he=b.retroreflectivity>0,St=b.iridescence>0,Oe=b.sheen>0,Wt=b.transmission>0,se=ee&&!!b.anisotropyMap,F=G&&!!b.clearcoatMap,I=G&&!!b.clearcoatNormalMap,J=G&&!!b.clearcoatRoughnessMap,xt=ve&&!!b.diffuseRoughnessMap,ft=St&&!!b.iridescenceMap,wt=St&&!!b.iridescenceThicknessMap,Et=Oe&&!!b.sheenColorMap,lt=Oe&&!!b.sheenRoughnessMap,ht=!!b.specularMap,At=!!b.specularColorMap,Ot=!!b.specularIntensityMap,O=Wt&&!!b.transmissionMap,rt=Wt&&!!b.thicknessMap,vt=!!b.gradientMap,Mt=!!b.alphaMap,Pt=b.alphaTest>0,Dt=!!b.alphaHash,Zt=!!b.extensions,yt=Yi;b.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(yt=s.toneMapping);let ce=ot?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Yt={shaderID:N,shaderType:b.type,shaderName:b.name,vertexShader:dt,fragmentShader:K,defines:b.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:z,batching:$,batchingColor:$&&_._colorsTexture!==null,instancing:B,instancingColor:B&&_.instanceColor!==null,instancingMorph:B&&_.morphTexture!==null,outputColorSpace:_t===null?s.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:X,matcap:V,envMap:it,envMapMode:it&&L.mapping,envMapPMREM:ot,envMapMaxLod:ot?ce.length-1:null,envMapSize:ot?ce[0].width:null,aoMap:ut,lightMap:tt,bumpMap:j,normalMap:at,displacementMap:Tt,emissiveMap:zt,normalMapObjectSpace:at&&b.normalMapType===Ld,normalMapTangentSpace:at&&b.normalMapType===Fa,packedNormalMap:at&&b.normalMapType===Fa&&$v(b.normalMap.format),metalnessMap:Gt,roughnessMap:jt,anisotropy:ee,anisotropyMap:se,clearcoat:G,clearcoatMap:F,clearcoatNormalMap:I,clearcoatRoughnessMap:J,diffuseRoughness:ve,diffuseRoughnessMap:xt,dispersion:ae,retroreflection:he,iridescence:St,iridescenceMap:ft,iridescenceThicknessMap:wt,sheen:Oe,sheenColorMap:Et,sheenRoughnessMap:lt,specularMap:ht,specularColorMap:At,specularIntensityMap:Ot,transmission:Wt,transmissionMap:O,thicknessMap:rt,gradientMap:vt,opaque:b.transparent===!1&&b.blending===Ir&&b.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Pt,alphaHash:Dt,combine:b.combine,mapUv:X&&d(b.map.channel),aoMapUv:ut&&d(b.aoMap.channel),lightMapUv:tt&&d(b.lightMap.channel),bumpMapUv:j&&d(b.bumpMap.channel),normalMapUv:at&&d(b.normalMap.channel),displacementMapUv:Tt&&d(b.displacementMap.channel),emissiveMapUv:zt&&d(b.emissiveMap.channel),metalnessMapUv:Gt&&d(b.metalnessMap.channel),roughnessMapUv:jt&&d(b.roughnessMap.channel),anisotropyMapUv:se&&d(b.anisotropyMap.channel),clearcoatMapUv:F&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:lt&&d(b.sheenRoughnessMap.channel),specularMapUv:ht&&d(b.specularMap.channel),specularColorMapUv:At&&d(b.specularColorMap.channel),specularIntensityMapUv:Ot&&d(b.specularIntensityMap.channel),transmissionMapUv:O&&d(b.transmissionMap.channel),thicknessMapUv:rt&&d(b.thicknessMap.channel),alphaMapUv:Mt&&d(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(at||ee),vertexNormals:!!P.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!P.attributes.uv&&(X||Mt),fog:!!T,useFog:b.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||P.attributes.normal===void 0&&at===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ct,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:A.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:yt,decodeVideoTexture:X&&b.map.isVideoTexture===!0&&Me.getTransfer(b.map.colorSpace)===Ie,decodeVideoTextureEmissive:zt&&b.emissiveMap.isVideoTexture===!0&&Me.getTransfer(b.emissiveMap.colorSpace)===Ie,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ye,flipSided:b.side===Mi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Zt&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&b.extensions.multiDraw===!0||$)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function x(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)w.push(C),w.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(g(w,b),m(w,b)),w.push(b.customProgramCacheKey),w.join()}function g(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function m(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let w=c[b.type],C;if(w){let y=Cn[w];C=Js.clone(y.uniforms)}else C=b.uniforms;return C}function M(b,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Jv(s,w,b,n),u.push(C),h.set(w,C)),C}function S(b){if(--b.usedTimes===0){let w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),h.delete(b.cacheKey),b.destroy()}}function R(b){o.remove(b)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:R,programs:u,dispose:E}}function t1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function e1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function hp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function up(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(c){let d=0;return c.isInstancedMesh&&(d+=2),c.isSkinnedMesh&&(d+=1),d}function o(c,d,p,x,g,m){let v=s[t];return v===void 0?(v={id:c.id,object:c,geometry:d,material:p,materialVariant:a(c),groupOrder:x,renderOrder:c.renderOrder,z:g,group:m},s[t]=v):(v.id=c.id,v.object=c,v.geometry=d,v.material=p,v.materialVariant=a(c),v.groupOrder=x,v.renderOrder=c.renderOrder,v.z=g,v.group=m),t++,v}function l(c,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let M=o(c,d,p,x,g,m);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function u(c,d,p,x,g,m){let v=o(c,d,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function h(c,d){e.length>1&&e.sort(c||e1),i.length>1&&i.sort(d||hp),n.length>1&&n.sort(d||hp)}function f(){for(let c=t,d=s.length;c<d;c++){let p=s[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:u,finish:f,sort:h}}function i1(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new up,s.set(i,[a])):n>=r.length?(a=new up,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function n1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new It};break;case"SpotLight":e={position:new q,direction:new q,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new q,halfWidth:new q,halfHeight:new q};break}return s[t.id]=e,e}}}function s1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var r1=0;function a1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function o1(s){let t=new n1,e=s1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new q,r=new fe,a=new fe;function o(u){let h=0,f=0,c=0,d=0,p=0,x=0,g=0,m=0,v=0,M=0,S=0,R=0,E=0,b=0,w=0,C=0;u.sort(a1);for(let _=0,A=u.length;_<A;_++){let T=u[_],P=T.color,k=T.intensity,U=T.distance,L=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===ps?L=T.shadow.map.texture:L=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=P.r*k,f+=P.g*k,c+=P.b*k;else if(T.isSunLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let z=T.shadow,W=e.get(T);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=L;let nt=z.getViewportCount();for(let ct=0;ct<nt;ct++)i.sunShadowMatrix[x+ct]=z.getMatrix(ct),i.sunShadowCascade[x+ct]=z._cascadeData[ct];x+=nt,p++}i.sun[d]=N,d++}else if(T.isDirectionalLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let z=T.shadow,W=e.get(T);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=L,i.directionalShadowMatrix[g]=T.shadow.matrix,R++}i.directional[g]=N,g++}else if(T.isSpotLight){let N=t.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(P).multiplyScalar(k),N.distance=U,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,i.spot[v]=N;let z=T.shadow;if(T.map&&(i.spotLightMap[w]=T.map,w++,z.updateMatrices(T),T.castShadow&&C++),i.spotLightMatrix[v]=z.matrix,T.castShadow){let W=e.get(T);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=L,b++}v++}else if(T.isRectAreaLight){let N=t.get(T);N.color.copy(P).multiplyScalar(k),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),i.rectArea[M]=N,M++}else if(T.isPointLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){let z=T.shadow,W=e.get(T);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,W.shadowCameraNear=z.camera.near,W.shadowCameraFar=z.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=T.shadow.matrix,E++}i.point[m]=N,m++}else if(T.isHemisphereLight){let N=t.get(T);N.skyColor.copy(T.color).multiplyScalar(k),N.groundColor.copy(T.groundColor).multiplyScalar(k),i.hemi[S]=N,S++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=c;let y=i.hash;(y.sunLength!==d||y.directionalLength!==g||y.pointLength!==m||y.spotLength!==v||y.rectAreaLength!==M||y.hemiLength!==S||y.numSunShadows!==p||y.numDirectionalShadows!==R||y.numPointShadows!==E||y.numSpotShadows!==b||y.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=M,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,y.sunLength=d,y.directionalLength=g,y.pointLength=m,y.spotLength=v,y.rectAreaLength=M,y.hemiLength=S,y.numSunShadows=p,y.numDirectionalShadows=R,y.numPointShadows=E,y.numSpotShadows=b,y.numSpotMaps=w,i.version=r1++)}function l(u,h){let f=0,c=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,M=u.length;v<M;v++){let S=u[v];if(S.isSunLight){let R=i.sun[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let R=i.directional[c];R.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(m),c++}else if(S.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function fp(s){let t=new o1(s),e=[],i=[],n=[];function r(f){h.camera=f,e.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function u(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function l1(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new fp(s),t.set(n,[o])):r>=a.length?(o=new fp(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h1=`uniform sampler2D shadow_pass;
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
}`,u1=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],f1=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],dp=new fe,za=new q,bu=new q;function d1(s,t,e){let i=new ls,n=new qt,r=new qt,a=new De,o=new el,l=new il,u={},h=e.maxTextureSize,f={[Bi]:Mi,[Mi]:Bi,[ye]:ye},c=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:c1,fragmentShader:h1}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let p=new ke;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ne(p,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let m=this.type;this.render=function(E,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===ud&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let C=s.getRenderTarget(),y=s.getActiveCubeFace(),_=s.getActiveMipmapLevel(),A=s.state;A.setBlending(Xn),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let T=m!==this.type;T&&b.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=E.length;P<k;P++){let U=E[P],L=U.shadow;if(L===void 0){Qt("WebGLShadowMap:",U,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;n.copy(L.mapSize);let N=L.getFrameExtents();n.multiply(N),r.copy(L.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/N.x),n.x=r.x*N.x,L.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/N.y),n.y=r.y*N.y,L.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(L.camera._reversedDepth=z,L.map===null||T===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Pr){if(U.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new je(n.x,n.y,{format:ps,type:ei,minFilter:ui,magFilter:ui,generateMipmaps:!1}),L.map.texture.name=U.name+".shadowMap",L.map.depthTexture=new Hn(n.x,n.y,Oi),L.map.depthTexture.name=U.name+".shadowMapDepth",L.map.depthTexture.format=_n,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ke,L.map.depthTexture.magFilter=Ke}else U.isPointLight?(L.map=new Oa(n.x),L.map.depthTexture=new xa(n.x,un)):(L.map=new je(n.x,n.y),L.map.depthTexture=new Hn(n.x,n.y,un)),L.map.depthTexture.name=U.name+".shadowMap",L.map.depthTexture.format=_n,this.type===fs?(L.map.depthTexture.compareFunction=z?eu:tu,L.map.depthTexture.minFilter=ui,L.map.depthTexture.magFilter=ui):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ke,L.map.depthTexture.magFilter=Ke);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==n.x||L.map.height!==n.y)&&L.map.setSize(n.x,n.y);let W=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();U.isPointLight!==!0&&L.updateMatrices(U,w);let nt=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:w.layers;for(let ct=0;ct<W;ct++){let dt=L.getCamera(ct);if(U.isPointLight){let K=L.camera,gt=L.matrix,bt=U.distance||K.far;bt!==K.far&&(K.far=bt,K.updateProjectionMatrix()),za.setFromMatrixPosition(U.matrixWorld),K.position.copy(za),bu.copy(K.position),bu.add(u1[ct]),K.up.copy(f1[ct]),K.lookAt(bu),K.updateMatrixWorld(),gt.makeTranslation(-za.x,-za.y,-za.z),dp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),L._frustum.setFromProjectionMatrix(dp,K.coordinateSystem,K.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)s.setRenderTarget(L.map,ct),s.clear();else{ct===0&&(s.setRenderTarget(L.map),s.clear());let K=L.getViewport(ct);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),A.viewport(a)}i=L.getFrustum(ct),S(b,w,dt,U,nt,this.type)}L.isPointLightShadow!==!0&&this.type===Pr&&v(L,w),L.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(C,y,_)};function v(E,b){let w=t.update(x);c.defines.VSM_SAMPLES!==E.blurSamples&&(c.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new je(n.x,n.y,{format:ps,type:ei}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),c.uniforms.shadow_pass.value=E.map.depthTexture,c.uniforms.resolution.value.set(E.map.width,E.map.height),c.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(b,null,w,c,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(b,null,w,d,x,null)}function M(E,b,w,C){let y=null,_=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(_!==void 0)y=_;else if(y=w.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let A=y.uuid,T=b.uuid,P=u[A];P===void 0&&(P={},u[A]=P);let k=P[T];k===void 0&&(k=y.clone(),P[T]=k,b.addEventListener("dispose",R)),y=k}if(y.visible=b.visible,y.wireframe=b.wireframe,C===Pr?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:f[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let A=s.properties.get(y);A.light=w}return y}function S(E,b,w,C,y,_){if(E.visible===!1)return;if(E.layers.test(y)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Pr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let P=t.update(E),k=E.material;if(Array.isArray(k)){let U=P.groups;for(let L=0,N=U.length;L<N;L++){let z=U[L],W=k[z.materialIndex];if(W&&W.visible){let nt=M(E,W,C,_);E.onBeforeShadow(s,E,b,w,P,nt,z),s.renderBufferDirect(w,null,P,nt,E,z),E.onAfterShadow(s,E,b,w,P,nt,z)}}}else if(k.visible){let U=M(E,k,C,_);E.onBeforeShadow(s,E,b,w,P,U,null),s.renderBufferDirect(w,null,P,U,E,null),E.onAfterShadow(s,E,b,w,P,U,null)}}let T=E.children;for(let P=0,k=T.length;P<k;P++)S(T[P],b,w,C,y,_)}function R(E){E.target.removeEventListener("dispose",R);for(let w in u){let C=u[w],y=E.target.uuid;y in C&&(C[y].dispose(),delete C[y])}}}function p1(s,t){function e(){let O=!1,rt=new De,vt=null,Mt=new De(0,0,0,0);return{setMask:function(Pt){vt!==Pt&&!O&&(s.colorMask(Pt,Pt,Pt,Pt),vt=Pt)},setLocked:function(Pt){O=Pt},setClear:function(Pt,Dt,Zt,yt,ce){ce===!0&&(Pt*=yt,Dt*=yt,Zt*=yt),rt.set(Pt,Dt,Zt,yt),Mt.equals(rt)===!1&&(s.clearColor(Pt,Dt,Zt,yt),Mt.copy(rt))},reset:function(){O=!1,vt=null,Mt.set(-1,0,0,0)}}}function i(){let O=!1,rt=!1,vt=null,Mt=null,Pt=null;return{setReversed:function(Dt){if(rt!==Dt){let Zt=t.get("EXT_clip_control");Dt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),rt=Dt;let yt=Pt;Pt=null,this.setClear(yt)}},getReversed:function(){return rt},setTest:function(Dt){Dt?st(s.DEPTH_TEST):B(s.DEPTH_TEST)},setMask:function(Dt){vt!==Dt&&!O&&(s.depthMask(Dt),vt=Dt)},setFunc:function(Dt){if(rt&&(Dt=Hd[Dt]),Mt!==Dt){switch(Dt){case Uo:s.depthFunc(s.NEVER);break;case zo:s.depthFunc(s.ALWAYS);break;case Bo:s.depthFunc(s.LESS);break;case gr:s.depthFunc(s.LEQUAL);break;case Oo:s.depthFunc(s.EQUAL);break;case Go:s.depthFunc(s.GEQUAL);break;case Vo:s.depthFunc(s.GREATER);break;case Ho:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Mt=Dt}},setLocked:function(Dt){O=Dt},setClear:function(Dt){Pt!==Dt&&(Pt=Dt,rt&&(Dt=1-Dt),s.clearDepth(Dt))},reset:function(){O=!1,vt=null,Mt=null,Pt=null,rt=!1}}}function n(){let O=!1,rt=null,vt=null,Mt=null,Pt=null,Dt=null,Zt=null,yt=null,ce=null;return{setTest:function(Yt){O||(Yt?st(s.STENCIL_TEST):B(s.STENCIL_TEST))},setMask:function(Yt){rt!==Yt&&!O&&(s.stencilMask(Yt),rt=Yt)},setFunc:function(Yt,kt,ue){(vt!==Yt||Mt!==kt||Pt!==ue)&&(s.stencilFunc(Yt,kt,ue),vt=Yt,Mt=kt,Pt=ue)},setOp:function(Yt,kt,ue){(Dt!==Yt||Zt!==kt||yt!==ue)&&(s.stencilOp(Yt,kt,ue),Dt=Yt,Zt=kt,yt=ue)},setLocked:function(Yt){O=Yt},setClear:function(Yt){ce!==Yt&&(s.clearStencil(Yt),ce=Yt)},reset:function(){O=!1,rt=null,vt=null,Mt=null,Pt=null,Dt=null,Zt=null,yt=null,ce=null}}}let r=new e,a=new i,o=new n,l={},u=new WeakMap,h={},f={},c={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,S=null,R=null,E=null,b=null,w=new It(0,0,0),C=0,y=!1,_=null,A=null,T=null,P=null,k=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,N=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),L=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),L=N>=2);let W=null,nt={},ct=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),K=new De().fromArray(ct),gt=new De().fromArray(dt);function bt(O,rt,vt,Mt){let Pt=new Uint8Array(4),Dt=s.createTexture();s.bindTexture(O,Dt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<vt;Zt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,Mt,0,s.RGBA,s.UNSIGNED_BYTE,Pt):s.texImage2D(rt+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pt);return Dt}let _t={};_t[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(s.DEPTH_TEST),a.setFunc(gr),at(!1),Tt(Fh),st(s.CULL_FACE),tt(Xn);function st(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function B(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function $(O,rt){return O===s.FRAMEBUFFER?c[s.DRAW_FRAMEBUFFER]===rt&&c[s.READ_FRAMEBUFFER]===rt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,rt),c[s.DRAW_FRAMEBUFFER]=rt,c[s.READ_FRAMEBUFFER]=rt,!0):c[O]===rt?!1:(s.bindFramebuffer(O,rt),c[O]=rt,!0)}function X(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),c[O]||null}function V(O,rt){let vt=p,Mt=!1;if(O){vt=d.get(rt),vt===void 0&&(vt=[],d.set(rt,vt));let Pt=O.textures;if(vt.length!==Pt.length||vt[0]!==s.COLOR_ATTACHMENT0){for(let Dt=0,Zt=Pt.length;Dt<Zt;Dt++)vt[Dt]=s.COLOR_ATTACHMENT0+Dt;vt.length=Pt.length,Mt=!0}}else vt[0]!==s.BACK&&(vt[0]=s.BACK,Mt=!0);Mt&&s.drawBuffers(vt)}function it(O){return x!==O?(s.useProgram(O),x=O,!0):!1}let ot={[qs]:s.FUNC_ADD,[fd]:s.FUNC_SUBTRACT,[dd]:s.FUNC_REVERSE_SUBTRACT};ot[pd]=s.MIN,ot[md]=s.MAX;let ut={[gd]:s.ZERO,[Dr]:s.ONE,[bd]:s.SRC_COLOR,[Bh]:s.SRC_ALPHA,[Sd]:s.SRC_ALPHA_SATURATE,[_d]:s.DST_COLOR,[vd]:s.DST_ALPHA,[xd]:s.ONE_MINUS_SRC_COLOR,[Xs]:s.ONE_MINUS_SRC_ALPHA,[Md]:s.ONE_MINUS_DST_COLOR,[yd]:s.ONE_MINUS_DST_ALPHA,[wd]:s.CONSTANT_COLOR,[Td]:s.ONE_MINUS_CONSTANT_COLOR,[Ad]:s.CONSTANT_ALPHA,[Ed]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(O,rt,vt,Mt,Pt,Dt,Zt,yt,ce,Yt){if(O===Xn){g===!0&&(B(s.BLEND),g=!1);return}if(g===!1&&(st(s.BLEND),g=!0),O!==Lr){if(O!==m||Yt!==y){if((v!==qs||R!==qs)&&(s.blendEquation(s.FUNC_ADD),v=qs,R=qs),Yt)switch(O){case Ir:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Si:s.blendFunc(s.ONE,s.ONE);break;case Uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:$t("WebGLState: Invalid blending: ",O);break}else switch(O){case Ir:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Uh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",O);break}M=null,S=null,E=null,b=null,w.set(0,0,0),C=0,m=O,y=Yt}return}Pt=Pt||rt,Dt=Dt||vt,Zt=Zt||Mt,(rt!==v||Pt!==R)&&(s.blendEquationSeparate(ot[rt],ot[Pt]),v=rt,R=Pt),(vt!==M||Mt!==S||Dt!==E||Zt!==b)&&(s.blendFuncSeparate(ut[vt],ut[Mt],ut[Dt],ut[Zt]),M=vt,S=Mt,E=Dt,b=Zt),(yt.equals(w)===!1||ce!==C)&&(s.blendColor(yt.r,yt.g,yt.b,ce),w.copy(yt),C=ce),m=O,y=!1}function j(O,rt){O.side===ye?B(s.CULL_FACE):st(s.CULL_FACE);let vt=O.side===Mi;rt&&(vt=!vt),at(vt),O.blending===Ir&&O.transparent===!1?tt(Xn):tt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Mt=O.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):B(s.SAMPLE_ALPHA_TO_COVERAGE)}function at(O){_!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),_=O)}function Tt(O){O!==cd?(st(s.CULL_FACE),O!==A&&(O===Fh?s.cullFace(s.BACK):O===hd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):B(s.CULL_FACE),A=O}function zt(O){O!==T&&(L&&s.lineWidth(O),T=O)}function Gt(O,rt,vt){O?(st(s.POLYGON_OFFSET_FILL),(P!==rt||k!==vt)&&(P=rt,k=vt,a.getReversed()&&(rt=-rt,vt=-vt),s.polygonOffset(rt,vt))):B(s.POLYGON_OFFSET_FILL)}function jt(O){O?st(s.SCISSOR_TEST):B(s.SCISSOR_TEST)}function ee(O){O===void 0&&(O=s.TEXTURE0+U-1),W!==O&&(s.activeTexture(O),W=O)}function G(O,rt,vt){vt===void 0&&(W===null?vt=s.TEXTURE0+U-1:vt=W);let Mt=nt[vt];Mt===void 0&&(Mt={type:void 0,texture:void 0},nt[vt]=Mt),(Mt.type!==O||Mt.texture!==rt)&&(W!==vt&&(s.activeTexture(vt),W=vt),s.bindTexture(O,rt||_t[O]),Mt.type=O,Mt.texture=rt)}function ve(){let O=nt[W];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ae(){try{s.compressedTexImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function he(){try{s.compressedTexImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function St(){try{s.texSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function Oe(){try{s.texSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function Wt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function se(){try{s.compressedTexSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function F(){try{s.texStorage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function I(){try{s.texStorage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function J(){try{s.texImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function xt(){try{s.texImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function ft(O){return f[O]!==void 0?f[O]:s.getParameter(O)}function wt(O,rt){f[O]!==rt&&(s.pixelStorei(O,rt),f[O]=rt)}function Et(O){K.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function lt(O){gt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),gt.copy(O))}function ht(O,rt){let vt=u.get(rt);vt===void 0&&(vt=new WeakMap,u.set(rt,vt));let Mt=vt.get(O);Mt===void 0&&(Mt=s.getUniformBlockIndex(rt,O.name),s.uniformBlockBinding(rt,Mt,Mt),vt.set(O,Mt))}function At(O,rt,vt){let Pt=u.get(rt).get(O);l[Pt]!==vt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Pt,vt),l[Pt]=vt)}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,nt={},c={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,S=null,R=null,E=null,b=null,w=new It(0,0,0),C=0,y=!1,_=null,A=null,T=null,P=null,k=null,K.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:B,bindFramebuffer:$,getBoundFramebuffer:X,drawBuffers:V,useProgram:it,setBlending:tt,setMaterial:j,setFlipSided:at,setCullFace:Tt,setLineWidth:zt,setPolygonOffset:Gt,setScissorTest:jt,activeTexture:ee,bindTexture:G,unbindTexture:ve,compressedTexImage2D:ae,compressedTexImage3D:he,texImage2D:J,texImage3D:xt,pixelStorei:wt,getParameter:ft,updateUBOMapping:ht,uniformBlockBinding:At,texStorage2D:F,texStorage3D:I,texSubImage2D:St,texSubImage3D:Oe,compressedTexSubImage2D:Wt,compressedTexSubImage3D:se,scissor:Et,viewport:lt,reset:Ot}}function m1(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new qt,h=new WeakMap,f=new Set,c,d=new WeakMap,p=new Set,x=new FinalizationRegistry(F=>p.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,I){return g?new OffscreenCanvas(F,I):xr("canvas")}function v(F,I,J){let xt=1,ft=se(F);if((ft.width>J||ft.height>J)&&(xt=J/Math.max(ft.width,ft.height)),xt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let wt=Math.floor(xt*ft.width),Et=Math.floor(xt*ft.height);c===void 0&&(c=m(wt,Et));let lt=I?m(wt,Et):c;return lt.width=wt,lt.height=Et,lt.getContext("2d").drawImage(F,0,0,wt,Et),Qt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+wt+"x"+Et+")."),lt}else return"data"in F&&Qt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),F;return F}function M(F){return F.type===Oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function S(F){s.generateMipmap(F)}function R(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(F,I,J,xt,ft,wt=!1){if(F!==null){if(s[F]!==void 0)return s[F];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Et;xt&&(Et=t.get("EXT_texture_norm16"),Et||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=I;if(I===s.RED&&(J===s.FLOAT&&(lt=s.R32F),J===s.HALF_FLOAT&&(lt=s.R16F),J===s.UNSIGNED_BYTE&&(lt=s.R8),J===s.UNSIGNED_SHORT&&Et&&(lt=Et.R16_EXT),J===s.SHORT&&Et&&(lt=Et.R16_SNORM_EXT)),I===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(lt=s.R8UI),J===s.UNSIGNED_SHORT&&(lt=s.R16UI),J===s.UNSIGNED_INT&&(lt=s.R32UI),J===s.BYTE&&(lt=s.R8I),J===s.SHORT&&(lt=s.R16I),J===s.INT&&(lt=s.R32I)),I===s.RG&&(J===s.FLOAT&&(lt=s.RG32F),J===s.HALF_FLOAT&&(lt=s.RG16F),J===s.UNSIGNED_BYTE&&(lt=s.RG8),J===s.UNSIGNED_SHORT&&Et&&(lt=Et.RG16_EXT),J===s.SHORT&&Et&&(lt=Et.RG16_SNORM_EXT)),I===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(lt=s.RG8UI),J===s.UNSIGNED_SHORT&&(lt=s.RG16UI),J===s.UNSIGNED_INT&&(lt=s.RG32UI),J===s.BYTE&&(lt=s.RG8I),J===s.SHORT&&(lt=s.RG16I),J===s.INT&&(lt=s.RG32I)),I===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(lt=s.RGB8UI),J===s.UNSIGNED_SHORT&&(lt=s.RGB16UI),J===s.UNSIGNED_INT&&(lt=s.RGB32UI),J===s.BYTE&&(lt=s.RGB8I),J===s.SHORT&&(lt=s.RGB16I),J===s.INT&&(lt=s.RGB32I)),I===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(lt=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(lt=s.RGBA16UI),J===s.UNSIGNED_INT&&(lt=s.RGBA32UI),J===s.BYTE&&(lt=s.RGBA8I),J===s.SHORT&&(lt=s.RGBA16I),J===s.INT&&(lt=s.RGBA32I)),I===s.RGB&&(J===s.UNSIGNED_SHORT&&Et&&(lt=Et.RGB16_EXT),J===s.SHORT&&Et&&(lt=Et.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(lt=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(lt=s.R11F_G11F_B10F)),I===s.RGBA){let ht=wt?ha:Me.getTransfer(ft);J===s.FLOAT&&(lt=s.RGBA32F),J===s.HALF_FLOAT&&(lt=s.RGBA16F),J===s.UNSIGNED_BYTE&&(lt=ht===Ie?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&Et&&(lt=Et.RGBA16_EXT),J===s.SHORT&&Et&&(lt=Et.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(lt=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(lt=s.RGB5_A1)}return(lt===s.R16F||lt===s.R32F||lt===s.RG16F||lt===s.RG32F||lt===s.RGBA16F||lt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function b(F,I){let J;return F?I===null||I===un||I===Ys?J=s.DEPTH24_STENCIL8:I===Oi?J=s.DEPTH32F_STENCIL8:I===Nr&&(J=s.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===un||I===Ys?J=s.DEPTH_COMPONENT24:I===Oi?J=s.DEPTH_COMPONENT32F:I===Nr&&(J=s.DEPTH_COMPONENT16),J}function w(F,I){return M(F)===!0||F.isFramebufferTexture&&F.minFilter!==Ke&&F.minFilter!==ui?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function C(F){let I=new WeakRef(F);i.get(F).__ref=I,p.add(I),x.register(F,I,I)}function y(F){let I=i.get(F).__ref;I!==void 0&&(p.delete(I),x.unregister(I))}function _(F){T(F.target)}function A(F){P(F.target)}function T(F){F.removeEventListener("dispose",_),y(F),U(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function P(F){F.removeEventListener("dispose",A),y(F),N(F)}function k(){for(let F of p){let I=F.deref();I!==void 0&&(I.isRenderTarget===!0?P(I):T(I))}p.clear(),f.clear()}function U(F){let I=i.get(F);if(I.__webglInit===void 0)return;let J=F.source,xt=d.get(J);if(xt){let ft=xt[I.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&L(F),Object.keys(xt).length===0&&d.delete(J)}i.remove(F)}function L(F){let I=i.get(F);s.deleteTexture(I.__webglTexture);let J=F.source,xt=d.get(J);delete xt[I.__cacheKey],a.memory.textures--}function N(F){let I=i.get(F);I.__depthDisposeCallback&&I.__depthDisposeCallback();let J=F.depthTexture;if(J&&J.renderTarget===F&&T(J),F.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(I.__webglFramebuffer[ft]))for(let wt=0;wt<I.__webglFramebuffer[ft].length;wt++)s.deleteFramebuffer(I.__webglFramebuffer[ft][wt]);else s.deleteFramebuffer(I.__webglFramebuffer[ft]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[ft])}else{if(Array.isArray(I.__webglFramebuffer))for(let ft=0;ft<I.__webglFramebuffer.length;ft++)s.deleteFramebuffer(I.__webglFramebuffer[ft]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ft=0;ft<I.__webglColorRenderbuffer.length;ft++)I.__webglColorRenderbuffer[ft]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[ft]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let xt=F.textures;for(let ft=0,wt=xt.length;ft<wt;ft++){let Et=i.get(xt[ft]);Et.__webglTexture&&(s.deleteTexture(Et.__webglTexture),a.memory.textures--),i.remove(xt[ft])}i.remove(F)}let z=0;function W(){z=0}function nt(){return z}function ct(F){z=F}function dt(){let F=z;return F>=n.maxTextures&&Qt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+n.maxTextures),z+=1,F}function K(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.mipmapsAutoUpdate),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function gt(F,I){let J=i.get(F);if(F.isVideoTexture&&Oe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&J.__version!==F.version){let xt=F.image;if(xt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(J,F,I);return}}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+I)}function bt(F,I){let J=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){tt(J,F,I);return}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+I)}function _t(F,I){let J=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){tt(J,F,I);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+I)}function st(F,I){let J=i.get(F);if(F.version>0&&J.__version!==F.version){j(J,F,I);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+I)}let B={[On]:s.REPEAT,[yn]:s.CLAMP_TO_EDGE,[Wo]:s.MIRRORED_REPEAT},$={[Ke]:s.NEAREST,[gl]:s.NEAREST_MIPMAP_NEAREST,[Yh]:s.NEAREST_MIPMAP_LINEAR,[ui]:s.LINEAR,[Pd]:s.LINEAR_MIPMAP_NEAREST,[Kn]:s.LINEAR_MIPMAP_LINEAR},X={[kd]:s.NEVER,[iu]:s.ALWAYS,[Nd]:s.LESS,[tu]:s.LEQUAL,[Fd]:s.EQUAL,[eu]:s.GEQUAL,[Ud]:s.GREATER,[zd]:s.NOTEQUAL};function V(F,I){let J=I.magFilter,xt=I.minFilter;if(I.type===Oi&&I.format!==_n&&I.format!==En&&t.has("OES_texture_float_linear")===!1&&((J!==Ke||xt!==Ke&&xt!==gl)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ke,xt=xt!==Ke&&xt!==ui&&I.mipmaps.length>0?gl:Ke),s.texParameteri(F,s.TEXTURE_WRAP_S,B[I.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,B[I.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,B[I.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,$[J]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,$[xt]),I.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,X[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Ke||I.minFilter!==Yh&&I.minFilter!==Kn||I.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,n.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function it(F,I){let J=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",_),C(I));let xt=I.source,ft=d.get(xt);ft===void 0&&(ft={},d.set(xt,ft));let wt=K(I);if(wt!==F.__cacheKey){ft[wt]===void 0&&(ft[wt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ft[wt].usedTimes++;let Et=ft[F.__cacheKey];Et!==void 0&&(ft[F.__cacheKey].usedTimes--,Et.usedTimes===0&&L(I)),F.__cacheKey=wt,F.__webglTexture=ft[wt].texture}return J}function ot(F,I,J){return Math.floor(Math.floor(F/J)/I)}function ut(F,I,J,xt){let wt=F.updateRanges;if(wt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,J,xt,I.data);else{wt.sort((Ot,O)=>Ot.start-O.start);let Et=0;for(let Ot=1;Ot<wt.length;Ot++){let O=wt[Et],rt=wt[Ot],vt=O.start+O.count,Mt=ot(rt.start,I.width,4),Pt=ot(O.start,I.width,4);rt.start<=vt+1&&Mt===Pt&&ot(rt.start+rt.count-1,I.width,4)===Mt?O.count=Math.max(O.count,rt.start+rt.count-O.start):(++Et,wt[Et]=rt)}wt.length=Et+1;let lt=e.getParameter(s.UNPACK_ROW_LENGTH),ht=e.getParameter(s.UNPACK_SKIP_PIXELS),At=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let Ot=0,O=wt.length;Ot<O;Ot++){let rt=wt[Ot],vt=Math.floor(rt.start/4),Mt=Math.ceil(rt.count/4),Pt=vt%I.width,Dt=Math.floor(vt/I.width),Zt=Mt,yt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,Pt,Dt,Zt,yt,J,xt,I.data)}F.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,lt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,At)}}function tt(F,I,J){let xt=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(xt=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(xt=s.TEXTURE_3D);let ft=it(F,I),wt=I.source;e.bindTexture(xt,F.__webglTexture,s.TEXTURE0+J);let Et=i.get(wt);if(wt.version!==Et.__version||ft===!0){if(e.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let yt=Me.getPrimaries(Me.workingColorSpace),ce=I.colorSpace===Ki?null:Me.getPrimaries(I.colorSpace),Yt=I.colorSpace===Ki||yt===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment);let ht=v(I.image,!1,n.maxTextureSize);ht=Wt(I,ht);let At=r.convert(I.format,I.colorSpace),Ot=r.convert(I.type),O=E(I.internalFormat,At,Ot,I.normalized,I.colorSpace,I.isVideoTexture);V(xt,I);let rt,vt=I.mipmaps,Mt=I.isVideoTexture!==!0,Pt=Et.__version===void 0||ft===!0,Dt=wt.dataReady,Zt=w(I,ht);if(I.isDepthTexture)O=b(I.format===En,I.type),Pt&&(Mt?e.texStorage2D(s.TEXTURE_2D,1,O,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,O,ht.width,ht.height,0,At,Ot,null));else if(I.isDataTexture)if(vt.length>0){Mt&&Pt&&e.texStorage2D(s.TEXTURE_2D,Zt,O,vt[0].width,vt[0].height);for(let yt=0,ce=vt.length;yt<ce;yt++)rt=vt[yt],Mt?Dt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,rt.width,rt.height,At,Ot,rt.data):e.texImage2D(s.TEXTURE_2D,yt,O,rt.width,rt.height,0,At,Ot,rt.data);I.generateMipmaps=!1}else Mt?(Pt&&e.texStorage2D(s.TEXTURE_2D,Zt,O,ht.width,ht.height),Dt&&ut(I,ht,At,Ot)):e.texImage2D(s.TEXTURE_2D,0,O,ht.width,ht.height,0,At,Ot,ht.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Mt&&Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,O,vt[0].width,vt[0].height,ht.depth);for(let yt=0,ce=vt.length;yt<ce;yt++)if(rt=vt[yt],I.format!==fn)if(At!==null)if(Mt){if(Dt)if(I.layerUpdates.size>0){let Yt=hu(rt.width,rt.height,I.format,I.type);for(let kt of I.layerUpdates){let ue=rt.data.subarray(kt*Yt/rt.data.BYTES_PER_ELEMENT,(kt+1)*Yt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,kt,rt.width,rt.height,1,At,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,rt.width,rt.height,ht.depth,At,rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,yt,O,rt.width,rt.height,ht.depth,0,rt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,rt.width,rt.height,ht.depth,At,Ot,rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,yt,O,rt.width,rt.height,ht.depth,0,At,Ot,rt.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Mt&&Pt&&e.texStorage2D(s.TEXTURE_2D,Zt,O,vt[0].width,vt[0].height);for(let yt=0,ce=vt.length;yt<ce;yt++)rt=vt[yt],I.format!==fn?At!==null?Mt?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,yt,0,0,rt.width,rt.height,At,rt.data):e.compressedTexImage2D(s.TEXTURE_2D,yt,O,rt.width,rt.height,0,rt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Dt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,rt.width,rt.height,At,Ot,rt.data):e.texImage2D(s.TEXTURE_2D,yt,O,rt.width,rt.height,0,At,Ot,rt.data)}else if(I.isDataArrayTexture)if(Mt){if(Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,O,ht.width,ht.height,ht.depth),Dt)if(I.layerUpdates.size>0){let yt=hu(ht.width,ht.height,I.format,I.type);for(let ce of I.layerUpdates){let Yt=ht.data.subarray(ce*yt/ht.data.BYTES_PER_ELEMENT,(ce+1)*yt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,ht.width,ht.height,1,At,Ot,Yt)}I.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,At,Ot,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,O,ht.width,ht.height,ht.depth,0,At,Ot,ht.data);else if(I.isData3DTexture)Mt?(Pt&&e.texStorage3D(s.TEXTURE_3D,Zt,O,ht.width,ht.height,ht.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,At,Ot,ht.data)):e.texImage3D(s.TEXTURE_3D,0,O,ht.width,ht.height,ht.depth,0,At,Ot,ht.data);else if(I.isFramebufferTexture){if(Pt)if(Mt)e.texStorage2D(s.TEXTURE_2D,Zt,O,ht.width,ht.height);else{let yt=ht.width,ce=ht.height;for(let Yt=0;Yt<Zt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,O,yt,ce,0,At,Ot,null),yt>>=1,ce>>=1}}else if(I.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let yt=s.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==yt){yt.appendChild(ht),f.add(I),yt.onpaint=ue=>{let si=ue.changedElements;for(let nn of f)si.includes(nn.image)&&(nn.needsUpdate=!0)},yt.requestPaint();return}let ce;try{ce=yt.getElementImageDefaultSize(ht)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;yt.requestPaint();return}let Yt=Math.ceil(ce.width),kt=Math.ceil(ce.height);if(Yt===0||kt===0)return;(Pt||F.__width!==Yt||F.__height!==kt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Yt,kt,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=Yt,F.__height=kt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ht,{width:Yt,height:kt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Mt&&Pt){let yt=se(vt[0]);e.texStorage2D(s.TEXTURE_2D,Zt,O,yt.width,yt.height)}for(let yt=0,ce=vt.length;yt<ce;yt++)rt=vt[yt],Mt?Dt&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,At,Ot,rt):e.texImage2D(s.TEXTURE_2D,yt,O,At,Ot,rt);I.generateMipmaps=!1}else if(Mt){if(Pt){let yt=se(ht);e.texStorage2D(s.TEXTURE_2D,Zt,O,yt.width,yt.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Ot,ht)}else e.texImage2D(s.TEXTURE_2D,0,O,At,Ot,ht);M(I)&&I.mipmapsAutoUpdate===!0&&S(xt),Et.__version=wt.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function j(F,I,J){if(I.image.length!==6)return;let xt=it(F,I),ft=I.source;e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+J);let wt=i.get(ft);if(ft.version!==wt.__version||xt===!0){e.activeTexture(s.TEXTURE0+J);let Et=Me.getPrimaries(Me.workingColorSpace),lt=I.colorSpace===Ki?null:Me.getPrimaries(I.colorSpace),ht=I.colorSpace===Ki||Et===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let At=I.isCompressedTexture||I.image[0].isCompressedTexture,Ot=I.image[0]&&I.image[0].isDataTexture,O=[];for(let kt=0;kt<6;kt++)!At&&!Ot?O[kt]=v(I.image[kt],!0,n.maxCubemapSize):O[kt]=Ot?I.image[kt].image:I.image[kt],O[kt]=Wt(I,O[kt]);let rt=O[0],vt=r.convert(I.format,I.colorSpace),Mt=r.convert(I.type),Pt=E(I.internalFormat,vt,Mt,I.normalized,I.colorSpace),Dt=I.isVideoTexture!==!0,Zt=wt.__version===void 0||xt===!0,yt=ft.dataReady,ce=w(I,rt);V(s.TEXTURE_CUBE_MAP,I);let Yt;if(I.isDepthTexture){if(Pt=b(I.format===En,I.type),Zt)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Pt,rt.width,rt.height);else for(let kt=0;kt<6;kt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Pt,rt.width,rt.height,0,vt,Mt,null)}else if(At){Dt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,Pt,rt.width,rt.height);for(let kt=0;kt<6;kt++){Yt=O[kt].mipmaps;for(let ue=0;ue<Yt.length;ue++){let si=Yt[ue];I.format!==fn?vt!==null?Dt?yt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ue,0,0,si.width,si.height,vt,si.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ue,Pt,si.width,si.height,0,si.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ue,0,0,si.width,si.height,vt,Mt,si.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ue,Pt,si.width,si.height,0,vt,Mt,si.data)}}}else{if(Yt=I.mipmaps,Dt&&Zt){Yt.length>0&&ce++;let kt=se(O[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,Pt,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(Ot){Dt?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,O[kt].width,O[kt].height,vt,Mt,O[kt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Pt,O[kt].width,O[kt].height,0,vt,Mt,O[kt].data);for(let ue=0;ue<Yt.length;ue++){let nn=Yt[ue].image[kt].image;Dt?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ue+1,0,0,nn.width,nn.height,vt,Mt,nn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ue+1,Pt,nn.width,nn.height,0,vt,Mt,nn.data)}}else{Dt?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,vt,Mt,O[kt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Pt,vt,Mt,O[kt]);for(let ue=0;ue<Yt.length;ue++){let si=Yt[ue];Dt?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ue+1,0,0,vt,Mt,si.image[kt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ue+1,Pt,vt,Mt,si.image[kt])}}}M(I)&&I.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),wt.__version=ft.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function at(F,I,J,xt,ft,wt){let Et=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),ht=E(J.internalFormat,Et,lt,J.normalized,J.colorSpace),At=i.get(I),Ot=i.get(J);if(Ot.__renderTarget=I,!At.__hasExternalTextures){let O=Math.max(1,I.width>>wt),rt=Math.max(1,I.height>>wt);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,wt,ht,O,rt,I.depth,0,Et,lt,null):e.texImage2D(ft,wt,ht,O,rt,0,Et,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,F),St(I)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,ft,Ot.__webglTexture,0,he(I)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xt,ft,Ot.__webglTexture,wt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Tt(F,I,J){if(s.bindRenderbuffer(s.RENDERBUFFER,F),I.depthBuffer){let xt=I.depthTexture,ft=xt&&xt.isDepthTexture?xt.type:null,wt=b(I.stencilBuffer,ft),Et=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;St(I)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he(I),wt,I.width,I.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,he(I),wt,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,wt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,F)}else{let xt=I.textures;for(let ft=0;ft<xt.length;ft++){let wt=xt[ft],Et=r.convert(wt.format,wt.colorSpace),lt=r.convert(wt.type),ht=E(wt.internalFormat,Et,lt,wt.normalized,wt.colorSpace);St(I)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he(I),ht,I.width,I.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,he(I),ht,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,ht,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(F,I,J){let xt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(I.depthTexture);ft.__renderTarget=I;let wt=xt?I.depthTexture.image[0]:I.depthTexture.image;(!ft.__webglTexture||wt.width!==I.width||wt.height!==I.height)&&(wt.width=I.width,wt.height=I.height,I.depthTexture.needsUpdate=!0),xt?st(I.depthTexture,0):gt(I.depthTexture,0);let Et=ft.__webglTexture,lt=he(I),ht=xt?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,At=I.depthTexture.format===En?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(I.depthTexture.format===_n)St(I)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,ht,Et,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,At,ht,Et,0);else if(I.depthTexture.format===En)St(I)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,ht,Et,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,At,ht,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(F){let I=i.get(F),J=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let xt=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),xt){let ft=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,xt.removeEventListener("dispose",ft)};xt.addEventListener("dispose",ft),I.__depthDisposeCallback=ft}I.__boundDepthTexture=xt}if(F.depthTexture&&!I.__autoAllocateDepthBuffer)if(J)for(let xt=0;xt<6;xt++)zt(I.__webglFramebuffer[xt],F,xt);else F.texture.mipmaps.length>0?zt(I.__webglFramebuffer[0],F,0):zt(I.__webglFramebuffer,F,0);else if(J){I.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[xt]),I.__webglDepthbuffer[xt]===void 0)I.__webglDepthbuffer[xt]=s.createRenderbuffer(),Tt(I.__webglDepthbuffer[xt],F,!1);else{let ft=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=I.__webglDepthbuffer[xt];s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,wt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),Tt(I.__webglDepthbuffer,F,!1);else{let ft=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,wt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function jt(F,I,J){let xt=i.get(F);I!==void 0&&at(xt.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&Gt(F)}function ee(F){let I=F.texture,J=i.get(F),xt=i.get(I);F.addEventListener("dispose",A),C(F);let ft=F.textures,wt=F.isWebGLCubeRenderTarget===!0,Et=ft.length>1;if(Et||(xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture()),xt.__version=I.version,a.memory.textures++),wt){J.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(I.mipmaps.length>0){J.__webglFramebuffer[lt]=[];for(let ht=0;ht<I.mipmaps.length;ht++)J.__webglFramebuffer[lt][ht]=s.createFramebuffer()}else J.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(I.mipmaps.length>0){J.__webglFramebuffer=[];for(let lt=0;lt<I.mipmaps.length;lt++)J.__webglFramebuffer[lt]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Et)for(let lt=0,ht=ft.length;lt<ht;lt++){let At=i.get(ft[lt]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),a.memory.textures++)}if(F.samples>0&&St(F)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let lt=0;lt<ft.length;lt++){let ht=ft[lt];J.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[lt]);let At=r.convert(ht.format,ht.colorSpace),Ot=r.convert(ht.type),O=E(ht.internalFormat,At,Ot,ht.normalized,ht.colorSpace,F.isXRRenderTarget===!0),rt=he(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,O,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,J.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Tt(J.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(wt){e.bindTexture(s.TEXTURE_CUBE_MAP,xt.__webglTexture),V(s.TEXTURE_CUBE_MAP,I);for(let lt=0;lt<6;lt++)if(I.mipmaps.length>0)for(let ht=0;ht<I.mipmaps.length;ht++)at(J.__webglFramebuffer[lt][ht],F,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ht);else at(J.__webglFramebuffer[lt],F,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);M(I)?S(s.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let lt=0,ht=ft.length;lt<ht;lt++){let At=ft[lt],Ot=i.get(At),O=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(O=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(O,Ot.__webglTexture),V(O,At),at(J.__webglFramebuffer,F,At,s.COLOR_ATTACHMENT0+lt,O,0),M(At)&&S(O)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(lt=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,xt.__webglTexture),V(lt,I),I.mipmaps.length>0)for(let ht=0;ht<I.mipmaps.length;ht++)at(J.__webglFramebuffer[ht],F,I,s.COLOR_ATTACHMENT0,lt,ht);else at(J.__webglFramebuffer,F,I,s.COLOR_ATTACHMENT0,lt,0);M(I)?S(lt):I.mipmaps.length>0&&s.texParameteri(lt,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Gt(F)}function G(F){let I=F.textures;for(let J=0,xt=I.length;J<xt;J++){let ft=I[J];if(M(ft)&&ft.mipmapsAutoUpdate===!0){let wt=R(F),Et=i.get(ft).__webglTexture;e.bindTexture(wt,Et),S(wt),e.unbindTexture()}}}let ve=[];function ae(F){if(F.samples>0){if(St(F)===!1){let I=F.textures,J=F.width,xt=F.height,ft=s.COLOR_BUFFER_BIT,wt=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=i.get(F),lt=I.length>1;if(lt)for(let At=0;At<I.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let At=0;At<I.length;At++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[At]);let Ot=i.get(I[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ot,0)}s.blitFramebuffer(0,0,J,xt,0,0,J,xt,ft,s.NEAREST),l===!0&&(ve.length=0,ve.push(s.COLOR_ATTACHMENT0+At),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ve.push(wt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let At=0;At<I.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,Et.__webglColorRenderbuffer[At]);let Ot=i.get(I[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let I=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function he(F){return Math.min(n.maxSamples,F.samples)}function St(F){let I=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Oe(F){let I=a.render.frame;h.get(F)!==I&&(h.set(F,I),F.update())}function Wt(F,I){let J=F.colorSpace,xt=F.format,ft=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||J!==ca&&J!==Ki&&(Me.getTransfer(J)===Ie?(xt!==fn||ft!==Hi)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",J)),I}function se(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(u.width=F.naturalWidth||F.width,u.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(u.width=F.displayWidth,u.height=F.displayHeight):(u.width=F.width,u.height=F.height),u}this.allocateTextureUnit=dt,this.resetTextureUnits=W,this.getTextureUnits=nt,this.setTextureUnits=ct,this.setTexture2D=gt,this.setTexture2DArray=bt,this.setTexture3D=_t,this.setTextureCube=st,this.rebindTextures=jt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=St,this.dispose=k}function g1(s,t){function e(i,n=Ki){let r,a=Me.getTransfer(n);if(i===Hi)return s.UNSIGNED_BYTE;if(i===xl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===vl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kh)return s.BYTE;if(i===jh)return s.SHORT;if(i===Nr)return s.UNSIGNED_SHORT;if(i===bl)return s.INT;if(i===un)return s.UNSIGNED_INT;if(i===Oi)return s.FLOAT;if(i===ei)return s.HALF_FLOAT;if(i===$h)return s.ALPHA;if(i===Qh)return s.RGB;if(i===fn)return s.RGBA;if(i===_n)return s.DEPTH_COMPONENT;if(i===En)return s.DEPTH_STENCIL;if(i===yl)return s.RED;if(i===_l)return s.RED_INTEGER;if(i===ps)return s.RG;if(i===Ml)return s.RG_INTEGER;if(i===Sl)return s.RGBA_INTEGER;if(i===Pa||i===Ia||i===La||i===Da)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wl||i===Tl||i===Al||i===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===ka||i===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rl||i===Cl)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Il)return r.COMPRESSED_R11_EAC;if(i===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return r.COMPRESSED_RG11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kl||i===Nl||i===Fl||i===Ul||i===zl||i===Bl||i===Ol||i===Gl||i===Vl||i===Hl||i===Wl||i===ql||i===Xl||i===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ul)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ol)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kl||i===jl||i===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Kl)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zl||i===$l||i===Na||i===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var b1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x1=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new we({vertexShader:b1,fragmentShader:x1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new He(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Mn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,f=null,c=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Tu,m={},v=e.getContextAttributes(),M=null,S=null,R=[],E=[],b=new qt,w=null,C=null,y=new bi;y.viewport=new De;let _=new bi;_.viewport=new De;let A=[y,_],T=new dl,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let gt=R[K];return gt===void 0&&(gt=new _r,R[K]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(K){let gt=R[K];return gt===void 0&&(gt=new _r,R[K]=gt),gt.getGripSpace()},this.getHand=function(K){let gt=R[K];return gt===void 0&&(gt=new _r,R[K]=gt),gt.getHandSpace()};function U(K){let gt=E.indexOf(K.inputSource);if(gt===-1)return;let bt=R[gt];bt!==void 0&&(bt.update(K.inputSource,K.frame,u||a),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){n.removeEventListener("select",U),n.removeEventListener("selectstart",U),n.removeEventListener("selectend",U),n.removeEventListener("squeeze",U),n.removeEventListener("squeezestart",U),n.removeEventListener("squeezeend",U),n.removeEventListener("end",L),n.removeEventListener("inputsourceschange",N);for(let K=0;K<R.length;K++){let gt=E[K];gt!==null&&(E[K]=null,R[K].disconnect(gt))}P=null,k=null,g.reset();for(let K in m)delete m[K];if(t.setRenderTarget(M),d=null,c=null,f=null,n=null,S=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",U),n.addEventListener("selectstart",U),n.addEventListener("selectend",U),n.addEventListener("squeeze",U),n.addEventListener("squeezestart",U),n.addEventListener("squeezeend",U),n.addEventListener("end",L),n.addEventListener("inputsourceschange",N),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,_t=null,st=null;v.depth&&(st=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?En:_n,_t=v.stencil?Ys:un);let B={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=this.getBinding(),c=f.createProjectionLayer(B),n.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),S=new je(c.textureWidth,c.textureHeight,{format:fn,type:Hi,depthTexture:new Hn(c.textureWidth,c.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,bt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new je(d.framebufferWidth,d.framebufferHeight,{format:fn,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await n.requestReferenceSpace(o),dt.setContext(n),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(K){for(let gt=0;gt<K.removed.length;gt++){let bt=K.removed[gt],_t=E.indexOf(bt);_t>=0&&(E[_t]=null,R[_t].disconnect(bt))}for(let gt=0;gt<K.added.length;gt++){let bt=K.added[gt],_t=E.indexOf(bt);if(_t===-1){for(let B=0;B<R.length;B++)if(B>=E.length){E.push(bt),_t=B;break}else if(E[B]===null){E[B]=bt,_t=B;break}if(_t===-1)break}let st=R[_t];st&&st.connect(bt)}}function z(K,gt){gt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(gt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let gt=K.near,bt=K.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),T.near=_.near=y.near=gt,T.far=_.far=y.far=bt,(P!==T.near||k!==T.far)&&(n.updateRenderState({depthNear:T.near,depthFar:T.far}),P=T.near,k=T.far),T.layers.mask=K.layers.mask|6,y.layers.mask=T.layers.mask&-5,_.layers.mask=T.layers.mask&-3;let _t=K.parent,st=T.cameras;z(T,_t);for(let B=0;B<st.length;B++)z(st[B],_t);T.projectionMatrix.copy(y.projectionMatrix),T.projectionMatrixInverse.copy(y.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),W(K,T,_t)};function W(K,gt,bt){bt===null?K.matrix.copy(gt.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(gt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(gt.projectionMatrix),K.projectionMatrixInverse.copy(gt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Xo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(K){l=K,c!==null&&(c.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(T)},this.getCameraTexture=function(K){return m[K]};let nt=null;function ct(K,gt){if(h=gt.getViewerPose(u||a),p=gt,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let _t=!1;bt.length!==T.cameras.length&&(T.cameras.length=0,_t=!0);for(let X=0;X<bt.length;X++){let V=bt[X],it=null;if(d!==null)it=d.getViewport(V);else{let ut=f.getViewSubImage(c,V);it=ut.viewport,X===0&&(t.setRenderTargetTextures(S,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(S))}let ot=A[X];ot===void 0&&(ot=new bi,ot.layers.enable(X),ot.viewport=new De,A[X]=ot),ot.matrix.fromArray(V.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(V.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(it.x,it.y,it.width,it.height),X===0&&(T.matrix.copy(ot.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),_t===!0&&T.cameras.push(ot)}let st=n.enabledFeatures;if(st&&st.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let X=f.getDepthInformation(bt[0]);X&&X.isValid&&X.texture&&g.init(X,n.renderState)}if(st&&st.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let X=0;X<bt.length;X++){let V=bt[X].camera;if(V){let it=m[V];it||(it=new va,m[V]=it);let ot=f.getCameraImage(V);it.sourceTexture=ot}}}}for(let bt=0;bt<R.length;bt++){let _t=E[bt],st=R[bt];_t!==null&&st!==void 0&&st.update(_t,gt,u||a)}nt&&nt(K,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),p=null}let dt=new pp;dt.setAnimationLoop(ct),this.setAnimationLoop=function(K){nt=K},this.dispose=function(){}}},v1=new fe,wp=new ie;wp.set(-1,0,0,0,1,0,0,0,1);function y1(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ou(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,M,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),c(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,S=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(v1.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(wp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function c(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function _1(s,t,e,i){let n={},r={};function a(v,M){let S=M.program;i.uniformBlockBinding(v,S,n[v.id])}function o(v,M){let S=n[v.id];S===void 0&&(p(v),S=l(v),n[v.id]=S,v.addEventListener("dispose",g));let R=M.program;i.updateUBOMapping(v,R);let E=t.render.frame;r[v.id]!==E&&(u(v),r[v.id]=E)}function l(v){let M=s.createBuffer(),S=v.__size,R=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,S,R),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function u(v){let M=n[v.id],S=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,b=S.length;E<b;E++){let w=S[E];if(Array.isArray(w))for(let C=0,y=w.length;C<y;C++)h(w[C],E,C,R);else h(w,E,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,S,R){if(c(v,M,S,R)===!0){let E=v.__offset,b=v.value;if(Array.isArray(b)){let w=0;for(let C=0;C<b.length;C++){let y=b[C],_=x(y,!0);f(y,v.__data,w),w+=_.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function f(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function c(v,M,S,R){let E=v.value,b=M+"_"+S;if(Array.isArray(E)){R[b]===void 0&&(R[b]=[]);let w=R[b],C=!1;for(let y=0;y<E.length;y++)d(E[y],w,y)===!0&&(C=!0);return C}return d(E,R,b)}function d(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{let R=M[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){let M=v.uniforms,S=0,R=16;for(let b=0,w=M.length;b<w;b++){let C=Array.isArray(M[b])?M[b]:[M[b]];for(let y=0,_=C.length;y<_;y++){let A=C[y],T=Array.isArray(A.value)?A.value:[A.value],P=Array.isArray(M[b])||Array.isArray(A.value),k=S;for(let L=0,N=T.length;L<N;L++){let z=T[L],W=x(z,P),nt=S%R,ct=nt%W.boundary,dt=nt+ct;S+=ct,dt!==0&&R-dt<W.storage&&(S+=R-dt),L===0&&(k=S),S+=W.storage}let U=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new U((S-k)/Float32Array.BYTES_PER_ELEMENT),A.__offset=k}}let E=S%R;return E>0&&(S+=R-E),v.__size=S,v.__cache={},this}function x(v,M){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let M=v.target;M.removeEventListener("dispose",g),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:m}}var M1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rn=null;function S1(){return Rn===null&&(Rn=new Gs(M1,16,16,ps,ei),Rn.name="DFG_LUT",Rn.minFilter=ui,Rn.magFilter=ui,Rn.wrapS=yn,Rn.wrapT=yn,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}var Ga=class{constructor(t={}){let{canvas:e=Od(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1,outputBufferType:d=Hi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,g=new Set([Sl,Ml,_l]),m=new Set([Hi,un,Nr,Ys,xl,vl]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,b=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,_=!1,A=null,T=null,P=null,k=null;this._outputColorSpace=gi;let U=0,L=0,N=null,z=-1,W=null,nt=new De,ct=new De,dt=null,K=new It(0),gt=0,bt=e.width,_t=e.height,st=1,B=null,$=null,X=new De(0,0,bt,_t),V=new De(0,0,bt,_t),it=!1,ot=new ls,ut=new Zo,tt=!1,j=!1,at=new fe,Tt=new q,zt=new De,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function ee(){return N===null?st:1}let G=i;function ve(D,H){return e.getContext(D,H)}let ae,he,St,Oe,Wt,se,F,I,J,xt,ft,wt,Et,lt,ht,At,Ot,O,rt,vt,Mt,Pt,Dt;try{let D={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),G===null){let H="webgl2";if(G=ve(H,D),G===null)throw ve(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(D){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),$t("WebGLRenderer: "+D.message),D}function Zt(){ae=new kx(G),ae.init(),Mt=new g1(G,ae),he=new Sx(G,ae,t,Mt),St=new p1(G,ae),he.reversedDepthBuffer&&c&&St.buffers.depth.setReversed(!0),T=G.createFramebuffer(),P=G.createFramebuffer(),k=G.createFramebuffer(),Oe=new Ux(G),Wt=new t1,se=new m1(G,ae,St,Wt,he,Mt,Oe),F=new Dx(y),I=new F0(G),Pt=new _x(G,I),J=new Nx(G,I,Oe,Pt),xt=new Bx(G,J,I,Pt,Oe),O=new zx(G,he,se),ht=new wx(Wt),ft=new Qv(y,F,ae,he,Pt,ht),wt=new y1(y,Wt),Et=new i1,lt=new l1(ae),Ot=new yx(y,F,St,xt,p,l),At=new d1(y,xt,he),Dt=new _1(G,Oe,he,St),rt=new Mx(G,ae,Oe),vt=new Fx(G,ae,Oe),Oe.programs=ft.programs,y.capabilities=he,y.extensions=ae,y.properties=Wt,y.renderLists=Et,y.shadowMap=At,y.state=St,y.info=Oe}x!==Hi&&(C=new Gx(x,e.width,e.height,o,n,r));let yt=new Au(y,G);this.xr=yt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let D=ae.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ae.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(D){D===void 0||D===st||(st=D,this.setSize(bt,_t,!1))},this.getSize=function(D){return D.set(bt,_t)},this.setSize=function(D,H,et=!0){if(yt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=D,_t=H,e.width=Math.floor(D*st),e.height=Math.floor(H*st),et===!0&&(e.style.width=D+"px",e.style.height=H+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,D,H)},this.getDrawingBufferSize=function(D){return D.set(bt*st,_t*st).floor()},this.setDrawingBufferSize=function(D,H,et){bt=D,_t=H,st=et,e.width=Math.floor(D*et),e.height=Math.floor(H*et),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,D,H)},this.setEffects=function(D){if(x===Hi){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let H=0;H<D.length;H++)if(D[H].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(nt)},this.getViewport=function(D){return D.copy(X)},this.setViewport=function(D,H,et,Z){D.isVector4?X.set(D.x,D.y,D.z,D.w):X.set(D,H,et,Z),St.viewport(nt.copy(X).multiplyScalar(ee()).round())},this.getScissor=function(D){return D.copy(V)},this.setScissor=function(D,H,et,Z){D.isVector4?V.set(D.x,D.y,D.z,D.w):V.set(D,H,et,Z),St.scissor(ct.copy(V).multiplyScalar(ee()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(D){St.setScissorTest(it=D)},this.setOpaqueSort=function(D){B=D},this.setTransparentSort=function(D){$=D},this.getClearColor=function(D){return D.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(D=!0,H=!0,et=!0){let Z=0;if(D){let Q=!1;if(N!==null){let Rt=N.texture.format;Q=g.has(Rt)}if(Q){let Rt=N.texture.type,Vt=m.has(Rt),Ct=Ot.getClearColor(),Ut=Ot.getClearAlpha(),Kt=Ct.r,te=Ct.g,_e=Ct.b;Vt?(v[0]=Kt,v[1]=te,v[2]=_e,v[3]=Ut,G.clearBufferuiv(G.COLOR,0,v)):(M[0]=Kt,M[1]=te,M[2]=_e,M[3]=Ut,G.clearBufferiv(G.COLOR,0,M))}else Z|=G.COLOR_BUFFER_BIT}H&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),A=D},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),C!==null&&C.dispose(),Ot.dispose(),Et.dispose(),lt.dispose(),se.dispose(),Wt.dispose(),F.dispose(),xt.dispose(),J.dispose(),Pt.dispose(),Dt.dispose(),ft.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",_f),yt.removeEventListener("sessionend",Mf),Ds.stop()};function ce(D){D.preventDefault(),su("WebGLRenderer: Context Lost."),_=!0}function Yt(){su("WebGLRenderer: Context Restored."),_=!1;let D=Oe.autoReset,H=At.enabled,et=At.autoUpdate,Z=At.needsUpdate,Q=At.type;Zt(),Oe.autoReset=D,At.enabled=H,At.autoUpdate=et,At.needsUpdate=Z,At.type=Q}function kt(D){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ue(D){let H=D.target;H.removeEventListener("dispose",ue),si(H)}function si(D){nn(D),Wt.remove(D)}function nn(D){let H=Wt.get(D).programs;H!==void 0&&(H.forEach(function(et){ft.releaseProgram(et)}),(D.isShaderMaterial||D.isNodeMaterial)&&ft.releaseShaderCache(D))}this.renderBufferDirect=function(D,H,et,Z,Q,Rt){H===null&&(H=Gt);let Vt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ct=Bm(D,H,et,Z,Q);St.setMaterial(Z,Vt);let Ut=et.index,Kt=1;if(Z.wireframe===!0){if(Ut=J.getWireframeAttribute(et),Ut===void 0)return;Kt=2}let te=et.drawRange,_e=et.attributes.position,Xt=te.start*Kt,xe=(te.start+te.count)*Kt;Rt!==null&&(Xt=Math.max(Xt,Rt.start*Kt),xe=Math.min(xe,(Rt.start+Rt.count)*Kt)),Ut!==null?(Xt=Math.max(Xt,0),xe=Math.min(xe,Ut.count)):_e!=null&&(Xt=Math.max(Xt,0),xe=Math.min(xe,_e.count));let Ze=xe-Xt;if(Ze<0||Ze===1/0)return;Pt.setup(Q,Z,Ct,et,Ut);let Ge,Fe=rt;if(Ut!==null&&(Ge=I.get(Ut),Fe=vt,Fe.setIndex(Ge)),Q.isMesh)Z.wireframe===!0?(St.setLineWidth(Z.wireframeLinewidth*ee()),Fe.setMode(G.LINES)):Fe.setMode(G.TRIANGLES);else if(Q.isLine){let Ai=Z.linewidth;Ai===void 0&&(Ai=1),St.setLineWidth(Ai*ee()),Q.isLineSegments?Fe.setMode(G.LINES):Q.isLineLoop?Fe.setMode(G.LINE_LOOP):Fe.setMode(G.LINE_STRIP)}else Q.isPoints?Fe.setMode(G.POINTS):Q.isSprite&&Fe.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ai=Q._multiDrawStarts,Ht=Q._multiDrawCounts,Ui=Q._multiDrawCount,Re=Ut?I.get(Ut).bytesPerElement:1,ks=Wt.get(Z).currentProgram.getUniforms();for(let Ei=0;Ei<Ui;Ei++)ks.setValue(G,"_gl_DrawID",Ei),Fe.render(Ai[Ei]/Re,Ht[Ei])}else if(Q.isInstancedMesh)Fe.renderInstances(Xt,Ze,Q.count);else if(et.isInstancedBufferGeometry){let Ai=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ht=Math.min(et.instanceCount,Ai);Fe.renderInstances(Xt,Ze,Ht)}else Fe.render(Xt,Ze)};function yf(D,H,et,Z){A!==null&&D.isNodeMaterial&&A.setObject(Z,D),tt===!0&&ht.setState(D,et,!1),D.transparent===!0&&D.side===ye&&D.forceSinglePass===!1?(D.side=Mi,D.needsUpdate=!0,ea(D,H,Z),D.side=Bi,D.needsUpdate=!0,ea(D,H,Z),D.side=ye):ea(D,H,Z)}this.compile=function(D,H,et=null){et===null&&(et=D),A!==null&&A.renderStart(D,H,et),E=lt.get(et),E.init(H),w.push(E),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),D!==et&&D.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),E.setupLights(),A!==null&&A.updateLights(E.state.lightsArray),j=this.localClippingEnabled,tt=ht.init(this.clippingPlanes,j),tt===!0&&ht.setGlobalState(this.clippingPlanes,H),A!==null&&At.render(E.state.shadowsArray,et,H);let Z=new Set;return D.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Rt=Q.material;if(Rt)if(Array.isArray(Rt))for(let Vt=0;Vt<Rt.length;Vt++){let Ct=Rt[Vt];yf(Ct,et,H,Q),Z.add(Ct)}else yf(Rt,et,H,Q),Z.add(Rt)}),E=w.pop(),A!==null&&A.renderEnd(),Z},this.compileAsync=function(D,H,et=null){let Z=this.compile(D,H,et);return new Promise(Q=>{function Rt(){if(Z.forEach(function(Vt){let Ut=Wt.get(Vt).currentProgram;(Ut===void 0||Ut.isReady())&&Z.delete(Vt)}),Z.size===0){Q(D);return}setTimeout(Rt,10)}ae.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Qc=null;function Um(D){Qc&&Qc(D)}function _f(){Ds.stop()}function Mf(){Ds.start()}let Ds=new pp;Ds.setAnimationLoop(Um),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(D){Qc=D,yt.setAnimationLoop(D),D===null?Ds.stop():Ds.start()},yt.addEventListener("sessionstart",_f),yt.addEventListener("sessionend",Mf),this.render=function(D,H){if(H!==void 0&&H.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;A!==null&&A.renderStart(D,H);let et=yt.enabled===!0&&yt.isPresenting===!0,Z=C!==null&&(N===null||et)&&C.begin(y,N);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(H),H=yt.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,H,N),E=lt.get(D,w.length),E.init(H),E.state.textureUnits=se.getTextureUnits(),w.push(E),at.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ut.setFromArrayCamera(H):ot.setFromProjectionMatrix(at,Zi,H.reversedDepth),j=this.localClippingEnabled,tt=ht.init(this.clippingPlanes,j),R=Et.get(D,b.length),R.init(),b.push(R),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Vt=y.xr.getDepthSensingMesh();Vt!==null&&th(Vt,H,-1/0,y.sortObjects)}th(D,H,0,y.sortObjects),R.finish(),A!==null&&A.updateLights(E.state.lightsArray),y.sortObjects===!0&&R.sort(B,$),jt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,jt&&Ot.addToRenderList(R,D),this.info.autoReset===!0&&this.info.reset(),tt===!0&&ht.beginShadows();let Q=E.state.shadowsArray;if(At.render(Q,D,H),tt===!0&&ht.endShadows(),(Z&&C.hasRenderPass())===!1){let Vt=R.opaque,Ct=R.transmissive;if(E.setupLights(),H.isArrayCamera){let Ut=H.cameras;if(Ct.length>0)for(let Kt=0,te=Ut.length;Kt<te;Kt++){let _e=Ut[Kt];wf(Vt,Ct,D,_e)}jt&&Ot.render(D);for(let Kt=0,te=Ut.length;Kt<te;Kt++){let _e=Ut[Kt];Sf(R,D,_e,_e.viewport)}}else Ct.length>0&&wf(Vt,Ct,D,H),jt&&Ot.render(D),Sf(R,D,H)}N!==null&&L===0&&(se.updateMultisampleRenderTarget(N),se.updateRenderTargetMipmap(N)),Z&&C.end(y),D.isScene===!0&&D.onAfterRender(y,D,H),Pt.resetDefaultState(),z=-1,W=null,w.pop(),w.length>0?(E=w[w.length-1],se.setTextureUnits(E.state.textureUnits),tt===!0&&ht.setGlobalState(y.clippingPlanes,E.state.camera)):E=null,b.pop(),b.length>0?R=b[b.length-1]:R=null,A!==null&&A.renderEnd()};function th(D,H,et,Z){if(D.visible===!1)return;if(D.layers.test(H.layers)){if(D.isGroup)et=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(H);else if(D.isLight)E.pushLight(D),D.castShadow&&E.pushShadow(D);else if(D.isSprite){let Vt=H.isArrayCamera?ut:ot;if(!D.frustumCulled||D.intersectsFrustum(Vt)){Z&&zt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(at);let Ct=xt.update(D),Ut=D.material;Ut.visible&&R.push(D,Ct,Ut,et,zt.z,null,H)}}else if(D.isMesh||D.isLine||D.isPoints){let Vt=H.isArrayCamera?ut:ot;if(!D.frustumCulled||D.intersectsFrustum(Vt)){let Ct=xt.update(D),Ut=D.material;if(Z&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),zt.copy(D.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),zt.copy(Ct.boundingSphere.center)),zt.applyMatrix4(D.matrixWorld).applyMatrix4(at)),Array.isArray(Ut)){let Kt=Ct.groups;for(let te=0,_e=Kt.length;te<_e;te++){let Xt=Kt[te],xe=Ut[Xt.materialIndex];xe&&xe.visible&&R.push(D,Ct,xe,et,zt.z,Xt,H)}}else Ut.visible&&R.push(D,Ct,Ut,et,zt.z,null,H)}}}let Rt=D.children;for(let Vt=0,Ct=Rt.length;Vt<Ct;Vt++)th(Rt[Vt],H,et,Z)}function Sf(D,H,et,Z){let{opaque:Q,transmissive:Rt,transparent:Vt}=D;E.setupLightsView(et),tt===!0&&ht.setGlobalState(y.clippingPlanes,et),Z&&St.viewport(nt.copy(Z)),Q.length>0&&so(Q,H,et),Rt.length>0&&so(Rt,H,et),Vt.length>0&&so(Vt,H,et),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function wf(D,H,et,Z){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){let Xt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new je(1,1,{generateMipmaps:!0,type:Xt?ei:Hi,minFilter:Kn,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Rt=E.state.transmissionRenderTarget[Z.id],Vt=Z.viewport||nt;Rt.setSize(Vt.z*y.transmissionResolutionScale,Vt.w*y.transmissionResolutionScale);let Ct=y.getRenderTarget(),Ut=y.getActiveCubeFace(),Kt=y.getActiveMipmapLevel();y.setRenderTarget(Rt),y.getClearColor(K),gt=y.getClearAlpha(),gt<1&&y.setClearColor(16777215,.5),y.clear(),jt&&Ot.render(et);let te=y.toneMapping;y.toneMapping=Yi;let _e=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),tt===!0&&ht.setGlobalState(y.clippingPlanes,Z),so(D,et,Z),se.updateMultisampleRenderTarget(Rt),se.updateRenderTargetMipmap(Rt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let xe=0,Ze=H.length;xe<Ze;xe++){let Ge=H[xe],{object:Fe,geometry:Ai,material:Ht,group:Ui}=Ge;if(Ht.side===ye&&Fe.layers.test(Z.layers)){let Re=Ht.side;Ht.side=Mi,Ht.needsUpdate=!0,Tf(Fe,et,Z,Ai,Ht,Ui),Ht.side=Re,Ht.needsUpdate=!0,Xt=!0}}Xt===!0&&(se.updateMultisampleRenderTarget(Rt),se.updateRenderTargetMipmap(Rt))}y.setRenderTarget(Ct,Ut,Kt),y.setClearColor(K,gt),_e!==void 0&&(Z.viewport=_e),y.toneMapping=te}function so(D,H,et){let Z=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Rt=D.length;Q<Rt;Q++){let Vt=D[Q],{object:Ct,geometry:Ut,group:Kt}=Vt,te=Vt.material;te.allowOverride===!0&&Z!==null&&(te=Z),Ct.layers.test(et.layers)&&Tf(Ct,H,et,Ut,te,Kt)}}function Tf(D,H,et,Z,Q,Rt){A!==null&&Q.isNodeMaterial&&A.setObject(D,Q),D.onBeforeRender(y,H,et,Z,Q,Rt),D.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Q.onBeforeRender(y,H,et,Z,D,Rt),Q.transparent===!0&&Q.side===ye&&Q.forceSinglePass===!1?(Q.side=Mi,Q.needsUpdate=!0,y.renderBufferDirect(et,H,Z,Q,D,Rt),Q.side=Bi,Q.needsUpdate=!0,y.renderBufferDirect(et,H,Z,Q,D,Rt),Q.side=ye):y.renderBufferDirect(et,H,Z,Q,D,Rt),D.onAfterRender(y,H,et,Z,Q,Rt)}function Af(D){let H=0;for(let et of D)et.texture!==null&&H++;return H}function ea(D,H,et){H.isScene!==!0&&(H=Gt);let Z=Wt.get(D),Q=E.state.lights,Rt=E.state.shadowsArray,Vt=Q.state.version,Ct=ft.getParameters(D,Q.state,Rt,H,et,E.state.lightProbeGridArray),Ut=ft.getProgramCacheKey(Ct),Kt=Z.programs;Z.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let te=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;Z.envMap=F.get(D.envMap||Z.environment,te),Z.envMapRotation=Z.environment!==null&&D.envMap===null?H.environmentRotation:D.envMapRotation,Kt===void 0&&(D.addEventListener("dispose",ue),Kt=new Map,Z.programs=Kt,Z.programVariants=new Map);let _e=Kt.get(Ut);if(_e!==void 0){if(Z.currentProgram===_e&&Z.lightsStateVersion===Vt)return Rf(D,Ct),_e}else Ct.uniforms=ft.getUniforms(D),A!==null&&D.isNodeMaterial&&A.build(D,et,Ct),D.onBeforeCompile(Ct,y),_e=ft.acquireProgram(Ct,Ut),Kt.set(Ut,_e),Z.uniforms=Ct.uniforms;let Xt=Z.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xt.clippingPlanes=ht.uniform),Rf(D,Ct),Z.needsLights=Gm(D),Z.lightsStateVersion=Vt,Z.needsLights&&(Xt.ambientLightColor.value=Q.state.ambient,Xt.sunLights.value=Q.state.sun,Xt.sunLightShadows.value=Q.state.sunShadow,Xt.directionalLights.value=Q.state.directional,Xt.directionalLightShadows.value=Q.state.directionalShadow,Xt.spotLights.value=Q.state.spot,Xt.spotLightShadows.value=Q.state.spotShadow,Xt.rectAreaLights.value=Q.state.rectArea,Xt.ltc_1.value=Q.state.rectAreaLTC1,Xt.ltc_2.value=Q.state.rectAreaLTC2,Xt.pointLights.value=Q.state.point,Xt.pointLightShadows.value=Q.state.pointShadow,Xt.hemisphereLights.value=Q.state.hemi,Xt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Xt.sunShadowCascade.value=Q.state.sunShadowCascade,Xt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Xt.spotLightMatrix.value=Q.state.spotLightMatrix,Xt.spotLightMap.value=Q.state.spotLightMap,Xt.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=Af(E.state.lightProbeGridArray),Z.currentProgram=_e,Z.uniformsList=null,_e}function zm(D,H,et,Z,Q){let Rt=Wt.get(D),Vt=Rt.currentProgram.id+","+Z+","+Q,Ct=Rt.programVariants.get(Vt);return Ct===void 0?(Ct=ea(D,H,et),Rt.programVariants.set(Vt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=Z,Rt.toneMapping=Q),Ct}function Ef(D){if(D.uniformsList===null){let H=D.currentProgram.getUniforms();D.uniformsList=Fr.seqWithValue(H.seq,D.uniforms)}return D.uniformsList}function Rf(D,H){let et=Wt.get(D);et.outputColorSpace=H.outputColorSpace,et.batching=H.batching,et.batchingColor=H.batchingColor,et.instancing=H.instancing,et.instancingColor=H.instancingColor,et.instancingMorph=H.instancingMorph,et.skinning=H.skinning,et.morphTargets=H.morphTargets,et.morphNormals=H.morphNormals,et.morphColors=H.morphColors,et.morphTargetsCount=H.morphTargetsCount,et.numClippingPlanes=H.numClippingPlanes,et.numIntersection=H.numClipIntersection,et.vertexAlphas=H.vertexAlphas,et.vertexTangents=H.vertexTangents,et.toneMapping=H.toneMapping}function Bm(D,H,et,Z,Q){H.isScene!==!0&&(H=Gt),se.resetTextureUnits();let Rt=H.fog,Vt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Ct=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Me.workingColorSpace,Ut=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Kt=F.get(Z.envMap||Vt,Ut),te=Z.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,_e=!!et.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xt=!!et.morphAttributes.position,xe=!!et.morphAttributes.normal,Ze=!!et.morphAttributes.color,Ge=Yi;Z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ge=y.toneMapping);let Fe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ai=Fe!==void 0?Fe.length:0,Ht=Wt.get(Z),Ui=E.state.lights;if(tt===!0&&(j===!0||D!==W)){let qe=D===W&&Z.id===z;ht.setState(Z,D,qe)}let Re=!1,ks=!1;Z.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Ui.state.version||Q.isBatchedMesh&&Ht.batching===!1||!Q.isBatchedMesh&&Ht.batching===!0||Q.isBatchedMesh&&Ht.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ht.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ht.instancing===!1||!Q.isInstancedMesh&&Ht.instancing===!0||Q.isSkinnedMesh&&Ht.skinning===!1||!Q.isSkinnedMesh&&Ht.skinning===!0||Q.isInstancedMesh&&Ht.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ht.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ht.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ht.instancingMorph===!1&&Q.morphTexture!==null||Ht.envMap!==Kt||Z.fog===!0&&Ht.fog!==Rt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ht.numPlanes||Ht.numIntersection!==ht.numIntersection)||Ht.vertexAlphas!==te||Ht.vertexTangents!==_e||Ht.morphTargets!==Xt||Ht.morphNormals!==xe||Ht.morphColors!==Ze||Ht.morphTargetsCount!==Ai||Ht.numLightProbeGrids!==Af(E.state.lightProbeGridArray)?Re=!0:(Ht.outputColorSpace!==Ct||Ht.toneMapping!==Ge)&&(ks=!0):(Re=!0,Ht.__version=Z.version);let Ei=Ht.currentProgram;(Re===!0||ks===!0)&&(Ei=ks===!0?zm(Z,H,Q,Ct,Ge):ea(Z,H,Q),A&&Z.isNodeMaterial&&A.onUpdateProgram(Z,Ei,Ht));let ro=!1,is=!1,Ns=!1,Te=Ei.getUniforms(),mi=Ht.uniforms;if(St.useProgram(Ei.program)&&(ro=!0,is=!0,Ns=!0),Z.id!==z&&(z=Z.id,is=!0),ro||W!==D){St.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Te.setValue(G,"projectionMatrix",D.projectionMatrix),Te.setValue(G,"viewMatrix",D.matrixWorldInverse);let ci=Te.map.cameraPosition;ci!==void 0&&ci.setValue(G,Tt.setFromMatrixPosition(D.matrixWorld)),he.logarithmicDepthBuffer&&Te.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Te.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),W!==D&&(W=D,is=!0,Ns=!0)}if(Ht.needsLights&&(Ui.state.sunShadowMap.length>0&&Te.setValue(G,"sunShadowMap",Ui.state.sunShadowMap,se),Ui.state.directionalShadowMap.length>0&&Te.setValue(G,"directionalShadowMap",Ui.state.directionalShadowMap,se),Ui.state.spotShadowMap.length>0&&Te.setValue(G,"spotShadowMap",Ui.state.spotShadowMap,se),Ui.state.pointShadowMap.length>0&&Te.setValue(G,"pointShadowMap",Ui.state.pointShadowMap,se)),Q.isSkinnedMesh){Te.setOptional(G,Q,"bindMatrix"),Te.setOptional(G,Q,"bindMatrixInverse");let qe=Q.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Te.setValue(G,"boneTexture",qe.boneTexture,se))}Q.isBatchedMesh&&(Te.setOptional(G,Q,"batchingTexture"),Te.setValue(G,"batchingTexture",Q._matricesTexture,se),Te.setOptional(G,Q,"batchingIdTexture"),Te.setValue(G,"batchingIdTexture",Q._indirectTexture,se),Te.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Te.setValue(G,"batchingColorTexture",Q._colorsTexture,se));let sn=et.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&O.update(Q,et,Ei),(is||Ht.receiveShadow!==Q.receiveShadow)&&(Ht.receiveShadow=Q.receiveShadow,Te.setValue(G,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(mi.envMapIntensity.value=H.environmentIntensity),mi.dfgLUT!==void 0&&(mi.dfgLUT.value=S1()),is){if(Te.setValue(G,"toneMappingExposure",y.toneMappingExposure),Ht.needsLights&&Om(mi,Ns),Rt&&Z.fog===!0&&wt.refreshFogUniforms(mi,Rt),wt.refreshMaterialUniforms(mi,Z,st,_t,E.state.transmissionRenderTarget[D.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let qe=S,ci=0;for(let bn of E.state.lightProbeGridArray)bn.texture!==null&&(qe.textures[ci]=bn.texture,qe.min[ci]=bn.boundingBox.min,qe.max[ci]=bn.boundingBox.max,qe.resolution[ci]=bn.resolution,qe.intensity[ci]=bn.intensity,ci++);for(let bn in qe)qe[bn].length=ci;mi.probesSH.value=qe.textures,mi.probesMin.value=qe.min,mi.probesMax.value=qe.max,mi.probesResolution.value=qe.resolution,mi.probesIntensity.value=qe.intensity}Fr.upload(G,Ef(Ht),mi,se)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Fr.upload(G,Ef(Ht),mi,se),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Te.setValue(G,"center",Q.center),Te.setValue(G,"modelViewMatrix",Q.modelViewMatrix),Te.setValue(G,"normalMatrix",Q.normalMatrix),Te.setValue(G,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let qe=Z.uniformsGroups;for(let ci=0,bn=qe.length;ci<bn;ci++){let Pf=qe[ci];Dt.update(Pf,Ei),Dt.bind(Pf,Ei)}}return Ei}function Om(D,H){D.ambientLightColor.needsUpdate=H,D.sunLights.needsUpdate=H,D.sunLightShadows.needsUpdate=H,D.directionalLights.needsUpdate=H,D.directionalLightShadows.needsUpdate=H,D.pointLights.needsUpdate=H,D.pointLightShadows.needsUpdate=H,D.spotLights.needsUpdate=H,D.spotLightShadows.needsUpdate=H,D.rectAreaLights.needsUpdate=H,D.hemisphereLights.needsUpdate=H}function Gm(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(D,H,et){let Z=Wt.get(D);Z.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Wt.get(D.texture).__webglTexture=H,Wt.get(D.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:et,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,H){let et=Wt.get(D);et.__webglFramebuffer=H,et.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(D,H=0,et=0){N=D,U=H,L=et;let Z=null,Q=!1,Rt=!1;if(D){let Ct=Wt.get(D);if(Ct.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(G.FRAMEBUFFER,Ct.__webglFramebuffer),nt.copy(D.viewport),ct.copy(D.scissor),dt=D.scissorTest,St.viewport(nt),St.scissor(ct),St.setScissorTest(dt),z=-1;return}else if(Ct.__webglFramebuffer===void 0)se.setupRenderTarget(D);else if(Ct.__hasExternalTextures)se.rebindTextures(D,Wt.get(D.texture).__webglTexture,Wt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let te=D.depthTexture;if(Ct.__boundDepthTexture!==te){if(te!==null&&Wt.has(te)&&(D.width!==te.image.width||D.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(D)}}let Ut=D.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Rt=!0);let Kt=Wt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Kt[H])?Z=Kt[H][et]:Z=Kt[H],Q=!0):D.samples>0&&se.useMultisampledRTT(D)===!1?Z=Wt.get(D).__webglMultisampledFramebuffer:Array.isArray(Kt)?Z=Kt[et]:Z=Kt,nt.copy(D.viewport),ct.copy(D.scissor),dt=D.scissorTest}else nt.copy(X).multiplyScalar(st).round(),ct.copy(V).multiplyScalar(st).round(),dt=it;if(et!==0&&(Z=T),St.bindFramebuffer(G.FRAMEBUFFER,Z)&&St.drawBuffers(D,Z),St.viewport(nt),St.scissor(ct),St.setScissorTest(dt),Q){let Ct=Wt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ct.__webglTexture,et)}else if(Rt){let Ct=H;for(let Ut=0;Ut<D.textures.length;Ut++){let Kt=Wt.get(D.textures[Ut]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ut,Kt.__webglTexture,et,Ct)}}else if(D!==null&&et!==0){let Ct=Wt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ct.__webglTexture,et)}z=-1};function Cf(D){let H=Wt.get(D);return(H.__readFormat!==D.format||H.__readType!==D.type)&&(H.__readFormat=D.format,H.__readType=D.type,H.__formatReadable=he.textureFormatReadable(D.format),H.__typeReadable=he.textureTypeReadable(D.type)),H}this.readRenderTargetPixels=function(D,H,et,Z,Q,Rt,Vt,Ct=0){if(!(D&&D.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Wt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ut=Ut[Vt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Kt=St.getBoundFramebuffer(G.READ_FRAMEBUFFER);St.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);try{let te=D.textures[Ct],_e=te.format,Xt=te.type;D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ct);let xe=Cf(te);if(xe.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=D.width-Z&&et>=0&&et<=D.height-Q&&G.readPixels(H,et,Z,Q,Mt.convert(_e),Mt.convert(Xt),Rt)}finally{St.bindFramebuffer(G.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(D,H,et,Z,Q,Rt,Vt,Ct=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Wt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ut=Ut[Vt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(H>=0&&H<=D.width-Z&&et>=0&&et<=D.height-Q){let Kt=St.getBoundFramebuffer(G.READ_FRAMEBUFFER);St.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);let te=D.textures[Ct],_e=te.format,Xt=te.type;D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ct);let xe=Cf(te);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ze),G.bufferData(G.PIXEL_PACK_BUFFER,Rt.byteLength,G.STREAM_READ),G.readPixels(H,et,Z,Q,Mt.convert(_e),Mt.convert(Xt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(G.READ_FRAMEBUFFER,Kt);let Ge=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Vd(G,Ge,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ze),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Rt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ze),G.deleteSync(Ge),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,H=null,et=0){let Z=Math.pow(2,-et),Q=Math.floor(D.image.width*Z),Rt=Math.floor(D.image.height*Z),Vt=H!==null?H.x:0,Ct=H!==null?H.y:0;se.setTexture2D(D,0),St.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,Vt,Ct,Q,Rt),St.unbindTexture()},this.copyTextureToTexture=function(D,H,et=null,Z=null,Q=0,Rt=0){let Vt,Ct,Ut,Kt,te,_e,Xt,xe,Ze,Ge=D.isCompressedTexture?D.mipmaps[Rt]:D.image;if(et!==null)Vt=et.max.x-et.min.x,Ct=et.max.y-et.min.y,Ut=et.isBox3?et.max.z-et.min.z:1,Kt=et.min.x,te=et.min.y,_e=et.isBox3?et.min.z:0;else{let Te=Math.pow(2,-Q);Vt=Math.floor(D.width*Te),Ct=Math.floor(D.height*Te),D.isDataArrayTexture?Ut=Ge.depth:D.isData3DTexture?Ut=Math.floor(Ge.depth*Te):Ut=1,Kt=0,te=0,_e=0}Z!==null?(Xt=Z.x,xe=Z.y,Ze=Z.z):(Xt=0,xe=0,Ze=0);let Fe=Mt.convert(H.format),Ai=Mt.convert(H.type),Ht;H.isData3DTexture?(se.setTexture3D(H,0),Ht=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(se.setTexture2DArray(H,0),Ht=G.TEXTURE_2D_ARRAY):(se.setTexture2D(H,0),Ht=G.TEXTURE_2D),St.activeTexture(G.TEXTURE0),St.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),St.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),St.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Ui=St.getParameter(G.UNPACK_ROW_LENGTH),Re=St.getParameter(G.UNPACK_IMAGE_HEIGHT),ks=St.getParameter(G.UNPACK_SKIP_PIXELS),Ei=St.getParameter(G.UNPACK_SKIP_ROWS),ro=St.getParameter(G.UNPACK_SKIP_IMAGES);St.pixelStorei(G.UNPACK_ROW_LENGTH,Ge.width),St.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ge.height),St.pixelStorei(G.UNPACK_SKIP_PIXELS,Kt),St.pixelStorei(G.UNPACK_SKIP_ROWS,te),St.pixelStorei(G.UNPACK_SKIP_IMAGES,_e);let is=D.isDataArrayTexture||D.isData3DTexture,Ns=H.isDataArrayTexture||H.isData3DTexture;if(D.isDepthTexture){let Te=Wt.get(D),mi=Wt.get(H),sn=Wt.get(Te.__renderTarget),qe=Wt.get(mi.__renderTarget);St.bindFramebuffer(G.READ_FRAMEBUFFER,sn.__webglFramebuffer),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let ci=0;ci<Ut;ci++)is&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(D).__webglTexture,Q,_e+ci),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(H).__webglTexture,Rt,Ze+ci)),G.blitFramebuffer(Kt,te,Kt+Vt,te+Ct,Xt,xe,Xt+Vt,xe+Ct,G.DEPTH_BUFFER_BIT,G.NEAREST);St.bindFramebuffer(G.READ_FRAMEBUFFER,null),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||D.isRenderTargetTexture||Wt.has(D)){let Te=Wt.get(D),mi=Wt.get(H);St.bindFramebuffer(G.READ_FRAMEBUFFER,P),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,k);for(let sn=0;sn<Ut;sn++)is?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Te.__webglTexture,Q,_e+sn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Te.__webglTexture,Q),Ns?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mi.__webglTexture,Rt,Ze+sn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mi.__webglTexture,Rt),Q!==0?G.blitFramebuffer(Kt,te,Kt+Vt,te+Ct,Xt,xe,Xt+Vt,xe+Ct,G.COLOR_BUFFER_BIT,G.NEAREST):Ns?G.copyTexSubImage3D(Ht,Rt,Xt,xe,Ze+sn,Kt,te,Vt,Ct):G.copyTexSubImage2D(Ht,Rt,Xt,xe,Kt,te,Vt,Ct);St.bindFramebuffer(G.READ_FRAMEBUFFER,null),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ns?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(Ht,Rt,Xt,xe,Ze,Vt,Ct,Ut,Fe,Ai,Ge.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Ht,Rt,Xt,xe,Ze,Ge.width,Ge.height,Ut,Fe,Ge.data):G.texSubImage3D(Ht,Rt,Xt,xe,Ze,Vt,Ct,Ut,Fe,Ai,Ge):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Rt,Xt,xe,Vt,Ct,Fe,Ai,Ge.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Rt,Xt,xe,Ge.width,Ge.height,Fe,Ge.data):G.texSubImage2D(G.TEXTURE_2D,Rt,Xt,xe,Vt,Ct,Fe,Ai,Ge);St.pixelStorei(G.UNPACK_ROW_LENGTH,Ui),St.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re),St.pixelStorei(G.UNPACK_SKIP_PIXELS,ks),St.pixelStorei(G.UNPACK_SKIP_ROWS,Ei),St.pixelStorei(G.UNPACK_SKIP_IMAGES,ro),Rt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Ht),St.unbindTexture()},this.initRenderTarget=function(D){Wt.get(D).__webglFramebuffer===void 0&&se.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?se.setTextureCube(D,0):D.isData3DTexture?se.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?se.setTexture2DArray(D,0):se.setTexture2D(D,0),St.unbindTexture()},this.resetState=function(){U=0,L=0,N=null,St.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var gs=[{id:"neon",name:"Metropol",info:"G\xFCn bat\u0131m\u0131nda \u015Fehir. T\xFCnel, geni\u015F bulvar, rampalar. Dengeli.",theme:"neon",shift:.045,P:[[-250,0,-205],[-60,0,-212],[130,0,-210],[270,2,-195],[345,6,-125],[320,10,-30],[215,12,12],[178,9,90],[250,5,165],[235,2,255],[110,0,280],[10,3,205],[-60,7,105],[-150,8,115],[-200,5,225],[-310,1,245],[-385,0,130],[-375,0,-90],[-335,0,-180]],w:[[0,11],[260,12.5],[360,11],[1560,11],[1650,13],[2120,13],[2210,11]],tunnel:[1890,2060],alt:{a:392,b:712,o:31,w:5.6,ease:88},ramps:[{s:205,l:17,d:-5.5,w:4,h:2.3},{s:548,l:15,d:31,w:4.2,h:2.3,alt:1},{s:1262,l:15,d:4.5,w:4.2,h:2.1},{s:1745,l:19,d:0,w:4.6,h:2.9}],solids:[{k:"blok",s:905,d:0,w:1.4,l:3.2},{k:"blok",s:1090,d:-6.6,w:1.4,l:3.2},{k:"varil",s:1480,d:3},{k:"varil",s:1484,d:-4}],hazards:[],rows:[120,330,820,985,1160,1400,1600,1850,2085,2290]},{id:"sahil",name:"Coastal Run",info:"A\xE7\u0131k havada sahil yolu. Uzun d\xFCzl\xFCkler, k\xF6pr\xFCler. Y\u0131k\u0131k k\xF6pr\xFC kestirme ama riskli.",theme:"sahil",shift:.03,P:[[-430,4,-250],[-200,4,-262],[60,4,-258],[300,5,-250],[440,8,-190],[470,14,-60],[410,20,50],[300,24,85],[215,21,160],[250,14,260],[170,9,335],[20,7,330],[-120,8,262],[-190,12,150],[-290,14,95],[-400,11,150],[-500,7,120],[-545,5,0],[-530,4,-150]],w:[[0,12.5],[640,12.5],[760,10],[1160,10],[1300,12],[1800,12],[1900,10.5],[2400,10.5],[2520,12.5]],bridges:[[300,560],[1470,1700]],alt:{a:1890,b:2215,o:-36,w:6,ease:92,gap:[2052,2102]},ramps:[{s:2033,l:19,d:-36,w:5.6,h:1.9,alt:1},{s:455,l:19,d:6.5,w:4.6,h:2.8},{s:1610,l:18,d:-5,w:4.6,h:2.7}],solids:[{k:"blok",s:880,d:5.2,w:1.3,l:3},{k:"blok",s:1250,d:-4,w:1.3,l:3}],hazards:[{k:"yag",s:1075,d:-3.5,r:4},{k:"yag",s:2440,d:4,r:4.2}],rows:[140,360,700,960,1330,1520,1800,1985,2330,2560]},{id:"sanayi",name:"Industrial Zone",info:"Kapal\u0131 havada liman ve fabrikalar. Dar ge\xE7itler, alevler, variller. Kestirme \xE7ok, hata affetmez.",theme:"sanayi",shift:.04,P:[[-190,0,-190],[-40,0,-196],[110,0,-190],[205,1,-150],[222,3,-55],[150,5,5],[60,5,20],[25,4,90],[95,2,140],[205,1,165],[215,0,255],[110,0,295],[-30,0,285],[-115,2,225],[-130,4,130],[-205,4,75],[-300,2,95],[-355,0,20],[-335,0,-95],[-280,0,-170]],w:[[0,10.5],[210,10.5],[290,9],[520,9],[600,10],[700,8.2],[830,8.2],[920,10],[1180,10],[1260,9.2],[1420,9.2],[1500,9.6],[1750,10.5]],alt:{a:948,b:1238,o:28,w:5.4,ease:76},ramps:[{s:150,l:15,d:5,w:3.8,h:2.2},{s:1085,l:15,d:28,w:4.4,h:2.3,alt:1},{s:1585,l:17,d:-4,w:4.2,h:2.6}],solids:[{k:"konteyner",s:372,d:-5.4,w:1.4,l:6.2},{k:"konteyner",s:462,d:5.4,w:1.4,l:6.2},{k:"konteyner",s:1375,d:-5.4,w:1.4,l:6.2},{k:"varil",s:655,d:3},{k:"varil",s:660,d:-3.6},{k:"varil",s:1010,d:0},{k:"varil",s:1160,d:-5},{k:"varil",s:1164,d:5},{k:"varil",s:1700,d:0},{k:"varil",s:1703,d:4.5},{k:"blok",s:1505,d:3.5,w:1.4,l:3}],hazards:[{k:"alev",s:765,d:-3.6,r:3.1,t:0},{k:"alev",s:800,d:3.6,r:3.1,t:2.1},{k:"alev",s:1120,d:3.5,r:3.6,t:1},{k:"yag",s:565,d:-2.5,r:3.8},{k:"yag",s:1460,d:2.5,r:3.6}],rows:[105,300,540,720,880,1055,1290,1440,1650,1790]}],Lt=null,me=0,re=0,Se=2,Ue,Gi,ze,xi,vi,Ye,oc,Ce,Vi,Eu=-1,ms=s=>(s%re+re)%re,w1=(s,t)=>{if(t<s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<s[e][0]){let i=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return s[e-1][1]+(s[e][1]-s[e-1][1])*i*i*(3-2*i)}return s[s.length-1][1]},Tp=s=>(s=s<0?0:s>1?1:s,s*s*s*(s*(s*6-15)+10)),Je=s=>{let t=Lt.alt;return!t||s<t.a||s>t.b?NaN:t.o*Tp((s-t.a)/t.ease)*Tp((t.b-s)/t.ease)};function bs(s){if(s=gs[s]?s:0,s===Eu)return Lt;Eu=s,Lt=gs[s];let t=new ya(Lt.P.map(n=>new q(n[0],n[1],n[2])),!0,"centripetal");t.arcLengthDivisions=4e3,me=t.getLength(),re=Math.floor(me/2),Se=me/re;let e=()=>new Float32Array(re);Ue=e(),Gi=e(),ze=e(),xi=e(),vi=e(),Ye=e(),oc=e(),Ce=e(),Vi=e();for(let n=0;n<re;n++){let r=t.getPointAt((n/re+Lt.shift)%1);Ue[n]=r.x,Gi[n]=r.y,ze[n]=r.z}for(let n=0;n<re;n++){let r=ms(n-1),a=ms(n+1),o=Ue[a]-Ue[r],l=ze[a]-ze[r],u=Math.hypot(o,l);xi[n]=o/u,vi[n]=l/u,oc[n]=(Gi[a]-Gi[r])/(2*Se),Ce[n]=w1(Lt.w,n*Se),Vi[n]=Je(n*Se)}let i=e();for(let n=0;n<re;n++){let r=ms(n-2),a=ms(n+2);i[n]=(xi[r]*vi[a]-vi[r]*xi[a])/(4*Se)}for(let n=0;n<re;n++){let r=0;for(let a=-4;a<=4;a++)r+=i[ms(n+a)];Ye[n]=r/9}return Lt}var Ap=()=>Eu,ge=s=>Math.floor(ai(s)/Se)%re,ai=s=>(s%me+me)%me;function dn(s,t,e){e=e||{};let i=ai(s)/Se,n=Math.floor(i)%re,r=i-Math.floor(i),a=Ce[n]+(Ce[(n+1)%re]-Ce[n])*r,o=Je(ai(s));if(e.lo=-a,e.hi=a,e.alt=0,e.split=!1,o===o){let l=Lt.alt.w,u=o-l,h=o+l;if(u<=a&&h>=-a)e.lo=Math.min(-a,u),e.hi=Math.max(a,h);else{e.split=!0;let f=o>0?(a+u)/2:(-a+h)/2;(o>0?t>f:t<f)&&(e.lo=u,e.hi=h,e.alt=1)}}return e}var T1=(s,t,e)=>{let i=ai(t-s.s);return i<=s.l&&Math.abs(e-s.d)<=s.w?i/s.l:-1};function xs(s,t,e){for(let n of Lt.ramps){let r=T1(n,s,t);if(r>=0)return e+n.h*r*r*(1.55-.55*r)}let i=Lt.alt&&Lt.alt.gap;return i&&s>i[0]&&s<i[1]&&dn(s,t).alt?e-60:e}function Bt(s,t,e){e=e||{},s=ai(s);let i=s/Se,n=Math.floor(i)%re,r=(n+1)%re,a=i-Math.floor(i),o=Ue[n]+(Ue[r]-Ue[n])*a,l=ze[n]+(ze[r]-ze[n])*a,u=xi[n]+(xi[r]-xi[n])*a,h=vi[n]+(vi[r]-vi[n])*a,f=Math.hypot(u,h);return u/=f,h/=f,e.y=Gi[n]+(Gi[r]-Gi[n])*a,e.tx=u,e.tz=h,e.x=o-h*(t||0),e.z=l+u*(t||0),e.h=Math.atan2(u,h),e.k=Ye[n],e.sl=oc[n],e}function Va(s,t,e,i){let n=0,r=1e18;if(e<0)for(let M=0;M<re;M++){let S=(Ue[M]-s)**2+(ze[M]-t)**2;S<r&&(r=S,n=M)}else for(let M=-16;M<=16;M++){let S=ms(e+M),R=(Ue[S]-s)**2+(ze[S]-t)**2;R<r&&(r=R,n=S)}let a=s-Ue[n],o=t-ze[n],l=a*xi[n]+o*vi[n],u=-a*vi[n]+o*xi[n],h=1/Math.max(.3,1-Ye[n]*u),f=l*h;i.i=n,i.s=ai(n*Se+f);let c=f>0?ms(n+1):ms(n-1),d=Math.min(1,Math.abs(f)/Se),p=xi[n]+(xi[c]-xi[n])*d,x=vi[n]+(vi[c]-vi[n])*d,g=Math.hypot(p,x);p/=g,x/=g;let m=Ue[n]+(Ue[c]-Ue[n])*d,v=ze[n]+(ze[c]-ze[n])*d;return i.d=-(s-m)*x+(t-v)*p,i.y=Gi[n]+(Gi[c]-Gi[n])*d,i.tx=p,i.tz=x,i.k=Ye[n],i.sl=oc[n],i}function ii(s,t){let e=1e18,i=0;for(let r=0;r<re;r+=2){let a=(Ue[r]-s)**2+(ze[r]-t)**2;a<e&&(e=a,i=r)}let n=Math.sqrt(e)-Ce[i];if(Lt.alt)for(let r=Math.floor(Lt.alt.a/Se);r<Lt.alt.b/Se;r+=2){let a=Vi[r];if(a!==a)continue;let o=Math.hypot(Ue[r]-vi[r]*a-s,ze[r]+xi[r]*a-t)-Lt.alt.w;o<n&&(n=o)}return n}bs(0);var Qe=[{id:"kor",name:"Kor GT",tag:"Dengeli",top:63,acc:25,grip:49,mass:1,hp:180,turn:9,dr:1,xp:0},{id:"boz",name:"Bozk\u0131r V8",tag:"H\u0131zl\u0131 kalk\u0131\u015F",top:62.5,acc:30,grip:44,mass:1.2,hp:198,turn:7.6,dr:1.25,xp:0},{id:"kale",name:"Kale 4x4",tag:"Dayan\u0131kl\u0131",top:61,acc:25,grip:55,mass:1.6,hp:261,turn:7.2,dr:.85,xp:0},{id:"sim",name:"Simge R",tag:"H\u0131zl\u0131 ve k\u0131r\u0131lgan",top:65.5,acc:24,grip:50,mass:.85,hp:148,turn:10,dr:.9,xp:0},{id:"cita",name:"\xC7\u0131ta RS",tag:"Viraj ustas\u0131",top:61,acc:29,grip:55,mass:.8,hp:158,turn:11.5,dr:1,xp:2500},{id:"tul",name:"Tulpar",tag:"Drift ustas\u0131",top:63.5,acc:26,grip:46,mass:1,hp:176,turn:9.6,dr:1.6,xp:6e3},{id:"bal",name:"Balaban",tag:"Tank gibi",top:61.5,acc:23,grip:44,mass:2,hp:324,turn:6.6,dr:.75,xp:11e3},{id:"met",name:"Meteor LM",tag:"En h\u0131zl\u0131",top:67,acc:23.5,grip:52,mass:.75,hp:126,turn:10.5,dr:.8,xp:18e3},{id:"vol",name:"Volta E",tag:"An\u0131nda tork",top:62,acc:33,grip:49,mass:1.25,hp:180,turn:9,dr:.9,xp:4e3},{id:"vez",name:"Vezir",tag:"A\u011F\u0131r ve dengeli",top:63,acc:25,grip:50,mass:1.35,hp:216,turn:7.8,dr:1.05,xp:0},{id:"fin",name:"F\u0131nd\u0131k",tag:"Minik ve \xE7evik",top:59.5,acc:31,grip:58,mass:.6,hp:133,turn:13,dr:1.1,xp:1200},{id:"sal",name:"Saltanat",tag:"Uzun ve heybetli",top:62,acc:24,grip:46,mass:1.8,hp:288,turn:6.8,dr:1.35,xp:9e3}],wi={gudum:{name:"G\xFCd\xFCm",col:"#f2503f"},dalga:{name:"Dalga",col:"#a878e8"},atis:{name:"At\u0131\u015F",col:"#f0a83c"},simsek:{name:"\u015Eim\u015Fek",col:"#4f9be8"},mayin:{name:"May\u0131n",col:"#e85fae"},nitro:{name:"Nitro",col:"#5fd487"},kalkan:{name:"Kalkan",col:"#6fd3e6"},tamir:{name:"Tamir",col:"#f3f6ff"}},Zs=Object.keys(wi),Ti=["#a3161c","#12427e","#c98a12","#1f5b3a","#d5d8da","#b8450f","#3f2c66","#15606b","#7d7f83","#6d7a1f","#16181c","#7a5230"],Cp=["Orijinal","Spor","Be\u015F kol","Aero"],qa=[["Kapal\u0131",null],["Ara\xE7 rengi","oto"],["Buz","#5fe6ff"],["K\u0131rm\u0131z\u0131","#ff3a2a"],["Ye\u015Fil","#7fe04a"],["Turuncu","#ff8a2a"],["Mor","#8f6bff"]],Pp=["D\xFCz","Yar\u0131\u015F \u015Feridi","\u0130ki renk","\xC7apraz","Petek","Y\u0131rt\u0131k"],hc=[["Ye\u015Fil","#46ff86"],["Mavi","#3da2ff"],["Alev","#ff8a2a"],["Pembe","#ff4fc0"]],A1=["Poyraz","\u015Eahin","Lodos","Tufan","Bora","Kaya","Demir","Ate\u015F","Y\u0131ld\u0131z","Karan","Efe","Alaz"],Ep=["gudum","gudum","gudum","atis","atis","atis","dalga","dalga","mayin","mayin","mayin","nitro","nitro","kalkan","kalkan","tamir","tamir","simsek"],Be=(s,t,e)=>s<t?t:s>e?e:s,Ha=(s,t)=>s+Math.random()*(t-s),oi=(s,t)=>{let e=ai(s-t);return e>me/2?e-me:e},Wa=s=>Math.atan2(Math.sin(s),Math.cos(s)),Ip=()=>Ep[Math.random()*Ep.length|0],Ru=27;function Lp(){let s=[],t=(e,i,n)=>{let r=Bt(e,i);s.push({s:e,d:i,x:r.x,y:r.y+(n||0),z:r.z,type:Ip(),cd:0})};for(let e of Lt.rows){let i=Ce[ge(e)]-3.6,n=Je(e);for(let r=0;r<4;r++)t(e,-i+r*i*2/3);n===n&&Math.abs(n)>16&&t(e,n)}for(let e of Lt.ramps)t(ai(e.s+e.l+16),e.alt?Je(ai(e.s+e.l+16)):e.d,3.6);return s}var Rp={kolay:{corner:.7,cap:.87,react:.34,noise:2.2,fire:2.8,boost:.25,drift:0,alt:.15,dodge:.12,smart:.3},orta:{corner:.81,cap:.955,react:.18,noise:.8,fire:1.4,boost:.7,drift:.22,alt:.4,dodge:.5,smart:.7},zor:{corner:.9,cap:1.01,react:.09,noise:.2,fire:.6,boost:1,drift:.6,alt:.6,dodge:.85,smart:1}},lc=class{constructor(t,{bots:e=8,diff:i="orta",laps:n=3,track:r=0}={}){bs(r),this.track=r,this.laps=n,this.diff=Rp[i]||Rp.orta,this.t=-4.2,this.over=!1,this.ev=[],this.shots=[],this.mines=[],this.domes=[],this.waves=[],this.nid=1,this.cars=[],this.firstDone=0,this.stat={};let a=new Set(t.map(f=>f.col)),o=Ti.map((f,c)=>c).filter(f=>!a.has(f)),l=[...A1].sort(()=>Math.random()-.5),u=f=>Math.random()*f|0,h=[];for(let f=0;f<e;f++)h.push({id:"b"+f,name:l[f%12],car:u(12),col:o.length?o.splice(u(o.length),1)[0]:f%12,rim:u(4),neon:0,kap:Math.random()<.55?0:u(6),nit:u(4),bot:!0});if([...h,...t].forEach((f,c)=>{let d=Qe[f.car]||Qe[0],p=me-10-c*7,x=c%2?4.2:-4.2,g=Bt(p,x);this.cars.push({n:c,id:f.id,name:f.name,car:f.car,col:f.col,rim:f.rim|0,neon:f.neon|0,kap:f.kap|0,nit:f.nit|0,bot:!!f.bot,human:!f.bot,spec:d,x:g.x,y:g.y,z:g.z,ry:g.y,h:g.h,v:0,vl:0,yaw:0,s:p,d:x,i:-1,lap:-1,hp:d.hp,slots:[],in:{st:0,g:0,b:0,n:0},nitro:0,shield:0,shHp:0,shock:0,spin:0,dead:0,ghost:0,air:!1,airT:0,vy:0,sus:0,susV:0,pitch:0,roll:0,stuck:0,done:0,pos:c+1,wrecks:0,kills:0,lapT:0,best:0,axl:0,warn:0,warnD:0,lastHit:null,boost:25,bo:!1,drift:0,dd:0,dr:0,dq:0,da:0,dT:0,dP:0,oil:0,cd:0,lockT:0,lock:-1,mineD:99,pts:0,rel:{},hz:0,tg:x,tgT:0,fireT:Ha(2,6),jink:0,sti:0,seen:{},alt:!1,altL:-9,skill:Ha(.985,1.015),st:{nm:0,air:0,drift:0,hits:0}})}),this.pads=Lp(),this.solids=Lt.solids.map(f=>{let c=Bt(f.s,f.d);return{...f,x:c.x,y:c.y,z:c.z,h:c.h,off:0}}),this.hz=Lt.hazards.map(f=>{let c=Bt(f.s,f.d);return{...f,x:c.x,y:c.y,z:c.z,on:f.k!=="alev"}}),this.KA=new Float32Array(re),Lt.alt)for(let f=Math.floor(Lt.alt.a/Se)+4;f<Lt.alt.b/Se-4;f++){let c=g=>Bt(f*Se+g,Je(f*Se+g)||0),d=c(-6),p=c(0),x=c(6);this.KA[f]=-Wa(Math.atan2(x.x-p.x,x.z-p.z)-Math.atan2(p.x-d.x,p.z-d.z))/Math.max(3,(Math.hypot(x.x-p.x,x.z-p.z)+Math.hypot(p.x-d.x,p.z-d.z))/2)}this.rank()}prog(t){return t.lap*me+t.s}car(t){return this.cars.find(e=>e.id===t)}emit(t,e){this.ev.push(Object.assign({t},e))}gain(t,e,i){t.done||(t.boost=Math.min(100,t.boost+e),t.pts+=i|0)}rank(){let t=[...this.cars].sort((e,i)=>e.done&&i.done?e.done-i.done:e.done?-1:i.done?1:this.prog(i)-this.prog(e));t.forEach((e,i)=>e.pos=i+1),this.order=t}cycle(t){t.slots.length>1&&(t.slots.push(t.slots.shift()),t.lockT=0,this.emit("cyc",{c:t.n}))}hurt(t,e,i,n,r){if(t.dead||t.ghost>0||t.done||t.shield>0&&(t.shHp-=e,this.t-(t.blk||-9)>.12&&this.emit("block",{c:t.n,x:t.x,y:t.y,z:t.z}),t.blk=this.t,t.shHp>0||(t.shield=0,e=-t.shHp,this.emit("sbreak",{c:t.n,x:t.x,y:t.y,z:t.z}),e<3)))return!1;t.hp-=e,i&&(t.lastHit=i);let a=r||"carpma",o=this.stat[a]=this.stat[a]||{n:0,d:0,k:0};return o.n++,o.d+=e,this.emit("hit",{c:t.n,x:t.x,y:t.y+1,z:t.z,p:n||1,o:i&&i!==t?i.n:-1}),i&&i!==t&&(i.st.hits++,this.gain(i,3,Math.round(e)*2)),t.hp<=0&&(t.hp=0,o.k++,this.wreck(t,i)),!0}wreck(t,e){let i=t.v*.9;t.dead=2.3,t.wrecks++,t.dr=0,t.v*=.3,t.nitro=0,t.shield=0,t.drift=0,t.bo=!1,this.emit("boom",{c:t.n,x:t.x,y:t.y+1,z:t.z,vx:Math.sin(t.h)*i,vz:Math.cos(t.h)*i}),e&&e!==t&&(e.kills++,this.gain(e,20,300),this.emit("kill",{c:e.n,o:t.n}))}blast(t,e,i,n,r,a,o,l){for(let u of this.cars){if(u.dead||Math.abs(u.y-e)>4)continue;let h=u.x-t,f=u.z-i,c=Math.hypot(h,f);if(c>n)continue;let d=1-.6*c/n;this.hurt(u,r*d,a===u?null:a,1.6*d,o)&&!u.dead&&(this.shove(u,h/(c||1),f/(c||1),l*d/u.spec.mass),u.v*=1-.4*d,u.spin=Math.max(u.spin,.75*d),u.yaw+=(Math.random()<.5?2.6:-2.6)*d,!u.air&&d>.5&&(u.air=!0,u.airT=0,u.hop=1,u.vy=5.5*d/Math.sqrt(u.spec.mass),u.y+=.05))}for(let u of this.solids)u.k==="varil"&&!u.off&&Math.hypot(u.x-t,u.z-i)<n+1.8&&this.barrel(u,a)}barrel(t,e){t.off||(t.off=14,this.emit("burst",{x:t.x,y:t.y+1,z:t.z,k:"varil"}),this.blast(t.x,t.y,t.z,7.5,26,e,"varil",16))}use(t,e){if(this.t<0||t.dead||t.done||t.cd>0||!t.slots.length)return!1;let i=t.slots[0],n=Math.sin(t.h),r=Math.cos(t.h),a=i.t,o=!1;if(t.cd=a==="atis"?.17:.32,a==="gudum"){let l=null;if(!e)t.lock>=0&&t.lockT>.5&&(l=this.cars[t.lock]);else{let u=110;for(let h of this.cars){if(h===t||h.dead||h.done)continue;let f=oi(t.s,h.s);f>2&&f<u&&(u=f,l=h)}}this.shots.push({id:this.nid++,k:a,own:t,tgt:l,dir:e?-1:1,s:ai(t.s+(e?-3:3)),d:t.d,vd:0,sp:e?48:Math.max(86,t.v+30),life:e?3:5,x:t.x,y:t.y+1,z:t.z})}else if(a==="atis"){let l=e?-1:1;this.shots.push({id:this.nid++,k:a,own:t,x:t.x+n*3*l,y:t.y+.8,z:t.z+r*3*l,vx:n*(l*115+t.v*.6),vz:r*(l*115+t.v*.6),i:t.i,life:1.5}),i.n--,o=i.n>0}else if(a==="dalga")this.waves.push({c:t,r:1,hit:new Set([t])}),this.emit("wave",{c:t.n,x:t.x,y:t.y,z:t.z});else if(a==="simsek"){let l=new Set,u=this.order.find(d=>!d.done&&d!==t)||t,h=this.prog(u)>this.prog(t)?ai(u.s+64+u.v*.75):ai(t.s-26),f=Ce[ge(h)];[-.62,0,.62].forEach((d,p)=>{let x=ai(h+(p%2?15:0)),g=Bt(x,d*f);this.domes.push({id:this.nid++,own:t,s:x,d:d*f,x:g.x,y:g.y,z:g.z,life:4.6,arm:.65,hit:l})});let c=Bt(h,0);this.emit("storm",{c:t.n,x:c.x,y:c.y,z:c.z})}else if(a==="mayin"){let l=ai(t.s+(e?-5.5:46)),u=dn(l,t.d),h=Be(t.d,u.lo+1.5,u.hi-1.5),f=Bt(l,h);this.mines.push({id:this.nid++,own:t,s:l,d:h,x:f.x,y:f.y,z:f.z,life:40,arm:.45}),this.mines.length>24&&this.mines.shift()}else a==="nitro"?(t.nitro=2,t.v+=9):a==="kalkan"?(t.shield=6.5,t.shHp=60):a==="tamir"&&(t.hp=Math.min(t.spec.hp,t.hp+t.spec.hp*.55),t.shock=0);return this.emit("use",{c:t.n,k:a,x:t.x,y:t.y,z:t.z,b:e?1:0}),o||(t.slots.shift(),t.lockT=0),!0}shove(t,e,i,n){let r=Math.sin(t.h),a=Math.cos(t.h);t.v+=(e*r+i*a)*n,t.vl+=(-e*a+i*r)*n}bot(t,e){let i=t.in,n=this.diff,r=t.spec,a=Lt.alt;t.tgT-=e,t.jink-=e,a&&t.altL!==t.lap&&oi(a.a,t.s)<45&&oi(a.a,t.s)>0&&(t.altL=t.lap,t.alt=Math.random()<n.alt*(a.gap?t.hp>r.hp*.35?.8:.4:1)),a&&(t.s>a.b||t.s<a.a-60)&&(t.alt=!1);let o=11+t.v*.42,l=ai(t.s+o),u=S=>{let R=Je(S);if(t.alt&&R===R)return R;let E=Ce[ge(S)]-2.2;return Be(Ye[ge(S+22)]*270,-E,E)};if(t.tgT<=0){t.tgT=n.react*Ha(.8,1.3);let S=dn(l,t.alt?Je(l)||t.d:Be(t.d,-Ce[ge(l)],Ce[ge(l)])),R=S.lo+2.2,E=S.hi-2.2,b=u(l),w=1e9,C=t.tg;for(let _=0;_<=10;_++){let A=R+(E-R)*_/10,T=Math.abs(A-b)*(t.alt?.9:.24)+Math.abs(A-t.d)*.16;for(let P of this.solids){if(P.off)continue;let k=oi(P.s,t.s);k>-2&&k<100&&Math.abs(A-P.d)<(P.w||1)+1.9&&(T+=(P.k==="varil"?16:44)*(1.05-k/110))}for(let P of this.hz){let k=oi(P.s,t.s);k>0&&k<75&&Math.abs(A-P.d)<P.r+.8&&(T+=(P.k==="alev"?11:6)*n.smart)}for(let P of this.mines){let k=oi(P.s,t.s);k>0&&k<70&&Math.abs(A-P.d)<3.6&&this.see(t,P)&&(T+=18)}for(let P of this.domes){let k=oi(P.s,t.s);k>0&&k<95&&P.own!==t&&Math.abs(A-P.d)<5.2&&this.see(t,P)&&(T+=20)}for(let P of Lt.ramps){let k=oi(P.s+P.l,t.s);if(k>0&&k<90&&!P.alt){let U=Math.abs(A-P.d);U>P.w-1.3&&U<P.w+1.5?T+=9:U<P.w-1.3&&(T-=2.2*n.smart)}}for(let P of this.cars){if(P===t||P.dead||Math.abs(P.d-t.d)>14)continue;let k=oi(P.s,t.s);k>2&&k<20?Math.abs(A-P.d)<2.5&&(T+=P.v<t.v+2?10*(1-k/24):-1.2*n.smart):Math.abs(k)<4.5&&(P.d-t.d)*(A-P.d)>0&&(T+=7)}if(t.slots.length<3)for(let P of this.pads){if(P.cd>0||P.y-Bt(P.s,0).y>2)continue;let k=oi(P.s,t.s);k>9&&k<105&&Math.abs(A-P.d)<1.4&&(T-=5.5*(1.1-k/120))}T<w&&(w=T,C=A)}t.tg=C+Ha(-1,1)*n.noise;let y=this.shots.find(_=>_.tgt===t&&Math.abs(oi(_.s,t.s))<30);y&&!t.seen["s"+y.id]&&(t.seen["s"+y.id]=1,Math.random()<n.dodge&&!this.useKind(t,["kalkan","dalga"])&&(t.jink=.62,t.jd=t.d>0?-1:1))}let h=dn(l,t.alt&&Je(l)||t.tg),f=Be(t.alt&&Je(l)===Je(l)?Je(l)+Be(t.tg-Je(l),-2,2):t.tg,h.lo+1.9,h.hi-1.9),c=Bt(l,f),d=t.dd?0:Math.atan2(t.vl,Math.max(8,t.v)),p=Wa(Math.atan2(c.x-t.x,c.z-t.z)-t.h+d),x=t.alt&&Je(t.s)===Je(t.s)?this.KA[ge(t.s+t.v*.12)]:Ye[ge(t.s+t.v*.12)];i.st=Be(-p*(t.dd?3.3:Math.max(2.4,2.3/o*t.v*t.v/r.grip*1.25))-(t.dd?0:(t.yaw-x*t.v)*.12),-1,1),t.jink>0&&(i.st=t.jd);let g=r.top*n.cap*t.skill+(t.bo||t.nitro>0?30:0),m=r.grip*n.corner;for(let S=0;S<110;S+=8){let R=ai(t.s+S),E=ge(R),b=Math.abs(t.alt&&Je(R)===Je(R)?this.KA[E]:Ye[E]);b>.002&&(g=Math.min(g,Math.sqrt(m/b+48*S)))}t.alt&&a&&a.gap&&oi(a.gap[0],t.s)>0&&oi(a.gap[0],t.s)<75&&(g=99);let v=Math.abs(Ye[ge(t.s+12)]);i.g=t.v<g?1:0,i.b=t.v>g+4?1:0,t.bdr=!1,v>.0135&&t.v>36&&n.drift&&!t.alt&&(t.wd!==ge(t.s/60)&&(t.wd=ge(t.s/60),t.wdr=Math.random()<n.drift),t.wdr&&Math.abs(i.st)>.45&&i.st*Ye[ge(t.s+12)]>0&&(i.b=1,i.g=1,t.bdr=!0));let M=!0;for(let S=0;S<100;S+=14)Math.abs(Ye[ge(t.s+S)])>.0065&&(M=!1);i.n=t.boost>(t.bo?2:40)&&(M||t.alt&&a.gap&&t.s<a.gap[0]&&t.s>a.gap[0]-90&&t.v<50)&&!t.air&&Math.sin(this.t*.2+t.n*2.1)<n.boost*2-1?1:0,t.fireT-=e,t.fireT<=0&&t.slots.length&&this.t>3.5&&(t.fireT=Ha(.7,1.3)*n.fire,this.botFire(t))}see(t,e){let i="o"+e.id;return t.seen[i]===void 0&&(t.seen[i]=Math.random()<.25+.75*this.diff.dodge),t.seen[i]}useKind(t,e){for(let i=0;i<t.slots.length;i++)if(e.includes(t.slots[i].t)){for(;!e.includes(t.slots[0].t);)t.slots.push(t.slots.shift());return this.use(t)}return!1}botFire(t){let e=this.diff,i=999,n=999,r=0,a=!1,o=!1;for(let h of this.cars){if(h===t||h.dead||h.done||h.ghost>0)continue;let f=oi(h.s,t.s),c=Math.hypot(h.x-t.x,h.z-t.z);f>0?i=Math.min(i,f):(n=Math.min(n,-f),-f<40&&Math.abs(h.d-t.d)<2.6&&(o=!0)),c<13&&r++,f>4&&f<62&&Math.abs(Wa(Math.atan2(h.x-t.x,h.z-t.z)-t.h))*c<(e.smart>.6?1.7:3)&&(a=!0)}let l=this.shots.some(h=>h.tgt===t),u=t.slots.length;for(let h=0;h<u;h++){let f=t.slots[0].t,c=!1,d=!1;if(f==="gudum")if(i<170){if(t.lockT>.55||e.smart<.5&&i<70)c=!0;else if(i<150&&t.lock>=0){t.fireT=.2;return}}else n<60&&(c=!0,d=!0);else f==="atis"?a?(c=!0,t.fireT=.2):o&&n<30&&e.smart>.6?(c=d=!0,t.fireT=.25):i<70&&e.smart>.6&&(t.fireT=Math.min(t.fireT,.15)):f==="dalga"?c=r>(e.smart>.8&&u<3?1:0)||l:f==="mayin"?(c=n<(o?55:28),d=!0):f==="nitro"?c=Math.abs(Ye[ge(t.s+20)])<.005&&Math.abs(Ye[ge(t.s+70)])<.009&&!t.air:f==="kalkan"?c=l||e.smart>.6&&r>2:f==="tamir"?c=t.hp<t.spec.hp*(e.smart>.6?.5:.75):f==="simsek"&&(c=t.pos>1||n<50);if(c){this.use(t,d);return}u>1&&t.slots.push(t.slots.shift())}u===3&&Math.random()<.18*(1.4-e.smart)&&this.use(t,t.slots[0].t==="mayin")}move(t,e,i){let n=t.spec,r=t.in,a=t.oil>0;{let T=r.st,P=T-t.sti,k=t.human&&!t.away&&!t.done,U=T*t.sti<0?k?13:15:Math.abs(T)<Math.abs(t.sti)?11:k?Math.max(2.6,4.4-Math.max(0,t.v)*.034):7.5-Math.max(0,t.v)*.035;k?(t.sti+=Be(P*40,-U,U)*e,!T&&Math.abs(t.sti)<.004&&(t.sti=0)):t.sti+=Be(P,-U*e,U*e)}let o=t.sti,l=n.top,u=t.v;t.done&&(l*=.6),t.shock>0&&(l*=.5),t.slip=0;for(let T of this.cars)if(T!==t&&!T.dead){let P=oi(T.s,t.s);P>4&&P<26&&Math.abs(T.d-t.d)<1.9&&(t.slip=1)}t.slip&&(l*=1.04,t.boost=Math.min(100,t.boost+4*e)),t.bo=!!r.n&&t.boost>0&&t.v>4&&!t.done&&t.shock<=0,t.bo&&(t.boost=Math.max(0,t.boost-27*e),l*=1.17),t.nitro>0&&(l*=1.33);let h=t.spin>0?.3:1,f=Math.abs(t.v),c=t.nitro>0||t.bo?1:r.g*h,d=r.b&&Math.abs(r.st)>.25&&t.v>17&&!t.air&&t.spin<=0&&!(t.bot||t.away||t.done)||t.bdr&&r.b&&t.v>17&&!t.air&&t.spin<=0&&Math.abs(r.st)>.25;if(!t.dd&&d&&(t.dd=Math.sign(r.st),t.dr||(t.da=t.yaw*t.v,t.dq=0),t.dr=1,t.dT=0,t.dP=0),t.dd&&(!r.b||t.v<13||t.spin>0||t.air&&t.airT>.25)){if(t.dT>.5){let T=Math.round(t.dP*4);this.gain(t,0,T),t.st.drift+=t.dT,t.v+=Math.min(5,Math.abs(t.vl)*.35),this.emit("drift",{c:t.n,n:T})}t.dd=0}t.drift+=((t.dd?1:0)-t.drift)*Math.min(1,e*8);let p=Math.atan2(t.vl,Math.max(6,f));if(t.dd&&!t.air){t.dT+=e;let T=Math.min(1,Math.abs(p)/.34)*Math.min(1.1,t.v/50)*n.dr;t.dP+=T*25*e,t.boost=Math.min(100,t.boost+T*25*e);let P=t.dT>2?2:t.dT>.9?1:0;P>(t.dK||0)&&this.emit("dtier",{c:t.n,n:P}),t.dK=P}else t.dK=0;t.air?(t.nitro>0||t.bo)&&(t.v+=4*e):(c>0&&t.v<l&&(t.v+=n.acc*(t.nitro>0?1.7:t.bo?1.45:1)*c*(t.dd?.75:1)*Math.max(.05,1-Math.pow(Math.max(0,t.v)/l,2.2))*e),r.b&&!t.dd?t.v-=(t.v>0?44:17)*(a?.35:1)*e:t.dd?t.v-=5.5*e:!r.g&&!t.bo&&(t.v-=7*e),t.v-=Math.sign(t.v)*Math.abs(t.vl)*.22*e),t.v>l&&(t.v-=(t.v-l)*1.5*e),t.v=Math.max(r.b&&!r.g?-13:t.v<0?Math.min(0,t.v+22*e):0,t.v),t.axl+=((t.v-u)/e-t.axl)*Math.min(1,e*9);let x=n.grip*(a?.42:1)*(t.spin>0?.55:1)*(r.b&&!t.dd?.86:1);if(t.air){t.dr=t.dd?1:0,t.dq=0,t.da=t.yaw*t.v;let T=o*.42;t.yaw+=(T-t.yaw)*Math.min(1,e*2.5),t.vl+=o*7*e;let P=-t.yaw*e-(t._e&&t._e.alt?this.KA[t.i]:t.k/Math.max(.4,1-t.k*t.d))*t.v*.92*e;t.h+=P,t.vl-=t.v*t.yaw*e}else if(t.dr){let T=Math.hypot(t.v,t.vl),P=o*t.dd,k=t._e&&t._e.alt?this.KA[t.i]:t.k||0,U=(t.dd?4.2:5.1)+n.turn*.17,L=Math.atan2(-t.vl,Math.max(3,t.v)),N=t.dd?t.dd*(.27+.15*P):Be(o,-1,1)*.05,z=t.dd?t.dd*x*Math.max(.1,.54+.42*P):Be(x*(o*.72+k*T*T/n.grip*.3),-x*.92,x*.92);t.da+=(z-t.da)*Math.min(1,e*7),t.dq+=(U*U*(N-L)-2*U*t.dq)*e,L+=t.dq*e,t.yaw=t.da/Math.max(9,T)+t.dq,t.h-=t.yaw*e,t.v=T*Math.cos(L),t.vl=-T*Math.sin(L),!t.dd&&(Math.abs(L-N)<.03&&Math.abs(t.dq)<.12||T<9||t.spin>0)&&(t.dr=0)}else{let T=o;if(t.human&&!t.away&&t.v>12&&t.spin<=0){let st=t._e&&t._e.alt?this.KA[t.i]:t.k||0,B=1-.46*Be((t.v-14)/38,0,1),$=st*t.v*t.v/n.grip;T=Be(o*B+$*(o*$>0?.55:.55*(1-Math.min(1,Math.abs(o)*.62))),-1,1)}let P=1.32,k=1.38,U=1.15+.42*n.mass,L=.152-.0056*Math.min(13,n.turn),N=Math.max(3,f),z=t.v<0?-1:1,W=Be(-t.axl*.004,-.09,.13),nt=x*.5*(1+W),ct=x*.5*(1.3-W)*(t.spin>0?.42:1),dt=.6/(1+N*.05)+.045,K=e>.02?5:4,gt=e/K,bt=st=>{let B=Math.abs(st);return B<1?st*(1.5-.5*st*st):Math.sign(st)*Math.max(.8,1-.14*(B-1))},_t=Be((f-4)/7,0,1);for(let st=0;st<K;st++){let B=Math.atan2(t.vl+P*t.yaw,N),$=Be(B+T*L*(1-_t*.02),-dt,dt),X=nt*bt(($-B)/L),V=-ct*bt(Math.atan2(t.vl-k*t.yaw,N)/(L*.8)),it=t.vl+(X+V-t.v*t.yaw)*gt,ot=t.yaw+((P*X*1.16-k*V)/U-t.yaw*(t.spin>0?.5:5))*gt,ut=t.v*Math.tan(T*dt)/(P+k);t.yaw=ut+(ot-ut)*_t,t.vl=k*ut+(it-k*ut)*_t,t.h-=t.yaw*gt}}a&&(t.yaw+=Math.sin(this.t*13+t.n)*2.2*e);let g=Math.sin(t.h),m=Math.cos(t.h),v=t.s,M=t.d,S=t.y;t.x+=(g*t.v-m*t.vl)*e,t.z+=(m*t.v+g*t.vl)*e;let R=Va(t.x,t.z,t.i,this._p=this._p||{});t.i=R.i,t.s=R.s,t.d=R.d,t.ry=R.y,t.tx=R.tx,t.tz=R.tz,t.k=R.k,t.sl=R.sl;let E=Wa(Math.atan2(t.tx,t.tz)-t.h);t.human&&Math.abs(o)<.06&&t.v>10&&!t.air&&!t.dd&&Math.abs(E)<.14&&Je(t.s)!==Je(t.s)&&(t.h+=E*.55*e);for(let T of Lt.ramps){let P=ai(t.s-T.s);if(P<=T.l&&Math.abs(t.d-T.d)<T.w+.9){let k=t.ry+T.h*(P/T.l)**2;if(Math.abs(M-T.d)>T.w&&t.y<k-.6){let U=Math.sign(M-T.d),L=T.d+U*(T.w+.95);this.wall(t,-U,Math.abs(L-t.d),L,E,g,m)}}}let b=dn(t.s,M+(t.d-M),this._e=this._e||{}),w=b.lo+1.15,C=b.hi-1.15;t.d<w?this.wall(t,-1,w-t.d,w,E,g,m):t.d>C&&this.wall(t,1,t.d-C,C,E,g,m),this.obstacles(t,g,m,E,e);let y=xs(t.s,t.d,t.ry);if(t.air){if(t.airT+=e,t.vy-=Ru*e,t.y+=t.vy*e,t.y<=y&&t.y>y-1.1){let T=Math.max(0,-t.vy+t.sl*t.v);t.air=!1,t.y=y,t.vy=0,t.susV-=T*.32;let P=this.prog(t)-t.airS;if(this.emit("land",{c:t.n,x:t.x,y:t.y,z:t.z,p:T,a:t.airT}),t.airT>.55&&!t.hop&&P<200){let k=Math.abs(p)<.3&&t.spin<=0;this.gain(t,t.airT*(k?20:10),Math.round(t.airT*(k?180:80))),t.st.air++,this.emit("jumpok",{c:t.n,n:Math.round(t.airT*(k?180:80)),k:k?1:0})}t.hop=0,T>17&&(t.v*=.93)}else if(t.y<t.ry-6||t.y<t.ry-1.1&&y>t.ry-1&&(t.v*=1-3*e)<0)return this.fall(t),!1}else{let T=t.y+t.vy*e-.5*Ru*e*e;T>y+.035||y<t.y-.45?(t.air=!0,t.airT=0,t.airS=this.prog(t),t.y=Math.max(T,y),t.vy-=Ru*e,t.vy>5&&this.emit("jump",{c:t.n,x:t.x,y:t.y,z:t.z})):(t.vy+=(Be((y-t.y)/e,-30,30)-t.vy)*.5,t.y=y)}let _=t.air?Math.atan2(t.vy,Math.max(12,f))*.75:Math.atan2(t.vy,Math.max(8,f));t.pitch+=(-_-t.pitch)*Math.min(1,e*(t.air?3.2:14)),t.susV+=(-150*t.sus-13*t.susV)*e,t.sus=Be(t.sus+t.susV*e,-.3,.18),t.roll+=(Be((t.yaw*t.v*.003+(t.dd?t.dd*.045:0))*(1.25-.12*n.grip/10+.35*n.mass),-.15,.15)-t.roll)*Math.min(1,e*6.5);let A=t.s-v;if(A<-me/2){if(t.lap++,t.lap>0){let T=this.t-t.lapT;(!t.best||T<t.best)&&(t.best=T)}if(t.lapT=this.t,t.lap>=this.laps&&!t.done){this.rank(),t.done=this.t;let T=t.pos;t.pts+=[1e3,800,650,520,420,340,280,230,190,160,130,100][T-1]||100,this.firstDone||(this.firstDone=this.t),this.emit("fin",{c:t.n})}else t.lap>0&&this.emit("lap",{c:t.n,n:t.lap+1})}else A>me/2&&t.lap--;return!0}fall(t){this.emit("fall",{c:t.n,x:t.x,y:t.ry-3,z:t.z}),t.dead=1.5,t.wrecks++,t.v=0,t.fell=1,t.dd=0,t.dr=0,t.bo=!1,t.nitro=0,t.air=!1}wall(t,e,i,n,r,a,o){let l=-t.tz,u=t.tx,h=a*t.v-o*t.vl,f=o*t.v+a*t.vl,c=(h*l+f*u)*e;t.x-=l*e*i,t.z-=u*e*i,t.d=n,!(c<=0)&&(Math.abs(r)<1.35?(t.h+=r*Math.min(1,.09+c*.012),t.v=Math.max(0,t.v-c*.27),t.vl*=.2):(t.v*=.5,t.vl=0),t.dq*=.3,t.da*=.3,t.x-=l*e*c*.011,t.z-=u*e*c*.011,t.dd&&c>12&&(t.dd=0),c>3&&this.emit("scrape",{c:t.n,x:t.x+l*e*1.1,y:t.y+.5,z:t.z+u*e*1.1,p:c}),c>21&&this.hurt(t,(c-12)*.55,null,.7,"duvar"))}obstacles(t,e,i,n,r){t.hz-=r,t.oil-=r;for(let a of this.solids){if(a.off)continue;let o=oi(t.s,a.s);if(Math.abs(o)>9||t.y>a.y+(a.k==="konteyner"?2.7:1.3))continue;let l=t.d-a.d;if(a.k==="varil"){Math.abs(o)<2.7&&Math.abs(l)<1.75&&(t.v*=.72,this.barrel(a,null));continue}let u=a.w+1.02-Math.abs(l),h=a.l/2+2.15-Math.abs(o);if(u>-1.5&&u<=0&&h>0&&t.v>46&&this.t-(t.nmS||0)>2&&(t.nmS=this.t,this.gain(t,8,40),this.emit("near",{c:t.n,n:40})),u<=0||h<=0)continue;let f=Math.sign(l)||1;if(u<h*.75||u<.7)this.wall(t,-f,u,t.d+f*u,n,e,i);else{let c=Math.sign(o)||-1;t.x+=t.tx*c*h,t.z+=t.tz*c*h;let d=Math.abs(t.v);d>5&&(this.emit("scrape",{c:t.n,x:t.x-t.tx*c*2,y:t.y+.7,z:t.z-t.tz*c*2,p:d}),this.hurt(t,d*.62,null,1.8,"engel")),t.v*=-.28,t.x+=-t.tz*f*.25,t.z+=t.tx*f*.25}}for(let a of this.hz)Math.hypot(t.x-a.x,t.z-a.z)>a.r+.6||t.y>a.y+(a.k==="alev"?3:.5)||(a.k==="yag"?(t.oil<=0&&this.emit("slip",{c:t.n,x:t.x,y:t.y,z:t.z}),t.oil=.35):a.on&&t.hz<=0&&(t.hz=.22,this.hurt(t,8,null,.4,"alev")))}step(t){let e=this.t;if(this.t+=t,e<0){let r=Math.ceil(e),a=Math.ceil(this.t);(r!==a&&a>-3&&a<=0||this.t>=0)&&this.emit(this.t>=0?"go":"beep",{n:-a+0})}let i=this.t>=0;for(let r of this.hz)r.k==="alev"&&(r.on=(this.t+100+r.t)%4.2<2);for(let r of this.solids)r.off&&(r.off=Math.max(0,r.off-t));for(let r of this.cars){if(r.warn=0,r.warnD=999,r.cd-=t,r.ghost>0&&(r.ghost-=t),r.dead>0){if(r.dead-=t,r.v*=1-2*t,r.dead>0)continue;r.dead=0,r.hp=r.fell?Math.max(r.hp,r.spec.hp*.5):r.spec.hp;let a=Lt.alt&&Lt.alt.gap;a&&r.s>a[0]-26&&r.s<a[1]+6&&dn(r.s,r.d).alt&&(r.s=a[1]+7),r.fell=0;let o=dn(r.s,r.d),l=o.alt?Je(r.s):Be(r.d,o.lo+3,o.hi-3),u=Bt(r.s,l);r.x=u.x,r.z=u.z,r.y=xs(r.s,l,u.y),r.ry=u.y,r.h=u.h,r.i=ge(r.s),r.d=l,r.v=25,r.vl=r.vy=r.yaw=r.spin=r.shock=0,r.air=!1,r.ghost=2,this.emit("spawn",{c:r.n,x:r.x,y:r.y,z:r.z})}if(!i){r.i<0&&(Va(r.x,r.z,-1,r),r.ry=r.y);continue}if(r.i<0&&(Va(r.x,r.z,-1,r),r.ry=r.y),(r.bot||r.done||r.away)&&this.bot(r,t),r.nitro=Math.max(0,r.nitro-t),r.shield>0&&(r.shield-=t,r.shield<=0&&(r.shield=0,this.emit("sbreak",{c:r.n,x:r.x,y:r.y,z:r.z,q:1}))),r.shock=Math.max(0,r.shock-t),r.spin=Math.max(0,r.spin-t),!!this.move(r,t)){if(Math.abs(r.v)<2&&this.t>3){if(r.stuck+=t,r.stuck>(r.human&&!r.away?3.5:1.8)){r.stuck=0;let a=dn(r.s,r.d),o=a.alt?Je(r.s):0,l=ai(r.s+9),u=Bt(l,o);r.x=u.x,r.z=u.z,r.h=u.h,r.v=16,r.vl=0,r.ghost=1.5,r.y=xs(l,o,u.y),r.i=ge(l)}}else r.stuck=0;if(r.slots.length&&r.slots[0].t==="gudum"){let a=190,o=-1;for(let l of this.cars){if(l===r||l.dead||l.done||l.ghost>0)continue;let u=oi(l.s,r.s);u>4&&u<a&&Math.abs(l.d-r.d)<9+u*.12&&(a=u,o=l.n)}if(o!==r.lock)r.lock=o,r.lockT=0;else if(o>=0){let l=r.lockT;r.lockT+=t,l<=.5&&r.lockT>.5&&this.emit("lock",{c:r.n,o})}}else r.lock=-1,r.lockT=0;if(!r.done&&r.slots.length<3){for(let a of this.pads)if(a.cd<=0&&Math.abs(a.x-r.x)<3&&Math.abs(a.z-r.z)<3&&Math.abs(a.y-r.y)<2.5&&(a.x-r.x)**2+(a.z-r.z)**2<6.8){r.slots.push({t:a.type,n:a.type==="atis"?3:1}),this.emit("pick",{c:r.n,k:a.type,x:a.x,y:a.y+1.4,z:a.z}),a.cd=2.6,a.type=Ip();break}}r.mineD=99;for(let a of this.mines){let o=oi(a.s,r.s);o>0&&o<60&&Math.abs(a.d-r.d)<3.4&&(r.mineD=Math.min(r.mineD,o))}}}for(let r of this.pads)r.cd>0&&(r.cd-=t);this.contacts(),this.weapons(t),this.rank();let n=this.cars.filter(r=>r.human);!this.over&&this.firstDone&&(n.length&&n.every(r=>r.done)||this.t-this.firstDone>40||this.cars.every(r=>r.done))&&(this.over=!0,this.emit("over",{}))}contacts(){let t=this.cars;for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){let n=t[e],r=t[i];if(n.dead||r.dead)continue;let a=r.x-n.x,o=r.z-n.z,l=a*a+o*o;if(l>400){n.rel[i]=0;continue}let u=Math.sin(n.h),h=Math.cos(n.h),f=a*u+o*h,c=-a*h+o*u,d=i,p=n.rel[d]||0,x=f>0?1:-1;if(p&&p!==x&&this.t>2&&Math.abs(n.y-r.y)<1.5){let N=x<0?n:r,z=N.v-(N===n?r:n).v,W=Math.abs(c);W>2.02&&W<3.9&&z>4.5&&this.t-(N.tch||-9)>.6&&this.t-(N.nm||-9)>.8&&(N.nm=this.t,N.st.nm++,this.gain(N,13,75),this.emit("near",{c:N.n,n:75}))}if(n.rel[d]=x,n.ghost>0||r.ghost>0||l>22||Math.abs(n.y-r.y)>1.5)continue;let g=4.5-Math.abs(f),m=2.02-Math.abs(c);if(g<=0||m<=0)continue;n.tch=r.tch=this.t;let v,M,S;if(m<g*.7){let N=Math.sign(c)||1;v=-h*N,M=u*N,S=m}else{let N=Math.sign(f)||1;v=u*N,M=h*N,S=g}let R=n.spec.mass*(n.bo||n.nitro>0?1.25:1),E=r.spec.mass*(r.bo||r.nitro>0?1.25:1),b=R+E;n.x-=v*S*E/b,n.z-=M*S*E/b,r.x+=v*S*R/b,r.z+=M*S*R/b;let w=N=>[Math.sin(N.h)*N.v-Math.cos(N.h)*N.vl,Math.cos(N.h)*N.v+Math.sin(N.h)*N.vl],C=w(n),y=w(r),_=(C[0]-y[0])*v+(C[1]-y[1])*M;if(_<=0)continue;let A=_*1.3,T=A*E/b,P=A*R/b;this.shove(n,-v,-M,T),this.shove(r,v,M,P);let k=a*.5,U=o*.5,L=U*v-k*M;if(n.yaw=Be(n.yaw+L*T*.05,-2,2),r.yaw=Be(r.yaw+L*P*.05,-2,2),_>2.5&&(this.emit("scrape",{c:n.n,o:r.n,x:(n.x+r.x)/2,y:n.y+.6,z:(n.z+r.z)/2,p:_}),_>11)){let N=C[0]*v+C[1]*M,z=-(y[0]*v+y[1]*M),W=(_-9)*.9;this.hurt(n,W*E/b,z>N?r:null,.7,"carpma"),this.hurt(r,W*R/b,N>=z?n:null,.7,"carpma")}}}weapons(t){this.waves=this.waves.filter(i=>{let n=i.c;i.r+=44*t;for(let r of this.cars){if(i.hit.has(r)||r.dead)continue;let a=r.x-n.x,o=r.z-n.z,l=Math.hypot(a,o);l<i.r&&Math.abs(r.y-n.y)<5&&(i.hit.add(r),this.hurt(r,18,n,1.5,"dalga")&&!r.dead&&(this.shove(r,a/(l||1),o/(l||1),27*(1-l/26)/r.spec.mass),r.spin=.55,r.v*=.86))}this.shots=this.shots.filter(r=>r.own===n||Math.hypot(r.x-n.x,r.z-n.z)>i.r||(this.emit("spark",{x:r.x,y:r.y,z:r.z}),!1));for(let r of this.mines)r.own!==n&&Math.hypot(r.x-n.x,r.z-n.z)<i.r&&(r.life=0);return i.r<18&&!n.dead});let e=this.shots;for(let i of e)if(i.k==="atis")for(let n of e)n.k==="gudum"&&n.own!==i.own&&n.life>0&&Math.hypot(n.x-i.x,n.z-i.z)<3&&(n.life=i.life=0,this.emit("burst",{x:n.x,y:n.y,z:n.z,k:"gudum"}));this.shots=e.filter(i=>{if(i.life-=t,i.life<=0)return!1;if(i.k==="gudum"){let n=i.tgt,r=n&&!n.dead?oi(n.s,i.s)*i.dir:-99,a=0;n&&r>-1.5?(a=r<13?i.vd:Be((n.d-i.d)*3.4,-9,9),n.warn=1,n.warnD=Math.min(n.warnD,Math.abs(r))):n&&(i.tgt=null,i.life=Math.min(i.life,.9),n.dead||(this.emit("dodge",{c:n.n}),this.gain(n,10,100))),i.vd+=Be(a-i.vd,-20*t,20*t),i.d+=i.vd*t,i.s=ai(i.s+i.dir*i.sp*t);let o=dn(i.s,i.d,{}),l=Bt(i.s,i.d);if(i.d<o.lo||i.d>o.hi)return n&&!n.dead&&r>0&&this.emit("dodge",{c:n.n}),this.emit("burst",{x:l.x,y:l.y+1,z:l.z,k:"atis"}),!1;let u=Math.max(xs(i.s,i.d,l.y),l.y)+.9;i.y+=((n&&r<30&&r>-1?n.y+.8:u)-i.y)*Math.min(1,t*9),i.x=l.x,i.z=l.z}else{i.x+=i.vx*t,i.z+=i.vz*t;let n=Va(i.x,i.z,i.i,{}),r=dn(n.s,n.d,{});i.i=n.i,i.s=n.s,i.d=n.d;let a=Math.max(xs(n.s,n.d,n.y),n.y)+.8;if(i.y+=Be(a-i.y,-16*t,40*t),n.d<r.lo||n.d>r.hi)return this.emit("spark",{x:i.x,y:i.y,z:i.z}),!1}for(let n of this.mines)if(n.life>0&&Math.hypot(n.x-i.x,n.z-i.z)<2.4)return this.mine(n),!1;for(let n of this.solids)if(!n.off&&Math.abs(oi(n.s,i.s))<(n.l||2)/2+1&&Math.abs(n.d-i.d)<(n.w||.8)+.35&&i.y<n.y+2.6)return n.k==="varil"?this.barrel(n,i.own):this.emit("burst",{x:i.x,y:i.y,z:i.z,k:i.k}),!1;for(let n of this.cars){if(n.dead||n===i.own)continue;let r=Math.hypot(n.x-i.x,n.z-i.z),a=i.k==="gudum";if(r<(a?2.45:2.35)&&Math.abs(n.y+.8-i.y)<2.4)return this.emit("burst",{x:n.x,y:n.y+1,z:n.z,k:i.k}),this.hurt(n,a?32:12,i.own,a?2:.8,i.k)&&!n.dead&&(a?(n.v*=.5,n.spin=.85,n.yaw+=Math.random()<.5?3:-3):n.v*=.9),!1}return!0}),this.mines=this.mines.filter(i=>{if(i.life<=0)return!1;if(i.life-=t,i.arm-=t,i.arm<=0){for(let n of this.cars)if(!n.dead&&!(n.ghost>0)&&Math.abs(n.y-i.y)<1.6&&Math.hypot(n.x-i.x,n.z-i.z)<2.7)return this.mine(i),!1}return i.life>0}),this.domes=this.domes.filter(i=>{i.life-=t;let n=i.arm;if(i.arm-=t,n>0&&i.arm<=0&&this.emit("bolt",{x:i.x,y:i.y,z:i.z}),i.life<=0)return!1;if(i.arm<=0)for(let r of this.cars)!r.dead&&r!==i.own&&!i.hit.has(r)&&Math.abs(r.y-i.y)<4&&Math.hypot(r.x-i.x,r.z-i.z)<4.6&&(i.hit.add(r),this.emit("zap",{c:r.n,x:r.x,y:r.y+1,z:r.z}),this.hurt(r,13,i.own,1.2,"simsek")&&(r.shock=1.5));return!0})}mine(t){t.gone||(t.gone=1,t.life=0,this.emit("burst",{x:t.x,y:t.y+.6,z:t.z,k:"mayin"}),this.blast(t.x,t.y,t.z,5.4,30,t.own,"mayin",9))}view(){return this}},ni=s=>Math.round(s*100)/100,Dp=(s,t,e)=>({p:s.pos,l:Math.min(t,Math.max(1,s.lap+1)),hp:Math.round(100*s.hp/s.spec.hp),b:Math.round(s.boost),wd:s.warn?Math.round(s.warnD):0,mi:s.mineD<45?Math.round(s.mineD):0,k:s.lock,kt:Math.round(s.lockT*10)/10,pt:s.pts,s:s.slots.map(i=>i.t+i.n),w:s.warn?1:0,d:s.dead>0?1:0,f:s.done?1:0,dn:s.done?Math.round(s.done*10)/10:0,v:Math.round(Math.abs(s.v)*3.6),n:e});function kp(s){return[ni(s.t),s.cars.map(t=>[ni(t.x),ni(t.y),ni(t.z),Math.round(t.h*1e3)/1e3,ni(t.v),ni(t.pitch),ni(t.roll),ni(t.in.st),Math.round(t.hp),(t.nitro>0?1:0)|(t.shield>0?2:0)|(t.shock>0?4:0)|(t.dead>0?8:0)|(t.ghost>0?16:0)|(t.drift>.3?32:0)|(t.in.b&&!t.dd?64:0)|(t.done?128:0)|(t.bo?256:0)|(t.air?512:0)|(t.in.g?1024:0),t.pos,t.lap,ni(t.s),ni(t.vl),ni(t.sus),ni(t.ry)]),s.shots.map(t=>[t.id,t.k==="gudum"?0:1,ni(t.x),ni(t.y),ni(t.z)]),s.mines.map(t=>[t.id,ni(t.x),ni(t.y),ni(t.z)]),s.domes.map(t=>[t.id,ni(t.x),ni(t.y),ni(t.z),t.arm>0?1:0]),s.pads.map(t=>t.cd>0?"-":Zs.indexOf(t.type)).join(""),s.solids.map(t=>t.off?1:0).join(""),s.hz.map(t=>t.on?1:0).join("")]}var cc=class{constructor(t,e){bs(e|0),this.b=[],this.pads=Lp(),this.solids=Lt.solids.map(i=>{let n=Bt(i.s,i.d);return{...i,x:n.x,y:n.y,z:n.z,h:n.h,off:0}}),this.hz=Lt.hazards.map(i=>{let n=Bt(i.s,i.d);return{...i,x:n.x,y:n.y,z:n.z,on:!0}}),this.cars=t.map(i=>({...i,in:{st:0,b:0},x:0,y:0,z:0,ry:0,h:0,v:0,vl:0,sus:0,pitch:0,roll:0,hp:100,s:0,pos:1,lap:0,lock:-1,lockT:0})),this.off=null,this.jit=.02,this.iv=.033,this.shots=[],this.mines=[],this.domes=[]}push(t,e){let i=this.b;if(i.length&&t[0]<=i[i.length-1][0])return;let n=e/1e3-t[0];if((this.off===null||Math.abs(n-this.off)>.6)&&(this.off=n,i.length)){let r=i[i.length-1];i.length=0,i.push(r)}this.off=Math.min(n,this.off+8e-4),this.jit+=(n-this.off-this.jit)*.06,i.length&&(this.iv+=(Math.min(.3,t[0]-i[i.length-1][0])-this.iv)*.1),i.push(t),i.length>20&&i.shift()}sample(t){let e=this.b;if(!e.length)return null;let i=t/1e3-this.off-Be(.012+this.iv+this.jit*1.6,.05,.5),n=e.length-1;for(;n>0&&e[n][0]>i;)n--;let r=e[n],a=e[Math.min(n+1,e.length-1)],o=a===r?0:Be((i-r[0])/(a[0]-r[0]),0,1),l=a===r?Be(i-r[0],0,.14):0;this.cars.forEach((h,f)=>{let c=r[1][f],d=a[1][f],p=Math.abs(c[0]-d[0])+Math.abs(c[2]-d[2])>25?1:o,x=m=>c[m]+(d[m]-c[m])*p;h.h=c[3]+Wa(d[3]-c[3])*p,h.v=x(4),h.vl=x(13),h.x=x(0)+(Math.sin(h.h)*h.v-Math.cos(h.h)*h.vl)*l,h.y=x(1),h.z=x(2)+(Math.cos(h.h)*h.v+Math.sin(h.h)*h.vl)*l,h.pitch=x(5),h.roll=x(6),h.in.st=x(7),h.hp=d[8];let g=d[9];h.nitro=g&1,h.shield=g&2,h.shock=g&4,h.dead=g&8,h.ghost=g&16,h.drift=g&32?1:0,h.in.b=g&64?1:0,h.in.g=g&1024?1:0,h.done=g&128,h.bo=!!(g&256),h.air=!!(g&512),h.pos=d[10],h.lap=d[11],h.s=d[12],h.sus=x(14),h.ry=x(15)});let u=h=>a[h].map(f=>[f,r[h].find(c=>c[0]===f[0])||f]);return this.shots=u(2).map(([h,f])=>({id:h[0],k:h[1]?"atis":"gudum",x:f[2]+(h[2]-f[2])*o,y:f[3]+(h[3]-f[3])*o,z:f[4]+(h[4]-f[4])*o})),this.mines=a[3].map(h=>({x:h[1],y:h[2],z:h[3]})),this.domes=a[4].map(h=>({x:h[1],y:h[2],z:h[3],arm:h[4]})),[...a[5]].forEach((h,f)=>{let c=this.pads[f];c&&(c.cd=h==="-"?1:0,h!=="-"&&(c.type=Zs[+h]))}),[...a[6]].forEach((h,f)=>this.solids[f].off=+h),[...a[7]].forEach((h,f)=>this.hz[f].on=h==="1"),this.t=i,this}};var Gr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var tn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},E1=new qn(-1,1,1,-1,0,1),Cu=class extends ke{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},R1=new Cu,vs=class{constructor(t){this._mesh=new ne(R1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,E1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var uc=class extends tn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Js.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new vs(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xa=class extends tn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},fc=class extends tn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var dc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new qt);this._width=i.width,this._height=i.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uc(Gr),this.copyPass.material.blending=Xn,this.timer=new Ea}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Xa!==void 0&&(a instanceof Xa?i=!0:a instanceof fc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new qt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Np={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Vr=class s extends tn{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new qt(t.x,t.y):new qt(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,a,{type:ei,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new je(r,a,{type:ei,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let c=new je(r,a,{type:ei,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+h,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),a=Math.round(a/2)}let o=Np;this.highPassUniforms=Js.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new qt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Js.clone(Gr.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:Gr.vertexShader,fragmentShader:Gr.fragmentShader,premultipliedAlpha:!0,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new ti,this._fsQuad=new vs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new qt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,u=o+l;n.push((a*o+(a+1)*l)/u),r.push(u)}return new we({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new qt(.5,.5)},direction:{value:new qt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Vr.BlurDirectionX=new qt(1,0);Vr.BlurDirectionY=new qt(0,1);function jn(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ke;l.morphTargetsRelative=o;let u=0;for(let h=0;h<s.length;++h){let f=s[h],c=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,p,h),u+=p}}if(e){let h=0,f=[];for(let c=0;c<s.length;++c){let d=s[c].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=s[c].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Fp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let c=0;c<f;++c){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][c]);let p=Fp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Fp(s){let t,e,i,n=-1,r=0;for(let u=0;u<s.length;++u){let h=s[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Oi:h.gpuType;if(n===-1&&(n=f),n!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ve(a,e,i),l=0;for(let u=0;u<s.length;++u){let h=s[u];if(h.isInterleavedBufferAttribute){let f=l/e;for(let c=0,d=h.count;c<d;c++)for(let p=0;p<e;p++){let x=h.getComponent(c,p);o.setComponent(c+f,p,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var C1=new Float64Array(1),tw=new Int32Array(C1.buffer);var Pu=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(e)?o(t):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),M=0;M<m.length;++M){var S=m.charCodeAt(M);v[M]=S>96?S-97:S>64?S-39:S+4}for(var R=0,M=0;M<m.length;++M)v[R++]=v[M]<60?i[v[M]]:(v[M]-60)*64+v[++M];return v.buffer.slice(0,R)}function l(m,v,M,S,R,E,b){var w=m.exports.sbrk,C=S+3&-4,y=w(C*R),_=w(E.length),A=new Uint8Array(m.exports.memory.buffer);A.set(E,_);var T=v(y,S,R,_,E.length);if(T==0&&b&&b(y,C,R),M.set(A.subarray(y,y+S*R)),w(y-w(0)),T!=0)throw new Error("Malformed buffer data: "+T)}var u={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],c=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(M){var S=M.data;v.pending-=S.count,v.requests[S.id][S.action](S.value),delete v.requests[S.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),M=new Blob([v],{type:"text/javascript"}),S=URL.createObjectURL(M),R=f.length;R<m;++R)f[R]=d(S);for(var R=m;R<f.length;++R)f[R].object.postMessage({});f.length=m,URL.revokeObjectURL(S)}function x(m,v,M,S,R){for(var E=f[0],b=1;b<f.length;++b)f[b].pending<E.pending&&(E=f[b]);return new Promise(function(w,C){var y=new Uint8Array(M),_=++c;E.pending+=m,E.requests[_]={resolve:w,reject:C},E.object.postMessage({id:_,count:m,size:v,source:y,mode:S,filter:R},[y.buffer])})}function g(m){var v=m.data;self.ready.then(function(M){if(!v.id)return self.close();try{var S=new Uint8Array(v.count*v.size);l(M,M.exports[v.mode],S,v.count,v.size,v.source,M.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:S},[S.buffer])}catch(R){self.postMessage({id:v.id,count:v.count,action:"reject",value:R})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,M,S,R){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,M,S,r.exports[u[R]])},decodeIndexBuffer:function(m,v,M,S){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,M,S)},decodeIndexSequence:function(m,v,M,S){l(r,r.exports.meshopt_decodeIndexSequence,m,v,M,S)},decodeGltfBuffer:function(m,v,M,S,R,E){l(r,r.exports[h[R]],m,v,M,S,r.exports[u[E]])},decodeGltfBufferAsync:function(m,v,M,S,R){return f.length>0?x(m,v,M,h[S],u[R]):a.then(function(){var E=new Uint8Array(m*v);return l(r,r.exports[h[S]],E,m,v,M,r.exports[u[R]]),E})}}})();var Lu="v/",Jn={},Iu=s=>Jn[s]=Jn[s]||fetch(Lu+s).then(t=>{if(!t.ok)throw Error(s+" "+t.status);return t.arrayBuffer()}),Pe={tex:{},car:null},Up=s=>Pu.ready.then(()=>{let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,t))),i=8+t+(4-(8+t)%4)%4,n=Pu,r=a=>new Uint8Array(s,i+a[0],a[1]);Pe.car=Pe.car||{meta:e.meta,m:e.meta.map(()=>({}))};for(let a of e.L){let o=new Int16Array(a.v*4),l=new Int8Array(a.v*4),u=new Uint8Array(a.v*4),h=a.v>65535?new Uint32Array(a.i):new Uint16Array(a.i),f=m=>new Uint8Array(m.buffer);n.decodeVertexBuffer(f(o),a.v,8,r(a.p)),n.decodeVertexBuffer(f(l),a.v,4,r(a.n)),n.decodeVertexBuffer(u,a.v,4,r(a.c)),n.decodeIndexBuffer(f(h),a.i,a.v>65535?4:2,r(a.x));let c=new Float32Array(a.v*3),d=new Float32Array(a.v*3),p=new Float32Array(a.v*4),x=new Uint8Array(a.v*4);for(let m=0;m<a.v;m++){for(let v=0;v<3;v++)c[m*3+v]=o[m*4+v]/1e4,d[m*3+v]=l[m*4+v]/127,p[m*4+v]=(u[m*4+v]/255)**2;p[m*4+3]=u[m*4+3]/255,x[m*4]=l[m*4+3]*2,x[m*4+1]=u[m*4+3]}let g=Pe.car.m[a.m];(g[a.g]=g[a.g]||[])[a.l]={p:c,n:d,c:p,r:x,i:h}}return Pe.car}),mc=(s=!0)=>{let t=Jn.car_=Jn.car_||Iu("araclar.bin").then(Up);return s?Jn.car0=Jn.car0||t.then(()=>Iu("araclar0.bin")).then(Up):t},zp=()=>Iu("ses.bin"),P1=["asfalt","beton","c0","c1","c2","c3","c4","c5","dukkan","cim","kaya"],I1=["asfalt_n","c0_n","c1_n","c2_n","c3_n","c4_n","c5_n","c0_o","c1_o","c2_o","c3_o","c4_o","c5_o","dukkan_o","dukkan_n","kaya_n"];function Bp(s,t){let e=[...P1.map(r=>[r,"jpg",1]),["yaprak","png",1],["palmiye","png",1],["patlama","jpg",0],...s==="dusuk"?[]:I1.filter(r=>s==="yuksek"||!/_n$/.test(r)).map(r=>[r,"jpg",0])].filter(r=>!Pe.tex[r[0]]),i=0,n=new Hs;return Promise.all([mc(s!=="dusuk"),...e.map(([r,a,o])=>new Promise((l,u)=>n.load(Lu+r+"."+a,h=>{h.wrapS=h.wrapT=On,h.colorSpace=o?gi:Ki,h.anisotropy=s==="dusuk"?2:s==="orta"?4:8,Pe.tex[r]=h,t&&t(++i/e.length),l()},void 0,()=>u(Error(r)))))])}var pc={f:null},Du=s=>Jn["h/"+s]=Jn["h/"+s]||new Promise((t,e)=>{let i=new XMLHttpRequest;i.open("GET",Lu+"h/"+s+".bin?s=1"),i.responseType="arraybuffer",i.onprogress=n=>{pc.f&&n.lengthComputable&&pc.f(s,n.loaded/n.total)},i.onload=()=>i.status===200||i.status===0&&i.response?t(i.response):e(Error(s+" "+i.status)),i.onerror=()=>e(Error(s)),i.send()}).catch(t=>{throw delete Jn["h/"+s],t});var bc=7,Ft=()=>(bc=(bc*1664525+1013904223)%4294967296,bc/4294967296),mt=(s,t)=>s+Ft()*(t-s),Pn=(s,t,e)=>(e=(e-s)/(t-s),e=e<0?0:e>1?1:e,e*e*(3-2*e)),ji=(s,t,e)=>{let i=document.createElement("canvas");return i.width=s,i.height=t,e(i.getContext("2d"),s,t),i},en=(s,t={})=>{let e=new hn(s);return e.colorSpace=gi,t.rep&&(e.wrapS=e.wrapT=On),e.anisotropy=t.an||8,e},Zn=(s,t,e,i,n)=>{let r=new ke;return r.setAttribute("position",new oe(s,3)),t&&r.setAttribute("uv",new oe(t,2)),e&&r.setAttribute("color",new oe(e,3)),n&&r.setAttribute("normal",new oe(n,3)),i&&r.setIndex(i),r},$s={neon:{fog:"#b79a86",fd:.00165,sun:[[-.78,.3,-.55],"#ffc58c",4.3],hemi:["#8fa3c4","#8a7462",1],sky:{z:[.1,.19,.38],h:[.86,.6,.4],g:[.17,.145,.125],cl:.46,cs:1.5,cc:[1,.78,.6]},env:1.35,wet:.12,lamp:1,exp:1,bloom:.16,road:"#ffffff",night:.55,sat:.94},sahil:{fog:"#b4c9d8",fd:9e-4,sun:[[-.62,.72,-.42],"#fff0dc",4.6],hemi:["#a9c6e8","#8a7c62",.7],sky:{z:[.055,.17,.43],h:[.6,.74,.86],g:[.22,.2,.16],cl:.42,cs:1.15,cc:[1,.98,.95]},env:.95,wet:0,lamp:0,exp:.7,bloom:.1,road:"#fbf6ee",night:0,sat:.97},sanayi:{fog:"#a3a9aa",fd:.0024,sun:[[.55,.55,.36],"#fff1df",1.9],hemi:["#b9c2c8","#6f6a62",.95],sky:{z:[.3,.34,.38],h:[.66,.67,.66],g:[.2,.19,.175],cl:.66,cs:.8,cc:[.95,.95,.96]},env:.95,wet:.85,lamp:.6,exp:.78,bloom:.13,road:"#f2f1ee",night:.35,sat:.86}},$n=(s,t)=>{let e=Vi[s],i=Ce[s];return e===e&&Math.sign(e)===t?Math.max(i,Math.abs(e)+Lt.alt.w):i},gc=s=>{let t=Vi[s];return t===t&&Math.abs(t)-Lt.alt.w>Ce[s]};function In(s,t=0,e=re,i=20,n,r){let a=[],o=[],l=[],u=[],h=typeof s=="function"?s:()=>s,f=h(t%re).length;for(let d=t;d<=e;d++){let p=d%re,x=d*Se;for(let[g,m,v]of h(p))a.push(Ue[p]-vi[p]*g,Gi[p]+m,ze[p]+xi[p]*g),o.push(v||0,x/i),r&&u.push(r(p))}for(let d=0;d<e-t;d++)if(!(n&&!(n((d+t)%re)&&n((d+t+1)%re))))for(let p=0;p<f-1;p++){let x=d*f+p,g=x+f;l.push(x,x+1,g,x+1,g+1,g)}let c=Zn(a,o,null,l);return r&&c.setAttribute("hw",new oe(u,1)),c.computeVertexNormals(),c}var L1=`varying vec2 vUv;uniform vec3 sd,sc,z0,h0,g0,cc;uniform float cl,cs;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<7;i++){s+=a*ns(p);p=m*p*2.03+7.1;a*=.5;}return s;}
float dn(vec2 p){float c=fb(p+fb(p*1.7)*.35);return smoothstep(1.-cl-.12,1.-cl+.26,c);}
void main(){float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.14159265;vec3 n=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));float y=max(n.y,0.),d=max(dot(n,sd),0.);
 vec3 c=mix(h0,z0,1.-exp(-y*4.2));c=mix(c,z0*.82,smoothstep(.35,1.,y));float lo=pow(1.-y,7.);c+=sc*(pow(d,5.)*.10*lo+pow(d,24.)*.13+pow(d,220.)*.55);
 if(n.y>.004){vec2 p=n.xz/(n.y+.10)*.62*cs+3.7;float a=dn(p);if(a>.002){vec2 l=normalize(sd.xz+1e-4)*.085;float s=dn(p+l)*.6+dn(p+l*2.3)*.4;float li=exp(-s*1.6);vec3 q=mix(z0*1.1+h0*.38,cc*(.62+.5*sc/max(sc.x,.01)),li);q+=sc*pow(d,10.)*.25*(1.-a);q=mix(q,c,exp(-y*9.)*.75);c=mix(c,q,a*smoothstep(.0,.09,n.y)*.93);}}
 if(n.y<0.)c=mix(h0*.72,g0,smoothstep(0.,-.12,n.y));gl_FragColor=vec4(c,1.);}`;function Fu(s,t,e=3072){let i=t.sky,n=new q(...t.sun[0]).normalize(),r=new It(t.sun[1]).multiplyScalar(t.sun[2]*.55),a=d=>new q(...d),o=new we({uniforms:{sd:{value:n},sc:{value:new q(r.r,r.g,r.b)},z0:{value:a(i.z)},h0:{value:a(i.h)},g0:{value:a(i.g)},cc:{value:a(i.cc)},cl:{value:i.cl},cs:{value:i.cs}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:L1,depthTest:!1,depthWrite:!1}),l=new je(e,e/2,{type:ei,minFilter:ui,magFilter:ui,depthBuffer:!1});l.texture.wrapS=On;let u=new ne(new He(2,2),o),h=new Gn;h.add(u),u.frustumCulled=!1;let f=s.getRenderTarget(),c=s.toneMapping;return s.toneMapping=Yi,s.setRenderTarget(l),s.render(h,new qn(-1,1,1,-1,0,1)),s.setRenderTarget(f),s.toneMapping=c,o.dispose(),u.geometry.dispose(),l}var Op=s=>{let t=new ne(new An(1500,40,20),new we({side:Mi,depthWrite:!1,uniforms:{t:{value:s}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D t;void main(){vec3 n=normalize(v);gl_FragColor=vec4(textureLod(t,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5),0.).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return t.renderOrder=-10,t};function Uu(s,t,e){let i=new Gn;if(i.add(Op(t.texture)),e)for(let[o,l,u,h,f]of[[0,60,0,60,26],[60,30,20,10,50],[-60,30,-20,10,50]]){let c=new ne(new He(h,f),new ti({color:new It(5,5,5),side:ye}));c.position.set(o,l,u),c.lookAt(0,0,0),i.add(c)}let n=new Ur(s),r=s.toneMapping;s.toneMapping=Yi;let a=n.fromScene(i,0,.1,2e3);return s.toneMapping=r,n.dispose(),a}function D1(s,t){let e=s!=="dusuk",i=s==="yuksek",n=Pe.tex,r=o=>{let l={};return o.map&&(l.map=o.map),l.color=o.color||"#ffffff",o.vc&&(l.vertexColors=!0),o.side&&(l.side=o.side),o.at&&(l.alphaTest=o.at),e?(l.roughness=o.r===void 0?.9:o.r,l.metalness=o.m||0,o.n&&i&&(l.normalMap=o.n,l.normalScale=new qt(o.ns||1,o.ns||1)),o.o&&(l.roughnessMap=l.metalnessMap=o.o,l.roughness=l.metalness=1),new _i(l)):new zi(l)};return{S:r,facade:o=>{let l=r({map:n[o],n:i?n[o+"_n"]:null,o:n[o+"_o"],vc:1});return e&&(l.envMapIntensity=1.15,l.onBeforeCompile=u=>{u.uniforms.uL={value:t.night},u.fragmentShader=`uniform float uL;
`+u.fragmentShader.replace("#include <emissivemap_fragment>","{float e=texture2D(roughnessMap,vRoughnessMapUv).r;vec2 c=floor(vRoughnessMapUv*8.);float r=fract(sin(dot(c,vec2(12.9,78.2)))*4375.5);totalEmissiveRadiance+="+(o==="dukkan"?"e*diffuseColor.rgb*(.25+uL*2.6)":"e*uL*(.3+.7*r)*step(.45,r)*mix(vec3(1.,.66,.34),vec3(1.,.86,.66),fract(r*7.))*.8")+";}").replace("uniform float uL;","uniform float uL;")},l.customProgramCacheKey=()=>"cephe"+t.night+(o==="dukkan")),l},std:e,hi:i}}function k1(s,t,e){let i=s.S({map:Pe.tex.asfalt,n:s.std?Pe.tex.asfalt_n:null,ns:.55,r:.92,color:t.road});return s.std&&(i.envMapIntensity=1),i.onBeforeCompile=n=>{n.uniforms.uW={value:s.std?t.wet:0},n.uniforms.uS={value:Lt.theme==="sahil"?0:1},n.uniforms.uZ={value:Lt.theme==="neon"?1:0},n.vertexShader=`attribute float hw;varying float vW;varying vec2 vQ;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW=hw;vQ=uv;`),n.fragmentShader=`varying float vW;varying vec2 vQ;uniform float uW,uS,uZ;float pud=0.;float vh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
`+n.fragmentShader.replace("#include <map_fragment>",`vec2 q=vQ;vec3 a1=texture2D(map,q/4.1).rgb;vec3 a2=texture2D(map,vec2(q.y,q.x)/29.+.37).rgb;vec3 a3=texture2D(map,q/11.3+.13).rgb;float mac=clamp((a2.r/.045-1.)*2.4,-1.4,1.4);vec3 col=a1*2.35*(1.+mac*.16+(a3.r/.045-1.)*.5);
   float ad=abs(q.x),lane=vW*2./3.,lx=abs(mod(q.x+vW,lane)-lane*.5);float tr=exp(-pow((lx-.82)/.3,2.));col*=1.-.2*tr;
   float pt=step(.86,fract(sin(floor(q.y/9.)*17.3+floor((q.x+vW)/lane)*5.1)*43.7));col*=1.-.2*pt*step(.3,lx/lane*2.);
   float dash=smoothstep(.085,.06,abs(ad-lane*.5))*step(fract(q.y/11.),.36);float ed=smoothstep(.095,.07,abs(ad-(vW-.62)));float wr=smoothstep(.05,.6,.66+mac*.22+(a1.r/.045-1.)*.7);float ln=max(dash,ed)*wr;col=mix(col,vec3(.56,.55,.51),ln*.86);
   if(uS>.5){float zc=abs(mod(q.y,208.)-104.),z=step(zc,2.1)*step(fract(q.x/1.15),.52)*step(ad,vW-1.)*smoothstep(.1,.5,.7+mac*.25+(a1.r/.045-1.)*.8);col=mix(col,vec3(.6,.59,.55),z*.8*uZ);
    vec2 mc=vec2(mod(q.x+vW,lane)-lane*.5,mod(q.y,46.)-23.-9.*sin(floor(q.y/46.)*7.+floor((q.x+vW)/lane)*3.));float mr=length(mc),mk=step(.55,fract(sin(floor(q.y/46.)*3.7+floor((q.x+vW)/lane)*9.1)*51.3));float rg=smoothstep(.41,.38,mr)*mk;col=mix(col,vec3(.05,.05,.052)*(.8+.7*step(.5,fract((mc.x+mc.y)*7.))*step(.5,fract((mc.x-mc.y)*7.))),rg*.85);col*=1.-.55*smoothstep(.05,0.,abs(mr-.42))*mk;}
   float pn=vn(q*vec2(.3,.085))*.62+vn(q*vec2(.9,.3)+9.)*.28+tr*.1+(a1.r/.045-1.)*.05;pud=smoothstep(.98-uW*.36,1.03-uW*.33,pn)*step(.5,uW);col*=mix(1.,.55,max(pud,uW*.55));diffuseColor.rgb*=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.94,.7,uW)-tr*.07,.04,pud);roughnessFactor=mix(roughnessFactor,.6,ln*.5*(1.-pud));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(mix(normal,nonPerturbedNormal,pud*.97));`)},i.customProgramCacheKey=()=>"yol"+e,i}function Gp(s,t){bc=7,ys.length=0;let e=new hi,i=$s[Lt.theme],n=Lt.theme==="neon",r=Lt.theme==="sahil",a=Lt.theme==="sanayi",o=[],l=[],u=[],h=[],f=D1(s,i),{S:c,std:d}=f,p=Pe.tex,x=(B,$,X=3)=>{if(!B.length)return;let V=B.length>1?jn(B.map(ot=>ot.index?ot.toNonIndexed():ot)):B[0],it=new ne(V,$);return it.castShadow=!!(X&1)&&s!=="orta",it.receiveShadow=!!(X&2),e.add(it),it},g=(B,$,X,V,it,ot,ut,tt,j)=>{let at=new $e($,X,V);if(j){let Tt=at.attributes.uv,zt=at.attributes.position,Gt=at.attributes.normal;for(let jt=0;jt<Tt.count;jt++){let ee=Math.abs(Gt.getX(jt))>.5?zt.getZ(jt):zt.getX(jt),G=Math.abs(Gt.getY(jt))>.5?zt.getZ(jt):zt.getY(jt);Tt.setXY(jt,ee/j,G/j)}}return tt&&at.rotateY(tt),at.translate(it,ot,ut),B.push(at),at},m=B=>$n(ge(B),1),v=B=>$n(ge(B),-1),M=(B,$)=>$>0?m(B):-v(B),S=Op(t.texture);e.add(S);let b=[In(B=>{let $=Ce[B]+.25;return[-1,-.5,0,.5,1].map(X=>[X*$,0,X*$])},0,re,1,null,B=>Ce[B])],w=k1(f,i,s);if(Lt.alt){let B=Lt.alt,$=Math.ceil(B.a/Se),X=Math.floor(B.b/Se),V=B.gap,it=ot=>!V||ot*Se<V[0]||ot*Se>V[1];if(b.push(In(ot=>{let ut=Vi[ot]||0,tt=B.w+.25;return[[ut-tt,-.03,-tt],[ut,-.03,0],[ut+tt,-.03,tt]]},$,X,1,it,()=>B.w)),V){let ot=[];for(let ut of V){let tt=Bt(ut,Je(ut));g(ot,B.w*2,1.6,1,tt.x,tt.y-.85,tt.z,tt.h,4)}x(ot,c({map:p.beton,color:"#8d8478"}))}}{let B=new ne(jn(b),w);B.receiveShadow=!0,e.add(B)}let C=[];for(let B of[1,-1])C.push(In($=>[[B>0?Ce[$]-.62:-Ce[$]-.05,.012,0],[B>0?Ce[$]+.05:-Ce[$]+.62,.05,1]].map((X,V)=>B>0?X:[X[0],V?.012:.05,X[2]]),0,re,3.2,$=>Math.abs(Ye[$])>.0085&&!(gc($)||Vi[$]===Vi[$]&&Math.abs(Vi[$])>3)));x(C,c({map:en(ji(32,64,B=>{B.fillStyle="#a52a22",B.fillRect(0,0,32,32),B.fillStyle="#d6d2c8",B.fillRect(0,32,32,32),B.globalAlpha=.16;for(let $=0;$<90;$++)B.fillStyle=Ft()<.7?"#111":"#fff",B.fillRect(Ft()*32,Ft()*64,mt(1,7),1.4)}),{rep:1}),r:.8}),2);let y=[],_=[],A=[],T=(B,$,X,V)=>{let it=ot=>ut=>ot.map(([tt,j,at])=>[B(ut)+$*tt,j,at]).sort((tt,j)=>tt[0]-j[0]);r?(_.push(In(it([[.32,.42,0],[.25,.5,.1],[.33,.58,.2],[.25,.68,.3],[.32,.76,.4]]),0,re,4,X)),y.push(In(it([[.1,-.02,0],[.18,.12,.06],[.62,.12,.2],[.66,-1.2,.6]]),0,re,4,X))):(y.push(In(it([[.2,0,0],[.36,.26,.08],[.44,.92,.25],[.66,.92,.31]]),0,re,4,X)),y.push(In(it([[.66,.92,.31],[.95,-1.4,.9]]),0,re,4,X)))};if(T(B=>$n(B,1),1),T(B=>-$n(B,-1),-1),Lt.alt){let B=Math.sign(Lt.alt.o);T($=>B*Ce[$],B,gc),T($=>Vi[$]===Vi[$]?Vi[$]-B*Lt.alt.w:0,-B,gc)}if(x(y,c({map:p.beton,color:a?"#a9a59a":"#c9c2b4",side:ye,r:.9})),r){x(_,c({color:"#b9bec2",r:.38,m:.75,side:ye}));for(let B=2;B<me;B+=4)for(let $ of[1,-1]){let X=Bt(B,M(B,$)+$*.42);g(A,.09,.85,.12,X.x,X.y+.35,X.z,X.h)}x(A,c({color:"#8b8f92",r:.5,m:.6}))}let P=[["VOLTAJ","#12161c","#e9ecef"],["LODOS TIRES","#c8a21a","#15161a"],["MARTI OIL","#e8e6df","#a8281e"],["KIVILCIM","#1d3d63","#f0f2f4"],["BOZKIR MOTOR","#7d1f1a","#f3efe6"],["ANKA F\u0130LO","#24483a","#e8eee6"],["POYRAZ","#e6e8ea","#1c3f77"],["GECE FM","#2a2a2f","#e4b23c"]],k=en(ji(1024,512,B=>P.forEach(([$,X,V],it)=>{let ot=it%2*512,ut=(it>>1)*128;B.fillStyle=X,B.fillRect(ot,ut,512,128),B.fillStyle=V,B.textAlign="center",B.textBaseline="middle";let tt=82;do B.font=`700 ${tt}px "Barlow Condensed","Arial Narrow",sans-serif`,tt-=4;while(B.measureText($).width>440);B.fillText($,ot+256,ut+68),B.globalAlpha=.1;for(let j=0;j<60;j++)B.fillStyle=Ft()<.5?"#000":"#fff",B.fillRect(ot+Ft()*512,ut+Ft()*128,mt(2,40),mt(1,3));B.globalAlpha=1}))),U=[],L=Lt.tunnel||[-99,-99],N=B=>B>L[0]-14&&B<L[1]+14,z=0,W=(B,$)=>{let X=B.attributes.uv;for(let V=0;V<X.count;V++)X.setXY(V,$%2*.5+X.getX(V)*.5,1-(($>>1)+1)*.25+X.getY(V)*.25);return B};for(let B=0;B<me;B+=5){let $=Ye[ge(B)],X=B<60||B>me-70;if(!(Math.abs($)>.009||X)||N(B)||r&&!X&&Math.abs($)<.013)continue;let V=$>0?-1:1,it=M(B+2.5,V)+V*.42,ot=Bt(B+.15,M(B,V)+V*.42),ut=Bt(B+4.85,M(B+5,V)+V*.42),tt=r?.8:.94,j=.92,at=Math.floor(B/5)%8,Tt=V>0?[0,2,1,1,2,3]:[0,1,2,1,3,2],zt=V>0?[1,0,0,0,1,1,0,1]:[0,0,1,0,0,1,1,1],Gt=Zn([ot.x,ot.y+tt,ot.z,ut.x,ut.y+tt,ut.z,ot.x,ot.y+tt+j,ot.z,ut.x,ut.y+tt+j,ut.z],zt,null,Tt);Gt.computeVertexNormals(),U.push(W(Gt,at))}if(U.length&&x(U,c({map:k,r:.6,side:ye})),!r){let B=[],$=[],X=ut=>{let tt=ut*Se;return Math.floor(tt/210)%3!==1&&!N(tt)&&Math.abs(Ye[ut])<.0135};for(let ut of[1,-1]){B.push(In(tt=>[[M(tt*Se,ut)+ut*.6,.9,0],[M(tt*Se,ut)+ut*.6,3.1,2.2]].sort((j,at)=>j[2]-at[2]),0,re,1,X));for(let tt=0;tt<me;tt+=4)if(X(ge(tt))){let j=Bt(tt,M(tt,ut)+ut*.64);g($,.07,2.4,.07,j.x,j.y+2,j.z,j.h)}}let V=en(ji(64,64,ut=>{ut.clearRect(0,0,64,64),ut.strokeStyle="#aab0b2",ut.lineWidth=4,ut.beginPath(),ut.moveTo(0,0),ut.lineTo(64,64),ut.moveTo(64,0),ut.lineTo(0,64),ut.stroke()}),{rep:1});V.repeat.set(5,5);let it=new zi({map:V,transparent:!0,opacity:.6,side:ye,depthWrite:!1,color:"#8d9294"}),ot=x(B,it,0);ot&&(ot.renderOrder=3),x($,c({color:"#7d8284",r:.5,m:.5}),1)}let nt=(B,$)=>{let X=1e18,V=0;for(let it=0;it<re;it+=3){let ot=(Ue[it]-B)**2+(ze[it]-$)**2;ot<X&&(X=ot,V=it)}return[V,-(B-Ue[V])*vi[V]+($-ze[V])*xi[V]]},ct=(B,$)=>{let X=(at,Tt)=>{let zt=Math.sin(at*127.1+Tt*311.7)*43758.5;return zt-Math.floor(zt)},V=Math.floor(B),it=Math.floor($),ot=B-V,ut=$-it,tt=ot*ot*(3-2*ot),j=ut*ut*(3-2*ut);return(X(V,it)*(1-tt)+X(V+1,it)*tt)*(1-j)+(X(V,it+1)*(1-tt)+X(V+1,it+1)*tt)*j},dt=Lt.alt&&Lt.alt.gap,K=r?(B,$)=>{let[X,V]=nt(B,$),it=X*Se,ot=ii(B,$),ut=V>0,tt=Gi[X]-.55-.5*Pn(2,8,ot);ut?tt+=Pn(9,95,ot)*(15+46*ct(B/85+3,$/85)+14*ct(B/28,$/28)+5*ct(B/11,$/11)):tt+=(-Gi[X]-8.4)*Pn(8,42,ot)+Pn(5,20,ot)*ct(B/20,$/20)*2.4;let j=0;for(let at of Lt.bridges){let Tt=(at[0]+at[1])/2,zt=(at[1]-at[0])/2;j=Math.max(j,1-Pn(zt-14,zt+22,Math.abs(it-Tt)))}if(j>0){let at=j*(1-Pn(70,170,ut?ot:0));tt=tt*(1-at)-10*at}return dt&&!ut&&it>dt[0]-10&&it<dt[1]+10&&ot<26&&(tt=Math.min(tt,-9)),tt}:(B,$)=>{let[X]=nt(B,$),V=ii(B,$);return(Gi[X]-.32)*(1-Pn(40,170,V))-.1*Pn(0,4,V)};{let B=r?[-770,-480,1410,1030]:[-760,-590,1420,1250],$=r?11:14,X=Math.ceil(B[2]/$),V=Math.ceil(B[3]/$),it=[],ot=[],ut=[],tt=[],j=[];for(let Gt=0;Gt<=V;Gt++)for(let jt=0;jt<=X;jt++){let ee=B[0]+jt*$,G=B[1]+Gt*$,ve=K(ee,G);j.push(ve),it.push(ee,ve,G),ot.push(ee,G),ut.push(1,1,1)}for(let Gt=0;Gt<V;Gt++)for(let jt=0;jt<X;jt++){let ee=Gt*(X+1)+jt,G=ee+X+1;r&&Math.max(j[ee],j[ee+1],j[G],j[G+1])<-7||tt.push(ee,G,ee+1,ee+1,G,G+1)}let at=Zn(it,ot,ut,tt);if(at.computeVertexNormals(),r){let Gt=at.attributes.normal,jt=at.attributes.color;for(let ee=0;ee<j.length;ee++){let G=1-Gt.getY(ee),ve=it[ee*3],ae=it[ee*3+2],he=Pn(.16,.34,G+.12*(ct(ve/14,ae/14)-.5)),St=Pn(2.4,.7,j[ee]+ct(ve/9,ae/9)*1.2)*(1-he);jt.setXYZ(ee,he,St,ct(ve/60,ae/60))}}let Tt;if(r)Tt=c({map:p.cim,vc:1,r:.95}),Tt.onBeforeCompile=Gt=>{Gt.uniforms.uK={value:p.kaya},Gt.fragmentShader=`uniform sampler2D uK;
`+Gt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 g0=texture2D(map,q/5.).rgb;float gl=dot(g0,vec3(.3,.6,.1))*(.75+4.*texture2D(map,q/61.).g);vec3 gr=mix(vec3(1.55,1.22,.62),vec3(.82,1.02,.46),smoothstep(.25,.75,vColor.b))*gl*1.25;vec3 rk=texture2D(uK,q/13.).rgb*mix(vec3(.92,.85,.76),vec3(.75,.7,.64),texture2D(uK,q/57.).r)*1.15;vec3 sa=vec3(.62,.52,.38)*(.82+.7*texture2D(uK,q/7.).r*.5);float n=texture2D(uK,q/19.).r-.4;vec3 col=mix(gr,sa,smoothstep(.35,.65,vColor.g+n*.5));col=mix(col,rk,smoothstep(.35,.62,vColor.r+n*.6));diffuseColor.rgb*=col;").replace("#include <color_fragment>","")},Tt.customProgramCacheKey=()=>"arazi"+d;else{let Gt=a?p.beton:p.asfalt;Tt=c({map:Gt,r:.93,color:a?"#8f8a80":"#c9c4bc"}),Tt.onBeforeCompile=jt=>{jt.fragmentShader=jt.fragmentShader.replace("#include <map_fragment>",a?"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*(.35+2.*texture2D(map,q/47.).r);vec2 f=abs(fract(q/6.)-.5);c*=1.-.45*step(.49,max(f.x,f.y));c=mix(c,c*vec3(.55,.5,.42),smoothstep(.27,.36,texture2D(map,q/83.+.3).r));diffuseColor.rgb*=c;":"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*1.9*(.55+10.*texture2D(map,q/41.).r);diffuseColor.rgb*=c;")},Tt.customProgramCacheKey=()=>"zemin"+Lt.theme+d}let zt=new ne(at,Tt);if(zt.receiveShadow=!0,e.add(zt),!r){let Gt=new ne(new He(5200,5200),c({color:a?"#5d5a54":"#4b4743"}));Gt.rotation.x=-Math.PI/2,Gt.position.y=-1.4,e.add(Gt)}}if(!r){let B=[],$=n?5.6:3.6;for(let V of[1,-1])B.push(In(it=>[[M(it*Se,V)+V*.8,-.02,0],[M(it*Se,V)+V*(.8+$),-.02,$]].sort((ot,ut)=>ot[0]-ut[0]),0,re,1));let X=en(ji(256,256,V=>{V.fillStyle="#8b857b",V.fillRect(0,0,256,256);for(let it=0;it<4;it++)for(let ot=0;ot<4;ot++)V.fillStyle=`rgba(${Ft()<.5?"0,0,0":"255,250,240"},${mt(.02,.12)})`,V.fillRect(ot*64,it*64,64,64);V.strokeStyle="rgba(30,28,25,.75)",V.lineWidth=2;for(let it=0;it<=4;it++)V.beginPath(),V.moveTo(it*64,0),V.lineTo(it*64,256),V.moveTo(0,it*64),V.lineTo(256,it*64),V.stroke();for(let it=0;it<700;it++)V.fillStyle=Ft()<.6?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)",V.fillRect(Ft()*256,Ft()*256,2,2)}),{rep:1});X.repeat.set(.42,.42),x(B,c({map:X,r:.88,color:n?"#ffffff":"#b9b3a6"}),2)}let gt=[],bt=[],_t=1;if(!r)for(let B=20;B<me-10;B+=38){if(_t=-_t,N(B))continue;let $=M(B,_t),X=Bt(B,$+_t*1.5),V=new Ae(.06,.1,8.2,8);V.translate(X.x,X.y+4.1,X.z),gt.push(V);let it=Bt(B,$-_t*1.1);g(gt,2.8,.09,.09,(X.x+it.x)/2,X.y+8.15,(X.z+it.z)/2,X.h),g(gt,.7,.12,.26,it.x,X.y+8.1,it.z,X.h),g(bt,.55,.03,.18,it.x,X.y+8.03,it.z,X.h),i.lamp&&l.push([it.x,X.y+7.95,it.z])}x(gt,c({color:"#4d5255",r:.5,m:.6}),1);{let B=new ti({color:"#ffdca8"});B.color.multiplyScalar(i.lamp?2.2:.8),x(bt,B,0)}{let B=[],$=[];for(let V of Lt.ramps){let ot=[],ut=[],tt=[],j=[],at=[],Tt=[];for(let ee=0;ee<=12;ee++){let G=V.s+V.l*ee/12*.9999,ve=Bt(G,V.d-V.w),ae=Bt(G,V.d+V.w),he=xs(G,V.d,ve.y)-ve.y+.02;ot.push(ve.x,ve.y+he,ve.z,ae.x,ae.y+he,ae.z),ut.push(0,V.l*ee/12/4,1,V.l*ee/12/4),j.push(ve.x,ve.y+he,ve.z,ve.x,ve.y-.1,ve.z,ae.x,ae.y+he,ae.z,ae.x,ae.y-.1,ae.z);let St=V.l*ee/12/2;if(Tt.push(St,he/2,St,0,St,he/2,St,0),ee<12){let Oe=ee*2;tt.push(Oe,Oe+1,Oe+2,Oe+1,Oe+3,Oe+2);let Wt=ee*4;at.push(Wt,Wt+4,Wt+1,Wt+1,Wt+4,Wt+5,Wt+2,Wt+3,Wt+6,Wt+3,Wt+7,Wt+6)}}let zt=48;at.push(zt,zt+2,zt+1,zt+1,zt+2,zt+3);let Gt=Zn(ot,ut,null,tt);Gt.computeVertexNormals(),B.push(Gt);let jt=Zn(j,Tt,null,at);jt.computeVertexNormals(),$.push(jt)}let X=en(ji(512,256,V=>{V.fillStyle="#5b5e60",V.fillRect(0,0,512,256);for(let it=0;it<1500;it++)V.fillStyle=Ft()<.5?"rgba(0,0,0,.14)":"rgba(255,255,255,.08)",V.fillRect(Ft()*512,Ft()*256,mt(2,16),1.5);V.fillStyle="#d9a917",V.fillRect(0,0,34,256),V.fillRect(478,0,34,256),V.fillStyle="#17181a";for(let it=-1;it<5;it++)for(let ot of[0,478])V.beginPath(),V.moveTo(ot,it*64),V.lineTo(ot+34,it*64+34),V.lineTo(ot+34,it*64+66),V.lineTo(ot,it*64+32),V.fill();V.fillStyle="rgba(225,222,210,.75)",V.beginPath(),V.moveTo(256,210),V.lineTo(330,130),V.lineTo(330,90),V.lineTo(256,168),V.lineTo(182,90),V.lineTo(182,130),V.fill(),V.fillStyle="rgba(15,15,15,.45)",V.fillRect(110,0,34,256),V.fillRect(368,0,34,256)}),{rep:1});x(B,c({map:X,r:.62,m:.35,side:ye})),x($,c({color:"#4a4d4f",r:.6,m:.5,side:ye}))}{let B=[],$=[[],[],[]],X=new Ae(.42,.42,1.12,18),V=en(ji(256,128,tt=>{tt.fillStyle="#a3281d",tt.fillRect(0,0,256,128),tt.fillStyle="rgba(0,0,0,.35)";for(let j of[2,42,84,122])tt.fillRect(0,j,256,4);tt.fillStyle="#d8b13a",tt.fillRect(90,50,70,30),tt.fillStyle="#111",tt.font="700 22px sans-serif",tt.fillText("YAKIT",94,73);for(let j=0;j<200;j++)tt.fillStyle="rgba(40,18,8,.22)",tt.fillRect(Ft()*256,Ft()*128,mt(2,14),mt(1,5))})),it=c({map:V,r:.5,m:.3}),ot=en(ji(256,64,tt=>{tt.fillStyle="#cfcac0",tt.fillRect(0,0,256,64),tt.fillStyle="#b3352a";for(let j=0;j<5;j++)tt.beginPath(),tt.moveTo(j*64,64),tt.lineTo(j*64+32,64),tt.lineTo(j*64+64,0),tt.lineTo(j*64+32,0),tt.fill();for(let j=0;j<300;j++)tt.fillStyle="rgba(20,18,16,.16)",tt.fillRect(Ft()*256,Ft()*64,mt(2,20),mt(1,4))}));Lt.solids.forEach((tt,j)=>{let at=Bt(tt.s,tt.d);if(tt.k==="varil"){let Tt=new hi;for(let[zt,Gt]of[[-.5,0],[.5,.08],[0,.78],[-.05,-.82]]){let jt=new ne(X,it);jt.position.set(zt,.56,Gt),jt.rotation.y=zt*9+Gt*3,jt.castShadow=s!=="orta",jt.receiveShadow=!0,Tt.add(jt)}Tt.position.set(at.x,at.y,at.z),Tt.rotation.y=j,e.add(Tt),h[j]=Tt}else if(tt.k==="blok"){let Tt=new $e(tt.w*2,1.05,tt.l);Tt.rotateY(at.h),Tt.translate(at.x,at.y+.52,at.z),B.push(Tt),u.push([at.x,at.y+1.35,at.z])}else{let Tt=new $e(tt.w*2,2.6,tt.l);Tt.rotateY(at.h),Tt.translate(at.x,at.y+1.3,at.z),$[j%3].push(Tt)}}),x(B,c({map:ot,r:.7})),$.forEach((tt,j)=>x(tt,Vp(c,j)));let ut=[];for(let tt of Lt.hazards){let j=Bt(tt.s,tt.d);if(tt.k==="yag"){let at=new Vs(tt.r,28),Tt=at.attributes.position;for(let zt=1;zt<Tt.count;zt++){let Gt=.82+.2*Math.sin(zt*1.7)+.1*Math.sin(zt*3.1);Tt.setXY(zt,Tt.getX(zt)*Gt,Tt.getY(zt)*Gt)}at.rotateX(-Math.PI/2),at.translate(j.x,j.y+.035,j.z),ut.push(at)}else{let at=[];g(at,2.4,.14,2.4,j.x,j.y+.05,j.z,j.h),x(at,c({color:"#8a6a1c",r:.6,m:.4}));let Tt=[];for(let zt=-4;zt<=4;zt++)g(Tt,1.9,.18,.08,j.x+j.tx*zt*.22,j.y+.06,j.z+j.tz*zt*.22,j.h);x(Tt,c({color:"#1a1816",r:.6,m:.5}))}}if(ut.length){let tt=new _i({color:"#070608",roughness:.06,metalness:.4,transparent:!0,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-3}),j=x(ut,tt,2);j.renderOrder=1}}let st={scene:e,ticks:o,mesh:x,addBox:g,lamps:l,reds:u,S:c,M:f,th:i,H:K,side:M,inTun:N,adT:k,adUV:W,t:p,q:s,std:d,parked:[]};if(n&&O1(st),r&&G1(st),a&&V1(st),B1(st,n),n?z1(st):U1(st,r,a),Lt.tunnel){let B=Math.round(L[0]/Se),$=Math.round(L[1]/Se),X=Ce[B]+1.7,V=[],it=0,ot,ut;for(let Tt=0;Tt<=16;Tt++){let zt=Tt/16*Math.PI,Gt=-Math.cos(zt)*X,jt=Math.pow(Math.sin(zt),.5)*7.6-.2;Tt&&(it+=Math.hypot(Gt-ot,jt-ut)),ot=Gt,ut=jt,V.push([Gt,jt,it])}let tt=c({map:p.beton,color:"#8f8b82",side:ye,r:.8});tt.onBeforeCompile=Tt=>{Tt.fragmentShader=Tt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 c=texture2D(map,q/5.).rgb*(.55+.8*texture2D(map,q/23.).r);c*=1.-.35*step(.985,fract(q.y/5.));float ti=step(q.x,3.2)+step("+(it-3.2).toFixed(2)+",q.x);vec2 f=abs(fract(q*vec2(2.5,2.5))-.5);c=mix(c,vec3(.55,.56,.54)*(1.-.35*step(.46,max(f.x,f.y))),min(ti,1.));diffuseColor.rgb*=c;").replace("#include <emissivemap_fragment>","{float l="+(it/2).toFixed(2)+";float dd=min(abs(vMapUv.x-l+2.6),abs(vMapUv.x-l-2.6));float on=step(fract(vMapUv.y/6.),.42);totalEmissiveRadiance+=vec3(1.,.86,.66)*(step(dd,.14)*on*5.+diffuseColor.rgb*(.55*exp(-dd*.32)+.16));}")},tt.customProgramCacheKey=()=>"tunel"+d;let j=x([In(V,B,$,1)],tt,1),at=[];for(let Tt of L){let zt=Bt(Tt);for(let[Gt,jt,ee,G]of[[9,15,-X-4.4,5.2],[9,15,X+4.4,5.2],[X*2+17.8,5,0,10.2]]){let ve=new $e(Gt,jt,2.4),ae=ve.attributes.uv;for(let he=0;he<ae.count;he++)ae.setXY(he,ae.getX(he)*Gt/5,ae.getY(he)*jt/5);ve.translate(-ee,G,0),ve.rotateY(zt.h),ve.translate(zt.x,zt.y,zt.z),at.push(ve)}}x(at,c({map:p.beton,color:"#a39c90"}))}{let B=en(ji(128,128,V=>{V.fillStyle="#16181b",V.fillRect(0,0,128,128),V.fillStyle="#e9e6dd",V.beginPath(),V.moveTo(30,14),V.lineTo(66,14),V.lineTo(104,64),V.lineTo(66,114),V.lineTo(30,114),V.lineTo(68,64),V.fill()})),$=[],X=[];for(let V=0;V<me;V+=12){let it=Ye[ge(V)];if(Math.abs(it)<.0135||N(V))continue;let ot=it>0?-1:1,ut=Bt(V,M(V,ot)+ot*.95),tt=new He(1.15,1.15);if(it<0){let j=tt.attributes.uv;for(let at=0;at<4;at++)j.setX(at,1-j.getX(at))}tt.rotateY(ut.h+Math.PI-ot*-.85),tt.translate(ut.x,ut.y+2.55,ut.z),$.push(tt),g(X,.07,2.6,.07,ut.x+ut.tx*.05,ut.y+1.2,ut.z+ut.tz*.05)}x($,c({map:B,side:ye,r:.6})),x(X,c({color:"#666a6c"}))}if(Lt.alt){let B=Math.floor(Lt.alt.a/Se);for(;!gc(B);)B++;let $=Math.sign(Lt.alt.o),X=B*Se+3,V=Bt(X,$*(Ce[B%re]+.7)),it=en(ji(512,256,j=>{j.fillStyle="#1f5a3c",j.fillRect(0,0,512,256),j.strokeStyle="#e8ece6",j.lineWidth=8,j.strokeRect(10,10,492,236),j.fillStyle="#eef0ea";for(let at of[0,1])j.save(),j.translate(at?512:0,0),at&&j.scale(-1,1),j.beginPath(),j.moveTo(40,128),j.lineTo(130,44),j.lineTo(130,92),j.lineTo(218,92),j.lineTo(218,164),j.lineTo(130,164),j.lineTo(130,212),j.fill(),j.restore()})),ot=new He(4.2,2.1);ot.rotateY(V.h+Math.PI),ot.translate(V.x,V.y+3.3,V.z),x([ot],c({map:it,side:ye,r:.6}));let ut=[];for(let j of[-1.4,1.4])g(ut,.12,3.4,.12,V.x-V.tz*j,V.y+1.6,V.z+V.tx*j);let tt=[];for(let j=0;j<5;j++){let at=Bt(X-2.2-j*.9,$*(Ce[B%re]+.35)),Tt=new Ae(.42,.42,1,14);Tt.translate(at.x,at.y+.5,at.z),tt.push(Tt)}x(ut,c({color:"#6d7072"})),x(tt,c({color:"#c9a21d",r:.85})),u.push([V.x,V.y+4.6,V.z])}{let B=Ce[0]+.2,$=Bt(0),X=[],V=(j,at,Tt,zt,Gt,jt,ee)=>{let G=new $e(at,Tt,zt);return G.translate(-Gt,jt,ee),G.rotateY($.h),G.translate($.x,$.y,$.z),j.push(G),G};for(let j of[1,-1])for(let at of[-.45,.45])for(let Tt of[-.45,.45])V(X,.11,9.4,.11,j*(B+1.5)+at,4.4,Tt);for(let j=0;j<9;j+=1)for(let at of[1,-1])V(X,.95,.07,.07,at*(B+1.5),j,.45),V(X,.95,.07,.07,at*(B+1.5),j,-.45),V(X,.07,.07,.95,at*(B+1.5)+.45,j+.5,0),V(X,.07,.07,.95,at*(B+1.5)-.45,j+.5,0);for(let j of[7,9.2])for(let at of[-.45,.45])V(X,B*2+4,.11,.11,0,j,at);for(let j=-B;j<=B;j+=1.1)V(X,.07,2.2,.07,j,8.1,-.45),V(X,.07,2.2,.07,j,8.1,.45);x(X,c({color:"#33373a",r:.45,m:.7}));let it=en(ji(2048,192,(j,at,Tt)=>{j.fillStyle="#e7e5df",j.fillRect(0,0,at,Tt),j.fillStyle="#15171a";for(let zt=0;zt<3;zt++)for(let Gt=0;Gt<6;Gt++)(Gt+zt)%2&&(j.fillRect(Gt*64,zt*64,64,64),j.fillRect(at-384+Gt*64,zt*64,64,64));j.font='900 150px "Barlow Condensed","Arial Narrow",sans-serif',j.textAlign="center",j.textBaseline="middle",j.fillText(Lt.name.toUpperCase(),at/2,Tt/2+8,1150)}));for(let j of[-.52,.52]){let at=new He(B*2+3,2.05);j<0&&at.rotateY(Math.PI),at.translate(0,8.1,j),at.rotateY($.h),at.translate($.x,$.y,$.z),x([at],c({map:it,r:.7}))}let ot=en(ji(512,64,j=>{for(let at=0;at<4;at++)for(let Tt=0;Tt<32;Tt++)j.fillStyle=(Tt+at)%2?"#d9d7d0":"#17181a",j.fillRect(Tt*16,at*16,16,16)})),ut=new He(B*2,2);ut.rotateX(-Math.PI/2),ut.rotateY($.h),ut.translate($.x,$.y+.03,$.z);let tt=c({map:ot,r:.75});tt.polygonOffset=!0,tt.polygonOffsetFactor=-1,x([ut],tt,2)}return{g:e,lamps:l,reds:u,sky:S,barrels:h,th:i,parked:st.parked,tick:B=>{for(let $ of o)$(B)}}}var N1=["#7d3a2c","#345a78","#5d6b52","#8a7a4c","#6b6e70"],Vp=(s,t)=>s({map:en(ji(512,256,(e,i,n)=>{e.fillStyle=N1[t%5],e.fillRect(0,0,i,n);for(let r=0;r<40;r++){let a=e.createLinearGradient(r*12.8,0,r*12.8+12.8,0);a.addColorStop(0,"rgba(0,0,0,.34)"),a.addColorStop(.3,"rgba(255,255,255,.12)"),a.addColorStop(.55,"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,.3)"),e.fillStyle=a,e.fillRect(r*12.8,10,12.8,n-20)}e.fillStyle="rgba(0,0,0,.4)",e.fillRect(0,0,i,8),e.fillRect(0,n-8,i,8),e.fillStyle="rgba(235,232,222,.7)",e.font='700 54px "Barlow Condensed","Arial Narrow",sans-serif',e.fillText(["ANKA L\u0130NE","POYRAZ","LODOS","MARTI","KARGO 9"][t%5],110,120);for(let r=0;r<170;r++)e.fillStyle=`rgba(${Ft()<.6?"74,38,18":"20,18,16"},${mt(.08,.35)})`,e.fillRect(Ft()*i,Ft()*n,mt(2,9),mt(3,60))})),r:.72,m:.2}),Nu=(s,t,e,i)=>(s.onBeforeCompile=n=>{n.uniforms.uT=i,n.vertexShader=`uniform float uT;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float rp=instanceMatrix[3].x*.31+instanceMatrix[3].z*.27;transformed.x+=sin(uT*1.7+rp+position.y*.6)*`+e.toFixed(3)+"*position.y;transformed.z+=cos(uT*1.3+rp*1.4)*"+(e*.7).toFixed(3)+`*position.y;
#endif`),n.fragmentShader=n.fragmentShader.replace("#include <alphatest_fragment>","{vec2 a=dFdx(vMapUv)*"+t+".,b=dFdy(vMapUv)*"+t+`.;float l=max(0.,.5*log2(max(dot(a,a),dot(b,b))));diffuseColor.a*=1.+l*.34;}
#include <alphatest_fragment>`)},s.customProgramCacheKey=()=>"yaprak"+t+e,s);function ku(s,t,e,i,n,r){let a={};for(let u of i){let h=Math.floor(u[0]/150)+"_"+Math.floor(u[2]/150);(a[h]=a[h]||[]).push(u)}let o=new Le,l=new It;for(let u in a){let h=a[u],f=new Ii(t,e,h.length);h.forEach((c,d)=>{o.position.set(c[0],c[1],c[2]),o.rotation.set(0,c[4]===void 0?Ft()*6.28:c[4],0);let p=c[3]||1;o.scale.set(p*mt(.88,1.12),p*mt(.8,1.25),p*mt(.88,1.12)),o.updateMatrix(),f.setMatrixAt(d,o.matrix),n&&f.setColorAt(d,n(l,c))}),f.castShadow=!!r,f.receiveShadow=!0,f.computeBoundingSphere(),s.scene.add(f)}}var F1=()=>{let s=ji(256,128,(n,r,a)=>{for(let o=0;o<120;o++){let l=mt(18,r-18),u=mt(.35,1)*a*.95,h=(l-r/2)*.22+mt(-22,22),f=mt(95,190)|0;n.strokeStyle=`rgb(${f},${f*1.02|0},${f*.72|0})`,n.lineWidth=mt(1.6,3.8),n.lineCap="round",n.beginPath(),n.moveTo(l,a+4),n.quadraticCurveTo(l+h*.2,a-u*.6,l+h,a-u),n.stroke()}}),t=s.getContext("2d").getImageData(0,0,256,128).data,e=new Uint8Array(t.length);for(let n=0;n<128;n++)for(let r=0;r<256;r++){let a=(n*256+r)*4,o=((127-n)*256+r)*4,l=t[a+3]>40;e[o]=l?t[a]:140,e[o+1]=l?t[a+1]:143,e[o+2]=l?t[a+2]:100,e[o+3]=t[a+3]}let i=new Gs(e,256,128);return i.colorSpace=gi,i.magFilter=ui,i.minFilter=Kn,i.generateMipmaps=!0,i.needsUpdate=!0,i};function U1(s,t,e){let{S:i,H:n,side:r,inTun:a,t:o,ticks:l,q:u,std:h}=s,f={value:0},c=p=>(Lt.bridges||[]).some(x=>p>x[0]-8&&p<x[1]+8),d=u==="yuksek"?1:u==="orta"?.6:.3;l.push(p=>f.value=p);{let p=[];for(let M=0;M<3;M++){let S=new He(1.25,.62);S.translate(0,.27,0),S.rotateY(M*1.05);let R=S.attributes.normal;for(let E=0;E<4;E++)R.setXYZ(E,0,1,0);p.push(S)}let x=jn(p),g=Nu(i({map:F1(),at:.42,side:ye,r:.95}),256,.09,f),m=[],v=(t?7600:1500)*d;for(let M=0;M<v*3&&m.length<v;M++){let S=Ft()*me,R=Ft()<.5?1:-1;if(c(S)||a(S))continue;let E=t?1.5+Math.pow(Ft(),1.5)*46:.55+Ft()*(Ft()<.6?.5:7),b=Bt(S,r(S,R)+R*E);if(ii(b.x,b.z)<(t?1.2:.35))continue;let w=n(b.x,b.z);w<1||w>60||m.push([b.x,w-.06,b.z,t?mt(1,1.9)+E*.022:mt(.5,1.1)])}ku(s,x,g,m,M=>t?M.setHSL(mt(.14,.23),mt(.38,.6),mt(.6,.86)):M.setHSL(mt(.1,.16),mt(.2,.38),mt(.34,.5)))}if(t){{let p=[];for(let M=0;M<15;M++){let S=.7+M*.5,R=1.25*Math.sin(Math.min(1,.32+(1-M/15)*.85)*Math.PI*.62)+.25,E=new He(R,1.35);E.rotateZ(mt(-.2,.2)),E.translate(0,0,R*.12),E.rotateY(M*2.4),E.translate(0,S,0);let b=E.attributes.normal,w=E.attributes.position;for(let C=0;C<4;C++){let y=new q(w.getX(C),.25,w.getZ(C)).normalize();b.setXYZ(C,y.x,y.y,y.z)}p.push(E)}let x=jn(p),g=Nu(i({map:o.yaprak,at:.36,side:ye,r:.9}),512,.006,f),m=[],v=430*Math.max(.5,d);for(let M=0;M<6e3&&m.length<v;M++){let S=Ft()*me;if(c(S))continue;let R=Ft()<.8?1:-1,E=Ft()<.45?mt(4.5,9):mt(9,95),b=Bt(S,r(S,R)+R*E),w=n(b.x,b.z);if(ii(b.x,b.z)<3.6||w<2||w>62)continue;let C=1+(Ft()*4|0);for(let y=0;y<C;y++){let _=b.x+b.tx*y*2.2,A=b.z+b.tz*y*2.2;ii(_,A)>3.4&&m.push([_,n(_,A)-.3,A,mt(.85,1.5)])}}ku(s,x,g,m,M=>M.setHSL(mt(.23,.29),mt(.26,.4),mt(.52,.7)),u==="yuksek")}{let p=new wr(1,1),x=p.attributes.position;for(let m=0;m<x.count;m++){let v=.78+.36*Math.abs(Math.sin(x.getX(m)*5.1+x.getY(m)*3.7+x.getZ(m)*4.3));x.setXYZ(m,x.getX(m)*v*1.2,x.getY(m)*v*.7,x.getZ(m)*v)}p.computeVertexNormals();let g=[];for(let m=0;m<1400&&g.length<420*Math.max(.4,d);m++){let v=Ft()*me;if(c(v))continue;let M=Ft()<.6?1:-1,S=Bt(v,r(v,M)+M*(2.2+Math.pow(Ft(),1.6)*50)),R=n(S.x,S.z);ii(S.x,S.z)<2||R<.8||g.push([S.x,R-.05,S.z,Math.pow(Ft(),2.4)*1.7+.18])}ku(s,p,i({map:o.kaya,color:"#d9cfbf",r:.95}),g,m=>m.setScalar(mt(.75,1.1)))}}}function z1(s){let{S:t,side:e,inTun:i,mesh:n,addBox:r,lamps:a}=s,o=[],l=[],u=[[.62,.05,.05],[.75,.72,.66],[.06,.18,.4],[.72,.42,.05],[.08,.3,.16]];for(let c=95;c<me-40;c+=118){if(i(c-8)||i(c+8)||Math.abs(Ye[ge(c)])>.012)continue;let d=Bt(c,e(c,1)+1.7),p=Bt(c+10,e(c+10,-1)-1.7),x=30,g=null;for(let m=0;m<=x;m++){let v=m/x,M=d.x+(p.x-d.x)*v,S=d.z+(p.z-d.z)*v,R=d.y+(p.y-d.y)*v+9.6-Math.sin(v*Math.PI)*1.9;if(g){let E=Math.hypot(M-g[0],S-g[2]),b=Math.atan2(M-g[0],S-g[2]),w=new $e(.025,.025,Math.hypot(E,R-g[1]));w.rotateX(-Math.atan2(R-g[1],E)),w.rotateY(b),w.translate((M+g[0])/2,(R+g[1])/2,(S+g[2])/2),l.push(w);let C=new ke,y=(M-g[0])/E,_=(S-g[2])/E,A=(M+g[0])/2,T=(S+g[2])/2,P=(R+g[1])/2,k=u[m%5];C.setAttribute("position",new oe([A-y*.26,P,T-_*.26,A+y*.26,P,T+_*.26,A+mt(-.05,.05),P-.72,T+mt(-.05,.05)],3)),C.setAttribute("normal",new oe([-_,.35,y,-_,.35,y,-_,.35,y],3)),C.setAttribute("color",new oe([...k,...k,...k],3)),o.push(C)}g=[M,R,S]}for(let[m]of[[d],[p]])r(l,.13,9.8,.13,m.x,m.y+4.8,m.z)}if(o.length){let c=new ne(jn(o),t({vc:1,side:ye,r:.8}));s.scene.add(c);for(let d of l)d.deleteAttribute("uv");n(l.map(d=>d.index?d.toNonIndexed():d),t({color:"#3b3f43",r:.6,m:.3}),0)}let h=[],f=[];for(let c=104;c<me;c+=208)if(!(i(c)||Math.abs(Ye[ge(c)])>.01))for(let d of[1,-1]){let p=Bt(c-d*3.4,e(c,d)+d*1.25);r(h,.14,4.6,.14,p.x,p.y+2.3,p.z),r(h,.34,1.05,.3,p.x,p.y+4.4,p.z,p.h);let x=Bt(c-d*3.4-.2,e(c,d)+d*1.25);f.push([x.x,p.y+4.4,x.z])}n(h,t({color:"#24272a",r:.55,m:.3}));for(let c of f)a.push([c[0],c[1]-.3,c[2],.45])}function B1(s,t){let{scene:e,side:i,inTun:n,H:r,ticks:a}=s;if(s.q==="dusuk")return;let o=m=>(Lt.bridges||[]).some(v=>m>v[0]-8&&m<v[1]+8),l=[],u=[[-62,74]];for(let m of Lt.ramps)m.alt||u.push([m.s+14,m.s+58]);for(let m=0;m<me;m+=30)Math.abs(Ye[ge(m)])>.013&&Math.abs(Ye[ge(m+22)])>.013&&u.push([m-6,m+24]);for(let[m,v]of u)for(let M=m;M<v;M+=.62)for(let S of[1,-1]){let R=(M%me+me)%me;if(n(R)||o(R)||Ft()<(m<0?.18:.55))continue;let E=Bt(R+mt(-.2,.2),i(R,S)+S*(t?mt(1.15,2.7):mt(1.7,3.6)));if(ii(E.x,E.z)<(t?.9:1.4))continue;let b=t?E.y-.02:r(E.x,E.z);Math.abs(b-E.y)>3||l.push([E.x,b,E.z,Math.atan2(-S*-E.tz,-S*E.tx)])}let h=s.q==="yuksek"?560:260;for(;l.length>h;)l.splice(Ft()*l.length|0,1);if(!l.length)return;let f=m=>{let v=[],M=(b,w)=>{let C=b.attributes.position.count,y=new Float32Array(C*3);for(let _=0;_<C;_++)y.set(w,_*3);b.setAttribute("color",new Ve(y,3)),b.deleteAttribute("uv"),v.push(b.index?b.toNonIndexed():b)},S=[.045,.055,.085],R=[.5,.31,.21],E=[1,1,1];for(let b of[-.09,.09])M(new Ae(.075,.06,.86,6).translate(b,.43,0),S);M(new Ae(.2,.155,.6,8).scale(1,1,.62).translate(0,1.14,0),E),M(new An(.112,8,6).scale(.92,1.15,1).translate(0,1.6,0),R),M(new An(.12,8,5,0,6.3,0,1.5).translate(0,1.63,-.015),m?[.03,.022,.016]:[.12,.07,.035]);for(let b of[-1,1]){let w=m===2||m===1&&b>0,C=new Ae(.045,.04,.58,5).translate(0,-.29,0);C.rotateX(w?-2.75:-.12),C.rotateZ(b*(w?-.28:.12)),C.translate(b*.22,1.38,0),M(C,w?R:E)}return jn(v)},c={value:0},d=s.S({vc:1,r:.9});d.onBeforeCompile=m=>{m.uniforms.uT=c,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3;transformed.y+=max(0.,sin(uT*(5.+fract(ph)*3.)+ph))*.13*step(.45,fract(ph*.37));transformed.x+=sin(uT*2.1+ph)*.03*position.y;`)},d.customProgramCacheKey=()=>"seyirci",a.push(m=>c.value=m);let p=["#b23a2e","#2f5d8a","#e2ddd2","#2b2d31","#d0a13a","#4a7a52","#8b8f94","#7a3f5e","#c96f33","#dfe5ea"],x=new It,g=new Le;for(let m of[0,1,2]){let v=l.filter((S,R)=>R%3===m);if(!v.length)continue;let M=new Ii(f(m),d,v.length);v.forEach((S,R)=>{g.position.set(S[0],S[1],S[2]),g.rotation.set(0,S[3]+mt(-.5,.5),0),g.scale.setScalar(mt(.9,1.08)),g.updateMatrix(),M.setMatrixAt(R,g.matrix),M.setColorAt(R,x.set(p[Ft()*p.length|0]).multiplyScalar(mt(.75,1.05)))}),M.castShadow=s.q==="yuksek",M.receiveShadow=!0,M.computeBoundingSphere(),e.add(M)}}function zu(s,t,e=1){let{S:i,t:n,scene:r}=s;if(!t.length)return;let a=[],o=[];{let x=new Ae(.07,.17,3.6,7);x.translate(0,1.8,0),a.push(x);for(let g=0;g<4;g++){let m=new Ae(.03,.07,1.9,5);m.translate(0,.95,0),m.rotateZ(.55),m.rotateY(g*1.7),m.translate(0,2.9,0),a.push(m)}for(let g=0;g<17;g++){let m=g*2.4,v=g/16,M=3.1+v*3.3,S=1.65*Math.sin(Math.min(1,.28+v*.8)*Math.PI)**.8*(g%3?1:.35),R=2.5+Ft()*.9,E=new He(R,R);E.rotateZ(Ft()*6),E.rotateX(mt(-.9,.5)),E.rotateY(m+mt(-.6,.6));let b=Math.cos(m)*S,w=Math.sin(m)*S;E.translate(b,M,w);let C=E.attributes.normal,y=E.attributes.position;for(let _=0;_<4;_++){let A=new q(y.getX(_),y.getY(_)-4.2,y.getZ(_)).normalize();C.setXYZ(_,A.x,A.y*.8+.3,A.z)}o.push(E)}}let l={value:0};s.ticks.push(x=>l.value=x);let u=Nu(i({map:n.yaprak,at:.42,side:ye,r:.85}),512,.008,l),h=(x,g,m)=>{let v=new Ii(jn(x.map(M=>M.index?M.toNonIndexed():M)),g,t.length);return v.castShadow=m&&s.q!=="orta",v.receiveShadow=!0,v.frustumCulled=!1,r.add(v),v},f=h(a,i({color:"#5b4a3a"}),!0),c=h(o,u,!0),d=new Le,p=new It;t.forEach((x,g)=>{d.position.set(x[0],x[1],x[2]),d.rotation.set(0,Ft()*6.3,0),d.scale.setScalar(mt(.8,1.3)*e*(x[3]||1)),d.updateMatrix(),f.setMatrixAt(g,d.matrix),c.setMatrixAt(g,d.matrix),p.setHSL(mt(.14,.24),mt(.25,.5),mt(.75,.95)).multiplyScalar(1.2),c.setColorAt(g,p)})}function Bu(s){let t=[[],[],[],[],[],[]],e=[],i=[],n=[],r=[],a=[["#ffffff","#e6d2c4","#d9c0b2"],["#ffffff","#efe6d6","#ddd6c9"],["#ffffff","#cfd8dc","#e2d8c8"],["#ffffff","#e5ddd0","#cfd0cf"],["#ffffff","#f0d7b4","#e8c9b4","#d7dcc8","#f3e6cf"],["#ffffff","#d8d2c4","#c4ccd0"]],o=new It,l=(f,c,d,p,x,g,m,v,M,S,R)=>{let E=Math.hypot(d[0]-c[0],d[1]-c[1]),b=[(d[1]-c[1])/E,0,-(d[0]-c[0])/E],w=Math.max(1,Math.round(E/g*8))/8,C=(x-p)/m,y=[];for(let A=0;A<4;A++)y.push(-b[0],0,-b[2]);let _=[];for(let A of[R,R,1,1])_.push(S.r*A,S.g*A,S.b*A);f.push(Zn([c[0],p,c[1],d[0],p,d[1],d[0],x,d[1],c[0],x,c[1]],[v,M,v+w,M,v+w,M+C,v,M+C],_,[0,1,2,0,2,3],y))};return{put:(f,c,d,p,x,g,m,v={})=>{let M=v.y===void 0?s.H(f,c):v.y,S=Math.cos(g),R=Math.sin(g),E=(T,P)=>[f+T*S+P*R,c-T*R+P*S],b=[E(-d/2,p/2),E(d/2,p/2),E(d/2,-p/2),E(-d/2,-p/2)],w=a[m];o.set(w[Ft()*w.length|0]).multiplyScalar(mt(.86,1.05));let C=v.shop?4.6:0,y=(Ft()*8|0)/8,_=(Ft()*8|0)/8;x=m===5?x:Math.max(1,Math.round((x-C)/3.2))*3.2+C;for(let T=0;T<4;T++){let P=b[T],k=b[(T+1)%4];if(v.shop){l(e,P,k,M-3,M+C,48,C+3,y,-3/(C+3)*1.65,new It(1,1,1),.9);let U=e[e.length-1],L=U.attributes.uv,N=Math.hypot(k[0]-P[0],k[1]-P[1]),z=Math.max(1,Math.round(N/6))/8,W=-3/C;L.setXY(0,y,W),L.setXY(1,y+z,W),L.setXY(2,y+z,.995),L.setXY(3,y,.995)}l(t[m],P,k,M+C-(v.shop?0:3),M+x,25.6,25.6,y,_-(v.shop?0:3/25.6),o,v.shop?.85:.6)}let A=(T,P,k,U,L)=>{let N=new $e(T,P,k);N.rotateY(g),N.translate(f,U,c),L.push(N)};if(v.roof){let T=new Wn(.7071,1,4);return T.rotateY(Math.PI/4),T.scale(d+1.2,v.roof,p+1.2),T.rotateY(g),T.translate(f,M+x+v.roof/2,c),n.push(T),M+x}if(A(d+.7,.55,p+.7,M+x-.1,i),v.shop&&A(d+.5,.35,p+.5,M+C,i),A(d-.3,.2,p-.3,M+x+.1,r),v.rich){A(d+.08,.9,.3,M+x+.5,[]);for(let[T,P,k,U]of[[0,p/2-.15,d,.3],[0,-p/2+.15,d,.3],[d/2-.15,0,.3,p],[-d/2+.15,0,.3,p]]){let L=E(T,P),N=new $e(k,1,U);N.rotateY(g),N.translate(L[0],M+x+.6,L[1]),i.push(N)}for(let T=0;T<3;T++){let P=E(mt(-d*.3,d*.3),mt(-p*.3,p*.3)),k=new $e(mt(1.5,4),mt(1.2,3),mt(1.5,3.5));k.rotateY(g),k.translate(P[0],M+x+1.2,P[1]),r.push(k)}}return M+x},flush:()=>{let{mesh:f,M:c,S:d,t:p}=s;if(t.forEach((x,g)=>f(x,c.facade("c"+g))),e.length){let x=s.std?c.facade("dukkan"):d({map:p.dukkan});s.std&&(x.normalMap=c.hi?p.dukkan_n:null),f(e,x)}f(i,d({map:p.beton,color:"#cfc6b6",r:.85})),f(r,d({color:"#77767a",r:.8})),f(n,d({color:"#a4583c",r:.85}))}}}function O1(s){let{side:t,inTun:e,H:i,mesh:n,S:r,adT:a,adUV:o,addBox:l}=s,{put:u,flush:h}=Bu(s),f=[],c=(g,m,v,M,S)=>{let R=Math.cos(S),E=Math.sin(S);for(let[w,C]of[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]){let y=w*v/2,_=C*M/2;if(ii(g+y*R+_*E,m-y*E+_*R)<6)return!0}let b=Math.min(v,M)/2;return f.some(w=>{let C=Math.hypot(w[0]-g,w[1]-m);return C<(w[2]+Math.min(v,M))*.52||C<(Math.max(v,M)+w[3])*.36})};for(let g of[1,-1]){let m=6;for(;m<me-6;){let v=mt(15,30),M=mt(14,22),S=m+v/2;if(Lt.tunnel&&S>Lt.tunnel[0]-4-v/2&&S<Lt.tunnel[1]+4+v/2){m+=8;continue}let R=Ye[ge(S)],E=Bt(S,t(S,g)+g*(6.9+M/2));if(c(E.x,E.z,v*.96,M,E.h+Math.PI/2*0))m+=9;else{let b=Ft()<.2?mt(34,62):mt(15,32),w=b>33?Ft()<.6?2:3:[0,1,0,1,3,4][Ft()*6|0],C=u(E.x,E.z,v-.6,M,b,E.h+Math.PI/2,w,{shop:1,rich:1});if(f.push([E.x,E.z,Math.min(v,M),Math.max(v,M)]),Ft()<.13&&b<30){let y=o(new He(10,5),Ft()*8|0),_=Bt(S,t(S,g)+g*6.6);y.rotateY(E.h+(g>0?1:-1)*Math.PI/2),y.translate(_.x,i(E.x,E.z)+11,_.z),s.bill=s.bill||[],s.bill.push(y)}m+=v+mt(0,1.4)}}}for(let g=-690;g<=640;g+=30)for(let m=-540;m<=620;m+=30){let v=g+mt(-6,6),M=m+mt(-6,6),S=mt(17,27),R=mt(17,27),E=ii(v,M);if(c(v,M,S,R,0)||Ft()<.06)continue;let b=E<90?mt(16,40):mt(24,78)*(Ft()<.15?1.6:1);u(v,M,S,R,b,0,b>48?Ft()<.7?2:3:Ft()*5|0,{rich:E<90}),f.push([v,M,Math.min(S,R),Math.max(S,R)])}for(let g=0;g<70;g++){let m=g/70*6.283+mt(-.03,.03),v=mt(800,1080);u(Math.cos(m)*v*1.05,Math.sin(m)*v+30,mt(36,64),mt(36,64),mt(60,190),mt(0,1.5),Ft()<.6?2:3,{y:-2})}h(),s.bill&&n(s.bill,r({map:a,side:ye,r:.55}));let d=[];for(let g=9;g<me;g+=13.5)for(let m of[1,-1]){if(e(g)||Ft()<.25)continue;let v=Bt(g+mt(-2,2),t(g,m)+m*2.6);ii(v.x,v.z)>1.9&&d.push([v.x,v.y-.05,v.z,.92])}zu(s,d);for(let g=16;g<me;g+=7.2)for(let m of[1,-1]){if(s.q==="dusuk"||e(g)||Ft()<.45||Math.abs(Ye[ge(g)])>.02)continue;let v=Bt(g,t(g,m)+m*4.85);ii(v.x,v.z)<3.7||s.parked.push([v.x,v.y-.02,v.z,v.h+(m>0?0:Math.PI),Ft()*8|0,Ft()*6|0])}let p=[],x=[];for(let g=24;g<me;g+=31)for(let m of[1,-1]){if(e(g))continue;let v=Bt(g,t(g,m)+m*1.9);if(!(ii(v.x,v.z)<1.4))if(Ft()<.5){let M=new Ae(.27,.24,.9,10);M.translate(v.x,v.y+.45,v.z),p.push(M)}else l(x,.45,.07,1.7,v.x,v.y+.46,v.z,v.h),l(p,.4,.44,.07,v.x+v.tx*.7,v.y+.22,v.z+v.tz*.7,v.h),l(p,.4,.44,.07,v.x-v.tx*.7,v.y+.22,v.z-v.tz*.7,v.h)}n(p,r({color:"#3a4442",r:.6,m:.4}),1),n(x,r({color:"#7a5a3c"}),1)}function G1(s){let{mesh:t,S:e,H:i,side:n,t:r,ticks:a,scene:o,addBox:l,th:u,reds:h,adT:f,adUV:c}=s,{put:d,flush:p}=Bu(s),x=L=>Lt.bridges.some(N=>L>N[0]-6&&L<N[1]+6),g=new q(...u.sun[0]).normalize(),m=new we({uniforms:{t:{value:0},sd:{value:g},sk:{value:o.children[0].material.uniforms.t.value},fc:{value:new It(u.fog)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t;uniform vec3 sd,fc;uniform sampler2D sk;varying vec3 w;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float wv(vec2 p){float a=0.,k=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){a+=k*ns(p+t*vec2(.35,.22)*(1.+float(i)*.4));p=r*p*1.9;k*=.52;}return a;}
  vec3 sky(vec3 n){return textureLod(sk,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,.005,1.))/3.14159265+.5),0.).rgb;}
  void main(){vec3 v=normalize(w-cameraPosition);float d=length(w-cameraPosition);float e=.6;vec2 p=w.xz*.21;float a=wv(p),b=wv(p+vec2(e*.21,0.)),c=wv(p+vec2(0.,e*.21));float s=1.5*exp(-d*.0022)+.22;vec3 n=normalize(vec3((a-b)*s,1.*e*.5,(a-c)*s));vec3 r=reflect(v,n);r.y=abs(r.y);float f=.02+.98*pow(1.-max(dot(-v,n),0.),5.);vec3 deep=mix(vec3(.008,.06,.095),vec3(.015,.16,.19),smoothstep(.35,.75,a));vec3 col=mix(deep,sky(r),f);col+=vec3(1.,.93,.8)*pow(max(dot(r,sd),0.),420.)*9.;float fo=smoothstep(.72,.86,a+.1*ns(w.xz*1.4));col=mix(col,vec3(.8),fo*.4*exp(-d*.004));col=mix(col,fc,1.-exp(-d*d*.00000055));gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),v=new ne(new He(4200,4200),m);v.rotation.x=-Math.PI/2,v.position.y=-2.4,o.add(v),a.push(L=>{m.uniforms.t.value=L});let M=[],S=[];{let L=0;for(let z=0;z<7;z++){let W=new Ae(.13-.006*z,.155-.006*z,1.25,9);W.rotateZ(-.03*z),W.translate(L,z*1.2+.6,0),L+=.035*z,M.push(W)}let N=[L,8.35];for(let z=0;z<17;z++){let W=z*2.4,nt=.55-.075*(z*.75),ct=[],dt=[],K=[],gt=6;for(let st=0;st<=gt;st++){let B=st/gt,$=B*3.7,X=Math.sin(nt)*$-B*B*2*(1+z*.03),V=.72;for(let it of[-1,0,1])ct.push(N[0]+Math.cos(W)*$*Math.cos(nt)-Math.sin(W)*V*it,N[1]+X-Math.abs(it)*.22,Math.sin(W)*$*Math.cos(nt)+Math.cos(W)*V*it),dt.push(B*.985+.01,.5+it*.49);if(st<gt)for(let it of[0,1]){let ot=st*3+it;K.push(ot,ot+1,ot+3,ot+1,ot+4,ot+3)}}let bt=Zn(ct,dt,null,K);bt.computeVertexNormals();let _t=bt.attributes.normal;for(let st=0;st<_t.count;st++)_t.setY(st,Math.abs(_t.getY(st))+.4);S.push(bt)}}let R=[];for(let L=12;L<me&&R.length<230;L+=mt(6,13)){if(x(L))continue;let N=Ft()<.6?-1:1,z=Bt(L,n(L,N)+N*mt(2.6,9));if(ii(z.x,z.z)<2)continue;let W=i(z.x,z.z);W<-.5||R.push([z.x,W-.1,z.z])}let E=(L,N)=>{let z=new Ii(jn(L.map(W=>W.index?W.toNonIndexed():W)),N,R.length);return z.castShadow=s.q!=="orta",z.receiveShadow=!0,z.frustumCulled=!1,o.add(z),z},b=E(M,e({color:"#8d7a62",r:.95})),w=E(S,e({map:r.palmiye,at:.4,side:ye,r:.7})),C=new Le;R.forEach((L,N)=>{C.position.set(...L),C.rotation.set(mt(-.07,.07),Ft()*6.3,mt(-.07,.07)),C.scale.setScalar(mt(.8,1.25)),C.updateMatrix(),b.setMatrixAt(N,C.matrix),w.setMatrixAt(N,C.matrix)});let y=[];for(let L=0;L<5200&&y.length<620;L++){let N=Ft()*me;if(x(N))continue;let z=Bt(N,_(N)+mt(3,85)),W=i(z.x,z.z);ii(z.x,z.z)<3.2||W<1.5||W>58||y.push([z.x,W-1.2,z.z,mt(.55,1.15)])}function _(L){return n(L,1)}zu(s,y,.95);let A=[],T=0;for(let L=0;L<4200&&T<165;L++){let N=Ft()*me;if(x(N))continue;let z=Bt(N,n(N,1)+mt(13,88)),W=mt(8,14),nt=mt(8,12);if(ii(z.x,z.z)<11||A.some(dt=>Math.hypot(dt[0]-z.x,dt[1]-z.z)<13))continue;let ct=i(z.x,z.z);ct>50||(T++,A.push([z.x,z.z]),d(z.x,z.z,W,nt,Ft()<.6?6.4:9.6,z.h+Math.PI/2+mt(-.2,.2),4,Ft()<.72?{y:ct-1.2,roof:mt(1.8,2.8)}:{y:ct-1.2,rich:1}))}p();let P=[],k=[],U=[];for(let L of Lt.bridges){for(let W=L[0]+10;W<L[1];W+=34){let nt=Bt(W,0),ct=Ce[ge(W)];l(P,ct*1.7,1.6,2.6,nt.x,nt.y-1.5,nt.z,nt.h,5);for(let dt of[-.55,.55]){let K=Bt(W,dt*ct);l(P,2.2,K.y+11,2.2,K.x,(K.y-11)/2-1.6,K.z,K.h,5)}}let N=L[0]+(L[1]-L[0])*.24,z=L[0]+(L[1]-L[0])*.76;for(let W of[N,z]){for(let ct of[-1,1]){let dt=Bt(W,ct*(Ce[ge(W)]+1.9));l(k,1.5,41,2,dt.x,dt.y+9,dt.z,dt.h),h.push([dt.x,dt.y+30,dt.z])}let nt=Bt(W,0);for(let ct of[11.5,27])l(k,Ce[ge(W)]*2+4.6,1.5,1.5,nt.x,nt.y+ct,nt.z,nt.h)}for(let W of[-1,1])for(let nt=L[0];nt<L[1];nt+=6){let ct=V=>V<N?1.5+27.5*Math.pow(Math.max(0,V-L[0])/(N-L[0]),1.4):V>z?1.5+27.5*Math.pow(Math.max(0,L[1]-V)/(L[1]-z),1.4):4+25*Math.pow(Math.abs(V-(N+z)/2)/((z-N)/2),2),dt=Bt(nt,W*(Ce[ge(nt)]+1.9)),K=Bt(nt+6,W*(Ce[ge(nt+6)]+1.9)),gt=dt.y+ct(nt),bt=K.y+ct(nt+6),_t=K.x-dt.x,st=bt-gt,B=K.z-dt.z,$=Math.hypot(_t,st,B),X=new Ae(.16,.16,$,7);X.rotateX(Math.PI/2),X.rotateX(-Math.asin(st/$)),X.rotateY(Math.atan2(_t,B)),X.translate((dt.x+K.x)/2,(gt+bt)/2,(dt.z+K.z)/2),U.push(X),l(U,.07,ct(nt)-1,.07,dt.x,dt.y+ct(nt)/2+.5,dt.z)}}t(P,e({map:r.beton,color:"#c7bfb2"})),t(k,e({color:"#8a4a3c",r:.55,m:.25})),t(U,e({color:"#7d5247",r:.5,m:.4}));{let z=[],W=[],nt=new Ae(2.3,3.6,30,24);nt.translate(-640,13,-330),z.push(nt);for(let bt of[7,18]){let _t=new Ae(3.4-bt*.043,3.52-bt*.043,4.2,24);_t.translate(-640,bt,-330),W.push(_t)}let ct=new Wn(2.8,3,20);ct.translate(-640,32.4,-330),W.push(ct),t(z,e({color:"#efeae0"})),t(W,e({color:"#a5382b"}));let dt=[];for(let bt=0;bt<34;bt++){let _t=Ft()*me,st=bt<6?{x:-640+mt(-14,14),z:-330+mt(-10,10)}:Bt(_t,-($n(ge(_t),-1)+mt(26,60))),B=new wr(mt(3,9),2),$=B.attributes.position;for(let X=0;X<$.count;X++){let V=1+.45*(Math.sin($.getX(X)*1.3+bt)*Math.cos($.getZ(X)*1.1+$.getY(X)*.9));$.setXYZ(X,$.getX(X)*V,$.getY(X)*V*.6,$.getZ(X)*V)}B.computeVertexNormals(),B.translate(st.x,-2.6,st.z),!(ii(st.x,st.z)<14)&&dt.push(B)}t(dt,e({map:r.kaya,color:"#b9aa98"}));let K=[],gt=[];for(let[bt,_t]of[[-120,-400],[90,-440],[-330,-420],[560,-120],[600,120],[-690,60],[330,-410],[-560,-370]]){let st=Zn([bt,1,_t,bt,13,_t,bt+5,2,_t+1.5,bt-.3,1.5,_t,bt-.3,10,_t,bt-4,1.8,_t-.8],null,null,[0,1,2,3,5,4]);st.computeVertexNormals(),K.push(st);let B=new Ae(1.1,.3,8,8);B.rotateZ(Math.PI/2),B.scale(1,.8,1),B.translate(bt+.5,-1.7,_t),gt.push(B)}t(K,e({color:"#f2ede2",side:ye})),t(gt,e({color:"#e4e4e0",r:.4}))}for(let L=70;L<me;L+=9){if(x(L)||Ft()<.8)continue;let N=Bt(L,n(L,1)+3.1);ii(N.x,N.z)<2.4||s.parked.push([N.x,i(N.x,N.z)+.25,N.z,N.h,Ft()*8|0,Ft()*6|0])}}var ys=[];function V1(s){let{mesh:t,S:e,H:i,side:n,t:r,scene:a,addBox:o,lamps:l,reds:u,M:h,std:f}=s,{put:c,flush:d}=Bu(s),p=[],x=(C,y,_)=>ii(C,y)>_&&!p.some(A=>Math.hypot(A[0]-C,A[1]-y)<A[2]+_*.8),g=[],m=[],v=[],M=[],S=[],R=[];for(let C=0;C<2600&&p.length<74;C++){let y=mt(-660,540),_=mt(-490,580),A=mt(30,64),T=mt(24,42),P=mt(11,22),k=Math.hypot(A,T)/2;if(!x(y,_,k+3.5))continue;p.push([y,_,k]);let U=Ft()<.25,L=i(y,_);if(c(y,_,A,T,P,0,U?0:5,{rich:1}),!U&&Ft()<.55){let N=Math.floor(A/8);for(let z=0;z<N;z++){let W=-A/2+z*A/N,nt=W+A/N;g.push(Zn([W,P,-T/2,nt,P,-T/2,W,P+3.6,-T/2,W,P,T/2,nt,P,T/2,W,P+3.6,T/2].map((ct,dt)=>ct+[y,L,_][dt%3]),null,null,[0,2,1,3,4,5,2,5,1,1,5,4,0,3,2,2,3,5]))}}if(Ft()<.34){let N=y+mt(-A*.3,A*.3),z=_+mt(-T*.3,T*.3),W=mt(36,64),nt=new Ae(1.5,2.6,W,20,1),ct=nt.attributes.uv;for(let dt=0;dt<ct.count;dt++)ct.setXY(dt,ct.getX(dt)*3,ct.getY(dt)*W/6);nt.translate(N,W/2,z),m.push(nt);for(let dt of[.965,.86]){let K=new Ae(1.62+(1-dt)*1.1,1.68+(1-dt)*1.1,2.2,20,1,!0);K.translate(N,W*dt,z),v.push(K)}u.push([N,W+1.2,z]),ys.push([N,W,z])}}d();for(let C=0;C<900&&M.length<54;C++){let y=mt(-560,440),_=mt(-400,480),A=mt(4.5,9);if(!x(y,_,A+3.5))continue;p.push([y,_,A]);let T=i(y,_);if(Ft()<.3){let P=new An(A,26,18);P.translate(y,T+A+2.4,_),M.push(P);for(let k=0;k<7;k++){let U=k/7*6.283,L=new Ae(.22,.22,A+2,7);L.translate(y+Math.cos(U)*A*.86,T+A/2,_+Math.sin(U)*A*.86),R.push(L)}}else{let P=mt(8,15),k=new Ae(A,A,P,30);k.translate(y,T+P/2-.5,_),M.push(k);let U=new Wn(A*1.01,A*.22,30);U.translate(y,T+P-.5+A*.11,_),M.push(U)}}t(g.map(C=>(C=C.toNonIndexed(),C.computeVertexNormals(),C)),e({color:"#7b7f80",r:.6,m:.35,side:ye})),t(m,e({map:r.beton,color:"#b4a79a"})),t(v,e({color:"#9c3b2e",side:ye})),t(M,e({color:"#b9b8b0",r:.48,m:.35}));let E=[[],[],[],[],[]];for(let C=10;C<me;C+=8.3){let y=Math.floor(C/84)%2?1:-1;if(Math.floor(C/42)%4===3)continue;let _=Bt(C,n(C,y)+y*3.4);if(ii(_.x,_.z)<2)continue;let A=1+(Ft()*3|0);for(let T=0;T<A;T++){let P=new $e(2.7,2.65,7.7);P.rotateY(_.h+mt(-.012,.012)),P.translate(_.x,_.y+1.3+T*2.68,_.z),E[Ft()*5|0].push(P)}}E.forEach((C,y)=>t(C,Vp(e,y)));for(let C of[60,430,740,1010,1330,1560,1860,2040]){let y=ge(C),_=$n(y,1)+2,A=$n(y,-1)+2,T=Bt(C,(_-A)/2),P=_+A;[[.34,7.4],[.24,8.1],[.42,8.9]].forEach(([k,U],L)=>{let N=new Ae(k,k,P+9,12);N.rotateZ(Math.PI/2),N.rotateY(T.h),N.translate(T.x+T.tx*(L-1)*.9,T.y+U,T.z+T.tz*(L-1)*.9),S.push(N)});for(let k of[_,-A])for(let U of[-.8,.8]){let L=Bt(C+U,k);o(R,.28,10,.28,L.x,L.y+4.4,L.z,T.h)}for(let k of[6.95,8.4])for(let U of[-.8,.8]){let L=Bt(C+U,(_-A)/2);o(R,P,.24,.2,L.x,T.y+k,L.z,T.h)}}let b=[];for(let C of[250,1230,1800]){let y=ge(C),_=$n(y,1)+7,A=$n(y,-1)+7,T=Bt(C,(_-A)/2);for(let k of[_,-A])for(let U of[-5,5]){let L=Bt(C+U,k);o(b,.9,26,.9,L.x,L.y+11,L.z,T.h)}for(let k of[-5,5]){let U=Bt(C+k,(_-A)/2);o(b,_+A+24,1.8,1,U.x,T.y+24.6,U.z,T.h);for(let L=-6;L<=6;L++){let N=Bt(C+k,(_-A)/2+L*(_+A)/13);o(b,.2,1.6,.2,N.x,T.y+26.2,N.z,T.h)}o(b,_+A+24,.2,.2,U.x,T.y+27,U.z,T.h)}let P=Bt(C,3);o(R,4,2.4,7,P.x,T.y+22.6,P.z,T.h),o(R,.1,9,.1,P.x,T.y+16.5,P.z),u.push([T.x,T.y+28,T.z])}t(S,e({color:"#a59d8b",r:.42,m:.6})),t(R,e({color:"#5e6466",r:.55,m:.5})),t(b,e({color:"#b8842a",r:.6,m:.2}));let w=[];for(let C=0;C<900&&w.length<90;C++){let y=mt(-560,440),_=mt(-400,480);ii(y,_)>9&&!p.some(A=>Math.hypot(A[0]-y,A[1]-_)<A[2]+2)&&w.push([y,i(y,_)-.1,_,mt(.8,1.4)])}zu(s,w)}var _s=[],Hp=(s,t,e)=>{if(!s)return null;let i=new ke;if(i.setAttribute("position",new Ve(s.p,3)),i.setAttribute("normal",new Ve(s.n,3)),i.setIndex(new Ve(s.i,1)),t==="glass"){let n=e?s.c.slice():s.c;if(e)for(let r=3;r<n.length;r+=4)n[r]=Math.max(n[r],n[r-3]>.1&&n[r-2]<.05?.6:.9);i.setAttribute("color",new Ve(n,4))}else if(t!=="paint"){let n=s.p.length/3,r=new Float32Array(n*3);for(let a=0;a<n;a++)r.set(s.c.subarray(a*4,a*4+3),a*3);i.setAttribute("color",new Ve(r,3)),i.setAttribute("rm",new Ve(s.r,4,!0))}return i},Ou=[-1,5,1,8];function xc(s){typeof s=="string"&&(s=Qe.findIndex(d=>d.id===s));let t=!!Pe.car.m[s].paint[0],e=!!Pe.car.m[s].paint[1];if(_s[s]&&_s[s].has0===t&&_s[s].has1===e)return _s[s];let i=Pe.car.m[s],n=Pe.car.meta[s],r=_s[s]&&_s[s].has1===e?_s[s]:null,a={i:s,has0:t,has1:e,lod:[],wh:[]};for(let d of[0,1,2]){if(r&&r.lod[d]&&!(d===0&&t)){a.lod[d]=r.lod[d],a.wh[d]=r.wh[d];continue}let p=d===0&&!t?1:d,x={};for(let m of["paint","det","int","hl","tl","glass","sw"]){let v=Hp(i[m]&&i[m][p],m,p);v&&(x[m]=v)}a.lod[d]=x;let g=i.w0[p];a.wh[d]=Hp(g,"det",p)}let o=d=>n.w.find(p=>p[0]===d),l=o("Wheel_FL"),u=o("Wheel_RL"),h=n.bb[0],f=n.bb[1];a.wb=[l[3],u[3]],a.tr=[l[1],u[1]],a.wr=l[2],a.wrr=u[2],a.top=f[1],a.len=f[2]-h[2],a.zf=f[2],a.zb=h[2],a.wd=Math.min(1.02,f[0]-.06);let c=n.sw.t;return a.sw=n.sw,a.hood=[0,n.hy+.25,l[3]-.35],a.eye=[c[0],c[1]+.33,c[2]-.56],a.front=[0,.55,f[2]+.12],a.hl=n.hl,a.tl=n.tl,a.ex=n.ex||[.45,.3,h[2]+.1],a.exc=Math.abs(a.ex[0])<.12,a.back=[h[2],n.tl[1]],a.fr=[n.hl[2],n.hl[1]],_s[s]=a}var H1=`uniform vec4 uI[6];uniform float uD;varying float vC;
float dh(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,17.7)))*43758.5);}
float dn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z);}
void ezik(inout vec3 p,inout vec3 n){vC=0.;if(uI[0].w+uI[1].w+uI[2].w+uI[3].w+uI[4].w+uI[5].w<.004)return;vec3 q=p,b=vec3(0.);float t=0.;for(int i=0;i<6;i++){vec4 I=uI[i];if(I.w<.004)continue;float k=smoothstep(1.15,.05,distance(q*vec3(1.,1.15,1.),I.xyz*vec3(1.,1.15,1.)))*I.w;if(k<=0.)continue;b+=normalize(vec3(0.,.55,I.z*.45)-I.xyz)*k;t+=k;}
 if(t<=0.)return;float hz=step(.99,uD),mx=mix(.23,.36,hz),yn=mix(.075,.2,hz);b*=min(1.,mx/max(length(b),.001));b.x=clamp(b.x,-yn,yn);t=min(t,mix(.3,.6,hz));float yv=mix(smoothstep(.42,.85,min(abs(q.z-1.38),abs(q.z+1.38))),1.,max(hz,smoothstep(.8,1.05,q.y)));b*=mix(.12,1.,yv);t*=mix(.3,1.,yv);vec3 w=vec3(dn(q*6.3),dn(q*6.3+31.),dn(q*6.3+77.))-.5;p+=b*(.95+dn(q*4.7)*.8)+w*t*.55;n=normalize(n+w*min(1.,t*4.2)*1.7);vC=min(1.,t*3.2);}
`,Gu=(s,t="")=>s.replace("#include <common>",`#include <common>
`+H1+t).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 dP=position;ezik(dP,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=dP;"),Wp=()=>({uI:{value:[...Array(6)].map(()=>new De(0,0,0,0))},uD:{value:0},uB:{value:0}}),qp=`float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`;function Vu(s,t,e,i=Wp()){let n={uK:{value:e||0},uC:{value:new It},uH:{value:0},uT:{value:0},...i},r=new It(t),a=r.r*.3+r.g*.6+r.b*.1;n.uC.value.set(a>.3?"#14161b":"#dfe2e6");let o={color:r},l=s==="yuksek"?new _a({...o,roughness:.42,metalness:.55,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1}):s==="orta"?new _i({...o,roughness:.22,metalness:.42,envMapIntensity:1.08}):new zi(o);return l.onBeforeCompile=u=>{Object.assign(u.uniforms,n),u.vertexShader=Gu(u.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),u.fragmentShader="varying vec3 vP;varying float vC;uniform float uK,uD,uH,uT,uB;uniform vec3 uC;"+qp+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float k=0.;float ax=abs(vP.x);if(uK>.5&&uK<1.5)k=step(.1,ax)*step(ax,.3);else if(uK<2.5&&uK>1.5)k=step(vP.y,.6);else if(uK<3.5&&uK>2.5)k=step(.0,sin((vP.z*1.+vP.y*1.6)*3.4))*step(vP.z,.6)*step(-1.7,vP.z);else if(uK<4.5&&uK>3.5){vec2 h=vec2(vP.z,vP.y+vP.x*.8)*7.;h.x+=.5*mod(floor(h.y),2.);vec2 f=abs(fract(h)-.5);k=step(max(f.x,f.y),.36)*smoothstep(.9,-1.2,vP.z);}else if(uK>4.5)k=step(.52,nn(vec2(vP.z*2.2+vP.x,vP.y*9.+vP.z*4.)))*step(vP.z,1.1);
  diffuseColor.rgb=mix(diffuseColor.rgb,uC,k);
  float sx=nn(vec2(vP.z*3.,vP.y*46.+vP.x*9.)),sy=nn(vP.zy*13.+vP.x*7.);float dmg=smoothstep(.72,1.02,sx*.5+sy*.42+vC*.4-(1.-uD)*.36)*step(.02,uD+vC)*.72;
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.2,.2,.205),vec3(.085,.08,.078),sy),dmg);float is=clamp(uB*1.25-nn(vP.zx*2.3+vP.y)*.35,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.011,.01),is);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.62,max(dmg,is));`).replace("#include <clearcoat_pars_fragment>","#include <clearcoat_pars_fragment>").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat*=1.-max(dmg,is);
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.35,.6,.8)*uH*(smoothstep(.16,0.,abs(vP.z-3.+uT*6.))*1.5+.05);`)},l.customProgramCacheKey=()=>"boya4"+s,l.u=n,l}function Ya(s,t,e={}){let i=s==="dusuk",n=i?new zi({vertexColors:!0}):new _i({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:e.env||1});return n.onBeforeCompile=r=>{t&&(Object.assign(r.uniforms,t),r.vertexShader=Gu(r.vertexShader)),r.vertexShader=`attribute vec4 rm;varying vec2 vR;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=rm.xy;`).replace("vec3 transformed=dP;","vec3 transformed=dP;vR=rm.xy;"),r.fragmentShader=`varying vec2 vR;uniform float uB;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vR.x,.85,__B);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vR.y*(1.-__B);").replace("#include <color_fragment>",`#include <color_fragment>
`+(i?"diffuseColor.rgb*=1.-vR.y*.35;":"")+"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.012,.011),__B);").replace(/__B/g,t?"uB*.92":"0.")},n.customProgramCacheKey=()=>"det4"+s+(t?1:0),n}function Hu(s,t){let e=s==="dusuk",i=e?new zi({vertexColors:!0,transparent:!0}):new _i({vertexColors:!0,roughness:.03,metalness:0,transparent:!0,envMapIntensity:s==="yuksek"?1.25:1.1,premultipliedAlpha:!0,side:Bi});return i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=Gu(n.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),n.fragmentShader="varying vec3 vP;uniform float uD,uB;"+qp+`float cat(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(hh(i+g),hh(i+g+7.));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float cr=0.;if(uD>.3){float w=smoothstep(.3,1.,uD);cr=(1.-smoothstep(.015,.07,cat(vP.zy*vec2(4.,6.)+vP.x*3.)))*step(nn(vP.zy*1.7+vP.x),.25+w*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.6,.62),cr*.8);diffuseColor.a=max(diffuseColor.a,cr*.75);}diffuseColor.rgb*=1.-uB*.8;`).replace("#include <opaque_fragment>",e?"#include <opaque_fragment>":"gl_FragColor=vec4(totalDiffuse*diffuseColor.a+totalSpecular,min(1.,diffuseColor.a+dot(totalSpecular,vec3(.33))));").replace("#include <premultiplied_alpha_fragment>",e?"#include <premultiplied_alpha_fragment>":"")},i.customProgramCacheKey=()=>"cam4"+s,i}var Wu=(s,t,e)=>{let i=Wp(),n=Vu(s,t,e,i);return{dm:i,paint:n,det:Ya(s,i),glass:Hu(s,i)}};function qu(s,t,e,i,n){let r=new hi;for(let[a,o]of[["paint",e.paint],["det",e.det],["int",e.det],["hl",i],["tl",n],["glass",e.glass]]){let l=s.lod[t][a];if(!l)continue;let u=new ne(l,o);u.name=a,u.castShadow=a==="paint"||a==="det",u.receiveShadow=a!=="hl"&&a!=="tl",a==="glass"&&(u.renderOrder=3),r.add(u)}if(t===0&&s.lod[0].sw){let a=new hi,o=new ne(s.lod[0].sw,e.det);a.position.set(...s.sw.t),a.quaternion.set(...s.sw.r),o.name="sw",a.add(o),a.name="swp",r.add(a),r.userData.sw=o}return r}var pi=(s,t)=>s+Math.random()*(t-s),Ln=(s,t)=>{let e=new Tn(new Float32Array(s*t),t);return e.setUsage(Ks),e},Xu=(s,t)=>{for(let e of s)e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0},Yu=()=>{let s=new Ws,t=new He(1,1);return s.index=t.index,s.setAttribute("position",t.attributes.position),s.setAttribute("uv",t.attributes.uv),s},vc=class{constructor(t,e){this.n=e,this.L=[];let i=this.g=Yu();this.p=Ln(e,4),this.k=Ln(e,4),this.c=Ln(e,4),this.y=Ln(e,1),i.setAttribute("ip",this.p),i.setAttribute("ik",this.k),i.setAttribute("ic",this.c),i.setAttribute("iy",this.y),this.u={t:{value:Pe.tex.patlama},sun:{value:new It(1,1,1)},amb:{value:new It(.4,.4,.4)},fog:{value:new It},fd:{value:0}};let n=new we({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Lr,blendSrc:Dr,blendDst:Xs,vertexShader:`attribute vec4 ip,ik,ic;attribute float iy;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;uniform float fd;vec2 cell(float f,vec2 q){return (vec2(mod(f,6.),5.-floor(f/6.))+q)/6.;}
void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);vec2 e=mat2(o,s,-s,o)*position.xy*ip.w;m.xy+=e;sf=(ip.y+e.y-iy)/max(.25,ip.w*.2);gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.38,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}
 vec2 q=uv*.984+.008;if(ik.z<0.)q.x=1.-q.x;float f=clamp(ik.x,0.,35.),i=floor(f);w=f-i;a=cell(i,q);b=cell(min(35.,i+1.),q);h=ik.w;c=ic;c.a*=smoothstep(1.2,5.2,-m.z);fg=1.-exp(-fd*fd*m.z*m.z);}`,fragmentShader:`uniform sampler2D t;uniform vec3 sun,amb,fog;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;void main(){vec3 s=mix(texture2D(t,a).rgb,texture2D(t,b).rgb,w);float al=smoothstep(.04,.96,s.r)*c.a*clamp(sf,0.,1.);if(al<.004)discard;
 vec3 q=c.rgb*(amb+sun*s.b*s.b*.8);q=mix(q,fog,fg);float e=s.g*h;vec3 f=vec3(smoothstep(.1,.5,e)*2.9,smoothstep(.24,.86,e)*2.1,smoothstep(.55,1.15,e)*1.5)*(.35+e);gl_FragColor=vec4((q+f)*al,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new ne(i,n),this.m.frustumCulled=!1,this.m.renderOrder=18,t.add(this.m)}add(t){this.L.length>=this.n&&this.L.shift();let e={x:0,y:0,z:0,vx:0,vy:0,vz:0,L:1,s0:1,s1:2,f0:0,f1:35,rot:0,vr:0,fl:Math.random()<.5?1:-1,r:.3,g:.3,b:.3,a:1,h:1,dr:0,dl:0,gy:-1e4,...t};e.l=0,this.L.push(e)}update(t){let e=this.p.array,i=this.k.array,n=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.dl>0)return a.dl-=t,!0;if(a.l+=t,a.l>=a.L)return!1;if(a.dr){let u=Math.exp(-a.dr*t);a.vx*=u,a.vy*=u,a.vz*=u}a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.rot+=a.vr*t;let o=a.l/a.L,l=r++*4;return e[l]=a.x,e[l+1]=a.y,e[l+2]=a.z,e[l+3]=a.s0+(a.s1-a.s0)*(1-(1-o)*(1-o)),i[l]=a.f0+(a.f1-a.f0)*o,i[l+1]=a.rot,i[l+2]=a.fl,i[l+3]=a.h,this.y.array[r-1]=a.gy,n[l]=a.r,n[l+1]=a.g,n[l+2]=a.b,n[l+3]=a.a*Math.min(1,a.f0>3?o*9:1)*(o>.62?1-(o-.62)/.38:1),!0}),this.g.instanceCount=r,this.m.visible=r>0,Xu([this.p,this.k,this.c,this.y],r)}},yc=class{constructor(t,e){this.n=e,this.L=[];let i=this.g=Yu();this.a=Ln(e,4),this.b=Ln(e,3),this.c=Ln(e,3),i.setAttribute("ia",this.a),i.setAttribute("ib",this.b),i.setAttribute("ic",this.c);let n=new we({transparent:!0,depthWrite:!1,blending:Si,vertexShader:"attribute vec4 ia;attribute vec3 ib,ic;varying vec2 u;varying vec3 c;void main(){vec4 p=viewMatrix*vec4(ia.xyz,1.),q=viewMatrix*vec4(ib,1.);vec2 d=p.xy-q.xy;float l=length(d);d=l>1e-4?d/l:vec2(0.,1.);vec4 m=mix(q,p,uv.y);float w=max(ia.w,-m.z*.0011);m.xy+=vec2(-d.y,d.x)*position.x*w+d*(uv.y-.5)*w;gl_Position=projectionMatrix*m;u=uv;c=ic*(ia.w/w);}",fragmentShader:`varying vec2 u;varying vec3 c;void main(){float a=1.-abs(u.x*2.-1.);gl_FragColor=vec4(c*a*a*(.15+.85*u.y),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new ne(i,n),this.m.frustumCulled=!1,this.m.renderOrder=21,t.add(this.m)}add(t,e,i,n,r,a,o,l,u=.035,h=1,f=null){this.L.length>=this.n&&this.L.shift(),this.L.push({x:t,y:e,z:i,vx:n,vy:r,vz:a,l:0,L:o,gy:l,w:u,k:h,c:f})}burst(t,e,i,n,r,a,o,l=0,u=0,h=.7){for(let f=0;f<n;f++){let c=pi(0,6.283),d=r*Math.pow(Math.random(),.6);this.add(t,e,i,Math.cos(c)*d+l,pi(.1,1)*a,Math.sin(c)*d+u,pi(.3,1)*h,o,pi(.022,.05),pi(.7,1.4))}}update(t){let e=this.a.array,i=this.b.array,n=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.l+=t,a.l>=a.L)return!1;a.vy-=17*t;let o=Math.exp(-.9*t);a.vx*=o,a.vz*=o,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<a.gy+.03&&a.vy<0&&(a.y=a.gy+.03,a.vy*=-.38,a.vx*=.6,a.vz*=.6);let l=a.l/a.L,u=.028,h=r*3,f=r++*4;e[f]=a.x,e[f+1]=a.y,e[f+2]=a.z,e[f+3]=a.w,i[h]=a.x-a.vx*u,i[h+1]=a.y-a.vy*u,i[h+2]=a.z-a.vz*u;let c=a.k*(1-l*l)*3.4;return a.c?(n[h]=c*a.c.r+c*.3,n[h+1]=c*a.c.g+c*.3,n[h+2]=c*a.c.b+c*.3,!0):(n[h]=c*1.5,n[h+1]=c*(.95-.72*l),n[h+2]=c*Math.max(0,.55-.95*l),!0)}),this.g.instanceCount=r,this.m.visible=r>0,Xu([this.a,this.b,this.c],r)}},_c=class{constructor(t,e,i){this.n=e,this.L=[];let n=new $e(1,.09,.7,3,1,2),r=n.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getZ(a);r.setY(a,r.getY(a)+Math.sin(o*4+1)*.12+l*l*.35),r.setX(a,o+Math.sin(l*7+o*3)*.16),r.setZ(a,l+Math.sin(o*5)*.13)}n.computeVertexNormals(),this.m=new Ii(n,i,e),this.m.frustumCulled=!1,this.m.count=0,this.m.setColorAt(0,new It(1,1,1)),this.m.castShadow=!0,t.add(this.m),this.o=new Le,this.c=new It}add(t,e,i,n,r,a,o,l,u,h=4,f=null){if(this.L.length>=this.n){let d=this.L.shift();d.w=null}let c={x:t,y:e,z:i,vx:n,vy:r,vz:a,s:[o*pi(.6,1.4),o*pi(.7,1.5),o*pi(.4,1.1)],r:pi(.8,1.2)*l.r,g:pi(.8,1.2)*l.g,b:pi(.8,1.2)*l.b,rx:pi(0,6),ry:pi(0,6),wx:pi(-14,14),wy:pi(-9,9),l:h*pi(.7,1.1),gy:u,w:f};return this.L.push(c),c}update(t,e){let i=0,n=this.o;this.L=this.L.filter(r=>{if(r.l-=t,r.l<=0)return!1;r.vy-=20*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t;let a=r.w?r.w.r:.05;if(r.y<r.gy+a&&r.vy<0){r.y=r.gy+a;let l=r.w?.56:.34;r.vy<-1.6?(r.vy*=-l,r.wx*=.7,r.wy=pi(-6,6)):(r.vy=0,r.wx*=Math.exp(-t*(r.w?1:9)),r.wy*=Math.exp(-t*6));let u=Math.exp(-t*(r.w?.5:3.2));r.vx*=u,r.vz*=u}r.rx+=r.wx*t,r.ry+=r.wy*t;let o=Math.min(1,r.l*3);return n.position.set(r.x,r.y,r.z),r.w?(n.rotation.set(r.rx,r.ry,r.vy===0?0:r.wy*.06,"YXZ"),n.scale.setScalar(r.w.r*o),n.updateMatrix(),e(r.w.m,n.matrix),!0):(n.rotation.set(r.rx,r.ry,r.rx*.7),n.scale.set(r.s[0]*o,r.s[1]*o,r.s[2]*o),n.updateMatrix(),this.m.setMatrixAt(i,n.matrix),this.m.setColorAt(i++,this.c.setRGB(r.r,r.g,r.b)),!0)}),this.m.count=i,this.m.visible=i>0,i&&(this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor.needsUpdate=!0)}},Mc=class{constructor(t,e=26){let i=document.createElement("canvas");i.width=i.height=256;let n=i.getContext("2d"),r=n.createImageData(256,256),a=[...Array(64)].map(()=>pi(.55,1));for(let l=0;l<256;l++)for(let u=0;u<256;u++){let h=(u-128)/128,f=(l-128)/128,c=Math.hypot(h,f),d=(Math.atan2(f,h)/6.2832+.5)*64,p=d|0,x=d-p,g=a[p%64]*(1-x)+a[(p+1)%64]*x,m=Math.max(0,1-Math.pow(c/g,1.5))*(.8+.2*Math.random());r.data[(l*256+u)*4+3]=Math.min(255,m*300)}n.putImageData(r,0,0);let o=new He(1,1);o.rotateX(-Math.PI/2),this.m=new Ii(o,new ti({map:new hn(i),color:"#0a0908",transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),e),this.m.frustumCulled=!1,this.m.renderOrder=1.3,this.n=e,this.i=0,this.o=new Le,this.clear(),t.add(this.m)}clear(){let t=new fe().makeScale(0,0,0);for(let e=0;e<this.n;e++)this.m.setMatrixAt(e,t);this.m.instanceMatrix.needsUpdate=!0}add(t,e,i,n,r=0,a=0){let o=this.o;o.position.set(t,e+.045,i),o.rotation.set(r,a,0,"YXZ"),o.scale.set(n,1,n*pi(.8,1.2)),o.updateMatrix(),this.m.setMatrixAt(this.i=(this.i+1)%this.n,o.matrix),this.m.instanceMatrix.needsUpdate=!0}},Sc=class{constructor(t,e=48){let i=this.g=Yu();this.a=Ln(e,4),this.b=Ln(e,4),this.c=Ln(e,3),i.setAttribute("ia",this.a),i.setAttribute("ib",this.b),i.setAttribute("ic",this.c),this.n=e,this.i=0,this.u={t:{value:0}};let n=new we({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Si,vertexShader:"attribute vec4 ia,ib;attribute vec3 ic;varying vec2 u;varying vec3 c;varying float s;void main(){vec4 p=viewMatrix*vec4(ia.xyz,1.),q=viewMatrix*vec4(ib.xyz,1.);vec2 d=q.xy-p.xy;float l=length(d);d=l>.02?d/l:vec2(0.,-1.);vec4 m=mix(p,q,uv.y);m.xy+=vec2(-d.y,d.x)*position.x*ia.w*2.+d*(uv.y-.5)*ia.w*1.1;gl_Position=projectionMatrix*m;u=uv;c=ic;s=ib.w;}",fragmentShader:`uniform float t;varying vec2 u;varying vec3 c;varying float s;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=u.y,x=(u.x-.5)*2.;float w=n(vec2(x*2.+s,y*5.-t*15.+s*7.)),e=n(vec2(x*5.+s,y*11.-t*26.));x+=(w-.5)*.55*y;float r=mix(.42,.95,smoothstep(0.,.22,y))*(1.-y*.72);float b=smoothstep(r,r*.15,abs(x))*(1.-smoothstep(.35,1.,y+(w-.5)*.45));float k=smoothstep(r*.42,0.,abs(x))*(1.-smoothstep(.08,.62,y+(e-.5)*.3));k*=.75+.45*smoothstep(.25,1.,sin(y*34.-t*8.));gl_FragColor=vec4(c*b*(1.5+e)+vec3(2.6,2.7,3.)*k*(.45+c*.6),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new ne(i,n),this.m.frustumCulled=!1,this.m.renderOrder=19,t.add(this.m)}begin(t){this.i=0,this.u.t.value=t%100}add(t,e,i,n,r,a,o,l,u){if(this.i>=this.n)return;let h=this.i++*4,f=h/4*3,c=this.a.array,d=this.b.array,p=this.c.array;c[h]=t,c[h+1]=e,c[h+2]=i,c[h+3]=o,d[h]=n,d[h+1]=r,d[h+2]=a,d[h+3]=u,p[f]=l.r,p[f+1]=l.g,p[f+2]=l.b}end(){this.g.instanceCount=this.i,this.m.visible=this.i>0,Xu([this.a,this.b,this.c],this.i)}},Xp=s=>new we({uniforms:{c:{value:new It(s)},a:{value:1},h:{value:0},t:{value:0}},transparent:!0,depthWrite:!1,side:Bi,blending:Si,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a,h,t;varying vec3 n,v,p;float hx(vec2 q){vec2 r=vec2(1.,1.732),g=r*.5,A=mod(q,r)-g,B=mod(q-g,r)-g;vec2 k=dot(A,A)<dot(B,B)?A:B;k=abs(k);return max(dot(k,normalize(r)),k.x);}
void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.6);float e=smoothstep(.4,.49,hx(vec2(atan(p.x,p.z)*4.6,p.y*6.5)));float s=.5+.5*sin(p.y*7.-t*4.+p.z*2.);gl_FragColor=vec4(c*a*(f*.75+e*(f*.8+.05+.07*s)+h*(e*.7+.12)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),Yp=s=>new we({uniforms:{c:{value:new It(s)},a:{value:1},t:{value:0}},transparent:!0,depthWrite:!1,side:ye,blending:Si,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 c;uniform float a,t;varying vec2 u;float h(float x){return fract(sin(x*91.7)*4375.5);}float n(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}void main(){float d=length(u),q=atan(u.y,u.x)*7.;float w=n(q+t*3.)*.6+n(q*3.1-t*5.)*.4;float r=smoothstep(.55+.2*w,.95,d)*smoothstep(1.,.965,d);float k=smoothstep(.93,.965,d)*smoothstep(1.,.975,d);gl_FragColor=vec4((c*r*(.35+.6*w)+vec3(1.,.95,1.)*k*.9)*a,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});function Kp(s){let t=Tr,e=new t(.98,.075,6,6);e.rotateZ(Math.PI/6);let i=new t(.84,.022,5,30),n=new Ae(.62,.78,.1,24),r=new Tr(.6,.035,5,28).rotateX(Math.PI/2).translate(0,.06,0),a=o=>s?new _i(o):new zi({color:o.color});return{halka:[e,a({color:"#8b9299",roughness:.28,metalness:.85})],ic:[i,new ti({color:"#fff"})],taban:[n,a({color:"#2a2d31",roughness:.5,metalness:.5})],isik:[r,new ti({color:"#fff"})]}}var W1={gudum(s){s.beginPath(),s.arc(.12,-.12,.36,0,7),s.fill(),s.lineWidth=.13,s.beginPath(),s.arc(.12,-.12,.62,2,3.9),s.stroke(),s.beginPath(),s.moveTo(-.38,.3),s.lineTo(-.78,.72),s.moveTo(-.1,.48),s.lineTo(-.36,.8),s.moveTo(-.58,.02),s.lineTo(-.84,.26),s.stroke()},dalga(s){s.lineWidth=.15;for(let t of[.3,.56,.82])s.beginPath(),s.arc(0,0,t,-.75,.75),s.stroke(),s.beginPath(),s.arc(0,0,t,Math.PI-.75,Math.PI+.75),s.stroke();s.beginPath(),s.arc(0,0,.13,0,7),s.fill()},atis(s){for(let t of[-.52,0,.52])s.beginPath(),s.moveTo(t,-.78+Math.abs(t)*.5),s.lineTo(t+.19,-.2+Math.abs(t)*.5),s.lineTo(t+.11,.5),s.lineTo(t-.11,.5),s.lineTo(t-.19,-.2+Math.abs(t)*.5),s.fill()},simsek(s){s.beginPath(),s.moveTo(.2,-.86),s.lineTo(-.5,.12),s.lineTo(-.06,.12),s.lineTo(-.24,.86),s.lineTo(.52,-.2),s.lineTo(.06,-.2),s.closePath(),s.fill()},mayin(s){s.beginPath(),s.arc(0,0,.4,0,7),s.fill(),s.lineWidth=.15;for(let t=0;t<8;t++){let e=t*Math.PI/4+.39;s.beginPath(),s.moveTo(Math.cos(e)*.4,Math.sin(e)*.4),s.lineTo(Math.cos(e)*.78,Math.sin(e)*.78),s.stroke()}},nitro(s){s.lineWidth=.2,s.lineJoin="miter";for(let t of[-.5,0,.5])s.beginPath(),s.moveTo(-.56,t+.32),s.lineTo(0,t-.14),s.lineTo(.56,t+.32),s.stroke()},kalkan(s){s.lineWidth=.15,s.beginPath(),s.moveTo(0,-.8),s.lineTo(.66,-.52),s.quadraticCurveTo(.66,.42,0,.84),s.quadraticCurveTo(-.66,.42,-.66,-.52),s.closePath(),s.stroke(),s.beginPath(),s.moveTo(0,-.5),s.lineTo(.36,-.34),s.quadraticCurveTo(.36,.24,0,.5),s.closePath(),s.fill()},tamir(s){s.beginPath(),s.rect(-.2,-.72,.4,1.44),s.rect(-.72,-.2,1.44,.4),s.fill()}};function wc(s,t,e,i,n,r){s.save(),s.translate(e,i),s.scale(n,n),s.fillStyle=s.strokeStyle=r,s.lineCap="butt",W1[t](s),s.restore()}var Ku={};function ju(s){if(!Ku[s]){let t=document.createElement("canvas");t.width=t.height=96,wc(t.getContext("2d"),s,48,48,42,wi[s].col),Ku[s]=t.toDataURL()}return Ku[s]}var mn=s=>new It(s),q1=(s,t,e)=>s+(t-s)*e,Y=(s,t)=>s+Math.random()*(t-s),X1=mn("#000"),pn={};for(let s of Zs)pn[s]=mn(wi[s].col);var Zu=class{constructor(t,e){this.n=e;let i=new Ws,n=new He(1,1);i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("uv",n.attributes.uv);let r=o=>{let l=new Tn(new Float32Array(e*o),o);return l.setUsage(Ks),l};this.p=r(4),this.c=r(4),this.k=r(3),i.setAttribute("ip",this.p),i.setAttribute("ic",this.c),i.setAttribute("ik",this.k);let a=new we({uniforms:{t:{value:t},me:{value:-1}},transparent:!0,depthWrite:!1,blending:Lr,blendSrc:Dr,blendDst:Xs,vertexShader:"uniform float me;attribute vec4 ip,ic;attribute vec3 ik;varying vec2 u;varying vec4 c;void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);m.xy+=mat2(o,s,-s,o)*position.xy*ip.w;gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.5,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}float i=ik.x;if(ik.z>=0.?abs(ik.z-me)>.5:(ik.z<-1.5&&abs(-ik.z-2.-me)<.5))gl_Position=vec4(9.,9.,9.,1.);u=(vec2(mod(i,8.),3.-floor(i/8.))+uv*.96+.02)/vec2(8.,4.);float f=exp(-pow(max(0.,-m.z)*.0028,2.));c=vec4(ic.rgb*f,ic.a*f);}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec4 c;void main(){vec4 a=texture2D(t,u);gl_FragColor=vec4(c.rgb*a.a,a.a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.m=new ne(i,a),this.m.frustumCulled=!1,this.m.renderOrder=20,this.g=i,this.i=0}begin(){this.i=0}add(t,e,i,n,r,a,o,l,u,h,f=-1){let c=this.i;if(c>=this.n)return;this.i++;let d=this.p.array,p=this.c.array,x=c*4;d[x]=t,d[x+1]=e,d[x+2]=i,d[x+3]=n,p[x]=r,p[x+1]=a,p[x+2]=o,p[x+3]=l;let g=this.k.array;g[c*3]=u,g[c*3+1]=h||0,g[c*3+2]=f}end(){this.g.instanceCount=this.i;for(let t of[this.p,this.c,this.k])t.clearUpdateRanges(),t.addUpdateRange(0,this.i*t.itemSize),t.needsUpdate=!0}};function Y1(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d"),e=128,i=(a,o)=>{t.save(),t.translate(a%8*e+64,(a>>3)*e+64),t.beginPath(),t.rect(-63,-63,126,126),t.clip(),o(),t.restore()},n=a=>{let o=t.createRadialGradient(0,0,0,0,0,62);a.forEach(([l,u])=>o.addColorStop(l,`rgba(255,255,255,${u})`)),t.fillStyle=o,t.fillRect(-64,-64,128,128)};i(0,()=>n([[0,1],[.12,.75],[.35,.22],[.7,.05],[1,0]])),i(1,()=>{t.strokeStyle="#fff",t.lineWidth=6,t.beginPath(),t.arc(0,0,54,0,7),t.stroke()}),i(2,()=>n([[0,.7],[.5,.42],[1,0]])),i(3,()=>{n([[0,1],[.08,.6],[.25,.1],[1,0]]);let a=t.createLinearGradient(-62,0,62,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(-62,-2.5,124,5)}),i(5,()=>{t.strokeStyle="#fff",t.lineWidth=4;for(let a=0;a<3;a++)t.beginPath(),t.arc(0,0,50,a*2.094+.25,a*2.094+1.55),t.stroke()}),i(6,()=>{t.strokeStyle="#fff",t.lineWidth=4,t.beginPath(),t.arc(0,0,46,0,7),t.stroke(),t.lineWidth=5;for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.beginPath(),t.moveTo(0,-58),t.lineTo(0,-40),t.stroke()}),i(4,()=>{let a=t.createLinearGradient(-60,0,60,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"#fff"),t.fillStyle=a,t.fillRect(-60,-4,120,8)}),Zs.forEach((a,o)=>i(8+o,()=>{t.shadowColor="rgba(255,255,255,.55)",t.shadowBlur=9,wc(t,a,0,0,52,"#fff"),t.shadowBlur=0,wc(t,a,0,0,52,"#fff")}));for(let a=0;a<12;a++)i(16+a,()=>{t.fillStyle="#fff",t.beginPath(),t.moveTo(-34,-46),t.lineTo(34,-46),t.lineTo(34,12),t.lineTo(0,46),t.lineTo(-34,12),t.fill(),t.globalCompositeOperation="destination-out",t.font='900 52px "Barlow Condensed",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(a+1,0,-14)});let r=new hn(s);return r.colorSpace=Ki,r}var $u=class extends tn{constructor(){super(),this.u={t:{value:null},toneMappingExposure:{value:1},b:{value:0},sat:{value:1},tm:{value:0},vg:{value:1}},this.q=new vs(new we({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float b,sat,tm,vg;
#include <tonemapping_pars_fragment>
void main(){vec2 d=u-vec2(.5,.47);float r=dot(d,d);vec3 c=texture2D(t,u).rgb;if(b>.01){float k=b*smoothstep(.03,.34,r)*.075;for(int i=1;i<9;i++)c+=texture2D(t,u-d*k*float(i)/8.).rgb;c/=9.;}
  c=ACESFilmicToneMapping(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c*vec3(.965,1.,1.05),c*vec3(1.03,1.,.965),smoothstep(.05,.75,l));c*=1.-vg*r*.55;c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(u+tm,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;gl_FragColor=vec4(c,1.);}`})),this.needsSwap=!1,this.renderToScreen=!0}render(t,e,i){this.u.t.value=i.texture,this.u.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(null),this.q.render(t)}},Qu=class extends tn{constructor(t){super(),this.w=t,this.needsSwap=!1}render(t,e,i){t.setRenderTarget(i),this.w.drawViews(i.width,i.height)}},Ju=(s,t=ye)=>new we({uniforms:{c:{value:mn(s)},a:{value:1}},transparent:!0,depthWrite:!1,side:t,blending:Si,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float g=step(.93,fract(p.y*6.))*.25;gl_FragColor=vec4(c*(f*1.15+.03+g*f*.6)*a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),K1=(s,t)=>({domElement:s,shadowMap:{},info:{memory:{},render:{}},setPixelRatio(){},compile(){},dispose(){t.is=-1},getContext:()=>t.gl,forceContextLoss(){let e=t.gl&&t.gl.getExtension("WEBGL_lose_context");t.dn=2,t.kayip=1,e&&e.loseContext()}}),Hr=class{constructor(t,e="yuksek"){this.q=e;let i=e==="yuksek",n=e==="hafif",r=i||e==="orta",a=this.r=n?K1(t,this):new Ga({canvas:t,antialias:!i&&r,powerPreference:"high-performance",stencil:!1});a.shadowMap.enabled=r,a.shadowMap.type=fs,a.setPixelRatio(1),a.toneMapping=kr,a.toneMappingExposure=1.12,a.autoClear=!1;let o=this.s=new Gn;o.fog=new da("#000",.002),this.std=r,this.ti=-1;let l=Y1();this.sp=new Zu(l,n?700:2600),o.add(this.sp.m),this.P=[],this.rings=[],this.views=[],this.time=0,this.geo=Qe.map((c,d)=>xc(d)),this.mW=Ya(e,null),this.mHL=new ti({color:"#e6edf5"}),this.cars=[],this.flip=new vc(o,r?460:n?80:200),this.spk=new yc(o,r?700:n?140:260),this.deb=new _c(o,r?170:n?40:60,r?new _i({color:"#fff",roughness:.45,metalness:.35}):new zi({color:"#fff"})),this.sc=new Mc(o),this.fl=new Sc(o);{let c=Kp(r);this.pd={};for(let d in c){let p=this.pd[d]=new Ii(c[d][0],c[d][1],60);p.frustumCulled=!1,p.count=0,p.castShadow=r&&d==="halka",p.setColorAt(0,new It),o.add(p)}}this.sw=[...Array(4)].map(()=>{let c=new ne(new He(2,2).rotateX(-Math.PI/2),Yp(wi.dalga.col));return c.visible=!1,c.renderOrder=9,o.add(c),c}),this.pl=[...Array(i?2:0)].map(()=>{let c=new Aa("#ff9a48",0,46,1.7);return o.add(c),{l:c,t:0,L:1,p:0}});let u=(c,d)=>{let p=new He(1,1);p.rotateX(-Math.PI/2);let x=new Ii(p,new ti(Object.assign({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4},d)),12);return x.frustumCulled=!1,x.renderOrder=2,o.add(x),x},h=(c,d)=>{let p=document.createElement("canvas");return p.width=p.height=128,c(p.getContext("2d")),new hn(p)};this.dSh=u(h(c=>{c.filter="blur(11px)",c.fillStyle="#000",c.fillRect(29,24,70,80)}),{opacity:r?.62:.85}),this.dUG=u(h(c=>{c.fillStyle="#000",c.fillRect(0,0,128,128);let d=c.createRadialGradient(64,64,10,64,64,64);d.addColorStop(0,"#fff"),d.addColorStop(.5,"#555"),d.addColorStop(1,"#000"),c.fillStyle=d,c.fillRect(0,0,128,128)}),{blending:Si}),this.dHL=u(h(c=>{let d=c.createImageData(128,128);for(let p=0;p<128;p++)for(let x=0;x<128;x++){let g=1-p/127,m=(x-63.5)/64,v=.16+g*.75,M=Math.exp(-Math.pow(m/v,2)*2.6)*Math.pow(1-g,1.3)*Math.min(1,g*9)*1.1,S=(p*128+x)*4;d.data[S]=d.data[S+1]=d.data[S+2]=Math.min(255,M*255),d.data[S+3]=255}c.putImageData(d,0,0)}),{blending:Si,color:"#2a2a28"}),this.dSh.renderOrder=1.5,this.wm=this.geo.map(c=>[0,1].map(d=>{let p=new Ii(c.wh[d]||new ke,this.mW,64);return p.frustumCulled=!1,p.castShadow=r,p.receiveShadow=!0,p.count=0,p.visible=!1,o.add(p),p})),this.ry=new fe().makeRotationY(Math.PI),this.sun=new Rr("#fff",1),this.hem=new Sa("#fff","#fff",1),o.add(this.sun,this.sun.target,this.hem);{let c=this.sun.shadow,d=i?78:62;c.mapSize.set(i?3072:1536,i?3072:1536),Object.assign(c.camera,{left:-d,right:d,top:d,bottom:-d,near:20,far:420}),c.bias=-4e-4,c.normalBias=.06,this.shK=d}let f=new An(1,24,16);this.domeM=Ju(wi.simsek.col,Bi),this.domes=[...Array(12)].map(()=>{let c=new ne(f,this.domeM);return c.visible=!1,c.renderOrder=10,o.add(c),c}),this.sph=f,this.rm=[...Array(10)].map(()=>{let c=new ne(new Ae(1,.96,.16,48,1,!0),Ju("#ffffff"));return c.visible=!1,c.renderOrder=11,o.add(c),c});{let c=new Ae(.11,.11,.9,10).rotateX(Math.PI/2),d=new Wn(.11,.34,10).rotateX(Math.PI/2).translate(0,0,.62),p=[],x=(v,M)=>new ne(v,r?new _i({color:M,roughness:.35,metalness:.5}):new zi({color:M})),g=new $e(.5,.02,.24).translate(0,0,-.38),m=new $e(.02,.5,.24).translate(0,0,-.38);this.ms=[...Array(10)].map(()=>{let v=new hi;return v.add(x(c,"#d9dbdd"),x(d,"#b3261a"),x(g,"#2a2d31"),x(m,"#2a2d31")),v.visible=!1,v.rotation.order="YXZ",o.add(v),v}),this.mi=[...Array(26)].map(()=>{let v=new hi,M=x(new Ae(.62,.72,.2,18),"#23262a");v.add(M);let S=x(new Ae(.34,.44,.12,16),"#3a3e44");S.position.y=.15,v.add(S);for(let R=0;R<6;R++){let E=x(new Ae(.035,.05,.2,6),"#777d84"),b=R/6*6.283;E.position.set(Math.cos(b)*.5,.17,Math.sin(b)*.5),v.add(E)}return v.visible=!1,o.add(v),v}),this.lp={}}this.wave=[...Array(4)].map(()=>{let c=new ne(f,Ju(wi.dalga.col,Bi));return c.visible=!1,c.renderOrder=11,o.add(c),c}),this.wv=[];{let c=this.skN=n?260:900,d=new ke;d.setAttribute("position",new Ve(new Float32Array(c*12),3).setUsage(Ks)),d.setAttribute("al",new Ve(new Float32Array(c*4),1).setUsage(Ks));let p=[];for(let x=0;x<c;x++){let g=x*4;p.push(g,g+1,g+2,g+1,g+3,g+2)}d.setIndex(p),this.sk=new ne(d,new we({transparent:!0,depthWrite:!1,side:ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"})),this.sk.frustumCulled=!1,this.sk.renderOrder=1.2,o.add(this.sk),this.skI=0,this.skL={}}this.bl=[...Array(28)].map(()=>{let c=new ke;c.setAttribute("position",new Ve(new Float32Array(90),3));let d=[];for(let x=0;x<14;x++)d.push(x*2,x*2+1,x*2+2,x*2+1,x*2+3,x*2+2);c.setIndex(d);let p=new ne(c,new ti({color:new It(3,5,9),transparent:!0,blending:Si,depthWrite:!1,side:ye,fog:!1}));return p.visible=!1,p.frustumCulled=!1,o.add(p),{m:p,l:0}});{let c=[],d=[];for(let x=0;x<64;x++){let g=x/64*6.283+Math.random()*.08,m=.006+Math.random()*.012,v=.62+Math.random()*.32;for(let[M,S]of[[v,0],[1.7,-m],[1.7,m]])c.push(Math.cos(g+S)*M,Math.sin(g+S)*M,0),d.push(x,M===v?0:1)}let p=new ke;p.setAttribute("position",new oe(c,3)),p.setAttribute("q",new oe(d,2)),this.lines=new ne(p,new we({uniforms:{a:{value:0},t:{value:0},c:{value:new It}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Si,side:ye,vertexShader:"attribute vec2 q;varying float v;uniform float t;void main(){float n=fract(sin(q.x*12.99+floor(t*22.)*7.3)*4375.5);v=q.y*step(.52,n)*n;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying float v;uniform float a;uniform vec3 c;void main(){gl_FragColor=vec4(c*v*a*.09,1.);}"})),this.lines.frustumCulled=!1,this.lines.renderOrder=60,this.lines.visible=!1,o.add(this.lines)}i&&(this.rt=new je(16,16,{type:ei,samples:4}),this.cmp=new dc(a,this.rt),this.cmp.addPass(new Qu(this)),this.bloom=new Vr(new qt(256,256),.15,.5,1.05),this.cmp.addPass(this.bloom),this.fin=new $u,this.cmp.addPass(this.fin)),this.tc=new It,this.ze=new fe().makeScale(0,0,0),this.mm=new fe,this.o=new Le,this.o.rotation.order="YXZ",this.w=new Le,this.nc=qa.map(c=>c[1]&&c[1]!=="oto"?mn(c[1]):null),this.tcN=hc.map(c=>mn(c[1])),this.load(Ap())}load(t){if(t===this.ti)return;bs(t),this.ti=t,this.world&&(this.s.remove(this.world.g),this.world.g.traverse(i=>{if(i.isInstancedMesh&&i.dispose(),i.geometry&&i.geometry.dispose(),i.material){for(let n of["map","roughnessMap","normalMap"])i.material[n]&&i.material[n].isCanvasTexture&&i.material[n].dispose();i.material.dispose()}}),this.envT&&this.envT.dispose(),this.skyT.dispose());let e=this.th=$s[Lt.theme];this.s.fog.color.set(e.fog),this.s.fog.density=e.fd,this.skyT=Fu(this.r,e,this.q==="yuksek"?4096:2048),this.envT=this.std?Uu(this.r,this.skyT):null,this.s.environment=this.envT&&this.envT.texture,this.s.environmentIntensity=e.env,this.r.toneMappingExposure=e.exp,this.bloom&&(this.bloom.strength=e.bloom),this.fin&&(this.fin.u.sat.value=e.sat),this.sd=new q(...e.sun[0]).normalize(),this.sun.color.set(e.sun[1]),this.sun.intensity=e.sun[2]*(this.std?1:.8),this.hem.color.set(e.hemi[0]),this.hem.groundColor.set(e.hemi[1]),this.hem.intensity=e.hemi[2]*(this.std?.5:3.6),this.sc.clear(),this.flip.L.length=this.spk.L.length=this.deb.L.length=0;{let i=this.flip.u,n=e.sun[2]*.2;i.sun.value.set(e.sun[1]).multiplyScalar(n*3.1),i.amb.value.set(e.hemi[0]).multiplyScalar(.34*e.env),i.fog.value.set(e.fog),i.fd.value=e.fd}this.world=Gp(this.q,this.skyT),this.s.add(this.world.g),this.park(),this.P.length=0,this.sk.geometry.attributes.al.array.fill(0),this.sk.geometry.attributes.al.needsUpdate=!0,this.skL={}}park(){let t=this.world.parked;if(!t.length)return;let e=[9,10,4,8,2,5,3],i=["#c9ccce","#23262a","#6d7378","#5a2320","#24364d","#8b8574"],n=new Le,r=this.world.g,a={};t.forEach((c,d)=>{let p=Math.floor(c[0]/190)+"_"+Math.floor(c[2]/190)+"_"+d%2;(a[p]=a[p]||[]).push(c)});let o=0,l=this.q==="yuksek"?"orta":this.q,u=Vu(l,"#ffffff",0),h=Ya(l,null),f=Hu(l,u.u);for(let c in a){let d=a[c],p=this.geo[e[o++%e.length]],x=(m,v,M,S)=>{let R=new Ii(m.clone(),v,M);return S(R),R.receiveShadow=!0,R.computeBoundingSphere(),r.add(R),R},g=m=>d.forEach((v,M)=>{n.position.set(v[0],v[1],v[2]),n.rotation.set(0,v[3],0),n.scale.setScalar(1),n.updateMatrix(),m.setMatrixAt(M,n.matrix),m.material===u&&m.setColorAt(M,mn(i[v[5]]))});for(let[m,v]of[["paint",u],["det",h],["glass",f]])if(p.lod[2][m]){let M=x(p.lod[2][m],v,d.length,g);M.castShadow=m==="paint"}x(p.wh[2],h,d.length*4,m=>d.forEach((v,M)=>{for(let S=0;S<4;S++){let R=S<2?0:1,E=(S%2?1:-1)*p.tr[R],b=p.wb[R],w=Math.sin(v[3]),C=Math.cos(v[3]);n.position.set(v[0]+C*E+w*b,v[1]+p.wr,v[2]-w*E+C*b),n.rotation.set(0,v[3]+(S%2?0:Math.PI),0),n.scale.setScalar(p.wr),n.updateMatrix(),m.setMatrixAt(M*4+S,n.matrix)}}))}}resize(t,e,i){let n=Math.max(2,Math.round(t*i)),r=Math.max(2,Math.round(e*i));n===this.W&&r===this.H||(this.W=n,this.H=r,this.r.setSize(n,r,!1),this.cmp&&this.cmp.setSize(n,r))}setCars(t){for(let e of this.cars)this.s.remove(e.g),e.mats.forEach(i=>i.dispose());this.P.length=0,this.cars=t.map(e=>{let i=this.geo[e.car],n=new hi;n.rotation.order="YXZ";let r=mn(Ti[e.col]),a=Wu(this.q,Ti[e.col],e.kap),o=new ti({color:"#ff1a2a"}),l=Xp(wi.kalkan.col),u=new ga,h=[0,1,2].map(d=>{let p=qu(i,d,a,this.mHL,o);return u.addLevel(p,[0,20,55][d],.05),p});n.add(u);let f=Ou[e.rim|0],c=new ne(this.sph,l);return c.position.y=.65,c.visible=!1,c.renderOrder=12,n.add(c),this.s.add(n),{g:n,G:i,lod:u,lv:h,car:e.car,wk:null,wm:f<0||f===void 0?e.car:f,wi:[],col:r,tl:o,S:c,sh:l,paint:a.paint,dm:a.dm,mats:[a.paint,a.det,a.glass,o,l],spin:0,ax:0,pv:0,num:e.num||0,neon:(e.neon|0)===1?r:this.nc[e.neon|0],nit:this.tcN[e.nit|0]||this.tcN[0],heal:0}}),this.skL={},this.deb.L.length=0;try{this.r.compile(this.s,this.cc=this.cc||new bi)}catch{}}dent(t,e,i,n,r){let a=this.cars[t],o=this.S&&this.S.cars[t];if(!a||!o||o.shield>0)return;let l=a.G,u=Math.sin(o.h),h=Math.cos(o.h),f=e-o.x,c=n-o.z,d=(M,S,R)=>M<S?S:M>R?R:M,p=f*h-c*u,x=f*u+c*h;p=d(p,-l.wd,l.wd),x=d(x,l.zb+.1,l.zf-.1),Math.abs(p)<l.wd*.7&&Math.abs(x)<l.zf*.7&&(Math.abs(p)/l.wd>Math.abs(x)/l.zf?p=Math.sign(p||1)*l.wd:x=x>0?l.zf-.1:l.zb+.1);let g=d(i-o.y,.45,.85),m=a.dm.uI.value,v=0;for(let M=0;M<6;M++){if(m[M].w>.01&&Math.hypot(m[M].x-p,m[M].z-x)<.75){m[M].w=Math.min(.36,m[M].w+r*.7);return}m[M].w<m[v].w&&(v=M)}m[v].set(p,g,x,Math.min(.34,r))}blast(t,e,i,n,r,a={}){let o=this.flip,l=f=>Math.round(f*(this.std?1:.45)),u=a.vx||0,h=a.vz||0;o.add({gy:n,x:t,y:e+r*.2,z:i,vx:u*.35,vz:h*.35,vy:1.4,L:Y(1.25,1.5),s0:r*1.05,s1:r*1.6,f0:0,f1:34,h:1.28,r:.2,g:.18,b:.17,dr:1.2});for(let f=0;f<l(4);f++){let c=Y(0,6.28),d=Y(.12,.3)*r;o.add({gy:n,x:t+Math.cos(c)*d,y:e+Y(0,.25)*r,z:i+Math.sin(c)*d,vx:u*.4+Math.cos(c)*r*.35,vz:h*.4+Math.sin(c)*r*.35,vy:Y(.5,3),L:Y(.8,1.3),s0:r*.5,s1:r*Y(.8,1.1),f0:1,f1:33,h:1.2,r:.17,g:.155,b:.145,dr:2,rot:Y(-.6,.6),dl:Y(0,.09)})}for(let f=0;f<l(a.sm===void 0?5:a.sm);f++)o.add({gy:n,x:t+Y(-.2,.2)*r,y:e+Y(.1,.4)*r,z:i+Y(-.2,.2)*r,vx:u*.15+Y(-.7,.7),vz:h*.15+Y(-.7,.7),vy:Y(1.2,3),L:Y(2.2,3.8),s0:r*.55,s1:r*Y(1.1,1.7),f0:19,f1:35,h:.5,r:.105,g:.1,b:.097,a:.85,rot:Y(-1,1),vr:Y(-.2,.2),dl:Y(.15,.5)});for(let f=0;f<l(9);f++){let c=f/9*6.28+Y(-.2,.2);o.add({gy:n,x:t+Math.cos(c)*r*.2,y:n+.4,z:i+Math.sin(c)*r*.2,vx:Math.cos(c)*r*1.9,vz:Math.sin(c)*r*1.9,vy:.3,dr:3.4,L:Y(.7,1.1),s0:r*.18,s1:r*.55,f0:24,f1:35,h:0,r:.42,g:.41,b:.4,a:.25,rot:Y(0,6)})}this.spk.burst(t,e+.3,i,l(a.sp||42),r*2.6,r*1.9,n,u*.4,h*.4,1),a.nosc||this.sc.add(t,n,i,r*.72,a.pt||0,a.ph||0),this.flash(t,e+1,i,r*34,.5,"#ff9a48"),this.part(t,e+.4,i,0,0,0,.09,r*.8,r*1.5,2.6,1.9,1.1,0,0)}flash(t,e,i,n,r,a){if(!this.pl.length)return;let o=this.pl[0];for(let l of this.pl)l.t<o.t&&(o=l);o.l.position.set(t,e,i),o.l.color.set(a),o.p=n,o.t=o.L=r}chunks(t,e,i,n,r,a,o,l=0,u=0){let h=this.cars[t],f=this.deb,c=mn("#101114"),d=mn("#a9c0c8");for(let p=0;p<Math.round(r*(this.std?1:.5));p++){let x=Y(0,6.28),g=Y(.25,1)*a;f.add(e,i,n,l+Math.cos(x)*g,Y(1.5,1)*a*.55+Y(0,3),u+Math.sin(x)*g,p%4===3?Y(.05,.12):Y(.14,.42),p%4===3?d:p%2&&h?h.col:c,o,p%4===3?1.6:4.2)}}part(t,e,i,n,r,a,o,l,u,h,f,c,d,p,x){this.P.length>1100&&this.P.shift(),this.P.push({x:t,y:e,z:i,vx:n,vy:r,vz:a,l:o,L:o,s0:l,s1:u,r:h,g:f,b:c,a:d,k:p||0,gr:x&&x.gr||0,dr:x&&x.dr||0,rot:x&&x.rot||0,gy:e-1})}ring(t,e,i,n,r,a){let o=this.rm[(this.ri=(this.ri||0)+1)%10];o.visible=!0,o.position.set(t,e,i),o.material.uniforms.c.value.set(a),this.rings=this.rings.filter(l=>l.m!==o),this.rings.push({m:o,r:n,l:r,L:r})}events(t){for(let e of t){let i=f=>Math.round(f*(this.std?1:.5)),n=e.c!==void 0&&this.cars[e.c];if(n&&e.t==="block"&&(n.blk=1),n&&e.t==="use"&&e.k==="tamir"){n.heal=1;for(let f of n.dm.uI.value)f.w*=.35}(e.t==="bolt"||e.t==="zap")&&this.bolt(e.x,e.y,e.z,e.t==="zap"?9:46);let r=n&&this.S&&this.S.cars[e.c],a=r?r.ry:(e.y||0)-1,o=this.flip,l=r?r.v*.6:0,u=r?Math.sin(r.h)*l:0,h=r?Math.cos(r.h)*l:0;if(e.t==="land"&&e.p>5){for(let f=0;f<i(Math.min(9,e.p*.7));f++){let c=Y(0,6.28),d=Y(2,5);o.add({gy:e.y,x:e.x+Math.cos(c),y:e.y+.3,z:e.z+Math.sin(c),vx:Math.cos(c)*d+u*.5,vz:Math.sin(c)*d+h*.5,vy:Y(.2,1),dr:2,L:Y(.6,1.1),s0:.7,s1:Y(1.8,3),f0:25,f1:35,h:0,r:.62,g:.58,b:.52,a:.4,rot:Y(0,6)})}e.p>12&&this.spk.burst(e.x,e.y+.1,e.z,i(18),7,3,e.y,u,h,.5)}if(e.t==="sbreak"){let f=pn.kalkan;for(let c=0;c<i(e.q?8:34);c++){let d=Y(0,6.28),p=Y(3,10);this.spk.add(e.x+Math.cos(d)*1.5,e.y+Y(.2,1.6),e.z+Math.sin(d)*1.5,u*1.4+Math.cos(d)*p,Y(1,6),h*1.4+Math.sin(d)*p,Y(.3,.7),e.y,.05,.9,f)}}if(e.t==="fall"&&Lt.theme==="sahil")for(let f=0;f<i(24);f++)this.part(e.x+Y(-2,2),-2,e.z+Y(-2,2),Y(-3,3),Y(6,17),Y(-3,3),Y(.7,1.2),1,3,.5,.55,.6,.35,2,{gr:20});if(e.t==="boom"){let f=e.vx||0,c=e.vz||0;if(this.blast(e.x,e.y,e.z,a,8.2,{vx:f,vz:c,sp:60,sm:7,ph:r?r.h:0}),n){this.chunks(e.c,e.x,e.y+.2,e.z,26,10,a,f*.45,c*.45),n.wk={t:0,x:0,y:0,z:0,vx:f*.42,vy:Y(7.5,9.5),vz:c*.42,rx:0,ry:0,rz:0,wx:Y(2.5,4.5)*(Math.random()<.5?1:-1),wy:Y(-1.6,1.6),wz:Y(-3,3)};for(let d=0;d<6;d++)n.dm.uI.value[d].w<.2&&n.dm.uI.value[d].set(Y(-1,1)*n.G.wd,Y(.45,1),Y(n.G.zb,n.G.zf),Y(.18,.32));n.dm.uD.value=1;for(let d=0;d<(this.std?3:1);d++){let p=Y(0,6.28);this.deb.add(e.x,e.y,e.z,f*.6+Math.cos(p)*7,Y(5,11),c*.6+Math.sin(p)*7,1,n.col,a,4.5,{m:n.wm,r:n.G.wr})}}}else if(e.t==="burst"){let f=(e.y||0)-(e.k==="mayin"?.5:.9);if(e.k==="atis"){this.spk.burst(e.x,e.y,e.z,i(16),10,7,f,0,0,.4),o.add({x:e.x,y:e.y,z:e.z,vy:1,L:.4,s0:.8,s1:2.4,f0:3,f1:30,h:1.1,r:.4,g:.38,b:.36,a:.9});for(let c=0;c<2;c++)o.add({x:e.x+Y(-.3,.3),y:e.y,z:e.z+Y(-.3,.3),vy:Y(.6,1.6),L:Y(.6,1),s0:.8,s1:2.6,f0:22,f1:35,h:0,r:.4,g:.38,b:.36,a:.5,rot:Y(0,6)});this.flash(e.x,e.y+.5,e.z,50,.16,"#ffb468")}else{this.blast(e.x,e.y,e.z,f,e.k==="varil"?7.4:e.k==="mayin"?6.2:5.4,{sp:e.k==="varil"?46:34,sm:e.k==="varil"?6:3});let c=pn[e.k];if(c)this.flash(e.x,e.y+1.2,e.z,120,.22,wi[e.k].col),this.part(e.x,e.y,e.z,0,0,0,.16,4,8,c.r*1.3+.3,c.g*1.3+.3,c.b*1.3+.3,0,0);else{let d=mn("#8c2a16");for(let p=0;p<i(7);p++)this.deb.add(e.x,e.y+.3,e.z,Y(-9,9),Y(5,11),Y(-9,9),Y(.3,.6),d,f,4)}}}else if(e.t==="hit"){if(n&&r){let f=Y(0,6.28);e.p>.6&&this.dent(e.c,e.x+Math.cos(f)*2,e.y,e.z+Math.sin(f)*2,.07+.09*Math.min(1.6,e.p)),this.chunks(e.c,e.x,e.y,e.z,e.p>1.1?9:4,6,a,u,h)}}else if(e.t==="wave"){this.wv.push({c:e.c,r:1});for(let f=0;f<i(16);f++){let c=f/16*6.28;o.add({gy:e.y,x:e.x,y:e.y+.4,z:e.z,vx:Math.cos(c)*32+u,vz:Math.sin(c)*32+h,vy:.5,dr:2.6,L:Y(.6,.9),s0:1,s1:4,f0:25,f1:35,h:0,r:.66,g:.6,b:.74,a:.4,rot:Y(0,6)})}this.flash(e.x,e.y+1.4,e.z,150,.4,wi.dalga.col)}else if(e.t==="scrape"){let f=e.p;if(this.spk.burst(e.x,e.y,e.z,Math.min(i(34),3+f*1.5|0),3+f*.35,2+f*.22,a,u,h,.55),f>4&&(this.dent(e.c,e.x,e.y,e.z,Math.min(.2,f*.0105)),e.o>=0&&this.dent(e.o,e.x,e.y,e.z,Math.min(.2,f*.0105))),f>8){this.chunks(e.c,e.x,e.y+.1,e.z,Math.min(12,f*.45),3+f*.16,a,u*.8,h*.8);for(let c=0;c<i(3);c++)o.add({x:e.x,y:e.y,z:e.z,vx:u*.5+Y(-1,1),vz:h*.5+Y(-1,1),vy:Y(.5,1.5),dr:1.5,L:Y(.6,1.1),s0:.6,s1:Y(1.8,3),f0:24,f1:35,h:0,r:.55,g:.53,b:.5,a:.4,rot:Y(0,6)})}f>15&&this.flash(e.x,e.y+.4,e.z,34,.1,"#ffd9a0")}else if(e.t==="spark")this.spk.burst(e.x,e.y,e.z,i(12),9,7,(e.y||0)-.8,0,0,.4);else if(e.t==="pick"){let f=pn[e.k];for(let c=0;c<i(16);c++){let d=c/16*6.28;this.spk.add(e.x,e.y,e.z,u*1.3+Math.cos(d)*5,Y(.5,5),h*1.3+Math.sin(d)*5,Y(.25,.5),e.y-1.4,.035,.9,f)}this.part(e.x,e.y,e.z,u,0,h,.2,1.2,3,f.r*.5,f.g*.5,f.b*.5,0,0)}else if(e.t==="block")this.ring(e.x,e.y+.5,e.z,5,.3,wi.kalkan.col);else if(e.t==="spawn"){if(n){n.wk=null;for(let f of n.dm.uI.value)f.w=0;n.dm.uB.value=0,n.dm.uD.value=0}for(let f=0;f<i(7);f++){let c=f/7*6.28;o.add({gy:e.y,x:e.x,y:e.y+.3,z:e.z,vx:Math.cos(c)*7,vz:Math.sin(c)*7,vy:.4,dr:3,L:.7,s0:.8,s1:2.6,f0:26,f1:35,h:0,r:.8,g:.8,b:.8,a:.32,rot:Y(0,6)})}}else if(e.t==="use"&&(e.k==="atis"||e.k==="gudum")&&r){let f=e.b?-1:1,c=e.k==="atis"?2.7:2.9,d=e.x+Math.sin(r.h)*c*f,p=e.z+Math.cos(r.h)*c*f,x=e.y+.75,g=r.v;o.add({x:d,y:x,z:p,vx:Math.sin(r.h)*g,vz:Math.cos(r.h)*g,L:e.k==="atis"?.16:.3,s0:.5,s1:e.k==="atis"?1.3:2,f0:1,f1:13,h:1.4,r:.2,g:.19,b:.18,a:.95,rot:Y(0,6)});for(let m=0;m<i(e.k==="atis"?2:5);m++)o.add({gy:e.y,x:d,y:x,z:p,vx:Math.sin(r.h)*g*.75+Y(-1.5,1.5),vz:Math.cos(r.h)*g*.75+Y(-1.5,1.5),vy:Y(.2,1.2),dr:1.4,L:Y(.35,.75),s0:.4,s1:Y(1.1,1.9),f0:24,f1:35,h:0,r:.6,g:.59,b:.58,a:.35,rot:Y(0,6)});this.spk.burst(d,x,p,i(9),6,3,e.y,Math.sin(r.h)*g,Math.cos(r.h)*g,.22),this.flash(d,x+.3,p,60,.12,"#ffbf78")}else if(e.t==="use"&&e.k==="tamir")for(let f=0;f<16;f++)this.part(e.x+Y(-1.3,1.3),e.y+Y(0,1),e.z+Y(-1.6,1.6),0,Y(4,9),0,.6,.6,.1,1.2,1.5,2,0,0);else if(e.t==="fin"){let f=Bt(0);for(let c=0;c<50;c++){let d=mn(Ti[c%10]);this.part(f.x+Y(-9,9)*f.tz,f.y+8,f.z+Y(-9,9)*-f.tx,Y(-4,4),Y(2,7),Y(-4,4),Y(1.4,2.6),.22,.2,d.r*.7,d.g*.7,d.b*.7,.9,2,{gr:6,dr:1.2})}}}}arc(t,e,i,n,r=1){let a=this.bl[this.bi=((this.bi||0)+1)%this.bl.length],o=a.m.geometry.attributes.position,l=o.array,u=e[0]-t[0],h=e[1]-t[1],f=e[2]-t[2],c=Math.hypot(u,h,f)||1,d=Y(0,3.14),p=Math.abs(h)>c*.6,x=0,g=0,m=0,v=[];for(let M=0;M<15;M++){let S=M/14,R=Math.sin(S*Math.PI)*.75+.25*(1-S);M===0||M===14?x=g=m=0:(x=x*.55+Y(-1,1)*c*.05*r*R,m=m*.55+Y(-1,1)*c*.05*r*R,g=p?0:g*.55+Y(-1,1)*c*.05*r*R);let E=t[0]+u*S+x,b=t[1]+h*S+g,w=t[2]+f*S+m;v.push([E,b,w]);for(let C of[0,1]){let y=(M*2+C)*3,_=(C?1:-1)*i*(1.15-S*.65);l[y]=E+(p?Math.cos(d)*_:0),l[y+1]=b+(p?0:_),l[y+2]=w+(p?Math.sin(d)*_:0)}}return o.needsUpdate=!0,a.l=n,a.m.visible=!0,v}bolt(t,e,i,n,r){let a=[t,e+.05,i];if(r){this.arc([t+Y(-1.5,1.5),e+n,i+Y(-1.5,1.5)],a,.06,.1,1.3),this.spk.burst(t,e+.1,i,3,5,4,e,0,0,.35);return}let o=[t+Y(-.12,.12)*n,e+n,i+Y(-.12,.12)*n],l=n>20?.27:.1,u=this.arc(o,a,l,.3);for(let h=0;h<(n>20?5:2);h++){let f=u[3+(Math.random()*8|0)],c=n*Y(.1,.24);this.arc(f,[f[0]+Y(-c,c),Math.max(e+.3,f[1]-n*Y(.12,.3)),f[2]+Y(-c,c)],l*.45,.18,1.2)}if(this.std)for(let h=2;h<14;h+=3){let f=u[h];this.part(f[0],f[1],f[2],0,0,0,.26,n*.16,n*.1,.09,.19,.36,0,0)}if(this.part(t,e+.5,i,0,0,0,.12,3,5,.7,1.3,2.4,0,0),this.flash(t,e+3,i,n>20?420:90,.3,"#8fc4ff"),n>20){this.sc.add(t,e,i,4);for(let h=0;h<22;h++){let f=Y(0,6.28),c=Y(3,11);this.spk.add(t,e+.2,i,Math.cos(f)*c,Y(2,9),Math.sin(f)*c,Y(.25,.7),e,.04,1.2,pn.simsek)}for(let h=0;h<(this.std?5:2);h++)this.flip.add({gy:e,x:t+Y(-.5,.5),y:e+.4,z:i+Y(-.5,.5),vx:Y(-2,2),vz:Y(-2,2),vy:Y(.6,2),dr:1.5,L:Y(.8,1.4),s0:.8,s1:Y(2.5,4),f0:23,f1:35,h:0,r:.4,g:.42,b:.46,a:.4,rot:Y(0,6)})}}skid(t,e,i,n,r,a,o){let l=t*2+e,u=this.skL[l],h=.13,f=[i[0]-o*h,n,i[2]+a*h,i[0]+o*h,n,i[2]-a*h];if(r<=0){this.skL[l]=null;return}if(!(u&&Math.hypot(u.a[0]-f[0],u.a[2]-f[2])<.7)){if(u&&Math.hypot(u.a[0]-f[0],u.a[2]-f[2])<6){let c=this.skI=(this.skI+1)%this.skN,d=this.sk.geometry.attributes.position,p=this.sk.geometry.attributes.al;d.array.set(u.a,c*12),d.array.set(f,c*12+6),p.array.set([u.l,u.l,r,r],c*4),this.skD=1}this.skL[l]={a:f,l:r}}}update(t,e){this.S=t,this.time+=e;for(let l of this.wm)l[0].count=l[1].count=0;for(let l of this.pl)(l.t>0||l.l.intensity>0)&&(l.t=Math.max(0,l.t-e),l.l.intensity=l.p*(l.t/l.L)**2);this.world.tick(this.time),this.lines.material.uniforms.t.value=this.time;let i=this.sp,n=this.o,r=this.w,a=this.time;i.begin();for(let l of this.world.lamps)i.add(l[0],l[1],l[2],l[3]||1.7,.9*this.th.lamp,.68*this.th.lamp,.4*this.th.lamp,0,0);{let l=(Math.sin(a*3)*.5+.5)**2;for(let u of this.world.reds)i.add(u[0],u[1],u[2],1.3,1.5*l,.09*l,.05*l,0,0)}if(e>0)for(let l of ys)Math.random()<.016*e*60&&this.flip.add({x:l[0],y:l[1],z:l[2],vx:Y(2,4),vy:Y(3.5,5.5),vz:Y(-1,1),L:Y(6,9),s0:6,s1:28,f0:18,f1:35,h:0,r:.7,g:.7,b:.69,a:.5,rot:Y(-1,1)});t.hz.forEach(l=>{l.k==="alev"&&(l.on?(i.add(l.x,l.y+1,l.z,4,.22,.08,.015,0,0),e>0&&Math.random()<e*(this.std?34:14)&&this.flip.add({x:l.x+Y(-.6,.6),y:l.y+.5,z:l.z+Y(-.6,.6),vy:Y(8,12),L:Y(.45,.75),s0:1.6,s1:Y(3.4,4.6),f0:3,f1:27,h:1.35,r:.2,g:.18,b:.17,a:.95,rot:Y(-.7,.7)})):i.add(l.x,l.y+.4,l.z,2.6,.7,.22,.03,0,0))}),this.world.barrels.forEach((l,u)=>{l.visible=!t.solids[u].off});{let l=this.pd,u=0,h=0;t.pads.forEach((f,c)=>{let d=pn[f.type];if((f.yer===void 0?f.yer=Math.abs(f.y-Bt(f.s,0).y)<2.4:f.yer)&&h<60&&(n.position.set(f.x,f.y+.05,f.z),n.rotation.set(0,0,0),n.scale.setScalar(1),n.updateMatrix(),l.taban.setMatrixAt(h,n.matrix),l.isik.setMatrixAt(h,n.matrix),l.isik.setColorAt(h++,this.tc.copy(d).multiplyScalar(f.cd>0?.12:1.3))),f.cd>0||u>=60)return;let x=f.y+1.3+Math.sin(a*2.1+c)*.09;n.position.set(f.x,x,f.z),n.rotation.set(0,a*1.5+c,0),n.scale.setScalar(1),n.updateMatrix(),l.halka.setMatrixAt(u,n.matrix),l.ic.setMatrixAt(u,n.matrix),l.ic.setColorAt(u++,this.tc.copy(d).multiplyScalar(1.15)),i.add(f.x,x,f.z,1.32,d.r*.95+.18,d.g*.95+.18,d.b*.95+.18,.55,8+Zs.indexOf(f.type)),i.add(f.x,x,f.z,2.3,d.r*.12,d.g*.12,d.b*.12,0,0)});for(let f in l){let c=l[f];c.count=f==="halka"||f==="ic"?u:h,c.visible=c.count>0,c.instanceMatrix.needsUpdate=!0,(f==="ic"||f==="isik")&&(c.instanceColor.needsUpdate=!0)}}let o={};{let l=t.cars.map((u,h)=>{let f=1e9;for(let c of this.views){let d=c.cam.position;f=Math.min(f,(d.x-u.x)**2+(d.z-u.z)**2)}return[f,h]}).sort((u,h)=>u[0]-h[0]);for(let u=0;u<Math.min(l.length,this.q==="yuksek"?6:this.views.length>1?4:3);u++)l[u][0]<3600&&(o[l[u][1]]=1)}e>0&&this.fl.begin(a),t.cars.forEach((l,u)=>{let h=this.cars[u];if(!h)return;let f=l.dead>0,c=f&&h.wk,d=!!c||!f&&!(l.ghost>0&&Math.floor(a*14)%2);h.g.visible=d;let p=h.G,x=l.air?l.ry:l.y,g=Math.max(0,l.y-x),m=Math.sin(l.h),v=Math.cos(l.h);e>0&&(h.ax+=((l.v-h.pv)/e-h.ax)*Math.min(1,e*7),h.pv=l.v);let M=Math.max(-.035,Math.min(.05,-h.ax*.0011));n.position.set(l.x,l.y,l.z),n.rotation.set(l.pitch,l.h,0),n.scale.setScalar(1),n.updateMatrix();let S=this.bm=(this.bm||new fe).copy(n.matrix);if(c){c.t+=e,c.vy-=18*e,c.x+=c.vx*e,c.y+=c.vy*e,c.z+=c.vz*e,c.rx+=c.wx*e,c.ry+=c.wy*e,c.rz+=c.wz*e;let A=.25+.5*Math.abs(Math.sin(c.rz))+.35*(1-Math.abs(Math.cos(c.rz)))+.3*Math.abs(Math.sin(c.rx));c.y<A-.2&&c.vy<0&&(c.y=A-.2,c.vy<-3&&(this.spk.burst(l.x+c.x,l.ry+.1,l.z+c.z,this.std?26:9,8,5,l.ry,c.vx,c.vz,.7),this.chunks(u,l.x+c.x,l.ry+.4,l.z+c.z,5,6,l.ry,c.vx*.6,c.vz*.6)),c.vy*=-.3,c.vx*=.62,c.vz*=.62,c.wx*=.5,c.wy*=.6,c.wz*=.5),h.g.position.set(l.x+c.x,l.ry+c.y,l.z+c.z),h.g.rotation.set(c.rx,l.h+c.ry,c.rz),h.dm.uB.value=Math.min(1,c.t*2.4),h.dm.uD.value=1,e>0&&Math.random()<e*(this.std?26:10)&&this.flip.add({gy:l.ry,x:l.x+c.x+Y(-.7,.7),y:l.ry+c.y+.6,z:l.z+c.z+Y(-.9,.9),vx:c.vx*.4,vz:c.vz*.4,vy:Y(2,4.5),L:Y(.7,1.3),s0:1.5,s1:Y(3.4,5),f0:4,f1:34,h:1.25,r:.085,g:.08,b:.077,a:.92,rot:Y(-.8,.8)})}else{h.g.position.set(l.x,l.y+(l.sus||0)*.55,l.z),h.g.rotation.set(l.pitch+M,l.h,-l.roll);let A=1-l.hp/Qe[l.car].hp;h.dm.uD.value+=(Math.max(0,A*1.05-.1)-h.dm.uD.value)*Math.min(1,e*4+.001),h.dm.uB.value=Math.max(0,A-.72)*.9}h.heal=Math.max(0,h.heal-e*1.4),h.paint.u.uH.value=h.heal>0?1:0,h.paint.u.uT.value=1-h.heal,h.blk=Math.max(0,(h.blk||0)-e*3.5),h.sh.uniforms.a.value=this.std?.85:.5,h.sh.uniforms.h.value=h.blk,h.sh.uniforms.t.value=a%100,h.spin+=l.v*e/p.wr;{let A=h.lv[0].userData.sw;A&&(A.rotation.z+=(l.in.st*1.7-A.rotation.z)*Math.min(1,e*12))}if(h.tl.color.setRGB(1,.03,.025).multiplyScalar(c?.05:l.in.b?5.5:.9),h.S.visible=l.shield>0,h.S.visible){let A=1+h.blk*.14;h.S.scale.set(1.6*A,p.top*.95*A,p.len*.58*A)}let R=d&&!c?1:0,E=l.air?0:l.pitch,b=R/(1+g*.16);n.position.set(l.x,x+.035,l.z),n.rotation.set(E,l.h,0),n.scale.set(3.5*b,1,p.len*1.36*b),n.updateMatrix(),this.dSh.setMatrixAt(u,n.matrix);let w=l.nitro>0||l.bo?h.nit:l.shock>0?pn.simsek:l.shield>0?pn.kalkan:null,C=w||h.neon||X1;n.scale.set(4.6*R,1,7*R),n.updateMatrix(),this.dUG.setMatrixAt(u,n.matrix),this.dUG.setColorAt(u,this.tc.copy(C).multiplyScalar((w?.17:.2)*(Lt.theme==="sahil"?.6:1)/(1+g*.35)));let y=o[u]?1:0;if(n.scale.set(12*R*y,1,20*R*y*(l.air?.6:1)),n.position.x+=m*11.8,n.position.z+=v*11.8,n.position.y-=Math.sin(E)*11.8-.02,n.rotation.y=l.h+Math.PI,n.rotation.x=-E,n.updateMatrix(),this.dHL.setMatrixAt(u,Lt.theme==="sahil"?this.ze:n.matrix),h.wi.length=0,d){let A=1e9;for(let P of this.views){let k=P.cam.position;A=Math.min(A,(k.x-l.x)**2+(k.z-l.z)**2)}let T=this.wm[h.wm][A<(this.views.length>2?120:380)?0:1];h.g.updateMatrix();for(let P=0;P<4;P++){if(c&&P!==1)continue;let k=P<2,U=P%2?1:-1,L=k?p.wr:p.wrr;r.position.set(U*p.tr[k?0:1],L-(l.air?.09:0),p.wb[k?0:1]),r.rotation.order="YXZ",r.rotation.set(U>0?h.spin%6.283:-h.spin%6.283,(k?-(l.air?0:Math.atan2(l.vl||0,Math.max(7,Math.abs(l.v)))*.85)-l.in.st*(.46-.3*Math.min(1,Math.abs(l.v)/55)):0)+(U>0?0:Math.PI),0),r.scale.setScalar(L),r.updateMatrix(),this.mm.multiplyMatrices(c?h.g.matrix:S,r.matrix),T.count<64&&(T.setMatrixAt(T.count,this.mm),h.wi.push(T,T.count++))}}if(!d||c)return;let _=(A,T,P)=>[l.x-v*A+m*P,l.y+T-P*Math.sin(l.pitch),l.z+m*A+v*P];for(let A of[1,-1]){let T=_(A*p.tl[0],p.tl[1],p.zb-.05);l.in.b&&i.add(T[0],T[1],T[2],.75,.62,.03,.02,0,0),Lt.theme!=="sahil"&&(T=_(A*p.hl[0],p.hl[1],p.hl[2]+.04),i.add(T[0],T[1],T[2],.62,.34,.36,.36,0,0))}if(h.num&&i.add(l.x,l.y+p.top+1.45,l.z,1,h.col.r*1.2+.12,h.col.g*1.2+.12,h.col.b*1.2+.12,.9,15+h.num,0,-2-u),l.lock>=0&&t.cars[l.lock]&&!(l.dead>0)){let A=t.cars[l.lock],T=Math.min(1,l.lockT/.5),P=3.2+(1-T)*4;i.add(A.x,A.y+.8,A.z,P,2.4,T<1?1.6:.25,T<1?.5:.15,0,T<1?5:6,T<1?a*3:0,u)}if(e>0){let A=e*60;if(l.nitro>0||l.bo)for(let k of p.exc?[0]:[1,-1]){let U=h.nit,L=l.nitro>0?1.35:1,N=_(k*p.ex[0],p.ex[1],Math.min(p.ex[2],p.zb+.14)-.03),z=(1.7+Math.sin(a*47+u+k)*.2)*L;this.fl.add(N[0],N[1],N[2],N[0]-m*z,N[1]+.16,N[2]-v*z,.18*L,U,u*3.1+k),i.add(N[0]-m*.12,N[1],N[2]-v*.12,.34*L,1.1+U.r*.5,1.1+U.g*.5,1.2+U.b*.5,0,0),i.add(N[0]-m*.3,N[1],N[2]-v*.3,1.1*L,U.r*.24,U.g*.24,U.b*.24,0,0),Math.random()<.25*A&&this.spk.add(N[0],N[1],N[2],m*l.v*.55+Y(-1.5,1.5),Y(-.3,1.2),v*l.v*.55+Y(-1.5,1.5),Y(.15,.35),l.y,.025,.8,U)}let T=!l.air&&(l.drift>.3?Math.min(1,Math.abs(l.vl||0)/9):l.in.b&&l.v>24?.28:Math.abs(l.vl||0)>4.2?.3:0);for(let k of[0,1]){let U=_((k?1:-1)*p.tr[1],.2,p.wb[1]);if(this.skid(u,k,U,l.y+.028,T*.7,m,v),T>.12&&Math.random()<(this.std?.36:.18)*A*Math.min(1,T+.25)){let L=Lt.theme==="sanayi"?.72:.86;this.flip.add({gy:l.y,x:U[0],y:U[1]+.1,z:U[2],vx:m*l.v*.3+Y(-1,1),vz:v*l.v*.3+Y(-1,1),vy:Y(.5,1.7),dr:1.1,L:Y(.8,1.7),s0:.6,s1:Y(2.2,3.9),f0:24,f1:35,h:0,r:L,g:L*.99,b:L*.97,a:.3*T+.03,rot:Y(0,6),vr:Y(-.6,.6)})}}if(l.shock>0){if(Math.random()<.22*A){let k=_(Y(-1,1),Y(.2,p.top),Y(p.zb,p.zf)),U=_(Y(-1,1),Y(.1,p.top),Y(p.zb,p.zf));this.arc(k,U,.05,.08,.5)}if(Math.random()<.6*A){let k=_(Y(-1,1),Y(.3,1.2),Y(-2,2));this.spk.add(k[0],k[1],k[2],m*l.v*.8+Y(-4,4),Y(0,4),v*l.v*.8+Y(-4,4),Y(.12,.3),l.y,.03,1.1,pn.simsek)}}let P=l.hp/Qe[l.car].hp;if(P<.45&&Math.random()<(this.std?.3:.14)*A*(1.2-P)){let k=_(Y(-.3,.3),p.hood[1]-.2,p.wb[0]),U=P<.2;this.flip.add({x:k[0],y:k[1],z:k[2],vx:m*l.v*.62,vz:v*l.v*.62,vy:Y(1,2.4),L:Y(.6,1.1),s0:U?.7:.5,s1:Y(1.8,3),f0:U?5:21,f1:35,h:U?1.2:0,r:.15,g:.145,b:.14,a:U?.9:.5,dr:.8,rot:Y(-1,1)})}}}),e>0&&(this.fl.end(),this.flip.update(e),this.spk.update(e),this.deb.update(e,(l,u)=>{let h=this.wm[l][1];h.count<64&&h.setMatrixAt(h.count++,u)}));for(let l of this.wm)for(let u of l)u.visible=u.count>0,u.count&&(u.instanceMatrix.needsUpdate=!0);for(let l of[this.dSh,this.dUG,this.dHL])l.count=t.cars.length,l.visible=l.count>0,l.instanceMatrix.needsUpdate=!0;this.skD&&(this.skD=0,this.sk.geometry.attributes.position.needsUpdate=this.sk.geometry.attributes.al.needsUpdate=!0);for(let l of this.bl)l.l>0&&(l.l-=e,l.m.visible=l.l>0&&Math.random()<.8);this.wv=this.wv.filter(l=>{let u=t.cars[l.c];return l.r+=44*e,l.r<18&&u}),this.wave.forEach((l,u)=>{let h=this.wv[u];if(l.visible=!!h,h){let c=t.cars[h.c];l.position.set(c.x,c.y+.3,c.z),l.scale.set(h.r,h.r*.42,h.r),l.material.uniforms.a.value=.22*(1-h.r/19)}let f=this.sw[u];if(f.visible=!!h,h){let c=t.cars[h.c];f.position.set(c.x,c.ry+.12,c.z),f.rotation.set(c.air?0:c.pitch,c.h,0,"YXZ"),f.scale.setScalar(h.r),f.material.uniforms.a.value=1.5*(1-h.r/19),f.material.uniforms.t.value=a%50}}),this.dUG.instanceColor&&(this.dUG.instanceColor.needsUpdate=!0);{let l=0,u={};for(let h of t.shots){let f=pn[h.k],c=this.lp[h.id]||[h.x,h.y,h.z],d=h.x-c[0],p=h.y-c[1],x=h.z-c[2],g=Math.hypot(d,p,x);if(u[h.id]=[h.x,h.y,h.z],h.k==="gudum"){let m=this.ms[l++];m&&(m.visible=!0,m.position.set(h.x,h.y,h.z),g>.05&&m.rotation.set(-Math.atan2(p,Math.hypot(d,x)),Math.atan2(d,x),a*5));let v=g>.05?d/g:0,M=g>.05?x/g:0;if(i.add(h.x-v*.75,h.y,h.z-M*.75,1.5,1.9,1.05,.4,0,0),i.add(h.x-v*.7,h.y,h.z-M*.7,.55,3.4,2.8,1.9,0,0),e>0)for(let S=0;S<(this.std?2:1);S++){let R=S/2;this.flip.add({x:h.x-d*R-v,y:h.y-p*R+Y(-.06,.06),z:h.z-x*R-M,vx:Y(-.5,.5),vy:Y(.1,.7),vz:Y(-.5,.5),L:Y(.55,.95),s0:.4,s1:Y(1.3,2),f0:S?22:7,f1:35,h:S?0:.9,r:.62,g:.61,b:.6,a:.42,rot:Y(0,6)})}}else if(i.add(h.x,h.y,h.z,1.1,f.r*1.5,f.g*1.5,f.b*1.3,0,0),e>0&&g>.1)for(let m=0;m<2;m++)this.spk.add(h.x-d*m*.5,h.y,h.z-x*m*.5,d/e*.25,Y(-.4,.6),x/e*.25,.12,h.y-2,.07,1.5)}for(this.lp=u;l<this.ms.length;l++)this.ms[l].visible=!1}this.mi.forEach((l,u)=>{let h=t.mines[u];if(l.visible=!!h,!h)return;l.position.set(h.x,h.y+.1,h.z);let f=pn.mayin,c=Math.sin(a*9+h.x)>.1?1:.12;i.add(h.x,h.y+.42,h.z,.7*c+.2,2.6*c,.22*c,.16*c,0,0),i.add(h.x,h.y+.2,h.z,2.6,.26*c,.03*c,.03*c,0,0),i.add(h.x,h.y+1.7,h.z,.95,f.r*.8,f.g*.8,f.b*.8,.35,8+Zs.indexOf("mayin"))}),this.domes.forEach((l,u)=>{let h=t.domes[u];if(l.visible=!!h&&!(h.arm>0),h&&h.arm>0&&i.add(h.x,h.y+.5,h.z,9*(1+h.arm),.3,.9,2,0,1),l.visible){if(l.position.set(h.x,h.y,h.z),l.scale.set(4.6,5.2,4.6),e>0&&Math.random()<e*5){let f=Y(0,6.28),c=Y(.6,3.9);this.bolt(h.x+Math.cos(f)*c,h.y,h.z+Math.sin(f)*c,Y(5,9),1)}i.add(h.x,h.y+.4,h.z,8,.03,.12,.3,0,0)}}),this.domeM.uniforms.a.value=.2+.1*Math.sin(a*17)*Math.sin(a*41);for(let l of this.P){if(l.l-=e,l.l<=0)continue;if(l.vy-=l.gr*e,l.dr){let c=Math.exp(-l.dr*e);l.vx*=c,l.vy*=c,l.vz*=c}l.x+=l.vx*e,l.y+=l.vy*e,l.z+=l.vz*e;let u=1-l.l/l.L,h=1-u*u,f=l.k===2&&l.a>0&&l.r<1?l.a*h*1.05:h;i.add(l.x,l.y,l.z,q1(l.s0,l.s1,u),l.r*f,l.g*f,l.b*f,l.a*h,l.k,l.rot)}this.P=this.P.filter(l=>l.l>0),this.rings=this.rings.filter(l=>{if(l.l-=e,l.l<=0)return l.m.visible=!1,!1;let u=1-l.l/l.L,h=1-Math.pow(1-u,3);return l.m.scale.set(l.r*h,8*(1-u)+1,l.r*h),l.m.material.uniforms.a.value=(1-u)*2,!0}),i.end()}drawViews(t,e){let i=this.r;i.setScissorTest(!0);for(let n of this.views){let r=Math.round(n.rect[0]*t),a=Math.round(n.rect[1]*e),o=Math.round(n.rect[2]*t),l=Math.round(n.rect[3]*e),u=i.getRenderTarget();if(u?(u.viewport.set(r,a,o,l),u.scissor.set(r,a,o,l),u.scissorTest=!0,i.setRenderTarget(u)):(i.setViewport(r,a,o,l),i.setScissor(r,a,o,l)),n.cam.aspect!==o/l&&(n.cam.aspect=o/l),n.cam.updateProjectionMatrix(),this.world.sky.position.copy(n.cam.position),this.std){let p=this.views.length<=(this.q==="yuksek"?2:1);this.sun.castShadow!==p&&(this.sun.castShadow=p);let x=new q(0,0,-1).applyQuaternion(n.cam.quaternion);x.y=0,x.normalize().multiplyScalar(this.shK*.62);let g=2*this.shK/this.sun.shadow.mapSize.x,m=this.sun.target.position;m.copy(n.cam.position).add(x),m.x=Math.round(m.x/g/8)*g*8,m.y=Math.round(m.y*2)/2,m.z=Math.round(m.z/g/8)*g*8,this.sun.position.copy(m).addScaledVector(this.sd,210),this.sun.target.updateMatrixWorld()}for(let p of this.cars)for(let x of p.lv)for(let g of x.children)g.name==="glass"&&(g.visible=!(n.mode===3&&this.cars[n.own]===p));let h=n.own!==void 0&&this.cars[n.own],f=h&&n.mode===4&&h.g.visible;f&&this.hideCars([n.own],!0);let c=this.views.length>2?8:this.q==="yuksek"?15:10;for(let p of this.cars)p.lod.levels[1].distance=this.q==="dusuk"?h===p&&this.views.length===1?14:7:c;this.sp.m.material.uniforms.me.value=n.own===void 0?-1:n.own,this.lines.visible=(n.sp||0)>.02,this.lines.material.uniforms.a.value=n.sp||0,this.lines.material.uniforms.c.value.set(n.spc||"#ffffff"),this.sp.m.material.uniformsNeedUpdate=!0,i.clear();let d=[];if(n.own!==void 0&&!(n.mode>1)&&!n.back){let p=n.cam.position,x=this.cars[n.own].g,g=n.camH||0,m=Math.sin(g),v=Math.cos(g);this.cars.forEach((M,S)=>{if(S===n.own||!M.g.visible)return;let R=M.g.position.x-p.x,E=M.g.position.z-p.z,b=R*m+E*v,w=Math.abs(-R*v+E*m);b>-4&&b<4.3&&w<2.1&&d.push(S)}),d.length&&this.hideCars(d,!0)}{let p=this.q==="orta"&&this.views.length===1;i.shadowMap.autoUpdate=!p,p&&(this.sf=(this.sf||0)+1)%2&&(i.shadowMap.needsUpdate=!0)}i.render(this.s,n.cam),d.length&&this.hideCars(d,!1),f&&this.hideCars([n.own],!1),u&&(u.scissorTest=!1,u.viewport.set(0,0,t,e),u.scissor.set(0,0,t,e))}i.setScissorTest(!1),i.getRenderTarget()||i.setViewport(0,0,t,e)}hideCars(t,e){let i=this.zero||(this.zero=new fe().makeScale(0,0,0)),n=this.sv=this.sv||{};for(let r of t){let a=this.cars[r];a.g.visible=!e;for(let o=0;o<a.wi.length;o+=2){let l=a.wi[o],u=a.wi[o+1],h=r*8+o;e?(n[h]=n[h]||new fe,l.getMatrixAt(u,n[h]),l.setMatrixAt(u,i)):l.setMatrixAt(u,n[h]),l.instanceMatrix.needsUpdate=!0}}}draw(t){if(this.views=t,this.cmp){this.r.info.autoReset=!1,this.r.info.reset();let e=this.fin.u,i=t.length===1&&t[0].sp||0;e.b.value=Math.min(1,i*.9),e.vg.value=t.length===1?1:0,e.tm.value=this.time%1,this.cmp.render()}else this.drawViews(this.W,this.H)}},jp=["Yak\u0131n takip","Uzak takip","Kaput","\u0130\xE7eriden","Tampon"],Tc=class{constructor(){this.cam=new bi(60,1.7,.3,2600),this.h=null,this.sh=0,this.look=new q,this.dip=0,this.dv=0,this.n=0,this.e=new Qi(0,0,0,"YXZ"),this.pp=new q,this.lk=0}kick(t){this.sh=Math.min(1.2,this.sh+t)}land(t){this.dv-=Math.min(9,t*.45),t>11&&this.kick(Math.min(.5,(t-9)*.045))}update(t,e,i={}){let n=i.mode|0,r=Math.atan2(t.vl||0,Math.max(10,Math.abs(t.v)));(this.h===null||i.snap)&&(this.h=t.h,this.y=t.y,this.v=t.v,this.sd=0,this.nz=0,this.ph=t.h,this.yr=0);let a=t.h-r*.35-this.h;a=Math.atan2(Math.sin(a),Math.cos(a)),this.h+=a*(1-Math.exp(-e*(t.drift>.3?4.6:7)));let o=t.h-this.ph;o=Math.atan2(Math.sin(o),Math.cos(o)),this.ph=t.h,e>0&&(this.yr+=(o/e-this.yr)*(1-Math.exp(-e*3.6))),this.y+=(t.y-this.y)*(1-Math.exp(-e*(t.air?8:18))),this.v+=(t.v-this.v)*(1-Math.exp(-e*3.5)),this.sh*=Math.exp(-e*6);let l=t.nitro>0?1:t.bo?.6:0;this.nz+=(l-this.nz)*(1-Math.exp(-e*4)),this.dv+=(-120*this.dip-14*this.dv)*e,this.dip+=this.dv*e,this.n+=e*29;let u=Math.min(1.3,Math.max(0,this.v)/62),h=this.sh*this.sh*.42,f=x=>Math.sin(this.n*x)*Math.cos(this.n*x*.73+x)*h,c=i.geo,d=i.back?Math.PI:0,p;if(n<2||!c||t.dead>0){this.wr=(this.wr||0)+((t.dead>0?1:0)-(this.wr||0))*(1-Math.exp(-e*3));let x=n===1,g=c?Math.max(0,c.top-1.35)*.55:0,m=(x?7.9:5.5)+u*.55+this.nz*.45+g*1.6+this.wr*3.2+(c?Math.max(0,-c.zb-2.3)*.8:0),v=(x?2.75:1.95)+g+(t.air?.25:0)+this.wr*1.1,M=this.h+d,S=Math.sin(M),R=Math.cos(M),E=d?0:Math.max(-1.6,Math.min(1.6,-this.yr*1.8));this.cam.position.set(t.x-S*m+f(1.3),this.y+v+this.dip*.4+f(1.7),t.z-R*m+f(1.1)),this.look.set(t.x+S*8-R*E,this.y+(x?.9:1)+this.dip*.2,t.z+R*8+S*E),this.cam.near!==.3&&(this.cam.near=.3),this.cam.up.set(0,1,0),this.cam.lookAt(this.look),h>.01&&this.cam.rotateZ(f(.9)*.05),p=56+u*9+this.nz*7+(i.wide?4:0)}else{let x=n===2?c.hood:n===3?c.eye:c.front;this.e.set(t.pitch*(n===3?.85:1),t.h,-(t.roll||0)*(n===3?.7:1)),this.pp.set(x[0],x[1]+(t.sus||0)*.4+this.dip*.08,d&&n===4?c.back[0]-.1:x[2]).applyEuler(this.e),this.cam.position.set(t.x+this.pp.x+f(1.3)*.4,t.y+this.pp.y+f(1.7)*.4,t.z+this.pp.z+f(1.1)*.4),this.lk+=((d?0:-this.yr*.22-r*.3)-this.lk)*(1-Math.exp(-e*7)),this.e.set(-t.pitch*(n===3?.85:1)-.035,t.h+Math.PI+d+this.lk,(t.roll||0)*(n===3?.6:.85)),this.cam.quaternion.setFromEuler(this.e);let g=n===3?.05:.12;this.cam.near!==g&&(this.cam.near=g),p=(n===3?66:62)+u*8+this.nz*7}this.cam.fov+=(p-this.cam.fov)*(i.snap?1:1-Math.exp(-e*4.5)),this.sp=Math.max(0,u-.9)*.7+this.nz*.7}};function Jp(s,t,e){if(e.c===t.n)e.t==="hit"?s.kick(.4*Math.min(1.6,e.p)):e.t==="boom"?s.kick(1.2):e.t==="land"?s.land(e.p):e.t==="scrape"&&e.p>7&&s.kick(Math.min(.35,e.p*.014));else if((e.t==="boom"||e.t==="burst"&&e.k!=="atis")&&e.x!==void 0){let i=Math.hypot(e.x-t.x,e.z-t.z);i<22&&s.kick(.75*(1-i/22))}}var Ac=class{constructor(t){let e=this.r=new Ga({canvas:t,antialias:!0});e.setPixelRatio(Math.min(2,devicePixelRatio||1)),e.toneMapping=kr,e.toneMappingExposure=.8,e.shadowMap.enabled=!0,e.shadowMap.type=fs,this.s=new Gn,this.s.background=new It("#15171a"),this.s.fog=new pa("#15171a",11,24);let i=Fu(e,$s.sanayi,1024);this.s.environment=Uu(e,i,1).texture,this.s.environmentIntensity=.62;let n=new Rr("#fff1e0",2.6);n.position.set(4,7,3),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16}),n.shadow.bias=-6e-4,n.shadow.radius=5,this.s.add(n),this.cam=new bi(27,1.6,.1,60),this.hlm=new ti({color:"#eef3f8"}),this.tl=new ti({color:"#b3120f"}),this.a=.7,this.g=null;let r=new ne(new Vs(26,48),new _i({color:"#2a2c2f",roughness:.42,metalness:.1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.s.add(r);let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,20,64,64,64);l.addColorStop(0,"#fff"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,128,128),this.ug=new ne(new He(4,6.4),new ti({map:new hn(a),blending:Si,transparent:!0,depthWrite:!1})),this.ug.rotation.x=-Math.PI/2,this.ug.position.y=.01}set(t){let e=xc(t.car),i=JSON.stringify(t)+e.has0;if(i===this.k)return;if(this.k=i,this.g){this.s.remove(this.g);for(let f of this.ms)f.dispose()}let n=Wu("yuksek",Ti[t.col],t.kap),r=Ya("yuksek",null),a=e.has0?0:1,o=qu(e,a,n,this.hlm,this.tl);this.ms=[n.paint,n.det,n.glass,r];let l=Ou[t.rim|0],u=l<0?e:xc(l);for(let f=0;f<4;f++){let c=new ne(u.wh[a],r),d=f<2,p=f%2?1:-1,x=d?e.wr:e.wrr;c.rotation.order="YXZ",c.position.set(p*e.tr[d?0:1],x,e.wb[d?0:1]),c.scale.setScalar(x),c.rotation.y=(d?.3:0)+(p>0?0:Math.PI),c.castShadow=!0,o.add(c)}let h=qa[t.neon|0][1];this.ug.visible=!!h,h&&this.ug.material.color.set(h==="oto"?Ti[t.col]:h).multiplyScalar(.4),o.add(this.ug),this.s.add(o),this.g=o}draw(t){let e=this.r.domElement,i=e.clientWidth,n=e.clientHeight;if(!i||!n||!this.g)return;(this.w!==i||this.h!==n)&&(this.w=i,this.h=n,this.r.setSize(i,n,!1),this.cam.aspect=i/n,this.cam.updateProjectionMatrix()),this.a+=t*.35;let r=Math.max(9,13.5/this.cam.aspect);this.cam.position.set(Math.sin(this.a)*r,1.9,Math.cos(this.a)*r),this.cam.lookAt(0,.62,0),this.r.render(this.s,this.cam)}};var Zp=new URLSearchParams(location.search),$p=window.VOLTAJ_AYAR||{},Ka=Zp.get("mq"),Qp=Ka?[Ka]:$p.mqtt||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],Wr=new TextEncoder,j1=new TextDecoder,Ec=s=>{let t=Wr.encode(s);return[t.length>>8,t.length&255,...t]},Rc=(s,t)=>{let e=t.length,i=[];do{let r=e&127;e>>=7,e&&(r|=128),i.push(r)}while(e);let n=new Uint8Array(1+i.length+t.length);return n[0]=s,n.set(i,1),n.set(t,1+i.length),n},J1=self.crypto&&crypto.subtle,Cc=class{constructor(t){this.q=Promise.resolve(),this.last=0,this.ready=J1?(async()=>{let e=await crypto.subtle.importKey("raw",Wr.encode(t),"PBKDF2",!1,["deriveBits"]),i=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:Wr.encode("voltaj-v2"),iterations:6e4,hash:"SHA-256"},e,384));this.topic="voltaj/v2/"+[...i.slice(0,16)].map(n=>n.toString(16).padStart(2,"0")).join(""),this.k=await crypto.subtle.importKey("raw",i.slice(16),"AES-GCM",!1,["encrypt","decrypt"])})():Promise.reject(Error("https")),this.ready.catch(()=>{})}seal(t,e,i){t=Object.assign({},t,{_n:this.last=Math.max(this.last+1,Date.now())}),this.q=this.q.then(async()=>{let n=crypto.getRandomValues(new Uint8Array(12)),r=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:n,additionalData:Wr.encode(e)},this.k,Wr.encode(JSON.stringify(t)))),a=new Uint8Array(12+r.length);a.set(n),a.set(r,12),i(a)}).catch(()=>{})}async open(t,e){if(t.length<29||t.length>6e4)return null;try{return JSON.parse(j1.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12),additionalData:Wr.encode(e)},this.k,t.slice(12))))}catch{return null}}},Pc=class{constructor(t,e,i,n){this.url=t,this.topics=e,this.on=i,this.up=n,this.ok=!1,this.dead=!1,this.open()}open(){if(this.dead)return;let t;try{t=this.w=new WebSocket(this.url,"mqtt")}catch{return}t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>t.send(Rc(16,[...Ec("MQTT"),4,2,0,40,...Ec("vj"+Math.random().toString(36).slice(2,12))])),t.onmessage=e=>{let i=new Uint8Array(e.data),n=new Uint8Array(this.buf.length+i.length);n.set(this.buf),n.set(i,this.buf.length),this.buf=n,this.read()},t.onclose=()=>{this.ok=!1,clearInterval(this.pi),this.up&&this.up(!1),this.dead||setTimeout(()=>this.open(),2500)}}read(){for(;;){let t=this.buf;if(t.length<2)return;let e=1,i=0,n=0,r;do{if(e>=t.length)return;r=t[e++],i|=(r&127)<<n,n+=7}while(r&128);if(t.length<e+i)return;let a=t[0]>>4,o=t.slice(e,e+i);if(this.buf=t.slice(e+i),a===2){if(o[1]!==0)continue;let l=[0,1];for(let u of this.topics)l.push(...Ec(u),0);this.w.send(Rc(130,l)),this.pi=setInterval(()=>{try{this.w.send(Rc(192,[]))}catch{}},25e3)}else if(a===9)this.ok=!0,this.up&&this.up(!0);else if(a===3){let l=o[0]<<8|o[1];this.on(o.slice(2+l),this)}}}pub(t,e){if(!this.ok||this.w.readyState!==1)return;let i=Ec(t),n=new Uint8Array(i.length+e.length);n.set(i),n.set(e,i.length),this.w.send(Rc(48,n))}close(){this.dead=!0;try{this.w.close()}catch{}}},tm={iceServers:$p.ice||[{urls:"stun:stun.l.google.com:19302"}]},em=typeof RTCPeerConnection<"u"&&!Zp.has("nortc"),im=s=>new Promise(t=>{if(s.iceGatheringState==="complete")return t();let e=setTimeout(t,1800);s.addEventListener("icegatheringstatechange",()=>{s.iceGatheringState==="complete"&&(clearTimeout(e),t())})}),Ic=class{constructor(t,e){this.h=e,this.c=new Map,this.m=[],this.box=new Cc(t),this.box.ready.then(()=>{this.off||(this.T=this.box.topic,this.m=Qp.map(i=>new Pc(i,[this.T+"/h"],(n,r)=>this.box.open(n,"h").then(a=>a&&this.recv(a,r)),()=>e.status(this.m.filter(n=>n.ok).length))))},()=>e.status(-1)),this.iv=setInterval(()=>{let i=Date.now();for(let n of this.c.values())n.q=0,n.on&&i-n.last>4500&&(n.on=!1,e.leave(n))},700)}stop(){this.off=!0,clearInterval(this.iv);for(let t of this.m)t.close();for(let t of this.c.values())t.pc&&t.pc.close()}recv(t,e){if(this.off||typeof t._i!="string"||t._i.length>24||typeof t._k!="string")return;let i=this.c.get(t._i);if(!i){if(t.t!=="hi"||this.c.size>60)return;i={id:t._i,key:t._k,on:!1,n:0,q:0},this.c.set(t._i,i)}if(!(i.key!==t._k||!(t._n>i.n))){if(i.n=t._n,i.m=e,t.t==="offer")return this.answer(i,t.sdp);this.msg(i,t)}}msg(t,e){if(!(++t.q>140)){if(t.last=Date.now(),e.t==="hi"){if(t.w&&e._w!==t.w){if(this.relay(t,{t:"baska",w:e._w}),t.r)try{t.r.send(JSON.stringify({t:"baska",w:e._w}))}catch{}t.pc&&(t.pc.close(),t.pc=t.r=t.f=null)}t.w=e._w}else if(e._w&&t.w!==e._w)return;if(e.t==="p"){if(this.send(t,{t:"q",k:e.p}),t.on||!t.known)return;t.on=!0,this.h.back(t);return}e.t==="hi"&&(t.on=!0,t.known=!0),this.h.msg(t,e)}}async answer(t,e){if(!(!em||typeof e!="string"))try{t.pc&&t.pc.close();let i=t.pc=new RTCPeerConnection(tm);i.ondatachannel=n=>{let r=n.channel;r.label!=="r"&&r.label!=="f"||(t[r.label]=r,r.onmessage=a=>{try{this.msg(t,JSON.parse(a.data))}catch{}},r.onclose=()=>{t[r.label]===r&&(t[r.label]=null)})},await i.setRemoteDescription({type:"offer",sdp:e}),await i.setLocalDescription(await i.createAnswer()),await im(i),this.relay(t,{t:"ans",sdp:i.localDescription.sdp})}catch{}}relay(t,e){this.box.seal(e,t.id,i=>t.m&&t.m.pub(this.T+"/p/"+t.id,i))}direct(t){return!!(t.r&&t.r.readyState==="open")}send(t,e,i){let n=i?t.f:t.r;if(n&&n.readyState==="open"){if(i&&n.bufferedAmount>6e4)return;try{n.send(JSON.stringify(e))}catch{}}else i||this.relay(t,e)}},Lc=class{constructor(t,e,i,n){this.id=e,this.key=i,this.h=n,this.last=0,this.ping=0,this.m=[],this.n=0,this.w=Math.random().toString(36).slice(2,9),this.box=new Cc(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=Qp.map(r=>new Pc(r,[this.T+"/p/"+e],(a,o)=>this.box.open(a,e).then(l=>{!l||!(l._n>this.n)||(this.n=l._n,!this.use&&l.t!=="q"&&(this.use=o),this.on(l))}),a=>{a&&n.up()}))},()=>n.fail()),this.iv=setInterval(()=>{!this.joined||this.off||(this.k=(this.k||0)+1,this.kt=performance.now(),this.send({t:"p",p:this.k}),Date.now()-this.last>4e3&&(this.use=null,n.lost()))},1e3)}stop(){this.off=!0,clearInterval(this.iv),this.pc&&this.pc.close();for(let t of this.m)t.close()}on(t){if(!this.off){if(this.last=Date.now(),t.t==="q"){t.k===this.k&&(this.ping=performance.now()-this.kt);return}if(t.t==="baska"){t.w!==this.w&&(this.stop(),this.h.other());return}if(t.t==="ans"){this.pc&&this.pc.signalingState==="have-local-offer"&&this.pc.setRemoteDescription({type:"answer",sdp:t.sdp}).catch(()=>{});return}this.h.msg(t)}}get direct(){return!!(this.r&&this.r.readyState==="open")}async rtc(){if(!(!em||this.direct||this.busy||this.off)){this.busy=!0;try{this.pc&&this.pc.close();let t=this.pc=new RTCPeerConnection(tm),e=t.createDataChannel("f",{ordered:!1,maxRetransmits:0}),i=t.createDataChannel("r");e.onmessage=i.onmessage=n=>{try{this.on(JSON.parse(n.data))}catch{}},i.onopen=()=>{this.r=i,this.f=e,this.tries=0,this.h.direct(!0)},i.onclose=()=>{this.r===i&&(this.r=this.f=null,this.h.direct(!1),setTimeout(()=>this.rtc(),1200))},await t.setLocalDescription(await t.createOffer()),await im(t),this.relay({t:"offer",sdp:t.localDescription.sdp})}catch{}setTimeout(()=>{this.busy=!1,!this.direct&&(this.tries=(this.tries||0)+1)<4&&this.rtc()},7e3)}}relay(t){this.box.seal(Object.assign({},t,{_i:this.id,_k:this.key,_w:this.w}),"h",e=>{if(this.use)this.use.pub(this.T+"/h",e);else for(let i of this.m)i.pub(this.T+"/h",e)})}send(t,e){let i=e?this.f||this.r:this.r;i&&i.readyState==="open"?i.send(JSON.stringify(t.t==="hi"?Object.assign({_w:this.w},t):t)):this.relay(t)}};var Dn=(s,t,e)=>s<t?t:s>e?e:s,qr=[1100,2e3,3200,4700,6400,8200],nm=[0,1,2,3,0,0,2,3,3,2,0,1],Dc=[0,15,25,35.5,47,59,96],kc=class{constructor(){this.on=!0,this.eng=[],this.v={motor:.6,efekt:.8},this.B=null,this.last={}}get kapali(){return!this.x||this.x.state!=="running"}uyan(){if(this.x&&this.x.state!=="running"&&this.x.state!=="closed")try{let t=this.x.resume();t&&t.catch&&t.catch(()=>{})}catch{}}start(){if(this.x){this.uyan();return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-16,this.out.ratio.value=5,this.g=e.createGain(),this.g.gain.value=this.on?.85:0,this.out.connect(this.g),this.g.connect(e.destination),this.mo=e.createGain(),this.fx=e.createGain(),this.mo.connect(this.out),this.fx.connect(this.out),this.vol(),e.resume&&e.resume(),zp().then(i=>{let n=new DataView(i),r=n.getUint32(0,!0),a=n.getUint32(4,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,r))),l=8+r;this.B={};for(let u of o){let h=new Int16Array(i,l+u.o*2,u.n),f=e.createBuffer(1,u.n,a),c=f.getChannelData(0);for(let d=0;d<u.n;d++)c[d]=h[d]/32768;this.B[u.k]=f}}).catch(()=>{})}vol(t,e){t!==void 0&&(this.v.motor=t),e!==void 0&&(this.v.efekt=e),this.x&&(this.mo.gain.value=this.v.motor*this.v.motor*1.5,this.fx.gain.value=this.v.efekt*this.v.efekt*1.35)}mute(t){this.on=!t,this.x&&(this.g.gain.value=t?0:.85)}loop(t,e){let i=this.x,n=i.createBufferSource(),r=i.createGain();return n.buffer=this.B[t],n.loop=!0,r.gain.value=0,n.connect(r),r.connect(e),n.start(0,Math.random()*n.buffer.duration*.9),{s:n,g:r}}play(t,e=1,i=1,n=0,r=0){if(!this.B||!this.B[t]||e<.02)return;let a=this.x,o=a.currentTime;if(this.last[t]&&o-this.last[t]<.045)return;this.last[t]=o;let l=a.createBufferSource(),u=a.createGain();l.buffer=this.B[t],l.playbackRate.value=i*(.96+Math.random()*.08),u.gain.value=Math.min(1,e);let h=l;if(r){let f=a.createBiquadFilter();f.type="lowpass",f.frequency.value=r,h.connect(f),h=f}if(n&&a.createStereoPanner){let f=a.createStereoPanner();f.pan.value=Dn(n,-.8,.8),h.connect(f),h=f}h.connect(u),u.connect(this.fx),l.start()}mk(t){let e=this.x,i=nm[t.car||0],n=e.createBiquadFilter(),r=e.createGain();return n.type="lowpass",n.frequency.value=900,n.Q.value=.3,r.gain.value=0,n.connect(r),r.connect(this.mo),{t:i,f:n,g:r,L:qr.map(o=>this.loop("e"+i+"_"+o,n)),sk:this.loop("lastik",this.fx),wi:this.loop("ruzgar",this.fx),ro:this.loop("yol",this.fx),rpm:1100,gear:1,cut:0,ld:0}}kill(t){for(let e of[...t.L,t.sk,t.wi,t.ro]){try{e.s.stop()}catch{}e.g.disconnect()}t.g.disconnect()}engines(t,e=1){if(!this.x||!this.B)return;let i=this.x.currentTime,n=Dn(i-(this.te||i),0,.1);for(this.te=i;this.eng.length>t.length;)this.kill(this.eng.pop());t.forEach((r,a)=>{let o=this.eng[a];(!o||o.t!==nm[r.car||0])&&(o&&this.kill(o),o=this.eng[a]=this.mk(r)),isFinite(o.rpm)||(o.rpm=1100);let l=e/Math.sqrt(t.length),u=Math.max(0,Math.abs(r.v)||0),h=r.dead>0||r.dead===8||!isFinite(r.v),f=o.t===3?8300:o.t===0?7400:6300;!h&&!r.air&&(u>Dc[o.gear]*1&&o.gear<6?(o.gear++,o.cut=.13,this.play("vites",.16*l)):o.gear>1&&u<Dc[o.gear-1]*.86&&o.gear--);let c=Dc[o.gear-1]*.52,d=Dn((u-c)/(Dc[o.gear]-c),0,1),p=(r.in&&r.in.g||r.bo||r.nitro>0)&&!(r.in&&r.in.b&&!(r.drift>.3))?1:0,x=1050+(f-1050)*(.24+.76*d)*(o.gear===1?Dn(u/7+.3,.3,1):1);r.air&&p&&(x=f*.97),r.drift>.3&&(x=Math.min(f,x*1.08)),u<1.5&&(x=p?2600:1050),o.cut=Math.max(0,o.cut-n),o.rpm+=(x-o.rpm)*(1-Math.exp(-n*(o.cut>0?22:10))),o.ld+=((o.cut>0?.15:p?1:.28)-o.ld)*(1-Math.exp(-n*14));let g=Dn(o.rpm,900,9e3),m=0;for(;m<4&&g>qr[m+1];)m++;let v=Dn((g-qr[m])/(qr[m+1]-qr[m]),0,1);o.L.forEach((S,R)=>{S.s.playbackRate.setTargetAtTime(Dn(g/qr[R],.45,2.2),i,.02),S.g.gain.setTargetAtTime(R===m?Math.cos(v*1.5708):R===m+1?Math.sin(v*1.5708):0,i,.03)}),o.f.frequency.setTargetAtTime((520+g*.36)*(.55+.75*o.ld),i,.04),o.g.gain.setTargetAtTime(h?0:(.13+.27*o.ld+.06*g/8e3)*l*(r.car===8?.3:1),i,.05);let M=r.drift>.3&&!r.air?Dn(Math.abs(r.vl||0)/17,0,1):r.in&&r.in.b&&u>18&&!r.air?.35:!r.air&&Math.abs(r.vl||0)>3.4?.16:0;o.sk.g.gain.setTargetAtTime(h?0:M*.17*l,i,.07),o.sk.s.playbackRate.setTargetAtTime(.82+M*.16+u/600,i,.08),o.wi.g.gain.setTargetAtTime(h?0:Math.pow(u/65,2)*.13*l*(r.bo||r.nitro>0?1.5:1),i,.1),o.wi.s.playbackRate.setTargetAtTime(.7+u/110,i,.1),o.ro.g.gain.setTargetAtTime(h||r.air?0:Dn(u/60,0,1)*.13*l,i,.05),o.ro.s.playbackRate.setTargetAtTime(.6+u/90,i,.1)})}events(t,e){if(!this.x||!this.B)return;let i=0;for(let n of t){let r=e(n),a=(l,u,h,f)=>this.play(l,u*r*r,h,0,f||(r<.55?1400+r*5e3:0)),o=r>.9;if(n.t==="beep"?this.play("say",.5):n.t==="go"&&this.play("basla",.6),n.t==="kill"&&o&&this.play("al",.5,.7),!(r<.12))switch(n.t){case"boom":a("patla",1),a("patla2",.55,.62),this.play("carp",.5*r*r,.7,0,r<.55?1800:0),setTimeout(()=>{a("kirik",.32,.9),a("carp2",.35,.75)},190),setTimeout(()=>a("carp",.3,.62),620);break;case"burst":n.k==="varil"?a("varil",.9):n.k==="atis"?a("carp2",.4,1.3):a("patla2",.8);break;case"wave":a("dalga",.7);break;case"hit":a(n.p>1.2?"carp":"carp2",.6,n.p>1.2?.85:1),n.p>1.2&&a("kirik",.22,1.1);break;case"scrape":i++<2&&(n.p>9?(a("carp",Math.min(.7,n.p*.03),1.05-Math.min(.35,n.p*.012)),n.p>16&&a("kirik",Math.min(.3,n.p*.011),1.05),a("surt",Math.min(.3,n.p*.014),.8)):a("surt",Math.min(.28,.05+n.p*.02)));break;case"pick":o&&this.play("al",.35);break;case"use":({nitro:()=>a("nitro",.65),gudum:()=>a("fuze",.6),atis:()=>a("atis",.5),kalkan:()=>a("kalkan",.45),tamir:()=>a("tamir",.45),mayin:()=>a("mayin",.5),simsek:()=>a("mayin",.3)}[n.k]||(()=>{}))();break;case"bolt":a("simsek",.75);break;case"zap":a("carp2",.4,1.4);break;case"block":a("kalkan",.4,1.3);break;case"sbreak":n.q||a("kirik",.55);break;case"land":n.p>4&&a("inis",Math.min(.6,n.p*.035));break;case"fall":a("patla2",.5,.6);break;case"near":case"dodge":o&&this.play("gec",.5);break;case"jumpok":break;case"lock":o&&this.play("kilit",.4);break;case"lap":o&&this.play("tur",.4);break;case"fin":o&&this.play("bitis",.6);break;case"cyc":o&&this.play("kilit",.22,1.3)}}}alarm(t){if(!this.x||!this.B)return;let e=this.x.currentTime;t<150&&e>(this.al||0)&&(this.al=e+Dn(t/110,.16,.7),this.play("uyari",.3,t<30?1.25:1))}ambient(t,e){if(!this.x||!this.B)return;let i=this.x.currentTime;if(!this.am){this.am={};for(let n of["deniz","sehir"])this.am[n]=this.loop(n,this.fx)}this.am.deniz.g.gain.setTargetAtTime(t==="sahil"?.09*e:0,i,.8),this.am.sehir.g.gain.setTargetAtTime(t==="sahil"?0:.07*e,i,.8)}};var be=(s,t,...e)=>{let i=document.createElement(s);t&&(i.className=t);for(let n of e)n!=null&&i.append(n);return i},Ee=(s,t)=>{t=String(t),s._v!==t&&(s._v=t,s.textContent=t)},sm=s=>(s=Math.max(0,s),Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0")+"."+Math.floor(s*10%10)),Nc=class{constructor(t=300){let e=1e9,i=-1e9,n=1e9,r=-1e9;for(let d=0;d<re;d++)e=Math.min(e,Ue[d]),i=Math.max(i,Ue[d]),n=Math.min(n,ze[d]),r=Math.max(r,ze[d]);e-=20,i+=20,n-=20,r+=20,this.x0=e,this.z0=n,this.c=be("canvas","map");let a=this.k=(t-28)/(i-e);this.c.width=t,this.c.height=Math.round((r-n)*a+28);let o=this.b=document.createElement("canvas");o.width=t,o.height=this.c.height;let l=o.getContext("2d");l.lineJoin="round";let u=()=>{l.beginPath();for(let d=0;d<=re;d+=4){let[p,x]=this.p(Ue[d%re],ze[d%re]);d?l.lineTo(p,x):l.moveTo(p,x)}l.closePath()};u(),l.strokeStyle="rgba(14,16,18,.7)",l.lineWidth=12,l.stroke(),u(),l.strokeStyle="#eceef0",l.lineWidth=5,l.stroke(),l.lineWidth=3,l.strokeStyle="#e3bb4f",l.beginPath();let h=0;for(let d=0;d<re;d+=2){let p=Vi[d];if(p!==p||Math.abs(p)<9){h=0;continue}let[x,g]=this.p(Ue[d]-vi[d]*p,ze[d]+xi[d]*p);h++?l.lineTo(x,g):l.moveTo(x,g)}l.stroke();let[f,c]=this.p(Ue[0],ze[0]);l.fillStyle="#c8371f",l.fillRect(f-2.5,c-10,5,20)}p(t,e){return[this.c.width-14-(t-this.x0)*this.k,this.c.height-14-(e-this.z0)*this.k]}draw(t,e){let i=this.c.getContext("2d");i.clearRect(0,0,this.c.width,this.c.height),i.drawImage(this.b,0,0);let n=(r,a,o)=>{let[l,u]=this.p(r.x,r.z);i.beginPath(),i.arc(l,u,a,0,7),i.fillStyle=o,i.fill()};for(let r of t)r!==e&&!r.human&&n(r,4.5,Ti[r.col]);for(let r of t)r!==e&&r.human&&(n(r,8,"#fff"),n(r,6,Ti[r.col]));e&&(n(e,10,"#fff"),n(e,7,Ti[e.col]))}};var om=s=>{let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,t)));return e.o=4+t+(4-(4+t)%4)%4,e.b=s,e},Fc=(s,t)=>new Uint8Array(s.b,s.o+t[0],t[1]),Z1=s=>Du("p"+s).then(om),lm=s=>Du(s).then(om);var Qn="precision highp float;",ts="precision mediump float;",Uc="float d=gl_Position.w*uF.w;vF=1.-exp(-d*d);",Ms={dunya:[Qn+"attribute vec4 p,c;attribute vec2 u;uniform mat4 uV;uniform vec3 uS,uO;uniform mediump vec4 uF;uniform float uK;varying vec2 vU;varying vec3 vC;varying float vF;void main(){gl_Position=uV*vec4(p.xyz*uS+uO,1.);vU=u*uK;vC=c.rgb*2.;"+Uc+"}",ts+"uniform sampler2D t;uniform mediump vec4 uF;varying vec2 vU;varying vec3 vC;varying float vF;void main(){gl_FragColor=vec4(mix(texture2D(t,vU).rgb*vC,uF.rgb,vF),1.);}"],agac:[null,ts+"uniform sampler2D t;uniform mediump vec4 uF;varying vec2 vU;varying vec3 vC;varying float vF;void main(){vec4 a=texture2D(t,vU);if(a.a<.42)discard;gl_FragColor=vec4(mix(a.rgb*vC,uF.rgb,vF),1.);}"],esya:[Qn+"attribute vec3 p;attribute vec2 u;attribute vec4 c;uniform mat4 uV,uM;uniform mediump vec4 uF;varying vec2 vU;varying vec3 vC;varying float vF;void main(){gl_Position=uV*(uM*vec4(p,1.));vU=u;vC=c.rgb*2.;"+Uc+"}",null],gok:[Qn+"attribute vec3 p;attribute vec2 u;uniform mat4 uV;uniform vec3 uO;varying vec2 vU;void main(){vU=u;gl_Position=uV*vec4(p+uO,1.);gl_Position.z=gl_Position.w*.99999;}",ts+"uniform sampler2D t;varying vec2 vU;void main(){gl_FragColor=vec4(texture2D(t,vU).rgb,1.);}"],deniz:[Qn+"attribute vec3 p;uniform mat4 uV;uniform vec3 uO,uC;uniform mediump vec4 uF;uniform float uT;varying vec2 a,b;varying float vF,k;void main(){vec3 w=p+uO;gl_Position=uV*vec4(w,1.);vec2 q=p.xz*.035;a=q+vec2(uT*.021,uT*.013);b=q.yx*1.7+vec2(-uT*.017,uT*.023);float e=length(w-uC);k=pow(1.-clamp((uC.y-w.y)/e,0.,1.),4.);"+Uc+"}",ts+"uniform sampler2D t;uniform mediump vec4 uF;varying vec2 a,b;varying float vF,k;void main(){float n=texture2D(t,a).r+texture2D(t,b).r-1.;vec3 c=mix(vec3(.10,.33,.42)+n*.22,uF.rgb*(.93+n*.35),k*.85);gl_FragColor=vec4(mix(c,uF.rgb,vF),1.);}"],arac:[Qn+`attribute vec4 p,n,c;uniform mat4 uV,uW[5];uniform vec3 uE,uG,uU,uA,uB,uP,uL;uniform mediump vec4 uF;uniform float uX,uD,uI;varying vec3 vC,vQ;varying vec2 vR;varying float vF,vG,vB;
void main(){mat4 m=uW[int(p.w+.5)];vec4 w=m*vec4(p.xyz*uX,1.);gl_Position=uV*w;vec3 N=normalize((m*vec4(n.xyz,0.)).xyz);float k=floor(n.w*127.+.5);vec3 I=uG*max(dot(N,uU),0.)+mix(uB,uA,N.y*.5+.5);vec3 L=min(vec3(1.7),pow(I,vec3(.4545)));vec3 b=c.rgb;vB=0.;vQ=p.xyz*uX;
 if(k>.5&&k<1.5){b=uP;vB=1.;}vec3 e=normalize(w.xyz-uE),r=reflect(e,N);float f=1.-max(dot(-e,N),0.);f=f*f*f;vG=k<.5?.1*(1.-c.a)+.12*f:k<1.5?.17+.5*f:k<2.5?.1+.55*f:.12;vG*=1.-uI;vR=r.xz/(1.+abs(r.y))*.5+.5;if(r.y<0.){vR=vec2(.5)+(vR-.5)*1.02;vG*=max(.12,1.+r.y*2.5);}
 vC=b*L*(1.-uD*.32)*(1.-uI*.88);if(k>3.5)vC=uL;else if(k>2.5)vC=vec3(.78,.81,.86);`+Uc+"}",ts+"uniform sampler2D t;uniform mediump vec4 uF;uniform vec3 uY;uniform float uK;varying vec3 vC,vQ;varying vec2 vR;varying float vF,vG,vB;void main(){vec3 c=vC;if(uK>.5&&vB>.5){float a=abs(vQ.x),k=0.;if(uK<1.5)k=step(.1,a)*step(a,.3);else if(uK<2.5)k=step(vQ.y,.6);else if(uK<3.5)k=step(0.,sin((vQ.z+vQ.y*1.6)*3.4))*step(vQ.z,.6)*step(-1.7,vQ.z);else if(uK<4.5)k=step(.0,sin(vQ.z*14.)*sin((vQ.y+vQ.x*.8)*14.))*step(vQ.z,.7);else k=step(.35,sin(vQ.z*5.+vQ.x*2.)*sin(vQ.y*17.+vQ.z*7.))*step(vQ.z,1.1);c=mix(c,uY*dot(c,vec3(.5))+uY*.12,k);}c+=texture2D(t,vR).rgb*vG;gl_FragColor=vec4(mix(c,uF.rgb,vF),1.);}"],efekt:[Qn+"attribute vec3 p;attribute vec2 u;attribute vec4 c;uniform mat4 uV;varying vec2 vU;varying vec4 vC;void main(){gl_Position=uV*vec4(p,1.);vU=u;vC=c;}",ts+"uniform sampler2D t;varying vec2 vU;varying vec4 vC;void main(){gl_FragColor=vC*texture2D(t,vU).a;}"],duman:[Qn+"attribute vec3 p;attribute vec2 u;attribute vec4 c;attribute float h;uniform mat4 uV;varying vec2 vU;varying vec4 vC;varying float vH;void main(){gl_Position=uV*vec4(p,1.);vU=u;vC=c;vH=h;}",ts+"uniform sampler2D t;uniform vec3 sun,amb;varying vec2 vU;varying vec4 vC;varying float vH;void main(){vec3 s=texture2D(t,vU).rgb;float a=smoothstep(.04,.9,s.r)*vC.a;vec3 q=vC.rgb*(amb+sun*s.b);float e=s.g*vH;q+=vec3(smoothstep(.1,.45,e)*1.5,smoothstep(.24,.8,e),smoothstep(.5,1.1,e)*.8);gl_FragColor=vec4(min(q,1.)*a,a);}"],iz:[Qn+"attribute vec3 p;attribute float a;uniform mat4 uV;varying float v;void main(){gl_Position=uV*vec4(p,1.);v=a;}",ts+"varying float v;void main(){gl_FragColor=vec4(0.,0.,0.,v);}"],kure:[Qn+"attribute vec3 p;uniform mat4 uV,uM;uniform vec3 uE;varying float f;void main(){vec4 w=uM*vec4(p,1.);gl_Position=uV*w;vec3 n=normalize((uM*vec4(p,0.)).xyz);f=1.-abs(dot(n,normalize(w.xyz-uE)));f=f*f*f+.04;}",ts+"uniform vec3 uC;varying float f;void main(){gl_FragColor=vec4(uC*f,0.);}"]};Ms.agac[0]=Ms.dunya[0];Ms.esya[1]=Ms.dunya[1];var ja=2600,rm=new fe,am=new fe,Ww=new It,zc=s=>new Float32Array(s),Bc=class extends Hr{constructor(t){super(t,"hafif")}kur(){let t=this.r.domElement,e={alpha:!1,antialias:!0,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1},i=this.gl=t.getContext("webgl",e)||t.getContext("experimental-webgl",e);if(!i)throw Error("webgl");this.dn||(this.dn=1,t.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.kayip=1}),t.addEventListener("webglcontextrestored",()=>{this.kayip=0,this.kur(),this.gonder(),this.aracGonder()})),this.pr={},this.at={},this.ani=i.getExtension("EXT_texture_filter_anisotropic"),this.tx=new Map,this.vb={},this.arg={};let n=(o,l=i.ARRAY_BUFFER,u=i.STATIC_DRAW)=>{let h=i.createBuffer();return i.bindBuffer(l,h),i.bufferData(l,o,u),h};this.B=n;let r=new Uint16Array(ja*6);for(let o=0;o<ja;o++)r.set([o*4,o*4+1,o*4+2,o*4,o*4+2,o*4+3],o*6);this.qi=n(r,i.ELEMENT_ARRAY_BUFFER),this.ab=this.ab||new ArrayBuffer(ja*4*28),this.af=new Float32Array(this.ab),this.au=new Uint8Array(this.ab),this.sb=n(this.ab.byteLength,i.ARRAY_BUFFER,i.DYNAMIC_DRAW);{let o=[],l=[];for(let f=0;f<=10;f++)for(let c=0;c<=32;c++){let d=(c/32-.5)*6.2831853,p=-.12+f/10*(1.5707963+.12),x=Math.max(p,-.119);if(o.push(Math.cos(x)*Math.cos(d)*900,Math.sin(x)*900,Math.cos(x)*Math.sin(d)*900,c/32,f/10),f<10&&c<32){let g=f*33+c;l.push(g,g+1,g+32+1,g+1,g+32+2,g+32+1)}}this.dome={v:n(zc(o)),i:n(new Uint16Array(l),i.ELEMENT_ARRAY_BUFFER),n:l.length}}{let o=[],l=[];for(let f=0;f<=8;f++)for(let c=0;c<=12;c++){let d=c/12*6.2831853,p=(f/8-.5)*3.14159;if(o.push(Math.cos(p)*Math.cos(d),Math.sin(p),Math.cos(p)*Math.sin(d)),f<8&&c<12){let x=f*13+c;l.push(x,x+12+1,x+1,x+1,x+12+1,x+12+2)}}this.kr={v:n(zc(o)),i:n(new Uint16Array(l),i.ELEMENT_ARRAY_BUFFER),n:l.length}}{let o=[],l=[];for(let d=0;d<=20;d++)for(let p=0;p<=20;p++){let x=g=>(g=g*2-1,Math.sign(g)*(Math.abs(g)*120+Math.pow(Math.abs(g),4)*1900));if(o.push(x(p/20),0,x(d/20)),d<20&&p<20){let g=d*21+p;l.push(g,g+20+1,g+1,g+1,g+20+1,g+20+2)}}this.dz={v:n(zc(o)),i:n(new Uint16Array(l),i.ELEMENT_ARRAY_BUFFER),n:l.length};let h=document.createElement("canvas");h.width=h.height=128;let f=h.getContext("2d"),c=f.createImageData(128,128);for(let d=0;d<128;d++)for(let p=0;p<128;p++){let x=0;for(let[m,v,M,S]of[[1,2,0,1],[3,-1,1,.8],[-2,5,2,.6],[7,3,.5,.45],[-6,9,3,.4],[11,-8,1.7,.35]])x+=Math.sin((m*p+v*d)/128*6.28318+M)*S;let g=(d*128+p)*4;c.data[g]=c.data[g+1]=c.data[g+2]=128+x*32,c.data[g+3]=255}f.putImageData(c,0,0),this.dalga=this.doku(h,{rep:1,mip:1})}this.skb=n(this.sk.geometry.attributes.position.array.byteLength,i.ARRAY_BUFFER,i.DYNAMIC_DRAW),this.ska=n(this.sk.geometry.attributes.al.array.byteLength,i.ARRAY_BUFFER,i.DYNAMIC_DRAW),this.skD=1;{let o=document.createElement("canvas");o.width=o.height=1024;let l=o.getContext("2d");l.drawImage(this.sp.m.material.uniforms.t.value.image,0,0);let u=(p,x,g)=>{let m=document.createElement("canvas");m.width=m.height=124;let v=m.getContext("2d");if(v.drawImage(p,0,0,124,124),g){let M=v.getImageData(0,0,124,124),S=M.data;for(let R=0;R<S.length;R+=4)S[R+3]=S[R],S[R]=S[R+1]=S[R+2]=255;v.putImageData(M,0,0)}l.drawImage(m,x*128+2,514)};u(this.dSh.material.map.image,0),u(this.dUG.material.map.image,1,1),u(this.dHL.material.map.image,2,1),u(this.sc.m.material.map.image,3);let h=document.createElement("canvas");h.width=h.height=128;let f=h.getContext("2d"),c=f.createRadialGradient(64,64,34,64,64,62);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.8,"rgba(255,255,255,.55)"),c.addColorStop(.93,"#fff"),c.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=c,f.fillRect(0,0,128,128),u(h,4),l.fillStyle="#fff",l.fillRect(640,512,128,128);let d=l.createLinearGradient(768,0,896,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,"#fff"),d.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=d,l.fillRect(769,512,126,128),this.atl=this.doku(o)}this.pat=null,this.beyaz=(()=>{let o=document.createElement("canvas");o.width=o.height=2;let l=o.getContext("2d");return l.fillStyle="#fff",l.fillRect(0,0,2,2),this.doku(o)})();let a=o=>{o.updateMatrixWorld(!0);let l=o.matrixWorld.clone().invert(),u=[],h=[],f=new q,c=new q;return o.traverse(d=>{if(!d.isMesh)return;let p=l.clone().multiply(d.matrixWorld),x=d.geometry,g=u.length/9,m=d.material.color.clone().convertLinearToSRGB();for(let v=0;v<x.attributes.position.count;v++){f.fromBufferAttribute(x.attributes.position,v).applyMatrix4(p),c.fromBufferAttribute(x.attributes.normal,v).transformDirection(p);let M=(.62+.38*c.y)*.5;u.push(f.x,f.y,f.z,.5,.5,m.r*M,m.g*M,m.b*M,1)}for(let v=0;v<x.index.count;v++)h.push(g+x.index.getX(v))}),{v:n(zc(u)),i:n(new Uint16Array(h),i.ELEMENT_ARRAY_BUFFER),n:h.length}};this.mF=a(this.ms[0]),this.mM=a(this.mi[0]),this.aktif=null,this.nA=0}prog(t){let e=this.gl,i=this.pr[t];if(!i){let n=(l,u)=>{let h=e.createShader(l);return e.shaderSource(h,u),e.compileShader(h),h},r=e.createProgram();e.attachShader(r,n(e.VERTEX_SHADER,Ms[t][0])),e.attachShader(r,n(e.FRAGMENT_SHADER,Ms[t][1]));let a=Ms[t][0].match(/attribute [^;]+/g).join(",").replace(/attribute \w+ /g,"").split(","),o={};if(a.forEach((l,u)=>{e.bindAttribLocation(r,u,l),o[l]=u}),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(t+": "+e.getProgramInfoLog(r)+[...e.getAttachedShaders(r)].map(l=>e.getShaderInfoLog(l)));i=this.pr[t]={h:r,a:o,n:a.length,u:{}};for(let l=e.getProgramParameter(r,e.ACTIVE_UNIFORMS)-1;l>=0;l--){let u=e.getActiveUniform(r,l).name;i.u[u.replace("[0]","")]=e.getUniformLocation(r,u)}}if(this.aktif!==i){e.useProgram(i.h),this.aktif=i;for(let n=this.nA;n<i.n;n++)e.enableVertexAttribArray(n);for(let n=i.n;n<this.nA;n++)e.disableVertexAttribArray(n);this.nA=i.n}return i}dene(){for(let t in Ms)this.prog(t)}doku(t,e={}){let i=this.gl,n=i.createTexture();i.bindTexture(i.TEXTURE_2D,n),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!0),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);let r=e.opak?i.RGB:i.RGBA;i.texImage2D(i.TEXTURE_2D,0,r,r,e.opak?i.UNSIGNED_SHORT_5_6_5&&i.UNSIGNED_BYTE:i.UNSIGNED_BYTE,t);let a=e.rep?i.REPEAT:i.CLAMP_TO_EDGE;return i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,e.rs||a),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,a),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),e.mip?(i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_NEAREST),e.ani&&this.ani&&i.texParameteri(i.TEXTURE_2D,this.ani.TEXTURE_MAX_ANISOTROPY_EXT,e.ani)):i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),n}load(t){if(t===this.ti)return;bs(t),this.ti=t;let e=this.th=$s[Lt.theme];this.gl||this.kur(),this.sc.clear(),this.flip.L.length=this.spk.L.length=this.deb.L.length=0,this.P.length=0,this.sk.geometry.attributes.al.array.fill(0),this.skL={},this.skD=1,ys.length=0,this.H=null,this.world={g:new hi,lamps:[],reds:[],barrels:[],sky:new Le,parked:[],tick(){}};let i=this.is=(this.is||0)+1;return this.hazir=Z1(t).then(n=>this.resimler(n)).then(n=>{if(this.is===i){this.temiz(),this.H=n,this.world.lamps=n.lamps,this.world.reds=n.reds,ys.length=0;for(let r of n.smoke.slice(0,6))ys.push(r);for(let[r,a,o,l,u]of n.varil){let h=new Le;h.position.set(a,o,l),h.rotation.y=u,h.updateMatrix(),this.world.barrels[r]=h}for(let r=0;r<this.world.barrels.length;r++)this.world.barrels[r]||(this.world.barrels[r]={});this.gonder()}}),this.hazir.catch(()=>{}),this.hazir}resimler(t){let e=Promise.resolve(),i=n=>new Promise((r,a)=>{let o=URL.createObjectURL(new Blob([Fc(t,n)],{type:"image/jpeg"})),l=new Image;l.onload=()=>{URL.revokeObjectURL(o),r(l)},l.onerror=()=>a(Error("resim")),l.src=o});for(let n of t.tex)e=e.then(()=>i(n.d)).then(r=>{if(n.im=r,n.a)return i(n.a).then(a=>{let o=document.createElement("canvas");o.width=n.w,o.height=n.h;let l=o.getContext("2d");l.drawImage(a,0,0);let u=l.getImageData(0,0,n.w,n.h).data;l.drawImage(r,0,0);let h=l.getImageData(0,0,n.w,n.h);for(let f=3;f<u.length;f+=4)h.data[f]=u[f-3];n.im=h})});return t.vr&&(e=e.then(()=>i(t.vr.d)).then(n=>{t.vr.im=n})),e.then(()=>t)}temiz(){let t=this.gl,e=this.H0;if(e){for(let i of e.bl)t.deleteBuffer(i.V),t.deleteBuffer(i.I);for(let i of e.tex)t.deleteTexture(i.T);e.vr&&(t.deleteBuffer(e.vr.V),t.deleteBuffer(e.vr.I),t.deleteTexture(e.vr.T)),t.deleteTexture(e.env),this.H0=null}}gonder(){let t=this.H,e=this.gl,i=this.B;if(!t||!e)return;this.H0=t;for(let a of t.bl)a.V=i(Fc(t,a.v)),a.I=i(new Uint16Array(t.b,t.o+a.i[0],a.i[1]/2),e.ELEMENT_ARRAY_BUFFER);for(let a of t.tex)a.T=a.ad==="gok"?this.doku(a.im,{opak:1,rs:e.REPEAT}):this.doku(a.im,{rep:!a.a,mip:1,opak:!a.a,ani:a.h===1024?4:0});t.vr&&(t.vr.V=i(new Float32Array(t.b,t.o+t.vr.v[0],t.vr.v[1]/4)),t.vr.I=i(new Uint16Array(t.b,t.o+t.vr.i[0],t.vr.i[1]/2),e.ELEMENT_ARRAY_BUFFER),t.vr.n=t.vr.i[1]/2,t.vr.T=this.doku(t.vr.im,{opak:1})),t.pv=Fc(t,t.pvs),t.S=t.hi.map((a,o)=>(a-t.lo[o])/2),t.O=t.hi.map((a,o)=>(a+t.lo[o])/2);{let a=t.tex[t.tex.length-1].im,o=document.createElement("canvas");o.width=256,o.height=64;let l=o.getContext("2d");l.drawImage(a,0,0,256,64);let u=l.getImageData(0,0,256,64).data,h=document.createElement("canvas");h.width=h.height=64;let f=h.getContext("2d"),c=f.createImageData(64,64);for(let d=0;d<64;d++)for(let p=0;p<64;p++){let x=(p+.5)/32-1,g=1-(d+.5)/32,m=Math.min(1,Math.hypot(x,g)),v=1.5708-2*Math.atan(m),M=Math.min(255,(Math.atan2(g,x)/6.2831853+.5)*256|0),S=Math.max(0,Math.min(63,(1-(v+.12)/1.69)*64|0)),R=(S*256+M)*4,E=(d*64+p)*4;for(let b=0;b<3;b++)c.data[E+b]=u[R+b];c.data[E+3]=255}f.putImageData(c,0,0),t.env=this.doku(h,{opak:1})}let n=t.isik,r=n.exp*1.15;this.isk={G:n.sun.map(a=>a*r),A:n.ust.map(a=>a*r),B:n.alt.map(a=>a*r)},this.pist=1}aracGonder(){let t=this.gl;for(let e of["uzak","yakin"]){let i=Pe[e];if(!(!i||!t)){for(let n of i.m)n.V=this.B(Fc(i,n.v)),n.I=this.B(new Uint16Array(i.b,i.o+n.i[0],n.i[1]/2),t.ELEMENT_ARRAY_BUFFER);i.gl=t}}}resize(t,e,i){let n=Math.max(2,Math.round(t*i)),r=Math.max(2,Math.round(e*i));if(n===this.W&&r===this.H_)return;this.W=n,this.H_=r;let a=this.r.domElement;a.width=n,a.height=r}draw(t){this.views=t,!(this.kayip||!this.gl)&&this.drawViews(this.W,this.H_)}q4(t,e,i,n,r,a,o,l,u){let h=this.qn;if(h>=ja)return;this.qn=h+1;let f=this.af,c=this.au,d=h*24,p=a>=1?255:a<=0?0:a*255,x=o>=1?255:o<=0?0:o*255,g=l>=1?255:l<=0?0:l*255,m=u>=1?255:u<=0?0:u*255,v=[t,e,i,n];for(let M=0;M<4;M++){let S=v[M];f[d]=S[0],f[d+1]=S[1],f[d+2]=S[2],f[d+3]=M===1||M===2?r[2]:r[0],f[d+4]=M>1?r[3]:r[1];let R=(d+5)*4;c[R]=p,c[R+1]=x,c[R+2]=g,c[R+3]=m,d+=6}}yer(t,e,i,n,r,a,o,l){let u=t.instanceMatrix.array,h=e*16;if(u[h]===0&&u[h+2]===0)return;let f=u[h+12],c=u[h+13]+.03,d=u[h+14];if(l){let S=l.position;if((S.x-f)**2+(S.z-d)**2>14400)return}let p=u[h]/2,x=u[h+1]/2,g=u[h+2]/2,m=u[h+8]/2,v=u[h+9]/2,M=u[h+10]/2;this.q4([f-p+m,c-x+v,d-g+M],[f+p+m,c+x+v,d+g+M],[f+p-m,c+x-v,d+g-M],[f-p-m,c-x-v,d-g-M],i,n,r,a,o)}bas(t,e,i,n,r){if(i<=e)return;let a=this.gl,o=this.prog(t);a.uniformMatrix4fv(o.u.uV,!1,r),a.bindTexture(a.TEXTURE_2D,n),a.bindBuffer(a.ARRAY_BUFFER,this.sb),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,this.qi);let l=t==="duman"?28:24;a.vertexAttribPointer(o.a.p,3,a.FLOAT,!1,l,0),a.vertexAttribPointer(o.a.u,2,a.FLOAT,!1,l,12),a.vertexAttribPointer(o.a.c,4,a.UNSIGNED_BYTE,!0,l,20),t==="duman"&&a.vertexAttribPointer(o.a.h,1,a.FLOAT,!1,l,24),a.drawElements(a.TRIANGLES,(i-e)*6,a.UNSIGNED_SHORT,e*12),this.say.c++}drawViews(t,e){let i=this.gl,n=this.H,r=this.views.length;this.say={c:0,t:0},i.disable(i.BLEND),i.enable(i.SCISSOR_TEST),i.depthMask(!0);for(let a of this.views){let o=Math.round(a.rect[0]*t),l=Math.round(a.rect[1]*e),u=Math.round(a.rect[2]*t),h=Math.round(a.rect[3]*e);i.viewport(o,l,u,h),i.scissor(o,l,u,h);let f=n?n.sis:[.05,.06,.07];if(i.clearColor(f[0],f[1],f[2],1),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),!n)continue;let c=a.cam;c.aspect=u/h,c.updateProjectionMatrix(),c.updateMatrixWorld(),rm.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),this.sahne(a,rm.elements,c,r,n)}i.disable(i.SCISSOR_TEST)}sahne(t,e,i,n,r){let a=this.gl,o=i.position,l=this.say,u=[r.sis[0],r.sis[1],r.sis[2],r.sisK*1.12];a.enable(a.DEPTH_TEST),a.depthFunc(a.LEQUAL);let h=0,f=1e18;for(let _=0;_<re;_+=4){let A=(Ue[_]-o.x)**2+(ze[_]-o.z)**2;A<f&&(f=A,h=_)}let c=Math.min(r.nS-1,Math.floor(h*Se/r.adim))*r.nB,d=r.pv,p=[];for(let _=0;_<4;_++){let A=_%2?-1:1,T=_>>1;p.push([e[3]+A*e[T],e[7]+A*e[4+T],e[11]+A*e[8+T],e[15]+A*e[12+T]])}let x=(n>2?65:n>1?85:120)*(this.det||1),g=(n>2?420:n>1?650:1500)*(this.det||1),m=null,v=null,M=-1,S=-1,R=-1,E=-1,b=0,w=()=>{E>=0&&(a.drawElements(a.TRIANGLES,b,a.UNSIGNED_SHORT,E*2),l.c++,l.t+=b/3,E=-1)},C=r.parc;for(let _=0;_<C.length;_++){if(!(d[c+(_>>3)]&1<<(_&7)))continue;let A=C[_],T=A.bb,P=Math.max(T[0]-o.x,0,o.x-T[3]),k=Math.max(T[2]-o.z,0,o.z-T[5]);if(P*P+k*k>(A.k?x*x:g*g))continue;let L=1;for(let z=0;z<4;z++){let W=p[z];if(W[0]*(W[0]>0?T[3]:T[0])+W[1]*(W[1]>0?T[4]:T[1])+W[2]*(W[2]>0?T[5]:T[2])+W[3]<0){L=0;break}}if(!L)continue;let N=A.a?"agac":"dunya";if(N!==m||A.b!==M||A.t!==S||A.c!==R||A.d!==this.dB){if(w(),N!==m&&(v=this.prog(N),m=N,a.uniformMatrix4fv(v.u.uV,!1,e),a.uniform3fv(v.u.uS,r.S.map(z=>z*65535/65534)),a.uniform3fv(v.u.uO,r.O),a.uniform4fv(v.u.uF,u),a.uniform1f(v.u.uK,1/r.uvK),M=-1),A.b!==M){M=A.b;let z=r.bl[M];a.bindBuffer(a.ARRAY_BUFFER,z.V),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,z.I),a.vertexAttribPointer(v.a.p,4,a.SHORT,!0,16,0),a.vertexAttribPointer(v.a.u,2,a.SHORT,!1,16,8),a.vertexAttribPointer(v.a.c,4,a.UNSIGNED_BYTE,!0,16,12)}A.t!==S&&(S=A.t,a.bindTexture(a.TEXTURE_2D,r.tex[S].T)),A.c!==R&&(R=A.c,R?a.disable(a.CULL_FACE):a.enable(a.CULL_FACE)),A.d!==this.dB&&(this.dB=A.d,A.d?(a.enable(a.POLYGON_OFFSET_FILL),a.polygonOffset(-1.5,-3)):a.disable(a.POLYGON_OFFSET_FILL))}E>=0&&A.o===E+b?b+=A.n:(w(),E=A.o,b=A.n)}w(),a.disable(a.POLYGON_OFFSET_FILL),this.dB=0,a.disable(a.CULL_FACE);let y=(_,A,T)=>{a.bindBuffer(a.ARRAY_BUFFER,A.v),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,A.i)};{let _=null,A=(P,k,U)=>{_||(_=this.prog("esya"),a.uniformMatrix4fv(_.u.uV,!1,e),a.uniform4fv(_.u.uF,u)),a.bindTexture(a.TEXTURE_2D,U),a.bindBuffer(a.ARRAY_BUFFER,P.V||P.v),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,P.I||P.i),a.vertexAttribPointer(_.a.p,3,a.FLOAT,!1,36,0),a.vertexAttribPointer(_.a.u,2,a.FLOAT,!1,36,12),a.vertexAttribPointer(_.a.c,4,a.FLOAT,!1,36,20),a.uniformMatrix4fv(_.u.uM,!1,k.elements),a.drawElements(a.TRIANGLES,P.n,a.UNSIGNED_SHORT,0),l.c++,l.t+=P.n/3},T=(P,k)=>(P.x-o.x)**2+(P.z-o.z)**2<k*k;if(r.vr)for(let P of this.world.barrels)P.position&&P.visible&&T(P.position,220)&&A(r.vr,P.matrix,r.vr.T);for(let P of this.ms)P.visible&&T(P.position,200)&&(P.updateMatrix(),A(this.mF,P.matrix,this.beyaz));for(let P of this.mi)P.visible&&T(P.position,110)&&(P.updateMatrix(),A(this.mM,P.matrix,this.beyaz))}if(this.araclar(t,e,i,n,r,u),r.deniz!==null){let _=this.prog("deniz"),A=this.dz,T=1/.035,P=Math.round(o.x/T)*T,k=Math.round(o.z/T)*T;y(_,A),a.vertexAttribPointer(_.a.p,3,a.FLOAT,!1,12,0),a.uniformMatrix4fv(_.u.uV,!1,e),a.uniform3f(_.u.uO,P,r.deniz,k),a.uniform3f(_.u.uC,o.x,o.y,o.z),a.uniform4fv(_.u.uF,u),a.uniform1f(_.u.uT,this.time%1e3),a.bindTexture(a.TEXTURE_2D,this.dalga),a.drawElements(a.TRIANGLES,A.n,a.UNSIGNED_SHORT,0),l.c++,l.t+=A.n/3}{let _=this.prog("gok"),A=this.dome;y(_,A),a.vertexAttribPointer(_.a.p,3,a.FLOAT,!1,20,0),a.vertexAttribPointer(_.a.u,2,a.FLOAT,!1,20,12),a.uniformMatrix4fv(_.u.uV,!1,e),a.uniform3f(_.u.uO,o.x,o.y,o.z),a.bindTexture(a.TEXTURE_2D,r.tex[r.tex.length-1].T),a.drawElements(a.TRIANGLES,A.n,a.UNSIGNED_SHORT,0),l.c++,l.t+=A.n/3}this.etkiler(t,e,i,n,r)}araclar(t,e,i,n,r,a){let o=this.gl,l=i.position,u=this.isk,h=Pe.uzak,f=Pe.yakin;if(!h)return;(h.gl!==o||f&&f.gl!==o)&&this.aracGonder();let c=null,d=this.wA=this.wA||new Float32Array(80),p=[-i.matrixWorld.elements[8],-i.matrixWorld.elements[10]],x=t.own!==void 0&&!(t.mode>1)&&!t.back,g=t.camH||0,m=Math.sin(g),v=Math.cos(g);this.cars.forEach((M,S)=>{if(!M.g.visible)return;let R=S===t.own;if(R&&t.mode===4)return;let E=M.g.position,b=E.x-l.x,w=E.z-l.z,C=Math.hypot(b,w);if(C>(n>1?200:330)||b*p[0]+w*p[1]<-6)return;if(x&&!R){let L=b*m+w*v,N=Math.abs(-b*v+w*m);if(L>-4&&L<4.3&&N<2.1)return}if(!c){c=this.prog("arac");let L=c.u;o.uniformMatrix4fv(L.uV,!1,e),o.uniform3f(L.uE,l.x,l.y,l.z),o.uniform3fv(L.uU,r.sun),o.uniform3fv(L.uG,u.G),o.uniform3fv(L.uA,u.A),o.uniform3fv(L.uB,u.B),o.uniform4fv(L.uF,a),o.bindTexture(o.TEXTURE_2D,r.env)}let y=f&&(R&&n<3||!R&&n===1&&C<9&&this.det===void 0)?f:h,_=y.m[M.car],A=c.u;M.g.updateMatrix(),d.set(M.g.matrix.elements,0);for(let L=0;L<4;L++){let N=M.wi[L*2];N?d.set(N.instanceMatrix.array.subarray(M.wi[L*2+1]*16,M.wi[L*2+1]*16+16),(L+1)*16):d.fill(0,(L+1)*16,(L+2)*16)}(y!==this.sonD||_!==this.sonM)&&(this.sonD=y,this.sonM=_),o.bindBuffer(o.ARRAY_BUFFER,_.V),o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,_.I),o.vertexAttribPointer(c.a.p,4,o.SHORT,!1,16,0),o.vertexAttribPointer(c.a.n,4,o.BYTE,!0,16,8),o.vertexAttribPointer(c.a.c,4,o.UNSIGNED_BYTE,!0,16,12),o.uniformMatrix4fv(A.uW,!1,d),o.uniform1f(A.uX,1/y.k);let T=M.pg||(M.pg=(()=>{let L=M.col.clone().convertLinearToSRGB(),N=M.col.r*.3+M.col.g*.6+M.col.b*.1;return[[L.r,L.g,L.b],N>.3?[.09,.1,.12]:[.9,.92,.94]]})()),P=M.paint.u.uH.value;o.uniform3f(A.uP,T[0][0]+P*.25,T[0][1]+P*.35,T[0][2]+P*.4),o.uniform3fv(A.uY,T[1]),o.uniform1f(A.uK,M.paint.u.uK.value),o.uniform1f(A.uD,Math.min(1,M.dm.uD.value)),o.uniform1f(A.uI,Math.min(1,M.dm.uB.value));let k=Math.min(1,M.tl.color.r);o.uniform3f(A.uL,k>.95?1:.62,k>.95?.12:.05,.05);let U=R&&t.mode===3?_.cam:_.top;o.drawElements(o.TRIANGLES,U,o.UNSIGNED_SHORT,0),this.say.c++,this.say.t+=U/3})}etkiler(t,e,i,n,r){let a=this.gl,o=i.position,l=i.matrixWorld.elements,u=l[0],h=l[1],f=l[2],c=l[4],d=l[5],p=l[6],x=-l[8],g=-l[9],m=-l[10],v=t.own===void 0?-1:t.own,M=512/1024;a.depthMask(!1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA);let S=y=>[(y*128+3)/1024,1-637/1024,(y*128+125)/1024,1-515/1024],R=this.dc=this.dc||[0,1,2,3,4,5,6].map(S),E=this.hz_=this.hz_||[...Array(32)].map((y,_)=>[(_%8+.02)/8,1-((_>>3)+.98)/8,(_%8+.98)/8,1-((_>>3)+.02)/8]);this.qn=0,(this.skD||this.skI!==this.skS)&&(this.skD=0,this.skS=this.skI,a.bindBuffer(a.ARRAY_BUFFER,this.skb),a.bufferSubData(a.ARRAY_BUFFER,0,this.sk.geometry.attributes.position.array),a.bindBuffer(a.ARRAY_BUFFER,this.ska),a.bufferSubData(a.ARRAY_BUFFER,0,this.sk.geometry.attributes.al.array)),a.enable(a.POLYGON_OFFSET_FILL),a.polygonOffset(-2,-6);{let y=this.prog("iz");if(a.uniformMatrix4fv(y.u.uV,!1,e),a.bindBuffer(a.ARRAY_BUFFER,this.skb),a.vertexAttribPointer(y.a.p,3,a.FLOAT,!1,0,0),a.bindBuffer(a.ARRAY_BUFFER,this.ska),a.vertexAttribPointer(y.a.a,1,a.FLOAT,!1,0,0),!this.ski){let _=this.sk.geometry.index;this.ski=[this.B(new Uint16Array(_.array),a.ELEMENT_ARRAY_BUFFER),_.count,a]}a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,this.ski[0]),a.drawElements(a.TRIANGLES,this.ski[1],a.UNSIGNED_SHORT,0),this.say.c++}for(let y=0;y<this.sc.n;y++)this.yer(this.sc.m,y,R[3],0,0,0,.72,i);for(let y=0;y<this.dSh.count;y++)this.yer(this.dSh,y,R[0],0,0,0,.8,i);{let y=this.pd.isik,_=y.instanceColor.array;for(let A=0;A<y.count;A++){let T=y.instanceMatrix.array,P=A*16,k=T[P+12],U=T[P+14];if((o.x-k)**2+(o.z-U)**2>8100)continue;let L=T[P+13]+.04,N=1.25;this.q4([k-N,L,U+N],[k+N,L,U+N],[k+N,L,U-N],[k-N,L,U-N],R[4],_[A*3]*.8,_[A*3+1]*.8,_[A*3+2]*.8,.25)}}if(this.dUG.instanceColor){let y=this.dUG.instanceColor.array;for(let _=0;_<this.dUG.count;_++)y[_*3]+y[_*3+1]+y[_*3+2]>.01&&this.yer(this.dUG,_,R[1],y[_*3]*1.6,y[_*3+1]*1.6,y[_*3+2]*1.6,0,i)}for(let y=0;y<this.dHL.count;y++)this.yer(this.dHL,y,R[2],.17,.165,.15,0,i);this.sw.forEach((y,_)=>{if(!y.visible)return;let A=y.scale.x,T=Math.min(1,y.material.uniforms.a.value),P=y.material.uniforms.c.value,k=y.position;this.q4([k.x-A,k.y,k.z+A],[k.x+A,k.y,k.z+A],[k.x+A,k.y,k.z-A],[k.x-A,k.y,k.z-A],R[4],P.r*T,P.g*T,P.b*T,0)});let b=this.qn;{let y=this.sp,_=y.p.array,A=y.c.array,T=y.k.array;for(let P=0;P<y.i;P++){let k=P*4,U=P*3,L=T[U+2];if(L>=0?L!==v:L<-1.5&&-L-2===v)continue;let N=_[k]-o.x,z=_[k+1]-o.y,W=_[k+2]-o.z,nt=N*x+z*g+W*m;if(nt<.6||nt>260)continue;let ct=_[k+3],dt=Math.max(.5,nt-ct*.45),K=dt/nt;ct*=K*.5;let gt=Math.exp(-((nt*.0028)**2)),bt=o.x+N*K,_t=o.y+z*K,st=o.z+W*K,B=T[U+1],$=Math.sin(B)*ct,X=Math.cos(B)*ct,V=u*X+c*$,it=h*X+d*$,ot=f*X+p*$,ut=c*X-u*$,tt=d*X-h*$,j=p*X-f*$;this.q4([bt-V-ut,_t-it-tt,st-ot-j],[bt+V-ut,_t+it-tt,st+ot-j],[bt+V+ut,_t+it+tt,st+ot+j],[bt-V+ut,_t-it+tt,st-ot+j],E[T[U]|0],A[k]*gt,A[k+1]*gt,A[k+2]*gt,A[k+3]*gt)}}let w=(y,_,A,T,P,k,U,L,N,z,W)=>{let nt=T-y,ct=P-_,dt=k-A,K=y-o.x,gt=_-o.y,bt=A-o.z,_t=ct*bt-dt*gt,st=dt*K-nt*bt,B=nt*gt-ct*K,$=Math.hypot(_t,st,B)||1;_t*=U/$,st*=U/$,B*=U/$,this.q4([y-_t,_-st,A-B],[y+_t,_+st,A+B],[T+_t,P+st,k+B],[T-_t,P-st,k-B],W,L,N,z,0)};{let y=this.spk,_=y.a.array,A=y.b.array,T=y.c.array,P=y.g.instanceCount|0;for(let k=0;k<P;k++){let U=k*4,L=k*3,N=(_[U]-o.x)*x+(_[U+1]-o.y)*g+(_[U+2]-o.z)*m;N<.4||N>130||w(A[L],A[L+1],A[L+2],_[U],_[U+1],_[U+2],Math.max(_[U+3]*1.2,N*.0016),T[L]*.6,T[L+1]*.6,T[L+2]*.6,R[6])}}{let y=this.fl,_=y.a.array,A=y.b.array,T=y.c.array;for(let P=0;P<y.i;P++){let k=P*4,U=P*3;w(_[k],_[k+1],_[k+2],A[k],A[k+1],A[k+2],_[k+3]*1.5,T[U]*.7+.12,T[U+1]*.7+.12,T[U+2]*.7+.12,E[0]),w(_[k],_[k+1],_[k+2],(_[k]+A[k])/2,(_[k+1]+A[k+1])/2,(_[k+2]+A[k+2])/2,_[k+3]*.6,.85,.9,1,E[0])}}for(let y of this.bl)if(y.m.visible){let _=y.m.geometry.attributes.position.array;for(let A=0;A<14;A++){let T=A*6;this.q4([_[T],_[T+1],_[T+2]],[_[T+3],_[T+4],_[T+5]],[_[T+9],_[T+10],_[T+11]],[_[T+6],_[T+7],_[T+8]],R[5],.75,.88,1,0)}}{let y=this.deb.m,_=y.instanceMatrix.array,A=y.instanceColor.array;for(let T=0;T<y.count;T++){let P=T*16,k=_[P+12],U=_[P+13],L=_[P+14];if((o.x-k)**2+(o.z-L)**2>6400)continue;let N=_[P]/2,z=_[P+1]/2,W=_[P+2]/2,nt=_[P+8]*.35,ct=_[P+9]*.35,dt=_[P+10]*.35,K=.75+.35*Math.abs(_[P+5])/(Math.hypot(_[P+4],_[P+5],_[P+6])||1);this.q4([k-N+nt,U-z+ct,L-W+dt],[k+N+nt,U+z+ct,L+W+dt],[k+N-nt,U+z-ct,L+W-dt],[k-N-nt,U-z-ct,L-W-dt],R[5],Math.sqrt(A[T*3])*K,Math.sqrt(A[T*3+1])*K,Math.sqrt(A[T*3+2])*K,1)}}let C=this.qn;a.bindBuffer(a.ARRAY_BUFFER,this.sb),C&&a.bufferSubData(a.ARRAY_BUFFER,0,this.af.subarray(0,C*24)),this.bas("efekt",0,b,this.atl,e),a.disable(a.POLYGON_OFFSET_FILL),this.duman(e,o,u,h,f,c,d,p,x,g,m,n,b,C);{let y=null,_=(A,T,P)=>{y||(y=this.prog("kure"),a.uniformMatrix4fv(y.u.uV,!1,e),a.uniform3f(y.u.uE,o.x,o.y,o.z),a.bindBuffer(a.ARRAY_BUFFER,this.kr.v),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,this.kr.i),a.vertexAttribPointer(y.a.p,3,a.FLOAT,!1,0,0)),a.uniformMatrix4fv(y.u.uM,!1,A.elements),a.uniform3f(y.u.uC,T.r*P,T.g*P,T.b*P),a.drawElements(a.TRIANGLES,this.kr.n,a.UNSIGNED_SHORT,0),this.say.c++};this.cars.forEach((A,T)=>{A.S.visible&&A.g.visible&&!(T===v&&t.mode>1)&&(A.S.updateMatrix(),am.multiplyMatrices(A.g.matrix,A.S.matrix),_(am,A.sh.uniforms.c.value,1.1+A.blk))});for(let A of this.domes)A.visible&&(A.updateMatrix(),_(A.matrix,this.domeM.uniforms.c.value,1.2));for(let A of this.wave.concat(this.rm))A.visible&&(A.updateMatrix(),_(A.matrix,A.material.uniforms.c.value,Math.min(1.4,A.material.uniforms.a.value*3)))}a.disable(a.BLEND),a.depthMask(!0)}duman(t,e,i,n,r,a,o,l,u,h,f,c,d,p){let x=this.gl,g=this.flip,m=g.g.instanceCount|0,v=$s[Lt.theme],M=this.af,S=this.au,R=g.p.array,E=g.k.array,b=g.c.array,w=0,C=c>2?26:c>1?40:70;if(m&&(!this.pat&&Pe.tex.patlama&&(this.pat=this.doku(Pe.tex.patlama.image,{opak:1})),this.pat)){for(let y=Math.max(0,m-C);y<m;y++){let _=y*4,A=R[_]-e.x,T=R[_+1]-e.y,P=R[_+2]-e.z,k=A*u+T*h+P*f;if(k<1.3||k>240)continue;let U=R[_+3],L=Math.max(.6,k-U*.35)/k;U*=L*.5;let N=e.x+A*L,z=e.y+T*L,W=e.z+P*L,nt=E[_+1],ct=Math.sin(nt)*U,dt=Math.cos(nt)*U,K=Math.max(0,Math.min(35,E[_]))|0,gt=K%6,bt=5-(K/6|0),_t=(gt+.01)/6,st=(gt+.99)/6;if(E[_+2]<0){let ut=_t;_t=st,st=ut}let B=(bt+.01)/6,$=(bt+.99)/6,X=Math.min(1,b[_+3])*Math.min(1,(k-1.3)/4),V=Math.sqrt(b[_])*255,it=Math.sqrt(b[_+1])*255,ot=Math.sqrt(b[_+2])*255;for(let ut=0;ut<4;ut++){let tt=ut===1||ut===2?1:-1,j=ut>1?1:-1,at=w*28+ut*7,Tt=(at+5)*4;M[at]=N+(i*dt+a*ct)*tt+(a*dt-i*ct)*j,M[at+1]=Math.max(z+(n*dt+o*ct)*tt+(o*dt-n*ct)*j,z-U*2),M[at+2]=W+(r*dt+l*ct)*tt+(l*dt-r*ct)*j,M[at+3]=tt>0?st:_t,M[at+4]=j>0?$:B,S[Tt]=V,S[Tt+1]=it,S[Tt+2]=ot,S[Tt+3]=X*255,M[at+6]=E[_+3]}w++}if(w){this.db=this.db&&this.db.g===x?this.db:{g:x,b:this.B(ja*4*28/8,x.ARRAY_BUFFER,x.DYNAMIC_DRAW)};let y=this.sb;this.sb=this.db.b,x.bindBuffer(x.ARRAY_BUFFER,this.sb),x.bufferSubData(x.ARRAY_BUFFER,0,M.subarray(0,w*28));let _=this.prog("duman"),A=this.isk;x.uniform3f(_.u.amb,Math.sqrt(A.A[0])*.75,Math.sqrt(A.A[1])*.75,Math.sqrt(A.A[2])*.75),x.uniform3f(_.u.sun,Math.sqrt(A.G[0])*.6,Math.sqrt(A.G[1])*.6,Math.sqrt(A.G[2])*.6),this.bas("duman",0,w,this.pat,t),this.sb=y}}this.bas("efekt",d,p,this.atl,t)}},cm=()=>Promise.all([lm("uzak").then(s=>{Pe.uzak=s,Pe.car=Pe.car||{meta:s.meta,m:s.meta.map(()=>({paint:[],w0:[]}))}}),new Promise((s,t)=>{if(Pe.tex.patlama)return s();new Hs().load("v/h/patlama.jpg",e=>{Pe.tex.patlama=e,s()},void 0,()=>t(Error("patlama")))})]),hm=()=>Pe.yakin?Promise.resolve():lm("yakin").then(s=>{Pe.yakin=s});var $1=[["H\u0131z",s=>(s.top-58)/10],["\u0130vme",s=>(s.acc-19)/15],["Yol tutu\u015F",s=>(s.grip-36)/23],["Z\u0131rh",s=>s.hp/330],["Drift",s=>s.dr/1.65]],Oc=class{constructor(t,e,i,n){this.o=e,this.xp=i,this.on=n;let r=this.cv=be("canvas","gcv");r.setAttribute("aria-label","Se\xE7ili ara\xE7"),this.nm=be("b","gn"),this.tg=be("span","gt"),this.kl=be("p","gk");let a=(u,h,f)=>{let c=be("button","",u);return c.type="button",c.setAttribute("aria-label",f),c.onclick=h,c};this.cm=be("div","gst"),this.list=be("div","gl",...Qe.map((u,h)=>{let f=be("button","gc",be("b","",u.name),be("span","",u.tag));return f.type="button",f.onclick=()=>this.pick(h),f}));let o=(u,h,f)=>be("div","gr",be("small","",f),be("div","gsw",...h.map((c,d)=>{let p=be("button");return p.type="button",p._k=u,p._i=d,p.style.background=c==="oto"?"linear-gradient(135deg,#a3161c,#12427e)":c||"#3a4046",p.setAttribute("aria-label",f+" "+(d+1)),p.onclick=()=>{this.o[u]=d,this.draw(1)},p}))),l=(u,h,f)=>{let c=be("b"),d=be("div","gr gop",be("small","",f),be("div","",a("\u2039",()=>p(-1),"\xD6nceki "+f),c,a("\u203A",()=>p(1),"Sonraki "+f))),p=x=>{this.o[u]=(this.o[u]+x+h.length)%h.length,this.draw(1)};return d._u=()=>{c.textContent=h[this.o[u]]},d};this.ops=[l("kap",Pp,"Kaplama"),l("rim",Cp,"Jant")],this.sws=[o("col",Ti.slice(0,10),"Renk"),o("neon",qa.map(u=>u[1]),"Neon"),o("nit",hc.map(u=>u[1]),"Nitro")],t.replaceChildren(be("div","gv",r,be("div","gh",this.nm,this.tg),a("\u2039",()=>this.nav(-1),"\xD6nceki ara\xE7"),a("\u203A",()=>this.nav(1),"Sonraki ara\xE7")),this.kl,this.cm,this.list,...this.sws,...this.ops),t.querySelectorAll(".gv>button")[0].className="gp",t.querySelectorAll(".gv>button")[1].className="gp r",this.see=e.car,this.draw()}open(t){return this.xp()>=Qe[t].xp}nav(t){this.pick((this.see+t+Qe.length)%Qe.length)}pick(t){this.see=t,this.open(t)?(this.o.car=t,this.draw(1)):this.draw()}draw(t){let e=Qe[this.see],i=Qe[this.o.car],n=this.open(this.see);this.nm.textContent=e.name,this.tg.textContent=e.tag,this.kl.textContent=n?"":`Kilitli: ${e.xp.toLocaleString("tr")} puanda a\xE7\u0131l\u0131r. \u015Eu an ${this.xp().toLocaleString("tr")} puan\u0131n var.`,this.cm.replaceChildren(...$1.map(([r,a])=>{let o=Math.max(.04,Math.min(1,a(e))),l=Math.max(.04,Math.min(1,a(i))),u=be("u"),h=be("i");return u.style.width=o*100+"%",h.style.left=l*100+"%",be("div","",be("small","",r),be("p","",u,this.see!==this.o.car?h:null))})),[...this.list.children].forEach((r,a)=>{r.className="gc"+(a===this.see?" on":"")+(this.open(a)?"":" kl")});for(let r of this.sws)for(let a of r.lastChild.children)a.classList.toggle("on",this.o[a._k]===a._i);for(let r of this.ops)r._u();t===1&&this.on(this.o)}async start(){if(this.raf||this.go)return;this.go=1;try{if(await mc(!1),!this.go)return;this.sr||(this.sr=new Ac(this.cv)),mc(!0).catch(()=>{})}catch{this.cv.style.display="none",this.go=0;return}if(this.go=0,this.raf)return;let t=performance.now(),e=i=>{this.raf=requestAnimationFrame(e),this.sr.set({...this.o,car:this.see}),this.sr.draw(Math.min(.1,(i-t)/1e3)),t=i};this.raf=requestAnimationFrame(e)}stop(){this.go=0,cancelAnimationFrame(this.raf),this.raf=0}},es=s=>({car:Math.max(0,Math.min(Qe.length-1,s.car|0)),col:Math.max(0,Math.min(9,s.col|0)),rim:Math.max(0,Math.min(3,s.rim|0)),neon:Math.max(0,Math.min(6,s.neon|0)),kap:Math.max(0,Math.min(5,s.kap|0)),nit:Math.max(0,Math.min(3,s.nit|0))});var um=6,Q1=s=>String(s||"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,12)||"Oyuncu",tf=(s,t,e)=>Math.max(t,Math.min(e,s)),fm=["kolay","orta","zor"];var Gc=class{constructor(t,e,i,n=!0){this.room=t,this.h=e,this.cfg={pist:0,bots:7,diff:"orta",laps:3,...i},this.pl=[],this.sim=null,this.mode="lobi",this.no=0,this.dur=!1,this.durAd="",this.q=[],this.sT=this.hT=this.hN=this.son=0;let r=this.ben={id:"ben",on:!0,yerel:!0,car:0,col:1,in:{st:0,g:0,b:0,n:0}};this.tel={joined:!1,direct:!0,ping:0,rtc(){},stop(){},send:a=>this.al(r,a)},this.net=n?new Ic(t,{status:a=>e.durum&&e.durum(a),leave:a=>{let o=this.bul(a);o&&(o.on=!1,o.sc&&(o.sc.away=!0),this.it())},back:a=>{let o=this.bul(a);o&&(o.on=!0,o.sc&&(o.sc.away=!1),this.surdur(o),this.it())},msg:(a,o)=>{let l=this.bul(a);if(o.t==="hi"){if(o.ekran||o.cagir)return;if(!l){if(this.pl.length>=um){let u=this.mode==="lobi"?this.pl.findIndex(h=>!h.on):-1;if(u<0)return this.net.send(a,{t:"dolu",n:um});this.pl.splice(u,1)}l={id:a.id,in:{st:0,g:0,b:0,n:0}}}l.c=a}l&&this.al(l,o)}}):null}bul(t){return this.pl.find(e=>e.id===t.id)}canli(){return this.pl.filter(t=>t.on)}ver(t,e,i){t.yerel?this.h.msg(e):this.net&&t.c&&this.net.send(t.c,e,i)}yarista(t){return t.sc&&t.rc===this.no}botSinir(){return 12-Math.max(1,this.canli().length)}al(t,e){let i=e.t,n=t===this.ben;if(i==="hi"){let r=!this.pl.includes(t);if(r&&this.pl.push(t),t.on=!0,t.sq=0,t.sc&&(t.sc.away=!1),t.name=Q1(e.name),this.mode!=="yaris"||r){let a=es(e),o=u=>!this.pl.some(h=>h!==t&&h.col===u),l=t.col;if(Qe[a.car].xp>(+e.xp||0)&&(a.car=0),Object.assign(t,a),!o(t.col))for(t.col=!r&&o(l)?l:0;!o(t.col);)t.col++}return this.surdur(t),this.it()}if(this.pl.includes(t)){if(i==="in"){let r=e.v;if(!Array.isArray(r)||r[4]<=t.sq)return;t.sq=+r[4]||0;let a=+r[0];t.in.st=isFinite(a)?tf(a,-1,1):0,t.in.g=r[1]?1:0,t.in.b=r[2]?1:0,t.in.n=r[3]?1:0;return}if(i==="a"){if(this.mode!=="yaris"||!this.yarista(t)||this.dur)return;e.k==="f"?this.sim.use(t.sc):e.k==="b"?this.sim.use(t.sc,!0):e.k==="c"&&this.sim.cycle(t.sc);return}if(i==="durdur")return this.durdur(!!e.on,t.name);if(i==="hz"){t.hz=e.p;return}if(i==="ayril")return n?this.kapat():(t.c.on=t.c.known=!1,t.on=!1,t.sc&&(t.sc.away=!0),this.mode==="lobi"&&this.pl.splice(this.pl.indexOf(t),1),this.it());n&&(i==="set"&&this.mode!=="yaris"?this.ayar(e.k,e.d>0?1:-1):i==="go"&&this.mode!=="yaris"?this.hazirla():i==="lob"&&this.mode!=="lobi"&&this.lobi())}}ayar(t,e){let i=this.cfg;t==="bot"&&(i.bots=tf(Math.min(i.bots,this.botSinir())+e,0,this.botSinir())),t==="zor"&&(i.diff=fm[(fm.indexOf(i.diff)+e+3)%3]),t==="tur"&&(i.laps=tf(i.laps+e,1,9)),t==="pist"&&(i.pist=(i.pist+e+gs.length)%gs.length),this.it()}it(){let t={...this.cfg,bots:Math.min(this.cfg.bots,this.botSinir())},e=this.pl.map(i=>[i.name,i.car,i.col,i.on?1:0]);for(let i of this.canli())this.ver(i,{t:"lob",tel:1,me:{n:this.pl.indexOf(i)+1,name:i.name,tv:-1,ph:1,hz:i.hz,...es(i)},cap:i===this.ben,mode:this.mode,cfg:t,tvs:[],pl:e})}hazirla(){if(this.bT)return;let t=Date.now(),e=()=>{let i=this.canli().filter(n=>n.hz!==this.cfg.pist);if(!i.length||!i.includes(this.ben)&&Date.now()-t>2e4)return clearInterval(this.bT),this.bT=0,this.bilgi(""),this.basla(),!0;this.bilgi(i.includes(this.ben)?"Pist y\xFCkleniyor\u2026":i.map(n=>n.name).join(", ")+" pisti y\xFCkl\xFCyor\u2026")};e()||(this.bT=setInterval(e,250))}bilgi(t){if(t!==this.bM){this.bM=t;for(let e of this.canli())this.ver(e,{t:"bilgi",m:t})}}basla(){let t=this.canli();this.mode="yaris",this.dur=!1,this.no++,this.son=0,this.q=[],this.sim=new lc(t.map(e=>({id:e.id,name:e.name,...es(e)})),{track:this.cfg.pist,bots:Math.min(this.cfg.bots,this.botSinir()),diff:this.cfg.diff,laps:this.cfg.laps}),t.forEach((e,i)=>{e.sc=this.sim.car(e.id),e.sc.in=e.in={st:0,g:0,b:0,n:0},e.sc.num=t.length>1?i+1:0,e.rc=this.no});for(let e of t)this.ver(e,this.basMsg(e));this.it()}basMsg(t){return{t:"start",view:!0,cars:this.sim.cars.map(e=>({n:e.n,...es(e),col:e.col,name:e.name,human:e.human,num:e.num||0})),me:t.sc.n,laps:this.cfg.laps,track:this.cfg.pist,no:this.no}}surdur(t){this.mode==="yaris"&&this.yarista(t)&&(this.ver(t,this.basMsg(t)),this.dur&&this.ver(t,{t:"dur",on:1,ad:this.durAd}))}durdur(t,e){if(t=t&&this.mode==="yaris",t!==this.dur){this.dur=t,this.durAd=t?e:"";for(let i of this.canli())this.ver(i,{t:"dur",on:t?1:0,ad:this.durAd})}}lobi(){this.durdur(!1),this.mode="lobi",this.sim=null,this.pl=this.pl.filter(t=>t.on),this.it()}kapat(){clearInterval(this.bT);for(let e of this.canli())e.yerel||this.ver(e,{t:"kapandi"});this.mode="lobi",this.sim=null,this.pl=[];let t=this.net;this.net=null,t&&setTimeout(()=>t.stop(),500)}yalniz(){return this.canli().length<2}adim(t){let e=this.sim;if(!e||this.mode!=="yaris"||this.dur)return e;let i=Math.max(1,Math.ceil(t/.0168));for(let r=0;r<i;r++)e.step(t/i);let n=e.ev;return e.ev=[],n.length&&this.h.msg({t:"e",e:n}),this.yay(t,n),e.over&&(this.son+=t)>2.6&&this.bitir(),e}yay(t,e){let i=this.canli().filter(a=>!a.yerel&&this.yarista(a));if(this.hT+=t,this.sT+=t,this.hT>.066){this.hT=0,this.hN++,this.yarista(this.ben)&&this.ver(this.ben,{t:"h",...this.gosterge(this.ben.sc)});for(let a of i)this.hN%(this.net.direct(a.c)?2:5)===0&&this.ver(a,{t:"h",...this.gosterge(a.sc)})}if(!i.length)return;for(let a of e){let o={};for(let l in a)o[l]=typeof a[l]=="number"?Math.round(a[l]*10)/10:a[l];this.q.push(o)}if(this.sT<=(i.length>3?.049:.033))return;this.sT=0;let n=this.q,r=kp(this.sim);this.q=[];for(let a of i){let o=a.c;this.net.direct(o)?(this.ver(a,{t:"s",s:r},!0),n.length&&this.ver(a,{t:"e",e:n})):(o.eq=(o.eq||[]).concat(n).slice(-60),(o.sk=(o.sk||0)+1)%4===0&&(this.ver(a,{t:"s",s:r}),o.eq.length&&(this.ver(a,{t:"e",e:o.eq}),o.eq=[])))}}gosterge(t){return Dp(t,this.cfg.laps,this.sim.cars.length)}bitir(){let t=this.sim;if(t.cars.every(i=>!i.human||i.done))for(let i=0;i<1500&&!t.cars.every(n=>n.done);i++)t.step(1/30),t.ev=[];let e=[...t.cars].sort((i,n)=>i.pos-n.pos).map(i=>[i.name,i.col,i.done?sm(i.done):"\u2014",i.human?1:0,i.n]);this.mode="sonuc";for(let i of this.canli())this.ver(i,{t:"res",res:e,pos:this.yarista(i)?i.sc.pos:0,pts:this.yarista(i)?i.sc.pts:0,id:this.room+this.no+Math.round(t.t*100)});this.it()}};var Xr=function(s,t){let n=s,r=Ja[t],a=null,o=0,l=null,u=[],h={},f=function(b,w){o=n*4+17,a=(function(C){let y=new Array(C);for(let _=0;_<C;_+=1){y[_]=new Array(C);for(let A=0;A<C;A+=1)y[_][A]=null}return y})(o),c(0,0),c(o-7,0),c(0,o-7),x(),p(),m(b,w),n>=7&&g(b),l==null&&(l=S(n,r,u)),v(l,w)},c=function(b,w){for(let C=-1;C<=7;C+=1)if(!(b+C<=-1||o<=b+C))for(let y=-1;y<=7;y+=1)w+y<=-1||o<=w+y||(0<=C&&C<=6&&(y==0||y==6)||0<=y&&y<=6&&(C==0||C==6)||2<=C&&C<=4&&2<=y&&y<=4?a[b+C][w+y]=!0:a[b+C][w+y]=!1)},d=function(){let b=0,w=0;for(let C=0;C<8;C+=1){f(!0,C);let y=ws.getLostPoint(h);(C==0||b>y)&&(b=y,w=C)}return w},p=function(){for(let b=8;b<o-8;b+=1)a[b][6]==null&&(a[b][6]=b%2==0);for(let b=8;b<o-8;b+=1)a[6][b]==null&&(a[6][b]=b%2==0)},x=function(){let b=ws.getPatternPosition(n);for(let w=0;w<b.length;w+=1)for(let C=0;C<b.length;C+=1){let y=b[w],_=b[C];if(a[y][_]==null)for(let A=-2;A<=2;A+=1)for(let T=-2;T<=2;T+=1)A==-2||A==2||T==-2||T==2||A==0&&T==0?a[y+A][_+T]=!0:a[y+A][_+T]=!1}},g=function(b){let w=ws.getBCHTypeNumber(n);for(let C=0;C<18;C+=1){let y=!b&&(w>>C&1)==1;a[Math.floor(C/3)][C%3+o-8-3]=y}for(let C=0;C<18;C+=1){let y=!b&&(w>>C&1)==1;a[C%3+o-8-3][Math.floor(C/3)]=y}},m=function(b,w){let C=r<<3|w,y=ws.getBCHTypeInfo(C);for(let _=0;_<15;_+=1){let A=!b&&(y>>_&1)==1;_<6?a[_][8]=A:_<8?a[_+1][8]=A:a[o-15+_][8]=A}for(let _=0;_<15;_+=1){let A=!b&&(y>>_&1)==1;_<8?a[8][o-_-1]=A:_<9?a[8][15-_-1+1]=A:a[8][15-_-1]=A}a[o-8][8]=!b},v=function(b,w){let C=-1,y=o-1,_=7,A=0,T=ws.getMaskFunction(w);for(let P=o-1;P>0;P-=2)for(P==6&&(P-=1);;){for(let k=0;k<2;k+=1)if(a[y][P-k]==null){let U=!1;A<b.length&&(U=(b[A]>>>_&1)==1),T(y,P-k)&&(U=!U),a[y][P-k]=U,_-=1,_==-1&&(A+=1,_=7)}if(y+=C,y<0||o<=y){y-=C,C=-C;break}}},M=function(b,w){let C=0,y=0,_=0,A=new Array(w.length),T=new Array(w.length);for(let L=0;L<w.length;L+=1){let N=w[L].dataCount,z=w[L].totalCount-N;y=Math.max(y,N),_=Math.max(_,z),A[L]=new Array(N);for(let dt=0;dt<A[L].length;dt+=1)A[L][dt]=255&b.getBuffer()[dt+C];C+=N;let W=ws.getErrorCorrectPolynomial(z),ct=Za(A[L],W.getLength()-1).mod(W);T[L]=new Array(W.getLength()-1);for(let dt=0;dt<T[L].length;dt+=1){let K=dt+ct.getLength()-T[L].length;T[L][dt]=K>=0?ct.getAt(K):0}}let P=0;for(let L=0;L<w.length;L+=1)P+=w[L].totalCount;let k=new Array(P),U=0;for(let L=0;L<y;L+=1)for(let N=0;N<w.length;N+=1)L<A[N].length&&(k[U]=A[N][L],U+=1);for(let L=0;L<_;L+=1)for(let N=0;N<w.length;N+=1)L<T[N].length&&(k[U]=T[N][L],U+=1);return k},S=function(b,w,C){let y=dm.getRSBlocks(b,w),_=pm();for(let T=0;T<C.length;T+=1){let P=C[T];_.put(P.getMode(),4),_.put(P.getLength(),ws.getLengthInBits(P.getMode(),b)),P.write(_)}let A=0;for(let T=0;T<y.length;T+=1)A+=y[T].dataCount;if(_.getLengthInBits()>A*8)throw"code length overflow. ("+_.getLengthInBits()+">"+A*8+")";for(_.getLengthInBits()+4<=A*8&&_.put(0,4);_.getLengthInBits()%8!=0;)_.putBit(!1);for(;!(_.getLengthInBits()>=A*8||(_.put(236,8),_.getLengthInBits()>=A*8));)_.put(17,8);return M(_,y)};h.addData=function(b,w){w=w||"Byte";let C=null;switch(w){case"Numeric":C=ty(b);break;case"Alphanumeric":C=ey(b);break;case"Byte":C=iy(b);break;case"Kanji":C=ny(b);break;default:throw"mode:"+w}u.push(C),l=null},h.isDark=function(b,w){if(b<0||o<=b||w<0||o<=w)throw b+","+w;return a[b][w]},h.getModuleCount=function(){return o},h.make=function(){if(n<1){let b=1;for(;b<40;b++){let w=dm.getRSBlocks(b,r),C=pm();for(let _=0;_<u.length;_++){let A=u[_];C.put(A.getMode(),4),C.put(A.getLength(),ws.getLengthInBits(A.getMode(),b)),A.write(C)}let y=0;for(let _=0;_<w.length;_++)y+=w[_].dataCount;if(C.getLengthInBits()<=y*8)break}n=b}f(!1,d())},h.createTableTag=function(b,w){b=b||2,w=typeof w>"u"?b*4:w;let C="";C+='<table style="',C+=" border-width: 0px; border-style: none;",C+=" border-collapse: collapse;",C+=" padding: 0px; margin: "+w+"px;",C+='">',C+="<tbody>";for(let y=0;y<h.getModuleCount();y+=1){C+="<tr>";for(let _=0;_<h.getModuleCount();_+=1)C+='<td style="',C+=" border-width: 0px; border-style: none;",C+=" border-collapse: collapse;",C+=" padding: 0px; margin: 0px;",C+=" width: "+b+"px;",C+=" height: "+b+"px;",C+=" background-color: ",C+=h.isDark(y,_)?"#000000":"#ffffff",C+=";",C+='"/>';C+="</tr>"}return C+="</tbody>",C+="</table>",C},h.createSvgTag=function(b,w,C,y){let _={};typeof arguments[0]=="object"&&(_=arguments[0],b=_.cellSize,w=_.margin,C=_.alt,y=_.title),b=b||2,w=typeof w>"u"?b*4:w,C=typeof C=="string"?{text:C}:C||{},C.text=C.text||null,C.id=C.text?C.id||"qrcode-description":null,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-title":null;let A=h.getModuleCount()*b+w*2,T,P,k,U,L="",N;for(N="l"+b+",0 0,"+b+" -"+b+",0 0,-"+b+"z ",L+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',L+=_.scalable?"":' width="'+A+'px" height="'+A+'px"',L+=' viewBox="0 0 '+A+" "+A+'" ',L+=' preserveAspectRatio="xMinYMin meet"',L+=y.text||C.text?' role="img" aria-labelledby="'+R([y.id,C.id].join(" ").trim())+'"':"",L+=">",L+=y.text?'<title id="'+R(y.id)+'">'+R(y.text)+"</title>":"",L+=C.text?'<description id="'+R(C.id)+'">'+R(C.text)+"</description>":"",L+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',L+='<path d="',k=0;k<h.getModuleCount();k+=1)for(U=k*b+w,T=0;T<h.getModuleCount();T+=1)h.isDark(k,T)&&(P=T*b+w,L+="M"+P+","+U+N);return L+='" stroke="transparent" fill="black"/>',L+="</svg>",L},h.createDataURL=function(b,w){b=b||2,w=typeof w>"u"?b*4:w;let C=h.getModuleCount()*b+w*2,y=w,_=C-w;return oy(C,C,function(A,T){if(y<=A&&A<_&&y<=T&&T<_){let P=Math.floor((A-y)/b),k=Math.floor((T-y)/b);return h.isDark(k,P)?0:1}else return 1})},h.createImgTag=function(b,w,C){b=b||2,w=typeof w>"u"?b*4:w;let y=h.getModuleCount()*b+w*2,_="";return _+="<img",_+=' src="',_+=h.createDataURL(b,w),_+='"',_+=' width="',_+=y,_+='"',_+=' height="',_+=y,_+='"',C&&(_+=' alt="',_+=R(C),_+='"'),_+="/>",_};let R=function(b){let w="";for(let C=0;C<b.length;C+=1){let y=b.charAt(C);switch(y){case"<":w+="&lt;";break;case">":w+="&gt;";break;case"&":w+="&amp;";break;case'"':w+="&quot;";break;default:w+=y;break}}return w},E=function(b){b=typeof b>"u"?2:b;let C=h.getModuleCount()*1+b*2,y=b,_=C-b,A,T,P,k,U,L={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},N={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},z="";for(A=0;A<C;A+=2){for(P=Math.floor((A-y)/1),k=Math.floor((A+1-y)/1),T=0;T<C;T+=1)U="\u2588",y<=T&&T<_&&y<=A&&A<_&&h.isDark(P,Math.floor((T-y)/1))&&(U=" "),y<=T&&T<_&&y<=A+1&&A+1<_&&h.isDark(k,Math.floor((T-y)/1))?U+=" ":U+="\u2588",z+=b<1&&A+1>=_?N[U]:L[U];z+=`
`}return C%2&&b>0?z.substring(0,z.length-C-1)+Array(C+1).join("\u2580"):z.substring(0,z.length-1)};return h.createASCII=function(b,w){if(b=b||1,b<2)return E(w);b-=1,w=typeof w>"u"?b*2:w;let C=h.getModuleCount()*b+w*2,y=w,_=C-w,A,T,P,k,U=Array(b+1).join("\u2588\u2588"),L=Array(b+1).join("  "),N="",z="";for(A=0;A<C;A+=1){for(P=Math.floor((A-y)/b),z="",T=0;T<C;T+=1)k=1,y<=T&&T<_&&y<=A&&A<_&&h.isDark(P,Math.floor((T-y)/b))&&(k=0),z+=k?U:L;for(P=0;P<b;P+=1)N+=z+`
`}return N.substring(0,N.length-1)},h.renderTo2dContext=function(b,w){w=w||2;let C=h.getModuleCount();for(let y=0;y<C;y++)for(let _=0;_<C;_++)b.fillStyle=h.isDark(y,_)?"black":"white",b.fillRect(_*w,y*w,w,w)},h};Xr.stringToBytes=function(s){let t=[];for(let e=0;e<s.length;e+=1){let i=s.charCodeAt(e);t.push(i&255)}return t};Xr.createStringToBytes=function(s,t){let e=(function(){let n=ry(s),r=function(){let l=n.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=n.read();if(l==-1)break;let u=r(),h=r(),f=r(),c=String.fromCharCode(l<<8|u),d=h<<8|f;o[c]=d,a+=1}if(a!=t)throw a+" != "+t;return o})(),i=63;return function(n){let r=[];for(let a=0;a<n.length;a+=1){let o=n.charCodeAt(a);if(o<128)r.push(o);else{let l=e[n.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var Di={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Ja={L:1,M:0,Q:3,H:2},Ss={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ws=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,n={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return n.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^i},n.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},n.getPatternPosition=function(a){return s[a-1]},n.getMaskFunction=function(a){switch(a){case Ss.PATTERN000:return function(o,l){return(o+l)%2==0};case Ss.PATTERN001:return function(o,l){return o%2==0};case Ss.PATTERN010:return function(o,l){return l%3==0};case Ss.PATTERN011:return function(o,l){return(o+l)%3==0};case Ss.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Ss.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Ss.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Ss.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},n.getErrorCorrectPolynomial=function(a){let o=Za([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Za([1,Ts.gexp(l)],0));return o},n.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Di.MODE_NUMBER:return 10;case Di.MODE_ALPHA_NUM:return 9;case Di.MODE_8BIT_BYTE:return 8;case Di.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Di.MODE_NUMBER:return 12;case Di.MODE_ALPHA_NUM:return 11;case Di.MODE_8BIT_BYTE:return 16;case Di.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Di.MODE_NUMBER:return 14;case Di.MODE_ALPHA_NUM:return 13;case Di.MODE_8BIT_BYTE:return 16;case Di.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},n.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let c=0;c<o;c+=1){let d=0,p=a.isDark(f,c);for(let x=-1;x<=1;x+=1)if(!(f+x<0||o<=f+x))for(let g=-1;g<=1;g+=1)c+g<0||o<=c+g||x==0&&g==0||p==a.isDark(f+x,c+g)&&(d+=1);d>5&&(l+=3+d-5)}for(let f=0;f<o-1;f+=1)for(let c=0;c<o-1;c+=1){let d=0;a.isDark(f,c)&&(d+=1),a.isDark(f+1,c)&&(d+=1),a.isDark(f,c+1)&&(d+=1),a.isDark(f+1,c+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let c=0;c<o-6;c+=1)a.isDark(f,c)&&!a.isDark(f,c+1)&&a.isDark(f,c+2)&&a.isDark(f,c+3)&&a.isDark(f,c+4)&&!a.isDark(f,c+5)&&a.isDark(f,c+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let c=0;c<o-6;c+=1)a.isDark(c,f)&&!a.isDark(c+1,f)&&a.isDark(c+2,f)&&a.isDark(c+3,f)&&a.isDark(c+4,f)&&!a.isDark(c+5,f)&&a.isDark(c+6,f)&&(l+=40);let u=0;for(let f=0;f<o;f+=1)for(let c=0;c<o;c+=1)a.isDark(c,f)&&(u+=1);let h=Math.abs(100*u/o/o-50)/5;return l+=h*10,l},n})(),Ts=(function(){let s=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)s[i]=1<<i;for(let i=8;i<256;i+=1)s[i]=s[i-4]^s[i-5]^s[i-6]^s[i-8];for(let i=0;i<255;i+=1)t[s[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return s[i]},e})(),Za=function(s,t){if(typeof s.length>"u")throw s.length+"/"+t;let e=(function(){let n=0;for(;n<s.length&&s[n]==0;)n+=1;let r=new Array(s.length-n+t);for(let a=0;a<s.length-n;a+=1)r[a]=s[a+n];return r})(),i={};return i.getAt=function(n){return e[n]},i.getLength=function(){return e.length},i.multiply=function(n){let r=new Array(i.getLength()+n.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<n.getLength();o+=1)r[a+o]^=Ts.gexp(Ts.glog(i.getAt(a))+Ts.glog(n.getAt(o)));return Za(r,0)},i.mod=function(n){if(i.getLength()-n.getLength()<0)return i;let r=Ts.glog(i.getAt(0))-Ts.glog(n.getAt(0)),a=new Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<n.getLength();o+=1)a[o]^=Ts.gexp(Ts.glog(n.getAt(o))+r);return Za(a,0).mod(n)},i},dm=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(n,r){let a={};return a.totalCount=n,a.dataCount=r,a},e={},i=function(n,r){switch(r){case Ja.L:return s[(n-1)*4+0];case Ja.M:return s[(n-1)*4+1];case Ja.Q:return s[(n-1)*4+2];case Ja.H:return s[(n-1)*4+3];default:return}};return e.getRSBlocks=function(n,r){let a=i(n,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+n+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let u=0;u<o;u+=1){let h=a[u*3+0],f=a[u*3+1],c=a[u*3+2];for(let d=0;d<h;d+=1)l.push(t(f,c))}return l},e})(),pm=function(){let s=[],t=0,e={};return e.getBuffer=function(){return s},e.getAt=function(i){let n=Math.floor(i/8);return(s[n]>>>7-i%8&1)==1},e.put=function(i,n){for(let r=0;r<n;r+=1)e.putBit((i>>>n-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let n=Math.floor(t/8);s.length<=n&&s.push(0),i&&(s[n]|=128>>>t%8),t+=1},e},ty=function(s){let t=Di.MODE_NUMBER,e=s,i={};i.getMode=function(){return t},i.getLength=function(a){return e.length},i.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(n(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(n(o.substring(l,l+1)),4):o.length-l==2&&a.put(n(o.substring(l,l+2)),7))};let n=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},ey=function(s){let t=Di.MODE_ALPHA_NUM,e=s,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(n(a.charAt(o))*45+n(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(n(a.charAt(o)),6)};let n=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},iy=function(s){let t=Di.MODE_8BIT_BYTE,e=s,i=Xr.stringToBytes(s),n={};return n.getMode=function(){return t},n.getLength=function(r){return i.length},n.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},n},ny=function(s){let t=Di.MODE_KANJI,e=s,i=Xr.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let n=i(s),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(n.length/2)},r.write=function(a){let o=n,l=0;for(;l+1<o.length;){let u=(255&o[l])<<8|255&o[l+1];if(33088<=u&&u<=40956)u-=33088;else if(57408<=u&&u<=60351)u-=49472;else throw"illegal char at "+(l+1)+"/"+u;u=(u>>>8&255)*192+(u&255),a.put(u,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},mm=function(){let s=[],t={};return t.writeByte=function(e){s.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,n){i=i||0,n=n||e.length;for(let r=0;r<n;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return s},t.toString=function(){let e="";e+="[";for(let i=0;i<s.length;i+=1)i>0&&(e+=","),e+=s[i];return e+="]",e},t},sy=function(){let s=0,t=0,e=0,i="",n={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return n.writeByte=function(o){for(s=s<<8|o&255,t+=8,e+=1;t>=6;)r(s>>>t-6),t-=6},n.flush=function(){if(t>0&&(r(s<<6-t),s=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)i+="="}},n.toString=function(){return i},n},ry=function(s){let t=s,e=0,i=0,n=0,r={};r.read=function(){for(;n<8;){if(e>=t.length){if(n==0)return-1;throw"unexpected end of file./"+n}let l=t.charAt(e);if(e+=1,l=="=")return n=0,-1;if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),n+=6}let o=i>>>n-8&255;return n-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},ay=function(s,t){let e=s,i=t,n=new Array(s*t),r={};r.setPixel=function(u,h,f){n[h*e+u]=f},r.write=function(u){u.writeString("GIF87a"),u.writeShort(e),u.writeShort(i),u.writeByte(128),u.writeByte(0),u.writeByte(0),u.writeByte(0),u.writeByte(0),u.writeByte(0),u.writeByte(255),u.writeByte(255),u.writeByte(255),u.writeString(","),u.writeShort(0),u.writeShort(0),u.writeShort(e),u.writeShort(i),u.writeByte(0);let h=2,f=o(h);u.writeByte(h);let c=0;for(;f.length-c>255;)u.writeByte(255),u.writeBytes(f,c,255),c+=255;u.writeByte(f.length-c),u.writeBytes(f,c,f.length-c),u.writeByte(0),u.writeString(";")};let a=function(u){let h=u,f=0,c=0,d={};return d.write=function(p,x){if(p>>>x)throw"length over";for(;f+x>=8;)h.writeByte(255&(p<<f|c)),x-=8-f,p>>>=8-f,c=0,f=0;c=p<<f|c,f=f+x},d.flush=function(){f>0&&h.writeByte(c)},d},o=function(u){let h=1<<u,f=(1<<u)+1,c=u+1,d=l();for(let v=0;v<h;v+=1)d.add(String.fromCharCode(v));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(f));let p=mm(),x=a(p);x.write(h,c);let g=0,m=String.fromCharCode(n[g]);for(g+=1;g<n.length;){let v=String.fromCharCode(n[g]);g+=1,d.contains(m+v)?m=m+v:(x.write(d.indexOf(m),c),d.size()<4095&&(d.size()==1<<c&&(c+=1),d.add(m+v)),m=v)}return x.write(d.indexOf(m),c),x.write(f,c),x.flush(),p.toByteArray()},l=function(){let u={},h=0,f={};return f.add=function(c){if(f.contains(c))throw"dup key:"+c;u[c]=h,h+=1},f.size=function(){return h},f.indexOf=function(c){return u[c]},f.contains=function(c){return typeof u[c]<"u"},f};return r},oy=function(s,t,e){let i=ay(s,t);for(let o=0;o<t;o+=1)for(let l=0;l<s;l+=1)i.setPixel(l,o,e(l,o));let n=mm();i.write(n);let r=sy(),a=n.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},gm=Xr,n2=Xr.stringToBytes;var ly=new URLSearchParams(location.search),pt=s=>document.getElementById(s),li=document.body,Ne={get(s){try{return localStorage.getItem("voltaj."+s)}catch{return null}},set(s,t){try{localStorage.setItem("voltaj."+s,t)}catch{}}},mf=location.hash.slice(1).toUpperCase().split("."),Zr=mf[0].replace(/[^A-Z0-9]/g,""),yi=Math.max(-1,Math.min(3,+mf[1]||0)),jc=0,gf=[0],Jt=null,ki={st:0,g:0,b:0,n:0},bm="",ef=0,cy=null,Cs=null,We=null,Yr=null,Ps=null,Wc=0,$a=[],Fi=new kc,gn=!1,Ni=!1,As=!1,Is=null,nf=null,$r=null,ta=!1,xm=s=>{let t=new Uint8Array(s);return(self.crypto||{getRandomValues:e=>e.forEach((i,n)=>e[n]=Math.random()*256)}).getRandomValues(t),[...t].map(e=>(e%36).toString(36)).join("")},qc=Ne.get("id"),Xc=Ne.get("key");(!qc||!Xc)&&(qc="t"+xm(11),Xc=xm(20),Ne.set("id",qc),Ne.set("key",Xc));var Zc=()=>+(Ne.get("xp")||0),Tm={};try{Tm=JSON.parse(Ne.get("gorunum")||'{"col":1}')}catch{}var le={name:Ne.get("ad")||"",...es(Tm),oto:Ne.get("oto")!=="0",tilt:!1,inv:Ne.get("ters")==="1",ph:Ne.get("telekran")==="1"};Qe[le.car].xp>Zc()&&(le.car=0);for(let s of["pointerdown","touchend"])addEventListener(s,()=>{Fi.x&&Fi.uyan()},{passive:!0});setInterval(()=>{Ni&&gn&&Fi.uyan()},2e3);window.K={get aud(){return Fi},get gar(){return Rs},get net(){return Jt},st:ki,get R(){return Cs},P:le,get W(){return We},get oda(){return Is}};var Es=s=>{let t=["dogrudan","kopuk","manuel","kaptan","durdu","tel","davetli","kuran"].filter(e=>li.classList.contains(e));s.split(" ")[0]!==li.className.split(" ")[0]&&window.scrollTo(0,0),li.className=s+" "+t.join(" ")},uf=s=>{try{navigator.vibrate&&navigator.vibrate(s)}catch{}};pt("ad").value=le.name;pt("kodg").value=Zr;li.classList.toggle("davetli",!!Zr);addEventListener("hashchange",()=>location.reload());var Rs=new Oc(pt("garaj"),le,Zc,()=>{Ne.set("gorunum",JSON.stringify(es(le))),Jt&&Jt.joined&&!Ni&&Kr()});Rs.start();var Kr=()=>Jt.send({t:"hi",name:le.name,...es(le),xp:Zc(),tv:yi,ph:le.ph?1:0,tasindi:jc}),Am=()=>{try{let s=document.documentElement,t=s.requestFullscreen||s.webkitRequestFullscreen,e=t&&t.call(s);e&&e.then&&e.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}catch{}},Em=()=>{le.name=pt("ad").value.trim()||"Oyuncu",Ne.set("ad",le.name),Fi.start()};pt("katil").onclick=()=>{let s=li.classList.contains("davetli")?Zr:pt("kodg").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(s.length!==6){pt("hata").textContent="6 haneli kodu yaz.";return}if(Zr=s,Em(),pt("hata").textContent="Ba\u011Flan\u0131yor\u2026",pt("katil").disabled=!0,Am(),Jt)return Kr();Jt=new Lc(Zr,qc,Xc,{up(){Kr()},lost(){ta=!0,Nm=0,li.classList.add("kopuk"),Kr()},other(){Jr(),Ni=!1,Es("giris"),pt("hata").textContent="Bu telefon ba\u015Fka bir sekmede oyuna kat\u0131ld\u0131. Buradan devam etmek i\xE7in sayfay\u0131 yenile.",pt("katil").disabled=!0},fail(){pt("hata").textContent="Telefon ba\u011Flant\u0131s\u0131 i\xE7in adres https olmal\u0131."},direct(n){li.classList.toggle("dogrudan",n),n&&(ta=!1)},msg:Cm});let t=Jt,e=0,i=setInterval(()=>{if(t!==Jt||t.joined)return clearInterval(i);++e>9?(clearInterval(i),Jt.stop(),Jt=null,pt("hata").textContent="Oda bulunamad\u0131. Kodu ve internet ba\u011Flant\u0131s\u0131n\u0131 kontrol edip yeniden dene.",pt("katil").disabled=!1):Kr()},1100)};var vm="ABCDEFGHJKLMNPRSTUVYZ23456789";function hy(){let s="";try{s=sessionStorage.getItem("voltaj.teloda")||""}catch{}if(s.length!==6){let t=new Uint32Array(6);self.crypto?crypto.getRandomValues(t):t.forEach((e,i)=>t[i]=Math.random()*1e9),s=[...t].map(e=>vm[e%vm.length]).join("");try{sessionStorage.setItem("voltaj.teloda",s)}catch{}}return s}pt("kur").onclick=()=>{Jt&&(Jt.stop(),Jt=null),Em(),Am(),pt("katil").disabled=!1;let s=hy(),t={};try{t=JSON.parse(Ne.get("telayar")||"{}")}catch{}Is=new Gc(s,{msg:Cm,durum:e=>{Ee(pt("dv-d"),e<0?"Arkada\u015F \xE7a\u011F\u0131rmak i\xE7in adres https olmal\u0131.":e?"":"Ba\u011Flant\u0131 kuruluyor\u2026")}},t),Jt=Is.tel,ta=!1,uy(s),Kr()};var uy=s=>{let t=location.href.split(/[?#]/)[0]+(Ka?"?mq="+encodeURIComponent(Ka):"")+"#"+s;Ee(pt("dv-kod"),s);let e=gm(0,"M");e.addData(t),e.make();let i=e.getModuleCount(),n=pt("dv-qr"),r=n.getContext("2d");n.width=n.height=(i+4)*4,r.fillStyle="#fff",r.fillRect(0,0,n.width,n.width),r.fillStyle="#05060f";for(let a=0;a<i;a++)for(let o=0;o<i;o++)e.isDark(a,o)&&r.fillRect((o+2)*4,(a+2)*4,4,4);pt("dv-g").onclick=async()=>{try{if(navigator.share){await navigator.share({title:"VOLTAJ",text:"VOLTAJ yar\u0131\u015F\u0131na kat\u0131l",url:t});return}}catch(a){if(a&&a.name==="AbortError")return}try{await navigator.clipboard.writeText(t),Ee(pt("dv-d"),"Link kopyaland\u0131.")}catch{Ee(pt("dv-d"),t)}}},Jc=(s,t)=>{li.classList.toggle("durdu",!!s),s&&(Ee(pt("dur-ad"),t?t+" oyunu durdurdu":"Oyun durdu"),Fi.engines([]),li.classList.remove("menu"))};function bf(s){if(Jt){typeof s!="string"&&Jt.send({t:"ayril"});let t=Jt;t.joined=!1,setTimeout(()=>t.stop(),400)}Jt=null,Is=null,As&&(As=!1,yi=Math.max(-1,Math.min(3,+mf[1]||0)),le.ph=Ne.get("telekran")==="1",li.classList.remove("tel","kaptan")),Ni=!1,jc=0,ta=!1,Jr(),Jc(0),li.classList.remove("kopuk","menu"),Es("giris"),pt("katil").disabled=!1,pt("hata").textContent=typeof s=="string"?s:li.classList.contains("davetli")?"Oyundan ayr\u0131ld\u0131n. D\xF6nmek i\xE7in KATIL'a bas.":"";try{document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}catch{}Rs.start()}var Rm=(s,t)=>{let e=0,i=s.textContent;s.onclick=()=>{if(e){clearTimeout(e),e=0,s.textContent=i,t();return}s.textContent="Emin misin? Bir daha bas",e=setTimeout(()=>{e=0,s.textContent=i},2600)}};function Cm(s){if(ta&&(ta=!1,li.classList.remove("kopuk")),s.t==="tasi"){Jt.stop(),Jt=null,Zr=s.room,yi=s.tv,jc=1,Ni=!1,Jr(),pt("hata").textContent="Di\u011Fer TV'nin yar\u0131\u015F\u0131na ge\xE7iliyor\u2026",Es("giris"),pt("katil").disabled=!1,pt("katil").click();return}if(s.t==="dur"){Jc(s.on,s.ad);return}if(s.t==="kapandi"){bf("Oday\u0131 kuran oyuncu oyundan \xE7\u0131kt\u0131.");return}if(s.t==="bilgi"){Ee(pt("bilgi-m"),s.m);return}if(s.t==="dolu"){pt("hata").textContent="Oda dolu ("+(s.n||10)+" oyuncu).",pt("katil").disabled=!1;return}if(s.t==="lob"){As=!!s.tel,li.classList.toggle("tel",As),li.classList.toggle("kuran",!!Is),Jt.joined||(Jt.joined=!0,Jt.rtc()),(s.me.col!==le.col||s.me.car!==le.car)&&(le.col=s.me.col,le.car=s.me.car,Rs.see=le.car,Rs.draw()),Ee(pt("no"),s.me.n),pt("no").style.background=Ti[s.me.col],Ee(pt("adim"),s.me.name),cy=s,jc=0,yi=s.me.tv,As||(le.ph=!!s.me.ph),gf=s.tvs||[0],As&&s.mode!=="yaris"&&dy(s.cfg.pist,s.me.hz),Is&&Ne.set("telayar",JSON.stringify(s.cfg)),Ee(pt("bk"),As?"Yar\u0131\u015F\u0131 oday\u0131 kuran oyuncu ba\u015Flat\u0131r.":"Yar\u0131\u015F\u0131 ilk kat\u0131lan oyuncu ba\u015Flat\u0131r."),vf(),pt("tvekle").style.display=s.cap?"":"none",pt("kaptan").style.display=s.cap?"":"none",pt("bekle").style.display=s.cap?"none":"",Ee(pt("k-bot"),s.cfg.bots),Ee(pt("k-zor"),{kolay:"Kolay",orta:"Orta",zor:"Zor"}[s.cfg.diff]),Ee(pt("k-tur"),s.cfg.laps),Ee(pt("k-pist"),gs[s.cfg.pist].name),Ee(pt("pistad"),gs[s.cfg.pist].name+" \xB7 "+s.cfg.laps+" tur"),pt("hata").textContent="",pt("ol").replaceChildren(...s.pl.map(t=>{let e=be("i");return e.style.background=Ti[t[2]],be("li",t[3]?"":"kop",e,t[0])})),pt("k-lobi").style.display=s.cap?"":"none",pt("k-tek").style.display=s.cap?"":"none",s.mode!=="yaris"&&Jc(0),li.classList.toggle("kaptan",!!s.cap),s.mode==="lobi"?(Ni=!1,Jr(),Es("lobi"),Rs.start()):s.mode==="yaris"&&!Ni&&Es("lobi izle");return}if(s.t==="start"){$r=s;let t=!Ni||!sf||sf.no!==s.no,e=!t&&gn===s.view;if(Ni=!0,sf=s,e)return;Rs.stop(),gn=s.view,Ps=s.me,$a=[],t&&(ki.st=0),Es("yaris"+(gn?" gor":"")),pt("slotlar").replaceChildren(...[0,1,2].map(()=>{let i=be("img");return be("div","slot",i,be("u"))})),Ee(pt("d-tur"),"TUR 1/"+s.laps),gn?gy(s):Jr(),Qr();return}if(s.t==="h"){fy(s);return}if(s.t==="s"){Cs&&Cs.push(s.s,performance.now());return}if(s.t==="e"){for(let t of s.e)$a.push(t),t.c===Ps&&(t.t==="hit"||t.t==="boom")?uf(t.t==="boom"?[120,40,200]:60):t.c===Ps&&/^(near|dtier|jumpok|land)$/.test(t.t)&&uf(18);gn||($a=[]);return}if(s.t==="res"){if(Ni=!1,Jr(),Es("son"),window.scrollTo(0,0),Ee(pt("r-pos"),s.pos+"."),s.pts&&Ne.get("sonyaris")!==s.id){let t=Zc(),e=t+s.pts;Ne.set("sonyaris",s.id),Ne.set("xp",e);let i=Qe.filter(n=>n.xp>t&&n.xp<=e);Ee(pt("r-xp"),`+${s.pts} puan, toplam ${e.toLocaleString("tr")}`+(i.length?". A\xE7\u0131lan ara\xE7: "+i.map(n=>n.name).join(", "):"")),Rs.draw()}pt("r-l").replaceChildren(...s.res.map((t,e)=>{let i=be("i");return i.style.background=Ti[t[1]],be("li",t[4]===Ps?"ben":"",be("em","",e+1),i,be("b","",t[0]),be("s","",t[2]))}));return}}var sf=null,Yc={},ym="";function fy(s){Ee(pt("d-pos"),s.p),Ee(pt("d-n"),"/"+s.n),Ee(pt("d-tur"),s.f?"B\u0130TT\u0130":"TUR "+s.l+"/"+($r?$r.laps:3)),Ee(pt("d-hiz"),s.v),pt("d-hp").style.width=s.hp+"%",pt("d-hp").style.background=s.hp<30?"#c9382c":s.hp<60?"#dba04a":"#8fd6a5",pt("d-bo").style.width=s.b+"%",pt("nitro").style.opacity=s.b>3?"":.45,Yc=s;let t=s.w?"G\xDCD\xDCM "+s.wd+" m \xB7 KA\xC7":s.mi?"MAYIN "+s.mi+" m":"";li.classList.toggle("uyari",!!t),t&&Ee(pt("uyar"),t),s.w&&gn&&Fi.alarm(s.wd),Ee(pt("d-pt"),s.pt+" puan");let e=s.s.join();if(e!==ym){ym=e,[...pt("slotlar").children].forEach((n,r)=>{let a=s.s[r];if(n.className="slot"+(a?" on":""),a){let o=a.slice(0,-1);n.firstChild.src=ju(o),n.style.color=wi[o].col,n.lastChild.textContent=o==="atis"?a.slice(-1):""}else n.lastChild.textContent=""});let i=s.s[0]&&s.s[0].slice(0,-1);pt("ates").style.color=i?wi[i].col:"",Ee(pt("ates-ad"),i?wi[i].name:"Bo\u015F")}}var jr=+(Ne.get("kamera")||0),ff=!1,Qa=1,$c=()=>+(Ne.get("hassas")||1),eo=ly.get("gfx")==="dusuk"?"dusuk":"hafif",_m=Promise.resolve(),Mm=-1;function Pm(s){return Mm=s,_m=_m.catch(()=>{}).then(async()=>{if(Mm===s){if(!We&&eo==="hafif"){await cm();try{let t=new Bc(pt("c"));t.load(s),t.dene(),We=t,setTimeout(()=>hm().catch(()=>{}),3e3)}catch{eo="dusuk";let e=be("canvas");e.id="c",pt("c").replaceWith(e)}}We||(await Bp("dusuk"),We=new Hr(pt("c"),"dusuk")),We.load(s),We.hazir&&await We.hazir}})}var rf=0,Vc=-1,af=-1;function dy(s,t){if(Vc===s){af===s&&t!==s&&Jt.send({t:"hz",p:s});return}af=-1,Vc=s,clearTimeout(rf);let e=()=>{let i=Jt;pc.f=(n,r)=>{n==="p"+s&&Ee(pt("yukl"),r<1?"Pist y\xFCkleniyor: %"+Math.round(r*100):"")},Pm(s).then(()=>{Vc===s&&(Ee(pt("yukl"),""),af=s,Jt&&Jt.send({t:"hz",p:s}))}).catch(()=>{Vc===s&&(Ee(pt("yukl"),"Pist y\xFCklenemedi, yeniden deneniyor. \u0130nternetini kontrol et."),rf=setTimeout(e,3e3))})};rf=setTimeout(e,We?500:0)}var py=()=>innerHeight>innerWidth,Hc=0,of=0,lf=0,Sm=0,cf=()=>eo==="hafif"?1:.8;function my(s){if(!Sm)if(s>22){if(lf=0,Hc&&s>Hc*.93){if(++of>1)return Sm=1,We.qs=cf(),Qr()}else of=0;We.qs>.45&&(Hc=s,We.qs*=.82,Qr())}else Hc=of=0,s<17.8&&We.qs<cf()&&++lf>4&&(lf=0,We.qs=Math.min(cf(),We.qs*1.12),Qr())}async function gy(s){try{if(await Pm(s.track),!Ni||!gn||!$r||$r.no!==s.no)return;s=$r,Ps=s.me,Qa=1,nf=new Nc(220),pt("mapw").replaceChildren(nf.c);let t=Is;Cs=t?null:new cc(s.cars,s.track),We.setCars(s.cars),Cs&&(Cs.laps=s.laps),Yr=new Tc,Qr(),cancelAnimationFrame(Wc);let e=performance.now(),i=0,n=0,r=0,a=o=>{Wc=requestAnimationFrame(a);let l=Math.max(0,Math.min(.1,(o-e)/1e3));if(e=o,t&&t.yalniz()&&py())return;let u=t?t.adim(l):Cs.sample(performance.now());if(!u||!Ni)return;let h=u.cars[Ps];t||(h.lock=Yc.k===void 0?-1:Yc.k,h.lockT=Yc.kt||0);let f=$a;$a=[],We.S=u,We.events(f),We.update(u,t&&t.dur?0:l);for(let c of f)Jp(Yr,h,c);for(let c of f)c.t==="beep"&&df(c.n),c.t==="go"&&df("BAS GAZA!");if(Yr.update(h,l,{mode:jr,geo:We.geo[h.car],back:ff,snap:Qa}),Qa=0,We.draw([{cam:Yr.cam,rect:[0,0,1,1],own:Ps,camH:Yr.h,sp:Yr.sp,mode:jr,back:ff}]),Fi.events(f,c=>c.c===Ps?1:c.x===void 0?0:.6*(1-Math.hypot(c.x-h.x,c.z-h.z)/80)),Fi.engines(t&&t.dur?[]:[h]),Fi.x&&Fi.ambient(Lt.theme,.7),r++%5===0&&nf.draw(u.cars,h),i+=l,n++,i>2){let c=i/n*1e3;i=n=0,my(c)}};Wc=requestAnimationFrame(a)}catch{if(As){Ni=!1,bf("Oyun a\xE7\u0131lamad\u0131. Sayfay\u0131 yenileyip yeniden dene.");return}gn=!1,Es("yaris")}}function Jr(){cancelAnimationFrame(Wc),Fi.engines([]),Fi.x&&Fi.ambient(Lt.theme,0),Cs=null}var wm;function df(s){let t=pt("soz");t.textContent=s,t.className="on",clearTimeout(wm),wm=setTimeout(()=>t.className="",900)}function Qr(){if(We){We.qs=We.qs||(eo==="hafif"?1:.8);let s=Math.min(devicePixelRatio||1,2),t=innerWidth*s,e=innerHeight*s,i=Math.min(1,(eo==="hafif"?1600:1280)/Math.max(t,e));We.resize(t*i,e*i,We.qs)}}addEventListener("resize",()=>setTimeout(Qr,80));var Qs=pt("dir"),io=null,pf=0,Im=pt("topuz"),Kc=pt("halka");Qs.addEventListener("pointerdown",s=>{if(le.tilt)return;io=s.pointerId;try{Qs.setPointerCapture(io)}catch{}let t=Qs.getBoundingClientRect();pf=Math.max(t.left+100,Math.min(t.right-78,s.clientX)),Kc.style.left=pf-t.left+"px",Kc.style.top=s.clientY-t.top+"px",Kc.classList.add("on"),Lm(s)});var Lm=s=>{if(s.pointerId!==io)return;let t=Math.max(-1,Math.min(1,(s.clientX-pf)/76));Im.style.transform=`translate(-50%,-50%) translateX(${t*62}px)`,ki.st=Math.max(-1,Math.min(1,Math.sign(t)*Math.pow(Math.max(0,Math.abs(t)-.05)/.95,1.45)*[.75,.95,1.2][$c()]))};Qs.addEventListener("pointermove",Lm);var Dm=s=>{s.pointerId===io&&(io=null,ki.st=0,Im.style.transform="translate(-50%,-50%)",Kc.classList.remove("on"))};Qs.addEventListener("pointerup",Dm);Qs.addEventListener("pointercancel",Dm);var Ls=(s,t)=>{s.addEventListener("pointerdown",e=>{e.preventDefault();try{s.setPointerCapture(e.pointerId)}catch{}s.classList.add("bas"),t(1)});for(let e of["pointerup","pointercancel"])s.addEventListener(e,()=>{s.classList.remove("bas"),t(0)})},xf=s=>t=>{t&&Jt&&(Jt.send({t:"a",k:s}),uf(12))};Ls(pt("ates"),xf("f"));Ls(pt("arka"),xf("b"));Ls(pt("slotlar"),xf("c"));var km=0;Ls(pt("gaz"),s=>km=s);Ls(pt("fren"),s=>ki.b=s);Ls(pt("nitro"),s=>ki.n=s);Ls(pt("kam"),s=>{s&&(jr=(jr+1)%5,Qa=1,Ne.set("kamera",jr),gn?by(jp[jr]):Jt.send({t:"a",k:"v"}))});Ls(pt("geri"),s=>{ff=!!s,Qa=1,gn||Jt.send({t:"a",k:s?"r":"R0"})});var by=s=>df(s),Nm=0,xy=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function vy(s){if(!le.tilt)return;let t=s.accelerationIncludingGravity;if(!t||t.x===null)return;let e=(screen.orientation&&screen.orientation.angle!==void 0?screen.orientation.angle:window.orientation)||0,i,n=xy?-1:1;e===90?i=t.y*n:e===270||e===-90?i=-t.y*n:i=-t.x*n;let r=Math.max(-1,Math.min(1,(le.inv?-1:1)*i/[8,6.5,5][$c()])),a=Math.sign(r)*Math.max(0,Math.abs(r)-.05)/.95;ki.st+=(a-ki.st)*.45}var vf=()=>{Ee(pt("k-tv"),yi<0?"Yaln\u0131z telefon":"TV "+(yi+1)),Ee(pt("k-ph"),yi<0||le.ph?"A\xE7\u0131k":"Kapal\u0131"),pt("phs").style.opacity=yi<0?.5:1,pt("m-ekran").textContent="G\xF6r\xFCnt\xFC: "+(yi<0?"yaln\u0131z telefon":le.ph?"TV ve telefon":"yaln\u0131z TV")},to=(s,t)=>{yi=s,le.ph=t,Ne.set("telekran",t?"1":"0"),vf(),Jt&&Jt.send({t:"ek",tv:yi,ph:t?1:0})};document.querySelectorAll("[data-tv]").forEach(s=>s.onclick=()=>{let t=[...gf,-1];to(t[(Math.max(0,t.indexOf(yi))+ +s.dataset.tv+t.length)%t.length],le.ph)});pt("phb").onclick=()=>{yi>=0&&to(yi,!le.ph)};var hf=0;pt("m-ekran").onclick=()=>{yi>=0&&(hf=yi),yi<0?to(gf.includes(hf)?hf:0,!1):le.ph?to(-1,!0):to(yi,!0)};pt("tvek").onclick=()=>{let s=pt("tvkod").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(s.length!==6){Ee(pt("bilgi-m"),"Di\u011Fer TV ekran\u0131ndaki 6 haneli kodu yaz.");return}Ee(pt("bilgi-m"),"TV aran\u0131yor\u2026"),Jt.send({t:"tvekle",kod:s})};var no=()=>{li.classList.toggle("manuel",!le.oto),pt("m-oto").textContent=le.oto?"Otomatik gaz: a\xE7\u0131k":"Otomatik gaz: kapal\u0131",pt("m-egim").textContent=le.tilt?"Direksiyon: telefonu e\u011F":"Direksiyon: dokunmatik",pt("m-hassas").textContent="Direksiyon hassasiyeti: "+["d\xFC\u015F\xFCk","orta","y\xFCksek"][$c()],pt("m-ters").style.display=le.tilt?"":"none",pt("m-ters").textContent=le.inv?"E\u011Fim y\xF6n\xFC: ters":"E\u011Fim y\xF6n\xFC: normal",Qs.classList.toggle("egim",le.tilt)};pt("m-hassas").onclick=()=>{Ne.set("hassas",($c()+1)%3),no()};pt("m-oto").onclick=()=>{le.oto=!le.oto,Ne.set("oto",le.oto?"1":"0"),no()};pt("m-ters").onclick=()=>{le.inv=!le.inv,Ne.set("ters",le.inv?"1":"0"),no()};pt("m-egim").onclick=async()=>{if(!le.tilt){try{if(typeof DeviceMotionEvent>"u"||DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=="granted")return}catch{return}addEventListener("devicemotion",vy)}le.tilt=!le.tilt,ki.st=0,no()};for(let s of document.querySelectorAll("[data-durdur]"))s.onclick=()=>{li.classList.remove("menu"),Jt&&Jt.send({t:"durdur",on:+s.dataset.durdur})};for(let s of document.querySelectorAll("[data-ayril]"))Rm(s,()=>bf());for(let s of document.querySelectorAll("[data-bitir]"))Rm(s,()=>{Jc(0),Jt&&Jt.send({t:"lob"})});var Fm=()=>{let s=Ne.get("telses")!=="0";Fi.mute(!s),pt("m-ses").textContent="Telefon sesi: "+(s?"a\xE7\u0131k":"kapal\u0131")};pt("m-ses").onclick=()=>{Ne.set("telses",Ne.get("telses")==="0"?"1":"0"),Fi.start(),Fm()};Fm();pt("ayar").onclick=()=>li.classList.toggle("menu");document.querySelectorAll("[data-k]").forEach(s=>s.onclick=()=>{let[t,e]=s.dataset.k.split(",");Jt.send({t:"set",k:t,d:+e})});pt("go").onclick=()=>Jt.send({t:"go"});pt("k-tek").onclick=()=>Jt.send({t:"go"});pt("k-lobi").onclick=()=>Jt.send({t:"lob"});setInterval(()=>{if(!Ni||!Jt)return;ki.g=le.oto?ki.b&&Math.abs(ki.st)<.25?0:1:km;let s=[Math.round(ki.st*100)/100,ki.g?1:0,ki.b?1:0,ki.n?1:0],t=s.join(),e=performance.now(),i=Jt.direct?0:70,n=Jt.direct?120:400;(t!==bm&&e-ef>=i||e-ef>n)&&(bm=t,ef=e,s.push(++Nm),Jt.send({t:"in",v:s},!0))},25);document.addEventListener("visibilitychange",()=>{if(document.hidden&&Is&&Ni&&Jt.send({t:"durdur",on:1}),!document.hidden){try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}catch{}Jt&&Jt.joined&&!Jt.direct&&(Jt.tries=0,Jt.rtc())}});document.addEventListener("contextmenu",s=>s.preventDefault());document.addEventListener("touchmove",s=>{Ni&&!(s.target.closest&&s.target.closest("#kart"))&&s.preventDefault()},{passive:!1});document.addEventListener("dblclick",s=>s.preventDefault());no();vf();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
