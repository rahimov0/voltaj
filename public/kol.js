(()=>{typeof globalThis>"u"&&(self.globalThis=self);if(!Array.prototype.at){let s=function(t){return t=Math.trunc(t)||0,t<0&&(t+=this.length),this[t]};for(let t of[Array,String,Float32Array,Uint16Array,Uint32Array])Object.defineProperty(t.prototype,"at",{value:s,writable:!0,configurable:!0})}self.queueMicrotask||(self.queueMicrotask=s=>Promise.resolve().then(s));Object.fromEntries||(Object.fromEntries=s=>{let t={};for(let[e,i]of s)t[e]=i;return t});Array.prototype.flat||Object.defineProperty(Array.prototype,"flat",{value:function(){return[].concat(...this)}});{let s=(e,i)=>{let n=document.createDocumentFragment();for(let r of i)n.appendChild(r instanceof Node?r:document.createTextNode(String(r)));return n},t=Element.prototype;if(!t.append)for(let e of[t,DocumentFragment.prototype])e.append=function(...i){this.appendChild(s(this,i))};t.replaceWith||(t.replaceWith=function(...e){this.parentNode&&this.parentNode.replaceChild(s(this,e),this)}),NodeList.prototype.forEach||(NodeList.prototype.forEach=Array.prototype.forEach)}Object.entries||(Object.entries=s=>Object.keys(s).map(t=>[t,s[t]]));Object.values||(Object.values=s=>Object.keys(s).map(t=>s[t]));String.prototype.padStart||(String.prototype.padStart=function(s,t){let e=String(this);for(t=t===void 0?" ":String(t);e.length<s;)e=t+e;return e});Array.prototype.flatMap||Object.defineProperty(Array.prototype,"flatMap",{value:function(s){return[].concat(...this.map(s))}});Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(s){return this.indexOf(s)>=0}});self.AbortController||(self.AbortController=function(){this.signal=void 0,this.abort=()=>{}});Element.prototype.replaceChildren||(Element.prototype.replaceChildren=function(...s){for(;this.firstChild;)this.removeChild(this.firstChild);this.append(...s)});var fd=0,zh=1,dd=2;var ps=1,pd=2,Lr=3,Gi=0,Mi=1,_e=2,Kn=0,kr=1,Si=2,Bh=3,Oh=4,Dr=5;var Xs=100,md=101,gd=102,bd=103,xd=104,vd=200,Nr=201,yd=202,_d=203,Gh=204,Ys=205,Md=206,Sd=207,wd=208,Td=209,Ad=210,Ed=211,Rd=212,Cd=213,Pd=214,Bo=0,Oo=1,Go=2,br=3,Vo=4,Ho=5,Wo=6,qo=7,bl=0,Id=1,Ld=2,Ki=0,Vh=1,Hh=2,Wh=3,Fr=4,qh=5,Xh=6,Yh=7;var Kh=300,jn=301,ms=302,Ca=303,Pa=304,Vn=1e3,_n=1001,Xo=1002,Ke=1003,xl=1004;var jh=1005;var ui=1006,kd=1007;var Jn=1008;var Wi=1009,Jh=1010,Zh=1011,Ur=1012,vl=1013,fn=1014,Vi=1015,ei=1016,yl=1017,_l=1018,Ks=1020,$h=35902,Qh=35899,tu=1021,eu=1022,dn=1023,Mn=1026,Rn=1027,Ml=1028,Sl=1029,gs=1030,wl=1031;var Tl=1033,Ia=33776,La=33777,ka=33778,Da=33779,Al=35840,El=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,kl=37488,Dl=37489,Na=37490,Nl=37491,Fl=37808,Ul=37809,zl=37810,Bl=37811,Ol=37812,Gl=37813,Vl=37814,Hl=37815,Wl=37816,ql=37817,Xl=37818,Yl=37819,Kl=37820,jl=37821,Jl=36492,Zl=36494,$l=36495,Ql=36283,tc=36284,Fa=36285,ec=36286;var ha=2300,Yo=2301,Fo=2302,Ph=2303,Ih=2400,Lh=2401,kh=2402;var Dd=3200;var Ua=0,Nd=1,ji="",gi="srgb",ua="srgb-linear",fa="linear",Ie="srgb";var Uo=7680;var Fd=519,Ud=512,zd=513,Bd=514,iu=515,Od=516,Gd=517,nu=518,su=519,Vd=35044,js=35048;var ru="300 es",$i=2e3,xr=2001;function Jm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Zm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zm.Float16Array=Float16Array);function $m(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hd(){let s=vr("canvas");return s.style.display="block",s}var Df={},yr=null;function au(...s){let t="THREE."+s.shift();yr?yr("log",t,...s):console.log(t,...s)}function Wd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Qt(...s){s=Wd(s);let t="THREE."+s.shift();if(yr)yr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function $t(...s){s=Wd(s);let t="THREE."+s.shift();if(yr)yr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Qi(...s){let t=s.join(" ");t in Df||(Df[t]=!0,Qt(...s))}function qd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Xd={[Bo]:Bo,[Go]:Wo,[Vo]:Vo,[br]:Ho,[Oo]:Oo,[Wo]:Go,[qo]:qo,[Ho]:br},Sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nh=Math.PI/180,Ko=180/Math.PI;function za(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ei[s&255]+Ei[s>>8&255]+Ei[s>>16&255]+Ei[s>>24&255]+"-"+Ei[t&255]+Ei[t>>8&255]+"-"+Ei[t>>16&15|64]+Ei[t>>24&255]+"-"+Ei[e&63|128]+Ei[e>>8&255]+"-"+Ei[e>>16&255]+Ei[e>>24&255]+Ei[i&255]+Ei[i>>8&255]+Ei[i>>16&255]+Ei[i>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function Qm(s,t){return(s%t+t)%t}function sh(s,t,e){return(1-e)*s+e*t}function ic(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ou(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function t0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function e0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var du=class du{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var qt=du,wn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],u=i[n+1],h=i[n+2],f=i[n+3],c=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==c||u!==d||h!==p){let g=l*c+u*d+h*p+f*x;g<0&&(c=-c,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);m=Math.sin(m*v)/_,o=Math.sin(o*v)/_,l=l*m+c*o,u=u*m+d*o,h=h*m+p*o,f=f*m+x*o}else{l=l*m+c*o,u=u*m+d*o,h=h*m+p*o,f=f*m+x*o;let v=1/Math.sqrt(l*l+u*u+h*h+f*f);l*=v,u*=v,h*=v,f*=v}}t[e]=l,t[e+1]=u,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],u=i[n+2],h=i[n+3],f=r[a],c=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-u*c,t[e+1]=l*p+h*c+u*f-o*d,t[e+2]=u*p+h*d+o*c-l*f,t[e+3]=h*p-o*f-l*c-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,u=o(i/2),h=o(n/2),f=o(r/2),c=l(i/2),d=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=c*h*f+u*d*p,this._y=u*d*f-c*h*p,this._z=u*h*p+c*d*f,this._w=u*h*f-c*d*p;break;case"YXZ":this._x=c*h*f+u*d*p,this._y=u*d*f-c*h*p,this._z=u*h*p-c*d*f,this._w=u*h*f+c*d*p;break;case"ZXY":this._x=c*h*f-u*d*p,this._y=u*d*f+c*h*p,this._z=u*h*p+c*d*f,this._w=u*h*f-c*d*p;break;case"ZYX":this._x=c*h*f-u*d*p,this._y=u*d*f+c*h*p,this._z=u*h*p-c*d*f,this._w=u*h*f+c*d*p;break;case"YZX":this._x=c*h*f+u*d*p,this._y=u*d*f+c*h*p,this._z=u*h*p-c*d*f,this._w=u*h*f-c*d*p;break;case"XZY":this._x=c*h*f-u*d*p,this._y=u*d*f-c*h*p,this._z=u*h*p+c*d*f,this._w=u*h*f+c*d*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],u=e[2],h=e[6],f=e[10],c=i+o+f;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-u)*d,this._z=(a-n)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+u)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-u)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-n)/d,this._x=(r+u)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,u=e._z,h=e._w;return this._x=i*h+a*o+n*u-r*l,this._y=n*h+a*l+r*o-i*u,this._z=r*h+a*u+i*l-n*o,this._w=a*h-i*o-n*l-r*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let u=Math.acos(o),h=Math.sin(u);l=Math.sin(l*u)/h,e=Math.sin(e*u)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pu=class pu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,u=2*(a*n-o*i),h=2*(o*e-r*n),f=2*(r*i-a*e);return this.x=e+l*u+a*f-o*h,this.y=i+l*h+o*u-r*f,this.z=n+l*f+r*h-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pu.prototype.isVector3=!0;var W=pu,rh=new W,Nf=new wn,mu=class mu{constructor(t,e,i,n,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,u)}set(t,e,i,n,r,a,o,l,u){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],h=i[4],f=i[7],c=i[2],d=i[5],p=i[8],x=n[0],g=n[3],m=n[6],v=n[1],_=n[4],M=n[7],E=n[2],A=n[5],b=n[8];return r[0]=a*x+o*v+l*E,r[3]=a*g+o*_+l*A,r[6]=a*m+o*M+l*b,r[1]=u*x+h*v+f*E,r[4]=u*g+h*_+f*A,r[7]=u*m+h*M+f*b,r[2]=c*x+d*v+p*E,r[5]=c*g+d*_+p*A,r[8]=c*m+d*M+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],h=t[8];return e*a*h-e*o*u-i*r*h+i*o*l+n*r*u-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],h=t[8],f=h*a-o*u,c=o*l-h*r,d=u*r-a*l,p=e*f+i*c+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(n*u-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=c*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=d*x,t[7]=(i*l-u*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*a+u*o)+a+t,-n*u,n*l,-n*(-u*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(t,e)),this}rotate(t){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mu.prototype.isMatrix3=!0;var ne=mu,ah=new ne,Ff=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){let s={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(n.r=Gn(n.r),n.g=Gn(n.g),n.b=Gn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(n.r=gr(n.r),n.g=gr(n.g),n.b=gr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ji?fa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ua]:{primaries:t,whitePoint:i,transfer:fa,toXYZ:Ff,fromXYZ:Uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Ff,fromXYZ:Uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),s}var Se=i0();function Gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var er,jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{er===void 0&&(er=vr("canvas")),er.width=t.width,er.height=t.height;let n=er.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=er}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gn(e[i]/255)*255):e[i]=Gn(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n0=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=za(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(oh(n[a].image)):r.push(oh(n[a]))}else r=oh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function oh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var s0=0,lh=new W,Ci=class s extends Sn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=_n,n=_n,r=ui,a=Jn,o=dn,l=Wi,u=s.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=za(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vn:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vn:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ci.DEFAULT_IMAGE=null;Ci.DEFAULT_MAPPING=Kh;Ci.DEFAULT_ANISOTROPY=1;var gu=class gu{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,u=l[0],h=l[4],f=l[8],c=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-c)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+c)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(u+1)/2,M=(d+1)/2,E=(m+1)/2,A=(h+c)/4,b=(f+x)/4,S=(p+g)/4;return _>M&&_>E?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=A/i,r=b/i):M>E?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=A/n,r=S/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=b/r,n=S/r),this.set(i,n,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(c-h)*(c-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(c-h)/v,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gu.prototype.isVector4=!0;var ke=gu,Jo=class extends Sn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ci({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},da=class extends Ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var gl=class gl{constructor(t,e,i,n,r,a,o,l,u,h,f,c,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,u,h,f,c,d,p,x,g)}set(t,e,i,n,r,a,o,l,u,h,f,c,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=u,m[6]=h,m[10]=f,m[14]=c,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),a=1/ir.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),u=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=u,e[1]=d+p*u,e[5]=c-x*u,e[9]=-o*l,e[2]=x-c*u,e[6]=p+d*u,e[10]=a*l}else if(t.order==="YXZ"){let c=l*h,d=l*f,p=u*h,x=u*f;e[0]=c+x*o,e[4]=p*o-d,e[8]=a*u,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*h,d=l*f,p=u*h,x=u*f;e[0]=c-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-c*o,e[2]=-a*u,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=p*u-d,e[8]=c*u+x,e[1]=l*f,e[5]=x*u+c,e[9]=d*u-p,e[2]=-u,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,d=a*u,p=o*l,x=o*u;e[0]=l*h,e[4]=x-c*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-u*h,e[6]=d*f+p,e[10]=c-x*f}else if(t.order==="XZY"){let c=a*l,d=a*u,p=o*l,x=o*u;e[0]=l*h,e[4]=-f,e[8]=u*h,e[1]=c*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=x*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r0,t,a0)}lookAt(t,e,i){let n=this.elements;return qi.subVectors(t,e),qi.lengthSq()===0&&(qi.z=1),qi.normalize(),rs.crossVectors(i,qi),rs.lengthSq()===0&&(Math.abs(i.z)===1?qi.x+=1e-4:qi.z+=1e-4,qi.normalize(),rs.crossVectors(i,qi)),rs.normalize(),lo.crossVectors(qi,rs),n[0]=rs.x,n[4]=lo.x,n[8]=qi.x,n[1]=rs.y,n[5]=lo.y,n[9]=qi.y,n[2]=rs.z,n[6]=lo.z,n[10]=qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],h=i[1],f=i[5],c=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],_=i[7],M=i[11],E=i[15],A=n[0],b=n[4],S=n[8],R=n[12],y=n[1],w=n[5],C=n[9],T=n[13],L=n[2],P=n[6],N=n[10],I=n[14],F=n[3],z=n[7],q=n[11],it=n[15];return r[0]=a*A+o*y+l*L+u*F,r[4]=a*b+o*w+l*P+u*z,r[8]=a*S+o*C+l*N+u*q,r[12]=a*R+o*T+l*I+u*it,r[1]=h*A+f*y+c*L+d*F,r[5]=h*b+f*w+c*P+d*z,r[9]=h*S+f*C+c*N+d*q,r[13]=h*R+f*T+c*I+d*it,r[2]=p*A+x*y+g*L+m*F,r[6]=p*b+x*w+g*P+m*z,r[10]=p*S+x*C+g*N+m*q,r[14]=p*R+x*T+g*I+m*it,r[3]=v*A+_*y+M*L+E*F,r[7]=v*b+_*w+M*P+E*z,r[11]=v*S+_*C+M*N+E*q,r[15]=v*R+_*T+M*I+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],u=t[13],h=t[2],f=t[6],c=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*d-u*c,_=o*d-u*f,M=o*c-l*f,E=a*d-u*h,A=a*c-l*h,b=a*f-o*h;return e*(x*v-g*_+m*M)-i*(p*v-g*E+m*A)+n*(p*_-x*E+m*b)-r*(p*M-x*A+g*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],u=t[6],h=t[10];return e*(a*h-o*u)-i*(r*h-o*l)+n*(r*u-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],h=t[8],f=t[9],c=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,_=e*l-n*a,M=e*u-r*a,E=i*l-n*o,A=i*u-r*o,b=n*u-r*l,S=h*x-f*p,R=h*g-c*p,y=h*m-d*p,w=f*g-c*x,C=f*m-d*x,T=c*m-d*g,L=v*T-_*C+M*w+E*y-A*R+b*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/L;return t[0]=(o*T-l*C+u*w)*P,t[1]=(n*C-i*T-r*w)*P,t[2]=(x*b-g*A+m*E)*P,t[3]=(c*A-f*b-d*E)*P,t[4]=(l*y-a*T-u*R)*P,t[5]=(e*T-n*y+r*R)*P,t[6]=(g*M-p*b-m*_)*P,t[7]=(h*b-c*M+d*_)*P,t[8]=(a*C-o*y+u*S)*P,t[9]=(i*y-e*C-r*S)*P,t[10]=(p*A-x*M+m*v)*P,t[11]=(f*M-h*A-d*v)*P,t[12]=(o*R-a*w-l*S)*P,t[13]=(e*w-i*R+n*S)*P,t[14]=(x*_-p*E-g*v)*P,t[15]=(h*E-f*_+c*v)*P,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,u=r*a,h=r*o;return this.set(u*a+i,u*o-n*l,u*l+n*o,0,u*o+n*l,h*o+i,h*l-n*a,0,u*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,u=r+r,h=a+a,f=o+o,c=r*u,d=r*h,p=r*f,x=a*h,g=a*f,m=o*f,v=l*u,_=l*h,M=l*f,E=i.x,A=i.y,b=i.z;return n[0]=(1-(x+m))*E,n[1]=(d+M)*E,n[2]=(p-_)*E,n[3]=0,n[4]=(d-M)*A,n[5]=(1-(c+m))*A,n[6]=(g+v)*A,n[7]=0,n[8]=(p+_)*b,n[9]=(g-v)*b,n[10]=(1-(c+x))*b,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ir.set(n[0],n[1],n[2]).length(),o=ir.set(n[4],n[5],n[6]).length(),l=ir.set(n[8],n[9],n[10]).length();r<0&&(a=-a),an.copy(this);let u=1/a,h=1/o,f=1/l;return an.elements[0]*=u,an.elements[1]*=u,an.elements[2]*=u,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=f,an.elements[9]*=f,an.elements[10]*=f,e.setFromRotationMatrix(an),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=$i,l=!1){let u=this.elements,h=2*r/(e-t),f=2*r/(i-n),c=(e+t)/(e-t),d=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===$i)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===xr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=f,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=$i,l=!1){let u=this.elements,h=2/(e-t),f=2/(i-n),c=-(e+t)/(e-t),d=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===$i)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===xr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=f,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};gl.prototype.isMatrix4=!0;var de=gl,ir=new W,an=new de,r0=new W(0,0,0),a0=new W(1,1,1),rs=new W,lo=new W,qi=new W,zf=new de,Bf=new wn,tn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],u=n[5],h=n[9],f=n[2],c=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o0=0,Of=new W,nr=new wn,Fn=new de,co=new W,sa=new W,l0=new W,c0=new wn,Gf=new W(1,0,0),Vf=new W(0,1,0),Hf=new W(0,0,1),Wf={type:"added"},h0={type:"removed"},sr={type:"childadded",child:null},ch={type:"childremoved",child:null},hh=!0,uh=!0,Le=class s extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,e=new tn,i=new wn,n=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new ne}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=hh,this.matrixWorldAutoUpdate=uh,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Gf,t)}rotateY(t){return this.rotateOnAxis(Vf,t)}rotateZ(t){return this.rotateOnAxis(Hf,t)}translateOnAxis(t,e){return Of.copy(t).applyQuaternion(this.quaternion),this.position.add(Of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gf,t)}translateY(t){return this.translateOnAxis(Vf,t)}translateZ(t){return this.translateOnAxis(Hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?co.copy(t):co.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(sa,co,this.up):Fn.lookAt(co,sa,this.up),this.quaternion.setFromRotationMatrix(Fn),n&&(Fn.extractRotation(n.matrixWorld),nr.setFromRotationMatrix(Fn),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wf),sr.child=t,this.dispatchEvent(sr),sr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h0),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wf),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,l0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,c0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let f=l[u];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),u=a(t.textures),h=a(t.images),f=a(t.shapes),c=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),c.length>0&&(i.skeletons=c),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh=t}};Le.DEFAULT_UP=new W(0,1,0);var hi=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},u0={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(u,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],c=h.position.distanceTo(f.position),d=.02,p=.005;u.inputState.pinching&&c>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new hi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},Us={h:0,s:0,l:0};function fh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Se.workingColorSpace){if(t=Qm(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=fh(a,r,t+1/3),this.g=fh(a,r,t),this.b=fh(a,r,t-1/3)}return Se.colorSpaceToWorking(this,n),this}setStyle(t,e=gi){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gi){let i=Yd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gi){return Se.workingToColorSpace(Ri.copy(this),t),Math.round(ge(Ri.r*255,0,255))*65536+Math.round(ge(Ri.g*255,0,255))*256+Math.round(ge(Ri.b*255,0,255))}getHexString(t=gi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Ri.copy(this),e);let i=Ri.r,n=Ri.g,r=Ri.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let f=a-o;switch(u=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=u,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Ri.copy(this),e),t.r=Ri.r,t.g=Ri.g,t.b=Ri.b,t}getStyle(t=gi){Se.workingToColorSpace(Ri.copy(this),t);let e=Ri.r,i=Ri.g,n=Ri.b;return t!==gi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(on),this.setHSL(on.h+t,on.s+e,on.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(on),t.getHSL(Us),on.s===0&&(on.h=Us.h),Us.s===0&&(Us.h=on.h);let i=sh(on.h,Us.h,e),n=sh(on.s,Us.s,e),r=sh(on.l,Us.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ri=new Lt;Lt.NAMES=Yd;var ma=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ga=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hn=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ln=new W,Un=new W,dh=new W,zn=new W,rr=new W,ar=new W,qf=new W,ph=new W,mh=new W,gh=new W,bh=new ke,xh=new ke,vh=new ke,ba=class s{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ln.subVectors(t,e),n.cross(ln);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ln.subVectors(n,e),Un.subVectors(i,e),dh.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(Un),l=ln.dot(dh),u=Un.dot(Un),h=Un.dot(dh),f=a*u-o*o;if(f===0)return r.set(0,0,0),null;let c=1/f,d=(u*l-o*h)*c,p=(a*h-o*l)*c;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return bh.setScalar(0),xh.setScalar(0),vh.setScalar(0),bh.fromBufferAttribute(t,e),xh.fromBufferAttribute(t,i),vh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(bh,r.x),a.addScaledVector(xh,r.y),a.addScaledVector(vh,r.z),a}static isFrontFacing(t,e,i,n){return ln.subVectors(i,e),Un.subVectors(t,e),ln.cross(Un).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),ln.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;rr.subVectors(n,i),ar.subVectors(r,i),ph.subVectors(t,i);let l=rr.dot(ph),u=ar.dot(ph);if(l<=0&&u<=0)return e.copy(i);mh.subVectors(t,n);let h=rr.dot(mh),f=ar.dot(mh);if(h>=0&&f<=h)return e.copy(n);let c=l*f-h*u;if(c<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(rr,a);gh.subVectors(t,r);let d=rr.dot(gh),p=ar.dot(gh);if(p>=0&&d<=p)return e.copy(r);let x=d*u-l*p;if(x<=0&&u>=0&&p<=0)return o=u/(u-p),e.copy(i).addScaledVector(ar,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return qf.subVectors(r,n),o=(f-h)/(f-h+(d-p)),e.copy(n).addScaledVector(qf,o);let m=1/(g+x+c);return a=x*m,o=c*m,e.copy(i).addScaledVector(rr,a).addScaledVector(ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ra),uo.subVectors(this.max,ra),or.subVectors(t.a,ra),lr.subVectors(t.b,ra),cr.subVectors(t.c,ra),!yh(f0,or,lr,cr,uo)))return!1;as.subVectors(lr,or),os.subVectors(cr,lr),zs.subVectors(or,cr);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-zs.z,zs.y,as.z,0,-as.x,os.z,0,-os.x,zs.z,0,-zs.x,-as.y,as.x,0,-os.y,os.x,0,-zs.y,zs.x,0];return yh(e,or,lr,cr,uo)?(fo.crossVectors(as,os),e=[fo.x,fo.y,fo.z],yh(e,or,lr,cr,uo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bn=[new W,new W,new W,new W,new W,new W,new W,new W],cn=new W,ho=new Tn,or=new W,lr=new W,cr=new W,as=new W,os=new W,zs=new W,ra=new W,uo=new W,fo=new W,Bs=new W,f0=[1,0,0,0,1,0,0,0,1];function yh(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Bs.fromArray(s,r);let o=n.x*Math.abs(Bs.x)+n.y*Math.abs(Bs.y)+n.z*Math.abs(Bs.z),l=t.dot(Bs),u=e.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var ri=new W,po=new qt,d0=0,Ve=class extends Sn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vd,this.updateRanges=[],this.gpuType=Vi,this.version=0,this._normalizationScale=t!==void 0?ou(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix3(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):t0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):e0(t,this.array)}};var Sr=class extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var wr=class extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var le=class extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},p0=new Tn,aa=new W,_h=new W,cs=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):p0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(aa,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(_h)),this.expandByPoint(aa.copy(t.center).sub(_h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},m0=0,Zi=new de,Mh=new Le,hr=new W,Xi=new Tn,oa=new Tn,vn=new W,mo=new W,go=new W,Fe=class s extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jm(t)?wr:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zi.makeRotationFromQuaternion(t),this.applyMatrix4(Zi),this}rotateX(t){return Zi.makeRotationX(t),this.applyMatrix4(Zi),this}rotateY(t){return Zi.makeRotationY(t),this.applyMatrix4(Zi),this}rotateZ(t){return Zi.makeRotationZ(t),this.applyMatrix4(Zi),this}translate(t,e,i){return Zi.makeTranslation(t,e,i),this.applyMatrix4(Zi),this}scale(t,e,i){return Zi.makeScale(t,e,i),this.applyMatrix4(Zi),this}lookAt(t){return Mh.lookAt(t),Mh.updateMatrix(),this.applyMatrix4(Mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Xi.setFromBufferAttribute(r),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,Xi.min),go.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Xi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(mo.addVectors(Xi.min,oa.min),go.addVectors(Xi.max,oa.max),Xi.expandByPoint(mo),Xi.expandByPoint(go)):(Xi.expandByPoint(oa.min),Xi.expandByPoint(oa.max))}Xi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)vn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)vn.fromBufferAttribute(o,u),l&&(hr.fromBufferAttribute(t,u),vn.add(hr)),n=Math.max(n,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new W,l[R]=new W;let h=new W,f=new W,c=new W,d=new qt,p=new qt,x=new qt,g=new W,m=new W;function v(R,y,w){u[R]=u[y]=u[w]=1,h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,y),c.fromBufferAttribute(i,w),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,y),x.fromBufferAttribute(r,w),f.sub(h),c.sub(h),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(c,-p.y).multiplyScalar(C),m.copy(c).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(C),o[R].add(g),o[y].add(g),o[w].add(g),l[R].add(m),l[y].add(m),l[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,y=_.length;R<y;++R){let w=_[R],C=w.start,T=w.count;for(let L=C,P=Math.min(t.count,C+T);L<P;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new W,E=new W,A=new W,b=new W;function S(R){A.fromBufferAttribute(n,R),b.copy(A);let y=o[R];M.copy(y),M.sub(A.multiplyScalar(A.dot(y))).normalize(),M.lengthSq()===0&&(Math.abs(b.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(b,M).normalize()),E.crossVectors(b,y);let C=E.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,y=i.count;R<y;++R)u[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,d=i.count;c<d;c++)i.setXYZ(c,0,0,0);let n=new W,r=new W,a=new W,o=new W,l=new W,u=new W,h=new W,f=new W;if(t)for(let c=0,d=t.count;c<d;c+=3){let p=t.getX(c+0),x=t.getX(c+1),g=t.getX(c+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),o.add(h),l.add(h),u.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let c=0,d=e.count;c<d;c+=3)n.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),i.setXYZ(c+0,h.x,h.y,h.z),i.setXYZ(c+1,h.x,h.y,h.z),i.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(o,l){let u=o.array,h=o.itemSize,f=o.normalized,c=new u.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)c[p++]=u[d++]}return new Ve(c,h,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],u=t(l,i);e.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,f=u.length;h<f;h++){let c=u[h],d=t(c,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let f=0,c=u.length;f<c;f++){let d=u[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let u in n){let h=n[u];this.setAttribute(u,h.clone(e))}let r=t.morphAttributes;for(let u in r){let h=[],f=r[u];for(let c=0,d=f.length;c<d;c++)h.push(f[c].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,h=a.length;u<h;u++){let f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sh=new W,g0=new W,b0=new ne,hn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Sh.subVectors(i,e).cross(g0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Sh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||b0.getNormalMatrix(t),n=this.coplanarPoint(Sh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},x0=0,Wn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=za(),this.name="",this.type="Material",this.blending=kr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Ys,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new hn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bo=new W,Xf=new W,xa=class extends Le{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,n=e.length;i<n;i++){let r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,i=0){e=Math.abs(e);let n=this.levels,r;for(r=0;r<n.length&&!(e<n[r].distance);r++);return n.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let n=e.splice(i,1);return this.remove(n[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,n;for(i=1,n=e.length;i<n;i++){let r=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){bo.setFromMatrixPosition(this.matrixWorld);let n=t.ray.origin.distanceTo(bo);this.getObjectForDistance(n).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){bo.setFromMatrixPosition(t.matrixWorld),Xf.setFromMatrixPosition(this.matrixWorld);let i=bo.distanceTo(Xf)/t.zoom;e[0].object.visible=!0;let n,r;for(n=1,r=e.length;n<r;n++){let a=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(a-=a*e[n].hysteresis),i>=a)e[n-1].object.visible=!1,e[n].object.visible=!0;else break}if(this._currentLevel=n-1,this._transitionProgress=0,this.transition===!0&&n<r&&e[n].hysteresis>0){let a=e[n].distance,o=a*(1-Math.min(e[n].hysteresis,1));i>o&&(e[n].object.visible=!0,this._transitionProgress=(i-o)/(a-o),n++)}for(;n<r;n++)e[n].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let i=this.levels;for(let n=0,r=i.length;n<r;n++){let a=i[n];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},On=new W,wh=new W,xo=new W,vo=new W,$o=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){wh.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),vo.copy(this.origin).sub(wh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xo),o=vo.dot(this.direction),l=-vo.dot(xo),u=vo.lengthSq(),h=Math.abs(1-a*a),f,c,d,p;if(h>0)if(f=a*l-o,c=a*o-l,p=r*h,f>=0)if(c>=-p)if(c<=p){let x=1/h;f*=x,c*=x,d=f*(f+a*c+2*o)+c*(a*f+c+2*l)+u}else c=r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+u;else c=-r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+u;else c<=-p?(f=Math.max(0,-(-a*r+o)),c=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+u):c<=p?(f=0,c=Math.min(Math.max(-r,-l),r),d=c*(c+2*l)+u):(f=Math.max(0,-(a*r+o)),c=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+u);else c=a>0?-r:r,f=Math.max(0,-(a*c+o)),d=-f*f+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(wh).addScaledVector(xo,c),d}intersectSphere(t,e){if(t.radius<0)return null;On.subVectors(t.center,this.origin);let i=On.dot(this.direction),n=On.dot(On)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,c=this.origin;return u>=0?(i=(t.min.x-c.x)*u,n=(t.max.x-c.x)*u):(i=(t.max.x-c.x)*u,n=(t.min.x-c.x)*u),h>=0?(r=(t.min.y-c.y)*h,a=(t.max.y-c.y)*h):(r=(t.max.y-c.y)*h,a=(t.min.y-c.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-c.z)*f,l=(t.max.z-c.z)*f):(o=(t.max.z-c.z)*f,l=(t.min.z-c.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,h=o.z,f=t.x-a.x,c=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,_=i.z-a.z,M=Math.abs(l),E=Math.abs(u),A=Math.abs(h),b,S,R,y,w,C,T,L,P,N,I,F;if(M>=E&&M>=A?(R=l,C=f,P=p,F=m,l>=0?(b=u,S=h,y=c,w=d,T=x,L=g,N=v,I=_):(b=h,S=u,y=d,w=c,T=g,L=x,N=_,I=v)):E>=A?(R=u,C=c,P=x,F=v,u>=0?(b=h,S=l,y=d,w=f,T=g,L=p,N=_,I=m):(b=l,S=h,y=f,w=d,T=p,L=g,N=m,I=_)):(R=h,C=d,P=g,F=_,h>=0?(b=l,S=u,y=f,w=c,T=p,L=x,N=m,I=v):(b=u,S=l,y=c,w=f,T=x,L=p,N=v,I=m)),R===0)return null;let z=b/R,q=S/R,it=1/R,st=y-z*C,ut=w-q*C,Y=T-z*P,gt=L-q*P,bt=N-z*F,Mt=I-q*F,rt=bt*gt-Mt*Y,B=st*Mt-ut*bt,$=Y*ut-gt*st;if(n){if(rt<0||B<0||$<0)return null}else if((rt<0||B<0||$<0)&&(rt>0||B>0||$>0))return null;let X=rt+B+$;if(X===0)return null;let V=it*(rt*C+B*P+$*F);return(X>0?V<0:V>0)?null:this.at(V/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yf=new de,Os=new $o,yo=new cs,Kf=new W,_o=new W,Mo=new W,So=new W,jf=new W,Jf=new W,Zf=new W,wo=new qt,To=new qt,Ao=new qt,Th=new ke,Eo=new ke,$f=new W,Ro=new W,se=class extends Le{constructor(t=new Fe,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Eo.setScalar(0);for(let u=0,h=a.length;u<h;u++){let f=l[u];f!==0&&(Th.fromBufferAttribute(a[u],e),o?Eo.addScaledVector(Th,f):Eo.addScaledVector(Th.sub(i),f))}i.add(Eo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(yo.containsPoint(Os.origin)===!1&&(Os.intersectSphere(yo,Kf)===null||Os.origin.distanceToSquared(Kf)>(t.far-t.near)**2))&&(Yf.copy(r).invert(),Os.copy(t.ray).applyMatrix4(Yf),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,c=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=c.length;p<x;p++){let g=c[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,E=_;M<E;M+=3){let A=o.getX(M),b=o.getX(M+1),S=o.getX(M+2);n=Co(this,m,t,i,u,h,f,A,b,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);n=Co(this,a,t,i,u,h,f,v,_,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=c.length;p<x;p++){let g=c[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,E=_;M<E;M+=3){let A=M,b=M+1,S=M+2;n=Co(this,m,t,i,u,h,f,A,b,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,M=g+2;n=Co(this,a,t,i,u,h,f,v,_,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function v0(s,t,e,i,n,r,a,o){let l;if(t.side===Mi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Gi,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(Ro);return u<e.near||u>e.far?null:{distance:u,point:Ro.clone(),object:s}}function Co(s,t,e,i,n,r,a,o,l,u){s.getVertexAttribute("position",o,_o),s.getVertexAttribute("position",l,Mo),s.getVertexAttribute("position",u,So);let h=v0(s,t,e,i,_o,Mo,So,$f);if(h){let f=new W;ba.getBarycoord($f,_o,Mo,So,f),n&&(s.getVertexAttribute("uv",o,wo),s.getVertexAttribute("uv",l,To),s.getVertexAttribute("uv",u,Ao),h.uv=new qt().addScaledVector(wo,f.x).addScaledVector(To,f.y).addScaledVector(Ao,f.z)),r&&(s.getVertexAttribute("uv1",o,wo),s.getVertexAttribute("uv1",l,To),s.getVertexAttribute("uv1",u,Ao),h.uv1=new qt().addScaledVector(wo,f.x).addScaledVector(To,f.y).addScaledVector(Ao,f.z)),a&&(s.getVertexAttribute("normal",o,jf),s.getVertexAttribute("normal",l,Jf),s.getVertexAttribute("normal",u,Zf),h.normal=new W().addScaledVector(jf,f.x).addScaledVector(Jf,f.y).addScaledVector(Zf,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let c={a:o,b:l,c:u,normal:new W,materialIndex:0};ba.getNormal(_o,Mo,So,c.normal),h.face=c,h.barycoord=f}return h}var Vs=class extends Ci{constructor(t=null,e=1,i=1,n,r,a,o,l,u=Ke,h=Ke,f,c){super(null,a,o,l,u,h,n,r,f,c),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class extends Ve{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ur=new de,Qf=new de,Po=[],td=new Tn,y0=new de,la=new se,ca=new cs,Pi=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,y0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ur),td.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ur),ca.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ur),Qf.multiplyMatrices(i,ur),la.matrixWorld=Qf,la.raycast(t,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=r,l.object=this,e.push(l)}Po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(n*this.count),n,this.count,Ml,Vi));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new cs,_0=new qt(.5,.5),Io=new W,hs=class{constructor(t=new hn,e=new hn,i=new hn,n=new hn,r=new hn,a=new hn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$i,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],u=r[3],h=r[4],f=r[5],c=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],M=r[14],E=r[15];if(n[0].setComponents(u-a,d-h,m-p,E-v).normalize(),n[1].setComponents(u+a,d+h,m+p,E+v).normalize(),n[2].setComponents(u+o,d+f,m+x,E+_).normalize(),n[3].setComponents(u-o,d-f,m-x,E-_).normalize(),i)n[4].setComponents(l,c,g,M).normalize(),n[5].setComponents(u-l,d-c,m-g,E-M).normalize();else if(n[4].setComponents(u-l,d-c,m-g,E-M).normalize(),e===$i)n[5].setComponents(u+l,d+c,m+g,E+M).normalize();else if(e===xr)n[5].setComponents(l,c,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=_0.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Io.x=n.normal.x>0?t.max.x:t.min.x,Io.y=n.normal.y>0?t.max.y:t.min.y,Io.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ed=new de,Qo=class s{constructor(){this.coordinateSystem=$i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new hs),i[n].setFromProjectionMatrix(ed,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new hs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var va=class extends Ci{constructor(t=[],e=jn,i,n,r,a,o,l,u,h){super(t,e,i,n,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},un=class extends Ci{constructor(t,e,i,n,r,a,o,l,u){super(t,e,i,n,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qn=class extends Ci{constructor(t,e,i=fn,n,r,a,o=Ke,l=Ke,u,h=Mn,f=1){if(h!==Mn&&h!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:f};super(c,n,r,a,o,l,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends qn{constructor(t,e=fn,i=jn,n,r,a=Ke,o=Ke,l,u=Mn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_a=class extends Ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$e=class s extends Fe{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],f=[],c=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2));function p(x,g,m,v,_,M,E,A,b,S,R){let y=M/b,w=E/S,C=M/2,T=E/2,L=A/2,P=b+1,N=S+1,I=0,F=0,z=new W;for(let q=0;q<N;q++){let it=q*w-T;for(let st=0;st<P;st++){let ut=st*y-C;z[x]=ut*v,z[g]=it*_,z[m]=L,u.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=A>0?1:-1,h.push(z.x,z.y,z.z),f.push(st/b),f.push(1-q/S),I+=1}}for(let q=0;q<S;q++)for(let it=0;it<b;it++){let st=c+it+P*q,ut=c+it+P*(q+1),Y=c+(it+1)+P*(q+1),gt=c+(it+1)+P*q;l.push(st,ut,gt),l.push(ut,Y,gt),F+=6}o.addGroup(d,F,R),d+=F,c+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hs=class s extends Fe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],u=new W,h=new qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,c=3;f<=e;f++,c+=3){let d=i+f/e*n;u.x=t*Math.cos(d),u.y=t*Math.sin(d),a.push(u.x,u.y,u.z),o.push(0,0,1),h.x=(a[c]/t+1)/2,h.y=(a[c+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ee=class s extends Fe{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;n=Math.floor(n),r=Math.floor(r);let h=[],f=[],c=[],d=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(d,2));function v(){let M=new W,E=new W,A=0,b=(e-t)/i;for(let S=0;S<=r;S++){let R=[],y=S/r,w=y*(e-t)+t;for(let C=0;C<=n;C++){let T=C/n,L=T*l+o,P=Math.sin(L),N=Math.cos(L);E.x=w*P,E.y=-y*i+g,E.z=w*N,f.push(E.x,E.y,E.z),M.set(P,b,N).normalize(),c.push(M.x,M.y,M.z),d.push(T,1-y),R.push(p++)}x.push(R)}for(let S=0;S<n;S++)for(let R=0;R<r;R++){let y=x[R][S],w=x[R+1][S],C=x[R+1][S+1],T=x[R][S+1];(t>0||R!==0)&&(h.push(y,w,T),A+=3),(e>0||R!==r-1)&&(h.push(w,C,T),A+=3)}u.addGroup(m,A,0),m+=A}function _(M){let E=p,A=new qt,b=new W,S=0,R=M===!0?t:e,y=M===!0?1:-1;for(let C=1;C<=n;C++)f.push(0,g*y,0),c.push(0,y,0),d.push(.5,.5),p++;let w=p;for(let C=0;C<=n;C++){let L=C/n*l+o,P=Math.cos(L),N=Math.sin(L);b.x=R*N,b.y=g*y,b.z=R*P,f.push(b.x,b.y,b.z),c.push(0,y,0),A.x=P*.5+.5,A.y=N*.5*y+.5,d.push(A.x,A.y),p++}for(let C=0;C<n;C++){let T=E+C,L=w+C;M===!0?h.push(L,L+1,T):h.push(L+1,L,T),S+=3}u.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xn=class s extends Ee{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tl=class s extends Fe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),u(i),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new W,M=new W,E=new W;for(let A=0;A<e.length;A+=3)d(e[A+0],_),d(e[A+1],M),d(e[A+2],E),l(_,M,E,v)}function l(v,_,M,E){let A=E+1,b=[];for(let S=0;S<=A;S++){b[S]=[];let R=v.clone().lerp(M,S/A),y=_.clone().lerp(M,S/A),w=A-S;for(let C=0;C<=w;C++)C===0&&S===A?b[S][C]=R:b[S][C]=R.clone().lerp(y,C/w)}for(let S=0;S<A;S++)for(let R=0;R<2*(A-S)-1;R++){let y=Math.floor(R/2);R%2===0?(c(b[S][y+1]),c(b[S+1][y]),c(b[S][y])):(c(b[S][y+1]),c(b[S+1][y+1]),c(b[S+1][y]))}}function u(v){let _=new W;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let v=new W;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let M=g(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(M,1-E)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],M=a[v+2],E=a[v+4],A=Math.max(_,M,E),b=Math.min(_,M,E);A>.9&&b<.1&&(_<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function c(v){r.push(v.x,v.y,v.z)}function d(v,_){let M=v*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function p(){let v=new W,_=new W,M=new W,E=new W,A=new qt,b=new qt,S=new qt;for(let R=0,y=0;R<r.length;R+=9,y+=6){v.set(r[R+0],r[R+1],r[R+2]),_.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),A.set(a[y+0],a[y+1]),b.set(a[y+2],a[y+3]),S.set(a[y+4],a[y+5]),E.copy(v).add(_).add(M).divideScalar(3);let w=g(E);x(A,y+0,v,w),x(b,y+2,_,w),x(S,y+4,M,w)}}function x(v,_,M,E){E<0&&v.x===1&&(a[_]=v.x-1),M.x===0&&M.z===0&&(a[_]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var el=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,u;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),u=i[n]-a,u<0)o=n+1;else if(u>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],c=i[n+1]-h,d=(a-h)/c;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new qt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,n=[],r=[],a=[],o=new W,l=new de;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new W)}r[0]=new W,a[0]=new W;let u=Number.MAX_VALUE,h=Math.abs(n[0].x),f=Math.abs(n[0].y),c=Math.abs(n[0].z);h<=u&&(u=h,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),c<=u&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ge(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(ge(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function lu(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){n(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,f){let c=(a-r)/u-(o-r)/(u+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;c*=h,d*=h,n(a,o,c,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var id=new W,nd=new W,Ah=new lu,Eh=new lu,Rh=new lu,Tr=class extends el{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new W){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=n[(o-1)%r]:(nd.subVectors(n[0],n[1]).add(n[0]),u=nd);let f=n[o%r],c=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(id.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=id),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ah.initNonuniformCatmullRom(u.x,f.x,c.x,h.x,p,x,g),Eh.initNonuniformCatmullRom(u.y,f.y,c.y,h.y,p,x,g),Rh.initNonuniformCatmullRom(u.z,f.z,c.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(u.x,f.x,c.x,h.x,this.tension),Eh.initCatmullRom(u.y,f.y,c.y,h.y,this.tension),Rh.initCatmullRom(u.z,f.z,c.z,h.z,this.tension));return i.set(Ah.calc(l),Eh.calc(l),Rh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new W().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Ar=class s extends tl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var He=class s extends Fe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),u=o+1,h=l+1,f=t/o,c=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*c-a;for(let _=0;_<u;_++){let M=_*f-r;p.push(M,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let _=v+u*m,M=v+u*(m+1),E=v+1+u*(m+1),A=v+1+u*m;d.push(_,M,A),d.push(M,E,A)}this.setIndex(d),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var En=class s extends Fe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),u=0,h=[],f=new W,c=new W,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],_=m/i,M=a+_*o,E=t*Math.cos(M),A=Math.sqrt(t*t-E*E),b=0;m===0&&a===0?b=.5/e:m===i&&l===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){let R=S/e,y=n+R*r;f.x=-A*Math.cos(y),f.y=E,f.z=A*Math.sin(y),p.push(f.x,f.y,f.z),c.copy(f).normalize(),x.push(c.x,c.y,c.z),g.push(R+b,1-_),v.push(u++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let _=h[m][v+1],M=h[m][v],E=h[m+1][v],A=h[m+1][v+1];(m!==0||a>0)&&d.push(_,M,A),(m!==i-1||l<Math.PI)&&d.push(M,E,A)}this.setIndex(d),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Er=class s extends Fe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],u=[],h=[],f=[],c=new W,d=new W,p=new W;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=n;m++){let v=m/n*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),u.push(d.x,d.y,d.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),p.subVectors(d,c).normalize(),h.push(p.x,p.y,p.z),f.push(m/n),f.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){let m=(n+1)*x+g-1,v=(n+1)*(x-1)+g-1,_=(n+1)*(x-1)+g,M=(n+1)*x+g;l.push(m,v,M),l.push(v,_,M)}this.setIndex(l),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Js(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(sd(n))n.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(sd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ii(s){let t={};for(let e=0;e<s.length;e++){let i=Js(s[e]);for(let n in i)t[n]=i[n]}return t}function sd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function M0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function cu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Zs={clone:Js,merge:Ii},S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=M0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Lt().setHex(n.value);break;case"v2":this.uniforms[i].value=new qt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new W().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ke().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(n.value);break;case"m4":this.uniforms[i].value=new de().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_i=class extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ma=class extends _i{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Oi=class extends Wn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nl=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Lo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var us=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends us{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,o=2*e-i;break;case kh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=t,l=2*i-e;break;case kh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let u=(i-e)*.5,h=this.valueSize;this._weightPrev=u/(e-o),this._weightNext=u/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,h=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),x=p*p,g=x*p,m=-c*g+2*c*x-c*p,v=(1+c)*g+(-1.5-2*c)*x+(-.5+c)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+v*a[u+E]+_*a[l+E]+M*a[f+E];return r}},al=class extends us{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,h=(i-e)/(n-e),f=1-h;for(let c=0;c!==o;++c)r[c]=a[u+c]*f+a[l+c]*h;return r}},ol=class extends us{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ll=class extends us{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(n-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[u+g]*x+a[l+g]*p;return r}let c=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[u+p],g=a[l+p],m=d*c+p*2,v=f[m],_=f[m+1],M=t*c+p*2,E=h[M],A=h[M+1],b=A0(i,e,v,E,n);r[p]=Kd(b,x,_,A,g)}return r}};function Kd(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function T0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function A0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Kd(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=T0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Lo(t.settings)&&(i.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case Yo:e=this.InterpolantFactoryMethodLinear;break;case Fo:e=this.InterpolantFactoryMethodSmooth;break;case Ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Fo;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Lo(this.settings)&&(rd(this.settings.inTangents,t),rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Lo(this.settings)&&(ad(this.settings.inTangents,t),ad(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&$m(n))for(let o=0,l=n.length;o!==l;++o){let u=n[o];if(isNaN(u)){$t("KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Fo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=t[o],h=t[o+1];if(u!==h&&(o!==1||u!==t[0]))if(n)l=!0;else{let f=o*i,c=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[c+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,c=a*i;for(let d=0;d!==i;++d)e[c+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,u=0;u!==i;++u)e[l+u]=e[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Lo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function ad(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=Yo;var fs=class extends Yi{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ha;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}};cl.prototype.ValueTypeName="color";var hl=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}};hl.prototype.ValueTypeName="number";var ul=class extends us{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),u=t*o;for(let h=u+o;u!==h;u+=4)wn.slerpFlat(r,0,a,u-o,a,u,l);return r}},Sa=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Yi{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ha;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}};fl.prototype.ValueTypeName="vector";var zo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(od(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!od(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function od(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var dl=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return u.push(h,f),this},this.removeHandler=function(h){let f=u.indexOf(h);return f!==-1&&u.splice(f,2),this},this.getHandler=function(h){for(let f=0,c=u.length;f<c;f+=2){let d=u[f],p=u[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jd=new dl,Rr=class{constructor(t){this.manager=t!==void 0?t:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=new WeakMap,pl=class extends Rr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=zo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=dr.get(a);f===void 0&&(f=[],dr.set(a,f)),f.push({onLoad:e,onError:n})}return a}let o=vr("img");function l(){h(),e&&e(this);let f=dr.get(this)||[];for(let c=0;c<f.length;c++){let d=f[c];d.onLoad&&d.onLoad(this)}dr.delete(this),r.manager.itemEnd(t)}function u(f){h(),n&&n(f),zo.remove(`image:${t}`);let c=dr.get(this)||[];for(let d=0;d<c.length;d++){let p=c[d];p.onError&&p.onError(f)}dr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ws=class extends Rr{constructor(t){super(t)}load(t,e,i,n){let r=new Ci,a=new pl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Cr=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wa=class extends Cr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ch=new de,ld=new W,cd=new W,Ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(ld),cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,u=n?n.y/r.y:0;t.coordinateSystem===xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),e.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ko=new W,Do=new wn,yn=new W,Aa=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,Do,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Do,yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ko,Do,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Do,yn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},ls=new W,hd=new qt,ud=new qt,bi=class extends Aa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ko*2*Math.atan(Math.tan(nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,hd,ud),e.subVectors(ud,hd)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nh*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/u,n*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dh=class extends Ta{constructor(){super(new bi(90,1,.5,500)),this.isPointLightShadow=!0}},Ea=class extends Cr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Yn=class extends Aa{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nh=class extends Ta{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Nh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qs=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var pr=-90,mr=1,Ir=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new bi(pr,mr,t,e);n.layers=this.layers,this.add(n);let r=new bi(pr,mr,t,e);r.layers=this.layers,this.add(r);let a=new bi(pr,mr,t,e);a.layers=this.layers,this.add(a);let o=new bi(pr,mr,t,e);o.layers=this.layers,this.add(o);let l=new bi(pr,mr,t,e);l.layers=this.layers,this.add(l);let u=new bi(pr,mr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let u of e)this.remove(u);if(t===$i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,c,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ml=class extends bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ra=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=E0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function E0(){this._document.hidden===!1&&this.reset()}var hu="\\[\\]\\.:\\/",R0=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",C0="[^"+hu.replace("\\.","")+"]",P0=/((?:WC+[\/:])*)/.source.replace("WC",uu),I0=/(WCOD+)?/.source.replace("WCOD",C0),L0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),k0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),D0=new RegExp("^"+P0+I0+L0+k0+"$"),N0=["material","materials","bones","map"],No=["__proto__","constructor","prototype"],Fh=class{constructor(t,e,i){let n=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(R0,"")}static parseTrackName(t){let e=D0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);N0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(No.includes(i)||No.includes(e.objectIndex)||No.includes(n)||No.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[n];if(a===void 0){let u=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+u+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Fh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);var bu=class bu{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};bu.prototype.isMatrix2=!0;var Uh=bu;function fu(s,t,e,i){let n=F0(i);switch(e){case tu:return s*t;case Ml:return s*t/n.components*n.byteLength;case Sl:return s*t/n.components*n.byteLength;case gs:return s*t*2/n.components*n.byteLength;case wl:return s*t*2/n.components*n.byteLength;case eu:return s*t*3/n.components*n.byteLength;case dn:return s*t*4/n.components*n.byteLength;case Tl:return s*t*4/n.components*n.byteLength;case Ia:case La:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ka:case Da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:case Cl:return Math.max(s,16)*Math.max(t,8)/4;case Al:case Rl:return Math.max(s,8)*Math.max(t,8)/2;case Pl:case Il:case kl:case Dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Na:case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Zl:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ql:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Fa:case ec:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F0(s){switch(s){case Wi:case Jh:return{byteLength:1,components:1};case Ur:case Zh:case ei:return{byteLength:2,components:1};case yl:case _l:return{byteLength:2,components:4};case fn:case vl:case Vi:return{byteLength:4,components:1};case $h:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bp(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function W0(s){let t=new WeakMap;function e(l,u){let h=l.array,f=l.usage,c=h.byteLength,d=s.createBuffer();s.bindBuffer(u,d),s.bufferData(u,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:c}}function i(l,u,h){let f=u.array,c=u.updateRanges;if(s.bindBuffer(h,l),c.length===0)s.bufferSubData(h,0,f);else{c.sort(n);let d=0;for(let p=1;p<c.length;p++){let x=c[d],g=c[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,c[d]=g)}c.length=d+1;for(let p=0,x=c.length;p<x;p++){let g=c[p];s.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function n(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(s.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,u),h.version=l.version}}return{get:r,remove:a,update:o}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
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
#endif`,$0=`#ifdef USE_AOMAP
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
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ng=`float G_BlinnPhong_Implicit( ) {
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cg=`#ifdef USE_FOG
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
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$g=`#ifdef USE_MAP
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s1=`#if defined( USE_MORPHCOLORS )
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
#endif`,r1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,o1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C1=`float getShadowMask() {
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,L1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,D1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform float backgroundBlurriness;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,Z1=`#if DEPTH_PACKING == 3200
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
}`,$1=`#define DISTANCE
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
}`,Q1=`#define DISTANCE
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
}`,t4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i4=`uniform float scale;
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
}`,n4=`uniform vec3 diffuse;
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
}`,s4=`#include <common>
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
}`,r4=`uniform vec3 diffuse;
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
}`,a4=`#define LAMBERT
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
}`,o4=`#define LAMBERT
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
}`,l4=`#define MATCAP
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
}`,c4=`#define MATCAP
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
}`,h4=`#define NORMAL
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
}`,u4=`#define NORMAL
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
}`,f4=`#define PHONG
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
}`,d4=`#define PHONG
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
}`,p4=`#define STANDARD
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
}`,m4=`#define STANDARD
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
}`,g4=`#define TOON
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
}`,b4=`#define TOON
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
}`,x4=`uniform float size;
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
}`,v4=`uniform vec3 diffuse;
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
}`,y4=`#include <common>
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
}`,_4=`uniform vec3 color;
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
}`,M4=`uniform float rotation;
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
}`,S4=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:q0,alphahash_pars_fragment:X0,alphamap_fragment:Y0,alphamap_pars_fragment:K0,alphatest_fragment:j0,alphatest_pars_fragment:J0,aomap_fragment:Z0,aomap_pars_fragment:$0,batching_pars_vertex:Q0,batching_vertex:tg,begin_vertex:eg,beginnormal_vertex:ig,bsdfs:ng,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:ag,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:fg,color_vertex:dg,common:pg,defaultnormal_vertex:mg,displacementmap_pars_vertex:gg,displacementmap_vertex:bg,emissivemap_fragment:xg,emissivemap_pars_fragment:vg,colorspace_fragment:yg,colorspace_pars_fragment:_g,envmap_fragment:Mg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:wg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Fg,envmap_vertex:Ag,fog_vertex:Eg,fog_pars_vertex:Rg,fog_fragment:Cg,fog_pars_fragment:Pg,gradientmap_pars_fragment:Ig,lightmap_pars_fragment:Lg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Dg,lights_pars_begin:Ng,lights_toon_fragment:Ug,lights_toon_pars_fragment:zg,lights_phong_fragment:Bg,lights_phong_pars_fragment:Og,lights_physical_fragment:Gg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Hg,lights_fragment_maps:Wg,lights_fragment_end:qg,lightprobes_pars_fragment:Xg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:Jg,map_fragment:Zg,map_pars_fragment:$g,map_particle_fragment:Qg,map_particle_pars_fragment:t1,metalnessmap_fragment:e1,metalnessmap_pars_fragment:i1,morphinstance_vertex:n1,morphcolor_vertex:s1,morphnormal_vertex:r1,morphtarget_pars_vertex:a1,morphtarget_vertex:o1,normal_fragment_begin:l1,normal_fragment_maps:c1,normal_pars_fragment:h1,normal_pars_vertex:u1,normal_vertex:f1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:b1,opaque_fragment:x1,packing:v1,premultiplied_alpha_fragment:y1,project_vertex:_1,dithering_fragment:M1,dithering_pars_fragment:S1,roughnessmap_fragment:w1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:E1,shadowmap_vertex:R1,shadowmask_pars_fragment:C1,skinbase_vertex:P1,skinning_pars_vertex:I1,skinning_vertex:L1,skinnormal_vertex:k1,specularmap_fragment:D1,specularmap_pars_fragment:N1,tonemapping_fragment:F1,tonemapping_pars_fragment:U1,transmission_fragment:z1,transmission_pars_fragment:B1,uv_pars_fragment:O1,uv_pars_vertex:G1,uv_vertex:V1,worldpos_vertex:H1,background_vert:W1,background_frag:q1,backgroundCube_vert:X1,backgroundCube_frag:Y1,cube_vert:K1,cube_frag:j1,depth_vert:J1,depth_frag:Z1,distance_vert:$1,distance_frag:Q1,equirect_vert:t4,equirect_frag:e4,linedashed_vert:i4,linedashed_frag:n4,meshbasic_vert:s4,meshbasic_frag:r4,meshlambert_vert:a4,meshlambert_frag:o4,meshmatcap_vert:l4,meshmatcap_frag:c4,meshnormal_vert:h4,meshnormal_frag:u4,meshphong_vert:f4,meshphong_frag:d4,meshphysical_vert:p4,meshphysical_frag:m4,meshtoon_vert:g4,meshtoon_frag:b4,points_vert:x4,points_frag:v4,shadow_vert:y4,shadow_frag:_4,sprite_vert:M4,sprite_frag:S4},Ga=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new va(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new $e(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:Kn});r.uniforms.tEquirect.value=e;let a=new se(n,r),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=ui),new Ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},rc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new se(new $e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===jn||t.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ac(s,t,e){return new Ga(s,{minFilter:Jn,generateMipmaps:t,type:ei,colorSpace:ua,depthBuffer:e})}function Or(s,t,e){return new Te({name:s,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Mi,blending:Kn,depthTest:!1,depthWrite:!1})}function Jd(s){return Or(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zd(s){return Or(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w4=256,$d=256,T4=512,yu=class{constructor(t){this._cubeMapGenerator=new rc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(ic(6/r),16),w4),o=Math.min(2*a,$d),l=2/o,u=2/a,h=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ac(a,!1,!1),i.texture.minFilter=ui);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A4());let c=this._blurMaterial.uniforms;return c.envMap.value=f.texture,c.falloff.value=-.5/(h*h),c.level.value=Math.log2(f.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===jn||t.mapping===ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ic(n),$d),T4);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A4(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Pn={basic:{uniforms:Ii([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Ii([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Ii([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Ii([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Ii([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Ii([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Ii([Nt.points,Nt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Ii([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Ii([Nt.common,Nt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Ii([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Ii([Nt.sprite,Nt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Ii([Nt.common,Nt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Ii([Nt.lights,Nt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Pn.physical={uniforms:Ii([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var nc={r:0,b:0,g:0},E4=new de,xp=new ne;xp.set(-1,0,0,0,1,0,0,0,1);function R4(s,t,e,i,n,r){let a=new Lt(0),o=n===!0?0:1,l,u,h=null,f=0,c=null,d=new WeakMap,p=null;function x(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let b=A.mapping;(b===jn||b===ms||b===Ca||b===Pa)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(E):A=t.get(A)}return A}function g(E){let A=E.background,b=d.get(E);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(E,b));let S=E.backgroundBlurriness;if(b.texture!==A||b.version!==A.pmremVersion||b.blurriness!==S){let R=A.image;if(!(R&&(A.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new yu(s)),b.renderTarget=p.fromTexture(A,S,b.renderTarget),b.texture!==A&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),A.addEventListener("dispose",b.onTextureDispose),b.texture=A),b.version=A.pmremVersion,b.blurriness=S}return b.renderTarget.texture}function m(E){let A=!1,b=x(E);b===null?_(a,o):b&&b.isColor&&(_(b,1),A=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,A){let b=x(A);b&&b.isCubeTexture?(u===void 0&&(u=new se(new $e(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Js(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,R,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=b,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(E4.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(xp),u.material.toneMapped=Se.getTransfer(b.colorSpace)!==Ie,(h!==b||f!==b.version||c!==s.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,c=s.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new se(new He(2,2),new Te({name:"BackgroundMaterial",uniforms:Js(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Se.getTransfer(b.colorSpace)!==Ie,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||c!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,c=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function _(E,A){E.getRGB(nc,cu(s)),e.buffers.color.setClear(nc.r,nc.g,nc.b,A,r)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),o=A,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,_(a,o)},render:m,addToRenderList:v,dispose:M}}function C4(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=c(null),r=n,a=!1;function o(w,C,T,L,P){let N=!1,I=f(w,L,T,C);r!==I&&(r=I,u(r.object)),N=d(w,L,T,P),N&&p(w,L,T,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,M(w,C,T,L),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return s.createVertexArray()}function u(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function f(w,C,T,L){let P=L.wireframe===!0,N=i[C.id];N===void 0&&(N={},i[C.id]=N);let I=w.isInstancedMesh===!0?w.id:0,F=N[I];F===void 0&&(F={},N[I]=F);let z=F[T.id];z===void 0&&(z={},F[T.id]=z);let q=z[P];return q===void 0&&(q=c(l()),z[P]=q),q}function c(w){let C=[],T=[],L=[];for(let P=0;P<e;P++)C[P]=0,T[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:T,attributeDivisors:L,object:w,attributes:{},index:null}}function d(w,C,T,L){let P=r.attributes,N=C.attributes,I=0,F=T.getAttributes();for(let z in F)if(F[z].location>=0){let it=P[z],st=N[z];if(st===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(st=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(st=w.instanceColor)),it===void 0||it.attribute!==st||st&&it.data!==st.data)return!0;I++}return r.attributesNum!==I||r.index!==L}function p(w,C,T,L){let P={},N=C.attributes,I=0,F=T.getAttributes();for(let z in F)if(F[z].location>=0){let it=N[z];it===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(it=w.instanceColor));let st={};st.attribute=it,it&&it.data&&(st.data=it.data),P[z]=st,I++}r.attributes=P,r.attributesNum=I,r.index=L}function x(){let w=r.newAttributes;for(let C=0,T=w.length;C<T;C++)w[C]=0}function g(w){m(w,0)}function m(w,C){let T=r.newAttributes,L=r.enabledAttributes,P=r.attributeDivisors;T[w]=1,L[w]===0&&(s.enableVertexAttribArray(w),L[w]=1),P[w]!==C&&(s.vertexAttribDivisor(w,C),P[w]=C)}function v(){let w=r.newAttributes,C=r.enabledAttributes;for(let T=0,L=C.length;T<L;T++)C[T]!==w[T]&&(s.disableVertexAttribArray(T),C[T]=0)}function _(w,C,T,L,P,N,I){I===!0?s.vertexAttribIPointer(w,C,T,P,N):s.vertexAttribPointer(w,C,T,L,P,N)}function M(w,C,T,L){x();let P=L.attributes,N=T.getAttributes(),I=C.defaultAttributeValues;for(let F in N){let z=N[F];if(z.location>=0){let q=P[F];if(q===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),q!==void 0){let it=q.normalized,st=q.itemSize,ut=t.get(q);if(ut===void 0)continue;let Y=ut.buffer,gt=ut.type,bt=ut.bytesPerElement,Mt=gt===s.INT||gt===s.UNSIGNED_INT||q.gpuType===vl;if(q.isInterleavedBufferAttribute){let rt=q.data,B=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,$=q.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let X=0;X<z.locationSize;X++)m(z.location+X,rt.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let X=0;X<z.locationSize;X++)g(z.location+X);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let X=0;X<z.locationSize;X++)_(z.location+X,st/z.locationSize,gt,it,B*bt,($+st/z.locationSize*X)*bt,Mt)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<z.locationSize;rt++)m(z.location+rt,q.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let rt=0;rt<z.locationSize;rt++)g(z.location+rt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let rt=0;rt<z.locationSize;rt++)_(z.location+rt,st/z.locationSize,gt,it,st*bt,st/z.locationSize*rt*bt,Mt)}}else if(I!==void 0){let it=I[F];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(z.location,it);break;case 3:s.vertexAttrib3fv(z.location,it);break;case 4:s.vertexAttrib4fv(z.location,it);break;default:s.vertexAttrib1fv(z.location,it)}}}}v()}function E(){R();for(let w in i){let C=i[w];for(let T in C){let L=C[T];for(let P in L){let N=L[P];for(let I in N)h(N[I].object),delete N[I];delete L[P]}}delete i[w]}}function A(w){if(i[w.id]===void 0)return;let C=i[w.id];for(let T in C){let L=C[T];for(let P in L){let N=L[P];for(let I in N)h(N[I].object),delete N[I];delete L[P]}}delete i[w.id]}function b(w){for(let C in i){let T=i[C];for(let L in T){let P=T[L];if(P[w.id]===void 0)continue;let N=P[w.id];for(let I in N)h(N[I].object),delete N[I];delete P[w.id]}}}function S(w){for(let C in i){let T=i[C],L=w.isInstancedMesh===!0?w.id:0,P=T[L];if(P!==void 0){for(let N in P){let I=P[N];for(let F in I)h(I[F].object),delete I[F];delete P[N]}delete T[L],Object.keys(T).length===0&&delete i[C]}}}function R(){y(),a=!0,r!==n&&(r=n,u(r.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function P4(s,t,e){let i;function n(l){i=l}function r(l,u){s.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,h){h!==0&&(s.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let c=0;for(let d=0;d<h;d++)c+=u[d];e.update(c,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I4(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(b){return!(b!==dn&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Wi&&b!==Vi&&!S&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",h=l(u);h!==u&&(Qt("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:E,samples:A}}function L4(s){let t=this,e=null,i=0,n=!1,r=!1,a=new hn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let d=f.length!==0||c||i!==0||n;return n=c,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=h(f,c,0)},this.setState=function(f,c,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=s.get(f);if(!n||p===null||p.length===0||r&&!g)r?h(null):u();else{let v=r?0:i,_=v*4,M=m.clippingState||null;l.value=M,M=h(p,c,_,d);for(let E=0;E!==_;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,c,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=c.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=d;_!==x;++_,M+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Qd=256,k4=3,D4=20,vp=256,yp=16,N4=3,F4=new W,U4=new Lt,Br=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=F4}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,c=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(U4));let g=new Ir(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=c,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qd,ic(t))}_fromTexture(t,e){t.mapping===jn||t.mapping===ms?this._setSize(t.image.length===0?Qd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ac(t,!1,!1),i=Math.log2(t)-k4;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z4(),this._integrationMaterial=B4());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yp);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-N4)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=O4());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function z4(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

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
	`)}function B4(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function O4(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D4}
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
	`)}function G4(s){let t=new WeakMap,e=new WeakMap,i=null;function n(c,d=!1){return c==null?null:d?a(c):r(c)}function r(c){if(c&&c.isTexture){let d=c.mapping;if(d===Ca||d===Pa)if(t.has(c)){let p=t.get(c).texture;return o(p,c.mapping)}else{let p=c.image;if(p&&p.height>0){let x=new Ga(p.height);return x.fromEquirectangularTexture(s,c),t.set(c,x),c.addEventListener("dispose",u),o(x.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let d=c.mapping,p=d===Ca||d===Pa,x=d===jn||d===ms;if(p||x){let g=e.get(c),m=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return i===null&&(i=new Br(s)),g=p?i.fromEquirectangular(c,g):i.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),g.texture;if(g!==void 0)return g.texture;{let v=c.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Br(s)),g=p?i.fromEquirectangular(c):i.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),c.addEventListener("dispose",h),g.texture):null}}}return c}function o(c,d){return d===Ca?c.mapping=jn:d===Pa&&(c.mapping=ms),c}function l(c){let d=0,p=6;for(let x=0;x<p;x++)c[x]!==void 0&&d++;return d===p}function u(c){let d=c.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(c){let d=c.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function V4(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Qi("WebGLRenderer: "+i+" extension not supported."),n}}}function H4(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function u(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,_=g.count>=65535?wr:Sr,M=new _(Math.ceil(v/3)*6,1),E=M.array;if(x!==null){let b=x.array;m=x.version;for(let S=0,R=0;S<v;S+=3){let y=b[S+0],w=b[S+1],C=b[S+2];E[R++]=y,E[R++]=w,E[R++]=w,E[R++]=C,E[R++]=C,E[R++]=y}}else{m=g.version;for(let b=0,S=0;b<v;b+=3){let R=b+0,y=b+1,w=b+2;E[S++]=R,E[S++]=y,E[S++]=y,E[S++]=w,E[S++]=w,E[S++]=R}}M.version=m;let A=r.get(p);A&&t.remove(A),r.set(p,M)}function c(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:u,update:h,getWireframeAttribute:c,dispose:d}}function W4(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,c){s.drawElements(i,c,r,f*a),e.update(c,i,1)}function u(f,c,d){d!==0&&(s.drawElementsInstanced(i,c,r,f*a,d),e.update(c,i,d))}function h(f,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=c[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function q4(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function X4(s,t,e){let i=new WeakMap,n=new ke;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,c=i.get(o);if(c===void 0||c.count!==f){let R=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",R)};c!==void 0&&c.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let M=o.attributes.position.count*_,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*E*4*f),b=new da(A,M,E,f);b.type=Vi,b.needsUpdate=!0;let S=_*4;for(let y=0;y<f;y++){let w=g[y],C=m[y],T=v[y],L=M*E*4*y;for(let P=0;P<w.count;P++){let N=P*S;d===!0&&(n.fromBufferAttribute(w,P),A[L+N+0]=n.x,A[L+N+1]=n.y,A[L+N+2]=n.z,A[L+N+3]=0),p===!0&&(n.fromBufferAttribute(C,P),A[L+N+4]=n.x,A[L+N+5]=n.y,A[L+N+6]=n.z,A[L+N+7]=0),x===!0&&(n.fromBufferAttribute(T,P),A[L+N+8]=n.x,A[L+N+9]=n.y,A[L+N+10]=n.z,A[L+N+11]=T.itemSize===4?n.w:1)}}c={count:f,texture:b,size:new qt(M,E)},i.set(o,c),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<u.length;x++)d+=u[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",u)}l.getUniforms().setValue(s,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",c.size)}return{update:r}}function Y4(s,t,e,i,n){let r=new WeakMap;function a(u){let h=n.render.frame,f=u.geometry,c=t.get(u,f);if(r.get(c)!==h&&(t.update(c),r.set(c,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==h&&(e.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return c}function o(){r=new WeakMap}function l(u){let h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var K4={[Vh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Wh]:"CINEON_TONE_MAPPING",[Fr]:"ACES_FILMIC_TONE_MAPPING",[Xh]:"AGX_TONE_MAPPING",[Yh]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function j4(s,t,e,i,n,r){let a=new je(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,h=new Fe;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let f=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new se(h,f),d=new Yn(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,_=[],M=!1,E=performance.now();this.setSize=function(A,b){a.setSize(A,b),o!==null&&o.setSize(A,b),l!==null&&l.setSize(A,b);for(let S=0;S<_.length;S++){let R=_[S];R.setSize&&R.setSize(A,b)}},this.setEffects=function(A){_=A,M=_.length>0&&_[0].isRenderPass===!0;let b=a.width,S=a.height;_.length>0&&o===null&&(o=new je(b,S,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new je(b,S,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&_.some(y=>y.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&u===null&&(u=new qn(b,S),r===!0&&(u.format=Rn,u.type=Ks)),a.dispose(),a.depthTexture=R?u:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let y=0;y<_.length;y++){let w=_[y];w.setSize&&w.setSize(b,S),R&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(u)}},this.begin=function(A,b){if(g||A.toneMapping===Ki&&_.length===0)return!1;if(v=b,b!==null){let S=b.width,R=b.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return M===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Ki,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=m,g=!0;let b=performance.now(),S=(b-E)/1e3;E=b;let R=a,y=o;for(let w=0;w<_.length;w++){let C=_[w];C.enabled!==!1&&(C.render(A,y,R,S),C.needsSwap!==!1&&(R=y,y=y===o?l:o))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,f.defines={},Se.getTransfer(p)===Ie&&(f.defines.SRGB_TRANSFER="");let w=K4[x];w&&(f.defines[w]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(v),A.render(c,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h.dispose(),f.dispose()}}var _p=new Ci,Mp=new qn(1,1),Sp=new ya(1),wp=new da,Tp=new Zo,Ap=new va,tp=[],ep=[],ip=new Float32Array(16),np=new Float32Array(9),sp=new Float32Array(4);function Gr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=tp[n];if(r===void 0&&(r=new Float32Array(n),tp[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function fi(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function di(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function oc(s,t){let e=ep[t];e===void 0&&(e=new Int32Array(t),ep[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function J4(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Z4(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;s.uniform2fv(this.addr,t),di(e,t)}}function $4(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fi(e,t))return;s.uniform3fv(this.addr,t),di(e,t)}}function Q4(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;s.uniform4fv(this.addr,t),di(e,t)}}function tb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;sp.set(i),s.uniformMatrix2fv(this.addr,!1,sp),di(e,i)}}function eb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;np.set(i),s.uniformMatrix3fv(this.addr,!1,np),di(e,i)}}function ib(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;ip.set(i),s.uniformMatrix4fv(this.addr,!1,ip),di(e,i)}}function nb(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;s.uniform2iv(this.addr,t),di(e,t)}}function rb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;s.uniform3iv(this.addr,t),di(e,t)}}function ab(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;s.uniform4iv(this.addr,t),di(e,t)}}function ob(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function lb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;s.uniform2uiv(this.addr,t),di(e,t)}}function cb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;s.uniform3uiv(this.addr,t),di(e,t)}}function hb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;s.uniform4uiv(this.addr,t),di(e,t)}}function lc(s){return s.version===0&&(s.compareFunction=su,s.needsUpdate=!0),s}function ub(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=lc(Mp):r=_p,e.setTexture2D(t||r,n)}function fb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Tp,n)}function db(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=lc(Sp):r=Ap,e.setTextureCube(t||r,n)}function pb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||wp,n)}function mb(s){switch(s){case 5126:return J4;case 35664:return Z4;case 35665:return $4;case 35666:return Q4;case 35674:return tb;case 35675:return eb;case 35676:return ib;case 5124:case 35670:return nb;case 35667:case 35671:return sb;case 35668:case 35672:return rb;case 35669:case 35673:return ab;case 5125:return ob;case 36294:return lb;case 36295:return cb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return fb;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return pb}}function gb(s,t){s.uniform1fv(this.addr,t)}function bb(s,t){let e=Gr(t,this.size,2);s.uniform2fv(this.addr,e)}function xb(s,t){let e=Gr(t,this.size,3);s.uniform3fv(this.addr,e)}function vb(s,t){let e=Gr(t,this.size,4);s.uniform4fv(this.addr,e)}function yb(s,t){let e=Gr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _b(s,t){let e=Gr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Mb(s,t){let e=Gr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Sb(s,t){s.uniform1iv(this.addr,t)}function wb(s,t){s.uniform2iv(this.addr,t)}function Tb(s,t){s.uniform3iv(this.addr,t)}function Ab(s,t){s.uniform4iv(this.addr,t)}function Eb(s,t){s.uniform1uiv(this.addr,t)}function Rb(s,t){s.uniform2uiv(this.addr,t)}function Cb(s,t){s.uniform3uiv(this.addr,t)}function Pb(s,t){s.uniform4uiv(this.addr,t)}function Ib(s,t,e){let i=this.cache,n=t.length,r=oc(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=lc(Mp):a=_p;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Lb(s,t,e){let i=this.cache,n=t.length,r=oc(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Tp,r[a])}function kb(s,t,e){let i=this.cache,n=t.length,r=oc(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=lc(Sp):a=Ap;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Db(s,t,e){let i=this.cache,n=t.length,r=oc(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||wp,r[a])}function Nb(s){switch(s){case 5126:return gb;case 35664:return bb;case 35665:return xb;case 35666:return vb;case 35674:return yb;case 35675:return _b;case 35676:return Mb;case 5124:case 35670:return Sb;case 35667:case 35671:return wb;case 35668:case 35672:return Tb;case 35669:case 35673:return Ab;case 5125:return Eb;case 36294:return Rb;case 36295:return Cb;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return kb;case 36289:case 36303:case 36311:case 36292:return Db}}var _u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mb(e.type)}},Mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nb(e.type)}},Su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},xu=/(\w+)(\])?(\[|\.)?/g;function rp(s,t){s.seq.push(t),s.map[t.id]=t}function Fb(s,t,e){let i=s.name,n=i.length;for(xu.lastIndex=0;;){let r=xu.exec(i),a=xu.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===n){rp(e,u===void 0?new _u(o,s,t):new Mu(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Su(o),rp(e,f)),e=f}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Fb(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ap(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Ub=37297,zb=0;function Bb(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var op=new ne;function Ob(s){Se._getMatrix(op,Se.workingColorSpace,s);let t=`mat3( ${op.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(s)){case fa:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function lp(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Bb(s.getShaderSource(t),o)}else return r}function Gb(s,t){let e=Ob(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vb={[Vh]:"Linear",[Hh]:"Reinhard",[Wh]:"Cineon",[Fr]:"ACESFilmic",[Xh]:"AgX",[Yh]:"Neutral",[qh]:"Custom"};function Hb(s,t){let e=Vb[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sc=new W;function Wb(){Se.getLuminanceCoefficients(sc);let s=sc.x.toFixed(4),t=sc.y.toFixed(4),e=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function Xb(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yb(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Oa(s){return s!==""}function cp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(s){return s.replace(Kb,jb)}function jb(s,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wu(e)}var Jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(s){return s.replace(Jb,Zb)}function Zb(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function fp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var $b={[ps]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function Qb(s){return $b[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t9={[ms]:"ENVMAP_MODE_REFRACTION"};function e9(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":t9[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i9={[bl]:"ENVMAP_BLENDING_MULTIPLY",[Id]:"ENVMAP_BLENDING_MIX",[Ld]:"ENVMAP_BLENDING_ADD"};function n9(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":i9[s.combine]||"ENVMAP_BLENDING_NONE"}function s9(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qb(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e9(e),f=n9(e),c=qb(e),d=Xb(r),p=n.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(x=[fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?pe.tonemapping_pars_fragment:"",e.toneMapping!==Ki?Hb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Gb("linearToOutputTexel",e.outputColorSpace),Wb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=wu(a),a=cp(a,e),a=hp(a,e),o=wu(o),o=cp(o,e),o=hp(o,e),a=up(a),o=up(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,_=m+g+o,M=ap(n,n.VERTEX_SHADER,v),E=ap(n,n.FRAGMENT_SHADER,_);n.attachShader(p,M),n.attachShader(p,E),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function A(y){if(s.debug.checkShaderErrors){let w=n.getProgramInfoLog(p)||"",C=n.getShaderInfoLog(M)||"",T=n.getShaderInfoLog(E)||"",L=w.trim(),P=C.trim(),N=T.trim(),I=!0,F=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(I=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,E);else{let z=lp(n,M,"vertex"),q=lp(n,E,"fragment");$t("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+L+`
`+z+`
`+q)}else L!==""?Qt("WebGLProgram: Program Info Log:",L):(P===""||N==="")&&(F=!1);F&&(y.diagnostics={runnable:I,programLog:L,vertexShader:{log:P,prefix:x},fragmentShader:{log:N,prefix:g}})}n.deleteShader(M),n.deleteShader(E),b=new zr(n,p),S=Yb(n,p)}let b;this.getUniforms=function(){return b===void 0&&A(this),b};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(p,Ub)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var r9=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Au(t),e.set(t,i)),i}},Au=class{constructor(t){this.id=r9++,this.code=t,this.usedTimes=0}};function a9(s){return s===gs||s===Na||s===Fa}function o9(s,t,e,i,n,r){let a=new pa,o=new Tu,l=new Set,u=[],h=new Map,f=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,S,R,y,w,C){let T=y.fog,L=w.geometry,P=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?y.environment:null,N=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,I=t.get(b.envMap||P,N),F=c[b.type],z=i.precision;b.precision!==null&&(z=i.getMaxPrecision(b.precision),z!==b.precision&&Qt("WebGLProgram.getParameters:",b.precision,"not supported, using",z,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,it=q!==void 0?q.length:0,st=0;L.morphAttributes.position!==void 0&&(st=1),L.morphAttributes.normal!==void 0&&(st=2),L.morphAttributes.color!==void 0&&(st=3);let ut,Y,gt,bt;if(F){let Dt=Pn[F];ut=Dt.vertexShader,Y=Dt.fragmentShader}else{ut=b.vertexShader,Y=b.fragmentShader;let Dt=o.getVertexShaderStage(b),fe=o.getFragmentShaderStage(b);o.update(b,Dt,fe),gt=Dt.id,bt=fe.id}let Mt=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),B=w.isInstancedMesh===!0,$=w.isBatchedMesh===!0,X=!!b.map,V=!!b.matcap,nt=!!I,lt=nt&&I.isPMREMTexture===!0,ft=!!b.aoMap,tt=!!b.lightMap,j=!!b.bumpMap&&b.wireframe===!1,ot=!!b.normalMap,At=!!b.displacementMap,zt=!!b.emissiveMap,Gt=!!b.metalnessMap,jt=!!b.roughnessMap,ie=b.anisotropy>0,G=b.clearcoat>0,ye=b.diffuseRoughness>0,oe=b.dispersion>0,ue=b.retroreflectivity>0,wt=b.iridescence>0,Oe=b.sheen>0,Wt=b.transmission>0,re=ie&&!!b.anisotropyMap,U=G&&!!b.clearcoatMap,k=G&&!!b.clearcoatNormalMap,J=G&&!!b.clearcoatRoughnessMap,vt=ye&&!!b.diffuseRoughnessMap,dt=wt&&!!b.iridescenceMap,Tt=wt&&!!b.iridescenceThicknessMap,Rt=Oe&&!!b.sheenColorMap,ct=Oe&&!!b.sheenRoughnessMap,ht=!!b.specularMap,Et=!!b.specularColorMap,Ot=!!b.specularIntensityMap,O=Wt&&!!b.transmissionMap,at=Wt&&!!b.thicknessMap,yt=!!b.gradientMap,St=!!b.alphaMap,It=b.alphaTest>0,kt=!!b.alphaHash,Zt=!!b.extensions,_t=Ki;b.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(_t=s.toneMapping);let he=lt?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Yt={shaderID:F,shaderType:b.type,shaderName:b.name,vertexShader:ut,fragmentShader:Y,defines:b.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:z,batching:$,batchingColor:$&&w._colorsTexture!==null,instancing:B,instancingColor:B&&w.instanceColor!==null,instancingMorph:B&&w.morphTexture!==null,outputColorSpace:Mt===null?s.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:X,matcap:V,envMap:nt,envMapMode:nt&&I.mapping,envMapPMREM:lt,envMapMaxLod:lt?he.length-1:null,envMapSize:lt?he[0].width:null,aoMap:ft,lightMap:tt,bumpMap:j,normalMap:ot,displacementMap:At,emissiveMap:zt,normalMapObjectSpace:ot&&b.normalMapType===Nd,normalMapTangentSpace:ot&&b.normalMapType===Ua,packedNormalMap:ot&&b.normalMapType===Ua&&a9(b.normalMap.format),metalnessMap:Gt,roughnessMap:jt,anisotropy:ie,anisotropyMap:re,clearcoat:G,clearcoatMap:U,clearcoatNormalMap:k,clearcoatRoughnessMap:J,diffuseRoughness:ye,diffuseRoughnessMap:vt,dispersion:oe,retroreflection:ue,iridescence:wt,iridescenceMap:dt,iridescenceThicknessMap:Tt,sheen:Oe,sheenColorMap:Rt,sheenRoughnessMap:ct,specularMap:ht,specularColorMap:Et,specularIntensityMap:Ot,transmission:Wt,transmissionMap:O,thicknessMap:at,gradientMap:yt,opaque:b.transparent===!1&&b.blending===kr&&b.alphaToCoverage===!1,alphaMap:St,alphaTest:It,alphaHash:kt,combine:b.combine,mapUv:X&&d(b.map.channel),aoMapUv:ft&&d(b.aoMap.channel),lightMapUv:tt&&d(b.lightMap.channel),bumpMapUv:j&&d(b.bumpMap.channel),normalMapUv:ot&&d(b.normalMap.channel),displacementMapUv:At&&d(b.displacementMap.channel),emissiveMapUv:zt&&d(b.emissiveMap.channel),metalnessMapUv:Gt&&d(b.metalnessMap.channel),roughnessMapUv:jt&&d(b.roughnessMap.channel),anisotropyMapUv:re&&d(b.anisotropyMap.channel),clearcoatMapUv:U&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:k&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:ct&&d(b.sheenRoughnessMap.channel),specularMapUv:ht&&d(b.specularMap.channel),specularColorMapUv:Et&&d(b.specularColorMap.channel),specularIntensityMapUv:Ot&&d(b.specularIntensityMap.channel),transmissionMapUv:O&&d(b.transmissionMap.channel),thicknessMapUv:at&&d(b.thicknessMap.channel),alphaMapUv:St&&d(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ot||ie),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!L.attributes.uv&&(X||St),fog:!!T,useFog:b.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&ot===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:st,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,decodeVideoTexture:X&&b.map.isVideoTexture===!0&&Se.getTransfer(b.map.colorSpace)===Ie,decodeVideoTextureEmissive:zt&&b.emissiveMap.isVideoTexture===!0&&Se.getTransfer(b.emissiveMap.colorSpace)===Ie,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_e,flipSided:b.side===Mi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Zt&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&b.extensions.multiDraw===!0||$)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(S,b),m(S,b)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function m(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let S=c[b.type],R;if(S){let y=Pn[S];R=Zs.clone(y.uniforms)}else R=b.uniforms;return R}function _(b,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new s9(s,S,b,n),u.push(R),h.set(S,R)),R}function M(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),h.delete(b.cacheKey),b.destroy()}}function E(b){o.remove(b)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:A}}function l9(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function c9(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function dp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function pp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(c){let d=0;return c.isInstancedMesh&&(d+=2),c.isSkinnedMesh&&(d+=1),d}function o(c,d,p,x,g,m){let v=s[t];return v===void 0?(v={id:c.id,object:c,geometry:d,material:p,materialVariant:a(c),groupOrder:x,renderOrder:c.renderOrder,z:g,group:m},s[t]=v):(v.id=c.id,v.object=c,v.geometry=d,v.material=p,v.materialVariant=a(c),v.groupOrder=x,v.renderOrder=c.renderOrder,v.z=g,v.group=m),t++,v}function l(c,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let _=o(c,d,p,x,g,m);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):e.push(_)}function u(c,d,p,x,g,m){let v=o(c,d,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function h(c,d){e.length>1&&e.sort(c||c9),i.length>1&&i.sort(d||dp),n.length>1&&n.sort(d||dp)}function f(){for(let c=t,d=s.length;c<d;c++){let p=s[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:u,finish:f,sort:h}}function h9(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new pp,s.set(i,[a])):n>=r.length?(a=new pp,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function u9(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Lt};break;case"SpotLight":e={position:new W,direction:new W,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=e,e}}}function f9(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var d9=0;function p9(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function m9(s){let t=new u9,e=f9(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new W,r=new de,a=new de;function o(u){let h=0,f=0,c=0,d=0,p=0,x=0,g=0,m=0,v=0,_=0,M=0,E=0,A=0,b=0,S=0,R=0;u.sort(p9);for(let w=0,C=u.length;w<C;w++){let T=u[w],L=T.color,P=T.intensity,N=T.distance,I=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===gs?I=T.shadow.map.texture:I=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=L.r*P,f+=L.g*P,c+=L.b*P;else if(T.isSunLight){let F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let z=T.shadow,q=e.get(T);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=I;let it=z.getViewportCount();for(let st=0;st<it;st++)i.sunShadowMatrix[x+st]=z.getMatrix(st),i.sunShadowCascade[x+st]=z._cascadeData[st];x+=it,p++}i.sun[d]=F,d++}else if(T.isDirectionalLight){let F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let z=T.shadow,q=e.get(T);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=I,i.directionalShadowMatrix[g]=T.shadow.matrix,E++}i.directional[g]=F,g++}else if(T.isSpotLight){let F=t.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(L).multiplyScalar(P),F.distance=N,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,i.spot[v]=F;let z=T.shadow;if(T.map&&(i.spotLightMap[S]=T.map,S++,z.updateMatrices(T),T.castShadow&&R++),i.spotLightMatrix[v]=z.matrix,T.castShadow){let q=e.get(T);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=I,b++}v++}else if(T.isRectAreaLight){let F=t.get(T);F.color.copy(L).multiplyScalar(P),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),i.rectArea[_]=F,_++}else if(T.isPointLight){let F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){let z=T.shadow,q=e.get(T);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=T.shadow.matrix,A++}i.point[m]=F,m++}else if(T.isHemisphereLight){let F=t.get(T);F.skyColor.copy(T.color).multiplyScalar(P),F.groundColor.copy(T.groundColor).multiplyScalar(P),i.hemi[M]=F,M++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=c;let y=i.hash;(y.sunLength!==d||y.directionalLength!==g||y.pointLength!==m||y.spotLength!==v||y.rectAreaLength!==_||y.hemiLength!==M||y.numSunShadows!==p||y.numDirectionalShadows!==E||y.numPointShadows!==A||y.numSpotShadows!==b||y.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=_,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,y.sunLength=d,y.directionalLength=g,y.pointLength=m,y.spotLength=v,y.rectAreaLength=_,y.hemiLength=M,y.numSunShadows=p,y.numDirectionalShadows=E,y.numPointShadows=A,y.numSpotShadows=b,y.numSpotMaps=S,i.version=d9++)}function l(u,h){let f=0,c=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,_=u.length;v<_;v++){let M=u[v];if(M.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let E=i.directional[c];E.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),c++}else if(M.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function mp(s){let t=new m9(s),e=[],i=[],n=[];function r(f){h.camera=f,e.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function u(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function g9(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new mp(s),t.set(n,[o])):r>=a.length?(o=new mp(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var b9=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x9=`uniform sampler2D shadow_pass;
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
}`,v9=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],y9=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],gp=new de,Ba=new W,vu=new W;function _9(s,t,e){let i=new hs,n=new qt,r=new qt,a=new ke,o=new nl,l=new sl,u={},h=e.maxTextureSize,f={[Gi]:Mi,[Mi]:Gi,[_e]:_e},c=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:b9,fragmentShader:x9}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(p,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let m=this.type;this.render=function(A,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===pd&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let R=s.getRenderTarget(),y=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Kn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let T=m!==this.type;T&&b.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(P=>P.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,P=A.length;L<P;L++){let N=A[L],I=N.shadow;if(I===void 0){Qt("WebGLShadowMap:",N,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;n.copy(I.mapSize);let F=I.getFrameExtents();n.multiply(F),r.copy(I.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/F.x),n.x=r.x*F.x,I.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/F.y),n.y=r.y*F.y,I.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(I.camera._reversedDepth=z,I.map===null||T===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Lr){if(N.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new je(n.x,n.y,{format:gs,type:ei,minFilter:ui,magFilter:ui,generateMipmaps:!1}),I.map.texture.name=N.name+".shadowMap",I.map.depthTexture=new qn(n.x,n.y,Vi),I.map.depthTexture.name=N.name+".shadowMapDepth",I.map.depthTexture.format=Mn,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ke,I.map.depthTexture.magFilter=Ke}else N.isPointLight?(I.map=new Ga(n.x),I.map.depthTexture=new ya(n.x,fn)):(I.map=new je(n.x,n.y),I.map.depthTexture=new qn(n.x,n.y,fn)),I.map.depthTexture.name=N.name+".shadowMap",I.map.depthTexture.format=Mn,this.type===ps?(I.map.depthTexture.compareFunction=z?nu:iu,I.map.depthTexture.minFilter=ui,I.map.depthTexture.magFilter=ui):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ke,I.map.depthTexture.magFilter=Ke);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==n.x||I.map.height!==n.y)&&I.map.setSize(n.x,n.y);let q=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();N.isPointLight!==!0&&I.updateMatrices(N,S);let it=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:S.layers;for(let st=0;st<q;st++){let ut=I.getCamera(st);if(N.isPointLight){let Y=I.camera,gt=I.matrix,bt=N.distance||Y.far;bt!==Y.far&&(Y.far=bt,Y.updateProjectionMatrix()),Ba.setFromMatrixPosition(N.matrixWorld),Y.position.copy(Ba),vu.copy(Y.position),vu.add(v9[st]),Y.up.copy(y9[st]),Y.lookAt(vu),Y.updateMatrixWorld(),gt.makeTranslation(-Ba.x,-Ba.y,-Ba.z),gp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),I._frustum.setFromProjectionMatrix(gp,Y.coordinateSystem,Y.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)s.setRenderTarget(I.map,st),s.clear();else{st===0&&(s.setRenderTarget(I.map),s.clear());let Y=I.getViewport(st);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),C.viewport(a)}i=I.getFrustum(st),M(b,S,ut,N,it,this.type)}I.isPointLightShadow!==!0&&this.type===Lr&&v(I,S),I.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,y,w)};function v(A,b){let S=t.update(x);c.defines.VSM_SAMPLES!==A.blurSamples&&(c.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new je(n.x,n.y,{format:gs,type:ei}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),c.uniforms.shadow_pass.value=A.map.depthTexture,c.uniforms.resolution.value.set(A.map.width,A.map.height),c.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(b,null,S,c,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(b,null,S,d,x,null)}function _(A,b,S,R){let y=null,w=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)y=w;else if(y=S.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let C=y.uuid,T=b.uuid,L=u[C];L===void 0&&(L={},u[C]=L);let P=L[T];P===void 0&&(P=y.clone(),L[T]=P,b.addEventListener("dispose",E)),y=P}if(y.visible=b.visible,y.wireframe=b.wireframe,R===Lr?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:f[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let C=s.properties.get(y);C.light=S}return y}function M(A,b,S,R,y,w){if(A.visible===!1)return;if(A.layers.test(y)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Lr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let L=t.update(A),P=A.material;if(Array.isArray(P)){let N=L.groups;for(let I=0,F=N.length;I<F;I++){let z=N[I],q=P[z.materialIndex];if(q&&q.visible){let it=_(A,q,R,w);A.onBeforeShadow(s,A,b,S,L,it,z),s.renderBufferDirect(S,null,L,it,A,z),A.onAfterShadow(s,A,b,S,L,it,z)}}}else if(P.visible){let N=_(A,P,R,w);A.onBeforeShadow(s,A,b,S,L,N,null),s.renderBufferDirect(S,null,L,N,A,null),A.onAfterShadow(s,A,b,S,L,N,null)}}let T=A.children;for(let L=0,P=T.length;L<P;L++)M(T[L],b,S,R,y,w)}function E(A){A.target.removeEventListener("dispose",E);for(let S in u){let R=u[S],y=A.target.uuid;y in R&&(R[y].dispose(),delete R[y])}}}function M9(s,t){function e(){let O=!1,at=new ke,yt=null,St=new ke(0,0,0,0);return{setMask:function(It){yt!==It&&!O&&(s.colorMask(It,It,It,It),yt=It)},setLocked:function(It){O=It},setClear:function(It,kt,Zt,_t,he){he===!0&&(It*=_t,kt*=_t,Zt*=_t),at.set(It,kt,Zt,_t),St.equals(at)===!1&&(s.clearColor(It,kt,Zt,_t),St.copy(at))},reset:function(){O=!1,yt=null,St.set(-1,0,0,0)}}}function i(){let O=!1,at=!1,yt=null,St=null,It=null;return{setReversed:function(kt){if(at!==kt){let Zt=t.get("EXT_clip_control");kt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),at=kt;let _t=It;It=null,this.setClear(_t)}},getReversed:function(){return at},setTest:function(kt){kt?rt(s.DEPTH_TEST):B(s.DEPTH_TEST)},setMask:function(kt){yt!==kt&&!O&&(s.depthMask(kt),yt=kt)},setFunc:function(kt){if(at&&(kt=Xd[kt]),St!==kt){switch(kt){case Bo:s.depthFunc(s.NEVER);break;case Oo:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case br:s.depthFunc(s.LEQUAL);break;case Vo:s.depthFunc(s.EQUAL);break;case Ho:s.depthFunc(s.GEQUAL);break;case Wo:s.depthFunc(s.GREATER);break;case qo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=kt}},setLocked:function(kt){O=kt},setClear:function(kt){It!==kt&&(It=kt,at&&(kt=1-kt),s.clearDepth(kt))},reset:function(){O=!1,yt=null,St=null,It=null,at=!1}}}function n(){let O=!1,at=null,yt=null,St=null,It=null,kt=null,Zt=null,_t=null,he=null;return{setTest:function(Yt){O||(Yt?rt(s.STENCIL_TEST):B(s.STENCIL_TEST))},setMask:function(Yt){at!==Yt&&!O&&(s.stencilMask(Yt),at=Yt)},setFunc:function(Yt,Dt,fe){(yt!==Yt||St!==Dt||It!==fe)&&(s.stencilFunc(Yt,Dt,fe),yt=Yt,St=Dt,It=fe)},setOp:function(Yt,Dt,fe){(kt!==Yt||Zt!==Dt||_t!==fe)&&(s.stencilOp(Yt,Dt,fe),kt=Yt,Zt=Dt,_t=fe)},setLocked:function(Yt){O=Yt},setClear:function(Yt){he!==Yt&&(s.clearStencil(Yt),he=Yt)},reset:function(){O=!1,at=null,yt=null,St=null,It=null,kt=null,Zt=null,_t=null,he=null}}}let r=new e,a=new i,o=new n,l={},u=new WeakMap,h={},f={},c={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,M=null,E=null,A=null,b=null,S=new Lt(0,0,0),R=0,y=!1,w=null,C=null,T=null,L=null,P=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,F=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=F>=2);let q=null,it={},st=s.getParameter(s.SCISSOR_BOX),ut=s.getParameter(s.VIEWPORT),Y=new ke().fromArray(st),gt=new ke().fromArray(ut);function bt(O,at,yt,St){let It=new Uint8Array(4),kt=s.createTexture();s.bindTexture(O,kt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<yt;Zt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,It):s.texImage2D(at+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,It);return kt}let Mt={};Mt[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(br),ot(!1),At(zh),rt(s.CULL_FACE),tt(Kn);function rt(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function B(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function $(O,at){return O===s.FRAMEBUFFER?c[s.DRAW_FRAMEBUFFER]===at&&c[s.READ_FRAMEBUFFER]===at?!1:(s.bindFramebuffer(s.FRAMEBUFFER,at),c[s.DRAW_FRAMEBUFFER]=at,c[s.READ_FRAMEBUFFER]=at,!0):c[O]===at?!1:(s.bindFramebuffer(O,at),c[O]=at,!0)}function X(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),c[O]||null}function V(O,at){let yt=p,St=!1;if(O){yt=d.get(at),yt===void 0&&(yt=[],d.set(at,yt));let It=O.textures;if(yt.length!==It.length||yt[0]!==s.COLOR_ATTACHMENT0){for(let kt=0,Zt=It.length;kt<Zt;kt++)yt[kt]=s.COLOR_ATTACHMENT0+kt;yt.length=It.length,St=!0}}else yt[0]!==s.BACK&&(yt[0]=s.BACK,St=!0);St&&s.drawBuffers(yt)}function nt(O){return x!==O?(s.useProgram(O),x=O,!0):!1}let lt={[Xs]:s.FUNC_ADD,[md]:s.FUNC_SUBTRACT,[gd]:s.FUNC_REVERSE_SUBTRACT};lt[bd]=s.MIN,lt[xd]=s.MAX;let ft={[vd]:s.ZERO,[Nr]:s.ONE,[yd]:s.SRC_COLOR,[Gh]:s.SRC_ALPHA,[Ad]:s.SRC_ALPHA_SATURATE,[wd]:s.DST_COLOR,[Md]:s.DST_ALPHA,[_d]:s.ONE_MINUS_SRC_COLOR,[Ys]:s.ONE_MINUS_SRC_ALPHA,[Td]:s.ONE_MINUS_DST_COLOR,[Sd]:s.ONE_MINUS_DST_ALPHA,[Ed]:s.CONSTANT_COLOR,[Rd]:s.ONE_MINUS_CONSTANT_COLOR,[Cd]:s.CONSTANT_ALPHA,[Pd]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(O,at,yt,St,It,kt,Zt,_t,he,Yt){if(O===Kn){g===!0&&(B(s.BLEND),g=!1);return}if(g===!1&&(rt(s.BLEND),g=!0),O!==Dr){if(O!==m||Yt!==y){if((v!==Xs||E!==Xs)&&(s.blendEquation(s.FUNC_ADD),v=Xs,E=Xs),Yt)switch(O){case kr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Si:s.blendFunc(s.ONE,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Oh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:$t("WebGLState: Invalid blending: ",O);break}else switch(O){case kr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",O);break}_=null,M=null,A=null,b=null,S.set(0,0,0),R=0,m=O,y=Yt}return}It=It||at,kt=kt||yt,Zt=Zt||St,(at!==v||It!==E)&&(s.blendEquationSeparate(lt[at],lt[It]),v=at,E=It),(yt!==_||St!==M||kt!==A||Zt!==b)&&(s.blendFuncSeparate(ft[yt],ft[St],ft[kt],ft[Zt]),_=yt,M=St,A=kt,b=Zt),(_t.equals(S)===!1||he!==R)&&(s.blendColor(_t.r,_t.g,_t.b,he),S.copy(_t),R=he),m=O,y=!1}function j(O,at){O.side===_e?B(s.CULL_FACE):rt(s.CULL_FACE);let yt=O.side===Mi;at&&(yt=!yt),ot(yt),O.blending===kr&&O.transparent===!1?tt(Kn):tt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let St=O.stencilWrite;o.setTest(St),St&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):B(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){w!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),w=O)}function At(O){O!==fd?(rt(s.CULL_FACE),O!==C&&(O===zh?s.cullFace(s.BACK):O===dd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):B(s.CULL_FACE),C=O}function zt(O){O!==T&&(I&&s.lineWidth(O),T=O)}function Gt(O,at,yt){O?(rt(s.POLYGON_OFFSET_FILL),(L!==at||P!==yt)&&(L=at,P=yt,a.getReversed()&&(at=-at,yt=-yt),s.polygonOffset(at,yt))):B(s.POLYGON_OFFSET_FILL)}function jt(O){O?rt(s.SCISSOR_TEST):B(s.SCISSOR_TEST)}function ie(O){O===void 0&&(O=s.TEXTURE0+N-1),q!==O&&(s.activeTexture(O),q=O)}function G(O,at,yt){yt===void 0&&(q===null?yt=s.TEXTURE0+N-1:yt=q);let St=it[yt];St===void 0&&(St={type:void 0,texture:void 0},it[yt]=St),(St.type!==O||St.texture!==at)&&(q!==yt&&(s.activeTexture(yt),q=yt),s.bindTexture(O,at||Mt[O]),St.type=O,St.texture=at)}function ye(){let O=it[q];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function oe(){try{s.compressedTexImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function ue(){try{s.compressedTexImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function wt(){try{s.texSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function Oe(){try{s.texSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function Wt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function re(){try{s.compressedTexSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function U(){try{s.texStorage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function k(){try{s.texStorage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function J(){try{s.texImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function vt(){try{s.texImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function dt(O){return f[O]!==void 0?f[O]:s.getParameter(O)}function Tt(O,at){f[O]!==at&&(s.pixelStorei(O,at),f[O]=at)}function Rt(O){Y.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function ct(O){gt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),gt.copy(O))}function ht(O,at){let yt=u.get(at);yt===void 0&&(yt=new WeakMap,u.set(at,yt));let St=yt.get(O);St===void 0&&(St=s.getUniformBlockIndex(at,O.name),s.uniformBlockBinding(at,St,St),yt.set(O,St))}function Et(O,at,yt){let It=u.get(at).get(O);l[It]!==yt&&(s.bindBufferBase(s.UNIFORM_BUFFER,It,yt),l[It]=yt)}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,it={},c={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,_=null,M=null,E=null,A=null,b=null,S=new Lt(0,0,0),R=0,y=!1,w=null,C=null,T=null,L=null,P=null,Y.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:B,bindFramebuffer:$,getBoundFramebuffer:X,drawBuffers:V,useProgram:nt,setBlending:tt,setMaterial:j,setFlipSided:ot,setCullFace:At,setLineWidth:zt,setPolygonOffset:Gt,setScissorTest:jt,activeTexture:ie,bindTexture:G,unbindTexture:ye,compressedTexImage2D:oe,compressedTexImage3D:ue,texImage2D:J,texImage3D:vt,pixelStorei:Tt,getParameter:dt,updateUBOMapping:ht,uniformBlockBinding:Et,texStorage2D:U,texStorage3D:k,texSubImage2D:wt,texSubImage3D:Oe,compressedTexSubImage2D:Wt,compressedTexSubImage3D:re,scissor:Rt,viewport:ct,reset:Ot}}function S9(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new qt,h=new WeakMap,f=new Set,c,d=new WeakMap,p=new Set,x=new FinalizationRegistry(U=>p.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,k){return g?new OffscreenCanvas(U,k):vr("canvas")}function v(U,k,J){let vt=1,dt=re(U);if((dt.width>J||dt.height>J)&&(vt=J/Math.max(dt.width,dt.height)),vt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Tt=Math.floor(vt*dt.width),Rt=Math.floor(vt*dt.height);c===void 0&&(c=m(Tt,Rt));let ct=k?m(Tt,Rt):c;return ct.width=Tt,ct.height=Rt,ct.getContext("2d").drawImage(U,0,0,Tt,Rt),Qt("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Tt+"x"+Rt+")."),ct}else return"data"in U&&Qt("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),U;return U}function _(U){return U.type===Vi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function M(U){s.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(U,k,J,vt,dt,Tt=!1){if(U!==null){if(s[U]!==void 0)return s[U];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Rt;vt&&(Rt=t.get("EXT_texture_norm16"),Rt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=k;if(k===s.RED&&(J===s.FLOAT&&(ct=s.R32F),J===s.HALF_FLOAT&&(ct=s.R16F),J===s.UNSIGNED_BYTE&&(ct=s.R8),J===s.UNSIGNED_SHORT&&Rt&&(ct=Rt.R16_EXT),J===s.SHORT&&Rt&&(ct=Rt.R16_SNORM_EXT)),k===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(ct=s.R8UI),J===s.UNSIGNED_SHORT&&(ct=s.R16UI),J===s.UNSIGNED_INT&&(ct=s.R32UI),J===s.BYTE&&(ct=s.R8I),J===s.SHORT&&(ct=s.R16I),J===s.INT&&(ct=s.R32I)),k===s.RG&&(J===s.FLOAT&&(ct=s.RG32F),J===s.HALF_FLOAT&&(ct=s.RG16F),J===s.UNSIGNED_BYTE&&(ct=s.RG8),J===s.UNSIGNED_SHORT&&Rt&&(ct=Rt.RG16_EXT),J===s.SHORT&&Rt&&(ct=Rt.RG16_SNORM_EXT)),k===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(ct=s.RG8UI),J===s.UNSIGNED_SHORT&&(ct=s.RG16UI),J===s.UNSIGNED_INT&&(ct=s.RG32UI),J===s.BYTE&&(ct=s.RG8I),J===s.SHORT&&(ct=s.RG16I),J===s.INT&&(ct=s.RG32I)),k===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),J===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),J===s.UNSIGNED_INT&&(ct=s.RGB32UI),J===s.BYTE&&(ct=s.RGB8I),J===s.SHORT&&(ct=s.RGB16I),J===s.INT&&(ct=s.RGB32I)),k===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),J===s.UNSIGNED_INT&&(ct=s.RGBA32UI),J===s.BYTE&&(ct=s.RGBA8I),J===s.SHORT&&(ct=s.RGBA16I),J===s.INT&&(ct=s.RGBA32I)),k===s.RGB&&(J===s.UNSIGNED_SHORT&&Rt&&(ct=Rt.RGB16_EXT),J===s.SHORT&&Rt&&(ct=Rt.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(ct=s.R11F_G11F_B10F)),k===s.RGBA){let ht=Tt?fa:Se.getTransfer(dt);J===s.FLOAT&&(ct=s.RGBA32F),J===s.HALF_FLOAT&&(ct=s.RGBA16F),J===s.UNSIGNED_BYTE&&(ct=ht===Ie?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&Rt&&(ct=Rt.RGBA16_EXT),J===s.SHORT&&Rt&&(ct=Rt.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function b(U,k){let J;return U?k===null||k===fn||k===Ks?J=s.DEPTH24_STENCIL8:k===Vi?J=s.DEPTH32F_STENCIL8:k===Ur&&(J=s.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===fn||k===Ks?J=s.DEPTH_COMPONENT24:k===Vi?J=s.DEPTH_COMPONENT32F:k===Ur&&(J=s.DEPTH_COMPONENT16),J}function S(U,k){return _(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ke&&U.minFilter!==ui?Math.log2(Math.max(k.width,k.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?k.mipmaps.length:1}function R(U){let k=new WeakRef(U);i.get(U).__ref=k,p.add(k),x.register(U,k,k)}function y(U){let k=i.get(U).__ref;k!==void 0&&(p.delete(k),x.unregister(k))}function w(U){T(U.target)}function C(U){L(U.target)}function T(U){U.removeEventListener("dispose",w),y(U),N(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function L(U){U.removeEventListener("dispose",C),y(U),F(U)}function P(){for(let U of p){let k=U.deref();k!==void 0&&(k.isRenderTarget===!0?L(k):T(k))}p.clear(),f.clear()}function N(U){let k=i.get(U);if(k.__webglInit===void 0)return;let J=U.source,vt=d.get(J);if(vt){let dt=vt[k.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&I(U),Object.keys(vt).length===0&&d.delete(J)}i.remove(U)}function I(U){let k=i.get(U);s.deleteTexture(k.__webglTexture);let J=U.source,vt=d.get(J);delete vt[k.__cacheKey],a.memory.textures--}function F(U){let k=i.get(U);k.__depthDisposeCallback&&k.__depthDisposeCallback();let J=U.depthTexture;if(J&&J.renderTarget===U&&T(J),U.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(k.__webglFramebuffer[dt]))for(let Tt=0;Tt<k.__webglFramebuffer[dt].length;Tt++)s.deleteFramebuffer(k.__webglFramebuffer[dt][Tt]);else s.deleteFramebuffer(k.__webglFramebuffer[dt]);k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer[dt])}else{if(Array.isArray(k.__webglFramebuffer))for(let dt=0;dt<k.__webglFramebuffer.length;dt++)s.deleteFramebuffer(k.__webglFramebuffer[dt]);else s.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&s.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let dt=0;dt<k.__webglColorRenderbuffer.length;dt++)k.__webglColorRenderbuffer[dt]&&s.deleteRenderbuffer(k.__webglColorRenderbuffer[dt]);k.__webglDepthRenderbuffer&&s.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let vt=U.textures;for(let dt=0,Tt=vt.length;dt<Tt;dt++){let Rt=i.get(vt[dt]);Rt.__webglTexture&&(s.deleteTexture(Rt.__webglTexture),a.memory.textures--),i.remove(vt[dt])}i.remove(U)}let z=0;function q(){z=0}function it(){return z}function st(U){z=U}function ut(){let U=z;return U>=n.maxTextures&&Qt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+n.maxTextures),z+=1,U}function Y(U){let k=[];return k.push(U.wrapS),k.push(U.wrapT),k.push(U.wrapR||0),k.push(U.magFilter),k.push(U.minFilter),k.push(U.anisotropy),k.push(U.internalFormat),k.push(U.format),k.push(U.type),k.push(U.generateMipmaps),k.push(U.mipmapsAutoUpdate),k.push(U.premultiplyAlpha),k.push(U.flipY),k.push(U.unpackAlignment),k.push(U.colorSpace),k.join()}function gt(U,k){let J=i.get(U);if(U.isVideoTexture&&Oe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){let vt=U.image;if(vt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(J,U,k);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+k)}function bt(U,k){let J=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){tt(J,U,k);return}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+k)}function Mt(U,k){let J=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){tt(J,U,k);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+k)}function rt(U,k){let J=i.get(U);if(U.version>0&&J.__version!==U.version){j(J,U,k);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+k)}let B={[Vn]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[Xo]:s.MIRRORED_REPEAT},$={[Ke]:s.NEAREST,[xl]:s.NEAREST_MIPMAP_NEAREST,[jh]:s.NEAREST_MIPMAP_LINEAR,[ui]:s.LINEAR,[kd]:s.LINEAR_MIPMAP_NEAREST,[Jn]:s.LINEAR_MIPMAP_LINEAR},X={[Ud]:s.NEVER,[su]:s.ALWAYS,[zd]:s.LESS,[iu]:s.LEQUAL,[Bd]:s.EQUAL,[nu]:s.GEQUAL,[Od]:s.GREATER,[Gd]:s.NOTEQUAL};function V(U,k){let J=k.magFilter,vt=k.minFilter;if(k.type===Vi&&k.format!==Mn&&k.format!==Rn&&t.has("OES_texture_float_linear")===!1&&((J!==Ke||vt!==Ke&&vt!==xl)&&Qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ke,vt=vt!==Ke&&vt!==ui&&k.mipmaps.length>0?xl:Ke),s.texParameteri(U,s.TEXTURE_WRAP_S,B[k.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,B[k.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,B[k.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,$[J]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,$[vt]),k.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,X[k.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===Ke||k.minFilter!==jh&&k.minFilter!==Jn||k.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,n.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function nt(U,k){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,k.addEventListener("dispose",w),R(k));let vt=k.source,dt=d.get(vt);dt===void 0&&(dt={},d.set(vt,dt));let Tt=Y(k);if(Tt!==U.__cacheKey){dt[Tt]===void 0&&(dt[Tt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),dt[Tt].usedTimes++;let Rt=dt[U.__cacheKey];Rt!==void 0&&(dt[U.__cacheKey].usedTimes--,Rt.usedTimes===0&&I(k)),U.__cacheKey=Tt,U.__webglTexture=dt[Tt].texture}return J}function lt(U,k,J){return Math.floor(Math.floor(U/J)/k)}function ft(U,k,J,vt){let Tt=U.updateRanges;if(Tt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,k.width,k.height,J,vt,k.data);else{Tt.sort((Ot,O)=>Ot.start-O.start);let Rt=0;for(let Ot=1;Ot<Tt.length;Ot++){let O=Tt[Rt],at=Tt[Ot],yt=O.start+O.count,St=lt(at.start,k.width,4),It=lt(O.start,k.width,4);at.start<=yt+1&&St===It&&lt(at.start+at.count-1,k.width,4)===St?O.count=Math.max(O.count,at.start+at.count-O.start):(++Rt,Tt[Rt]=at)}Tt.length=Rt+1;let ct=e.getParameter(s.UNPACK_ROW_LENGTH),ht=e.getParameter(s.UNPACK_SKIP_PIXELS),Et=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,k.width);for(let Ot=0,O=Tt.length;Ot<O;Ot++){let at=Tt[Ot],yt=Math.floor(at.start/4),St=Math.ceil(at.count/4),It=yt%k.width,kt=Math.floor(yt/k.width),Zt=St,_t=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,It),e.pixelStorei(s.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(s.TEXTURE_2D,0,It,kt,Zt,_t,J,vt,k.data)}U.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ct),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et)}}function tt(U,k,J){let vt=s.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(vt=s.TEXTURE_2D_ARRAY),k.isData3DTexture&&(vt=s.TEXTURE_3D);let dt=nt(U,k),Tt=k.source;e.bindTexture(vt,U.__webglTexture,s.TEXTURE0+J);let Rt=i.get(Tt);if(Tt.version!==Rt.__version||dt===!0){if(e.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&k.image instanceof ImageBitmap)===!1){let _t=Se.getPrimaries(Se.workingColorSpace),he=k.colorSpace===ji?null:Se.getPrimaries(k.colorSpace),Yt=k.colorSpace===ji||_t===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,k.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,k.unpackAlignment);let ht=v(k.image,!1,n.maxTextureSize);ht=Wt(k,ht);let Et=r.convert(k.format,k.colorSpace),Ot=r.convert(k.type),O=A(k.internalFormat,Et,Ot,k.normalized,k.colorSpace,k.isVideoTexture);V(vt,k);let at,yt=k.mipmaps,St=k.isVideoTexture!==!0,It=Rt.__version===void 0||dt===!0,kt=Tt.dataReady,Zt=S(k,ht);if(k.isDepthTexture)O=b(k.format===Rn,k.type),It&&(St?e.texStorage2D(s.TEXTURE_2D,1,O,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,O,ht.width,ht.height,0,Et,Ot,null));else if(k.isDataTexture)if(yt.length>0){St&&It&&e.texStorage2D(s.TEXTURE_2D,Zt,O,yt[0].width,yt[0].height);for(let _t=0,he=yt.length;_t<he;_t++)at=yt[_t],St?kt&&e.texSubImage2D(s.TEXTURE_2D,_t,0,0,at.width,at.height,Et,Ot,at.data):e.texImage2D(s.TEXTURE_2D,_t,O,at.width,at.height,0,Et,Ot,at.data);k.generateMipmaps=!1}else St?(It&&e.texStorage2D(s.TEXTURE_2D,Zt,O,ht.width,ht.height),kt&&ft(k,ht,Et,Ot)):e.texImage2D(s.TEXTURE_2D,0,O,ht.width,ht.height,0,Et,Ot,ht.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){St&&It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,O,yt[0].width,yt[0].height,ht.depth);for(let _t=0,he=yt.length;_t<he;_t++)if(at=yt[_t],k.format!==dn)if(Et!==null)if(St){if(kt)if(k.layerUpdates.size>0){let Yt=fu(at.width,at.height,k.format,k.type);for(let Dt of k.layerUpdates){let fe=at.data.subarray(Dt*Yt/at.data.BYTES_PER_ELEMENT,(Dt+1)*Yt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_t,0,0,Dt,at.width,at.height,1,Et,fe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_t,0,0,0,at.width,at.height,ht.depth,Et,at.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_t,O,at.width,at.height,ht.depth,0,at.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?kt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,_t,0,0,0,at.width,at.height,ht.depth,Et,Ot,at.data):e.texImage3D(s.TEXTURE_2D_ARRAY,_t,O,at.width,at.height,ht.depth,0,Et,Ot,at.data);k.layerUpdates.size>0&&k.clearLayerUpdates()}else{St&&It&&e.texStorage2D(s.TEXTURE_2D,Zt,O,yt[0].width,yt[0].height);for(let _t=0,he=yt.length;_t<he;_t++)at=yt[_t],k.format!==dn?Et!==null?St?kt&&e.compressedTexSubImage2D(s.TEXTURE_2D,_t,0,0,at.width,at.height,Et,at.data):e.compressedTexImage2D(s.TEXTURE_2D,_t,O,at.width,at.height,0,at.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?kt&&e.texSubImage2D(s.TEXTURE_2D,_t,0,0,at.width,at.height,Et,Ot,at.data):e.texImage2D(s.TEXTURE_2D,_t,O,at.width,at.height,0,Et,Ot,at.data)}else if(k.isDataArrayTexture)if(St){if(It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,O,ht.width,ht.height,ht.depth),kt)if(k.layerUpdates.size>0){let _t=fu(ht.width,ht.height,k.format,k.type);for(let he of k.layerUpdates){let Yt=ht.data.subarray(he*_t/ht.data.BYTES_PER_ELEMENT,(he+1)*_t/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ht.width,ht.height,1,Et,Ot,Yt)}k.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Et,Ot,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,O,ht.width,ht.height,ht.depth,0,Et,Ot,ht.data);else if(k.isData3DTexture)St?(It&&e.texStorage3D(s.TEXTURE_3D,Zt,O,ht.width,ht.height,ht.depth),kt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Et,Ot,ht.data)):e.texImage3D(s.TEXTURE_3D,0,O,ht.width,ht.height,ht.depth,0,Et,Ot,ht.data);else if(k.isFramebufferTexture){if(It)if(St)e.texStorage2D(s.TEXTURE_2D,Zt,O,ht.width,ht.height);else{let _t=ht.width,he=ht.height;for(let Yt=0;Yt<Zt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,O,_t,he,0,Et,Ot,null),_t>>=1,he>>=1}}else if(k.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let _t=s.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==_t){_t.appendChild(ht),f.add(k),_t.onpaint=fe=>{let si=fe.changedElements;for(let sn of f)si.includes(sn.image)&&(sn.needsUpdate=!0)},_t.requestPaint();return}let he;try{he=_t.getElementImageDefaultSize(ht)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;_t.requestPaint();return}let Yt=Math.ceil(he.width),Dt=Math.ceil(he.height);if(Yt===0||Dt===0)return;(It||U.__width!==Yt||U.__height!==Dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Yt,Dt,0,s.RGBA,s.UNSIGNED_BYTE,null),U.__width=Yt,U.__height=Dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ht,{width:Yt,height:Dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(yt.length>0){if(St&&It){let _t=re(yt[0]);e.texStorage2D(s.TEXTURE_2D,Zt,O,_t.width,_t.height)}for(let _t=0,he=yt.length;_t<he;_t++)at=yt[_t],St?kt&&e.texSubImage2D(s.TEXTURE_2D,_t,0,0,Et,Ot,at):e.texImage2D(s.TEXTURE_2D,_t,O,Et,Ot,at);k.generateMipmaps=!1}else if(St){if(It){let _t=re(ht);e.texStorage2D(s.TEXTURE_2D,Zt,O,_t.width,_t.height)}kt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Ot,ht)}else e.texImage2D(s.TEXTURE_2D,0,O,Et,Ot,ht);_(k)&&k.mipmapsAutoUpdate===!0&&M(vt),Rt.__version=Tt.version,k.onUpdate&&k.onUpdate(k)}U.__version=k.version}function j(U,k,J){if(k.image.length!==6)return;let vt=nt(U,k),dt=k.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+J);let Tt=i.get(dt);if(dt.version!==Tt.__version||vt===!0){e.activeTexture(s.TEXTURE0+J);let Rt=Se.getPrimaries(Se.workingColorSpace),ct=k.colorSpace===ji?null:Se.getPrimaries(k.colorSpace),ht=k.colorSpace===ji||Rt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,k.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,k.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Et=k.isCompressedTexture||k.image[0].isCompressedTexture,Ot=k.image[0]&&k.image[0].isDataTexture,O=[];for(let Dt=0;Dt<6;Dt++)!Et&&!Ot?O[Dt]=v(k.image[Dt],!0,n.maxCubemapSize):O[Dt]=Ot?k.image[Dt].image:k.image[Dt],O[Dt]=Wt(k,O[Dt]);let at=O[0],yt=r.convert(k.format,k.colorSpace),St=r.convert(k.type),It=A(k.internalFormat,yt,St,k.normalized,k.colorSpace),kt=k.isVideoTexture!==!0,Zt=Tt.__version===void 0||vt===!0,_t=dt.dataReady,he=S(k,at);V(s.TEXTURE_CUBE_MAP,k);let Yt;if(k.isDepthTexture){if(It=b(k.format===Rn,k.type),Zt)if(kt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,It,at.width,at.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,at.width,at.height,0,yt,St,null)}else if(Et){kt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,he,It,at.width,at.height);for(let Dt=0;Dt<6;Dt++){Yt=O[Dt].mipmaps;for(let fe=0;fe<Yt.length;fe++){let si=Yt[fe];k.format!==dn?yt!==null?kt?_t&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,0,0,si.width,si.height,yt,si.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,It,si.width,si.height,0,si.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,0,0,si.width,si.height,yt,St,si.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,It,si.width,si.height,0,yt,St,si.data)}}}else{if(Yt=k.mipmaps,kt&&Zt){Yt.length>0&&he++;let Dt=re(O[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,he,It,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Ot){kt?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,O[Dt].width,O[Dt].height,yt,St,O[Dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,O[Dt].width,O[Dt].height,0,yt,St,O[Dt].data);for(let fe=0;fe<Yt.length;fe++){let sn=Yt[fe].image[Dt].image;kt?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,0,0,sn.width,sn.height,yt,St,sn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,It,sn.width,sn.height,0,yt,St,sn.data)}}else{kt?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,yt,St,O[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,yt,St,O[Dt]);for(let fe=0;fe<Yt.length;fe++){let si=Yt[fe];kt?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,0,0,yt,St,si.image[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,It,yt,St,si.image[Dt])}}}_(k)&&k.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),Tt.__version=dt.version,k.onUpdate&&k.onUpdate(k)}U.__version=k.version}function ot(U,k,J,vt,dt,Tt){let Rt=r.convert(J.format,J.colorSpace),ct=r.convert(J.type),ht=A(J.internalFormat,Rt,ct,J.normalized,J.colorSpace),Et=i.get(k),Ot=i.get(J);if(Ot.__renderTarget=k,!Et.__hasExternalTextures){let O=Math.max(1,k.width>>Tt),at=Math.max(1,k.height>>Tt);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,Tt,ht,O,at,k.depth,0,Rt,ct,null):e.texImage2D(dt,Tt,ht,O,at,0,Rt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),wt(k)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,dt,Ot.__webglTexture,0,ue(k)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,vt,dt,Ot.__webglTexture,Tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function At(U,k,J){if(s.bindRenderbuffer(s.RENDERBUFFER,U),k.depthBuffer){let vt=k.depthTexture,dt=vt&&vt.isDepthTexture?vt.type:null,Tt=b(k.stencilBuffer,dt),Rt=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;wt(k)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(k),Tt,k.width,k.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(k),Tt,k.width,k.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,U)}else{let vt=k.textures;for(let dt=0;dt<vt.length;dt++){let Tt=vt[dt],Rt=r.convert(Tt.format,Tt.colorSpace),ct=r.convert(Tt.type),ht=A(Tt.internalFormat,Rt,ct,Tt.normalized,Tt.colorSpace);wt(k)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(k),ht,k.width,k.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(k),ht,k.width,k.height):s.renderbufferStorage(s.RENDERBUFFER,ht,k.width,k.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(U,k,J){let vt=k.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=i.get(k.depthTexture);dt.__renderTarget=k;let Tt=vt?k.depthTexture.image[0]:k.depthTexture.image;(!dt.__webglTexture||Tt.width!==k.width||Tt.height!==k.height)&&(Tt.width=k.width,Tt.height=k.height,k.depthTexture.needsUpdate=!0),vt?rt(k.depthTexture,0):gt(k.depthTexture,0);let Rt=dt.__webglTexture,ct=ue(k),ht=vt?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,Et=k.depthTexture.format===Rn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(k.depthTexture.format===Mn)wt(k)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,ht,Rt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,Et,ht,Rt,0);else if(k.depthTexture.format===Rn)wt(k)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,ht,Rt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,Et,ht,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(U){let k=i.get(U),J=U.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==U.depthTexture){let vt=U.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),vt){let dt=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,vt.removeEventListener("dispose",dt)};vt.addEventListener("dispose",dt),k.__depthDisposeCallback=dt}k.__boundDepthTexture=vt}if(U.depthTexture&&!k.__autoAllocateDepthBuffer)if(J)for(let vt=0;vt<6;vt++)zt(k.__webglFramebuffer[vt],U,vt);else U.texture.mipmaps.length>0?zt(k.__webglFramebuffer[0],U,0):zt(k.__webglFramebuffer,U,0);else if(J){k.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer[vt]),k.__webglDepthbuffer[vt]===void 0)k.__webglDepthbuffer[vt]=s.createRenderbuffer(),At(k.__webglDepthbuffer[vt],U,!1);else{let dt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=k.__webglDepthbuffer[vt];s.bindRenderbuffer(s.RENDERBUFFER,Tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,Tt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=s.createRenderbuffer(),At(k.__webglDepthbuffer,U,!1);else{let dt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=k.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,Tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function jt(U,k,J){let vt=i.get(U);k!==void 0&&ot(vt.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&Gt(U)}function ie(U){let k=U.texture,J=i.get(U),vt=i.get(k);U.addEventListener("dispose",C),R(U);let dt=U.textures,Tt=U.isWebGLCubeRenderTarget===!0,Rt=dt.length>1;if(Rt||(vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture()),vt.__version=k.version,a.memory.textures++),Tt){J.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(k.mipmaps.length>0){J.__webglFramebuffer[ct]=[];for(let ht=0;ht<k.mipmaps.length;ht++)J.__webglFramebuffer[ct][ht]=s.createFramebuffer()}else J.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(k.mipmaps.length>0){J.__webglFramebuffer=[];for(let ct=0;ct<k.mipmaps.length;ct++)J.__webglFramebuffer[ct]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let ct=0,ht=dt.length;ct<ht;ct++){let Et=i.get(dt[ct]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),a.memory.textures++)}if(U.samples>0&&wt(U)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ct=0;ct<dt.length;ct++){let ht=dt[ct];J.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[ct]);let Et=r.convert(ht.format,ht.colorSpace),Ot=r.convert(ht.type),O=A(ht.internalFormat,Et,Ot,ht.normalized,ht.colorSpace,U.isXRRenderTarget===!0),at=ue(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,O,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,J.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),At(J.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(s.TEXTURE_CUBE_MAP,vt.__webglTexture),V(s.TEXTURE_CUBE_MAP,k);for(let ct=0;ct<6;ct++)if(k.mipmaps.length>0)for(let ht=0;ht<k.mipmaps.length;ht++)ot(J.__webglFramebuffer[ct][ht],U,k,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else ot(J.__webglFramebuffer[ct],U,k,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);_(k)?M(s.TEXTURE_CUBE_MAP):k.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,k.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let ct=0,ht=dt.length;ct<ht;ct++){let Et=dt[ct],Ot=i.get(Et),O=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(O=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(O,Ot.__webglTexture),V(O,Et),ot(J.__webglFramebuffer,U,Et,s.COLOR_ATTACHMENT0+ct,O,0),_(Et)&&M(O)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ct=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,vt.__webglTexture),V(ct,k),k.mipmaps.length>0)for(let ht=0;ht<k.mipmaps.length;ht++)ot(J.__webglFramebuffer[ht],U,k,s.COLOR_ATTACHMENT0,ct,ht);else ot(J.__webglFramebuffer,U,k,s.COLOR_ATTACHMENT0,ct,0);_(k)?M(ct):k.mipmaps.length>0&&s.texParameteri(ct,s.TEXTURE_MAX_LEVEL,k.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Gt(U)}function G(U){let k=U.textures;for(let J=0,vt=k.length;J<vt;J++){let dt=k[J];if(_(dt)&&dt.mipmapsAutoUpdate===!0){let Tt=E(U),Rt=i.get(dt).__webglTexture;e.bindTexture(Tt,Rt),M(Tt),e.unbindTexture()}}}let ye=[];function oe(U){if(U.samples>0){if(wt(U)===!1){let k=U.textures,J=U.width,vt=U.height,dt=s.COLOR_BUFFER_BIT,Tt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=i.get(U),ct=k.length>1;if(ct)for(let Et=0;Et<k.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<k.length;Et++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Ot=i.get(k[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ot,0)}s.blitFramebuffer(0,0,J,vt,0,0,J,vt,dt,s.NEAREST),l===!0&&(ye.length=0,ye.push(s.COLOR_ATTACHMENT0+Et),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ye.push(Tt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let Et=0;Et<k.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Ot=i.get(k[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let k=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[k])}}}function ue(U){return Math.min(n.maxSamples,U.samples)}function wt(U){let k=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function Oe(U){let k=a.render.frame;h.get(U)!==k&&(h.set(U,k),U.update())}function Wt(U,k){let J=U.colorSpace,vt=U.format,dt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==ua&&J!==ji&&(Se.getTransfer(J)===Ie?(vt!==dn||dt!==Wi)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",J)),k}function re(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(u.width=U.naturalWidth||U.width,u.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(u.width=U.displayWidth,u.height=U.displayHeight):(u.width=U.width,u.height=U.height),u}this.allocateTextureUnit=ut,this.resetTextureUnits=q,this.getTextureUnits=it,this.setTextureUnits=st,this.setTexture2D=gt,this.setTexture2DArray=bt,this.setTexture3D=Mt,this.setTextureCube=rt,this.rebindTextures=jt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=wt,this.dispose=P}function w9(s,t){function e(i,n=ji){let r,a=Se.getTransfer(n);if(i===Wi)return s.UNSIGNED_BYTE;if(i===yl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return s.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Qh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jh)return s.BYTE;if(i===Zh)return s.SHORT;if(i===Ur)return s.UNSIGNED_SHORT;if(i===vl)return s.INT;if(i===fn)return s.UNSIGNED_INT;if(i===Vi)return s.FLOAT;if(i===ei)return s.HALF_FLOAT;if(i===tu)return s.ALPHA;if(i===eu)return s.RGB;if(i===dn)return s.RGBA;if(i===Mn)return s.DEPTH_COMPONENT;if(i===Rn)return s.DEPTH_STENCIL;if(i===Ml)return s.RED;if(i===Sl)return s.RED_INTEGER;if(i===gs)return s.RG;if(i===wl)return s.RG_INTEGER;if(i===Tl)return s.RGBA_INTEGER;if(i===Ia||i===La||i===ka||i===Da)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===El||i===Rl||i===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Il||i===Ll||i===kl||i===Dl||i===Na||i===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pl||i===Il)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ll)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===kl)return r.COMPRESSED_R11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Na)return r.COMPRESSED_RG11_EAC;if(i===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fl||i===Ul||i===zl||i===Bl||i===Ol||i===Gl||i===Vl||i===Hl||i===Wl||i===ql||i===Xl||i===Yl||i===Kl||i===jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===Zl||i===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jl)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ql||i===tc||i===Fa||i===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var T9=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A9=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new _a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Te({vertexShader:T9,fragmentShader:A9,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new He(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends Sn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,f=null,c=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Eu,m={},v=e.getContextAttributes(),_=null,M=null,E=[],A=[],b=new qt,S=null,R=null,y=new bi;y.viewport=new ke;let w=new bi;w.viewport=new ke;let C=[y,w],T=new ml,L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=E[Y];return gt===void 0&&(gt=new Mr,E[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=E[Y];return gt===void 0&&(gt=new Mr,E[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=E[Y];return gt===void 0&&(gt=new Mr,E[Y]=gt),gt.getHandSpace()};function N(Y){let gt=A.indexOf(Y.inputSource);if(gt===-1)return;let bt=E[gt];bt!==void 0&&(bt.update(Y.inputSource,Y.frame,u||a),bt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function I(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",I),n.removeEventListener("inputsourceschange",F);for(let Y=0;Y<E.length;Y++){let gt=A[Y];gt!==null&&(A[Y]=null,E[Y].disconnect(gt))}L=null,P=null,g.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(_),d=null,c=null,f=null,n=null,M=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",I),n.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Mt=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?Rn:Mn,Mt=v.stencil?Ks:fn);let B={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),c=f.createProjectionLayer(B),n.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),M=new je(c.textureWidth,c.textureHeight,{format:dn,type:Wi,depthTexture:new qn(c.textureWidth,c.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,bt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new je(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await n.requestReferenceSpace(o),ut.setContext(n),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(Y){for(let gt=0;gt<Y.removed.length;gt++){let bt=Y.removed[gt],Mt=A.indexOf(bt);Mt>=0&&(A[Mt]=null,E[Mt].disconnect(bt))}for(let gt=0;gt<Y.added.length;gt++){let bt=Y.added[gt],Mt=A.indexOf(bt);if(Mt===-1){for(let B=0;B<E.length;B++)if(B>=A.length){A.push(bt),Mt=B;break}else if(A[B]===null){A[B]=bt,Mt=B;break}if(Mt===-1)break}let rt=E[Mt];rt&&rt.connect(bt)}}function z(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let gt=Y.near,bt=Y.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),T.near=w.near=y.near=gt,T.far=w.far=y.far=bt,(L!==T.near||P!==T.far)&&(n.updateRenderState({depthNear:T.near,depthFar:T.far}),L=T.near,P=T.far),T.layers.mask=Y.layers.mask|6,y.layers.mask=T.layers.mask&-5,w.layers.mask=T.layers.mask&-3;let Mt=Y.parent,rt=T.cameras;z(T,Mt);for(let B=0;B<rt.length;B++)z(rt[B],Mt);T.projectionMatrix.copy(y.projectionMatrix),T.projectionMatrixInverse.copy(y.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,T,Mt)};function q(Y,gt,bt){bt===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(bt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ko*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(Y){l=Y,c!==null&&(c.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(T)},this.getCameraTexture=function(Y){return m[Y]};let it=null;function st(Y,gt){if(h=gt.getViewerPose(u||a),p=gt,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Mt=!1;bt.length!==T.cameras.length&&(T.cameras.length=0,Mt=!0);for(let X=0;X<bt.length;X++){let V=bt[X],nt=null;if(d!==null)nt=d.getViewport(V);else{let ft=f.getViewSubImage(c,V);nt=ft.viewport,X===0&&(t.setRenderTargetTextures(M,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(M))}let lt=C[X];lt===void 0&&(lt=new bi,lt.layers.enable(X),lt.viewport=new ke,C[X]=lt),lt.matrix.fromArray(V.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(V.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(nt.x,nt.y,nt.width,nt.height),X===0&&(T.matrix.copy(lt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Mt===!0&&T.cameras.push(lt)}let rt=n.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let X=f.getDepthInformation(bt[0]);X&&X.isValid&&X.texture&&g.init(X,n.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let X=0;X<bt.length;X++){let V=bt[X].camera;if(V){let nt=m[V];nt||(nt=new _a,m[V]=nt);let lt=f.getCameraImage(V);nt.sourceTexture=lt}}}}for(let bt=0;bt<E.length;bt++){let Mt=A[bt],rt=E[bt];Mt!==null&&rt!==void 0&&rt.update(Mt,gt,u||a)}it&&it(Y,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),p=null}let ut=new bp;ut.setAnimationLoop(st),this.setAnimationLoop=function(Y){it=Y},this.dispose=function(){}}},E9=new de,Ep=new ne;Ep.set(-1,0,0,0,1,0,0,0,1);function R9(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,cu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,_,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),c(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,M=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(E9.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ep),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function c(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function C9(s,t,e,i){let n={},r={};function a(v,_){let M=_.program;i.uniformBlockBinding(v,M,n[v.id])}function o(v,_){let M=n[v.id];M===void 0&&(p(v),M=l(v),n[v.id]=M,v.addEventListener("dispose",g));let E=_.program;i.updateUBOMapping(v,E);let A=t.render.frame;r[v.id]!==A&&(u(v),r[v.id]=A)}function l(v){let _=s.createBuffer(),M=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,E),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function u(v){let _=n[v.id],M=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,b=M.length;A<b;A++){let S=M[A];if(Array.isArray(S))for(let R=0,y=S.length;R<y;R++)h(S[R],A,R,E);else h(S,A,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,_,M,E){if(c(v,_,M,E)===!0){let A=v.__offset,b=v.value;if(Array.isArray(b)){let S=0;for(let R=0;R<b.length;R++){let y=b[R],w=x(y,!0);f(y,v.__data,S),S+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,v.__data)}}function f(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function c(v,_,M,E){let A=v.value,b=_+"_"+M;if(Array.isArray(A)){E[b]===void 0&&(E[b]=[]);let S=E[b],R=!1;for(let y=0;y<A.length;y++)d(A[y],S,y)===!0&&(R=!0);return R}return d(A,E,b)}function d(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let E=_[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let _=v.uniforms,M=0,E=16;for(let b=0,S=_.length;b<S;b++){let R=Array.isArray(_[b])?_[b]:[_[b]];for(let y=0,w=R.length;y<w;y++){let C=R[y],T=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(_[b])||Array.isArray(C.value),P=M;for(let I=0,F=T.length;I<F;I++){let z=T[I],q=x(z,L),it=M%E,st=it%q.boundary,ut=it+st;M+=st,ut!==0&&E-ut<q.storage&&(M+=E-ut),I===0&&(P=M),M+=q.storage}let N=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new N((M-P)/Float32Array.BYTES_PER_ELEMENT),C.__offset=P}}let A=M%E;return A>0&&(M+=E-A),v.__size=M,v.__cache={},this}function x(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let _=v.target;_.removeEventListener("dispose",g),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:m}}var P9=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function I9(){return Cn===null&&(Cn=new Vs(P9,16,16,gs,ei),Cn.name="DFG_LUT",Cn.minFilter=ui,Cn.magFilter=ui,Cn.wrapS=_n,Cn.wrapT=_n,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var Va=class{constructor(t={}){let{canvas:e=Hd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1,outputBufferType:d=Wi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,g=new Set([Tl,wl,Sl]),m=new Set([Wi,fn,Ur,Ks,yl,_l]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,A=null,b=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1,C=null,T=null,L=null,P=null;this._outputColorSpace=gi;let N=0,I=0,F=null,z=-1,q=null,it=new ke,st=new ke,ut=null,Y=new Lt(0),gt=0,bt=e.width,Mt=e.height,rt=1,B=null,$=null,X=new ke(0,0,bt,Mt),V=new ke(0,0,bt,Mt),nt=!1,lt=new hs,ft=new Qo,tt=!1,j=!1,ot=new de,At=new W,zt=new ke,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function ie(){return F===null?rt:1}let G=i;function ye(D,H){return e.getContext(D,H)}let oe,ue,wt,Oe,Wt,re,U,k,J,vt,dt,Tt,Rt,ct,ht,Et,Ot,O,at,yt,St,It,kt;try{let D={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),G===null){let H="webgl2";if(G=ye(H,D),G===null)throw ye(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(D){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),$t("WebGLRenderer: "+D.message),D}function Zt(){oe=new V4(G),oe.init(),St=new w9(G,oe),ue=new I4(G,oe,t,St),wt=new M9(G,oe),ue.reversedDepthBuffer&&c&&wt.buffers.depth.setReversed(!0),T=G.createFramebuffer(),L=G.createFramebuffer(),P=G.createFramebuffer(),Oe=new q4(G),Wt=new l9,re=new S9(G,oe,wt,Wt,ue,St,Oe),U=new G4(y),k=new W0(G),It=new C4(G,k),J=new H4(G,k,Oe,It),vt=new Y4(G,J,k,It,Oe),O=new X4(G,ue,re),ht=new L4(Wt),dt=new o9(y,U,oe,ue,It,ht),Tt=new R9(y,Wt),Rt=new h9,ct=new g9(oe),Ot=new R4(y,U,wt,vt,p,l),Et=new _9(y,vt,ue),kt=new C9(G,Oe,ue,wt),at=new P4(G,oe,Oe),yt=new W4(G,oe,Oe),Oe.programs=dt.programs,y.capabilities=ue,y.extensions=oe,y.properties=Wt,y.renderLists=Rt,y.shadowMap=Et,y.state=wt,y.info=Oe}x!==Wi&&(R=new j4(x,e.width,e.height,o,n,r));let _t=new Ru(y,G);this.xr=_t,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let D=oe.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=oe.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(D){D===void 0||D===rt||(rt=D,this.setSize(bt,Mt,!1))},this.getSize=function(D){return D.set(bt,Mt)},this.setSize=function(D,H,et=!0){if(_t.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=D,Mt=H,e.width=Math.floor(D*rt),e.height=Math.floor(H*rt),et===!0&&(e.style.width=D+"px",e.style.height=H+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,D,H)},this.getDrawingBufferSize=function(D){return D.set(bt*rt,Mt*rt).floor()},this.setDrawingBufferSize=function(D,H,et){bt=D,Mt=H,rt=et,e.width=Math.floor(D*et),e.height=Math.floor(H*et),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,D,H)},this.setEffects=function(D){if(x===Wi){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let H=0;H<D.length;H++)if(D[H].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(it)},this.getViewport=function(D){return D.copy(X)},this.setViewport=function(D,H,et,Z){D.isVector4?X.set(D.x,D.y,D.z,D.w):X.set(D,H,et,Z),wt.viewport(it.copy(X).multiplyScalar(ie()).round())},this.getScissor=function(D){return D.copy(V)},this.setScissor=function(D,H,et,Z){D.isVector4?V.set(D.x,D.y,D.z,D.w):V.set(D,H,et,Z),wt.scissor(st.copy(V).multiplyScalar(ie()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(D){wt.setScissorTest(nt=D)},this.setOpaqueSort=function(D){B=D},this.setTransparentSort=function(D){$=D},this.getClearColor=function(D){return D.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(D=!0,H=!0,et=!0){let Z=0;if(D){let Q=!1;if(F!==null){let Ct=F.texture.format;Q=g.has(Ct)}if(Q){let Ct=F.texture.type,Vt=m.has(Ct),Pt=Ot.getClearColor(),Ut=Ot.getClearAlpha(),Kt=Pt.r,ee=Pt.g,Me=Pt.b;Vt?(v[0]=Kt,v[1]=ee,v[2]=Me,v[3]=Ut,G.clearBufferuiv(G.COLOR,0,v)):(_[0]=Kt,_[1]=ee,_[2]=Me,_[3]=Ut,G.clearBufferiv(G.COLOR,0,_))}else Z|=G.COLOR_BUFFER_BIT}H&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),C=D},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),R!==null&&R.dispose(),Ot.dispose(),Rt.dispose(),ct.dispose(),re.dispose(),Wt.dispose(),U.dispose(),vt.dispose(),J.dispose(),It.dispose(),kt.dispose(),dt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",wf),_t.removeEventListener("sessionend",Tf),Ds.stop()};function he(D){D.preventDefault(),au("WebGLRenderer: Context Lost."),w=!0}function Yt(){au("WebGLRenderer: Context Restored."),w=!1;let D=Oe.autoReset,H=Et.enabled,et=Et.autoUpdate,Z=Et.needsUpdate,Q=Et.type;Zt(),Oe.autoReset=D,Et.enabled=H,Et.autoUpdate=et,Et.needsUpdate=Z,Et.type=Q}function Dt(D){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function fe(D){let H=D.target;H.removeEventListener("dispose",fe),si(H)}function si(D){sn(D),Wt.remove(D)}function sn(D){let H=Wt.get(D).programs;H!==void 0&&(H.forEach(function(et){dt.releaseProgram(et)}),(D.isShaderMaterial||D.isNodeMaterial)&&dt.releaseShaderCache(D))}this.renderBufferDirect=function(D,H,et,Z,Q,Ct){H===null&&(H=Gt);let Vt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Pt=Ym(D,H,et,Z,Q);wt.setMaterial(Z,Vt);let Ut=et.index,Kt=1;if(Z.wireframe===!0){if(Ut=J.getWireframeAttribute(et),Ut===void 0)return;Kt=2}let ee=et.drawRange,Me=et.attributes.position,Xt=ee.start*Kt,xe=(ee.start+ee.count)*Kt;Ct!==null&&(Xt=Math.max(Xt,Ct.start*Kt),xe=Math.min(xe,(Ct.start+Ct.count)*Kt)),Ut!==null?(Xt=Math.max(Xt,0),xe=Math.min(xe,Ut.count)):Me!=null&&(Xt=Math.max(Xt,0),xe=Math.min(xe,Me.count));let Ze=xe-Xt;if(Ze<0||Ze===1/0)return;It.setup(Q,Z,Pt,et,Ut);let Ge,ze=at;if(Ut!==null&&(Ge=k.get(Ut),ze=yt,ze.setIndex(Ge)),Q.isMesh)Z.wireframe===!0?(wt.setLineWidth(Z.wireframeLinewidth*ie()),ze.setMode(G.LINES)):ze.setMode(G.TRIANGLES);else if(Q.isLine){let Ti=Z.linewidth;Ti===void 0&&(Ti=1),wt.setLineWidth(Ti*ie()),Q.isLineSegments?ze.setMode(G.LINES):Q.isLineLoop?ze.setMode(G.LINE_LOOP):ze.setMode(G.LINE_STRIP)}else Q.isPoints?ze.setMode(G.POINTS):Q.isSprite&&ze.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))ze.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ti=Q._multiDrawStarts,Ht=Q._multiDrawCounts,Bi=Q._multiDrawCount,Re=Ut?k.get(Ut).bytesPerElement:1,Ns=Wt.get(Z).currentProgram.getUniforms();for(let Ai=0;Ai<Bi;Ai++)Ns.setValue(G,"_gl_DrawID",Ai),ze.render(Ti[Ai]/Re,Ht[Ai])}else if(Q.isInstancedMesh)ze.renderInstances(Xt,Ze,Q.count);else if(et.isInstancedBufferGeometry){let Ti=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ht=Math.min(et.instanceCount,Ti);ze.renderInstances(Xt,Ze,Ht)}else ze.render(Xt,Ze)};function Sf(D,H,et,Z){C!==null&&D.isNodeMaterial&&C.setObject(Z,D),tt===!0&&ht.setState(D,et,!1),D.transparent===!0&&D.side===_e&&D.forceSinglePass===!1?(D.side=Mi,D.needsUpdate=!0,na(D,H,Z),D.side=Gi,D.needsUpdate=!0,na(D,H,Z),D.side=_e):na(D,H,Z)}this.compile=function(D,H,et=null){et===null&&(et=D),C!==null&&C.renderStart(D,H,et),A=ct.get(et),A.init(H),S.push(A),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),D!==et&&D.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),A.setupLights(),C!==null&&C.updateLights(A.state.lightsArray),j=this.localClippingEnabled,tt=ht.init(this.clippingPlanes,j),tt===!0&&ht.setGlobalState(this.clippingPlanes,H),C!==null&&Et.render(A.state.shadowsArray,et,H);let Z=new Set;return D.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ct=Q.material;if(Ct)if(Array.isArray(Ct))for(let Vt=0;Vt<Ct.length;Vt++){let Pt=Ct[Vt];Sf(Pt,et,H,Q),Z.add(Pt)}else Sf(Ct,et,H,Q),Z.add(Ct)}),A=S.pop(),C!==null&&C.renderEnd(),Z},this.compileAsync=function(D,H,et=null){let Z=this.compile(D,H,et);return new Promise(Q=>{function Ct(){if(Z.forEach(function(Vt){let Ut=Wt.get(Vt).currentProgram;(Ut===void 0||Ut.isReady())&&Z.delete(Vt)}),Z.size===0){Q(D);return}setTimeout(Ct,10)}oe.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let eh=null;function qm(D){eh&&eh(D)}function wf(){Ds.stop()}function Tf(){Ds.start()}let Ds=new bp;Ds.setAnimationLoop(qm),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(D){eh=D,_t.setAnimationLoop(D),D===null?Ds.stop():Ds.start()},_t.addEventListener("sessionstart",wf),_t.addEventListener("sessionend",Tf),this.render=function(D,H){if(H!==void 0&&H.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;C!==null&&C.renderStart(D,H);let et=_t.enabled===!0&&_t.isPresenting===!0,Z=R!==null&&(F===null||et)&&R.begin(y,F);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(H),H=_t.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,H,F),A=ct.get(D,S.length),A.init(H),A.state.textureUnits=re.getTextureUnits(),S.push(A),ot.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ft.setFromArrayCamera(H):lt.setFromProjectionMatrix(ot,$i,H.reversedDepth),j=this.localClippingEnabled,tt=ht.init(this.clippingPlanes,j),E=Rt.get(D,b.length),E.init(),b.push(E),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Vt=y.xr.getDepthSensingMesh();Vt!==null&&ih(Vt,H,-1/0,y.sortObjects)}ih(D,H,0,y.sortObjects),E.finish(),C!==null&&C.updateLights(A.state.lightsArray),y.sortObjects===!0&&E.sort(B,$),jt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,jt&&Ot.addToRenderList(E,D),this.info.autoReset===!0&&this.info.reset(),tt===!0&&ht.beginShadows();let Q=A.state.shadowsArray;if(Et.render(Q,D,H),tt===!0&&ht.endShadows(),(Z&&R.hasRenderPass())===!1){let Vt=E.opaque,Pt=E.transmissive;if(A.setupLights(),H.isArrayCamera){let Ut=H.cameras;if(Pt.length>0)for(let Kt=0,ee=Ut.length;Kt<ee;Kt++){let Me=Ut[Kt];Ef(Vt,Pt,D,Me)}jt&&Ot.render(D);for(let Kt=0,ee=Ut.length;Kt<ee;Kt++){let Me=Ut[Kt];Af(E,D,Me,Me.viewport)}}else Pt.length>0&&Ef(Vt,Pt,D,H),jt&&Ot.render(D),Af(E,D,H)}F!==null&&I===0&&(re.updateMultisampleRenderTarget(F),re.updateRenderTargetMipmap(F)),Z&&R.end(y),D.isScene===!0&&D.onAfterRender(y,D,H),It.resetDefaultState(),z=-1,q=null,S.pop(),S.length>0?(A=S[S.length-1],re.setTextureUnits(A.state.textureUnits),tt===!0&&ht.setGlobalState(y.clippingPlanes,A.state.camera)):A=null,b.pop(),b.length>0?E=b[b.length-1]:E=null,C!==null&&C.renderEnd()};function ih(D,H,et,Z){if(D.visible===!1)return;if(D.layers.test(H.layers)){if(D.isGroup)et=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(H);else if(D.isLight)A.pushLight(D),D.castShadow&&A.pushShadow(D);else if(D.isSprite){let Vt=H.isArrayCamera?ft:lt;if(!D.frustumCulled||D.intersectsFrustum(Vt)){Z&&zt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ot);let Pt=vt.update(D),Ut=D.material;Ut.visible&&E.push(D,Pt,Ut,et,zt.z,null,H)}}else if(D.isMesh||D.isLine||D.isPoints){let Vt=H.isArrayCamera?ft:lt;if(!D.frustumCulled||D.intersectsFrustum(Vt)){let Pt=vt.update(D),Ut=D.material;if(Z&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),zt.copy(D.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),zt.copy(Pt.boundingSphere.center)),zt.applyMatrix4(D.matrixWorld).applyMatrix4(ot)),Array.isArray(Ut)){let Kt=Pt.groups;for(let ee=0,Me=Kt.length;ee<Me;ee++){let Xt=Kt[ee],xe=Ut[Xt.materialIndex];xe&&xe.visible&&E.push(D,Pt,xe,et,zt.z,Xt,H)}}else Ut.visible&&E.push(D,Pt,Ut,et,zt.z,null,H)}}}let Ct=D.children;for(let Vt=0,Pt=Ct.length;Vt<Pt;Vt++)ih(Ct[Vt],H,et,Z)}function Af(D,H,et,Z){let{opaque:Q,transmissive:Ct,transparent:Vt}=D;A.setupLightsView(et),tt===!0&&ht.setGlobalState(y.clippingPlanes,et),Z&&wt.viewport(it.copy(Z)),Q.length>0&&ao(Q,H,et),Ct.length>0&&ao(Ct,H,et),Vt.length>0&&ao(Vt,H,et),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Ef(D,H,et,Z){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Z.id]===void 0){let Xt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Z.id]=new je(1,1,{generateMipmaps:!0,type:Xt?ei:Wi,minFilter:Jn,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Ct=A.state.transmissionRenderTarget[Z.id],Vt=Z.viewport||it;Ct.setSize(Vt.z*y.transmissionResolutionScale,Vt.w*y.transmissionResolutionScale);let Pt=y.getRenderTarget(),Ut=y.getActiveCubeFace(),Kt=y.getActiveMipmapLevel();y.setRenderTarget(Ct),y.getClearColor(Y),gt=y.getClearAlpha(),gt<1&&y.setClearColor(16777215,.5),y.clear(),jt&&Ot.render(et);let ee=y.toneMapping;y.toneMapping=Ki;let Me=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),A.setupLightsView(Z),tt===!0&&ht.setGlobalState(y.clippingPlanes,Z),ao(D,et,Z),re.updateMultisampleRenderTarget(Ct),re.updateRenderTargetMipmap(Ct),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let xe=0,Ze=H.length;xe<Ze;xe++){let Ge=H[xe],{object:ze,geometry:Ti,material:Ht,group:Bi}=Ge;if(Ht.side===_e&&ze.layers.test(Z.layers)){let Re=Ht.side;Ht.side=Mi,Ht.needsUpdate=!0,Rf(ze,et,Z,Ti,Ht,Bi),Ht.side=Re,Ht.needsUpdate=!0,Xt=!0}}Xt===!0&&(re.updateMultisampleRenderTarget(Ct),re.updateRenderTargetMipmap(Ct))}y.setRenderTarget(Pt,Ut,Kt),y.setClearColor(Y,gt),Me!==void 0&&(Z.viewport=Me),y.toneMapping=ee}function ao(D,H,et){let Z=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Ct=D.length;Q<Ct;Q++){let Vt=D[Q],{object:Pt,geometry:Ut,group:Kt}=Vt,ee=Vt.material;ee.allowOverride===!0&&Z!==null&&(ee=Z),Pt.layers.test(et.layers)&&Rf(Pt,H,et,Ut,ee,Kt)}}function Rf(D,H,et,Z,Q,Ct){C!==null&&Q.isNodeMaterial&&C.setObject(D,Q),D.onBeforeRender(y,H,et,Z,Q,Ct),D.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Q.onBeforeRender(y,H,et,Z,D,Ct),Q.transparent===!0&&Q.side===_e&&Q.forceSinglePass===!1?(Q.side=Mi,Q.needsUpdate=!0,y.renderBufferDirect(et,H,Z,Q,D,Ct),Q.side=Gi,Q.needsUpdate=!0,y.renderBufferDirect(et,H,Z,Q,D,Ct),Q.side=_e):y.renderBufferDirect(et,H,Z,Q,D,Ct),D.onAfterRender(y,H,et,Z,Q,Ct)}function Cf(D){let H=0;for(let et of D)et.texture!==null&&H++;return H}function na(D,H,et){H.isScene!==!0&&(H=Gt);let Z=Wt.get(D),Q=A.state.lights,Ct=A.state.shadowsArray,Vt=Q.state.version,Pt=dt.getParameters(D,Q.state,Ct,H,et,A.state.lightProbeGridArray),Ut=dt.getProgramCacheKey(Pt),Kt=Z.programs;Z.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let ee=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;Z.envMap=U.get(D.envMap||Z.environment,ee),Z.envMapRotation=Z.environment!==null&&D.envMap===null?H.environmentRotation:D.envMapRotation,Kt===void 0&&(D.addEventListener("dispose",fe),Kt=new Map,Z.programs=Kt,Z.programVariants=new Map);let Me=Kt.get(Ut);if(Me!==void 0){if(Z.currentProgram===Me&&Z.lightsStateVersion===Vt)return If(D,Pt),Me}else Pt.uniforms=dt.getUniforms(D),C!==null&&D.isNodeMaterial&&C.build(D,et,Pt),D.onBeforeCompile(Pt,y),Me=dt.acquireProgram(Pt,Ut),Kt.set(Ut,Me),Z.uniforms=Pt.uniforms;let Xt=Z.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xt.clippingPlanes=ht.uniform),If(D,Pt),Z.needsLights=jm(D),Z.lightsStateVersion=Vt,Z.needsLights&&(Xt.ambientLightColor.value=Q.state.ambient,Xt.sunLights.value=Q.state.sun,Xt.sunLightShadows.value=Q.state.sunShadow,Xt.directionalLights.value=Q.state.directional,Xt.directionalLightShadows.value=Q.state.directionalShadow,Xt.spotLights.value=Q.state.spot,Xt.spotLightShadows.value=Q.state.spotShadow,Xt.rectAreaLights.value=Q.state.rectArea,Xt.ltc_1.value=Q.state.rectAreaLTC1,Xt.ltc_2.value=Q.state.rectAreaLTC2,Xt.pointLights.value=Q.state.point,Xt.pointLightShadows.value=Q.state.pointShadow,Xt.hemisphereLights.value=Q.state.hemi,Xt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Xt.sunShadowCascade.value=Q.state.sunShadowCascade,Xt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Xt.spotLightMatrix.value=Q.state.spotLightMatrix,Xt.spotLightMap.value=Q.state.spotLightMap,Xt.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=Cf(A.state.lightProbeGridArray),Z.currentProgram=Me,Z.uniformsList=null,Me}function Xm(D,H,et,Z,Q){let Ct=Wt.get(D),Vt=Ct.currentProgram.id+","+Z+","+Q,Pt=Ct.programVariants.get(Vt);return Pt===void 0?(Pt=na(D,H,et),Ct.programVariants.set(Vt,Pt)):(Ct.currentProgram=Pt,Ct.uniformsList=null,Ct.outputColorSpace=Z,Ct.toneMapping=Q),Pt}function Pf(D){if(D.uniformsList===null){let H=D.currentProgram.getUniforms();D.uniformsList=zr.seqWithValue(H.seq,D.uniforms)}return D.uniformsList}function If(D,H){let et=Wt.get(D);et.outputColorSpace=H.outputColorSpace,et.batching=H.batching,et.batchingColor=H.batchingColor,et.instancing=H.instancing,et.instancingColor=H.instancingColor,et.instancingMorph=H.instancingMorph,et.skinning=H.skinning,et.morphTargets=H.morphTargets,et.morphNormals=H.morphNormals,et.morphColors=H.morphColors,et.morphTargetsCount=H.morphTargetsCount,et.numClippingPlanes=H.numClippingPlanes,et.numIntersection=H.numClipIntersection,et.vertexAlphas=H.vertexAlphas,et.vertexTangents=H.vertexTangents,et.toneMapping=H.toneMapping}function Ym(D,H,et,Z,Q){H.isScene!==!0&&(H=Gt),re.resetTextureUnits();let Ct=H.fog,Vt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Pt=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Se.workingColorSpace,Ut=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Kt=U.get(Z.envMap||Vt,Ut),ee=Z.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Me=!!et.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xt=!!et.morphAttributes.position,xe=!!et.morphAttributes.normal,Ze=!!et.morphAttributes.color,Ge=Ki;Z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ge=y.toneMapping);let ze=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ti=ze!==void 0?ze.length:0,Ht=Wt.get(Z),Bi=A.state.lights;if(tt===!0&&(j===!0||D!==q)){let qe=D===q&&Z.id===z;ht.setState(Z,D,qe)}let Re=!1,Ns=!1;Z.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Bi.state.version||Q.isBatchedMesh&&Ht.batching===!1||!Q.isBatchedMesh&&Ht.batching===!0||Q.isBatchedMesh&&Ht.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ht.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ht.instancing===!1||!Q.isInstancedMesh&&Ht.instancing===!0||Q.isSkinnedMesh&&Ht.skinning===!1||!Q.isSkinnedMesh&&Ht.skinning===!0||Q.isInstancedMesh&&Ht.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ht.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ht.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ht.instancingMorph===!1&&Q.morphTexture!==null||Ht.envMap!==Kt||Z.fog===!0&&Ht.fog!==Ct||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ht.numPlanes||Ht.numIntersection!==ht.numIntersection)||Ht.vertexAlphas!==ee||Ht.vertexTangents!==Me||Ht.morphTargets!==Xt||Ht.morphNormals!==xe||Ht.morphColors!==Ze||Ht.morphTargetsCount!==Ti||Ht.numLightProbeGrids!==Cf(A.state.lightProbeGridArray)?Re=!0:(Ht.outputColorSpace!==Pt||Ht.toneMapping!==Ge)&&(Ns=!0):(Re=!0,Ht.__version=Z.version);let Ai=Ht.currentProgram;(Re===!0||Ns===!0)&&(Ai=Ns===!0?Xm(Z,H,Q,Pt,Ge):na(Z,H,Q),C&&Z.isNodeMaterial&&C.onUpdateProgram(Z,Ai,Ht));let oo=!1,ss=!1,Fs=!1,Ae=Ai.getUniforms(),mi=Ht.uniforms;if(wt.useProgram(Ai.program)&&(oo=!0,ss=!0,Fs=!0),Z.id!==z&&(z=Z.id,ss=!0),oo||q!==D){wt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ae.setValue(G,"projectionMatrix",D.projectionMatrix),Ae.setValue(G,"viewMatrix",D.matrixWorldInverse);let ci=Ae.map.cameraPosition;ci!==void 0&&ci.setValue(G,At.setFromMatrixPosition(D.matrixWorld)),ue.logarithmicDepthBuffer&&Ae.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ae.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),q!==D&&(q=D,ss=!0,Fs=!0)}if(Ht.needsLights&&(Bi.state.sunShadowMap.length>0&&Ae.setValue(G,"sunShadowMap",Bi.state.sunShadowMap,re),Bi.state.directionalShadowMap.length>0&&Ae.setValue(G,"directionalShadowMap",Bi.state.directionalShadowMap,re),Bi.state.spotShadowMap.length>0&&Ae.setValue(G,"spotShadowMap",Bi.state.spotShadowMap,re),Bi.state.pointShadowMap.length>0&&Ae.setValue(G,"pointShadowMap",Bi.state.pointShadowMap,re)),Q.isSkinnedMesh){Ae.setOptional(G,Q,"bindMatrix"),Ae.setOptional(G,Q,"bindMatrixInverse");let qe=Q.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Ae.setValue(G,"boneTexture",qe.boneTexture,re))}Q.isBatchedMesh&&(Ae.setOptional(G,Q,"batchingTexture"),Ae.setValue(G,"batchingTexture",Q._matricesTexture,re),Ae.setOptional(G,Q,"batchingIdTexture"),Ae.setValue(G,"batchingIdTexture",Q._indirectTexture,re),Ae.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ae.setValue(G,"batchingColorTexture",Q._colorsTexture,re));let rn=et.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&O.update(Q,et,Ai),(ss||Ht.receiveShadow!==Q.receiveShadow)&&(Ht.receiveShadow=Q.receiveShadow,Ae.setValue(G,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(mi.envMapIntensity.value=H.environmentIntensity),mi.dfgLUT!==void 0&&(mi.dfgLUT.value=I9()),ss){if(Ae.setValue(G,"toneMappingExposure",y.toneMappingExposure),Ht.needsLights&&Km(mi,Fs),Ct&&Z.fog===!0&&Tt.refreshFogUniforms(mi,Ct),Tt.refreshMaterialUniforms(mi,Z,rt,Mt,A.state.transmissionRenderTarget[D.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let qe=M,ci=0;for(let xn of A.state.lightProbeGridArray)xn.texture!==null&&(qe.textures[ci]=xn.texture,qe.min[ci]=xn.boundingBox.min,qe.max[ci]=xn.boundingBox.max,qe.resolution[ci]=xn.resolution,qe.intensity[ci]=xn.intensity,ci++);for(let xn in qe)qe[xn].length=ci;mi.probesSH.value=qe.textures,mi.probesMin.value=qe.min,mi.probesMax.value=qe.max,mi.probesResolution.value=qe.resolution,mi.probesIntensity.value=qe.intensity}zr.upload(G,Pf(Ht),mi,re)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(zr.upload(G,Pf(Ht),mi,re),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ae.setValue(G,"center",Q.center),Ae.setValue(G,"modelViewMatrix",Q.modelViewMatrix),Ae.setValue(G,"normalMatrix",Q.normalMatrix),Ae.setValue(G,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let qe=Z.uniformsGroups;for(let ci=0,xn=qe.length;ci<xn;ci++){let kf=qe[ci];kt.update(kf,Ai),kt.bind(kf,Ai)}}return Ai}function Km(D,H){D.ambientLightColor.needsUpdate=H,D.sunLights.needsUpdate=H,D.sunLightShadows.needsUpdate=H,D.directionalLights.needsUpdate=H,D.directionalLightShadows.needsUpdate=H,D.pointLights.needsUpdate=H,D.pointLightShadows.needsUpdate=H,D.spotLights.needsUpdate=H,D.spotLightShadows.needsUpdate=H,D.rectAreaLights.needsUpdate=H,D.hemisphereLights.needsUpdate=H}function jm(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(D,H,et){let Z=Wt.get(D);Z.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Wt.get(D.texture).__webglTexture=H,Wt.get(D.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:et,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,H){let et=Wt.get(D);et.__webglFramebuffer=H,et.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(D,H=0,et=0){F=D,N=H,I=et;let Z=null,Q=!1,Ct=!1;if(D){let Pt=Wt.get(D);if(Pt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(G.FRAMEBUFFER,Pt.__webglFramebuffer),it.copy(D.viewport),st.copy(D.scissor),ut=D.scissorTest,wt.viewport(it),wt.scissor(st),wt.setScissorTest(ut),z=-1;return}else if(Pt.__webglFramebuffer===void 0)re.setupRenderTarget(D);else if(Pt.__hasExternalTextures)re.rebindTextures(D,Wt.get(D.texture).__webglTexture,Wt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ee=D.depthTexture;if(Pt.__boundDepthTexture!==ee){if(ee!==null&&Wt.has(ee)&&(D.width!==ee.image.width||D.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(D)}}let Ut=D.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Ct=!0);let Kt=Wt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Kt[H])?Z=Kt[H][et]:Z=Kt[H],Q=!0):D.samples>0&&re.useMultisampledRTT(D)===!1?Z=Wt.get(D).__webglMultisampledFramebuffer:Array.isArray(Kt)?Z=Kt[et]:Z=Kt,it.copy(D.viewport),st.copy(D.scissor),ut=D.scissorTest}else it.copy(X).multiplyScalar(rt).round(),st.copy(V).multiplyScalar(rt).round(),ut=nt;if(et!==0&&(Z=T),wt.bindFramebuffer(G.FRAMEBUFFER,Z)&&wt.drawBuffers(D,Z),wt.viewport(it),wt.scissor(st),wt.setScissorTest(ut),Q){let Pt=Wt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pt.__webglTexture,et)}else if(Ct){let Pt=H;for(let Ut=0;Ut<D.textures.length;Ut++){let Kt=Wt.get(D.textures[Ut]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ut,Kt.__webglTexture,et,Pt)}}else if(D!==null&&et!==0){let Pt=Wt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pt.__webglTexture,et)}z=-1};function Lf(D){let H=Wt.get(D);return(H.__readFormat!==D.format||H.__readType!==D.type)&&(H.__readFormat=D.format,H.__readType=D.type,H.__formatReadable=ue.textureFormatReadable(D.format),H.__typeReadable=ue.textureTypeReadable(D.type)),H}this.readRenderTargetPixels=function(D,H,et,Z,Q,Ct,Vt,Pt=0){if(!(D&&D.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Wt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ut=Ut[Vt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Kt=wt.getBoundFramebuffer(G.READ_FRAMEBUFFER);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);try{let ee=D.textures[Pt],Me=ee.format,Xt=ee.type;D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt);let xe=Lf(ee);if(xe.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=D.width-Z&&et>=0&&et<=D.height-Q&&G.readPixels(H,et,Z,Q,St.convert(Me),St.convert(Xt),Ct)}finally{wt.bindFramebuffer(G.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(D,H,et,Z,Q,Ct,Vt,Pt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Wt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ut=Ut[Vt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(H>=0&&H<=D.width-Z&&et>=0&&et<=D.height-Q){let Kt=wt.getBoundFramebuffer(G.READ_FRAMEBUFFER);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);let ee=D.textures[Pt],Me=ee.format,Xt=ee.type;D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt);let xe=Lf(ee);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ze),G.bufferData(G.PIXEL_PACK_BUFFER,Ct.byteLength,G.STREAM_READ),G.readPixels(H,et,Z,Q,St.convert(Me),St.convert(Xt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(G.READ_FRAMEBUFFER,Kt);let Ge=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await qd(G,Ge,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ze),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ct),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ze),G.deleteSync(Ge),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,H=null,et=0){let Z=Math.pow(2,-et),Q=Math.floor(D.image.width*Z),Ct=Math.floor(D.image.height*Z),Vt=H!==null?H.x:0,Pt=H!==null?H.y:0;re.setTexture2D(D,0),wt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,Vt,Pt,Q,Ct),wt.unbindTexture()},this.copyTextureToTexture=function(D,H,et=null,Z=null,Q=0,Ct=0){let Vt,Pt,Ut,Kt,ee,Me,Xt,xe,Ze,Ge=D.isCompressedTexture?D.mipmaps[Ct]:D.image;if(et!==null)Vt=et.max.x-et.min.x,Pt=et.max.y-et.min.y,Ut=et.isBox3?et.max.z-et.min.z:1,Kt=et.min.x,ee=et.min.y,Me=et.isBox3?et.min.z:0;else{let Ae=Math.pow(2,-Q);Vt=Math.floor(D.width*Ae),Pt=Math.floor(D.height*Ae),D.isDataArrayTexture?Ut=Ge.depth:D.isData3DTexture?Ut=Math.floor(Ge.depth*Ae):Ut=1,Kt=0,ee=0,Me=0}Z!==null?(Xt=Z.x,xe=Z.y,Ze=Z.z):(Xt=0,xe=0,Ze=0);let ze=St.convert(H.format),Ti=St.convert(H.type),Ht;H.isData3DTexture?(re.setTexture3D(H,0),Ht=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(re.setTexture2DArray(H,0),Ht=G.TEXTURE_2D_ARRAY):(re.setTexture2D(H,0),Ht=G.TEXTURE_2D),wt.activeTexture(G.TEXTURE0),wt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),wt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),wt.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Bi=wt.getParameter(G.UNPACK_ROW_LENGTH),Re=wt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ns=wt.getParameter(G.UNPACK_SKIP_PIXELS),Ai=wt.getParameter(G.UNPACK_SKIP_ROWS),oo=wt.getParameter(G.UNPACK_SKIP_IMAGES);wt.pixelStorei(G.UNPACK_ROW_LENGTH,Ge.width),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ge.height),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,Kt),wt.pixelStorei(G.UNPACK_SKIP_ROWS,ee),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,Me);let ss=D.isDataArrayTexture||D.isData3DTexture,Fs=H.isDataArrayTexture||H.isData3DTexture;if(D.isDepthTexture){let Ae=Wt.get(D),mi=Wt.get(H),rn=Wt.get(Ae.__renderTarget),qe=Wt.get(mi.__renderTarget);wt.bindFramebuffer(G.READ_FRAMEBUFFER,rn.__webglFramebuffer),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let ci=0;ci<Ut;ci++)ss&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(D).__webglTexture,Q,Me+ci),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(H).__webglTexture,Ct,Ze+ci)),G.blitFramebuffer(Kt,ee,Kt+Vt,ee+Pt,Xt,xe,Xt+Vt,xe+Pt,G.DEPTH_BUFFER_BIT,G.NEAREST);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||D.isRenderTargetTexture||Wt.has(D)){let Ae=Wt.get(D),mi=Wt.get(H);wt.bindFramebuffer(G.READ_FRAMEBUFFER,L),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,P);for(let rn=0;rn<Ut;rn++)ss?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ae.__webglTexture,Q,Me+rn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ae.__webglTexture,Q),Fs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mi.__webglTexture,Ct,Ze+rn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mi.__webglTexture,Ct),Q!==0?G.blitFramebuffer(Kt,ee,Kt+Vt,ee+Pt,Xt,xe,Xt+Vt,xe+Pt,G.COLOR_BUFFER_BIT,G.NEAREST):Fs?G.copyTexSubImage3D(Ht,Ct,Xt,xe,Ze+rn,Kt,ee,Vt,Pt):G.copyTexSubImage2D(Ht,Ct,Xt,xe,Kt,ee,Vt,Pt);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Fs?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(Ht,Ct,Xt,xe,Ze,Vt,Pt,Ut,ze,Ti,Ge.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Ht,Ct,Xt,xe,Ze,Ge.width,Ge.height,Ut,ze,Ge.data):G.texSubImage3D(Ht,Ct,Xt,xe,Ze,Vt,Pt,Ut,ze,Ti,Ge):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ct,Xt,xe,Vt,Pt,ze,Ti,Ge.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ct,Xt,xe,Ge.width,Ge.height,ze,Ge.data):G.texSubImage2D(G.TEXTURE_2D,Ct,Xt,xe,Vt,Pt,ze,Ti,Ge);wt.pixelStorei(G.UNPACK_ROW_LENGTH,Bi),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ns),wt.pixelStorei(G.UNPACK_SKIP_ROWS,Ai),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,oo),Ct===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Ht),wt.unbindTexture()},this.initRenderTarget=function(D){Wt.get(D).__webglFramebuffer===void 0&&re.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?re.setTextureCube(D,0):D.isData3DTexture?re.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?re.setTexture2DArray(D,0):re.setTexture2D(D,0),wt.unbindTexture()},this.resetState=function(){N=0,I=0,F=null,wt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var In={id:"istanbul",theme:"sahil",bitis:19e3,kisa:12720,w:[[0,11.5],[1150,11],[3032,11.5],[4706,11.5],[12200,11],[12700,9.2],[16500,9.2],[16900,10.5],[19e3,10.5]],ramps:[{s:1050,l:19,d:-5,w:4.6,h:2.7},{s:1750,l:19,d:5,w:4.6,h:2.7},{s:2800,l:19,d:-4.5,w:4.6,h:2.7},{s:6350,l:19,d:5,w:4.6,h:2.7},{s:7050,l:19,d:-5,w:4.6,h:2.7},{s:8150,l:19,d:0,w:4.6,h:2.7},{s:9350,l:19,d:5,w:4.6,h:2.7},{s:12460,l:19,d:4.5,w:4.6,h:2.7},{s:13450,l:19,d:-4,w:4.6,h:2.7},{s:17410,l:19,d:-5,w:4.6,h:2.7},{s:18560,l:19,d:5,w:4.6,h:2.7}],solids:[{k:"varil",s:511,d:-2},{k:"varil",s:516,d:1.3},{k:"varil",s:941,d:5},{k:"blok",s:1321,d:-3.9,w:1.4,l:3.2},{k:"varil",s:2496,d:-2.8},{k:"varil",s:2938,d:1.5},{k:"varil",s:3242,d:-3.2},{k:"varil",s:3247,d:4.3},{k:"varil",s:4473,d:-4.8},{k:"varil",s:4832,d:4.8},{k:"blok",s:5270,d:-5.3,w:1.4,l:3.2},{k:"blok",s:5603,d:-4.5,w:1.4,l:3.2},{k:"blok",s:6050,d:-6.6,w:1.4,l:3.2},{k:"varil",s:6809,d:-3.3},{k:"blok",s:9122,d:-5.9,w:1.4,l:3.2},{k:"varil",s:9574,d:-6.2},{k:"varil",s:9579,d:3.7},{k:"blok",s:9861,d:4,w:1.4,l:3.2},{k:"varil",s:10255,d:-4.3},{k:"varil",s:10260,d:.1},{k:"blok",s:10680,d:5.3,w:1.4,l:3.2},{k:"blok",s:11067,d:4.9,w:1.4,l:3.2},{k:"varil",s:11496,d:4},{k:"varil",s:11811,d:4.5},{k:"varil",s:13047,d:5.5},{k:"varil",s:13052,d:-.6},{k:"blok",s:13381,d:5.4,w:1.4,l:3.2},{k:"blok",s:14251,d:3.5,w:1.4,l:3.2},{k:"blok",s:14586,d:4.4,w:1.4,l:3.2},{k:"varil",s:14973,d:2.2},{k:"varil",s:15413,d:-4.1},{k:"varil",s:15418,d:5.2},{k:"blok",s:15772,d:-4.9,w:1.4,l:3.2},{k:"varil",s:16177,d:-1.9},{k:"varil",s:16182,d:3.4},{k:"varil",s:16542,d:-5.4},{k:"varil",s:16953,d:4.7},{k:"varil",s:16958,d:1.3},{k:"blok",s:17693,d:-4.8,w:1.4,l:3.2},{k:"blok",s:18117,d:-5.3,w:1.4,l:3.2}],hazards:[{k:"yag",s:2115,d:-.5,r:3.8},{k:"yag",s:3675,d:-.6,r:3.8},{k:"yag",s:4128,d:2.5,r:3.8},{k:"yag",s:7208,d:-3.4,r:3.8},{k:"yag",s:7616,d:-3.5,r:3.8},{k:"yag",s:7941,d:-3.6,r:3.8},{k:"yag",s:8352,d:-2.7,r:3.8},{k:"yag",s:8806,d:3,r:3.8},{k:"yag",s:12313,d:.4,r:3.8},{k:"yag",s:13828,d:-.9,r:3.8},{k:"yag",s:17301,d:-3.9,r:3.8},{k:"yag",s:18470,d:.2,r:3.8}],rows:[130,365,600,835,1305,1540,2010,2245,2480,2715,2950,3185,3420,3655,3890,4125,4360,4595,5065,5300,5535,5770,6005,6240,6475,6710,6945,7180,7415,7650,7885,8120,8355,8590,8825,9060,9295,9530,9765,1e4,10235,10470,10705,10940,11175,11410,11645,11880,12115,12350,12585,12820,13290,13525,13760,13995,14230,14465,14700,14935,15170,15640,15875,16110,16345,16580,16815,17050,17285,17520,17755,17990,18225,18460,18695,18930]};In.N="-247343,13806,-684886 334,-26,942 335,-26,942 337,-26,942 335,-24,942 330,-24,944 318,-23,948 299,-21,954 271,-21,963 237,-19,971 197,-18,981 156,-16,987 114,-15,994 75,-14,997 33,-12,999 -11,-11,1000 -55,-10,999 -100,-9,994 -145,-8,990 -187,-6,982 -231,-6,973 -272,-5,962 -306,-4,952 -331,-4,944 -342,-3,940 -345,-3,938 -346,-3,938 -345,-3,939 -345,-3,938 -344,-4,939 -344,-4,940 -342,-4,939 -342,-5,940 -342,-6,940 -346,-6,938 -351,-7,936 -358,-9,934 -365,-9,931 -370,-10,929 -375,-10,927 -376,-12,926 -378,-13,926 -379,-13,926 -381,-14,924 -383,-15,924 -385,-15,923 -384,-16,923 -381,-17,925 -376,-16,927 -369,-17,929 -365,-17,931 -361,-18,932 -359,-17,934 -355,-17,935 -352,-17,936 -349,-17,937 -349,-16,937 -349,-17,937 -351,-16,937 -354,-15,935 -357,-16,934 -360,-15,933 -362,-14,932 -362,-15,932 -362,-14,932 -361,-14,933 -357,-13,934 -352,-14,936 -345,-14,939 -339,-13,940 -335,-14,942 -333,-13,944 -330,-14,943 -330,-14,944 -331,-15,944 -332,-14,943 -337,-16,942 -341,-16,940 -345,-16,939 -350,-18,936 -361,-18,933 -388,-19,921 -434,-19,901 -489,-21,872 -522,-22,853 -490,-22,872 -359,-24,932 -185,-25,980 24,-26,998 257,-27,964 455,-28,888 623,-30,781 741,-31,671 792,-32,610 781,-33,624 765,-35,645 752,-36,659 738,-37,674 719,-39,695 695,-40,719 672,-40,741 646,-42,762 628,-44,779 614,-44,789 596,-45,804 578,-46,815 563,-47,827 546,-48,837 527,-48,850 506,-50,863 488,-49,873 466,-50,884 445,-51,896 425,-51,905 399,-51,917 372,-51,928 359,-52,933 357,-51,935 344,-52,938 316,-51,949 290,-51,957 273,-51,962 254,-51,967 230,-50,974 208,-50,978 200,-50,980 199,-49,980 199,-49,980 198,-49,980 197,-48,980 192,-48,982 187,-47,982 186,-47,982 185,-47,983 186,-46,983 186,-46,982 185,-46,983 186,-45,983 185,-45,982 186,-45,983 185,-44,983 186,-44,982 186,-44,983 185,-44,982 186,-44,983 186,-43,983 189,-44,982 192,-43,981 195,-44,981 195,-43,980 197,-44,981 203,-43,979 217,-44,976 226,-44,974 230,-44,973 230,-45,974 231,-44,973 230,-46,973 234,-45,972 246,-47,969 266,-46,964 281,-48,960 295,-48,956 313,-48,949 324,-50,946 329,-50,945 338,-50,941 358,-52,933 379,-52,926 400,-53,916 416,-53,910 422,-55,906 430,-55,903 456,-56,890 493,-56,870 520,-57,854 537,-57,843 550,-58,835 561,-59,829 573,-59,819 587,-59,810 607,-60,794 626,-60,780 641,-61,768 658,-60,753 677,-61,736 690,-61,724 702,-62,711 712,-61,703 719,-62,695 732,-62,681 747,-62,664 757,-63,654 763,-62,647 774,-63,632 787,-63,617 796,-62,606 799,-64,601 800,-63,601 799,-63,600 800,-63,600 801,-63,600 801,-63,598 801,-63,598 802,-62,599 801,-61,598 801,-61,598 802,-60,598 801,-59,598 801,-58,599 802,-56,598 801,-54,598 801,-53,598 802,-51,598 801,-48,598 801,-46,599 802,-43,598 801,-41,598 802,-38,598 801,-35,598 801,-31,599 802,-29,598 801,-26,598 801,-23,598 802,-19,598 801,-17,598 802,-14,598 802,-12,597 804,-8,595 804,-6,595 804,-4,594 804,-2,595 804,0,594 804,2,595 804,4,594 805,5,595 804,7,594 804,7,594 804,9,595 804,10,594 804,10,595 803,11,596 802,12,598 801,12,598 801,13,599 801,12,599 801,14,599 800,13,598 801,14,600 798,14,602 795,13,606 793,15,610 792,14,611 792,14,610 792,14,611 792,14,611 792,14,610 791,15,612 789,14,613 787,14,618 784,15,620 784,14,621 784,14,622 781,14,624 775,15,631 768,14,641 763,14,647 754,14,656 748,14,665 743,14,668 738,14,675 731,13,683 728,14,685 728,13,686 726,14,688 719,13,694 707,13,708 698,12,716 692,13,721 687,12,728 681,11,731 678,12,736 673,11,740 667,10,744 664,10,748 656,10,755 648,9,762 644,9,764 645,8,765 644,7,765 643,7,765 640,7,769 636,5,772 634,6,773 634,4,773 633,5,774 633,3,775 628,3,778 621,3,784 618,2,786 618,2,786 617,1,787 618,1,786 619,0,786 622,0,783 625,0,780 626,0,779 627,-1,780 627,-1,779 626,-1,779 627,-1,780 626,-2,779 627,-1,780 626,-1,780 626,-2,779 624,-1,782 622,-2,782 621,-1,785 620,-2,784 620,-1,785 620,-1,784 620,-1,785 620,-1,784 620,-1,785 620,0,784 620,-1,785 620,0,785 620,0,784 621,1,785 620,0,784 620,1,785 620,2,784 620,1,785 620,2,784 620,2,785 620,3,785 620,3,784 620,3,785 620,3,784 620,4,785 620,3,784 620,5,785 620,4,784 620,5,785 621,4,785 620,5,784 620,6,785 620,5,784 620,6,785 620,5,784 620,6,785 620,6,784 620,6,785 620,6,785 620,6,784 620,6,785 620,6,784 620,7,785 620,6,784 620,6,785 621,7,784 620,6,785 620,6,784 620,6,785 620,6,785 620,7,784 620,6,785 620,6,784 620,5,785 620,6,784 620,6,785 620,5,784 620,6,785 620,5,785 620,5,784 620,4,785 620,5,784 621,4,785 620,3,784 620,4,785 620,3,784 620,3,785 620,2,785 620,2,784 620,1,785 620,1,784 620,1,785 620,0,784 620,0,785 620,-1,784 620,-1,785 620,-2,785 620,-2,784 621,-2,785 620,-3,784 620,-3,785 620,-3,784 620,-4,785 620,-4,784 620,-5,785 620,-4,785 620,-5,784 620,-6,785 620,-5,784 620,-5,785 620,-6,784 620,-6,785 620,-6,784 620,-6,785 621,-6,785 620,-6,784 620,-6,785 620,-7,784 620,-6,785 620,-7,784 620,-6,785 620,-7,784 620,-6,785 620,-7,784 620,-7,785 620,-7,785 620,-7,784 620,-7,785 620,-7,784 620,-7,785 620,-7,784 621,-8,785 620,-8,784 620,-7,785 620,-8,785 620,-9,784 620,-8,785 620,-9,784 620,-9,785 620,-9,784 620,-10,785 620,-10,784 620,-10,785 620,-10,785 620,-11,784 620,-11,785 620,-12,784 620,-12,785 618,-12,786 616,-13,788 612,-13,791 612,-13,791 611,-13,791 612,-14,791 611,-14,792 612,-15,791 612,-14,791 611,-15,791 612,-15,791 611,-15,792 612,-15,791 611,-16,791 612,-15,791 611,-16,791 612,-15,792 612,-16,791 611,-15,791 612,-15,791 611,-16,791 612,-15,792 611,-14,791 611,-15,792 610,-14,792 609,-14,793 609,-14,793 609,-13,794 606,-12,795 603,-12,798 602,-12,798 602,-10,799 602,-11,798 602,-9,799 602,-8,798 602,-8,799 603,-7,798 609,-6,793 620,-5,784 626,-5,780 629,-3,778 629,-2,777 628,-2,778 629,0,778 629,0,777 628,1,778 629,2,778 626,3,780 614,3,789 594,4,804 581,5,814 577,6,817 578,6,816 580,6,814 585,7,812 585,8,810 585,7,811 582,9,813 579,8,816 578,9,816 575,9,818 563,9,827 533,9,845 506,10,863 496,10,868 493,9,871 487,10,873 484,10,875 482,10,876 481,10,877 478,10,878 473,10,881 470,10,883 468,10,884 467,11,884 460,10,888 443,10,896 427,10,904 422,10,907 421,11,907 420,10,908 420,10,907 415,11,910 405,10,915 398,10,917 397,11,918 396,11,918 394,10,919 389,11,921 385,11,923 383,12,924 381,11,925 368,12,929 347,12,938 333,13,943 329,12,944 329,14,945 328,14,944 325,14,946 315,15,949 303,16,953 297,16,955 288,17,958 271,18,962 255,19,967 251,20,968 250,20,968 251,22,969 249,22,968 248,24,969 240,24,970 230,25,974 224,26,974 224,27,975 224,28,974 223,28,975 222,29,975 210,29,978 186,29,983 164,30,986 158,30,987 155,30,988 144,31,990 125,30,992 112,30,994 110,30,994 109,29,994 109,29,994 109,29,994 103,29,994 84,28,997 64,28,998 55,27,998 53,27,999 53,27,998 52,27,999 47,26,999 43,27,999 40,26,999 39,27,1000 40,26,999 39,27,999 40,27,999 39,28,999 40,28,1000 40,28,999 39,29,999 41,30,999 43,30,999 45,30,999 47,32,999 46,32,999 48,33,999 51,33,999 62,34,998 77,35,997 82,35,996 83,36,997 84,36,996 83,37,997 84,37,996 86,38,997 90,37,996 92,38,995 94,39,996 95,38,995 103,38,995 117,38,993 129,39,992 140,38,990 145,38,989 147,38,990 152,38,988 158,38,987 161,37,987 162,38,987 162,37,987 162,37,987 161,37,987 156,36,987 147,37,990 143,36,989 145,36,990 156,36,987 173,36,985 185,36,983 195,36,981 208,36,978 218,35,976 221,36,975 221,36,976 224,36,974 233,36,972 246,35,970 251,36,968 253,36,967 252,35,968 252,35,968 252,36,967 252,34,968 252,35,968 253,35,967 260,34,966 268,33,963 273,33,962 275,33,962 275,32,961 278,32,961 290,30,957 301,30,953 308,29,952 308,29,951 313,27,950 320,27,947 326,25,946 327,24,945 328,24,945 327,22,944 332,21,944 355,20,935 398,19,917 419,18,908 410,17,912 401,15,916 400,15,917 404,13,914 420,12,908 441,11,897 452,10,893 452,10,891 452,8,892 450,7,894 447,6,894 449,6,893 463,4,887 485,4,874 499,4,867 503,2,864 502,2,865 503,2,864 503,1,865 504,1,864 506,1,862 509,0,861 511,0,859 511,0,860 511,0,859 513,-1,859 518,0,855 524,0,852 526,0,850 531,-1,848 544,0,839 560,0,828 569,1,823 570,0,821 571,1,821 578,1,816 592,1,806 607,2,794 622,2,784 636,2,772 635,3,772 625,3,781 619,4,785 618,4,786 617,4,787 618,5,786 620,6,785 628,6,778 638,6,770 642,8,767 640,8,768 638,8,771 636,10,771 638,10,770 641,11,768 645,12,764 656,13,755 667,14,745 671,15,741 672,16,740 672,17,741 674,18,739 682,19,731 695,20,719 704,21,710 707,22,707 707,24,707 708,24,707 708,26,706 711,26,703 715,28,700 716,28,698 716,29,698 716,30,698 716,31,698 716,31,698 716,31,698 716,32,698 718,32,696 724,32,690 731,32,683 734,32,679 734,32,678 735,31,678 735,31,679 735,30,678 735,30,678 734,28,679 735,28,678 735,26,678 735,25,678 735,24,679 735,22,678 734,21,678 735,19,678 735,17,679 735,15,678 735,14,678 734,12,679 735,10,678 735,7,678 735,6,678 735,4,679 734,1,678 735,0,678 735,-3,679 735,-5,678 735,-6,678 734,-9,678 735,-11,679 735,-13,678 734,-14,679 731,-17,682 726,-18,688 723,-20,691 722,-22,692 721,-23,693 720,-24,694 715,-26,699 711,-28,703 710,-28,704 709,-29,705 710,-31,705 709,-31,705 710,-31,705 709,-32,704 709,-33,705 712,-32,703 717,-33,697 726,-33,687 731,-33,683 732,-32,682 731,-33,681 732,-32,682 731,-31,682 732,-31,681 732,-30,682 731,-30,682 732,-29,682 731,-28,682 731,-28,683 729,-27,684 729,-26,684 729,-26,685 729,-25,685 728,-25,685 729,-24,685 728,-24,686 727,-24,685 728,-23,686 728,-24,686 727,-24,687 720,-24,693 710,-24,704 703,-24,711 702,-25,713 701,-26,713 701,-27,714 697,-27,716 692,-29,722 686,-29,728 677,-31,735 664,-31,748 651,-33,760 638,-35,770 619,-36,785 602,-37,798 590,-39,808 572,-40,820 553,-41,833 547,-43,837 540,-45,842 520,-45,854 486,-48,874 467,-48,884 459,-50,889 443,-51,896 422,-52,907 410,-53,912 398,-54,917 376,-55,927 355,-56,935 344,-56,938 328,-58,945 301,-58,954 285,-58,958 274,-60,962 256,-59,967 238,-60,971 226,-61,974 205,-60,979 180,-61,984 165,-61,986 149,-61,989 122,-62,992 97,-61,995 82,-62,997 64,-61,998 48,-61,999 22,-62,999 -15,-61,1000 -41,-61,999 -53,-60,999 -72,-61,997 -94,-60,996 -107,-60,994 -116,-59,993 -133,-60,992 -146,-58,989 -150,-59,988 -156,-58,988 -169,-57,986 -185,-57,983 -193,-57,981 -200,-57,980 -217,-56,976 -236,-56,971 -245,-55,970 -252,-56,968 -266,-56,964 -274,-55,961 -277,-56,961 -280,-56,960 -291,-57,957 -305,-57,952 -315,-57,949 -319,-59,948 -322,-58,947 -326,-60,945 -335,-61,943 -345,-62,938 -351,-63,937 -351,-64,936 -351,-65,936 -351,-67,936 -352,-68,937 -351,-69,936 -351,-70,936 -351,-72,937 -352,-72,936 -353,-74,935 -355,-75,935 -355,-75,935 -355,-76,935 -355,-76,935 -356,-77,934 -354,-76,935 -354,-77,936 -353,-76,935 -353,-76,936 -353,-75,936 -352,-75,935 -353,-73,936 -353,-71,936 -352,-70,936 -351,-69,936 -350,-66,937 -350,-65,937 -351,-62,936 -352,-60,936 -354,-58,936 -354,-55,935 -354,-53,935 -350,-50,937 -338,-48,941 -325,-46,945 -319,-43,948 -318,-41,948 -319,-38,948 -324,-37,946 -339,-34,941 -352,-33,936 -359,-31,933 -361,-30,933 -368,-29,930 -378,-27,925 -386,-27,923 -389,-26,921 -399,-26,917 -411,-25,912 -417,-26,909 -417,-26,908 -418,-26,909 -418,-26,908 -419,-28,908 -432,-28,902 -474,-29,881 -531,-30,847 -560,-31,828 -569,-32,823 -580,-34,814 -604,-35,797 -650,-36,760 -701,-37,712 -732,-38,681 -747,-40,666 -751,-41,660 -751,-42,660 -752,-43,659 -755,-44,656 -764,-44,645 -772,-46,636 -766,-46,642 -749,-46,663 -737,-47,677 -733,-47,679 -734,-47,679 -733,-47,681 -723,-47,691 -690,-47,723 -646,-46,763 -623,-46,783 -618,-45,786 -618,-45,786 -614,-44,789 -601,-43,799 -583,-42,813 -571,-41,821 -559,-40,829 -549,-39,836 -544,-38,839 -539,-37,842 -520,-35,854 -494,-34,870 -473,-33,880 -462,-32,888 -441,-30,897 -387,-29,922 -311,-28,950 -248,-27,968 -180,-25,984 -97,-24,995 -13,-23,1000 48,-22,998 87,-21,996 141,-20,990 218,-19,976 292,-18,956 347,-17,938 372,-16,928 389,-16,921 407,-14,914 436,-14,900 484,-13,874 545,-12,839 617,-11,786 678,-11,734 719,-10,696 749,-9,663 770,-9,637 785,-7,620 793,-7,608 810,-7,587 851,-6,524 894,-5,447 918,-4,398 939,-3,341 962,-3,276 971,-2,237 980,-2,200 988,-1,154 992,0,126 995,1,97 999,1,32 999,2,-38 998,3,-70 995,3,-94 993,4,-125 987,4,-156 982,5,-187 981,5,-198 982,6,-187 985,6,-175 985,6,-173 985,6,-172 985,7,-173 984,7,-177 983,7,-184 983,6,-182 988,7,-152 995,7,-98 999,7,-52 1000,7,-7 999,7,42 996,6,85 991,6,135 983,6,181 974,6,228 959,6,283 950,5,313 945,5,325 937,5,349 925,5,380 919,4,395 914,4,405 907,4,421 899,4,438 896,3,444 896,4,445 896,3,445 895,3,444 896,2,445 896,3,445 896,2,443 902,3,432 918,2,396 936,2,353 943,2,332 945,1,328 944,2,328 945,2,328 944,1,328 943,1,333 934,1,357 917,1,400 901,1,433 895,1,446 892,1,452 892,1,453 891,0,453 892,0,453 891,1,453 892,0,453 893,0,450 894,0,447 897,0,442 898,0,441 897,0,441 898,-1,441 897,0,441 898,0,441 897,-1,441 898,0,442 896,-1,444 895,0,446 894,0,446 895,-1,447 895,0,446 895,-1,447 895,0,446 894,0,447 895,0,446 895,-1,447 895,0,446 894,0,447 895,0,446 895,1,447 895,0,447 894,0,446 895,1,447 895,1,446 895,1,447 895,1,446 894,1,447 895,1,446 895,2,447 895,2,446 894,2,447 895,2,446 895,3,447 895,3,446 894,3,448 887,4,461 863,3,505 828,4,562 807,5,590 801,5,598 800,5,600 799,6,601 801,6,598 814,6,581 852,7,524 891,8,454 906,7,422 910,9,415 914,8,407 918,10,396 920,9,392 920,10,392 920,11,391 920,11,393 914,11,405 897,12,441 868,12,497 834,13,552 812,13,583 806,13,592 795,14,606 768,14,640 725,14,689 665,15,747 582,14,812 503,15,864 434,15,901 353,15,935 298,14,954 294,15,956 313,15,950 321,14,947 344,14,939 409,14,912 476,13,879 536,13,844 595,13,804 656,12,755 713,11,700 755,11,656 774,11,632 780,10,626 777,10,630 761,10,649 731,9,682 687,9,726 623,8,782 545,9,838 477,8,879 418,9,908 366,9,930 334,9,943 338,10,941 354,10,935 355,11,935 341,12,940 327,14,945 323,14,946 321,16,948 310,17,950 281,19,960 252,21,968 243,23,970 241,24,970 240,27,971 235,29,972 219,32,976 185,33,982 146,36,990 122,38,992 106,41,994 90,43,996 79,45,997 63,48,998 47,50,999 37,52,999 26,54,1000 7,55,1000 -24,58,1000 -93,59,995 -190,61,981 -311,63,950 -426,63,904 -480,65,877 -488,65,873 -472,67,882 -437,66,899 -409,68,912 -403,67,916 -401,68,916 -401,67,916 -401,67,916 -401,67,916 -402,67,916 -405,65,914 -414,65,910 -444,64,896 -495,63,869 -556,62,831 -622,61,783 -669,59,743 -693,58,721 -718,57,696 -743,56,668 -783,54,622 -841,52,540 -871,51,491 -878,49,479 -897,48,442 -930,47,366 -961,45,274 -976,43,220 -978,42,208 -978,40,207 -979,39,207 -978,38,207 -978,36,207 -979,35,207 -978,34,205 -981,32,197 -984,31,180 -986,30,165 -986,29,163 -985,28,175 -978,27,208 -969,25,246 -965,25,262 -962,24,273 -955,23,299 -941,22,337 -931,22,365 -928,20,373 -927,20,375 -927,20,375 -927,18,375 -927,18,375 -927,18,375 -927,17,375 -926,16,377 -924,16,382 -917,15,400 -898,15,439 -853,15,521 -729,14,680 -501,13,861 -342,13,940 -314,13,949 -355,12,935 -402,11,915 -427,11,904 -437,11,900 -441,10,898 -441,9,897 -444,9,896 -450,8,893 -460,7,888 -466,7,885 -468,7,884 -467,5,884 -468,5,884 -467,4,883 -468,4,884 -468,2,884 -467,2,884 -468,1,884 -468,1,884 -467,-1,884 -468,-1,884 -467,-2,884 -468,-2,884 -467,-4,884 -465,-4,885 -450,-6,893 -382,-5,924 -232,-7,971 -54,-8,997 153,-8,986 416,-9,905 611,-9,790 747,-11,662 850,-11,526 899,-12,438 911,-12,412 913,-13,407 914,-13,406 913,-14,407 914,-15,407 913,-14,407 913,-16,408 914,-15,406 916,-16,401 918,-16,397 919,-16,394 919,-16,394 919,-17,394 920,-16,394 919,-16,393 920,-16,392 919,-16,394 919,-16,394 919,-15,394 921,-15,391 923,-14,383 931,-14,367 937,-14,348 944,-13,332 947,-12,319 951,-12,311 952,-12,303 954,-11,301 954,-10,300 953,-10,303 953,-9,304 952,-9,306 950,-8,312 949,-8,315 950,-7,314 951,-7,308 953,-7,303 953,-6,302 954,-5,301 954,-6,300 954,-5,297 956,-4,295 956,-5,293 956,-4,293 956,-4,293 957,-3,291 958,-3,287 959,-3,284 960,-2,281 961,-2,274 963,-2,271 963,-1,269 963,-1,268 964,0,267 965,0,262 967,0,255 970,2,246 971,2,239 971,2,238 971,3,239 971,4,240 970,4,240 969,5,247 954,5,299 889,6,454 776,6,627 635,7,771 440,7,895 213,7,974 3,8,999 -197,8,978 -384,8,922 -467,9,885 -481,8,876 -483,8,876 -483,8,875 -483,7,876 -483,8,876 -483,6,875 -482,7,876 -481,5,877 -482,5,876 -483,4,876 -483,4,876 -483,2,875 -483,2,876 -483,0,876 -483,0,875 -483,-2,876 -483,-3,875 -483,-4,876 -483,-5,876 -483,-6,875 -483,-8,876 -478,-8,878 -471,-10,883 -434,-11,900 -346,-12,938 -334,-14,942 -405,-14,914 -432,-15,902 -436,-17,900 -435,-17,900 -437,-19,900 -440,-19,898 -446,-21,895 -448,-21,894 -451,-22,892 -456,-23,891 -460,-23,888 -462,-24,886 -465,-25,886 -477,-26,879 -523,-26,851 -628,-27,778 -756,-27,650 -888,-28,458 -836,-28,544 -700,-29,712 -515,-29,853 -302,-29,952 -99,-30,993 123,-30,990 89,-31,993 -187,-31,980 -375,-31,926 -460,-31,888 -487,-32,873 -493,-31,870 -494,-32,870 -494,-33,869 -495,-32,869 -494,-33,870 -494,-32,869 -495,-33,869 -494,-33,869 -493,-34,870 -490,-33,872 -483,-33,876 -479,-34,878 -478,-33,878 -478,-34,878 -478,-33,879 -478,-34,878 -478,-33,878 -480,-34,878 -486,-33,874 -498,-33,867 -507,-34,861 -516,-33,857 -526,-33,851 -535,-32,845 -537,-33,843 -537,-32,844 -537,-32,843 -538,-31,844 -537,-31,843 -535,-31,845 -533,-30,846 -530,-30,848 -530,-30,848 -529,-29,848 -530,-29,849 -530,-28,848 -530,-28,848 -533,-27,846 -540,-27,841 -546,-26,838 -548,-26,836 -552,-26,834 -555,-25,832 -556,-25,831 -557,-24,831 -556,-24,831 -556,-24,831 -557,-23,831 -557,-24,830 -561,-23,828 -566,-23,824 -569,-22,823 -569,-23,823 -568,-22,822 -569,-23,822 -569,-22,823 -569,-22,822 -569,-23,822 -571,-22,822 -574,-23,819 -577,-23,816 -579,-22,816 -578,-23,815 -579,-23,816 -579,-24,815 -579,-23,815 -579,-24,816 -578,-23,816 -577,-25,817 -571,-24,820 -566,-24,825 -563,-25,826 -563,-25,827 -563,-25,826 -563,-26,827 -563,-25,826 -563,-26,827 -563,-26,826 -563,-26,827 -563,-26,826 -563,-26,826 -565,-26,826 -565,-26,825 -566,-27,824 -568,-26,823 -582,-26,814 -640,-25,767 -751,-26,658 -857,-25,512 -944,-25,320 -996,-25,50 -984,-25,-170 -943,-24,-330 -957,-23,-287 -993,-23,-96 -994,-23,96 -938,-22,337 -820,-21,568 -696,-21,716 -541,-21,838 -381,-19,924 -311,-20,951 -300,-18,953 -303,-18,954 -328,-18,944 -404,-17,914 -484,-16,875 -515,-16,858 -511,-15,859 -476,-15,879 -429,-14,904 -404,-14,914 -398,-13,918 -399,-13,917 -398,-12,917 -397,-13,918 -391,-12,920 -370,-11,929 -345,-11,939 -333,-12,943 -329,-10,944 -314,-11,949 -281,-11,960 -223,-11,974 -129,-10,992 -26,-11,999 32,-10,999 44,-11,999 46,-11,999 48,-11,999 50,-11,999 51,-12,999 53,-12,998 52,-12,999 52,-12,999 52,-13,998 54,-13,999 60,-14,998 74,-15,997 111,-14,994 196,-16,980 354,-16,933 579,-16,811 749,-17,661 809,-18,588 820,-18,572 823,-19,568 824,-19,566 825,-20,566 824,-20,565 825,-21,566 825,-22,566 824,-21,565 826,-22,565 826,-23,563 828,-22,561 829,-23,559 831,-23,557 832,-23,555 832,-24,554 833,-23,553 833,-23,554 833,-23,553 833,-23,553 834,-23,553 833,-22,552 834,-22,552 832,-22,554 832,-21,556 833,-21,554 838,-20,544 853,-20,522 885,-19,466 927,-18,372 964,-18,264 988,-17,153 998,-17,48 999,-16,-47 992,-15,-124 985,-14,-174 980,-14,-198 979,-13,-203 980,-13,-201 982,-12,-189 988,-11,-148 998,-11,-71 999,-10,27 991,-9,129 974,-9,226 949,-8,313 916,-8,401 863,-7,504 795,-7,605 750,-6,661 735,-6,678 730,-5,684 723,-5,691 717,-4,697 715,-4,699 715,-4,699 712,-3,702 709,-2,706 709,-3,705 714,-2,700 718,-1,696 719,-1,695 719,-1,694 721,0,694 724,-1,690 727,1,686 729,0,685 727,1,686 725,1,689 723,1,691 723,2,691 722,1,692 724,2,689 728,2,686 724,2,690 689,3,724 628,2,778 586,3,810 576,2,818 571,3,821 551,3,834 511,3,860 478,3,878 459,3,889 428,3,903 389,3,921 355,3,935 339,3,941 336,3,942 335,4,942 331,3,944 329,4,944 328,3,945 327,4,945 328,4,944 327,4,945 328,4,945 327,4,945 328,5,945 327,4,945 328,5,944 331,4,944 334,5,943 342,5,939 372,4,928 437,5,900 516,5,856 582,4,813 636,5,771 677,4,736 703,5,711 718,4,696 727,3,687 728,4,686 728,3,685 728,3,685 729,3,685 728,2,686 728,2,685 728,1,686 727,1,686 727,1,687 727,0,686 727,-1,687 727,-1,687 727,-2,687 728,-3,685 735,-3,678 755,-3,656 792,-4,610 843,-5,538 887,-5,460 925,-6,380 952,-6,304 975,-7,220 993,-7,116 999,-7,34 999,-8,-35 996,-8,-92 989,-8,-149 982,-9,-188 982,-9,-189 988,-9,-153 994,-9,-106 999,-9,-49 999,-9,24 992,-9,119 978,-8,208 964,-9,268 942,-8,332 900,-8,435 848,-7,530 826,-6,564 822,-6,570 821,-5,570 821,-4,571 817,-3,576 808,-2,590 799,-2,601 796,-1,605 796,-1,605 796,0,606 796,-1,606 796,0,605 796,0,605 798,0,603 799,0,601 801,0,598 803,0,597 804,0,594 804,0,594 805,0,594 805,0,594 804,0,593 805,0,594 805,0,594 804,0,594 805,0,593 805,0,594 804,0,594 805,0,593 805,0,594 805,0,594 804,0,593 805,0,594 805,0,594 804,0,593 805,0,594 805,0,594 804,0,593 805,0,594 805,0,594 805,0,593 804,0,594 806,0,593 809,0,587 817,0,577 824,0,567 831,0,555 846,0,534 869,0,495 894,0,448 918,0,394 948,0,318 973,0,228 987,0,160 994,0,111 998,0,58 1000,0,2 998,0,-69 989,0,-146 978,0,-204 970,0,-245 962,0,-272 959,1,-284 958,0,-287 957,1,-289 957,1,-291 956,1,-293 956,2,-292 957,2,-293 956,4,-293 956,4,-292 956,4,-293 957,5,-292 956,6,-293 956,7,-293 956,7,-292 956,8,-293 957,8,-292 956,8,-293 956,9,-293 956,9,-292 957,10,-293 956,9,-292 956,10,-293 956,10,-295 954,10,-297 954,10,-300 954,10,-301 954,9,-301 953,10,-301 955,9,-299 957,9,-289 967,9,-255 979,8,-200 991,8,-131 998,8,-64 1000,7,-4 998,7,54 994,6,111 986,5,169 971,5,235 954,5,301 933,4,360 912,4,408 896,3,446 884,3,467 875,2,484 861,1,508 841,2,541 814,0,581 789,1,614 771,0,637 750,0,661 714,-1,700 671,-1,742 641,-1,767 624,-2,781 605,-1,796 581,-2,814 561,-3,828 538,-2,843 508,-3,861 472,-2,882 445,-3,895 443,-3,897 444,-3,896 440,-3,898 434,-4,901 432,-3,901 434,-3,902 434,-4,900 431,-3,903 423,-3,906 415,-3,910 408,-3,913 410,-3,912 424,-3,906 440,-3,898 466,-3,884 532,-2,846 632,-2,774 722,-2,692 787,-2,615 844,-2,537 888,-2,458 926,-1,377 957,-2,288 981,-1,189 997,-1,83 999,-1,-9 997,-1,-74 992,-1,-130 986,-1,-166 984,-1,-176 984,0,-178 984,-2,-178 984,-1,-180 983,-1,-185 982,-1,-188 982,-2,-188 983,-2,-184 984,-2,-179 987,-2,-160 992,-2,-122 998,-3,-74 999,-3,-36 1000,-3,-5 997,-4,62 987,-3,163 971,-4,236 957,-4,291 939,-5,343 929,-4,371 922,-4,386 917,-5,399 918,-4,397 927,-5,376 949,-5,311 981,-4,189 999,-4,40 998,-5,-62 994,-4,-107 992,-4,-124 992,-4,-128 993,-4,-114 997,-3,-79 1000,-3,-20 997,-4,68 986,-2,165 966,-3,257 931,-2,362 897,-2,443 876,-2,482 856,-2,516 812,-1,583 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,10,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,10,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,10,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,10,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,10,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,10,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,10,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,10,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,10,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,10,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,10,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,10,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,10,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -450,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,10,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,10,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,10,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,10,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-893 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-893 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 -449,9,-894 -450,9,-893 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -450,9,-894 -449,9,-894 -449,9,-894 -449,9,-894 -449,9,-893 -449,9,-894 -449,9,-894 -449,10,-894 -449,9,-894 342,-11,940 334,-13,942 330,-15,944 329,-16,945 329,-18,944 330,-20,944 331,-20,943 332,-22,944 334,-23,943 334,-24,942 337,-25,942 338,-25,941 339,-26,940 340,-27,941 339,-27,941 337,-27,941 334,-27,943 333,-27,942";var ki=[{id:"neon",name:"Metropol",info:"G\xFCn bat\u0131m\u0131nda \u015Fehir. T\xFCnel, geni\u015F bulvar, rampalar. Dengeli.",theme:"neon",shift:.045,P:[[-250,0,-205],[-60,0,-212],[130,0,-210],[270,2,-195],[345,6,-125],[320,10,-30],[215,12,12],[178,9,90],[250,5,165],[235,2,255],[110,0,280],[10,3,205],[-60,7,105],[-150,8,115],[-200,5,225],[-310,1,245],[-385,0,130],[-375,0,-90],[-335,0,-180]],w:[[0,11],[260,12.5],[360,11],[1560,11],[1650,13],[2120,13],[2210,11]],tunnel:[1890,2060],alt:{a:392,b:712,o:31,w:5.6,ease:88},ramps:[{s:205,l:17,d:-5.5,w:4,h:2.3},{s:548,l:15,d:31,w:4.2,h:2.3,alt:1},{s:1262,l:15,d:4.5,w:4.2,h:2.1},{s:1745,l:19,d:0,w:4.6,h:2.9}],solids:[{k:"blok",s:905,d:0,w:1.4,l:3.2},{k:"blok",s:1090,d:-6.6,w:1.4,l:3.2},{k:"varil",s:1480,d:3},{k:"varil",s:1484,d:-4}],hazards:[],rows:[120,330,820,985,1160,1400,1600,1850,2085,2290]},{id:"sahil",name:"Coastal Run",info:"A\xE7\u0131k havada sahil yolu. Uzun d\xFCzl\xFCkler, k\xF6pr\xFCler. Y\u0131k\u0131k k\xF6pr\xFC kestirme ama riskli.",theme:"sahil",shift:.03,P:[[-430,4,-250],[-200,4,-262],[60,4,-258],[300,5,-250],[440,8,-190],[470,14,-60],[410,20,50],[300,24,85],[215,21,160],[250,14,260],[170,9,335],[20,7,330],[-120,8,262],[-190,12,150],[-290,14,95],[-400,11,150],[-500,7,120],[-545,5,0],[-530,4,-150]],w:[[0,12.5],[640,12.5],[760,10],[1160,10],[1300,12],[1800,12],[1900,10.5],[2400,10.5],[2520,12.5]],bridges:[[300,560],[1470,1700]],alt:{a:1890,b:2215,o:-36,w:6,ease:92,gap:[2052,2102]},ramps:[{s:2033,l:19,d:-36,w:5.6,h:1.9,alt:1},{s:455,l:19,d:6.5,w:4.6,h:2.8},{s:1610,l:18,d:-5,w:4.6,h:2.7}],solids:[{k:"blok",s:880,d:5.2,w:1.3,l:3},{k:"blok",s:1250,d:-4,w:1.3,l:3}],hazards:[{k:"yag",s:1075,d:-3.5,r:4},{k:"yag",s:2440,d:4,r:4.2}],rows:[140,360,700,960,1330,1520,1800,1985,2330,2560]},{id:"sanayi",name:"Industrial Zone",info:"Kapal\u0131 havada liman ve fabrikalar. Dar ge\xE7itler, alevler, variller. Kestirme \xE7ok, hata affetmez.",theme:"sanayi",shift:.04,P:[[-190,0,-190],[-40,0,-196],[110,0,-190],[205,1,-150],[222,3,-55],[150,5,5],[60,5,20],[25,4,90],[95,2,140],[205,1,165],[215,0,255],[110,0,295],[-30,0,285],[-115,2,225],[-130,4,130],[-205,4,75],[-300,2,95],[-355,0,20],[-335,0,-95],[-280,0,-170]],w:[[0,10.5],[210,10.5],[290,9],[520,9],[600,10],[700,8.2],[830,8.2],[920,10],[1180,10],[1260,9.2],[1420,9.2],[1500,9.6],[1750,10.5]],alt:{a:948,b:1238,o:28,w:5.4,ease:76},ramps:[{s:150,l:15,d:5,w:3.8,h:2.2},{s:1085,l:15,d:28,w:4.4,h:2.3,alt:1},{s:1585,l:17,d:-4,w:4.2,h:2.6}],solids:[{k:"konteyner",s:372,d:-5.4,w:1.4,l:6.2},{k:"konteyner",s:462,d:5.4,w:1.4,l:6.2},{k:"konteyner",s:1375,d:-5.4,w:1.4,l:6.2},{k:"varil",s:655,d:3},{k:"varil",s:660,d:-3.6},{k:"varil",s:1010,d:0},{k:"varil",s:1160,d:-5},{k:"varil",s:1164,d:5},{k:"varil",s:1700,d:0},{k:"varil",s:1703,d:4.5},{k:"blok",s:1505,d:3.5,w:1.4,l:3}],hazards:[{k:"alev",s:765,d:-3.6,r:3.1,t:0},{k:"alev",s:800,d:3.6,r:3.1,t:2.1},{k:"alev",s:1120,d:3.5,r:3.6,t:1},{k:"yag",s:565,d:-2.5,r:3.8},{k:"yag",s:1460,d:2.5,r:3.6}],rows:[105,300,540,720,880,1055,1290,1440,1650,1790]},{id:"istanbul",name:"\u0130stanbul",info:"Ger\xE7ek \u0130stanbul yolu, tek y\xF6n, 19 km. Zincirlikuyu, 15 Temmuz \u015Eehitler K\xF6pr\xFCs\xFC, E-5, G\xF6ztepe, Caddebostan sahili, Bostanc\u0131.",vitrin:3080},{id:"kadikoy",name:"Kad\u0131k\xF6y - Bostanc\u0131",info:"Ger\xE7ek \u0130stanbul yolu, tek y\xF6n, 6 km. G\xF6ztepe, Ba\u011Fdat Caddesi, Caddebostan sahili, Bostanc\u0131.",vitrin:4700,bas:In.kisa}];for(let s of ki)if(s.vitrin){let t=s.bas||0,e=i=>i.filter(n=>n.s>=t+40).map(n=>({...n,s:n.s-t}));Object.assign(s,{theme:"sahil",dosya:"p3",nokta:In.N,bas:t,bitis:In.bitis-t,w:In.w.map(([i,n])=>[Math.max(0,i-t),n]),ramps:e(In.ramps),hazards:e(In.hazards),solids:In.solids.map((i,n)=>({...i,n})).filter(i=>i.s>=t+40).map(i=>({...i,s:i.s-t})),rows:In.rows.filter(i=>i>t+90).map(i=>i-t)})}var Pu=s=>ki[s].bitis?Math.round(ki[s].bitis/1e3)+" km":"",xt=null,ae=0,te=0,ve=2,De,Li,Ne,xi,vi,Ye,cc,Ce,Hi,Cp=s=>{let t=s.split(/[ ,]/),e=new Float64Array(t.length);for(let i=0;i<t.length;i++)e[i]=(i>2?e[i-3]:0)+t[i]/100;return e};function Pp(s){let t=ki[s],e=[];if(t.nokta){let i=Cp(t.nokta);for(let n=t.bas/10;n<=(t.bas+t.bitis)/10;n+=12)e.push([i[n*3],i[n*3+2]])}else{let i=new Tr(t.P.map(n=>new W(...n)),!0,"centripetal");for(let n=0;n<120;n++){let r=i.getPointAt((n/120+t.shift)%1);e.push([r.x,r.z])}}return e}var Cu=-1,bs=s=>(s%te+te)%te,L9=(s,t)=>{if(t<s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<s[e][0]){let i=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return s[e-1][1]+(s[e][1]-s[e-1][1])*i*i*(3-2*i)}return s[s.length-1][1]},Rp=s=>(s=s<0?0:s>1?1:s,s*s*s*(s*(s*6-15)+10)),Je=s=>{let t=xt.alt;return!t||s<t.a||s>t.b?NaN:t.o*Rp((s-t.a)/t.ease)*Rp((t.b-s)/t.ease)};function xs(s){if(s=ki[s]?s:0,s===Cu)return xt;Cu=s,xt=ki[s];let t=()=>new Float32Array(te),e=xt.nokta&&Cp(xt.nokta),i=e?null:new Tr(xt.P.map(r=>new W(r[0],r[1],r[2])),!0,"centripetal");if(e?(te=e.length/3*5,ve=2,ae=te*2):(i.arcLengthDivisions=4e3,ae=i.getLength(),te=Math.floor(ae/2),ve=ae/te),De=t(),Li=t(),Ne=t(),xi=t(),vi=t(),Ye=t(),cc=t(),Ce=t(),Hi=t(),e){let r=te/5;for(let a=0;a<te;a++){let o=(a+xt.bas/2)%te,l=Math.floor(o/5),u=o/5-l,h=f=>{let c=e[(l+r-1)%r*3+f],d=e[l*3+f],p=e[(l+1)%r*3+f],x=e[(l+2)%r*3+f];return d+.5*u*(p-c+u*(2*c-5*d+4*p-x+u*(3*(d-p)+x-c)))};De[a]=h(0),Li[a]=h(1),Ne[a]=h(2)}}else for(let r=0;r<te;r++){let a=i.getPointAt((r/te+xt.shift)%1);De[r]=a.x,Li[r]=a.y,Ne[r]=a.z}for(let r=0;r<te;r++){let a=bs(r-1),o=bs(r+1),l=De[o]-De[a],u=Ne[o]-Ne[a],h=Math.hypot(l,u);xi[r]=l/h,vi[r]=u/h,cc[r]=(Li[o]-Li[a])/(2*ve),Ce[r]=L9(xt.w,r*ve),Hi[r]=Je(r*ve)}let n=t();for(let r=0;r<te;r++){let a=bs(r-2),o=bs(r+2);n[r]=(xi[a]*vi[o]-vi[a]*xi[o])/(4*ve)}for(let r=0;r<te;r++){let a=0;for(let o=-4;o<=4;o++)a+=n[bs(r+o)];Ye[r]=a/9}return xt}var Ip=()=>Cu,me=s=>Math.floor(ai(s)/ve)%te,ai=s=>(s%ae+ae)%ae;function pn(s,t,e){e=e||{};let i=ai(s)/ve,n=Math.floor(i)%te,r=i-Math.floor(i),a=Ce[n]+(Ce[(n+1)%te]-Ce[n])*r,o=Je(ai(s));if(e.lo=-a,e.hi=a,e.alt=0,e.split=!1,o===o){let l=xt.alt.w,u=o-l,h=o+l;if(u<=a&&h>=-a)e.lo=Math.min(-a,u),e.hi=Math.max(a,h);else{e.split=!0;let f=o>0?(a+u)/2:(-a+h)/2;(o>0?t>f:t<f)&&(e.lo=u,e.hi=h,e.alt=1)}}return e}var k9=(s,t,e)=>{let i=ai(t-s.s);return i<=s.l&&Math.abs(e-s.d)<=s.w?i/s.l:-1};function vs(s,t,e){for(let n of xt.ramps){let r=k9(n,s,t);if(r>=0)return e+n.h*r*r*(1.55-.55*r)}let i=xt.alt&&xt.alt.gap;return i&&s>i[0]&&s<i[1]&&pn(s,t).alt?e-60:e}function Bt(s,t,e){e=e||{},s=ai(s);let i=s/ve,n=Math.floor(i)%te,r=(n+1)%te,a=i-Math.floor(i),o=De[n]+(De[r]-De[n])*a,l=Ne[n]+(Ne[r]-Ne[n])*a,u=xi[n]+(xi[r]-xi[n])*a,h=vi[n]+(vi[r]-vi[n])*a,f=Math.hypot(u,h);return u/=f,h/=f,e.y=Li[n]+(Li[r]-Li[n])*a,e.tx=u,e.tz=h,e.x=o-h*(t||0),e.z=l+u*(t||0),e.h=Math.atan2(u,h),e.k=Ye[n],e.sl=cc[n],e}function Ha(s,t,e,i){let n=0,r=1e18;if(e<0)for(let _=0;_<te;_++){let M=(De[_]-s)**2+(Ne[_]-t)**2;M<r&&(r=M,n=_)}else for(let _=-16;_<=16;_++){let M=bs(e+_),E=(De[M]-s)**2+(Ne[M]-t)**2;E<r&&(r=E,n=M)}let a=s-De[n],o=t-Ne[n],l=a*xi[n]+o*vi[n],u=-a*vi[n]+o*xi[n],h=1/Math.max(.3,1-Ye[n]*u),f=l*h;i.i=n,i.s=ai(n*ve+f);let c=f>0?bs(n+1):bs(n-1),d=Math.min(1,Math.abs(f)/ve),p=xi[n]+(xi[c]-xi[n])*d,x=vi[n]+(vi[c]-vi[n])*d,g=Math.hypot(p,x);p/=g,x/=g;let m=De[n]+(De[c]-De[n])*d,v=Ne[n]+(Ne[c]-Ne[n])*d;return i.d=-(s-m)*x+(t-v)*p,i.y=Li[n]+(Li[c]-Li[n])*d,i.tx=p,i.tz=x,i.k=Ye[n],i.sl=cc[n],i}function ii(s,t){let e=1e18,i=0;for(let r=0;r<te;r+=2){let a=(De[r]-s)**2+(Ne[r]-t)**2;a<e&&(e=a,i=r)}let n=Math.sqrt(e)-Ce[i];if(xt.alt)for(let r=Math.floor(xt.alt.a/ve);r<xt.alt.b/ve;r+=2){let a=Hi[r];if(a!==a)continue;let o=Math.hypot(De[r]-vi[r]*a-s,Ne[r]+xi[r]*a-t)-xt.alt.w;o<n&&(n=o)}return n}xs(0);var Qe=[{id:"kor",name:"Kor GT",tag:"Dengeli",top:63,acc:25,grip:49,mass:1,hp:180,turn:9,dr:1,xp:0},{id:"boz",name:"Bozk\u0131r V8",tag:"H\u0131zl\u0131 kalk\u0131\u015F",top:62.5,acc:30,grip:44,mass:1.2,hp:198,turn:7.6,dr:1.25,xp:0},{id:"kale",name:"Kale 4x4",tag:"Dayan\u0131kl\u0131",top:61,acc:25,grip:55,mass:1.6,hp:261,turn:7.2,dr:.85,xp:0},{id:"sim",name:"Simge R",tag:"H\u0131zl\u0131 ve k\u0131r\u0131lgan",top:65.5,acc:24,grip:50,mass:.85,hp:148,turn:10,dr:.9,xp:0},{id:"cita",name:"\xC7\u0131ta RS",tag:"Viraj ustas\u0131",top:61,acc:29,grip:55,mass:.8,hp:158,turn:11.5,dr:1,xp:2500},{id:"tul",name:"Tulpar",tag:"Drift ustas\u0131",top:63.5,acc:26,grip:46,mass:1,hp:176,turn:9.6,dr:1.6,xp:6e3},{id:"bal",name:"Balaban",tag:"Tank gibi",top:61.5,acc:23,grip:44,mass:2,hp:324,turn:6.6,dr:.75,xp:11e3},{id:"met",name:"Meteor LM",tag:"En h\u0131zl\u0131",top:67,acc:23.5,grip:52,mass:.75,hp:126,turn:10.5,dr:.8,xp:18e3},{id:"vol",name:"Volta E",tag:"An\u0131nda tork",top:62,acc:33,grip:49,mass:1.25,hp:180,turn:9,dr:.9,xp:4e3},{id:"vez",name:"Vezir",tag:"A\u011F\u0131r ve dengeli",top:63,acc:25,grip:50,mass:1.35,hp:216,turn:7.8,dr:1.05,xp:0},{id:"fin",name:"F\u0131nd\u0131k",tag:"Minik ve \xE7evik",top:59.5,acc:31,grip:58,mass:.6,hp:133,turn:13,dr:1.1,xp:1200},{id:"sal",name:"Saltanat",tag:"Uzun ve heybetli",top:62,acc:24,grip:46,mass:1.8,hp:288,turn:6.8,dr:1.35,xp:9e3}],Di={gudum:{name:"G\xFCd\xFCm",col:"#f2503f"},dalga:{name:"Dalga",col:"#a878e8"},atis:{name:"At\u0131\u015F",col:"#f0a83c"},simsek:{name:"\u015Eim\u015Fek",col:"#4f9be8"},mayin:{name:"May\u0131n",col:"#e85fae"},nitro:{name:"Nitro",col:"#5fd487"},kalkan:{name:"Kalkan",col:"#6fd3e6"},tamir:{name:"Tamir",col:"#f3f6ff"}},$s=Object.keys(Di),wi=["#a3161c","#12427e","#c98a12","#1f5b3a","#d5d8da","#b8450f","#3f2c66","#15606b","#7d7f83","#6d7a1f","#16181c","#7a5230"],Dp=["Orijinal","Spor","Be\u015F kol","Aero"],Xa=[["Kapal\u0131",null],["Ara\xE7 rengi","oto"],["Buz","#5fe6ff"],["K\u0131rm\u0131z\u0131","#ff3a2a"],["Ye\u015Fil","#7fe04a"],["Turuncu","#ff8a2a"],["Mor","#8f6bff"]],Np=["D\xFCz","Yar\u0131\u015F \u015Feridi","\u0130ki renk","\xC7apraz","Petek","Y\u0131rt\u0131k"],fc=[["Ye\u015Fil","#46ff86"],["Mavi","#3da2ff"],["Alev","#ff8a2a"],["Pembe","#ff4fc0"]],D9=["Poyraz","\u015Eahin","Lodos","Tufan","Bora","Kaya","Demir","Ate\u015F","Y\u0131ld\u0131z","Karan","Efe","Alaz"],Lp=["gudum","gudum","gudum","atis","atis","atis","dalga","dalga","mayin","mayin","mayin","nitro","nitro","kalkan","kalkan","tamir","tamir","simsek"],Be=(s,t,e)=>s<t?t:s>e?e:s,Wa=(s,t)=>s+Math.random()*(t-s),oi=(s,t)=>{let e=ai(s-t);return e>ae/2?e-ae:e},qa=s=>Math.atan2(Math.sin(s),Math.cos(s)),Fp=()=>Lp[Math.random()*Lp.length|0],Iu=27;function Up(){let s=[],t=(e,i,n)=>{let r=Bt(e,i);s.push({s:e,d:i,x:r.x,y:r.y+(n||0),z:r.z,type:Fp(),cd:0})};for(let e of xt.rows){let i=Ce[me(e)]-3.6,n=Je(e);for(let r=0;r<4;r++)t(e,-i+r*i*2/3);n===n&&Math.abs(n)>16&&t(e,n)}for(let e of xt.ramps)t(ai(e.s+e.l+16),e.alt?Je(ai(e.s+e.l+16)):e.d,3.6);return s}var kp={kolay:{corner:.7,cap:.87,react:.34,noise:2.2,fire:2.8,boost:.25,drift:0,alt:.15,dodge:.12,smart:.3},orta:{corner:.81,cap:.955,react:.18,noise:.8,fire:1.4,boost:.7,drift:.22,alt:.4,dodge:.5,smart:.7},zor:{corner:.9,cap:1.01,react:.09,noise:.2,fire:.6,boost:1,drift:.6,alt:.6,dodge:.85,smart:1}},hc=class{constructor(t,{bots:e=8,diff:i="orta",laps:n=3,track:r=0}={}){xs(r),this.track=r;let a=xt.bitis&&n>50?xt.vitrin:0;this.vit=a,this.laps=xt.bitis&&!a?1:n,this.diff=kp[i]||kp.orta,this.t=-4.2,this.over=!1,this.ev=[],this.shots=[],this.mines=[],this.domes=[],this.waves=[],this.nid=1,this.cars=[],this.firstDone=0,this.stat={};let o=new Set(t.map(c=>c.col)),l=wi.map((c,d)=>d).filter(c=>!o.has(c)),u=[...D9].sort(()=>Math.random()-.5),h=c=>Math.random()*c|0,f=[];for(let c=0;c<e;c++)f.push({id:"b"+c,name:u[c%12],car:h(12),col:l.length?l.splice(h(l.length),1)[0]:c%12,rim:h(4),neon:0,kap:Math.random()<.55?0:h(6),nit:h(4),bot:!0});if([...f,...t].forEach((c,d)=>{let p=Qe[c.car]||Qe[0],x=a?a-d*7:ae-10-d*7,g=d%2?4.2:-4.2,m=Bt(x,g);this.cars.push({n:d,id:c.id,name:c.name,car:c.car,col:c.col,rim:c.rim|0,neon:c.neon|0,kap:c.kap|0,nit:c.nit|0,bot:!!c.bot,human:!c.bot,spec:p,x:m.x,y:m.y,z:m.z,ry:m.y,h:m.h,v:0,vl:0,yaw:0,s:x,d:g,i:-1,lap:a?0:-1,hp:p.hp,slots:[],in:{st:0,g:0,b:0,n:0},nitro:0,shield:0,shHp:0,shock:0,spin:0,dead:0,ghost:0,air:!1,airT:0,vy:0,sus:0,susV:0,pitch:0,roll:0,stuck:0,done:0,pos:d+1,wrecks:0,kills:0,lapT:0,best:0,axl:0,warn:0,warnD:0,lastHit:null,boost:25,bo:!1,drift:0,dd:0,dr:0,dq:0,da:0,dT:0,dP:0,oil:0,cd:0,lockT:0,lock:-1,mineD:99,pts:0,rel:{},hz:0,tg:g,tgT:0,fireT:Wa(2,6),jink:0,sti:0,seen:{},alt:!1,altL:-9,skill:Wa(.985,1.015),st:{nm:0,air:0,drift:0,hits:0}})}),this.pads=Up(),this.solids=xt.solids.map(c=>{let d=Bt(c.s,c.d);return{...c,x:d.x,y:d.y,z:d.z,h:d.h,off:0}}),this.hz=xt.hazards.map(c=>{let d=Bt(c.s,c.d);return{...c,x:d.x,y:d.y,z:d.z,on:c.k!=="alev"}}),this.KA=new Float32Array(te),xt.alt)for(let c=Math.floor(xt.alt.a/ve)+4;c<xt.alt.b/ve-4;c++){let d=m=>Bt(c*ve+m,Je(c*ve+m)||0),p=d(-6),x=d(0),g=d(6);this.KA[c]=-qa(Math.atan2(g.x-x.x,g.z-x.z)-Math.atan2(x.x-p.x,x.z-p.z))/Math.max(3,(Math.hypot(g.x-x.x,g.z-x.z)+Math.hypot(x.x-p.x,x.z-p.z))/2)}this.rank()}prog(t){return t.lap*ae+t.s}car(t){return this.cars.find(e=>e.id===t)}emit(t,e){this.ev.push(Object.assign({t},e))}gain(t,e,i){t.done||(t.boost=Math.min(100,t.boost+e),t.pts+=i|0)}rank(){let t=[...this.cars].sort((e,i)=>e.done&&i.done?e.done-i.done:e.done?-1:i.done?1:this.prog(i)-this.prog(e));t.forEach((e,i)=>e.pos=i+1),this.order=t}cycle(t){t.slots.length>1&&(t.slots.push(t.slots.shift()),t.lockT=0,this.emit("cyc",{c:t.n}))}hurt(t,e,i,n,r){if(t.dead||t.ghost>0||t.done||t.shield>0&&(t.shHp-=e,this.t-(t.blk||-9)>.12&&this.emit("block",{c:t.n,x:t.x,y:t.y,z:t.z}),t.blk=this.t,t.shHp>0||(t.shield=0,e=-t.shHp,this.emit("sbreak",{c:t.n,x:t.x,y:t.y,z:t.z}),e<3)))return!1;t.hp-=e,i&&(t.lastHit=i);let a=r||"carpma",o=this.stat[a]=this.stat[a]||{n:0,d:0,k:0};return o.n++,o.d+=e,this.emit("hit",{c:t.n,x:t.x,y:t.y+1,z:t.z,p:n||1,o:i&&i!==t?i.n:-1}),i&&i!==t&&(i.st.hits++,this.gain(i,3,Math.round(e)*2)),t.hp<=0&&(t.hp=0,o.k++,this.wreck(t,i)),!0}wreck(t,e){let i=t.v*.9;t.dead=2.3,t.wrecks++,t.dr=0,t.v*=.3,t.nitro=0,t.shield=0,t.drift=0,t.bo=!1,this.emit("boom",{c:t.n,x:t.x,y:t.y+1,z:t.z,vx:Math.sin(t.h)*i,vz:Math.cos(t.h)*i}),e&&e!==t&&(e.kills++,this.gain(e,20,300),this.emit("kill",{c:e.n,o:t.n}))}blast(t,e,i,n,r,a,o,l){for(let u of this.cars){if(u.dead||Math.abs(u.y-e)>4)continue;let h=u.x-t,f=u.z-i,c=Math.hypot(h,f);if(c>n)continue;let d=1-.6*c/n;this.hurt(u,r*d,a===u?null:a,1.6*d,o)&&!u.dead&&(this.shove(u,h/(c||1),f/(c||1),l*d/u.spec.mass),u.v*=1-.4*d,u.spin=Math.max(u.spin,.75*d),u.yaw+=(Math.random()<.5?2.6:-2.6)*d,!u.air&&d>.5&&(u.air=!0,u.airT=0,u.hop=1,u.vy=5.5*d/Math.sqrt(u.spec.mass),u.y+=.05))}for(let u of this.solids)u.k==="varil"&&!u.off&&Math.hypot(u.x-t,u.z-i)<n+1.8&&this.barrel(u,a)}barrel(t,e){t.off||(t.off=14,this.emit("burst",{x:t.x,y:t.y+1,z:t.z,k:"varil"}),this.blast(t.x,t.y,t.z,7.5,26,e,"varil",16))}use(t,e){if(this.t<0||t.dead||t.done||t.cd>0||!t.slots.length)return!1;let i=t.slots[0],n=Math.sin(t.h),r=Math.cos(t.h),a=i.t,o=!1;if(t.cd=a==="atis"?.17:.32,a==="gudum"){let l=null;if(!e)t.lock>=0&&t.lockT>.5&&(l=this.cars[t.lock]);else{let u=110;for(let h of this.cars){if(h===t||h.dead||h.done)continue;let f=oi(t.s,h.s);f>2&&f<u&&(u=f,l=h)}}this.shots.push({id:this.nid++,k:a,own:t,tgt:l,dir:e?-1:1,s:ai(t.s+(e?-3:3)),d:t.d,vd:0,sp:e?48:Math.max(86,t.v+30),life:e?3:5,x:t.x,y:t.y+1,z:t.z})}else if(a==="atis"){let l=e?-1:1;this.shots.push({id:this.nid++,k:a,own:t,x:t.x+n*3*l,y:t.y+.8,z:t.z+r*3*l,vx:n*(l*115+t.v*.6),vz:r*(l*115+t.v*.6),i:t.i,life:1.5}),i.n--,o=i.n>0}else if(a==="dalga")this.waves.push({c:t,r:1,hit:new Set([t])}),this.emit("wave",{c:t.n,x:t.x,y:t.y,z:t.z});else if(a==="simsek"){let l=new Set,u=this.order.find(d=>!d.done&&d!==t)||t,h=this.prog(u)>this.prog(t)?ai(u.s+64+u.v*.75):ai(t.s-26),f=Ce[me(h)];[-.62,0,.62].forEach((d,p)=>{let x=ai(h+(p%2?15:0)),g=Bt(x,d*f);this.domes.push({id:this.nid++,own:t,s:x,d:d*f,x:g.x,y:g.y,z:g.z,life:4.6,arm:.65,hit:l})});let c=Bt(h,0);this.emit("storm",{c:t.n,x:c.x,y:c.y,z:c.z})}else if(a==="mayin"){let l=ai(t.s+(e?-5.5:46)),u=pn(l,t.d),h=Be(t.d,u.lo+1.5,u.hi-1.5),f=Bt(l,h);this.mines.push({id:this.nid++,own:t,s:l,d:h,x:f.x,y:f.y,z:f.z,life:40,arm:.45}),this.mines.length>24&&this.mines.shift()}else a==="nitro"?(t.nitro=2,t.v+=9):a==="kalkan"?(t.shield=6.5,t.shHp=60):a==="tamir"&&(t.hp=Math.min(t.spec.hp,t.hp+t.spec.hp*.55),t.shock=0);return this.emit("use",{c:t.n,k:a,x:t.x,y:t.y,z:t.z,b:e?1:0}),o||(t.slots.shift(),t.lockT=0),!0}shove(t,e,i,n){let r=Math.sin(t.h),a=Math.cos(t.h);t.v+=(e*r+i*a)*n,t.vl+=(-e*a+i*r)*n}bot(t,e){let i=t.in,n=this.diff,r=t.spec,a=xt.alt;t.tgT-=e,t.jink-=e,a&&t.altL!==t.lap&&oi(a.a,t.s)<45&&oi(a.a,t.s)>0&&(t.altL=t.lap,t.alt=Math.random()<n.alt*(a.gap?t.hp>r.hp*.35?.8:.4:1)),a&&(t.s>a.b||t.s<a.a-60)&&(t.alt=!1);let o=11+t.v*.42,l=ai(t.s+o),u=M=>{let E=Je(M);if(t.alt&&E===E)return E;let A=Ce[me(M)]-2.2;return Be(Ye[me(M+22)]*270,-A,A)};if(t.tgT<=0){t.tgT=n.react*Wa(.8,1.3);let M=pn(l,t.alt?Je(l)||t.d:Be(t.d,-Ce[me(l)],Ce[me(l)])),E=M.lo+2.2,A=M.hi-2.2,b=u(l),S=1e9,R=t.tg;for(let w=0;w<=10;w++){let C=E+(A-E)*w/10,T=Math.abs(C-b)*(t.alt?.9:.24)+Math.abs(C-t.d)*.16;for(let L of this.solids){if(L.off)continue;let P=oi(L.s,t.s);P>-2&&P<100&&Math.abs(C-L.d)<(L.w||1)+1.9&&(T+=(L.k==="varil"?16:44)*(1.05-P/110))}for(let L of this.hz){let P=oi(L.s,t.s);P>0&&P<75&&Math.abs(C-L.d)<L.r+.8&&(T+=(L.k==="alev"?11:6)*n.smart)}for(let L of this.mines){let P=oi(L.s,t.s);P>0&&P<70&&Math.abs(C-L.d)<3.6&&this.see(t,L)&&(T+=18)}for(let L of this.domes){let P=oi(L.s,t.s);P>0&&P<95&&L.own!==t&&Math.abs(C-L.d)<5.2&&this.see(t,L)&&(T+=20)}for(let L of xt.ramps){let P=oi(L.s+L.l,t.s);if(P>0&&P<90&&!L.alt){let N=Math.abs(C-L.d);N>L.w-1.3&&N<L.w+1.5?T+=9:N<L.w-1.3&&(T-=2.2*n.smart)}}for(let L of this.cars){if(L===t||L.dead||Math.abs(L.d-t.d)>14)continue;let P=oi(L.s,t.s);P>2&&P<20?Math.abs(C-L.d)<2.5&&(T+=L.v<t.v+2?10*(1-P/24):-1.2*n.smart):Math.abs(P)<4.5&&(L.d-t.d)*(C-L.d)>0&&(T+=7)}if(t.slots.length<3)for(let L of this.pads){if(L.cd>0||L.y-Bt(L.s,0).y>2)continue;let P=oi(L.s,t.s);P>9&&P<105&&Math.abs(C-L.d)<1.4&&(T-=5.5*(1.1-P/120))}T<S&&(S=T,R=C)}t.tg=R+Wa(-1,1)*n.noise;let y=this.shots.find(w=>w.tgt===t&&Math.abs(oi(w.s,t.s))<30);y&&!t.seen["s"+y.id]&&(t.seen["s"+y.id]=1,Math.random()<n.dodge&&!this.useKind(t,["kalkan","dalga"])&&(t.jink=.62,t.jd=t.d>0?-1:1))}let h=pn(l,t.alt&&Je(l)||t.tg),f=Be(t.alt&&Je(l)===Je(l)?Je(l)+Be(t.tg-Je(l),-2,2):t.tg,h.lo+1.9,h.hi-1.9),c=Bt(l,f),d=t.dd?0:Math.atan2(t.vl,Math.max(8,t.v)),p=qa(Math.atan2(c.x-t.x,c.z-t.z)-t.h+d),x=t.alt&&Je(t.s)===Je(t.s)?this.KA[me(t.s+t.v*.12)]:Ye[me(t.s+t.v*.12)];i.st=Be(-p*(t.dd?3.3:Math.max(2.4,2.3/o*t.v*t.v/r.grip*1.25))-(t.dd?0:(t.yaw-x*t.v)*.12),-1,1),t.jink>0&&(i.st=t.jd);let g=r.top*n.cap*t.skill+(t.bo||t.nitro>0?30:0),m=r.grip*n.corner;for(let M=0;M<110;M+=8){let E=ai(t.s+M),A=me(E),b=Math.abs(t.alt&&Je(E)===Je(E)?this.KA[A]:Ye[A]);b>.002&&(g=Math.min(g,Math.sqrt(m/b+48*M)))}t.alt&&a&&a.gap&&oi(a.gap[0],t.s)>0&&oi(a.gap[0],t.s)<75&&(g=99);let v=Math.abs(Ye[me(t.s+12)]);i.g=t.v<g?1:0,i.b=t.v>g+4?1:0,t.bdr=!1,v>.0135&&t.v>36&&n.drift&&!t.alt&&(t.wd!==me(t.s/60)&&(t.wd=me(t.s/60),t.wdr=Math.random()<n.drift),t.wdr&&Math.abs(i.st)>.45&&i.st*Ye[me(t.s+12)]>0&&(i.b=1,i.g=1,t.bdr=!0));let _=!0;for(let M=0;M<100;M+=14)Math.abs(Ye[me(t.s+M)])>.0065&&(_=!1);i.n=t.boost>(t.bo?2:40)&&(_||t.alt&&a.gap&&t.s<a.gap[0]&&t.s>a.gap[0]-90&&t.v<50)&&!t.air&&Math.sin(this.t*.2+t.n*2.1)<n.boost*2-1?1:0,t.fireT-=e,t.fireT<=0&&t.slots.length&&this.t>3.5&&(t.fireT=Wa(.7,1.3)*n.fire,this.botFire(t))}see(t,e){let i="o"+e.id;return t.seen[i]===void 0&&(t.seen[i]=Math.random()<.25+.75*this.diff.dodge),t.seen[i]}useKind(t,e){for(let i=0;i<t.slots.length;i++)if(e.includes(t.slots[i].t)){for(;!e.includes(t.slots[0].t);)t.slots.push(t.slots.shift());return this.use(t)}return!1}botFire(t){let e=this.diff,i=999,n=999,r=0,a=!1,o=!1;for(let h of this.cars){if(h===t||h.dead||h.done||h.ghost>0)continue;let f=oi(h.s,t.s),c=Math.hypot(h.x-t.x,h.z-t.z);f>0?i=Math.min(i,f):(n=Math.min(n,-f),-f<40&&Math.abs(h.d-t.d)<2.6&&(o=!0)),c<13&&r++,f>4&&f<62&&Math.abs(qa(Math.atan2(h.x-t.x,h.z-t.z)-t.h))*c<(e.smart>.6?1.7:3)&&(a=!0)}let l=this.shots.some(h=>h.tgt===t),u=t.slots.length;for(let h=0;h<u;h++){let f=t.slots[0].t,c=!1,d=!1;if(f==="gudum")if(i<170){if(t.lockT>.55||e.smart<.5&&i<70)c=!0;else if(i<150&&t.lock>=0){t.fireT=.2;return}}else n<60&&(c=!0,d=!0);else f==="atis"?a?(c=!0,t.fireT=.2):o&&n<30&&e.smart>.6?(c=d=!0,t.fireT=.25):i<70&&e.smart>.6&&(t.fireT=Math.min(t.fireT,.15)):f==="dalga"?c=r>(e.smart>.8&&u<3?1:0)||l:f==="mayin"?(c=n<(o?55:28),d=!0):f==="nitro"?c=Math.abs(Ye[me(t.s+20)])<.005&&Math.abs(Ye[me(t.s+70)])<.009&&!t.air:f==="kalkan"?c=l||e.smart>.6&&r>2:f==="tamir"?c=t.hp<t.spec.hp*(e.smart>.6?.5:.75):f==="simsek"&&(c=t.pos>1||n<50);if(c){this.use(t,d);return}u>1&&t.slots.push(t.slots.shift())}u===3&&Math.random()<.18*(1.4-e.smart)&&this.use(t,t.slots[0].t==="mayin")}move(t,e,i){let n=t.spec,r=t.in,a=t.oil>0;{let T=r.st,L=T-t.sti,P=t.human&&!t.away&&!t.done,N=T*t.sti<0?P?13:15:Math.abs(T)<Math.abs(t.sti)?11:P?Math.max(2.6,4.4-Math.max(0,t.v)*.034):7.5-Math.max(0,t.v)*.035;P?(t.sti+=Be(L*40,-N,N)*e,!T&&Math.abs(t.sti)<.004&&(t.sti=0)):t.sti+=Be(L,-N*e,N*e)}let o=t.sti,l=n.top,u=t.v;t.done&&(l*=.6),t.shock>0&&(l*=.5),t.slip=0;for(let T of this.cars)if(T!==t&&!T.dead){let L=oi(T.s,t.s);L>4&&L<26&&Math.abs(T.d-t.d)<1.9&&(t.slip=1)}t.slip&&(l*=1.04,t.boost=Math.min(100,t.boost+4*e)),t.bo=!!r.n&&t.boost>0&&t.v>4&&!t.done&&t.shock<=0,t.bo&&(t.boost=Math.max(0,t.boost-27*e),l*=1.17),t.nitro>0&&(l*=1.33);let h=t.spin>0?.3:1,f=Math.abs(t.v),c=t.nitro>0||t.bo?1:r.g*h,d=r.b&&Math.abs(r.st)>.25&&t.v>17&&!t.air&&t.spin<=0&&!(t.bot||t.away||t.done)||t.bdr&&r.b&&t.v>17&&!t.air&&t.spin<=0&&Math.abs(r.st)>.25;if(!t.dd&&d&&(t.dd=Math.sign(r.st),t.dr||(t.da=t.yaw*t.v,t.dq=0),t.dr=1,t.dT=0,t.dP=0),t.dd&&(!r.b||t.v<13||t.spin>0||t.air&&t.airT>.25)){if(t.dT>.5){let T=Math.round(t.dP*4);this.gain(t,0,T),t.st.drift+=t.dT,t.v+=Math.min(5,Math.abs(t.vl)*.35),this.emit("drift",{c:t.n,n:T})}t.dd=0}t.drift+=((t.dd?1:0)-t.drift)*Math.min(1,e*8);let p=Math.atan2(t.vl,Math.max(6,f));if(t.dd&&!t.air){t.dT+=e;let T=Math.min(1,Math.abs(p)/.34)*Math.min(1.1,t.v/50)*n.dr;t.dP+=T*25*e,t.boost=Math.min(100,t.boost+T*25*e);let L=t.dT>2?2:t.dT>.9?1:0;L>(t.dK||0)&&this.emit("dtier",{c:t.n,n:L}),t.dK=L}else t.dK=0;t.air?(t.nitro>0||t.bo)&&(t.v+=4*e):(c>0&&t.v<l&&(t.v+=n.acc*(t.nitro>0?1.7:t.bo?1.45:1)*c*(t.dd?.75:1)*Math.max(.05,1-Math.pow(Math.max(0,t.v)/l,2.2))*e),r.b&&!t.dd?t.v-=(t.v>0?44:17)*(a?.35:1)*e:t.dd?t.v-=5.5*e:!r.g&&!t.bo&&(t.v-=7*e),t.v-=Math.sign(t.v)*Math.abs(t.vl)*.22*e),t.v>l&&(t.v-=(t.v-l)*1.5*e),t.v=Math.max(r.b&&!r.g?-13:t.v<0?Math.min(0,t.v+22*e):0,t.v),t.axl+=((t.v-u)/e-t.axl)*Math.min(1,e*9);let x=n.grip*(a?.42:1)*(t.spin>0?.55:1)*(r.b&&!t.dd?.86:1);if(t.air){t.dr=t.dd?1:0,t.dq=0,t.da=t.yaw*t.v;let T=o*.42;t.yaw+=(T-t.yaw)*Math.min(1,e*2.5),t.vl+=o*7*e;let L=-t.yaw*e-(t._e&&t._e.alt?this.KA[t.i]:t.k/Math.max(.4,1-t.k*t.d))*t.v*.92*e;t.h+=L,t.vl-=t.v*t.yaw*e}else if(t.dr){let T=Math.hypot(t.v,t.vl),L=o*t.dd,P=t._e&&t._e.alt?this.KA[t.i]:t.k||0,N=(t.dd?4.2:5.1)+n.turn*.17,I=Math.atan2(-t.vl,Math.max(3,t.v)),F=t.dd?t.dd*(.27+.15*L):Be(o,-1,1)*.05,z=t.dd?t.dd*x*Math.max(.1,.54+.42*L):Be(x*(o*.72+P*T*T/n.grip*.3),-x*.92,x*.92);t.da+=(z-t.da)*Math.min(1,e*7),t.dq+=(N*N*(F-I)-2*N*t.dq)*e,I+=t.dq*e,t.yaw=t.da/Math.max(9,T)+t.dq,t.h-=t.yaw*e,t.v=T*Math.cos(I),t.vl=-T*Math.sin(I),!t.dd&&(Math.abs(I-F)<.03&&Math.abs(t.dq)<.12||T<9||t.spin>0)&&(t.dr=0)}else{let T=o;if(t.human&&!t.away&&t.v>12&&t.spin<=0){let rt=t._e&&t._e.alt?this.KA[t.i]:t.k||0,B=1-.46*Be((t.v-14)/38,0,1),$=rt*t.v*t.v/n.grip;T=Be(o*B+$*(o*$>0?.55:.55*(1-Math.min(1,Math.abs(o)*.62))),-1,1)}let L=1.32,P=1.38,N=1.15+.42*n.mass,I=.152-.0056*Math.min(13,n.turn),F=Math.max(3,f),z=t.v<0?-1:1,q=Be(-t.axl*.004,-.09,.13),it=x*.5*(1+q),st=x*.5*(1.3-q)*(t.spin>0?.42:1),ut=.6/(1+F*.05)+.045,Y=e>.02?5:4,gt=e/Y,bt=rt=>{let B=Math.abs(rt);return B<1?rt*(1.5-.5*rt*rt):Math.sign(rt)*Math.max(.8,1-.14*(B-1))},Mt=Be((f-4)/7,0,1);for(let rt=0;rt<Y;rt++){let B=Math.atan2(t.vl+L*t.yaw,F),$=Be(B+T*I*(1-Mt*.02),-ut,ut),X=it*bt(($-B)/I),V=-st*bt(Math.atan2(t.vl-P*t.yaw,F)/(I*.8)),nt=t.vl+(X+V-t.v*t.yaw)*gt,lt=t.yaw+((L*X*1.16-P*V)/N-t.yaw*(t.spin>0?.5:5))*gt,ft=t.v*Math.tan(T*ut)/(L+P);t.yaw=ft+(lt-ft)*Mt,t.vl=P*ft+(nt-P*ft)*Mt,t.h-=t.yaw*gt}}a&&(t.yaw+=Math.sin(this.t*13+t.n)*2.2*e);let g=Math.sin(t.h),m=Math.cos(t.h),v=t.s,_=t.d,M=t.y;t.x+=(g*t.v-m*t.vl)*e,t.z+=(m*t.v+g*t.vl)*e;let E=Ha(t.x,t.z,t.i,this._p=this._p||{});t.i=E.i,t.s=E.s,t.d=E.d,t.ry=E.y,t.tx=E.tx,t.tz=E.tz,t.k=E.k,t.sl=E.sl;let A=qa(Math.atan2(t.tx,t.tz)-t.h);t.human&&Math.abs(o)<.06&&t.v>10&&!t.air&&!t.dd&&Math.abs(A)<.14&&Je(t.s)!==Je(t.s)&&(t.h+=A*.55*e);for(let T of xt.ramps){let L=ai(t.s-T.s);if(L<=T.l&&Math.abs(t.d-T.d)<T.w+.9){let P=t.ry+T.h*(L/T.l)**2;if(Math.abs(_-T.d)>T.w&&t.y<P-.6){let N=Math.sign(_-T.d),I=T.d+N*(T.w+.95);this.wall(t,-N,Math.abs(I-t.d),I,A,g,m)}}}let b=pn(t.s,_+(t.d-_),this._e=this._e||{}),S=b.lo+1.15,R=b.hi-1.15;t.d<S?this.wall(t,-1,S-t.d,S,A,g,m):t.d>R&&this.wall(t,1,t.d-R,R,A,g,m),this.obstacles(t,g,m,A,e);let y=vs(t.s,t.d,t.ry);if(t.air){if(t.airT+=e,t.vy-=Iu*e,t.y+=t.vy*e,t.y<=y&&t.y>y-1.1){let T=Math.max(0,-t.vy+t.sl*t.v);t.air=!1,t.y=y,t.vy=0,t.susV-=T*.32;let L=this.prog(t)-t.airS;if(this.emit("land",{c:t.n,x:t.x,y:t.y,z:t.z,p:T,a:t.airT}),t.airT>.55&&!t.hop&&L<200){let P=Math.abs(p)<.3&&t.spin<=0;this.gain(t,t.airT*(P?20:10),Math.round(t.airT*(P?180:80))),t.st.air++,this.emit("jumpok",{c:t.n,n:Math.round(t.airT*(P?180:80)),k:P?1:0})}t.hop=0,T>17&&(t.v*=.93)}else if(t.y<t.ry-6||t.y<t.ry-1.1&&y>t.ry-1&&(t.v*=1-3*e)<0)return this.fall(t),!1}else{let T=t.y+t.vy*e-.5*Iu*e*e;T>y+.035||y<t.y-.45?(t.air=!0,t.airT=0,t.airS=this.prog(t),t.y=Math.max(T,y),t.vy-=Iu*e,t.vy>5&&this.emit("jump",{c:t.n,x:t.x,y:t.y,z:t.z})):(t.vy+=(Be((y-t.y)/e,-30,30)-t.vy)*.5,t.y=y)}let w=t.air?Math.atan2(t.vy,Math.max(12,f))*.75:Math.atan2(t.vy,Math.max(8,f));t.pitch+=(-w-t.pitch)*Math.min(1,e*(t.air?3.2:14)),t.susV+=(-150*t.sus-13*t.susV)*e,t.sus=Be(t.sus+t.susV*e,-.3,.18),t.roll+=(Be((t.yaw*t.v*.003+(t.dd?t.dd*.045:0))*(1.25-.12*n.grip/10+.35*n.mass),-.15,.15)-t.roll)*Math.min(1,e*6.5);let C=t.s-v;if(C<-ae/2){if(t.lap++,t.lap>0){let T=this.t-t.lapT;(!t.best||T<t.best)&&(t.best=T)}t.lapT=this.t,t.lap>=this.laps&&!t.done?this.finis(t):t.lap>0&&this.emit("lap",{c:t.n,n:t.lap+1})}else C>ae/2&&t.lap--;return xt.bitis&&this.tekYon(t),!0}finis(t){this.rank(),t.done=this.t;let e=t.pos;t.pts+=[1e3,800,650,520,420,340,280,230,190,160,130,100][e-1]||100,this.firstDone||(this.firstDone=this.t),this.emit("fin",{c:t.n})}tekYon(t){if(t.s>xt.bitis&&t.s<xt.bitis+900){if(this.vit){let n=Bt(60,0);t.x=n.x,t.z=n.z,t.y=t.ry=n.y,t.h=n.h,t.s=60,t.d=0,t.i=me(60),t.vl=t.yaw=0;return}t.done||this.finis(t);let e=xt.bitis+262-(t.pos-1)*15-t.s,i=e>0?Math.sqrt(30*e):0;if(t.v>i&&(t.v=i),t.s>xt.bitis+280){let n=Bt(xt.bitis+280,t.d);t.x=n.x,t.z=n.z,t.s=xt.bitis+280,t.v=0}}else if(t.s<ae-170&&t.s>xt.bitis+900){let e=Bt(ae-170,t.d);t.x=e.x,t.z=e.z,t.s=ae-170,t.v=Math.max(0,t.v)}}fall(t){this.emit("fall",{c:t.n,x:t.x,y:t.ry-3,z:t.z}),t.dead=1.5,t.wrecks++,t.v=0,t.fell=1,t.dd=0,t.dr=0,t.bo=!1,t.nitro=0,t.air=!1}wall(t,e,i,n,r,a,o){let l=-t.tz,u=t.tx,h=a*t.v-o*t.vl,f=o*t.v+a*t.vl,c=(h*l+f*u)*e;t.x-=l*e*i,t.z-=u*e*i,t.d=n,!(c<=0)&&(Math.abs(r)<1.35?(t.h+=r*Math.min(1,.09+c*.012),t.v=Math.max(0,t.v-c*.27),t.vl*=.2):(t.v*=.5,t.vl=0),t.dq*=.3,t.da*=.3,t.x-=l*e*c*.011,t.z-=u*e*c*.011,t.dd&&c>12&&(t.dd=0),c>3&&this.emit("scrape",{c:t.n,x:t.x+l*e*1.1,y:t.y+.5,z:t.z+u*e*1.1,p:c}),c>21&&this.hurt(t,(c-12)*.55,null,.7,"duvar"))}obstacles(t,e,i,n,r){t.hz-=r,t.oil-=r;for(let a of this.solids){if(a.off)continue;let o=oi(t.s,a.s);if(Math.abs(o)>9||t.y>a.y+(a.k==="konteyner"?2.7:1.3))continue;let l=t.d-a.d;if(a.k==="varil"){Math.abs(o)<2.7&&Math.abs(l)<1.75&&(t.v*=.72,this.barrel(a,null));continue}let u=a.w+1.02-Math.abs(l),h=a.l/2+2.15-Math.abs(o);if(u>-1.5&&u<=0&&h>0&&t.v>46&&this.t-(t.nmS||0)>2&&(t.nmS=this.t,this.gain(t,8,40),this.emit("near",{c:t.n,n:40})),u<=0||h<=0)continue;let f=Math.sign(l)||1;if(u<h*.75||u<.7)this.wall(t,-f,u,t.d+f*u,n,e,i);else{let c=Math.sign(o)||-1;t.x+=t.tx*c*h,t.z+=t.tz*c*h;let d=Math.abs(t.v);d>5&&(this.emit("scrape",{c:t.n,x:t.x-t.tx*c*2,y:t.y+.7,z:t.z-t.tz*c*2,p:d}),this.hurt(t,d*.62,null,1.8,"engel")),t.v*=-.28,t.x+=-t.tz*f*.25,t.z+=t.tx*f*.25}}for(let a of this.hz)Math.hypot(t.x-a.x,t.z-a.z)>a.r+.6||t.y>a.y+(a.k==="alev"?3:.5)||(a.k==="yag"?(t.oil<=0&&this.emit("slip",{c:t.n,x:t.x,y:t.y,z:t.z}),t.oil=.35):a.on&&t.hz<=0&&(t.hz=.22,this.hurt(t,8,null,.4,"alev")))}step(t){let e=this.t;if(this.t+=t,e<0){let r=Math.ceil(e),a=Math.ceil(this.t);(r!==a&&a>-3&&a<=0||this.t>=0)&&this.emit(this.t>=0?"go":"beep",{n:-a+0})}let i=this.t>=0;for(let r of this.hz)r.k==="alev"&&(r.on=(this.t+100+r.t)%4.2<2);for(let r of this.solids)r.off&&(r.off=Math.max(0,r.off-t));for(let r of this.cars){if(r.warn=0,r.warnD=999,r.cd-=t,r.ghost>0&&(r.ghost-=t),r.dead>0){if(r.dead-=t,r.v*=1-2*t,r.dead>0)continue;r.dead=0,r.hp=r.fell?Math.max(r.hp,r.spec.hp*.5):r.spec.hp;let a=xt.alt&&xt.alt.gap;a&&r.s>a[0]-26&&r.s<a[1]+6&&pn(r.s,r.d).alt&&(r.s=a[1]+7),r.fell=0;let o=pn(r.s,r.d),l=o.alt?Je(r.s):Be(r.d,o.lo+3,o.hi-3),u=Bt(r.s,l);r.x=u.x,r.z=u.z,r.y=vs(r.s,l,u.y),r.ry=u.y,r.h=u.h,r.i=me(r.s),r.d=l,r.v=25,r.vl=r.vy=r.yaw=r.spin=r.shock=0,r.air=!1,r.ghost=2,this.emit("spawn",{c:r.n,x:r.x,y:r.y,z:r.z})}if(!i){r.i<0&&(Ha(r.x,r.z,-1,r),r.ry=r.y);continue}if(r.i<0&&(Ha(r.x,r.z,-1,r),r.ry=r.y),(r.bot||r.done||r.away)&&this.bot(r,t),r.nitro=Math.max(0,r.nitro-t),r.shield>0&&(r.shield-=t,r.shield<=0&&(r.shield=0,this.emit("sbreak",{c:r.n,x:r.x,y:r.y,z:r.z,q:1}))),r.shock=Math.max(0,r.shock-t),r.spin=Math.max(0,r.spin-t),!!this.move(r,t)){if(Math.abs(r.v)<2&&this.t>3&&!(r.done&&xt.bitis)){if(r.stuck+=t,r.stuck>(r.human&&!r.away?3.5:1.8)){r.stuck=0;let a=pn(r.s,r.d),o=a.alt?Je(r.s):0,l=ai(r.s+9),u=Bt(l,o);r.x=u.x,r.z=u.z,r.h=u.h,r.v=16,r.vl=0,r.ghost=1.5,r.y=vs(l,o,u.y),r.i=me(l)}}else r.stuck=0;if(r.slots.length&&r.slots[0].t==="gudum"){let a=190,o=-1;for(let l of this.cars){if(l===r||l.dead||l.done||l.ghost>0)continue;let u=oi(l.s,r.s);u>4&&u<a&&Math.abs(l.d-r.d)<9+u*.12&&(a=u,o=l.n)}if(o!==r.lock)r.lock=o,r.lockT=0;else if(o>=0){let l=r.lockT;r.lockT+=t,l<=.5&&r.lockT>.5&&this.emit("lock",{c:r.n,o})}}else r.lock=-1,r.lockT=0;if(!r.done&&r.slots.length<3){for(let a of this.pads)if(a.cd<=0&&Math.abs(a.x-r.x)<3&&Math.abs(a.z-r.z)<3&&Math.abs(a.y-r.y)<2.5&&(a.x-r.x)**2+(a.z-r.z)**2<6.8){r.slots.push({t:a.type,n:a.type==="atis"?3:1}),this.emit("pick",{c:r.n,k:a.type,x:a.x,y:a.y+1.4,z:a.z}),a.cd=2.6,a.type=Fp();break}}r.mineD=99;for(let a of this.mines){let o=oi(a.s,r.s);o>0&&o<60&&Math.abs(a.d-r.d)<3.4&&(r.mineD=Math.min(r.mineD,o))}}}for(let r of this.pads)r.cd>0&&(r.cd-=t);this.contacts(),this.weapons(t),this.rank();let n=this.cars.filter(r=>r.human);!this.over&&this.firstDone&&(n.length&&n.every(r=>r.done)||this.t-this.firstDone>(xt.bitis?75:40)||this.cars.every(r=>r.done))&&(this.over=!0,this.emit("over",{}))}contacts(){let t=this.cars;for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){let n=t[e],r=t[i];if(n.dead||r.dead)continue;let a=r.x-n.x,o=r.z-n.z,l=a*a+o*o;if(l>400){n.rel[i]=0;continue}let u=Math.sin(n.h),h=Math.cos(n.h),f=a*u+o*h,c=-a*h+o*u,d=i,p=n.rel[d]||0,x=f>0?1:-1;if(p&&p!==x&&this.t>2&&Math.abs(n.y-r.y)<1.5){let F=x<0?n:r,z=F.v-(F===n?r:n).v,q=Math.abs(c);q>2.02&&q<3.9&&z>4.5&&this.t-(F.tch||-9)>.6&&this.t-(F.nm||-9)>.8&&(F.nm=this.t,F.st.nm++,this.gain(F,13,75),this.emit("near",{c:F.n,n:75}))}if(n.rel[d]=x,n.ghost>0||r.ghost>0||l>22||Math.abs(n.y-r.y)>1.5)continue;let g=4.5-Math.abs(f),m=2.02-Math.abs(c);if(g<=0||m<=0)continue;n.tch=r.tch=this.t;let v,_,M;if(m<g*.7){let F=Math.sign(c)||1;v=-h*F,_=u*F,M=m}else{let F=Math.sign(f)||1;v=u*F,_=h*F,M=g}let E=n.spec.mass*(n.bo||n.nitro>0?1.25:1),A=r.spec.mass*(r.bo||r.nitro>0?1.25:1),b=E+A;n.x-=v*M*A/b,n.z-=_*M*A/b,r.x+=v*M*E/b,r.z+=_*M*E/b;let S=F=>[Math.sin(F.h)*F.v-Math.cos(F.h)*F.vl,Math.cos(F.h)*F.v+Math.sin(F.h)*F.vl],R=S(n),y=S(r),w=(R[0]-y[0])*v+(R[1]-y[1])*_;if(w<=0)continue;let C=w*1.3,T=C*A/b,L=C*E/b;this.shove(n,-v,-_,T),this.shove(r,v,_,L);let P=a*.5,N=o*.5,I=N*v-P*_;if(n.yaw=Be(n.yaw+I*T*.05,-2,2),r.yaw=Be(r.yaw+I*L*.05,-2,2),w>2.5&&(this.emit("scrape",{c:n.n,o:r.n,x:(n.x+r.x)/2,y:n.y+.6,z:(n.z+r.z)/2,p:w}),w>11)){let F=R[0]*v+R[1]*_,z=-(y[0]*v+y[1]*_),q=(w-9)*.9;this.hurt(n,q*A/b,z>F?r:null,.7,"carpma"),this.hurt(r,q*E/b,F>=z?n:null,.7,"carpma")}}}weapons(t){this.waves=this.waves.filter(i=>{let n=i.c;i.r+=44*t;for(let r of this.cars){if(i.hit.has(r)||r.dead)continue;let a=r.x-n.x,o=r.z-n.z,l=Math.hypot(a,o);l<i.r&&Math.abs(r.y-n.y)<5&&(i.hit.add(r),this.hurt(r,18,n,1.5,"dalga")&&!r.dead&&(this.shove(r,a/(l||1),o/(l||1),27*(1-l/26)/r.spec.mass),r.spin=.55,r.v*=.86))}this.shots=this.shots.filter(r=>r.own===n||Math.hypot(r.x-n.x,r.z-n.z)>i.r||(this.emit("spark",{x:r.x,y:r.y,z:r.z}),!1));for(let r of this.mines)r.own!==n&&Math.hypot(r.x-n.x,r.z-n.z)<i.r&&(r.life=0);return i.r<18&&!n.dead});let e=this.shots;for(let i of e)if(i.k==="atis")for(let n of e)n.k==="gudum"&&n.own!==i.own&&n.life>0&&Math.hypot(n.x-i.x,n.z-i.z)<3&&(n.life=i.life=0,this.emit("burst",{x:n.x,y:n.y,z:n.z,k:"gudum"}));this.shots=e.filter(i=>{if(i.life-=t,i.life<=0)return!1;if(i.k==="gudum"){let n=i.tgt,r=n&&!n.dead?oi(n.s,i.s)*i.dir:-99,a=0;n&&r>-1.5?(a=r<13?i.vd:Be((n.d-i.d)*3.4,-9,9),n.warn=1,n.warnD=Math.min(n.warnD,Math.abs(r))):n&&(i.tgt=null,i.life=Math.min(i.life,.9),n.dead||(this.emit("dodge",{c:n.n}),this.gain(n,10,100))),i.vd+=Be(a-i.vd,-20*t,20*t),i.d+=i.vd*t,i.s=ai(i.s+i.dir*i.sp*t);let o=pn(i.s,i.d,{}),l=Bt(i.s,i.d);if(i.d<o.lo||i.d>o.hi)return n&&!n.dead&&r>0&&this.emit("dodge",{c:n.n}),this.emit("burst",{x:l.x,y:l.y+1,z:l.z,k:"atis"}),!1;let u=Math.max(vs(i.s,i.d,l.y),l.y)+.9;i.y+=((n&&r<30&&r>-1?n.y+.8:u)-i.y)*Math.min(1,t*9),i.x=l.x,i.z=l.z}else{i.x+=i.vx*t,i.z+=i.vz*t;let n=Ha(i.x,i.z,i.i,{}),r=pn(n.s,n.d,{});i.i=n.i,i.s=n.s,i.d=n.d;let a=Math.max(vs(n.s,n.d,n.y),n.y)+.8;if(i.y+=Be(a-i.y,-16*t,40*t),n.d<r.lo||n.d>r.hi)return this.emit("spark",{x:i.x,y:i.y,z:i.z}),!1}for(let n of this.mines)if(n.life>0&&Math.hypot(n.x-i.x,n.z-i.z)<2.4)return this.mine(n),!1;for(let n of this.solids)if(!n.off&&Math.abs(oi(n.s,i.s))<(n.l||2)/2+1&&Math.abs(n.d-i.d)<(n.w||.8)+.35&&i.y<n.y+2.6)return n.k==="varil"?this.barrel(n,i.own):this.emit("burst",{x:i.x,y:i.y,z:i.z,k:i.k}),!1;for(let n of this.cars){if(n.dead||n===i.own)continue;let r=Math.hypot(n.x-i.x,n.z-i.z),a=i.k==="gudum";if(r<(a?2.45:2.35)&&Math.abs(n.y+.8-i.y)<2.4)return this.emit("burst",{x:n.x,y:n.y+1,z:n.z,k:i.k}),this.hurt(n,a?32:12,i.own,a?2:.8,i.k)&&!n.dead&&(a?(n.v*=.5,n.spin=.85,n.yaw+=Math.random()<.5?3:-3):n.v*=.9),!1}return!0}),this.mines=this.mines.filter(i=>{if(i.life<=0)return!1;if(i.life-=t,i.arm-=t,i.arm<=0){for(let n of this.cars)if(!n.dead&&!(n.ghost>0)&&Math.abs(n.y-i.y)<1.6&&Math.hypot(n.x-i.x,n.z-i.z)<2.7)return this.mine(i),!1}return i.life>0}),this.domes=this.domes.filter(i=>{i.life-=t;let n=i.arm;if(i.arm-=t,n>0&&i.arm<=0&&this.emit("bolt",{x:i.x,y:i.y,z:i.z}),i.life<=0)return!1;if(i.arm<=0)for(let r of this.cars)!r.dead&&r!==i.own&&!i.hit.has(r)&&Math.abs(r.y-i.y)<4&&Math.hypot(r.x-i.x,r.z-i.z)<4.6&&(i.hit.add(r),this.emit("zap",{c:r.n,x:r.x,y:r.y+1,z:r.z}),this.hurt(r,13,i.own,1.2,"simsek")&&(r.shock=1.5));return!0})}mine(t){t.gone||(t.gone=1,t.life=0,this.emit("burst",{x:t.x,y:t.y+.6,z:t.z,k:"mayin"}),this.blast(t.x,t.y,t.z,5.4,30,t.own,"mayin",9))}view(){return this}},ni=s=>Math.round(s*100)/100,zp=s=>Math.round(Math.max(0,xt.bitis-(s.s>xt.bitis+900?s.s-ae:s.s))/100)/10,Bp=(s,t,e)=>({p:s.pos,l:Math.min(t,Math.max(1,s.lap+1)),hp:Math.round(100*s.hp/s.spec.hp),b:Math.round(s.boost),wd:s.warn?Math.round(s.warnD):0,mi:s.mineD<45?Math.round(s.mineD):0,k:s.lock,kt:Math.round(s.lockT*10)/10,pt:s.pts,s:s.slots.map(i=>i.t+i.n),w:s.warn?1:0,d:s.dead>0?1:0,f:s.done?1:0,dn:s.done?Math.round(s.done*10)/10:0,v:Math.round(Math.abs(s.v)*3.6),n:e,km:xt.bitis?zp(s):void 0});function Op(s){return[ni(s.t),s.cars.map(t=>[ni(t.x),ni(t.y),ni(t.z),Math.round(t.h*1e3)/1e3,ni(t.v),ni(t.pitch),ni(t.roll),ni(t.in.st),Math.round(t.hp),(t.nitro>0?1:0)|(t.shield>0?2:0)|(t.shock>0?4:0)|(t.dead>0?8:0)|(t.ghost>0?16:0)|(t.drift>.3?32:0)|(t.in.b&&!t.dd?64:0)|(t.done?128:0)|(t.bo?256:0)|(t.air?512:0)|(t.in.g?1024:0),t.pos,t.lap,ni(t.s),ni(t.vl),ni(t.sus),ni(t.ry)]),s.shots.map(t=>[t.id,t.k==="gudum"?0:1,ni(t.x),ni(t.y),ni(t.z)]),s.mines.map(t=>[t.id,ni(t.x),ni(t.y),ni(t.z)]),s.domes.map(t=>[t.id,ni(t.x),ni(t.y),ni(t.z),t.arm>0?1:0]),s.pads.map(t=>t.cd>0?"-":$s.indexOf(t.type)).join(""),s.solids.map(t=>t.off?1:0).join(""),s.hz.map(t=>t.on?1:0).join("")]}var uc=class{constructor(t,e){xs(e|0),this.b=[],this.pads=Up(),this.solids=xt.solids.map(i=>{let n=Bt(i.s,i.d);return{...i,x:n.x,y:n.y,z:n.z,h:n.h,off:0}}),this.hz=xt.hazards.map(i=>{let n=Bt(i.s,i.d);return{...i,x:n.x,y:n.y,z:n.z,on:!0}}),this.cars=t.map(i=>({...i,in:{st:0,b:0},x:0,y:0,z:0,ry:0,h:0,v:0,vl:0,sus:0,pitch:0,roll:0,hp:100,s:0,pos:1,lap:0,lock:-1,lockT:0})),this.off=null,this.jit=.02,this.iv=.033,this.shots=[],this.mines=[],this.domes=[]}push(t,e){let i=this.b;if(i.length&&t[0]<=i[i.length-1][0])return;let n=e/1e3-t[0];if((this.off===null||Math.abs(n-this.off)>.6)&&(this.off=n,i.length)){let r=i[i.length-1];i.length=0,i.push(r)}this.off=Math.min(n,this.off+8e-4),this.jit+=(n-this.off-this.jit)*.06,i.length&&(this.iv+=(Math.min(.3,t[0]-i[i.length-1][0])-this.iv)*.1),i.push(t),i.length>20&&i.shift()}sample(t){let e=this.b;if(!e.length)return null;let i=t/1e3-this.off-Be(.012+this.iv+this.jit*1.6,.05,.5),n=e.length-1;for(;n>0&&e[n][0]>i;)n--;let r=e[n],a=e[Math.min(n+1,e.length-1)],o=a===r?0:Be((i-r[0])/(a[0]-r[0]),0,1),l=a===r?Be(i-r[0],0,.14):0;this.cars.forEach((h,f)=>{let c=r[1][f],d=a[1][f],p=Math.abs(c[0]-d[0])+Math.abs(c[2]-d[2])>25?1:o,x=m=>c[m]+(d[m]-c[m])*p;h.h=c[3]+qa(d[3]-c[3])*p,h.v=x(4),h.vl=x(13),h.x=x(0)+(Math.sin(h.h)*h.v-Math.cos(h.h)*h.vl)*l,h.y=x(1),h.z=x(2)+(Math.cos(h.h)*h.v+Math.sin(h.h)*h.vl)*l,h.pitch=x(5),h.roll=x(6),h.in.st=x(7),h.hp=d[8];let g=d[9];h.nitro=g&1,h.shield=g&2,h.shock=g&4,h.dead=g&8,h.ghost=g&16,h.drift=g&32?1:0,h.in.b=g&64?1:0,h.in.g=g&1024?1:0,h.done=g&128,h.bo=!!(g&256),h.air=!!(g&512),h.pos=d[10],h.lap=d[11],h.s=d[12],h.sus=x(14),h.ry=x(15)});let u=h=>a[h].map(f=>[f,r[h].find(c=>c[0]===f[0])||f]);return this.shots=u(2).map(([h,f])=>({id:h[0],k:h[1]?"atis":"gudum",x:f[2]+(h[2]-f[2])*o,y:f[3]+(h[3]-f[3])*o,z:f[4]+(h[4]-f[4])*o})),this.mines=a[3].map(h=>({x:h[1],y:h[2],z:h[3]})),this.domes=a[4].map(h=>({x:h[1],y:h[2],z:h[3],arm:h[4]})),[...a[5]].forEach((h,f)=>{let c=this.pads[f];c&&(c.cd=h==="-"?1:0,h!=="-"&&(c.type=$s[+h]))}),[...a[6]].forEach((h,f)=>this.solids[f].off=+h),[...a[7]].forEach((h,f)=>this.hz[f].on=h==="1"),this.t=i,this}};var Hr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var en=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},N9=new Yn(-1,1,1,-1,0,1),Lu=class extends Fe{constructor(){super(),this.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new le([0,2,0,0,2,0],2))}},F9=new Lu,ys=class{constructor(t){this._mesh=new se(F9,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,N9)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var dc=class extends en{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zs.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ys(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ya=class extends en{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},pc=class extends en{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var mc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new qt);this._width=i.width,this._height=i.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dc(Hr),this.copyPass.material.blending=Kn,this.timer=new Ra}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ya!==void 0&&(a instanceof Ya?i=!0:a instanceof pc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new qt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Gp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Wr=class s extends en{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new qt(t.x,t.y):new qt(256,256),this.clearColor=new Lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,a,{type:ei,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new je(r,a,{type:ei,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let c=new je(r,a,{type:ei,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+h,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),a=Math.round(a/2)}let o=Gp;this.highPassUniforms=Zs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new qt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zs.clone(Hr.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:Hr.vertexShader,fragmentShader:Hr.fragmentShader,premultipliedAlpha:!0,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Lt,this._oldClearAlpha=1,this._basic=new ti,this._fsQuad=new ys(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new qt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,u=o+l;n.push((a*o+(a+1)*l)/u),r.push(u)}return new Te({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new qt(.5,.5)},direction:{value:new qt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Te({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Wr.BlurDirectionX=new qt(1,0);Wr.BlurDirectionY=new qt(0,1);function Zn(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Fe;l.morphTargetsRelative=o;let u=0;for(let h=0;h<s.length;++h){let f=s[h],c=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,p,h),u+=p}}if(e){let h=0,f=[];for(let c=0;c<s.length;++c){let d=s[c].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=s[c].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Vp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let c=0;c<f;++c){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][c]);let p=Vp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Vp(s){let t,e,i,n=-1,r=0;for(let u=0;u<s.length;++u){let h=s[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Vi:h.gpuType;if(n===-1&&(n=f),n!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ve(a,e,i),l=0;for(let u=0;u<s.length;++u){let h=s[u];if(h.isInterleavedBufferAttribute){let f=l/e;for(let c=0,d=h.count;c<d;c++)for(let p=0;p<e;p++){let x=h.getComponent(c,p);o.setComponent(c+f,p,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var U9=new Float64Array(1),u2=new Int32Array(U9.buffer);var ku=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(e)?o(t):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),_=0;_<m.length;++_){var M=m.charCodeAt(_);v[_]=M>96?M-97:M>64?M-39:M+4}for(var E=0,_=0;_<m.length;++_)v[E++]=v[_]<60?i[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,E)}function l(m,v,_,M,E,A,b){var S=m.exports.sbrk,R=M+3&-4,y=S(R*E),w=S(A.length),C=new Uint8Array(m.exports.memory.buffer);C.set(A,w);var T=v(y,M,E,w,A.length);if(T==0&&b&&b(y,R,E),_.set(C.subarray(y,y+M*E)),S(y-S(0)),T!=0)throw new Error("Malformed buffer data: "+T)}var u={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],c=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(_){var M=_.data;v.pending-=M.count,v.requests[M.id][M.action](M.value),delete v.requests[M.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([v],{type:"text/javascript"}),M=URL.createObjectURL(_),E=f.length;E<m;++E)f[E]=d(M);for(var E=m;E<f.length;++E)f[E].object.postMessage({});f.length=m,URL.revokeObjectURL(M)}function x(m,v,_,M,E){for(var A=f[0],b=1;b<f.length;++b)f[b].pending<A.pending&&(A=f[b]);return new Promise(function(S,R){var y=new Uint8Array(_),w=++c;A.pending+=m,A.requests[w]={resolve:S,reject:R},A.object.postMessage({id:w,count:m,size:v,source:y,mode:M,filter:E},[y.buffer])})}function g(m){var v=m.data;self.ready.then(function(_){if(!v.id)return self.close();try{var M=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],M,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:M},[M.buffer])}catch(E){self.postMessage({id:v.id,count:v.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,_,M,E){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,_,M,r.exports[u[E]])},decodeIndexBuffer:function(m,v,_,M){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,_,M)},decodeIndexSequence:function(m,v,_,M){l(r,r.exports.meshopt_decodeIndexSequence,m,v,_,M)},decodeGltfBuffer:function(m,v,_,M,E,A){l(r,r.exports[h[E]],m,v,_,M,r.exports[u[A]])},decodeGltfBufferAsync:function(m,v,_,M,E){return f.length>0?x(m,v,_,h[M],u[E]):a.then(function(){var A=new Uint8Array(m*v);return l(r,r.exports[h[M]],A,m,v,_,r.exports[u[E]]),A})}}})();var Nu="v/",$n={},Du=s=>$n[s]=$n[s]||fetch(Nu+s).then(t=>{if(!t.ok)throw Error(s+" "+t.status);return t.arrayBuffer()}),Pe={tex:{},car:null},Hp=s=>ku.ready.then(()=>{let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,t))),i=8+t+(4-(8+t)%4)%4,n=ku,r=a=>new Uint8Array(s,i+a[0],a[1]);Pe.car=Pe.car||{meta:e.meta,m:e.meta.map(()=>({}))};for(let a of e.L){let o=new Int16Array(a.v*4),l=new Int8Array(a.v*4),u=new Uint8Array(a.v*4),h=a.v>65535?new Uint32Array(a.i):new Uint16Array(a.i),f=m=>new Uint8Array(m.buffer);n.decodeVertexBuffer(f(o),a.v,8,r(a.p)),n.decodeVertexBuffer(f(l),a.v,4,r(a.n)),n.decodeVertexBuffer(u,a.v,4,r(a.c)),n.decodeIndexBuffer(f(h),a.i,a.v>65535?4:2,r(a.x));let c=new Float32Array(a.v*3),d=new Float32Array(a.v*3),p=new Float32Array(a.v*4),x=new Uint8Array(a.v*4);for(let m=0;m<a.v;m++){for(let v=0;v<3;v++)c[m*3+v]=o[m*4+v]/1e4,d[m*3+v]=l[m*4+v]/127,p[m*4+v]=(u[m*4+v]/255)**2;p[m*4+3]=u[m*4+3]/255,x[m*4]=l[m*4+3]*2,x[m*4+1]=u[m*4+3]}let g=Pe.car.m[a.m];(g[a.g]=g[a.g]||[])[a.l]={p:c,n:d,c:p,r:x,i:h}}return Pe.car}),bc=(s=!0)=>{let t=$n.car_=$n.car_||Du("araclar.bin").then(Hp);return s?$n.car0=$n.car0||t.then(()=>Du("araclar0.bin")).then(Hp):t},Wp=()=>Du("ses.bin"),z9=["asfalt","beton","c0","c1","c2","c3","c4","c5","dukkan","cim","kaya"],B9=["asfalt_n","c0_n","c1_n","c2_n","c3_n","c4_n","c5_n","c0_o","c1_o","c2_o","c3_o","c4_o","c5_o","dukkan_o","dukkan_n","kaya_n"];function qp(s,t){let e=[...z9.map(r=>[r,"jpg",1]),["yaprak","png",1],["palmiye","png",1],["patlama","jpg",0],...s==="dusuk"?[]:B9.filter(r=>s==="yuksek"||!/_n$/.test(r)).map(r=>[r,"jpg",0])].filter(r=>!Pe.tex[r[0]]),i=0,n=new Ws;return Promise.all([bc(s!=="dusuk"),...e.map(([r,a,o])=>new Promise((l,u)=>n.load(Nu+r+"."+a,h=>{h.wrapS=h.wrapT=Vn,h.colorSpace=o?gi:ji,h.anisotropy=s==="dusuk"?2:s==="orta"?4:8,Pe.tex[r]=h,t&&t(++i/e.length),l()},void 0,()=>u(Error(r)))))])}var gc={f:null},Fu=s=>$n["h/"+s]=$n["h/"+s]||new Promise((t,e)=>{let i=new XMLHttpRequest;i.open("GET",Nu+"h/"+s+".bin?s=1"),i.responseType="arraybuffer",i.onprogress=n=>{gc.f&&n.lengthComputable&&gc.f(s,n.loaded/n.total)},i.onload=()=>i.status===200||i.status===0&&i.response?t(i.response):e(Error(s+" "+i.status)),i.onerror=()=>e(Error(s)),i.send()}).catch(t=>{throw delete $n["h/"+s],t});var vc=7,Ft=()=>(vc=(vc*1664525+1013904223)%4294967296,vc/4294967296),mt=(s,t)=>s+Ft()*(t-s),Ln=(s,t,e)=>(e=(e-s)/(t-s),e=e<0?0:e>1?1:e,e*e*(3-2*e)),Ji=(s,t,e)=>{let i=document.createElement("canvas");return i.width=s,i.height=t,e(i.getContext("2d"),s,t),i},nn=(s,t={})=>{let e=new un(s);return e.colorSpace=gi,t.rep&&(e.wrapS=e.wrapT=Vn),e.anisotropy=t.an||8,e},Qn=(s,t,e,i,n)=>{let r=new Fe;return r.setAttribute("position",new le(s,3)),t&&r.setAttribute("uv",new le(t,2)),e&&r.setAttribute("color",new le(e,3)),n&&r.setAttribute("normal",new le(n,3)),i&&r.setIndex(i),r},Qs={neon:{fog:"#b79a86",fd:.00165,sun:[[-.78,.3,-.55],"#ffc58c",4.3],hemi:["#8fa3c4","#8a7462",1],sky:{z:[.1,.19,.38],h:[.86,.6,.4],g:[.17,.145,.125],cl:.46,cs:1.5,cc:[1,.78,.6]},env:1.35,wet:.12,lamp:1,exp:1,bloom:.16,road:"#ffffff",night:.55,sat:.94},sahil:{fog:"#b4c9d8",fd:9e-4,sun:[[-.62,.72,-.42],"#fff0dc",4.6],hemi:["#a9c6e8","#8a7c62",.7],sky:{z:[.055,.17,.43],h:[.6,.74,.86],g:[.22,.2,.16],cl:.42,cs:1.15,cc:[1,.98,.95]},env:.95,wet:0,lamp:0,exp:.7,bloom:.1,road:"#fbf6ee",night:0,sat:.97},sanayi:{fog:"#a3a9aa",fd:.0024,sun:[[.55,.55,.36],"#fff1df",1.9],hemi:["#b9c2c8","#6f6a62",.95],sky:{z:[.3,.34,.38],h:[.66,.67,.66],g:[.2,.19,.175],cl:.66,cs:.8,cc:[.95,.95,.96]},env:.95,wet:.85,lamp:.6,exp:.78,bloom:.13,road:"#f2f1ee",night:.35,sat:.86}},ts=(s,t)=>{let e=Hi[s],i=Ce[s];return e===e&&Math.sign(e)===t?Math.max(i,Math.abs(e)+xt.alt.w):i},xc=s=>{let t=Hi[s];return t===t&&Math.abs(t)-xt.alt.w>Ce[s]};function kn(s,t=0,e=te,i=20,n,r){let a=[],o=[],l=[],u=[],h=typeof s=="function"?s:()=>s,f=h(t%te).length;for(let d=t;d<=e;d++){let p=d%te,x=d*ve;for(let[g,m,v]of h(p))a.push(De[p]-vi[p]*g,Li[p]+m,Ne[p]+xi[p]*g),o.push(v||0,x/i),r&&u.push(r(p))}for(let d=0;d<e-t;d++)if(!(n&&!(n((d+t)%te)&&n((d+t+1)%te))))for(let p=0;p<f-1;p++){let x=d*f+p,g=x+f;l.push(x,x+1,g,x+1,g+1,g)}let c=Qn(a,o,null,l);return r&&c.setAttribute("hw",new le(u,1)),c.computeVertexNormals(),c}var O9=`varying vec2 vUv;uniform vec3 sd,sc,z0,h0,g0,cc;uniform float cl,cs;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<7;i++){s+=a*ns(p);p=m*p*2.03+7.1;a*=.5;}return s;}
float dn(vec2 p){float c=fb(p+fb(p*1.7)*.35);return smoothstep(1.-cl-.12,1.-cl+.26,c);}
void main(){float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.14159265;vec3 n=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));float y=max(n.y,0.),d=max(dot(n,sd),0.);
 vec3 c=mix(h0,z0,1.-exp(-y*4.2));c=mix(c,z0*.82,smoothstep(.35,1.,y));float lo=pow(1.-y,7.);c+=sc*(pow(d,5.)*.10*lo+pow(d,24.)*.13+pow(d,220.)*.55);
 if(n.y>.004){vec2 p=n.xz/(n.y+.10)*.62*cs+3.7;float a=dn(p);if(a>.002){vec2 l=normalize(sd.xz+1e-4)*.085;float s=dn(p+l)*.6+dn(p+l*2.3)*.4;float li=exp(-s*1.6);vec3 q=mix(z0*1.1+h0*.38,cc*(.62+.5*sc/max(sc.x,.01)),li);q+=sc*pow(d,10.)*.25*(1.-a);q=mix(q,c,exp(-y*9.)*.75);c=mix(c,q,a*smoothstep(.0,.09,n.y)*.93);}}
 if(n.y<0.)c=mix(h0*.72,g0,smoothstep(0.,-.12,n.y));gl_FragColor=vec4(c,1.);}`;function Bu(s,t,e=3072){let i=t.sky,n=new W(...t.sun[0]).normalize(),r=new Lt(t.sun[1]).multiplyScalar(t.sun[2]*.55),a=d=>new W(...d),o=new Te({uniforms:{sd:{value:n},sc:{value:new W(r.r,r.g,r.b)},z0:{value:a(i.z)},h0:{value:a(i.h)},g0:{value:a(i.g)},cc:{value:a(i.cc)},cl:{value:i.cl},cs:{value:i.cs}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:O9,depthTest:!1,depthWrite:!1}),l=new je(e,e/2,{type:ei,minFilter:ui,magFilter:ui,depthBuffer:!1});l.texture.wrapS=Vn;let u=new se(new He(2,2),o),h=new Hn;h.add(u),u.frustumCulled=!1;let f=s.getRenderTarget(),c=s.toneMapping;return s.toneMapping=Ki,s.setRenderTarget(l),s.render(h,new Yn(-1,1,1,-1,0,1)),s.setRenderTarget(f),s.toneMapping=c,o.dispose(),u.geometry.dispose(),l}var Xp=s=>{let t=new se(new En(1500,40,20),new Te({side:Mi,depthWrite:!1,uniforms:{t:{value:s}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D t;void main(){vec3 n=normalize(v);gl_FragColor=vec4(textureLod(t,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5),0.).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return t.renderOrder=-10,t};function Ou(s,t,e){let i=new Hn;if(i.add(Xp(t.texture)),e)for(let[o,l,u,h,f]of[[0,60,0,60,26],[60,30,20,10,50],[-60,30,-20,10,50]]){let c=new se(new He(h,f),new ti({color:new Lt(5,5,5),side:_e}));c.position.set(o,l,u),c.lookAt(0,0,0),i.add(c)}let n=new Br(s),r=s.toneMapping;s.toneMapping=Ki;let a=n.fromScene(i,0,.1,2e3);return s.toneMapping=r,n.dispose(),a}function G9(s,t){let e=s!=="dusuk",i=s==="yuksek",n=Pe.tex,r=o=>{let l={};return o.map&&(l.map=o.map),l.color=o.color||"#ffffff",o.vc&&(l.vertexColors=!0),o.side&&(l.side=o.side),o.at&&(l.alphaTest=o.at),e?(l.roughness=o.r===void 0?.9:o.r,l.metalness=o.m||0,o.n&&i&&(l.normalMap=o.n,l.normalScale=new qt(o.ns||1,o.ns||1)),o.o&&(l.roughnessMap=l.metalnessMap=o.o,l.roughness=l.metalness=1),new _i(l)):new Oi(l)};return{S:r,facade:o=>{let l=r({map:n[o],n:i?n[o+"_n"]:null,o:n[o+"_o"],vc:1});return e&&(l.envMapIntensity=1.15,l.onBeforeCompile=u=>{u.uniforms.uL={value:t.night},u.fragmentShader=`uniform float uL;
`+u.fragmentShader.replace("#include <emissivemap_fragment>","{float e=texture2D(roughnessMap,vRoughnessMapUv).r;vec2 c=floor(vRoughnessMapUv*8.);float r=fract(sin(dot(c,vec2(12.9,78.2)))*4375.5);totalEmissiveRadiance+="+(o==="dukkan"?"e*diffuseColor.rgb*(.25+uL*2.6)":"e*uL*(.3+.7*r)*step(.45,r)*mix(vec3(1.,.66,.34),vec3(1.,.86,.66),fract(r*7.))*.8")+";}").replace("uniform float uL;","uniform float uL;")},l.customProgramCacheKey=()=>"cephe"+t.night+(o==="dukkan")),l},std:e,hi:i}}function V9(s,t,e){let i=s.S({map:Pe.tex.asfalt,n:s.std?Pe.tex.asfalt_n:null,ns:.55,r:.92,color:t.road});return s.std&&(i.envMapIntensity=1),i.onBeforeCompile=n=>{n.uniforms.uW={value:s.std?t.wet:0},n.uniforms.uS={value:xt.theme==="sahil"?0:1},n.uniforms.uZ={value:xt.theme==="neon"?1:0},n.vertexShader=`attribute float hw;varying float vW;varying vec2 vQ;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW=hw;vQ=uv;`),n.fragmentShader=`varying float vW;varying vec2 vQ;uniform float uW,uS,uZ;float pud=0.;float vh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
`+n.fragmentShader.replace("#include <map_fragment>",`vec2 q=vQ;vec3 a1=texture2D(map,q/4.1).rgb;vec3 a2=texture2D(map,vec2(q.y,q.x)/29.+.37).rgb;vec3 a3=texture2D(map,q/11.3+.13).rgb;float mac=clamp((a2.r/.045-1.)*2.4,-1.4,1.4);vec3 col=a1*2.35*(1.+mac*.16+(a3.r/.045-1.)*.5);
   float ad=abs(q.x),lane=vW*2./3.,lx=abs(mod(q.x+vW,lane)-lane*.5);float tr=exp(-pow((lx-.82)/.3,2.));col*=1.-.2*tr;
   float pt=step(.86,fract(sin(floor(q.y/9.)*17.3+floor((q.x+vW)/lane)*5.1)*43.7));col*=1.-.2*pt*step(.3,lx/lane*2.);
   float dash=smoothstep(.085,.06,abs(ad-lane*.5))*step(fract(q.y/11.),.36);float ed=smoothstep(.095,.07,abs(ad-(vW-.62)));float wr=smoothstep(.05,.6,.66+mac*.22+(a1.r/.045-1.)*.7);float ln=max(dash,ed)*wr;col=mix(col,vec3(.56,.55,.51),ln*.86);
   if(uS>.5){float zc=abs(mod(q.y,208.)-104.),z=step(zc,2.1)*step(fract(q.x/1.15),.52)*step(ad,vW-1.)*smoothstep(.1,.5,.7+mac*.25+(a1.r/.045-1.)*.8);col=mix(col,vec3(.6,.59,.55),z*.8*uZ);
    vec2 mc=vec2(mod(q.x+vW,lane)-lane*.5,mod(q.y,46.)-23.-9.*sin(floor(q.y/46.)*7.+floor((q.x+vW)/lane)*3.));float mr=length(mc),mk=step(.55,fract(sin(floor(q.y/46.)*3.7+floor((q.x+vW)/lane)*9.1)*51.3));float rg=smoothstep(.41,.38,mr)*mk;col=mix(col,vec3(.05,.05,.052)*(.8+.7*step(.5,fract((mc.x+mc.y)*7.))*step(.5,fract((mc.x-mc.y)*7.))),rg*.85);col*=1.-.55*smoothstep(.05,0.,abs(mr-.42))*mk;}
   float pn=vn(q*vec2(.3,.085))*.62+vn(q*vec2(.9,.3)+9.)*.28+tr*.1+(a1.r/.045-1.)*.05;pud=smoothstep(.98-uW*.36,1.03-uW*.33,pn)*step(.5,uW);col*=mix(1.,.55,max(pud,uW*.55));diffuseColor.rgb*=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.94,.7,uW)-tr*.07,.04,pud);roughnessFactor=mix(roughnessFactor,.6,ln*.5*(1.-pud));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(mix(normal,nonPerturbedNormal,pud*.97));`)},i.customProgramCacheKey=()=>"yol"+e,i}function Yp(s,t){vc=7,_s.length=0;let e=new hi,i=Qs[xt.theme],n=xt.theme==="neon",r=xt.theme==="sahil",a=xt.theme==="sanayi",o=[],l=[],u=[],h=[],f=G9(s,i),{S:c,std:d}=f,p=Pe.tex,x=(B,$,X=3)=>{if(!B.length)return;let V=B.length>1?Zn(B.map(lt=>lt.index?lt.toNonIndexed():lt)):B[0],nt=new se(V,$);return nt.castShadow=!!(X&1)&&s!=="orta",nt.receiveShadow=!!(X&2),e.add(nt),nt},g=(B,$,X,V,nt,lt,ft,tt,j)=>{let ot=new $e($,X,V);if(j){let At=ot.attributes.uv,zt=ot.attributes.position,Gt=ot.attributes.normal;for(let jt=0;jt<At.count;jt++){let ie=Math.abs(Gt.getX(jt))>.5?zt.getZ(jt):zt.getX(jt),G=Math.abs(Gt.getY(jt))>.5?zt.getZ(jt):zt.getY(jt);At.setXY(jt,ie/j,G/j)}}return tt&&ot.rotateY(tt),ot.translate(nt,lt,ft),B.push(ot),ot},m=B=>ts(me(B),1),v=B=>ts(me(B),-1),_=(B,$)=>$>0?m(B):-v(B),M=Xp(t.texture);e.add(M);let b=[kn(B=>{let $=Ce[B]+.25;return[-1,-.5,0,.5,1].map(X=>[X*$,0,X*$])},0,te,1,null,B=>Ce[B])],S=V9(f,i,s);if(xt.alt){let B=xt.alt,$=Math.ceil(B.a/ve),X=Math.floor(B.b/ve),V=B.gap,nt=lt=>!V||lt*ve<V[0]||lt*ve>V[1];if(b.push(kn(lt=>{let ft=Hi[lt]||0,tt=B.w+.25;return[[ft-tt,-.03,-tt],[ft,-.03,0],[ft+tt,-.03,tt]]},$,X,1,nt,()=>B.w)),V){let lt=[];for(let ft of V){let tt=Bt(ft,Je(ft));g(lt,B.w*2,1.6,1,tt.x,tt.y-.85,tt.z,tt.h,4)}x(lt,c({map:p.beton,color:"#8d8478"}))}}{let B=new se(Zn(b),S);B.receiveShadow=!0,e.add(B)}let R=[];for(let B of[1,-1])R.push(kn($=>[[B>0?Ce[$]-.62:-Ce[$]-.05,.012,0],[B>0?Ce[$]+.05:-Ce[$]+.62,.05,1]].map((X,V)=>B>0?X:[X[0],V?.012:.05,X[2]]),0,te,3.2,$=>Math.abs(Ye[$])>.0085&&!(xc($)||Hi[$]===Hi[$]&&Math.abs(Hi[$])>3)));x(R,c({map:nn(Ji(32,64,B=>{B.fillStyle="#a52a22",B.fillRect(0,0,32,32),B.fillStyle="#d6d2c8",B.fillRect(0,32,32,32),B.globalAlpha=.16;for(let $=0;$<90;$++)B.fillStyle=Ft()<.7?"#111":"#fff",B.fillRect(Ft()*32,Ft()*64,mt(1,7),1.4)}),{rep:1}),r:.8}),2);let y=[],w=[],C=[],T=(B,$,X,V)=>{let nt=lt=>ft=>lt.map(([tt,j,ot])=>[B(ft)+$*tt,j,ot]).sort((tt,j)=>tt[0]-j[0]);r?(w.push(kn(nt([[.32,.42,0],[.25,.5,.1],[.33,.58,.2],[.25,.68,.3],[.32,.76,.4]]),0,te,4,X)),y.push(kn(nt([[.1,-.02,0],[.18,.12,.06],[.62,.12,.2],[.66,-1.2,.6]]),0,te,4,X))):(y.push(kn(nt([[.2,0,0],[.36,.26,.08],[.44,.92,.25],[.66,.92,.31]]),0,te,4,X)),y.push(kn(nt([[.66,.92,.31],[.95,-1.4,.9]]),0,te,4,X)))};if(T(B=>ts(B,1),1),T(B=>-ts(B,-1),-1),xt.alt){let B=Math.sign(xt.alt.o);T($=>B*Ce[$],B,xc),T($=>Hi[$]===Hi[$]?Hi[$]-B*xt.alt.w:0,-B,xc)}if(x(y,c({map:p.beton,color:a?"#a9a59a":"#c9c2b4",side:_e,r:.9})),r){x(w,c({color:"#b9bec2",r:.38,m:.75,side:_e}));for(let B=2;B<ae;B+=4)for(let $ of[1,-1]){let X=Bt(B,_(B,$)+$*.42);g(C,.09,.85,.12,X.x,X.y+.35,X.z,X.h)}x(C,c({color:"#8b8f92",r:.5,m:.6}))}let L=[["VOLTAJ","#12161c","#e9ecef"],["LODOS TIRES","#c8a21a","#15161a"],["MARTI OIL","#e8e6df","#a8281e"],["KIVILCIM","#1d3d63","#f0f2f4"],["BOZKIR MOTOR","#7d1f1a","#f3efe6"],["ANKA F\u0130LO","#24483a","#e8eee6"],["POYRAZ","#e6e8ea","#1c3f77"],["GECE FM","#2a2a2f","#e4b23c"]],P=nn(Ji(1024,512,B=>L.forEach(([$,X,V],nt)=>{let lt=nt%2*512,ft=(nt>>1)*128;B.fillStyle=X,B.fillRect(lt,ft,512,128),B.fillStyle=V,B.textAlign="center",B.textBaseline="middle";let tt=82;do B.font=`700 ${tt}px "Barlow Condensed","Arial Narrow",sans-serif`,tt-=4;while(B.measureText($).width>440);B.fillText($,lt+256,ft+68),B.globalAlpha=.1;for(let j=0;j<60;j++)B.fillStyle=Ft()<.5?"#000":"#fff",B.fillRect(lt+Ft()*512,ft+Ft()*128,mt(2,40),mt(1,3));B.globalAlpha=1}))),N=[],I=xt.tunnel||[-99,-99],F=B=>B>I[0]-14&&B<I[1]+14,z=0,q=(B,$)=>{let X=B.attributes.uv;for(let V=0;V<X.count;V++)X.setXY(V,$%2*.5+X.getX(V)*.5,1-(($>>1)+1)*.25+X.getY(V)*.25);return B};for(let B=0;B<ae;B+=5){let $=Ye[me(B)],X=B<60||B>ae-70;if(!(Math.abs($)>.009||X)||F(B)||r&&!X&&Math.abs($)<.013)continue;let V=$>0?-1:1,nt=_(B+2.5,V)+V*.42,lt=Bt(B+.15,_(B,V)+V*.42),ft=Bt(B+4.85,_(B+5,V)+V*.42),tt=r?.8:.94,j=.92,ot=Math.floor(B/5)%8,At=V>0?[0,2,1,1,2,3]:[0,1,2,1,3,2],zt=V>0?[1,0,0,0,1,1,0,1]:[0,0,1,0,0,1,1,1],Gt=Qn([lt.x,lt.y+tt,lt.z,ft.x,ft.y+tt,ft.z,lt.x,lt.y+tt+j,lt.z,ft.x,ft.y+tt+j,ft.z],zt,null,At);Gt.computeVertexNormals(),N.push(q(Gt,ot))}if(N.length&&x(N,c({map:P,r:.6,side:_e})),!r){let B=[],$=[],X=ft=>{let tt=ft*ve;return Math.floor(tt/210)%3!==1&&!F(tt)&&Math.abs(Ye[ft])<.0135};for(let ft of[1,-1]){B.push(kn(tt=>[[_(tt*ve,ft)+ft*.6,.9,0],[_(tt*ve,ft)+ft*.6,3.1,2.2]].sort((j,ot)=>j[2]-ot[2]),0,te,1,X));for(let tt=0;tt<ae;tt+=4)if(X(me(tt))){let j=Bt(tt,_(tt,ft)+ft*.64);g($,.07,2.4,.07,j.x,j.y+2,j.z,j.h)}}let V=nn(Ji(64,64,ft=>{ft.clearRect(0,0,64,64),ft.strokeStyle="#aab0b2",ft.lineWidth=4,ft.beginPath(),ft.moveTo(0,0),ft.lineTo(64,64),ft.moveTo(64,0),ft.lineTo(0,64),ft.stroke()}),{rep:1});V.repeat.set(5,5);let nt=new Oi({map:V,transparent:!0,opacity:.6,side:_e,depthWrite:!1,color:"#8d9294"}),lt=x(B,nt,0);lt&&(lt.renderOrder=3),x($,c({color:"#7d8284",r:.5,m:.5}),1)}let it=(B,$)=>{let X=1e18,V=0;for(let nt=0;nt<te;nt+=3){let lt=(De[nt]-B)**2+(Ne[nt]-$)**2;lt<X&&(X=lt,V=nt)}return[V,-(B-De[V])*vi[V]+($-Ne[V])*xi[V]]},st=(B,$)=>{let X=(ot,At)=>{let zt=Math.sin(ot*127.1+At*311.7)*43758.5;return zt-Math.floor(zt)},V=Math.floor(B),nt=Math.floor($),lt=B-V,ft=$-nt,tt=lt*lt*(3-2*lt),j=ft*ft*(3-2*ft);return(X(V,nt)*(1-tt)+X(V+1,nt)*tt)*(1-j)+(X(V,nt+1)*(1-tt)+X(V+1,nt+1)*tt)*j},ut=xt.alt&&xt.alt.gap,Y=r?(B,$)=>{let[X,V]=it(B,$),nt=X*ve,lt=ii(B,$),ft=V>0,tt=Li[X]-.55-.5*Ln(2,8,lt);ft?tt+=Ln(9,95,lt)*(15+46*st(B/85+3,$/85)+14*st(B/28,$/28)+5*st(B/11,$/11)):tt+=(-Li[X]-8.4)*Ln(8,42,lt)+Ln(5,20,lt)*st(B/20,$/20)*2.4;let j=0;for(let ot of xt.bridges){let At=(ot[0]+ot[1])/2,zt=(ot[1]-ot[0])/2;j=Math.max(j,1-Ln(zt-14,zt+22,Math.abs(nt-At)))}if(j>0){let ot=j*(1-Ln(70,170,ft?lt:0));tt=tt*(1-ot)-10*ot}return ut&&!ft&&nt>ut[0]-10&&nt<ut[1]+10&&lt<26&&(tt=Math.min(tt,-9)),tt}:(B,$)=>{let[X]=it(B,$),V=ii(B,$);return(Li[X]-.32)*(1-Ln(40,170,V))-.1*Ln(0,4,V)};{let B=r?[-770,-480,1410,1030]:[-760,-590,1420,1250],$=r?11:14,X=Math.ceil(B[2]/$),V=Math.ceil(B[3]/$),nt=[],lt=[],ft=[],tt=[],j=[];for(let Gt=0;Gt<=V;Gt++)for(let jt=0;jt<=X;jt++){let ie=B[0]+jt*$,G=B[1]+Gt*$,ye=Y(ie,G);j.push(ye),nt.push(ie,ye,G),lt.push(ie,G),ft.push(1,1,1)}for(let Gt=0;Gt<V;Gt++)for(let jt=0;jt<X;jt++){let ie=Gt*(X+1)+jt,G=ie+X+1;r&&Math.max(j[ie],j[ie+1],j[G],j[G+1])<-7||tt.push(ie,G,ie+1,ie+1,G,G+1)}let ot=Qn(nt,lt,ft,tt);if(ot.computeVertexNormals(),r){let Gt=ot.attributes.normal,jt=ot.attributes.color;for(let ie=0;ie<j.length;ie++){let G=1-Gt.getY(ie),ye=nt[ie*3],oe=nt[ie*3+2],ue=Ln(.16,.34,G+.12*(st(ye/14,oe/14)-.5)),wt=Ln(2.4,.7,j[ie]+st(ye/9,oe/9)*1.2)*(1-ue);jt.setXYZ(ie,ue,wt,st(ye/60,oe/60))}}let At;if(r)At=c({map:p.cim,vc:1,r:.95}),At.onBeforeCompile=Gt=>{Gt.uniforms.uK={value:p.kaya},Gt.fragmentShader=`uniform sampler2D uK;
`+Gt.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 g0=texture2D(map,q/5.).rgb;float gl=dot(g0,vec3(.3,.6,.1))*(.75+4.*texture2D(map,q/61.).g);vec3 gr=mix(vec3(1.55,1.22,.62),vec3(.82,1.02,.46),smoothstep(.25,.75,vColor.b))*gl*1.25;vec3 rk=texture2D(uK,q/13.).rgb*mix(vec3(.92,.85,.76),vec3(.75,.7,.64),texture2D(uK,q/57.).r)*1.15;vec3 sa=vec3(.62,.52,.38)*(.82+.7*texture2D(uK,q/7.).r*.5);float n=texture2D(uK,q/19.).r-.4;vec3 col=mix(gr,sa,smoothstep(.35,.65,vColor.g+n*.5));col=mix(col,rk,smoothstep(.35,.62,vColor.r+n*.6));diffuseColor.rgb*=col;").replace("#include <color_fragment>","")},At.customProgramCacheKey=()=>"arazi"+d;else{let Gt=a?p.beton:p.asfalt;At=c({map:Gt,r:.93,color:a?"#8f8a80":"#c9c4bc"}),At.onBeforeCompile=jt=>{jt.fragmentShader=jt.fragmentShader.replace("#include <map_fragment>",a?"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*(.35+2.*texture2D(map,q/47.).r);vec2 f=abs(fract(q/6.)-.5);c*=1.-.45*step(.49,max(f.x,f.y));c=mix(c,c*vec3(.55,.5,.42),smoothstep(.27,.36,texture2D(map,q/83.+.3).r));diffuseColor.rgb*=c;":"vec2 q=vMapUv;vec3 c=texture2D(map,q/6.).rgb*1.9*(.55+10.*texture2D(map,q/41.).r);diffuseColor.rgb*=c;")},At.customProgramCacheKey=()=>"zemin"+xt.theme+d}let zt=new se(ot,At);if(zt.receiveShadow=!0,e.add(zt),!r){let Gt=new se(new He(5200,5200),c({color:a?"#5d5a54":"#4b4743"}));Gt.rotation.x=-Math.PI/2,Gt.position.y=-1.4,e.add(Gt)}}if(!r){let B=[],$=n?5.6:3.6;for(let V of[1,-1])B.push(kn(nt=>[[_(nt*ve,V)+V*.8,-.02,0],[_(nt*ve,V)+V*(.8+$),-.02,$]].sort((lt,ft)=>lt[0]-ft[0]),0,te,1));let X=nn(Ji(256,256,V=>{V.fillStyle="#8b857b",V.fillRect(0,0,256,256);for(let nt=0;nt<4;nt++)for(let lt=0;lt<4;lt++)V.fillStyle=`rgba(${Ft()<.5?"0,0,0":"255,250,240"},${mt(.02,.12)})`,V.fillRect(lt*64,nt*64,64,64);V.strokeStyle="rgba(30,28,25,.75)",V.lineWidth=2;for(let nt=0;nt<=4;nt++)V.beginPath(),V.moveTo(nt*64,0),V.lineTo(nt*64,256),V.moveTo(0,nt*64),V.lineTo(256,nt*64),V.stroke();for(let nt=0;nt<700;nt++)V.fillStyle=Ft()<.6?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)",V.fillRect(Ft()*256,Ft()*256,2,2)}),{rep:1});X.repeat.set(.42,.42),x(B,c({map:X,r:.88,color:n?"#ffffff":"#b9b3a6"}),2)}let gt=[],bt=[],Mt=1;if(!r)for(let B=20;B<ae-10;B+=38){if(Mt=-Mt,F(B))continue;let $=_(B,Mt),X=Bt(B,$+Mt*1.5),V=new Ee(.06,.1,8.2,8);V.translate(X.x,X.y+4.1,X.z),gt.push(V);let nt=Bt(B,$-Mt*1.1);g(gt,2.8,.09,.09,(X.x+nt.x)/2,X.y+8.15,(X.z+nt.z)/2,X.h),g(gt,.7,.12,.26,nt.x,X.y+8.1,nt.z,X.h),g(bt,.55,.03,.18,nt.x,X.y+8.03,nt.z,X.h),i.lamp&&l.push([nt.x,X.y+7.95,nt.z])}x(gt,c({color:"#4d5255",r:.5,m:.6}),1);{let B=new ti({color:"#ffdca8"});B.color.multiplyScalar(i.lamp?2.2:.8),x(bt,B,0)}{let B=[],$=[];for(let V of xt.ramps){let lt=[],ft=[],tt=[],j=[],ot=[],At=[];for(let ie=0;ie<=12;ie++){let G=V.s+V.l*ie/12*.9999,ye=Bt(G,V.d-V.w),oe=Bt(G,V.d+V.w),ue=vs(G,V.d,ye.y)-ye.y+.02;lt.push(ye.x,ye.y+ue,ye.z,oe.x,oe.y+ue,oe.z),ft.push(0,V.l*ie/12/4,1,V.l*ie/12/4),j.push(ye.x,ye.y+ue,ye.z,ye.x,ye.y-.1,ye.z,oe.x,oe.y+ue,oe.z,oe.x,oe.y-.1,oe.z);let wt=V.l*ie/12/2;if(At.push(wt,ue/2,wt,0,wt,ue/2,wt,0),ie<12){let Oe=ie*2;tt.push(Oe,Oe+1,Oe+2,Oe+1,Oe+3,Oe+2);let Wt=ie*4;ot.push(Wt,Wt+4,Wt+1,Wt+1,Wt+4,Wt+5,Wt+2,Wt+3,Wt+6,Wt+3,Wt+7,Wt+6)}}let zt=48;ot.push(zt,zt+2,zt+1,zt+1,zt+2,zt+3);let Gt=Qn(lt,ft,null,tt);Gt.computeVertexNormals(),B.push(Gt);let jt=Qn(j,At,null,ot);jt.computeVertexNormals(),$.push(jt)}let X=nn(Ji(512,256,V=>{V.fillStyle="#5b5e60",V.fillRect(0,0,512,256);for(let nt=0;nt<1500;nt++)V.fillStyle=Ft()<.5?"rgba(0,0,0,.14)":"rgba(255,255,255,.08)",V.fillRect(Ft()*512,Ft()*256,mt(2,16),1.5);V.fillStyle="#d9a917",V.fillRect(0,0,34,256),V.fillRect(478,0,34,256),V.fillStyle="#17181a";for(let nt=-1;nt<5;nt++)for(let lt of[0,478])V.beginPath(),V.moveTo(lt,nt*64),V.lineTo(lt+34,nt*64+34),V.lineTo(lt+34,nt*64+66),V.lineTo(lt,nt*64+32),V.fill();V.fillStyle="rgba(225,222,210,.75)",V.beginPath(),V.moveTo(256,210),V.lineTo(330,130),V.lineTo(330,90),V.lineTo(256,168),V.lineTo(182,90),V.lineTo(182,130),V.fill(),V.fillStyle="rgba(15,15,15,.45)",V.fillRect(110,0,34,256),V.fillRect(368,0,34,256)}),{rep:1});x(B,c({map:X,r:.62,m:.35,side:_e})),x($,c({color:"#4a4d4f",r:.6,m:.5,side:_e}))}{let B=[],$=[[],[],[]],X=new Ee(.42,.42,1.12,18),V=nn(Ji(256,128,tt=>{tt.fillStyle="#a3281d",tt.fillRect(0,0,256,128),tt.fillStyle="rgba(0,0,0,.35)";for(let j of[2,42,84,122])tt.fillRect(0,j,256,4);tt.fillStyle="#d8b13a",tt.fillRect(90,50,70,30),tt.fillStyle="#111",tt.font="700 22px sans-serif",tt.fillText("YAKIT",94,73);for(let j=0;j<200;j++)tt.fillStyle="rgba(40,18,8,.22)",tt.fillRect(Ft()*256,Ft()*128,mt(2,14),mt(1,5))})),nt=c({map:V,r:.5,m:.3}),lt=nn(Ji(256,64,tt=>{tt.fillStyle="#cfcac0",tt.fillRect(0,0,256,64),tt.fillStyle="#b3352a";for(let j=0;j<5;j++)tt.beginPath(),tt.moveTo(j*64,64),tt.lineTo(j*64+32,64),tt.lineTo(j*64+64,0),tt.lineTo(j*64+32,0),tt.fill();for(let j=0;j<300;j++)tt.fillStyle="rgba(20,18,16,.16)",tt.fillRect(Ft()*256,Ft()*64,mt(2,20),mt(1,4))}));xt.solids.forEach((tt,j)=>{let ot=Bt(tt.s,tt.d);if(tt.k==="varil"){let At=new hi;for(let[zt,Gt]of[[-.5,0],[.5,.08],[0,.78],[-.05,-.82]]){let jt=new se(X,nt);jt.position.set(zt,.56,Gt),jt.rotation.y=zt*9+Gt*3,jt.castShadow=s!=="orta",jt.receiveShadow=!0,At.add(jt)}At.position.set(ot.x,ot.y,ot.z),At.rotation.y=j,e.add(At),h[j]=At}else if(tt.k==="blok"){let At=new $e(tt.w*2,1.05,tt.l);At.rotateY(ot.h),At.translate(ot.x,ot.y+.52,ot.z),B.push(At),u.push([ot.x,ot.y+1.35,ot.z])}else{let At=new $e(tt.w*2,2.6,tt.l);At.rotateY(ot.h),At.translate(ot.x,ot.y+1.3,ot.z),$[j%3].push(At)}}),x(B,c({map:lt,r:.7})),$.forEach((tt,j)=>x(tt,Kp(c,j)));let ft=[];for(let tt of xt.hazards){let j=Bt(tt.s,tt.d);if(tt.k==="yag"){let ot=new Hs(tt.r,28),At=ot.attributes.position;for(let zt=1;zt<At.count;zt++){let Gt=.82+.2*Math.sin(zt*1.7)+.1*Math.sin(zt*3.1);At.setXY(zt,At.getX(zt)*Gt,At.getY(zt)*Gt)}ot.rotateX(-Math.PI/2),ot.translate(j.x,j.y+.035,j.z),ft.push(ot)}else{let ot=[];g(ot,2.4,.14,2.4,j.x,j.y+.05,j.z,j.h),x(ot,c({color:"#8a6a1c",r:.6,m:.4}));let At=[];for(let zt=-4;zt<=4;zt++)g(At,1.9,.18,.08,j.x+j.tx*zt*.22,j.y+.06,j.z+j.tz*zt*.22,j.h);x(At,c({color:"#1a1816",r:.6,m:.5}))}}if(ft.length){let tt=new _i({color:"#070608",roughness:.06,metalness:.4,transparent:!0,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-3}),j=x(ft,tt,2);j.renderOrder=1}}let rt={scene:e,ticks:o,mesh:x,addBox:g,lamps:l,reds:u,S:c,M:f,th:i,H:Y,side:_,inTun:F,adT:P,adUV:q,t:p,q:s,std:d,parked:[]};if(n&&K9(rt),r&&j9(rt),a&&J9(rt),Y9(rt,n),n?X9(rt):q9(rt,r,a),xt.tunnel){let B=Math.round(I[0]/ve),$=Math.round(I[1]/ve),X=Ce[B]+1.7,V=[],nt=0,lt,ft;for(let At=0;At<=16;At++){let zt=At/16*Math.PI,Gt=-Math.cos(zt)*X,jt=Math.pow(Math.sin(zt),.5)*7.6-.2;At&&(nt+=Math.hypot(Gt-lt,jt-ft)),lt=Gt,ft=jt,V.push([Gt,jt,nt])}let tt=c({map:p.beton,color:"#8f8b82",side:_e,r:.8});tt.onBeforeCompile=At=>{At.fragmentShader=At.fragmentShader.replace("#include <map_fragment>","vec2 q=vMapUv;vec3 c=texture2D(map,q/5.).rgb*(.55+.8*texture2D(map,q/23.).r);c*=1.-.35*step(.985,fract(q.y/5.));float ti=step(q.x,3.2)+step("+(nt-3.2).toFixed(2)+",q.x);vec2 f=abs(fract(q*vec2(2.5,2.5))-.5);c=mix(c,vec3(.55,.56,.54)*(1.-.35*step(.46,max(f.x,f.y))),min(ti,1.));diffuseColor.rgb*=c;").replace("#include <emissivemap_fragment>","{float l="+(nt/2).toFixed(2)+";float dd=min(abs(vMapUv.x-l+2.6),abs(vMapUv.x-l-2.6));float on=step(fract(vMapUv.y/6.),.42);totalEmissiveRadiance+=vec3(1.,.86,.66)*(step(dd,.14)*on*5.+diffuseColor.rgb*(.55*exp(-dd*.32)+.16));}")},tt.customProgramCacheKey=()=>"tunel"+d;let j=x([kn(V,B,$,1)],tt,1),ot=[];for(let At of I){let zt=Bt(At);for(let[Gt,jt,ie,G]of[[9,15,-X-4.4,5.2],[9,15,X+4.4,5.2],[X*2+17.8,5,0,10.2]]){let ye=new $e(Gt,jt,2.4),oe=ye.attributes.uv;for(let ue=0;ue<oe.count;ue++)oe.setXY(ue,oe.getX(ue)*Gt/5,oe.getY(ue)*jt/5);ye.translate(-ie,G,0),ye.rotateY(zt.h),ye.translate(zt.x,zt.y,zt.z),ot.push(ye)}}x(ot,c({map:p.beton,color:"#a39c90"}))}{let B=nn(Ji(128,128,V=>{V.fillStyle="#16181b",V.fillRect(0,0,128,128),V.fillStyle="#e9e6dd",V.beginPath(),V.moveTo(30,14),V.lineTo(66,14),V.lineTo(104,64),V.lineTo(66,114),V.lineTo(30,114),V.lineTo(68,64),V.fill()})),$=[],X=[];for(let V=0;V<ae;V+=12){let nt=Ye[me(V)];if(Math.abs(nt)<.0135||F(V))continue;let lt=nt>0?-1:1,ft=Bt(V,_(V,lt)+lt*.95),tt=new He(1.15,1.15);if(nt<0){let j=tt.attributes.uv;for(let ot=0;ot<4;ot++)j.setX(ot,1-j.getX(ot))}tt.rotateY(ft.h+Math.PI-lt*-.85),tt.translate(ft.x,ft.y+2.55,ft.z),$.push(tt),g(X,.07,2.6,.07,ft.x+ft.tx*.05,ft.y+1.2,ft.z+ft.tz*.05)}x($,c({map:B,side:_e,r:.6})),x(X,c({color:"#666a6c"}))}if(xt.alt){let B=Math.floor(xt.alt.a/ve);for(;!xc(B);)B++;let $=Math.sign(xt.alt.o),X=B*ve+3,V=Bt(X,$*(Ce[B%te]+.7)),nt=nn(Ji(512,256,j=>{j.fillStyle="#1f5a3c",j.fillRect(0,0,512,256),j.strokeStyle="#e8ece6",j.lineWidth=8,j.strokeRect(10,10,492,236),j.fillStyle="#eef0ea";for(let ot of[0,1])j.save(),j.translate(ot?512:0,0),ot&&j.scale(-1,1),j.beginPath(),j.moveTo(40,128),j.lineTo(130,44),j.lineTo(130,92),j.lineTo(218,92),j.lineTo(218,164),j.lineTo(130,164),j.lineTo(130,212),j.fill(),j.restore()})),lt=new He(4.2,2.1);lt.rotateY(V.h+Math.PI),lt.translate(V.x,V.y+3.3,V.z),x([lt],c({map:nt,side:_e,r:.6}));let ft=[];for(let j of[-1.4,1.4])g(ft,.12,3.4,.12,V.x-V.tz*j,V.y+1.6,V.z+V.tx*j);let tt=[];for(let j=0;j<5;j++){let ot=Bt(X-2.2-j*.9,$*(Ce[B%te]+.35)),At=new Ee(.42,.42,1,14);At.translate(ot.x,ot.y+.5,ot.z),tt.push(At)}x(ft,c({color:"#6d7072"})),x(tt,c({color:"#c9a21d",r:.85})),u.push([V.x,V.y+4.6,V.z])}{let B=Ce[0]+.2,$=Bt(0),X=[],V=(j,ot,At,zt,Gt,jt,ie)=>{let G=new $e(ot,At,zt);return G.translate(-Gt,jt,ie),G.rotateY($.h),G.translate($.x,$.y,$.z),j.push(G),G};for(let j of[1,-1])for(let ot of[-.45,.45])for(let At of[-.45,.45])V(X,.11,9.4,.11,j*(B+1.5)+ot,4.4,At);for(let j=0;j<9;j+=1)for(let ot of[1,-1])V(X,.95,.07,.07,ot*(B+1.5),j,.45),V(X,.95,.07,.07,ot*(B+1.5),j,-.45),V(X,.07,.07,.95,ot*(B+1.5)+.45,j+.5,0),V(X,.07,.07,.95,ot*(B+1.5)-.45,j+.5,0);for(let j of[7,9.2])for(let ot of[-.45,.45])V(X,B*2+4,.11,.11,0,j,ot);for(let j=-B;j<=B;j+=1.1)V(X,.07,2.2,.07,j,8.1,-.45),V(X,.07,2.2,.07,j,8.1,.45);x(X,c({color:"#33373a",r:.45,m:.7}));let nt=nn(Ji(2048,192,(j,ot,At)=>{j.fillStyle="#e7e5df",j.fillRect(0,0,ot,At),j.fillStyle="#15171a";for(let zt=0;zt<3;zt++)for(let Gt=0;Gt<6;Gt++)(Gt+zt)%2&&(j.fillRect(Gt*64,zt*64,64,64),j.fillRect(ot-384+Gt*64,zt*64,64,64));j.font='900 150px "Barlow Condensed","Arial Narrow",sans-serif',j.textAlign="center",j.textBaseline="middle",j.fillText(xt.name.toUpperCase(),ot/2,At/2+8,1150)}));for(let j of[-.52,.52]){let ot=new He(B*2+3,2.05);j<0&&ot.rotateY(Math.PI),ot.translate(0,8.1,j),ot.rotateY($.h),ot.translate($.x,$.y,$.z),x([ot],c({map:nt,r:.7}))}let lt=nn(Ji(512,64,j=>{for(let ot=0;ot<4;ot++)for(let At=0;At<32;At++)j.fillStyle=(At+ot)%2?"#d9d7d0":"#17181a",j.fillRect(At*16,ot*16,16,16)})),ft=new He(B*2,2);ft.rotateX(-Math.PI/2),ft.rotateY($.h),ft.translate($.x,$.y+.03,$.z);let tt=c({map:lt,r:.75});tt.polygonOffset=!0,tt.polygonOffsetFactor=-1,x([ft],tt,2)}return{g:e,lamps:l,reds:u,sky:M,barrels:h,th:i,parked:rt.parked,tick:B=>{for(let $ of o)$(B)}}}var H9=["#7d3a2c","#345a78","#5d6b52","#8a7a4c","#6b6e70"],Kp=(s,t)=>s({map:nn(Ji(512,256,(e,i,n)=>{e.fillStyle=H9[t%5],e.fillRect(0,0,i,n);for(let r=0;r<40;r++){let a=e.createLinearGradient(r*12.8,0,r*12.8+12.8,0);a.addColorStop(0,"rgba(0,0,0,.34)"),a.addColorStop(.3,"rgba(255,255,255,.12)"),a.addColorStop(.55,"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,.3)"),e.fillStyle=a,e.fillRect(r*12.8,10,12.8,n-20)}e.fillStyle="rgba(0,0,0,.4)",e.fillRect(0,0,i,8),e.fillRect(0,n-8,i,8),e.fillStyle="rgba(235,232,222,.7)",e.font='700 54px "Barlow Condensed","Arial Narrow",sans-serif',e.fillText(["ANKA L\u0130NE","POYRAZ","LODOS","MARTI","KARGO 9"][t%5],110,120);for(let r=0;r<170;r++)e.fillStyle=`rgba(${Ft()<.6?"74,38,18":"20,18,16"},${mt(.08,.35)})`,e.fillRect(Ft()*i,Ft()*n,mt(2,9),mt(3,60))})),r:.72,m:.2}),zu=(s,t,e,i)=>(s.onBeforeCompile=n=>{n.uniforms.uT=i,n.vertexShader=`uniform float uT;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float rp=instanceMatrix[3].x*.31+instanceMatrix[3].z*.27;transformed.x+=sin(uT*1.7+rp+position.y*.6)*`+e.toFixed(3)+"*position.y;transformed.z+=cos(uT*1.3+rp*1.4)*"+(e*.7).toFixed(3)+`*position.y;
#endif`),n.fragmentShader=n.fragmentShader.replace("#include <alphatest_fragment>","{vec2 a=dFdx(vMapUv)*"+t+".,b=dFdy(vMapUv)*"+t+`.;float l=max(0.,.5*log2(max(dot(a,a),dot(b,b))));diffuseColor.a*=1.+l*.34;}
#include <alphatest_fragment>`)},s.customProgramCacheKey=()=>"yaprak"+t+e,s);function Uu(s,t,e,i,n,r){let a={};for(let u of i){let h=Math.floor(u[0]/150)+"_"+Math.floor(u[2]/150);(a[h]=a[h]||[]).push(u)}let o=new Le,l=new Lt;for(let u in a){let h=a[u],f=new Pi(t,e,h.length);h.forEach((c,d)=>{o.position.set(c[0],c[1],c[2]),o.rotation.set(0,c[4]===void 0?Ft()*6.28:c[4],0);let p=c[3]||1;o.scale.set(p*mt(.88,1.12),p*mt(.8,1.25),p*mt(.88,1.12)),o.updateMatrix(),f.setMatrixAt(d,o.matrix),n&&f.setColorAt(d,n(l,c))}),f.castShadow=!!r,f.receiveShadow=!0,f.computeBoundingSphere(),s.scene.add(f)}}var W9=()=>{let s=Ji(256,128,(n,r,a)=>{for(let o=0;o<120;o++){let l=mt(18,r-18),u=mt(.35,1)*a*.95,h=(l-r/2)*.22+mt(-22,22),f=mt(95,190)|0;n.strokeStyle=`rgb(${f},${f*1.02|0},${f*.72|0})`,n.lineWidth=mt(1.6,3.8),n.lineCap="round",n.beginPath(),n.moveTo(l,a+4),n.quadraticCurveTo(l+h*.2,a-u*.6,l+h,a-u),n.stroke()}}),t=s.getContext("2d").getImageData(0,0,256,128).data,e=new Uint8Array(t.length);for(let n=0;n<128;n++)for(let r=0;r<256;r++){let a=(n*256+r)*4,o=((127-n)*256+r)*4,l=t[a+3]>40;e[o]=l?t[a]:140,e[o+1]=l?t[a+1]:143,e[o+2]=l?t[a+2]:100,e[o+3]=t[a+3]}let i=new Vs(e,256,128);return i.colorSpace=gi,i.magFilter=ui,i.minFilter=Jn,i.generateMipmaps=!0,i.needsUpdate=!0,i};function q9(s,t,e){let{S:i,H:n,side:r,inTun:a,t:o,ticks:l,q:u,std:h}=s,f={value:0},c=p=>(xt.bridges||[]).some(x=>p>x[0]-8&&p<x[1]+8),d=u==="yuksek"?1:u==="orta"?.6:.3;l.push(p=>f.value=p);{let p=[];for(let _=0;_<3;_++){let M=new He(1.25,.62);M.translate(0,.27,0),M.rotateY(_*1.05);let E=M.attributes.normal;for(let A=0;A<4;A++)E.setXYZ(A,0,1,0);p.push(M)}let x=Zn(p),g=zu(i({map:W9(),at:.42,side:_e,r:.95}),256,.09,f),m=[],v=(t?7600:1500)*d;for(let _=0;_<v*3&&m.length<v;_++){let M=Ft()*ae,E=Ft()<.5?1:-1;if(c(M)||a(M))continue;let A=t?1.5+Math.pow(Ft(),1.5)*46:.55+Ft()*(Ft()<.6?.5:7),b=Bt(M,r(M,E)+E*A);if(ii(b.x,b.z)<(t?1.2:.35))continue;let S=n(b.x,b.z);S<1||S>60||m.push([b.x,S-.06,b.z,t?mt(1,1.9)+A*.022:mt(.5,1.1)])}Uu(s,x,g,m,_=>t?_.setHSL(mt(.14,.23),mt(.38,.6),mt(.6,.86)):_.setHSL(mt(.1,.16),mt(.2,.38),mt(.34,.5)))}if(t){{let p=[];for(let _=0;_<15;_++){let M=.7+_*.5,E=1.25*Math.sin(Math.min(1,.32+(1-_/15)*.85)*Math.PI*.62)+.25,A=new He(E,1.35);A.rotateZ(mt(-.2,.2)),A.translate(0,0,E*.12),A.rotateY(_*2.4),A.translate(0,M,0);let b=A.attributes.normal,S=A.attributes.position;for(let R=0;R<4;R++){let y=new W(S.getX(R),.25,S.getZ(R)).normalize();b.setXYZ(R,y.x,y.y,y.z)}p.push(A)}let x=Zn(p),g=zu(i({map:o.yaprak,at:.36,side:_e,r:.9}),512,.006,f),m=[],v=430*Math.max(.5,d);for(let _=0;_<6e3&&m.length<v;_++){let M=Ft()*ae;if(c(M))continue;let E=Ft()<.8?1:-1,A=Ft()<.45?mt(4.5,9):mt(9,95),b=Bt(M,r(M,E)+E*A),S=n(b.x,b.z);if(ii(b.x,b.z)<3.6||S<2||S>62)continue;let R=1+(Ft()*4|0);for(let y=0;y<R;y++){let w=b.x+b.tx*y*2.2,C=b.z+b.tz*y*2.2;ii(w,C)>3.4&&m.push([w,n(w,C)-.3,C,mt(.85,1.5)])}}Uu(s,x,g,m,_=>_.setHSL(mt(.23,.29),mt(.26,.4),mt(.52,.7)),u==="yuksek")}{let p=new Ar(1,1),x=p.attributes.position;for(let m=0;m<x.count;m++){let v=.78+.36*Math.abs(Math.sin(x.getX(m)*5.1+x.getY(m)*3.7+x.getZ(m)*4.3));x.setXYZ(m,x.getX(m)*v*1.2,x.getY(m)*v*.7,x.getZ(m)*v)}p.computeVertexNormals();let g=[];for(let m=0;m<1400&&g.length<420*Math.max(.4,d);m++){let v=Ft()*ae;if(c(v))continue;let _=Ft()<.6?1:-1,M=Bt(v,r(v,_)+_*(2.2+Math.pow(Ft(),1.6)*50)),E=n(M.x,M.z);ii(M.x,M.z)<2||E<.8||g.push([M.x,E-.05,M.z,Math.pow(Ft(),2.4)*1.7+.18])}Uu(s,p,i({map:o.kaya,color:"#d9cfbf",r:.95}),g,m=>m.setScalar(mt(.75,1.1)))}}}function X9(s){let{S:t,side:e,inTun:i,mesh:n,addBox:r,lamps:a}=s,o=[],l=[],u=[[.62,.05,.05],[.75,.72,.66],[.06,.18,.4],[.72,.42,.05],[.08,.3,.16]];for(let c=95;c<ae-40;c+=118){if(i(c-8)||i(c+8)||Math.abs(Ye[me(c)])>.012)continue;let d=Bt(c,e(c,1)+1.7),p=Bt(c+10,e(c+10,-1)-1.7),x=30,g=null;for(let m=0;m<=x;m++){let v=m/x,_=d.x+(p.x-d.x)*v,M=d.z+(p.z-d.z)*v,E=d.y+(p.y-d.y)*v+9.6-Math.sin(v*Math.PI)*1.9;if(g){let A=Math.hypot(_-g[0],M-g[2]),b=Math.atan2(_-g[0],M-g[2]),S=new $e(.025,.025,Math.hypot(A,E-g[1]));S.rotateX(-Math.atan2(E-g[1],A)),S.rotateY(b),S.translate((_+g[0])/2,(E+g[1])/2,(M+g[2])/2),l.push(S);let R=new Fe,y=(_-g[0])/A,w=(M-g[2])/A,C=(_+g[0])/2,T=(M+g[2])/2,L=(E+g[1])/2,P=u[m%5];R.setAttribute("position",new le([C-y*.26,L,T-w*.26,C+y*.26,L,T+w*.26,C+mt(-.05,.05),L-.72,T+mt(-.05,.05)],3)),R.setAttribute("normal",new le([-w,.35,y,-w,.35,y,-w,.35,y],3)),R.setAttribute("color",new le([...P,...P,...P],3)),o.push(R)}g=[_,E,M]}for(let[m]of[[d],[p]])r(l,.13,9.8,.13,m.x,m.y+4.8,m.z)}if(o.length){let c=new se(Zn(o),t({vc:1,side:_e,r:.8}));s.scene.add(c);for(let d of l)d.deleteAttribute("uv");n(l.map(d=>d.index?d.toNonIndexed():d),t({color:"#3b3f43",r:.6,m:.3}),0)}let h=[],f=[];for(let c=104;c<ae;c+=208)if(!(i(c)||Math.abs(Ye[me(c)])>.01))for(let d of[1,-1]){let p=Bt(c-d*3.4,e(c,d)+d*1.25);r(h,.14,4.6,.14,p.x,p.y+2.3,p.z),r(h,.34,1.05,.3,p.x,p.y+4.4,p.z,p.h);let x=Bt(c-d*3.4-.2,e(c,d)+d*1.25);f.push([x.x,p.y+4.4,x.z])}n(h,t({color:"#24272a",r:.55,m:.3}));for(let c of f)a.push([c[0],c[1]-.3,c[2],.45])}function Y9(s,t){let{scene:e,side:i,inTun:n,H:r,ticks:a}=s;if(s.q==="dusuk")return;let o=m=>(xt.bridges||[]).some(v=>m>v[0]-8&&m<v[1]+8),l=[],u=[[-62,74]];for(let m of xt.ramps)m.alt||u.push([m.s+14,m.s+58]);for(let m=0;m<ae;m+=30)Math.abs(Ye[me(m)])>.013&&Math.abs(Ye[me(m+22)])>.013&&u.push([m-6,m+24]);for(let[m,v]of u)for(let _=m;_<v;_+=.62)for(let M of[1,-1]){let E=(_%ae+ae)%ae;if(n(E)||o(E)||Ft()<(m<0?.18:.55))continue;let A=Bt(E+mt(-.2,.2),i(E,M)+M*(t?mt(1.15,2.7):mt(1.7,3.6)));if(ii(A.x,A.z)<(t?.9:1.4))continue;let b=t?A.y-.02:r(A.x,A.z);Math.abs(b-A.y)>3||l.push([A.x,b,A.z,Math.atan2(-M*-A.tz,-M*A.tx)])}let h=s.q==="yuksek"?560:260;for(;l.length>h;)l.splice(Ft()*l.length|0,1);if(!l.length)return;let f=m=>{let v=[],_=(b,S)=>{let R=b.attributes.position.count,y=new Float32Array(R*3);for(let w=0;w<R;w++)y.set(S,w*3);b.setAttribute("color",new Ve(y,3)),b.deleteAttribute("uv"),v.push(b.index?b.toNonIndexed():b)},M=[.045,.055,.085],E=[.5,.31,.21],A=[1,1,1];for(let b of[-.09,.09])_(new Ee(.075,.06,.86,6).translate(b,.43,0),M);_(new Ee(.2,.155,.6,8).scale(1,1,.62).translate(0,1.14,0),A),_(new En(.112,8,6).scale(.92,1.15,1).translate(0,1.6,0),E),_(new En(.12,8,5,0,6.3,0,1.5).translate(0,1.63,-.015),m?[.03,.022,.016]:[.12,.07,.035]);for(let b of[-1,1]){let S=m===2||m===1&&b>0,R=new Ee(.045,.04,.58,5).translate(0,-.29,0);R.rotateX(S?-2.75:-.12),R.rotateZ(b*(S?-.28:.12)),R.translate(b*.22,1.38,0),_(R,S?E:A)}return Zn(v)},c={value:0},d=s.S({vc:1,r:.9});d.onBeforeCompile=m=>{m.uniforms.uT=c,m.vertexShader=`uniform float uT;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3;transformed.y+=max(0.,sin(uT*(5.+fract(ph)*3.)+ph))*.13*step(.45,fract(ph*.37));transformed.x+=sin(uT*2.1+ph)*.03*position.y;`)},d.customProgramCacheKey=()=>"seyirci",a.push(m=>c.value=m);let p=["#b23a2e","#2f5d8a","#e2ddd2","#2b2d31","#d0a13a","#4a7a52","#8b8f94","#7a3f5e","#c96f33","#dfe5ea"],x=new Lt,g=new Le;for(let m of[0,1,2]){let v=l.filter((M,E)=>E%3===m);if(!v.length)continue;let _=new Pi(f(m),d,v.length);v.forEach((M,E)=>{g.position.set(M[0],M[1],M[2]),g.rotation.set(0,M[3]+mt(-.5,.5),0),g.scale.setScalar(mt(.9,1.08)),g.updateMatrix(),_.setMatrixAt(E,g.matrix),_.setColorAt(E,x.set(p[Ft()*p.length|0]).multiplyScalar(mt(.75,1.05)))}),_.castShadow=s.q==="yuksek",_.receiveShadow=!0,_.computeBoundingSphere(),e.add(_)}}function Gu(s,t,e=1){let{S:i,t:n,scene:r}=s;if(!t.length)return;let a=[],o=[];{let x=new Ee(.07,.17,3.6,7);x.translate(0,1.8,0),a.push(x);for(let g=0;g<4;g++){let m=new Ee(.03,.07,1.9,5);m.translate(0,.95,0),m.rotateZ(.55),m.rotateY(g*1.7),m.translate(0,2.9,0),a.push(m)}for(let g=0;g<17;g++){let m=g*2.4,v=g/16,_=3.1+v*3.3,M=1.65*Math.sin(Math.min(1,.28+v*.8)*Math.PI)**.8*(g%3?1:.35),E=2.5+Ft()*.9,A=new He(E,E);A.rotateZ(Ft()*6),A.rotateX(mt(-.9,.5)),A.rotateY(m+mt(-.6,.6));let b=Math.cos(m)*M,S=Math.sin(m)*M;A.translate(b,_,S);let R=A.attributes.normal,y=A.attributes.position;for(let w=0;w<4;w++){let C=new W(y.getX(w),y.getY(w)-4.2,y.getZ(w)).normalize();R.setXYZ(w,C.x,C.y*.8+.3,C.z)}o.push(A)}}let l={value:0};s.ticks.push(x=>l.value=x);let u=zu(i({map:n.yaprak,at:.42,side:_e,r:.85}),512,.008,l),h=(x,g,m)=>{let v=new Pi(Zn(x.map(_=>_.index?_.toNonIndexed():_)),g,t.length);return v.castShadow=m&&s.q!=="orta",v.receiveShadow=!0,v.frustumCulled=!1,r.add(v),v},f=h(a,i({color:"#5b4a3a"}),!0),c=h(o,u,!0),d=new Le,p=new Lt;t.forEach((x,g)=>{d.position.set(x[0],x[1],x[2]),d.rotation.set(0,Ft()*6.3,0),d.scale.setScalar(mt(.8,1.3)*e*(x[3]||1)),d.updateMatrix(),f.setMatrixAt(g,d.matrix),c.setMatrixAt(g,d.matrix),p.setHSL(mt(.14,.24),mt(.25,.5),mt(.75,.95)).multiplyScalar(1.2),c.setColorAt(g,p)})}function Vu(s){let t=[[],[],[],[],[],[]],e=[],i=[],n=[],r=[],a=[["#ffffff","#e6d2c4","#d9c0b2"],["#ffffff","#efe6d6","#ddd6c9"],["#ffffff","#cfd8dc","#e2d8c8"],["#ffffff","#e5ddd0","#cfd0cf"],["#ffffff","#f0d7b4","#e8c9b4","#d7dcc8","#f3e6cf"],["#ffffff","#d8d2c4","#c4ccd0"]],o=new Lt,l=(f,c,d,p,x,g,m,v,_,M,E)=>{let A=Math.hypot(d[0]-c[0],d[1]-c[1]),b=[(d[1]-c[1])/A,0,-(d[0]-c[0])/A],S=Math.max(1,Math.round(A/g*8))/8,R=(x-p)/m,y=[];for(let C=0;C<4;C++)y.push(-b[0],0,-b[2]);let w=[];for(let C of[E,E,1,1])w.push(M.r*C,M.g*C,M.b*C);f.push(Qn([c[0],p,c[1],d[0],p,d[1],d[0],x,d[1],c[0],x,c[1]],[v,_,v+S,_,v+S,_+R,v,_+R],w,[0,1,2,0,2,3],y))};return{put:(f,c,d,p,x,g,m,v={})=>{let _=v.y===void 0?s.H(f,c):v.y,M=Math.cos(g),E=Math.sin(g),A=(T,L)=>[f+T*M+L*E,c-T*E+L*M],b=[A(-d/2,p/2),A(d/2,p/2),A(d/2,-p/2),A(-d/2,-p/2)],S=a[m];o.set(S[Ft()*S.length|0]).multiplyScalar(mt(.86,1.05));let R=v.shop?4.6:0,y=(Ft()*8|0)/8,w=(Ft()*8|0)/8;x=m===5?x:Math.max(1,Math.round((x-R)/3.2))*3.2+R;for(let T=0;T<4;T++){let L=b[T],P=b[(T+1)%4];if(v.shop){l(e,L,P,_-3,_+R,48,R+3,y,-3/(R+3)*1.65,new Lt(1,1,1),.9);let N=e[e.length-1],I=N.attributes.uv,F=Math.hypot(P[0]-L[0],P[1]-L[1]),z=Math.max(1,Math.round(F/6))/8,q=-3/R;I.setXY(0,y,q),I.setXY(1,y+z,q),I.setXY(2,y+z,.995),I.setXY(3,y,.995)}l(t[m],L,P,_+R-(v.shop?0:3),_+x,25.6,25.6,y,w-(v.shop?0:3/25.6),o,v.shop?.85:.6)}let C=(T,L,P,N,I)=>{let F=new $e(T,L,P);F.rotateY(g),F.translate(f,N,c),I.push(F)};if(v.roof){let T=new Xn(.7071,1,4);return T.rotateY(Math.PI/4),T.scale(d+1.2,v.roof,p+1.2),T.rotateY(g),T.translate(f,_+x+v.roof/2,c),n.push(T),_+x}if(C(d+.7,.55,p+.7,_+x-.1,i),v.shop&&C(d+.5,.35,p+.5,_+R,i),C(d-.3,.2,p-.3,_+x+.1,r),v.rich){C(d+.08,.9,.3,_+x+.5,[]);for(let[T,L,P,N]of[[0,p/2-.15,d,.3],[0,-p/2+.15,d,.3],[d/2-.15,0,.3,p],[-d/2+.15,0,.3,p]]){let I=A(T,L),F=new $e(P,1,N);F.rotateY(g),F.translate(I[0],_+x+.6,I[1]),i.push(F)}for(let T=0;T<3;T++){let L=A(mt(-d*.3,d*.3),mt(-p*.3,p*.3)),P=new $e(mt(1.5,4),mt(1.2,3),mt(1.5,3.5));P.rotateY(g),P.translate(L[0],_+x+1.2,L[1]),r.push(P)}}return _+x},flush:()=>{let{mesh:f,M:c,S:d,t:p}=s;if(t.forEach((x,g)=>f(x,c.facade("c"+g))),e.length){let x=s.std?c.facade("dukkan"):d({map:p.dukkan});s.std&&(x.normalMap=c.hi?p.dukkan_n:null),f(e,x)}f(i,d({map:p.beton,color:"#cfc6b6",r:.85})),f(r,d({color:"#77767a",r:.8})),f(n,d({color:"#a4583c",r:.85}))}}}function K9(s){let{side:t,inTun:e,H:i,mesh:n,S:r,adT:a,adUV:o,addBox:l}=s,{put:u,flush:h}=Vu(s),f=[],c=(g,m,v,_,M)=>{let E=Math.cos(M),A=Math.sin(M);for(let[S,R]of[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]){let y=S*v/2,w=R*_/2;if(ii(g+y*E+w*A,m-y*A+w*E)<6)return!0}let b=Math.min(v,_)/2;return f.some(S=>{let R=Math.hypot(S[0]-g,S[1]-m);return R<(S[2]+Math.min(v,_))*.52||R<(Math.max(v,_)+S[3])*.36})};for(let g of[1,-1]){let m=6;for(;m<ae-6;){let v=mt(15,30),_=mt(14,22),M=m+v/2;if(xt.tunnel&&M>xt.tunnel[0]-4-v/2&&M<xt.tunnel[1]+4+v/2){m+=8;continue}let E=Ye[me(M)],A=Bt(M,t(M,g)+g*(6.9+_/2));if(c(A.x,A.z,v*.96,_,A.h+Math.PI/2*0))m+=9;else{let b=Ft()<.2?mt(34,62):mt(15,32),S=b>33?Ft()<.6?2:3:[0,1,0,1,3,4][Ft()*6|0],R=u(A.x,A.z,v-.6,_,b,A.h+Math.PI/2,S,{shop:1,rich:1});if(f.push([A.x,A.z,Math.min(v,_),Math.max(v,_)]),Ft()<.13&&b<30){let y=o(new He(10,5),Ft()*8|0),w=Bt(M,t(M,g)+g*6.6);y.rotateY(A.h+(g>0?1:-1)*Math.PI/2),y.translate(w.x,i(A.x,A.z)+11,w.z),s.bill=s.bill||[],s.bill.push(y)}m+=v+mt(0,1.4)}}}for(let g=-690;g<=640;g+=30)for(let m=-540;m<=620;m+=30){let v=g+mt(-6,6),_=m+mt(-6,6),M=mt(17,27),E=mt(17,27),A=ii(v,_);if(c(v,_,M,E,0)||Ft()<.06)continue;let b=A<90?mt(16,40):mt(24,78)*(Ft()<.15?1.6:1);u(v,_,M,E,b,0,b>48?Ft()<.7?2:3:Ft()*5|0,{rich:A<90}),f.push([v,_,Math.min(M,E),Math.max(M,E)])}for(let g=0;g<70;g++){let m=g/70*6.283+mt(-.03,.03),v=mt(800,1080);u(Math.cos(m)*v*1.05,Math.sin(m)*v+30,mt(36,64),mt(36,64),mt(60,190),mt(0,1.5),Ft()<.6?2:3,{y:-2})}h(),s.bill&&n(s.bill,r({map:a,side:_e,r:.55}));let d=[];for(let g=9;g<ae;g+=13.5)for(let m of[1,-1]){if(e(g)||Ft()<.25)continue;let v=Bt(g+mt(-2,2),t(g,m)+m*2.6);ii(v.x,v.z)>1.9&&d.push([v.x,v.y-.05,v.z,.92])}Gu(s,d);for(let g=16;g<ae;g+=7.2)for(let m of[1,-1]){if(s.q==="dusuk"||e(g)||Ft()<.45||Math.abs(Ye[me(g)])>.02)continue;let v=Bt(g,t(g,m)+m*4.85);ii(v.x,v.z)<3.7||s.parked.push([v.x,v.y-.02,v.z,v.h+(m>0?0:Math.PI),Ft()*8|0,Ft()*6|0])}let p=[],x=[];for(let g=24;g<ae;g+=31)for(let m of[1,-1]){if(e(g))continue;let v=Bt(g,t(g,m)+m*1.9);if(!(ii(v.x,v.z)<1.4))if(Ft()<.5){let _=new Ee(.27,.24,.9,10);_.translate(v.x,v.y+.45,v.z),p.push(_)}else l(x,.45,.07,1.7,v.x,v.y+.46,v.z,v.h),l(p,.4,.44,.07,v.x+v.tx*.7,v.y+.22,v.z+v.tz*.7,v.h),l(p,.4,.44,.07,v.x-v.tx*.7,v.y+.22,v.z-v.tz*.7,v.h)}n(p,r({color:"#3a4442",r:.6,m:.4}),1),n(x,r({color:"#7a5a3c"}),1)}function j9(s){let{mesh:t,S:e,H:i,side:n,t:r,ticks:a,scene:o,addBox:l,th:u,reds:h,adT:f,adUV:c}=s,{put:d,flush:p}=Vu(s),x=I=>xt.bridges.some(F=>I>F[0]-6&&I<F[1]+6),g=new W(...u.sun[0]).normalize(),m=new Te({uniforms:{t:{value:0},sd:{value:g},sk:{value:o.children[0].material.uniforms.t.value},fc:{value:new Lt(u.fog)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t;uniform vec3 sd,fc;uniform sampler2D sk;varying vec3 w;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*97.3);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float wv(vec2 p){float a=0.,k=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){a+=k*ns(p+t*vec2(.35,.22)*(1.+float(i)*.4));p=r*p*1.9;k*=.52;}return a;}
  vec3 sky(vec3 n){return textureLod(sk,vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,.005,1.))/3.14159265+.5),0.).rgb;}
  void main(){vec3 v=normalize(w-cameraPosition);float d=length(w-cameraPosition);float e=.6;vec2 p=w.xz*.21;float a=wv(p),b=wv(p+vec2(e*.21,0.)),c=wv(p+vec2(0.,e*.21));float s=1.5*exp(-d*.0022)+.22;vec3 n=normalize(vec3((a-b)*s,1.*e*.5,(a-c)*s));vec3 r=reflect(v,n);r.y=abs(r.y);float f=.02+.98*pow(1.-max(dot(-v,n),0.),5.);vec3 deep=mix(vec3(.008,.06,.095),vec3(.015,.16,.19),smoothstep(.35,.75,a));vec3 col=mix(deep,sky(r),f);col+=vec3(1.,.93,.8)*pow(max(dot(r,sd),0.),420.)*9.;float fo=smoothstep(.72,.86,a+.1*ns(w.xz*1.4));col=mix(col,vec3(.8),fo*.4*exp(-d*.004));col=mix(col,fc,1.-exp(-d*d*.00000055));gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),v=new se(new He(4200,4200),m);v.rotation.x=-Math.PI/2,v.position.y=-2.4,o.add(v),a.push(I=>{m.uniforms.t.value=I});let _=[],M=[];{let I=0;for(let z=0;z<7;z++){let q=new Ee(.13-.006*z,.155-.006*z,1.25,9);q.rotateZ(-.03*z),q.translate(I,z*1.2+.6,0),I+=.035*z,_.push(q)}let F=[I,8.35];for(let z=0;z<17;z++){let q=z*2.4,it=.55-.075*(z*.75),st=[],ut=[],Y=[],gt=6;for(let rt=0;rt<=gt;rt++){let B=rt/gt,$=B*3.7,X=Math.sin(it)*$-B*B*2*(1+z*.03),V=.72;for(let nt of[-1,0,1])st.push(F[0]+Math.cos(q)*$*Math.cos(it)-Math.sin(q)*V*nt,F[1]+X-Math.abs(nt)*.22,Math.sin(q)*$*Math.cos(it)+Math.cos(q)*V*nt),ut.push(B*.985+.01,.5+nt*.49);if(rt<gt)for(let nt of[0,1]){let lt=rt*3+nt;Y.push(lt,lt+1,lt+3,lt+1,lt+4,lt+3)}}let bt=Qn(st,ut,null,Y);bt.computeVertexNormals();let Mt=bt.attributes.normal;for(let rt=0;rt<Mt.count;rt++)Mt.setY(rt,Math.abs(Mt.getY(rt))+.4);M.push(bt)}}let E=[];for(let I=12;I<ae&&E.length<230;I+=mt(6,13)){if(x(I))continue;let F=Ft()<.6?-1:1,z=Bt(I,n(I,F)+F*mt(2.6,9));if(ii(z.x,z.z)<2)continue;let q=i(z.x,z.z);q<-.5||E.push([z.x,q-.1,z.z])}let A=(I,F)=>{let z=new Pi(Zn(I.map(q=>q.index?q.toNonIndexed():q)),F,E.length);return z.castShadow=s.q!=="orta",z.receiveShadow=!0,z.frustumCulled=!1,o.add(z),z},b=A(_,e({color:"#8d7a62",r:.95})),S=A(M,e({map:r.palmiye,at:.4,side:_e,r:.7})),R=new Le;E.forEach((I,F)=>{R.position.set(...I),R.rotation.set(mt(-.07,.07),Ft()*6.3,mt(-.07,.07)),R.scale.setScalar(mt(.8,1.25)),R.updateMatrix(),b.setMatrixAt(F,R.matrix),S.setMatrixAt(F,R.matrix)});let y=[];for(let I=0;I<5200&&y.length<620;I++){let F=Ft()*ae;if(x(F))continue;let z=Bt(F,w(F)+mt(3,85)),q=i(z.x,z.z);ii(z.x,z.z)<3.2||q<1.5||q>58||y.push([z.x,q-1.2,z.z,mt(.55,1.15)])}function w(I){return n(I,1)}Gu(s,y,.95);let C=[],T=0;for(let I=0;I<4200&&T<165;I++){let F=Ft()*ae;if(x(F))continue;let z=Bt(F,n(F,1)+mt(13,88)),q=mt(8,14),it=mt(8,12);if(ii(z.x,z.z)<11||C.some(ut=>Math.hypot(ut[0]-z.x,ut[1]-z.z)<13))continue;let st=i(z.x,z.z);st>50||(T++,C.push([z.x,z.z]),d(z.x,z.z,q,it,Ft()<.6?6.4:9.6,z.h+Math.PI/2+mt(-.2,.2),4,Ft()<.72?{y:st-1.2,roof:mt(1.8,2.8)}:{y:st-1.2,rich:1}))}p();let L=[],P=[],N=[];for(let I of xt.bridges){for(let q=I[0]+10;q<I[1];q+=34){let it=Bt(q,0),st=Ce[me(q)];l(L,st*1.7,1.6,2.6,it.x,it.y-1.5,it.z,it.h,5);for(let ut of[-.55,.55]){let Y=Bt(q,ut*st);l(L,2.2,Y.y+11,2.2,Y.x,(Y.y-11)/2-1.6,Y.z,Y.h,5)}}let F=I[0]+(I[1]-I[0])*.24,z=I[0]+(I[1]-I[0])*.76;for(let q of[F,z]){for(let st of[-1,1]){let ut=Bt(q,st*(Ce[me(q)]+1.9));l(P,1.5,41,2,ut.x,ut.y+9,ut.z,ut.h),h.push([ut.x,ut.y+30,ut.z])}let it=Bt(q,0);for(let st of[11.5,27])l(P,Ce[me(q)]*2+4.6,1.5,1.5,it.x,it.y+st,it.z,it.h)}for(let q of[-1,1])for(let it=I[0];it<I[1];it+=6){let st=V=>V<F?1.5+27.5*Math.pow(Math.max(0,V-I[0])/(F-I[0]),1.4):V>z?1.5+27.5*Math.pow(Math.max(0,I[1]-V)/(I[1]-z),1.4):4+25*Math.pow(Math.abs(V-(F+z)/2)/((z-F)/2),2),ut=Bt(it,q*(Ce[me(it)]+1.9)),Y=Bt(it+6,q*(Ce[me(it+6)]+1.9)),gt=ut.y+st(it),bt=Y.y+st(it+6),Mt=Y.x-ut.x,rt=bt-gt,B=Y.z-ut.z,$=Math.hypot(Mt,rt,B),X=new Ee(.16,.16,$,7);X.rotateX(Math.PI/2),X.rotateX(-Math.asin(rt/$)),X.rotateY(Math.atan2(Mt,B)),X.translate((ut.x+Y.x)/2,(gt+bt)/2,(ut.z+Y.z)/2),N.push(X),l(N,.07,st(it)-1,.07,ut.x,ut.y+st(it)/2+.5,ut.z)}}t(L,e({map:r.beton,color:"#c7bfb2"})),t(P,e({color:"#8a4a3c",r:.55,m:.25})),t(N,e({color:"#7d5247",r:.5,m:.4}));{let z=[],q=[],it=new Ee(2.3,3.6,30,24);it.translate(-640,13,-330),z.push(it);for(let bt of[7,18]){let Mt=new Ee(3.4-bt*.043,3.52-bt*.043,4.2,24);Mt.translate(-640,bt,-330),q.push(Mt)}let st=new Xn(2.8,3,20);st.translate(-640,32.4,-330),q.push(st),t(z,e({color:"#efeae0"})),t(q,e({color:"#a5382b"}));let ut=[];for(let bt=0;bt<34;bt++){let Mt=Ft()*ae,rt=bt<6?{x:-640+mt(-14,14),z:-330+mt(-10,10)}:Bt(Mt,-(ts(me(Mt),-1)+mt(26,60))),B=new Ar(mt(3,9),2),$=B.attributes.position;for(let X=0;X<$.count;X++){let V=1+.45*(Math.sin($.getX(X)*1.3+bt)*Math.cos($.getZ(X)*1.1+$.getY(X)*.9));$.setXYZ(X,$.getX(X)*V,$.getY(X)*V*.6,$.getZ(X)*V)}B.computeVertexNormals(),B.translate(rt.x,-2.6,rt.z),!(ii(rt.x,rt.z)<14)&&ut.push(B)}t(ut,e({map:r.kaya,color:"#b9aa98"}));let Y=[],gt=[];for(let[bt,Mt]of[[-120,-400],[90,-440],[-330,-420],[560,-120],[600,120],[-690,60],[330,-410],[-560,-370]]){let rt=Qn([bt,1,Mt,bt,13,Mt,bt+5,2,Mt+1.5,bt-.3,1.5,Mt,bt-.3,10,Mt,bt-4,1.8,Mt-.8],null,null,[0,1,2,3,5,4]);rt.computeVertexNormals(),Y.push(rt);let B=new Ee(1.1,.3,8,8);B.rotateZ(Math.PI/2),B.scale(1,.8,1),B.translate(bt+.5,-1.7,Mt),gt.push(B)}t(Y,e({color:"#f2ede2",side:_e})),t(gt,e({color:"#e4e4e0",r:.4}))}for(let I=70;I<ae;I+=9){if(x(I)||Ft()<.8)continue;let F=Bt(I,n(I,1)+3.1);ii(F.x,F.z)<2.4||s.parked.push([F.x,i(F.x,F.z)+.25,F.z,F.h,Ft()*8|0,Ft()*6|0])}}var _s=[];function J9(s){let{mesh:t,S:e,H:i,side:n,t:r,scene:a,addBox:o,lamps:l,reds:u,M:h,std:f}=s,{put:c,flush:d}=Vu(s),p=[],x=(R,y,w)=>ii(R,y)>w&&!p.some(C=>Math.hypot(C[0]-R,C[1]-y)<C[2]+w*.8),g=[],m=[],v=[],_=[],M=[],E=[];for(let R=0;R<2600&&p.length<74;R++){let y=mt(-660,540),w=mt(-490,580),C=mt(30,64),T=mt(24,42),L=mt(11,22),P=Math.hypot(C,T)/2;if(!x(y,w,P+3.5))continue;p.push([y,w,P]);let N=Ft()<.25,I=i(y,w);if(c(y,w,C,T,L,0,N?0:5,{rich:1}),!N&&Ft()<.55){let F=Math.floor(C/8);for(let z=0;z<F;z++){let q=-C/2+z*C/F,it=q+C/F;g.push(Qn([q,L,-T/2,it,L,-T/2,q,L+3.6,-T/2,q,L,T/2,it,L,T/2,q,L+3.6,T/2].map((st,ut)=>st+[y,I,w][ut%3]),null,null,[0,2,1,3,4,5,2,5,1,1,5,4,0,3,2,2,3,5]))}}if(Ft()<.34){let F=y+mt(-C*.3,C*.3),z=w+mt(-T*.3,T*.3),q=mt(36,64),it=new Ee(1.5,2.6,q,20,1),st=it.attributes.uv;for(let ut=0;ut<st.count;ut++)st.setXY(ut,st.getX(ut)*3,st.getY(ut)*q/6);it.translate(F,q/2,z),m.push(it);for(let ut of[.965,.86]){let Y=new Ee(1.62+(1-ut)*1.1,1.68+(1-ut)*1.1,2.2,20,1,!0);Y.translate(F,q*ut,z),v.push(Y)}u.push([F,q+1.2,z]),_s.push([F,q,z])}}d();for(let R=0;R<900&&_.length<54;R++){let y=mt(-560,440),w=mt(-400,480),C=mt(4.5,9);if(!x(y,w,C+3.5))continue;p.push([y,w,C]);let T=i(y,w);if(Ft()<.3){let L=new En(C,26,18);L.translate(y,T+C+2.4,w),_.push(L);for(let P=0;P<7;P++){let N=P/7*6.283,I=new Ee(.22,.22,C+2,7);I.translate(y+Math.cos(N)*C*.86,T+C/2,w+Math.sin(N)*C*.86),E.push(I)}}else{let L=mt(8,15),P=new Ee(C,C,L,30);P.translate(y,T+L/2-.5,w),_.push(P);let N=new Xn(C*1.01,C*.22,30);N.translate(y,T+L-.5+C*.11,w),_.push(N)}}t(g.map(R=>(R=R.toNonIndexed(),R.computeVertexNormals(),R)),e({color:"#7b7f80",r:.6,m:.35,side:_e})),t(m,e({map:r.beton,color:"#b4a79a"})),t(v,e({color:"#9c3b2e",side:_e})),t(_,e({color:"#b9b8b0",r:.48,m:.35}));let A=[[],[],[],[],[]];for(let R=10;R<ae;R+=8.3){let y=Math.floor(R/84)%2?1:-1;if(Math.floor(R/42)%4===3)continue;let w=Bt(R,n(R,y)+y*3.4);if(ii(w.x,w.z)<2)continue;let C=1+(Ft()*3|0);for(let T=0;T<C;T++){let L=new $e(2.7,2.65,7.7);L.rotateY(w.h+mt(-.012,.012)),L.translate(w.x,w.y+1.3+T*2.68,w.z),A[Ft()*5|0].push(L)}}A.forEach((R,y)=>t(R,Kp(e,y)));for(let R of[60,430,740,1010,1330,1560,1860,2040]){let y=me(R),w=ts(y,1)+2,C=ts(y,-1)+2,T=Bt(R,(w-C)/2),L=w+C;[[.34,7.4],[.24,8.1],[.42,8.9]].forEach(([P,N],I)=>{let F=new Ee(P,P,L+9,12);F.rotateZ(Math.PI/2),F.rotateY(T.h),F.translate(T.x+T.tx*(I-1)*.9,T.y+N,T.z+T.tz*(I-1)*.9),M.push(F)});for(let P of[w,-C])for(let N of[-.8,.8]){let I=Bt(R+N,P);o(E,.28,10,.28,I.x,I.y+4.4,I.z,T.h)}for(let P of[6.95,8.4])for(let N of[-.8,.8]){let I=Bt(R+N,(w-C)/2);o(E,L,.24,.2,I.x,T.y+P,I.z,T.h)}}let b=[];for(let R of[250,1230,1800]){let y=me(R),w=ts(y,1)+7,C=ts(y,-1)+7,T=Bt(R,(w-C)/2);for(let P of[w,-C])for(let N of[-5,5]){let I=Bt(R+N,P);o(b,.9,26,.9,I.x,I.y+11,I.z,T.h)}for(let P of[-5,5]){let N=Bt(R+P,(w-C)/2);o(b,w+C+24,1.8,1,N.x,T.y+24.6,N.z,T.h);for(let I=-6;I<=6;I++){let F=Bt(R+P,(w-C)/2+I*(w+C)/13);o(b,.2,1.6,.2,F.x,T.y+26.2,F.z,T.h)}o(b,w+C+24,.2,.2,N.x,T.y+27,N.z,T.h)}let L=Bt(R,3);o(E,4,2.4,7,L.x,T.y+22.6,L.z,T.h),o(E,.1,9,.1,L.x,T.y+16.5,L.z),u.push([T.x,T.y+28,T.z])}t(M,e({color:"#a59d8b",r:.42,m:.6})),t(E,e({color:"#5e6466",r:.55,m:.5})),t(b,e({color:"#b8842a",r:.6,m:.2}));let S=[];for(let R=0;R<900&&S.length<90;R++){let y=mt(-560,440),w=mt(-400,480);ii(y,w)>9&&!p.some(C=>Math.hypot(C[0]-y,C[1]-w)<C[2]+2)&&S.push([y,i(y,w)-.1,w,mt(.8,1.4)])}Gu(s,S)}var Ms=[],jp=(s,t,e)=>{if(!s)return null;let i=new Fe;if(i.setAttribute("position",new Ve(s.p,3)),i.setAttribute("normal",new Ve(s.n,3)),i.setIndex(new Ve(s.i,1)),t==="glass"){let n=e?s.c.slice():s.c;if(e)for(let r=3;r<n.length;r+=4)n[r]=Math.max(n[r],n[r-3]>.1&&n[r-2]<.05?.6:.9);i.setAttribute("color",new Ve(n,4))}else if(t!=="paint"){let n=s.p.length/3,r=new Float32Array(n*3);for(let a=0;a<n;a++)r.set(s.c.subarray(a*4,a*4+3),a*3);i.setAttribute("color",new Ve(r,3)),i.setAttribute("rm",new Ve(s.r,4,!0))}return i},Hu=[-1,5,1,8];function yc(s){typeof s=="string"&&(s=Qe.findIndex(d=>d.id===s));let t=!!Pe.car.m[s].paint[0],e=!!Pe.car.m[s].paint[1];if(Ms[s]&&Ms[s].has0===t&&Ms[s].has1===e)return Ms[s];let i=Pe.car.m[s],n=Pe.car.meta[s],r=Ms[s]&&Ms[s].has1===e?Ms[s]:null,a={i:s,has0:t,has1:e,lod:[],wh:[]};for(let d of[0,1,2]){if(r&&r.lod[d]&&!(d===0&&t)){a.lod[d]=r.lod[d],a.wh[d]=r.wh[d];continue}let p=d===0&&!t?1:d,x={};for(let m of["paint","det","int","hl","tl","glass","sw"]){let v=jp(i[m]&&i[m][p],m,p);v&&(x[m]=v)}a.lod[d]=x;let g=i.w0[p];a.wh[d]=jp(g,"det",p)}let o=d=>n.w.find(p=>p[0]===d),l=o("Wheel_FL"),u=o("Wheel_RL"),h=n.bb[0],f=n.bb[1];a.wb=[l[3],u[3]],a.tr=[l[1],u[1]],a.wr=l[2],a.wrr=u[2],a.top=f[1],a.len=f[2]-h[2],a.zf=f[2],a.zb=h[2],a.wd=Math.min(1.02,f[0]-.06);let c=n.sw.t;return a.sw=n.sw,a.hood=[0,n.hy+.25,l[3]-.35],a.eye=[c[0],c[1]+.33,c[2]-.56],a.front=[0,.55,f[2]+.12],a.hl=n.hl,a.tl=n.tl,a.ex=n.ex||[.45,.3,h[2]+.1],a.exc=Math.abs(a.ex[0])<.12,a.back=[h[2],n.tl[1]],a.fr=[n.hl[2],n.hl[1]],Ms[s]=a}var Z9=`uniform vec4 uI[6];uniform float uD;varying float vC;
float dh(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,17.7)))*43758.5);}
float dn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z);}
void ezik(inout vec3 p,inout vec3 n){vC=0.;if(uI[0].w+uI[1].w+uI[2].w+uI[3].w+uI[4].w+uI[5].w<.004)return;vec3 q=p,b=vec3(0.);float t=0.;for(int i=0;i<6;i++){vec4 I=uI[i];if(I.w<.004)continue;float k=smoothstep(1.15,.05,distance(q*vec3(1.,1.15,1.),I.xyz*vec3(1.,1.15,1.)))*I.w;if(k<=0.)continue;b+=normalize(vec3(0.,.55,I.z*.45)-I.xyz)*k;t+=k;}
 if(t<=0.)return;float hz=step(.99,uD),mx=mix(.23,.36,hz),yn=mix(.075,.2,hz);b*=min(1.,mx/max(length(b),.001));b.x=clamp(b.x,-yn,yn);t=min(t,mix(.3,.6,hz));float yv=mix(smoothstep(.42,.85,min(abs(q.z-1.38),abs(q.z+1.38))),1.,max(hz,smoothstep(.8,1.05,q.y)));b*=mix(.12,1.,yv);t*=mix(.3,1.,yv);vec3 w=vec3(dn(q*6.3),dn(q*6.3+31.),dn(q*6.3+77.))-.5;p+=b*(.95+dn(q*4.7)*.8)+w*t*.55;n=normalize(n+w*min(1.,t*4.2)*1.7);vC=min(1.,t*3.2);}
`,Wu=(s,t="")=>s.replace("#include <common>",`#include <common>
`+Z9+t).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 dP=position;ezik(dP,objectNormal);`).replace("#include <begin_vertex>","vec3 transformed=dP;"),Jp=()=>({uI:{value:[...Array(6)].map(()=>new ke(0,0,0,0))},uD:{value:0},uB:{value:0}}),Zp=`float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`;function qu(s,t,e,i=Jp()){let n={uK:{value:e||0},uC:{value:new Lt},uH:{value:0},uT:{value:0},...i},r=new Lt(t),a=r.r*.3+r.g*.6+r.b*.1;n.uC.value.set(a>.3?"#14161b":"#dfe2e6");let o={color:r},l=s==="yuksek"?new Ma({...o,roughness:.42,metalness:.55,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1}):s==="orta"?new _i({...o,roughness:.22,metalness:.42,envMapIntensity:1.08}):new Oi(o);return l.onBeforeCompile=u=>{Object.assign(u.uniforms,n),u.vertexShader=Wu(u.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),u.fragmentShader="varying vec3 vP;varying float vC;uniform float uK,uD,uH,uT,uB;uniform vec3 uC;"+Zp+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float k=0.;float ax=abs(vP.x);if(uK>.5&&uK<1.5)k=step(.1,ax)*step(ax,.3);else if(uK<2.5&&uK>1.5)k=step(vP.y,.6);else if(uK<3.5&&uK>2.5)k=step(.0,sin((vP.z*1.+vP.y*1.6)*3.4))*step(vP.z,.6)*step(-1.7,vP.z);else if(uK<4.5&&uK>3.5){vec2 h=vec2(vP.z,vP.y+vP.x*.8)*7.;h.x+=.5*mod(floor(h.y),2.);vec2 f=abs(fract(h)-.5);k=step(max(f.x,f.y),.36)*smoothstep(.9,-1.2,vP.z);}else if(uK>4.5)k=step(.52,nn(vec2(vP.z*2.2+vP.x,vP.y*9.+vP.z*4.)))*step(vP.z,1.1);
  diffuseColor.rgb=mix(diffuseColor.rgb,uC,k);
  float sx=nn(vec2(vP.z*3.,vP.y*46.+vP.x*9.)),sy=nn(vP.zy*13.+vP.x*7.);float dmg=smoothstep(.72,1.02,sx*.5+sy*.42+vC*.4-(1.-uD)*.36)*step(.02,uD+vC)*.72;
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.2,.2,.205),vec3(.085,.08,.078),sy),dmg);float is=clamp(uB*1.25-nn(vP.zx*2.3+vP.y)*.35,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.011,.01),is);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.62,max(dmg,is));`).replace("#include <clearcoat_pars_fragment>","#include <clearcoat_pars_fragment>").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat*=1.-max(dmg,is);
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.35,.6,.8)*uH*(smoothstep(.16,0.,abs(vP.z-3.+uT*6.))*1.5+.05);`)},l.customProgramCacheKey=()=>"boya4"+s,l.u=n,l}function Ka(s,t,e={}){let i=s==="dusuk",n=i?new Oi({vertexColors:!0}):new _i({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:e.env||1});return n.onBeforeCompile=r=>{t&&(Object.assign(r.uniforms,t),r.vertexShader=Wu(r.vertexShader)),r.vertexShader=`attribute vec4 rm;varying vec2 vR;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=rm.xy;`).replace("vec3 transformed=dP;","vec3 transformed=dP;vR=rm.xy;"),r.fragmentShader=`varying vec2 vR;uniform float uB;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vR.x,.85,__B);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vR.y*(1.-__B);").replace("#include <color_fragment>",`#include <color_fragment>
`+(i?"diffuseColor.rgb*=1.-vR.y*.35;":"")+"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.012,.011),__B);").replace(/__B/g,t?"uB*.92":"0.")},n.customProgramCacheKey=()=>"det4"+s+(t?1:0),n}function Xu(s,t){let e=s==="dusuk",i=e?new Oi({vertexColors:!0,transparent:!0}):new _i({vertexColors:!0,roughness:.03,metalness:0,transparent:!0,envMapIntensity:s==="yuksek"?1.25:1.1,premultipliedAlpha:!0,side:Gi});return i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=Wu(n.vertexShader,"varying vec3 vP;").replace("vec3 transformed=dP;","vec3 transformed=dP;vP=position;"),n.fragmentShader="varying vec3 vP;uniform float uD,uB;"+Zp+`float cat(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(hh(i+g),hh(i+g+7.));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float cr=0.;if(uD>.3){float w=smoothstep(.3,1.,uD);cr=(1.-smoothstep(.015,.07,cat(vP.zy*vec2(4.,6.)+vP.x*3.)))*step(nn(vP.zy*1.7+vP.x),.25+w*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.6,.62),cr*.8);diffuseColor.a=max(diffuseColor.a,cr*.75);}diffuseColor.rgb*=1.-uB*.8;`).replace("#include <opaque_fragment>",e?"#include <opaque_fragment>":"gl_FragColor=vec4(totalDiffuse*diffuseColor.a+totalSpecular,min(1.,diffuseColor.a+dot(totalSpecular,vec3(.33))));").replace("#include <premultiplied_alpha_fragment>",e?"#include <premultiplied_alpha_fragment>":"")},i.customProgramCacheKey=()=>"cam4"+s,i}var Yu=(s,t,e)=>{let i=Jp(),n=qu(s,t,e,i);return{dm:i,paint:n,det:Ka(s,i),glass:Xu(s,i)}};function Ku(s,t,e,i,n){let r=new hi;for(let[a,o]of[["paint",e.paint],["det",e.det],["int",e.det],["hl",i],["tl",n],["glass",e.glass]]){let l=s.lod[t][a];if(!l)continue;let u=new se(l,o);u.name=a,u.castShadow=a==="paint"||a==="det",u.receiveShadow=a!=="hl"&&a!=="tl",a==="glass"&&(u.renderOrder=3),r.add(u)}if(t===0&&s.lod[0].sw){let a=new hi,o=new se(s.lod[0].sw,e.det);a.position.set(...s.sw.t),a.quaternion.set(...s.sw.r),o.name="sw",a.add(o),a.name="swp",r.add(a),r.userData.sw=o}return r}var pi=(s,t)=>s+Math.random()*(t-s),Dn=(s,t)=>{let e=new An(new Float32Array(s*t),t);return e.setUsage(js),e},ju=(s,t)=>{for(let e of s)e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0},Ju=()=>{let s=new qs,t=new He(1,1);return s.index=t.index,s.setAttribute("position",t.attributes.position),s.setAttribute("uv",t.attributes.uv),s},_c=class{constructor(t,e){this.n=e,this.L=[];let i=this.g=Ju();this.p=Dn(e,4),this.k=Dn(e,4),this.c=Dn(e,4),this.y=Dn(e,1),i.setAttribute("ip",this.p),i.setAttribute("ik",this.k),i.setAttribute("ic",this.c),i.setAttribute("iy",this.y),this.u={t:{value:Pe.tex.patlama},sun:{value:new Lt(1,1,1)},amb:{value:new Lt(.4,.4,.4)},fog:{value:new Lt},fd:{value:0}};let n=new Te({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Dr,blendSrc:Nr,blendDst:Ys,vertexShader:`attribute vec4 ip,ik,ic;attribute float iy;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;uniform float fd;vec2 cell(float f,vec2 q){return (vec2(mod(f,6.),5.-floor(f/6.))+q)/6.;}
void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);vec2 e=mat2(o,s,-s,o)*position.xy*ip.w;m.xy+=e;sf=(ip.y+e.y-iy)/max(.25,ip.w*.2);gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.38,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}
 vec2 q=uv*.984+.008;if(ik.z<0.)q.x=1.-q.x;float f=clamp(ik.x,0.,35.),i=floor(f);w=f-i;a=cell(i,q);b=cell(min(35.,i+1.),q);h=ik.w;c=ic;c.a*=smoothstep(1.2,5.2,-m.z);fg=1.-exp(-fd*fd*m.z*m.z);}`,fragmentShader:`uniform sampler2D t;uniform vec3 sun,amb,fog;varying vec2 a,b;varying float w,h,fg,sf;varying vec4 c;void main(){vec3 s=mix(texture2D(t,a).rgb,texture2D(t,b).rgb,w);float al=smoothstep(.04,.96,s.r)*c.a*clamp(sf,0.,1.);if(al<.004)discard;
 vec3 q=c.rgb*(amb+sun*s.b*s.b*.8);q=mix(q,fog,fg);float e=s.g*h;vec3 f=vec3(smoothstep(.1,.5,e)*2.9,smoothstep(.24,.86,e)*2.1,smoothstep(.55,1.15,e)*1.5)*(.35+e);gl_FragColor=vec4((q+f)*al,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new se(i,n),this.m.frustumCulled=!1,this.m.renderOrder=18,t.add(this.m)}add(t){this.L.length>=this.n&&this.L.shift();let e={x:0,y:0,z:0,vx:0,vy:0,vz:0,L:1,s0:1,s1:2,f0:0,f1:35,rot:0,vr:0,fl:Math.random()<.5?1:-1,r:.3,g:.3,b:.3,a:1,h:1,dr:0,dl:0,gy:-1e4,...t};e.l=0,this.L.push(e)}update(t){let e=this.p.array,i=this.k.array,n=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.dl>0)return a.dl-=t,!0;if(a.l+=t,a.l>=a.L)return!1;if(a.dr){let u=Math.exp(-a.dr*t);a.vx*=u,a.vy*=u,a.vz*=u}a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.rot+=a.vr*t;let o=a.l/a.L,l=r++*4;return e[l]=a.x,e[l+1]=a.y,e[l+2]=a.z,e[l+3]=a.s0+(a.s1-a.s0)*(1-(1-o)*(1-o)),i[l]=a.f0+(a.f1-a.f0)*o,i[l+1]=a.rot,i[l+2]=a.fl,i[l+3]=a.h,this.y.array[r-1]=a.gy,n[l]=a.r,n[l+1]=a.g,n[l+2]=a.b,n[l+3]=a.a*Math.min(1,a.f0>3?o*9:1)*(o>.62?1-(o-.62)/.38:1),!0}),this.g.instanceCount=r,this.m.visible=r>0,ju([this.p,this.k,this.c,this.y],r)}},Mc=class{constructor(t,e){this.n=e,this.L=[];let i=this.g=Ju();this.a=Dn(e,4),this.b=Dn(e,3),this.c=Dn(e,3),i.setAttribute("ia",this.a),i.setAttribute("ib",this.b),i.setAttribute("ic",this.c);let n=new Te({transparent:!0,depthWrite:!1,blending:Si,vertexShader:"attribute vec4 ia;attribute vec3 ib,ic;varying vec2 u;varying vec3 c;void main(){vec4 p=viewMatrix*vec4(ia.xyz,1.),q=viewMatrix*vec4(ib,1.);vec2 d=p.xy-q.xy;float l=length(d);d=l>1e-4?d/l:vec2(0.,1.);vec4 m=mix(q,p,uv.y);float w=max(ia.w,-m.z*.0011);m.xy+=vec2(-d.y,d.x)*position.x*w+d*(uv.y-.5)*w;gl_Position=projectionMatrix*m;u=uv;c=ic*(ia.w/w);}",fragmentShader:`varying vec2 u;varying vec3 c;void main(){float a=1.-abs(u.x*2.-1.);gl_FragColor=vec4(c*a*a*(.15+.85*u.y),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new se(i,n),this.m.frustumCulled=!1,this.m.renderOrder=21,t.add(this.m)}add(t,e,i,n,r,a,o,l,u=.035,h=1,f=null){this.L.length>=this.n&&this.L.shift(),this.L.push({x:t,y:e,z:i,vx:n,vy:r,vz:a,l:0,L:o,gy:l,w:u,k:h,c:f})}burst(t,e,i,n,r,a,o,l=0,u=0,h=.7){for(let f=0;f<n;f++){let c=pi(0,6.283),d=r*Math.pow(Math.random(),.6);this.add(t,e,i,Math.cos(c)*d+l,pi(.1,1)*a,Math.sin(c)*d+u,pi(.3,1)*h,o,pi(.022,.05),pi(.7,1.4))}}update(t){let e=this.a.array,i=this.b.array,n=this.c.array,r=0;this.L=this.L.filter(a=>{if(a.l+=t,a.l>=a.L)return!1;a.vy-=17*t;let o=Math.exp(-.9*t);a.vx*=o,a.vz*=o,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<a.gy+.03&&a.vy<0&&(a.y=a.gy+.03,a.vy*=-.38,a.vx*=.6,a.vz*=.6);let l=a.l/a.L,u=.028,h=r*3,f=r++*4;e[f]=a.x,e[f+1]=a.y,e[f+2]=a.z,e[f+3]=a.w,i[h]=a.x-a.vx*u,i[h+1]=a.y-a.vy*u,i[h+2]=a.z-a.vz*u;let c=a.k*(1-l*l)*3.4;return a.c?(n[h]=c*a.c.r+c*.3,n[h+1]=c*a.c.g+c*.3,n[h+2]=c*a.c.b+c*.3,!0):(n[h]=c*1.5,n[h+1]=c*(.95-.72*l),n[h+2]=c*Math.max(0,.55-.95*l),!0)}),this.g.instanceCount=r,this.m.visible=r>0,ju([this.a,this.b,this.c],r)}},Sc=class{constructor(t,e,i){this.n=e,this.L=[];let n=new $e(1,.09,.7,3,1,2),r=n.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getZ(a);r.setY(a,r.getY(a)+Math.sin(o*4+1)*.12+l*l*.35),r.setX(a,o+Math.sin(l*7+o*3)*.16),r.setZ(a,l+Math.sin(o*5)*.13)}n.computeVertexNormals(),this.m=new Pi(n,i,e),this.m.frustumCulled=!1,this.m.count=0,this.m.setColorAt(0,new Lt(1,1,1)),this.m.castShadow=!0,t.add(this.m),this.o=new Le,this.c=new Lt}add(t,e,i,n,r,a,o,l,u,h=4,f=null){if(this.L.length>=this.n){let d=this.L.shift();d.w=null}let c={x:t,y:e,z:i,vx:n,vy:r,vz:a,s:[o*pi(.6,1.4),o*pi(.7,1.5),o*pi(.4,1.1)],r:pi(.8,1.2)*l.r,g:pi(.8,1.2)*l.g,b:pi(.8,1.2)*l.b,rx:pi(0,6),ry:pi(0,6),wx:pi(-14,14),wy:pi(-9,9),l:h*pi(.7,1.1),gy:u,w:f};return this.L.push(c),c}update(t,e){let i=0,n=this.o;this.L=this.L.filter(r=>{if(r.l-=t,r.l<=0)return!1;r.vy-=20*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t;let a=r.w?r.w.r:.05;if(r.y<r.gy+a&&r.vy<0){r.y=r.gy+a;let l=r.w?.56:.34;r.vy<-1.6?(r.vy*=-l,r.wx*=.7,r.wy=pi(-6,6)):(r.vy=0,r.wx*=Math.exp(-t*(r.w?1:9)),r.wy*=Math.exp(-t*6));let u=Math.exp(-t*(r.w?.5:3.2));r.vx*=u,r.vz*=u}r.rx+=r.wx*t,r.ry+=r.wy*t;let o=Math.min(1,r.l*3);return n.position.set(r.x,r.y,r.z),r.w?(n.rotation.set(r.rx,r.ry,r.vy===0?0:r.wy*.06,"YXZ"),n.scale.setScalar(r.w.r*o),n.updateMatrix(),e(r.w.m,n.matrix),!0):(n.rotation.set(r.rx,r.ry,r.rx*.7),n.scale.set(r.s[0]*o,r.s[1]*o,r.s[2]*o),n.updateMatrix(),this.m.setMatrixAt(i,n.matrix),this.m.setColorAt(i++,this.c.setRGB(r.r,r.g,r.b)),!0)}),this.m.count=i,this.m.visible=i>0,i&&(this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor.needsUpdate=!0)}},wc=class{constructor(t,e=26){let i=document.createElement("canvas");i.width=i.height=256;let n=i.getContext("2d"),r=n.createImageData(256,256),a=[...Array(64)].map(()=>pi(.55,1));for(let l=0;l<256;l++)for(let u=0;u<256;u++){let h=(u-128)/128,f=(l-128)/128,c=Math.hypot(h,f),d=(Math.atan2(f,h)/6.2832+.5)*64,p=d|0,x=d-p,g=a[p%64]*(1-x)+a[(p+1)%64]*x,m=Math.max(0,1-Math.pow(c/g,1.5))*(.8+.2*Math.random());r.data[(l*256+u)*4+3]=Math.min(255,m*300)}n.putImageData(r,0,0);let o=new He(1,1);o.rotateX(-Math.PI/2),this.m=new Pi(o,new ti({map:new un(i),color:"#0a0908",transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),e),this.m.frustumCulled=!1,this.m.renderOrder=1.3,this.n=e,this.i=0,this.o=new Le,this.clear(),t.add(this.m)}clear(){let t=new de().makeScale(0,0,0);for(let e=0;e<this.n;e++)this.m.setMatrixAt(e,t);this.m.instanceMatrix.needsUpdate=!0}add(t,e,i,n,r=0,a=0){let o=this.o;o.position.set(t,e+.045,i),o.rotation.set(r,a,0,"YXZ"),o.scale.set(n,1,n*pi(.8,1.2)),o.updateMatrix(),this.m.setMatrixAt(this.i=(this.i+1)%this.n,o.matrix),this.m.instanceMatrix.needsUpdate=!0}},Tc=class{constructor(t,e=48){let i=this.g=Ju();this.a=Dn(e,4),this.b=Dn(e,4),this.c=Dn(e,3),i.setAttribute("ia",this.a),i.setAttribute("ib",this.b),i.setAttribute("ic",this.c),this.n=e,this.i=0,this.u={t:{value:0}};let n=new Te({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Si,vertexShader:"attribute vec4 ia,ib;attribute vec3 ic;varying vec2 u;varying vec3 c;varying float s;void main(){vec4 p=viewMatrix*vec4(ia.xyz,1.),q=viewMatrix*vec4(ib.xyz,1.);vec2 d=q.xy-p.xy;float l=length(d);d=l>.02?d/l:vec2(0.,-1.);vec4 m=mix(p,q,uv.y);m.xy+=vec2(-d.y,d.x)*position.x*ia.w*2.+d*(uv.y-.5)*ia.w*1.1;gl_Position=projectionMatrix*m;u=uv;c=ic;s=ib.w;}",fragmentShader:`uniform float t;varying vec2 u;varying vec3 c;varying float s;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=u.y,x=(u.x-.5)*2.;float w=n(vec2(x*2.+s,y*5.-t*15.+s*7.)),e=n(vec2(x*5.+s,y*11.-t*26.));x+=(w-.5)*.55*y;float r=mix(.42,.95,smoothstep(0.,.22,y))*(1.-y*.72);float b=smoothstep(r,r*.15,abs(x))*(1.-smoothstep(.35,1.,y+(w-.5)*.45));float k=smoothstep(r*.42,0.,abs(x))*(1.-smoothstep(.08,.62,y+(e-.5)*.3));k*=.75+.45*smoothstep(.25,1.,sin(y*34.-t*8.));gl_FragColor=vec4(c*b*(1.5+e)+vec3(2.6,2.7,3.)*k*(.45+c*.6),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.m=new se(i,n),this.m.frustumCulled=!1,this.m.renderOrder=19,t.add(this.m)}begin(t){this.i=0,this.u.t.value=t%100}add(t,e,i,n,r,a,o,l,u){if(this.i>=this.n)return;let h=this.i++*4,f=h/4*3,c=this.a.array,d=this.b.array,p=this.c.array;c[h]=t,c[h+1]=e,c[h+2]=i,c[h+3]=o,d[h]=n,d[h+1]=r,d[h+2]=a,d[h+3]=u,p[f]=l.r,p[f+1]=l.g,p[f+2]=l.b}end(){this.g.instanceCount=this.i,this.m.visible=this.i>0,ju([this.a,this.b,this.c],this.i)}},$p=s=>new Te({uniforms:{c:{value:new Lt(s)},a:{value:1},h:{value:0},t:{value:0}},transparent:!0,depthWrite:!1,side:Gi,blending:Si,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a,h,t;varying vec3 n,v,p;float hx(vec2 q){vec2 r=vec2(1.,1.732),g=r*.5,A=mod(q,r)-g,B=mod(q-g,r)-g;vec2 k=dot(A,A)<dot(B,B)?A:B;k=abs(k);return max(dot(k,normalize(r)),k.x);}
void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.6);float e=smoothstep(.4,.49,hx(vec2(atan(p.x,p.z)*4.6,p.y*6.5)));float s=.5+.5*sin(p.y*7.-t*4.+p.z*2.);gl_FragColor=vec4(c*a*(f*.75+e*(f*.8+.05+.07*s)+h*(e*.7+.12)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),Qp=s=>new Te({uniforms:{c:{value:new Lt(s)},a:{value:1},t:{value:0}},transparent:!0,depthWrite:!1,side:_e,blending:Si,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 c;uniform float a,t;varying vec2 u;float h(float x){return fract(sin(x*91.7)*4375.5);}float n(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}void main(){float d=length(u),q=atan(u.y,u.x)*7.;float w=n(q+t*3.)*.6+n(q*3.1-t*5.)*.4;float r=smoothstep(.55+.2*w,.95,d)*smoothstep(1.,.965,d);float k=smoothstep(.93,.965,d)*smoothstep(1.,.975,d);gl_FragColor=vec4((c*r*(.35+.6*w)+vec3(1.,.95,1.)*k*.9)*a,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});function tm(s){let t=Er,e=new t(.98,.075,6,6);e.rotateZ(Math.PI/6);let i=new t(.84,.022,5,30),n=new Ee(.62,.78,.1,24),r=new Er(.6,.035,5,28).rotateX(Math.PI/2).translate(0,.06,0),a=o=>s?new _i(o):new Oi({color:o.color});return{halka:[e,a({color:"#8b9299",roughness:.28,metalness:.85})],ic:[i,new ti({color:"#fff"})],taban:[n,a({color:"#2a2d31",roughness:.5,metalness:.5})],isik:[r,new ti({color:"#fff"})]}}var $9={gudum(s){s.beginPath(),s.arc(.12,-.12,.36,0,7),s.fill(),s.lineWidth=.13,s.beginPath(),s.arc(.12,-.12,.62,2,3.9),s.stroke(),s.beginPath(),s.moveTo(-.38,.3),s.lineTo(-.78,.72),s.moveTo(-.1,.48),s.lineTo(-.36,.8),s.moveTo(-.58,.02),s.lineTo(-.84,.26),s.stroke()},dalga(s){s.lineWidth=.15;for(let t of[.3,.56,.82])s.beginPath(),s.arc(0,0,t,-.75,.75),s.stroke(),s.beginPath(),s.arc(0,0,t,Math.PI-.75,Math.PI+.75),s.stroke();s.beginPath(),s.arc(0,0,.13,0,7),s.fill()},atis(s){for(let t of[-.52,0,.52])s.beginPath(),s.moveTo(t,-.78+Math.abs(t)*.5),s.lineTo(t+.19,-.2+Math.abs(t)*.5),s.lineTo(t+.11,.5),s.lineTo(t-.11,.5),s.lineTo(t-.19,-.2+Math.abs(t)*.5),s.fill()},simsek(s){s.beginPath(),s.moveTo(.2,-.86),s.lineTo(-.5,.12),s.lineTo(-.06,.12),s.lineTo(-.24,.86),s.lineTo(.52,-.2),s.lineTo(.06,-.2),s.closePath(),s.fill()},mayin(s){s.beginPath(),s.arc(0,0,.4,0,7),s.fill(),s.lineWidth=.15;for(let t=0;t<8;t++){let e=t*Math.PI/4+.39;s.beginPath(),s.moveTo(Math.cos(e)*.4,Math.sin(e)*.4),s.lineTo(Math.cos(e)*.78,Math.sin(e)*.78),s.stroke()}},nitro(s){s.lineWidth=.2,s.lineJoin="miter";for(let t of[-.5,0,.5])s.beginPath(),s.moveTo(-.56,t+.32),s.lineTo(0,t-.14),s.lineTo(.56,t+.32),s.stroke()},kalkan(s){s.lineWidth=.15,s.beginPath(),s.moveTo(0,-.8),s.lineTo(.66,-.52),s.quadraticCurveTo(.66,.42,0,.84),s.quadraticCurveTo(-.66,.42,-.66,-.52),s.closePath(),s.stroke(),s.beginPath(),s.moveTo(0,-.5),s.lineTo(.36,-.34),s.quadraticCurveTo(.36,.24,0,.5),s.closePath(),s.fill()},tamir(s){s.beginPath(),s.rect(-.2,-.72,.4,1.44),s.rect(-.72,-.2,1.44,.4),s.fill()}};function Ac(s,t,e,i,n,r){s.save(),s.translate(e,i),s.scale(n,n),s.fillStyle=s.strokeStyle=r,s.lineCap="butt",$9[t](s),s.restore()}var Zu={};function Ec(s){if(!Zu[s]){let t=document.createElement("canvas");t.width=t.height=96,Ac(t.getContext("2d"),s,48,48,42,Di[s].col),Zu[s]=t.toDataURL()}return Zu[s]}var gn=s=>new Lt(s),Q9=(s,t,e)=>s+(t-s)*e,K=(s,t)=>s+Math.random()*(t-s),tx=gn("#000"),mn={};for(let s of $s)mn[s]=gn(Di[s].col);var Qu=class{constructor(t,e){this.n=e;let i=new qs,n=new He(1,1);i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("uv",n.attributes.uv);let r=o=>{let l=new An(new Float32Array(e*o),o);return l.setUsage(js),l};this.p=r(4),this.c=r(4),this.k=r(3),i.setAttribute("ip",this.p),i.setAttribute("ic",this.c),i.setAttribute("ik",this.k);let a=new Te({uniforms:{t:{value:t},me:{value:-1}},transparent:!0,depthWrite:!1,blending:Dr,blendSrc:Nr,blendDst:Ys,vertexShader:"uniform float me;attribute vec4 ip,ic;attribute vec3 ik;varying vec2 u;varying vec4 c;void main(){vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ik.y),o=cos(ik.y);m.xy+=mat2(o,s,-s,o)*position.xy*ip.w;gl_Position=projectionMatrix*m;{vec4 q=projectionMatrix*vec4(m.xy,min(m.z+ip.w*.5,-.35),1.);gl_Position.z=q.z/q.w*gl_Position.w;}float i=ik.x;if(ik.z>=0.?abs(ik.z-me)>.5:(ik.z<-1.5&&abs(-ik.z-2.-me)<.5))gl_Position=vec4(9.,9.,9.,1.);u=(vec2(mod(i,8.),3.-floor(i/8.))+uv*.96+.02)/vec2(8.,4.);float f=exp(-pow(max(0.,-m.z)*.0028,2.));c=vec4(ic.rgb*f,ic.a*f);}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec4 c;void main(){vec4 a=texture2D(t,u);gl_FragColor=vec4(c.rgb*a.a,a.a*c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.m=new se(i,a),this.m.frustumCulled=!1,this.m.renderOrder=20,this.g=i,this.i=0}begin(){this.i=0}add(t,e,i,n,r,a,o,l,u,h,f=-1){let c=this.i;if(c>=this.n)return;this.i++;let d=this.p.array,p=this.c.array,x=c*4;d[x]=t,d[x+1]=e,d[x+2]=i,d[x+3]=n,p[x]=r,p[x+1]=a,p[x+2]=o,p[x+3]=l;let g=this.k.array;g[c*3]=u,g[c*3+1]=h||0,g[c*3+2]=f}end(){this.g.instanceCount=this.i;for(let t of[this.p,this.c,this.k])t.clearUpdateRanges(),t.addUpdateRange(0,this.i*t.itemSize),t.needsUpdate=!0}};function ex(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d"),e=128,i=(a,o)=>{t.save(),t.translate(a%8*e+64,(a>>3)*e+64),t.beginPath(),t.rect(-63,-63,126,126),t.clip(),o(),t.restore()},n=a=>{let o=t.createRadialGradient(0,0,0,0,0,62);a.forEach(([l,u])=>o.addColorStop(l,`rgba(255,255,255,${u})`)),t.fillStyle=o,t.fillRect(-64,-64,128,128)};i(0,()=>n([[0,1],[.12,.75],[.35,.22],[.7,.05],[1,0]])),i(1,()=>{t.strokeStyle="#fff",t.lineWidth=6,t.beginPath(),t.arc(0,0,54,0,7),t.stroke()}),i(2,()=>n([[0,.7],[.5,.42],[1,0]])),i(3,()=>{n([[0,1],[.08,.6],[.25,.1],[1,0]]);let a=t.createLinearGradient(-62,0,62,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(-62,-2.5,124,5)}),i(5,()=>{t.strokeStyle="#fff",t.lineWidth=4;for(let a=0;a<3;a++)t.beginPath(),t.arc(0,0,50,a*2.094+.25,a*2.094+1.55),t.stroke()}),i(6,()=>{t.strokeStyle="#fff",t.lineWidth=4,t.beginPath(),t.arc(0,0,46,0,7),t.stroke(),t.lineWidth=5;for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.beginPath(),t.moveTo(0,-58),t.lineTo(0,-40),t.stroke()}),i(4,()=>{let a=t.createLinearGradient(-60,0,60,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"#fff"),t.fillStyle=a,t.fillRect(-60,-4,120,8)}),$s.forEach((a,o)=>i(8+o,()=>{t.shadowColor="rgba(255,255,255,.55)",t.shadowBlur=9,Ac(t,a,0,0,52,"#fff"),t.shadowBlur=0,Ac(t,a,0,0,52,"#fff")}));for(let a=0;a<12;a++)i(16+a,()=>{t.fillStyle="#fff",t.beginPath(),t.moveTo(-34,-46),t.lineTo(34,-46),t.lineTo(34,12),t.lineTo(0,46),t.lineTo(-34,12),t.fill(),t.globalCompositeOperation="destination-out",t.font='900 52px "Barlow Condensed",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(a+1,0,-14)});let r=new un(s);return r.colorSpace=ji,r}var tf=class extends en{constructor(){super(),this.u={t:{value:null},toneMappingExposure:{value:1},b:{value:0},sat:{value:1},tm:{value:0},vg:{value:1}},this.q=new ys(new Te({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float b,sat,tm,vg;
#include <tonemapping_pars_fragment>
void main(){vec2 d=u-vec2(.5,.47);float r=dot(d,d);vec3 c=texture2D(t,u).rgb;if(b>.01){float k=b*smoothstep(.03,.34,r)*.075;for(int i=1;i<9;i++)c+=texture2D(t,u-d*k*float(i)/8.).rgb;c/=9.;}
  c=ACESFilmicToneMapping(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c*vec3(.965,1.,1.05),c*vec3(1.03,1.,.965),smoothstep(.05,.75,l));c*=1.-vg*r*.55;c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(u+tm,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;gl_FragColor=vec4(c,1.);}`})),this.needsSwap=!1,this.renderToScreen=!0}render(t,e,i){this.u.t.value=i.texture,this.u.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(null),this.q.render(t)}},ef=class extends en{constructor(t){super(),this.w=t,this.needsSwap=!1}render(t,e,i){t.setRenderTarget(i),this.w.drawViews(i.width,i.height)}},$u=(s,t=_e)=>new Te({uniforms:{c:{value:gn(s)},a:{value:1}},transparent:!0,depthWrite:!1,side:t,blending:Si,vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 c;uniform float a;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float g=step(.93,fract(p.y*6.))*.25;gl_FragColor=vec4(c*(f*1.15+.03+g*f*.6)*a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),ix=(s,t)=>({domElement:s,shadowMap:{},info:{memory:{},render:{}},setPixelRatio(){},compile(){},dispose(){t.is=-1},getContext:()=>t.gl,forceContextLoss(){let e=t.gl&&t.gl.getExtension("WEBGL_lose_context");t.dn=2,t.kayip=1,e&&e.loseContext()}}),qr=class{constructor(t,e="yuksek"){this.q=e;let i=e==="yuksek",n=e==="hafif",r=i||e==="orta",a=this.r=n?ix(t,this):new Va({canvas:t,antialias:!i&&r,powerPreference:"high-performance",stencil:!1});a.shadowMap.enabled=r,a.shadowMap.type=ps,a.setPixelRatio(1),a.toneMapping=Fr,a.toneMappingExposure=1.12,a.autoClear=!1;let o=this.s=new Hn;o.fog=new ma("#000",.002),this.std=r,this.ti=-1;let l=ex();this.sp=new Qu(l,n?700:2600),o.add(this.sp.m),this.P=[],this.rings=[],this.views=[],this.time=0,this.geo=Qe.map((c,d)=>yc(d)),this.mW=Ka(e,null),this.mHL=new ti({color:"#e6edf5"}),this.cars=[],this.flip=new _c(o,r?460:n?80:200),this.spk=new Mc(o,r?700:n?140:260),this.deb=new Sc(o,r?170:n?40:60,r?new _i({color:"#fff",roughness:.45,metalness:.35}):new Oi({color:"#fff"})),this.sc=new wc(o),this.fl=new Tc(o);{let c=tm(r);this.pd={};for(let d in c){let p=this.pd[d]=new Pi(c[d][0],c[d][1],60);p.frustumCulled=!1,p.count=0,p.castShadow=r&&d==="halka",p.setColorAt(0,new Lt),o.add(p)}}this.sw=[...Array(4)].map(()=>{let c=new se(new He(2,2).rotateX(-Math.PI/2),Qp(Di.dalga.col));return c.visible=!1,c.renderOrder=9,o.add(c),c}),this.pl=[...Array(i?2:0)].map(()=>{let c=new Ea("#ff9a48",0,46,1.7);return o.add(c),{l:c,t:0,L:1,p:0}});let u=(c,d)=>{let p=new He(1,1);p.rotateX(-Math.PI/2);let x=new Pi(p,new ti(Object.assign({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4},d)),12);return x.frustumCulled=!1,x.renderOrder=2,o.add(x),x},h=(c,d)=>{let p=document.createElement("canvas");return p.width=p.height=128,c(p.getContext("2d")),new un(p)};this.dSh=u(h(c=>{c.filter="blur(11px)",c.fillStyle="#000",c.fillRect(29,24,70,80)}),{opacity:r?.62:.85}),this.dUG=u(h(c=>{c.fillStyle="#000",c.fillRect(0,0,128,128);let d=c.createRadialGradient(64,64,10,64,64,64);d.addColorStop(0,"#fff"),d.addColorStop(.5,"#555"),d.addColorStop(1,"#000"),c.fillStyle=d,c.fillRect(0,0,128,128)}),{blending:Si}),this.dHL=u(h(c=>{let d=c.createImageData(128,128);for(let p=0;p<128;p++)for(let x=0;x<128;x++){let g=1-p/127,m=(x-63.5)/64,v=.16+g*.75,_=Math.exp(-Math.pow(m/v,2)*2.6)*Math.pow(1-g,1.3)*Math.min(1,g*9)*1.1,M=(p*128+x)*4;d.data[M]=d.data[M+1]=d.data[M+2]=Math.min(255,_*255),d.data[M+3]=255}c.putImageData(d,0,0)}),{blending:Si,color:"#2a2a28"}),this.dSh.renderOrder=1.5,this.wm=this.geo.map(c=>[0,1].map(d=>{let p=new Pi(c.wh[d]||new Fe,this.mW,64);return p.frustumCulled=!1,p.castShadow=r,p.receiveShadow=!0,p.count=0,p.visible=!1,o.add(p),p})),this.ry=new de().makeRotationY(Math.PI),this.sun=new Pr("#fff",1),this.hem=new wa("#fff","#fff",1),o.add(this.sun,this.sun.target,this.hem);{let c=this.sun.shadow,d=i?78:62;c.mapSize.set(i?3072:1536,i?3072:1536),Object.assign(c.camera,{left:-d,right:d,top:d,bottom:-d,near:20,far:420}),c.bias=-4e-4,c.normalBias=.06,this.shK=d}let f=new En(1,24,16);this.domeM=$u(Di.simsek.col,Gi),this.domes=[...Array(12)].map(()=>{let c=new se(f,this.domeM);return c.visible=!1,c.renderOrder=10,o.add(c),c}),this.sph=f,this.rm=[...Array(10)].map(()=>{let c=new se(new Ee(1,.96,.16,48,1,!0),$u("#ffffff"));return c.visible=!1,c.renderOrder=11,o.add(c),c});{let c=new Ee(.11,.11,.9,10).rotateX(Math.PI/2),d=new Xn(.11,.34,10).rotateX(Math.PI/2).translate(0,0,.62),p=[],x=(v,_)=>new se(v,r?new _i({color:_,roughness:.35,metalness:.5}):new Oi({color:_})),g=new $e(.5,.02,.24).translate(0,0,-.38),m=new $e(.02,.5,.24).translate(0,0,-.38);this.ms=[...Array(10)].map(()=>{let v=new hi;return v.add(x(c,"#d9dbdd"),x(d,"#b3261a"),x(g,"#2a2d31"),x(m,"#2a2d31")),v.visible=!1,v.rotation.order="YXZ",o.add(v),v}),this.mi=[...Array(26)].map(()=>{let v=new hi,_=x(new Ee(.62,.72,.2,18),"#23262a");v.add(_);let M=x(new Ee(.34,.44,.12,16),"#3a3e44");M.position.y=.15,v.add(M);for(let E=0;E<6;E++){let A=x(new Ee(.035,.05,.2,6),"#777d84"),b=E/6*6.283;A.position.set(Math.cos(b)*.5,.17,Math.sin(b)*.5),v.add(A)}return v.visible=!1,o.add(v),v}),this.lp={}}this.wave=[...Array(4)].map(()=>{let c=new se(f,$u(Di.dalga.col,Gi));return c.visible=!1,c.renderOrder=11,o.add(c),c}),this.wv=[];{let c=this.skN=n?260:900,d=new Fe;d.setAttribute("position",new Ve(new Float32Array(c*12),3).setUsage(js)),d.setAttribute("al",new Ve(new Float32Array(c*4),1).setUsage(js));let p=[];for(let x=0;x<c;x++){let g=x*4;p.push(g,g+1,g+2,g+1,g+3,g+2)}d.setIndex(p),this.sk=new se(d,new Te({transparent:!0,depthWrite:!1,side:_e,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}"})),this.sk.frustumCulled=!1,this.sk.renderOrder=1.2,o.add(this.sk),this.skI=0,this.skL={}}this.bl=[...Array(28)].map(()=>{let c=new Fe;c.setAttribute("position",new Ve(new Float32Array(90),3));let d=[];for(let x=0;x<14;x++)d.push(x*2,x*2+1,x*2+2,x*2+1,x*2+3,x*2+2);c.setIndex(d);let p=new se(c,new ti({color:new Lt(3,5,9),transparent:!0,blending:Si,depthWrite:!1,side:_e,fog:!1}));return p.visible=!1,p.frustumCulled=!1,o.add(p),{m:p,l:0}});{let c=[],d=[];for(let x=0;x<64;x++){let g=x/64*6.283+Math.random()*.08,m=.006+Math.random()*.012,v=.62+Math.random()*.32;for(let[_,M]of[[v,0],[1.7,-m],[1.7,m]])c.push(Math.cos(g+M)*_,Math.sin(g+M)*_,0),d.push(x,_===v?0:1)}let p=new Fe;p.setAttribute("position",new le(c,3)),p.setAttribute("q",new le(d,2)),this.lines=new se(p,new Te({uniforms:{a:{value:0},t:{value:0},c:{value:new Lt}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Si,side:_e,vertexShader:"attribute vec2 q;varying float v;uniform float t;void main(){float n=fract(sin(q.x*12.99+floor(t*22.)*7.3)*4375.5);v=q.y*step(.52,n)*n;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying float v;uniform float a;uniform vec3 c;void main(){gl_FragColor=vec4(c*v*a*.09,1.);}"})),this.lines.frustumCulled=!1,this.lines.renderOrder=60,this.lines.visible=!1,o.add(this.lines)}i&&(this.rt=new je(16,16,{type:ei,samples:4}),this.cmp=new mc(a,this.rt),this.cmp.addPass(new ef(this)),this.bloom=new Wr(new qt(256,256),.15,.5,1.05),this.cmp.addPass(this.bloom),this.fin=new tf,this.cmp.addPass(this.fin)),this.tc=new Lt,this.ze=new de().makeScale(0,0,0),this.mm=new de,this.o=new Le,this.o.rotation.order="YXZ",this.w=new Le,this.nc=Xa.map(c=>c[1]&&c[1]!=="oto"?gn(c[1]):null),this.tcN=fc.map(c=>gn(c[1])),this.load(Ip())}load(t){if(t===this.ti)return;xs(t),this.ti=t,this.world&&(this.s.remove(this.world.g),this.world.g.traverse(i=>{if(i.isInstancedMesh&&i.dispose(),i.geometry&&i.geometry.dispose(),i.material){for(let n of["map","roughnessMap","normalMap"])i.material[n]&&i.material[n].isCanvasTexture&&i.material[n].dispose();i.material.dispose()}}),this.envT&&this.envT.dispose(),this.skyT.dispose());let e=this.th=Qs[xt.theme];this.s.fog.color.set(e.fog),this.s.fog.density=e.fd,this.skyT=Bu(this.r,e,this.q==="yuksek"?4096:2048),this.envT=this.std?Ou(this.r,this.skyT):null,this.s.environment=this.envT&&this.envT.texture,this.s.environmentIntensity=e.env,this.r.toneMappingExposure=e.exp,this.bloom&&(this.bloom.strength=e.bloom),this.fin&&(this.fin.u.sat.value=e.sat),this.sd=new W(...e.sun[0]).normalize(),this.sun.color.set(e.sun[1]),this.sun.intensity=e.sun[2]*(this.std?1:.8),this.hem.color.set(e.hemi[0]),this.hem.groundColor.set(e.hemi[1]),this.hem.intensity=e.hemi[2]*(this.std?.5:3.6),this.sc.clear(),this.flip.L.length=this.spk.L.length=this.deb.L.length=0;{let i=this.flip.u,n=e.sun[2]*.2;i.sun.value.set(e.sun[1]).multiplyScalar(n*3.1),i.amb.value.set(e.hemi[0]).multiplyScalar(.34*e.env),i.fog.value.set(e.fog),i.fd.value=e.fd}this.world=Yp(this.q,this.skyT),this.s.add(this.world.g),this.park(),this.P.length=0,this.sk.geometry.attributes.al.array.fill(0),this.sk.geometry.attributes.al.needsUpdate=!0,this.skL={}}park(){let t=this.world.parked;if(!t.length)return;let e=[9,10,4,8,2,5,3],i=["#c9ccce","#23262a","#6d7378","#5a2320","#24364d","#8b8574"],n=new Le,r=this.world.g,a={};t.forEach((c,d)=>{let p=Math.floor(c[0]/190)+"_"+Math.floor(c[2]/190)+"_"+d%2;(a[p]=a[p]||[]).push(c)});let o=0,l=this.q==="yuksek"?"orta":this.q,u=qu(l,"#ffffff",0),h=Ka(l,null),f=Xu(l,u.u);for(let c in a){let d=a[c],p=this.geo[e[o++%e.length]],x=(m,v,_,M)=>{let E=new Pi(m.clone(),v,_);return M(E),E.receiveShadow=!0,E.computeBoundingSphere(),r.add(E),E},g=m=>d.forEach((v,_)=>{n.position.set(v[0],v[1],v[2]),n.rotation.set(0,v[3],0),n.scale.setScalar(1),n.updateMatrix(),m.setMatrixAt(_,n.matrix),m.material===u&&m.setColorAt(_,gn(i[v[5]]))});for(let[m,v]of[["paint",u],["det",h],["glass",f]])if(p.lod[2][m]){let _=x(p.lod[2][m],v,d.length,g);_.castShadow=m==="paint"}x(p.wh[2],h,d.length*4,m=>d.forEach((v,_)=>{for(let M=0;M<4;M++){let E=M<2?0:1,A=(M%2?1:-1)*p.tr[E],b=p.wb[E],S=Math.sin(v[3]),R=Math.cos(v[3]);n.position.set(v[0]+R*A+S*b,v[1]+p.wr,v[2]-S*A+R*b),n.rotation.set(0,v[3]+(M%2?0:Math.PI),0),n.scale.setScalar(p.wr),n.updateMatrix(),m.setMatrixAt(_*4+M,n.matrix)}}))}}resize(t,e,i){let n=Math.max(2,Math.round(t*i)),r=Math.max(2,Math.round(e*i));n===this.W&&r===this.H||(this.W=n,this.H=r,this.r.setSize(n,r,!1),this.cmp&&this.cmp.setSize(n,r))}setCars(t){for(let e of this.cars)this.s.remove(e.g),e.mats.forEach(i=>i.dispose());this.P.length=0,this.cars=t.map(e=>{let i=this.geo[e.car],n=new hi;n.rotation.order="YXZ";let r=gn(wi[e.col]),a=Yu(this.q,wi[e.col],e.kap),o=new ti({color:"#ff1a2a"}),l=$p(Di.kalkan.col),u=new xa,h=[0,1,2].map(d=>{let p=Ku(i,d,a,this.mHL,o);return u.addLevel(p,[0,20,55][d],.05),p});n.add(u);let f=Hu[e.rim|0],c=new se(this.sph,l);return c.position.y=.65,c.visible=!1,c.renderOrder=12,n.add(c),this.s.add(n),{g:n,G:i,lod:u,lv:h,car:e.car,wk:null,wm:f<0||f===void 0?e.car:f,wi:[],col:r,tl:o,S:c,sh:l,paint:a.paint,dm:a.dm,mats:[a.paint,a.det,a.glass,o,l],spin:0,ax:0,pv:0,num:e.num||0,neon:(e.neon|0)===1?r:this.nc[e.neon|0],nit:this.tcN[e.nit|0]||this.tcN[0],heal:0}}),this.skL={},this.deb.L.length=0;try{this.r.compile(this.s,this.cc=this.cc||new bi)}catch{}}dent(t,e,i,n,r){let a=this.cars[t],o=this.S&&this.S.cars[t];if(!a||!o||o.shield>0)return;let l=a.G,u=Math.sin(o.h),h=Math.cos(o.h),f=e-o.x,c=n-o.z,d=(_,M,E)=>_<M?M:_>E?E:_,p=f*h-c*u,x=f*u+c*h;p=d(p,-l.wd,l.wd),x=d(x,l.zb+.1,l.zf-.1),Math.abs(p)<l.wd*.7&&Math.abs(x)<l.zf*.7&&(Math.abs(p)/l.wd>Math.abs(x)/l.zf?p=Math.sign(p||1)*l.wd:x=x>0?l.zf-.1:l.zb+.1);let g=d(i-o.y,.45,.85),m=a.dm.uI.value,v=0;for(let _=0;_<6;_++){if(m[_].w>.01&&Math.hypot(m[_].x-p,m[_].z-x)<.75){m[_].w=Math.min(.36,m[_].w+r*.7);return}m[_].w<m[v].w&&(v=_)}m[v].set(p,g,x,Math.min(.34,r))}blast(t,e,i,n,r,a={}){let o=this.flip,l=f=>Math.round(f*(this.std?1:.45)),u=a.vx||0,h=a.vz||0;o.add({gy:n,x:t,y:e+r*.2,z:i,vx:u*.35,vz:h*.35,vy:1.4,L:K(1.25,1.5),s0:r*1.05,s1:r*1.6,f0:0,f1:34,h:1.28,r:.2,g:.18,b:.17,dr:1.2});for(let f=0;f<l(4);f++){let c=K(0,6.28),d=K(.12,.3)*r;o.add({gy:n,x:t+Math.cos(c)*d,y:e+K(0,.25)*r,z:i+Math.sin(c)*d,vx:u*.4+Math.cos(c)*r*.35,vz:h*.4+Math.sin(c)*r*.35,vy:K(.5,3),L:K(.8,1.3),s0:r*.5,s1:r*K(.8,1.1),f0:1,f1:33,h:1.2,r:.17,g:.155,b:.145,dr:2,rot:K(-.6,.6),dl:K(0,.09)})}for(let f=0;f<l(a.sm===void 0?5:a.sm);f++)o.add({gy:n,x:t+K(-.2,.2)*r,y:e+K(.1,.4)*r,z:i+K(-.2,.2)*r,vx:u*.15+K(-.7,.7),vz:h*.15+K(-.7,.7),vy:K(1.2,3),L:K(2.2,3.8),s0:r*.55,s1:r*K(1.1,1.7),f0:19,f1:35,h:.5,r:.105,g:.1,b:.097,a:.85,rot:K(-1,1),vr:K(-.2,.2),dl:K(.15,.5)});for(let f=0;f<l(9);f++){let c=f/9*6.28+K(-.2,.2);o.add({gy:n,x:t+Math.cos(c)*r*.2,y:n+.4,z:i+Math.sin(c)*r*.2,vx:Math.cos(c)*r*1.9,vz:Math.sin(c)*r*1.9,vy:.3,dr:3.4,L:K(.7,1.1),s0:r*.18,s1:r*.55,f0:24,f1:35,h:0,r:.42,g:.41,b:.4,a:.25,rot:K(0,6)})}this.spk.burst(t,e+.3,i,l(a.sp||42),r*2.6,r*1.9,n,u*.4,h*.4,1),a.nosc||this.sc.add(t,n,i,r*.72,a.pt||0,a.ph||0),this.flash(t,e+1,i,r*34,.5,"#ff9a48"),this.part(t,e+.4,i,0,0,0,.09,r*.8,r*1.5,2.6,1.9,1.1,0,0)}flash(t,e,i,n,r,a){if(!this.pl.length)return;let o=this.pl[0];for(let l of this.pl)l.t<o.t&&(o=l);o.l.position.set(t,e,i),o.l.color.set(a),o.p=n,o.t=o.L=r}chunks(t,e,i,n,r,a,o,l=0,u=0){let h=this.cars[t],f=this.deb,c=gn("#101114"),d=gn("#a9c0c8");for(let p=0;p<Math.round(r*(this.std?1:.5));p++){let x=K(0,6.28),g=K(.25,1)*a;f.add(e,i,n,l+Math.cos(x)*g,K(1.5,1)*a*.55+K(0,3),u+Math.sin(x)*g,p%4===3?K(.05,.12):K(.14,.42),p%4===3?d:p%2&&h?h.col:c,o,p%4===3?1.6:4.2)}}part(t,e,i,n,r,a,o,l,u,h,f,c,d,p,x){this.P.length>1100&&this.P.shift(),this.P.push({x:t,y:e,z:i,vx:n,vy:r,vz:a,l:o,L:o,s0:l,s1:u,r:h,g:f,b:c,a:d,k:p||0,gr:x&&x.gr||0,dr:x&&x.dr||0,rot:x&&x.rot||0,gy:e-1})}ring(t,e,i,n,r,a){let o=this.rm[(this.ri=(this.ri||0)+1)%10];o.visible=!0,o.position.set(t,e,i),o.material.uniforms.c.value.set(a),this.rings=this.rings.filter(l=>l.m!==o),this.rings.push({m:o,r:n,l:r,L:r})}events(t){for(let e of t){let i=f=>Math.round(f*(this.std?1:.5)),n=e.c!==void 0&&this.cars[e.c];if(n&&e.t==="block"&&(n.blk=1),n&&e.t==="use"&&e.k==="tamir"){n.heal=1;for(let f of n.dm.uI.value)f.w*=.35}(e.t==="bolt"||e.t==="zap")&&this.bolt(e.x,e.y,e.z,e.t==="zap"?9:46);let r=n&&this.S&&this.S.cars[e.c],a=r?r.ry:(e.y||0)-1,o=this.flip,l=r?r.v*.6:0,u=r?Math.sin(r.h)*l:0,h=r?Math.cos(r.h)*l:0;if(e.t==="land"&&e.p>5){for(let f=0;f<i(Math.min(9,e.p*.7));f++){let c=K(0,6.28),d=K(2,5);o.add({gy:e.y,x:e.x+Math.cos(c),y:e.y+.3,z:e.z+Math.sin(c),vx:Math.cos(c)*d+u*.5,vz:Math.sin(c)*d+h*.5,vy:K(.2,1),dr:2,L:K(.6,1.1),s0:.7,s1:K(1.8,3),f0:25,f1:35,h:0,r:.62,g:.58,b:.52,a:.4,rot:K(0,6)})}e.p>12&&this.spk.burst(e.x,e.y+.1,e.z,i(18),7,3,e.y,u,h,.5)}if(e.t==="sbreak"){let f=mn.kalkan;for(let c=0;c<i(e.q?8:34);c++){let d=K(0,6.28),p=K(3,10);this.spk.add(e.x+Math.cos(d)*1.5,e.y+K(.2,1.6),e.z+Math.sin(d)*1.5,u*1.4+Math.cos(d)*p,K(1,6),h*1.4+Math.sin(d)*p,K(.3,.7),e.y,.05,.9,f)}}if(e.t==="fall"&&xt.theme==="sahil")for(let f=0;f<i(24);f++)this.part(e.x+K(-2,2),-2,e.z+K(-2,2),K(-3,3),K(6,17),K(-3,3),K(.7,1.2),1,3,.5,.55,.6,.35,2,{gr:20});if(e.t==="boom"){let f=e.vx||0,c=e.vz||0;if(this.blast(e.x,e.y,e.z,a,8.2,{vx:f,vz:c,sp:60,sm:7,ph:r?r.h:0}),n){this.chunks(e.c,e.x,e.y+.2,e.z,26,10,a,f*.45,c*.45),n.wk={t:0,x:0,y:0,z:0,vx:f*.42,vy:K(7.5,9.5),vz:c*.42,rx:0,ry:0,rz:0,wx:K(2.5,4.5)*(Math.random()<.5?1:-1),wy:K(-1.6,1.6),wz:K(-3,3)};for(let d=0;d<6;d++)n.dm.uI.value[d].w<.2&&n.dm.uI.value[d].set(K(-1,1)*n.G.wd,K(.45,1),K(n.G.zb,n.G.zf),K(.18,.32));n.dm.uD.value=1;for(let d=0;d<(this.std?3:1);d++){let p=K(0,6.28);this.deb.add(e.x,e.y,e.z,f*.6+Math.cos(p)*7,K(5,11),c*.6+Math.sin(p)*7,1,n.col,a,4.5,{m:n.wm,r:n.G.wr})}}}else if(e.t==="burst"){let f=(e.y||0)-(e.k==="mayin"?.5:.9);if(e.k==="atis"){this.spk.burst(e.x,e.y,e.z,i(16),10,7,f,0,0,.4),o.add({x:e.x,y:e.y,z:e.z,vy:1,L:.4,s0:.8,s1:2.4,f0:3,f1:30,h:1.1,r:.4,g:.38,b:.36,a:.9});for(let c=0;c<2;c++)o.add({x:e.x+K(-.3,.3),y:e.y,z:e.z+K(-.3,.3),vy:K(.6,1.6),L:K(.6,1),s0:.8,s1:2.6,f0:22,f1:35,h:0,r:.4,g:.38,b:.36,a:.5,rot:K(0,6)});this.flash(e.x,e.y+.5,e.z,50,.16,"#ffb468")}else{this.blast(e.x,e.y,e.z,f,e.k==="varil"?7.4:e.k==="mayin"?6.2:5.4,{sp:e.k==="varil"?46:34,sm:e.k==="varil"?6:3});let c=mn[e.k];if(c)this.flash(e.x,e.y+1.2,e.z,120,.22,Di[e.k].col),this.part(e.x,e.y,e.z,0,0,0,.16,4,8,c.r*1.3+.3,c.g*1.3+.3,c.b*1.3+.3,0,0);else{let d=gn("#8c2a16");for(let p=0;p<i(7);p++)this.deb.add(e.x,e.y+.3,e.z,K(-9,9),K(5,11),K(-9,9),K(.3,.6),d,f,4)}}}else if(e.t==="hit"){if(n&&r){let f=K(0,6.28);e.p>.6&&this.dent(e.c,e.x+Math.cos(f)*2,e.y,e.z+Math.sin(f)*2,.07+.09*Math.min(1.6,e.p)),this.chunks(e.c,e.x,e.y,e.z,e.p>1.1?9:4,6,a,u,h)}}else if(e.t==="wave"){this.wv.push({c:e.c,r:1});for(let f=0;f<i(16);f++){let c=f/16*6.28;o.add({gy:e.y,x:e.x,y:e.y+.4,z:e.z,vx:Math.cos(c)*32+u,vz:Math.sin(c)*32+h,vy:.5,dr:2.6,L:K(.6,.9),s0:1,s1:4,f0:25,f1:35,h:0,r:.66,g:.6,b:.74,a:.4,rot:K(0,6)})}this.flash(e.x,e.y+1.4,e.z,150,.4,Di.dalga.col)}else if(e.t==="scrape"){let f=e.p;if(this.spk.burst(e.x,e.y,e.z,Math.min(i(34),3+f*1.5|0),3+f*.35,2+f*.22,a,u,h,.55),f>4&&(this.dent(e.c,e.x,e.y,e.z,Math.min(.2,f*.0105)),e.o>=0&&this.dent(e.o,e.x,e.y,e.z,Math.min(.2,f*.0105))),f>8){this.chunks(e.c,e.x,e.y+.1,e.z,Math.min(12,f*.45),3+f*.16,a,u*.8,h*.8);for(let c=0;c<i(3);c++)o.add({x:e.x,y:e.y,z:e.z,vx:u*.5+K(-1,1),vz:h*.5+K(-1,1),vy:K(.5,1.5),dr:1.5,L:K(.6,1.1),s0:.6,s1:K(1.8,3),f0:24,f1:35,h:0,r:.55,g:.53,b:.5,a:.4,rot:K(0,6)})}f>15&&this.flash(e.x,e.y+.4,e.z,34,.1,"#ffd9a0")}else if(e.t==="spark")this.spk.burst(e.x,e.y,e.z,i(12),9,7,(e.y||0)-.8,0,0,.4);else if(e.t==="pick"){let f=mn[e.k];for(let c=0;c<i(16);c++){let d=c/16*6.28;this.spk.add(e.x,e.y,e.z,u*1.3+Math.cos(d)*5,K(.5,5),h*1.3+Math.sin(d)*5,K(.25,.5),e.y-1.4,.035,.9,f)}this.part(e.x,e.y,e.z,u,0,h,.2,1.2,3,f.r*.5,f.g*.5,f.b*.5,0,0)}else if(e.t==="block")this.ring(e.x,e.y+.5,e.z,5,.3,Di.kalkan.col);else if(e.t==="spawn"){if(n){n.wk=null;for(let f of n.dm.uI.value)f.w=0;n.dm.uB.value=0,n.dm.uD.value=0}for(let f=0;f<i(7);f++){let c=f/7*6.28;o.add({gy:e.y,x:e.x,y:e.y+.3,z:e.z,vx:Math.cos(c)*7,vz:Math.sin(c)*7,vy:.4,dr:3,L:.7,s0:.8,s1:2.6,f0:26,f1:35,h:0,r:.8,g:.8,b:.8,a:.32,rot:K(0,6)})}}else if(e.t==="use"&&(e.k==="atis"||e.k==="gudum")&&r){let f=e.b?-1:1,c=e.k==="atis"?2.7:2.9,d=e.x+Math.sin(r.h)*c*f,p=e.z+Math.cos(r.h)*c*f,x=e.y+.75,g=r.v;o.add({x:d,y:x,z:p,vx:Math.sin(r.h)*g,vz:Math.cos(r.h)*g,L:e.k==="atis"?.16:.3,s0:.5,s1:e.k==="atis"?1.3:2,f0:1,f1:13,h:1.4,r:.2,g:.19,b:.18,a:.95,rot:K(0,6)});for(let m=0;m<i(e.k==="atis"?2:5);m++)o.add({gy:e.y,x:d,y:x,z:p,vx:Math.sin(r.h)*g*.75+K(-1.5,1.5),vz:Math.cos(r.h)*g*.75+K(-1.5,1.5),vy:K(.2,1.2),dr:1.4,L:K(.35,.75),s0:.4,s1:K(1.1,1.9),f0:24,f1:35,h:0,r:.6,g:.59,b:.58,a:.35,rot:K(0,6)});this.spk.burst(d,x,p,i(9),6,3,e.y,Math.sin(r.h)*g,Math.cos(r.h)*g,.22),this.flash(d,x+.3,p,60,.12,"#ffbf78")}else if(e.t==="use"&&e.k==="tamir")for(let f=0;f<16;f++)this.part(e.x+K(-1.3,1.3),e.y+K(0,1),e.z+K(-1.6,1.6),0,K(4,9),0,.6,.6,.1,1.2,1.5,2,0,0);else if(e.t==="fin"){let f=Bt(0);for(let c=0;c<50;c++){let d=gn(wi[c%10]);this.part(f.x+K(-9,9)*f.tz,f.y+8,f.z+K(-9,9)*-f.tx,K(-4,4),K(2,7),K(-4,4),K(1.4,2.6),.22,.2,d.r*.7,d.g*.7,d.b*.7,.9,2,{gr:6,dr:1.2})}}}}arc(t,e,i,n,r=1){let a=this.bl[this.bi=((this.bi||0)+1)%this.bl.length],o=a.m.geometry.attributes.position,l=o.array,u=e[0]-t[0],h=e[1]-t[1],f=e[2]-t[2],c=Math.hypot(u,h,f)||1,d=K(0,3.14),p=Math.abs(h)>c*.6,x=0,g=0,m=0,v=[];for(let _=0;_<15;_++){let M=_/14,E=Math.sin(M*Math.PI)*.75+.25*(1-M);_===0||_===14?x=g=m=0:(x=x*.55+K(-1,1)*c*.05*r*E,m=m*.55+K(-1,1)*c*.05*r*E,g=p?0:g*.55+K(-1,1)*c*.05*r*E);let A=t[0]+u*M+x,b=t[1]+h*M+g,S=t[2]+f*M+m;v.push([A,b,S]);for(let R of[0,1]){let y=(_*2+R)*3,w=(R?1:-1)*i*(1.15-M*.65);l[y]=A+(p?Math.cos(d)*w:0),l[y+1]=b+(p?0:w),l[y+2]=S+(p?Math.sin(d)*w:0)}}return o.needsUpdate=!0,a.l=n,a.m.visible=!0,v}bolt(t,e,i,n,r){let a=[t,e+.05,i];if(r){this.arc([t+K(-1.5,1.5),e+n,i+K(-1.5,1.5)],a,.06,.1,1.3),this.spk.burst(t,e+.1,i,3,5,4,e,0,0,.35);return}let o=[t+K(-.12,.12)*n,e+n,i+K(-.12,.12)*n],l=n>20?.27:.1,u=this.arc(o,a,l,.3);for(let h=0;h<(n>20?5:2);h++){let f=u[3+(Math.random()*8|0)],c=n*K(.1,.24);this.arc(f,[f[0]+K(-c,c),Math.max(e+.3,f[1]-n*K(.12,.3)),f[2]+K(-c,c)],l*.45,.18,1.2)}if(this.std)for(let h=2;h<14;h+=3){let f=u[h];this.part(f[0],f[1],f[2],0,0,0,.26,n*.16,n*.1,.09,.19,.36,0,0)}if(this.part(t,e+.5,i,0,0,0,.12,3,5,.7,1.3,2.4,0,0),this.flash(t,e+3,i,n>20?420:90,.3,"#8fc4ff"),n>20){this.sc.add(t,e,i,4);for(let h=0;h<22;h++){let f=K(0,6.28),c=K(3,11);this.spk.add(t,e+.2,i,Math.cos(f)*c,K(2,9),Math.sin(f)*c,K(.25,.7),e,.04,1.2,mn.simsek)}for(let h=0;h<(this.std?5:2);h++)this.flip.add({gy:e,x:t+K(-.5,.5),y:e+.4,z:i+K(-.5,.5),vx:K(-2,2),vz:K(-2,2),vy:K(.6,2),dr:1.5,L:K(.8,1.4),s0:.8,s1:K(2.5,4),f0:23,f1:35,h:0,r:.4,g:.42,b:.46,a:.4,rot:K(0,6)})}}skid(t,e,i,n,r,a,o){let l=t*2+e,u=this.skL[l],h=.13,f=[i[0]-o*h,n,i[2]+a*h,i[0]+o*h,n,i[2]-a*h];if(r<=0){this.skL[l]=null;return}if(!(u&&Math.hypot(u.a[0]-f[0],u.a[2]-f[2])<.7)){if(u&&Math.hypot(u.a[0]-f[0],u.a[2]-f[2])<6){let c=this.skI=(this.skI+1)%this.skN,d=this.sk.geometry.attributes.position,p=this.sk.geometry.attributes.al;d.array.set(u.a,c*12),d.array.set(f,c*12+6),p.array.set([u.l,u.l,r,r],c*4),this.skD=1}this.skL[l]={a:f,l:r}}}update(t,e){this.S=t,this.time+=e;for(let l of this.wm)l[0].count=l[1].count=0;for(let l of this.pl)(l.t>0||l.l.intensity>0)&&(l.t=Math.max(0,l.t-e),l.l.intensity=l.p*(l.t/l.L)**2);this.world.tick(this.time),this.lines.material.uniforms.t.value=this.time;let i=this.sp,n=this.o,r=this.w,a=this.time;i.begin();for(let l of this.world.lamps)i.add(l[0],l[1],l[2],l[3]||1.7,.9*this.th.lamp,.68*this.th.lamp,.4*this.th.lamp,0,0);{let l=(Math.sin(a*3)*.5+.5)**2;for(let u of this.world.reds)i.add(u[0],u[1],u[2],1.3,1.5*l,.09*l,.05*l,0,0)}if(e>0)for(let l of _s)Math.random()<.016*e*60&&this.flip.add({x:l[0],y:l[1],z:l[2],vx:K(2,4),vy:K(3.5,5.5),vz:K(-1,1),L:K(6,9),s0:6,s1:28,f0:18,f1:35,h:0,r:.7,g:.7,b:.69,a:.5,rot:K(-1,1)});t.hz.forEach(l=>{l.k==="alev"&&(l.on?(i.add(l.x,l.y+1,l.z,4,.22,.08,.015,0,0),e>0&&Math.random()<e*(this.std?34:14)&&this.flip.add({x:l.x+K(-.6,.6),y:l.y+.5,z:l.z+K(-.6,.6),vy:K(8,12),L:K(.45,.75),s0:1.6,s1:K(3.4,4.6),f0:3,f1:27,h:1.35,r:.2,g:.18,b:.17,a:.95,rot:K(-.7,.7)})):i.add(l.x,l.y+.4,l.z,2.6,.7,.22,.03,0,0))}),this.world.barrels.forEach((l,u)=>{l.visible=!t.solids[u].off});{let l=this.pd,u=0,h=0;t.pads.forEach((f,c)=>{let d=mn[f.type];if((f.yer===void 0?f.yer=Math.abs(f.y-Bt(f.s,0).y)<2.4:f.yer)&&h<60&&(n.position.set(f.x,f.y+.05,f.z),n.rotation.set(0,0,0),n.scale.setScalar(1),n.updateMatrix(),l.taban.setMatrixAt(h,n.matrix),l.isik.setMatrixAt(h,n.matrix),l.isik.setColorAt(h++,this.tc.copy(d).multiplyScalar(f.cd>0?.12:1.3))),f.cd>0||u>=60)return;let x=f.y+1.3+Math.sin(a*2.1+c)*.09;n.position.set(f.x,x,f.z),n.rotation.set(0,a*1.5+c,0),n.scale.setScalar(1),n.updateMatrix(),l.halka.setMatrixAt(u,n.matrix),l.ic.setMatrixAt(u,n.matrix),l.ic.setColorAt(u++,this.tc.copy(d).multiplyScalar(1.15)),i.add(f.x,x,f.z,1.32,d.r*.95+.18,d.g*.95+.18,d.b*.95+.18,.55,8+$s.indexOf(f.type)),i.add(f.x,x,f.z,2.3,d.r*.12,d.g*.12,d.b*.12,0,0)});for(let f in l){let c=l[f];c.count=f==="halka"||f==="ic"?u:h,c.visible=c.count>0,c.instanceMatrix.needsUpdate=!0,(f==="ic"||f==="isik")&&(c.instanceColor.needsUpdate=!0)}}let o={};{let l=t.cars.map((u,h)=>{let f=1e9;for(let c of this.views){let d=c.cam.position;f=Math.min(f,(d.x-u.x)**2+(d.z-u.z)**2)}return[f,h]}).sort((u,h)=>u[0]-h[0]);for(let u=0;u<Math.min(l.length,this.q==="yuksek"?6:this.views.length>1?4:3);u++)l[u][0]<3600&&(o[l[u][1]]=1)}e>0&&this.fl.begin(a),t.cars.forEach((l,u)=>{let h=this.cars[u];if(!h)return;let f=l.dead>0,c=f&&h.wk,d=!!c||!f&&!(l.ghost>0&&Math.floor(a*14)%2);h.g.visible=d;let p=h.G,x=l.air?l.ry:l.y,g=Math.max(0,l.y-x),m=Math.sin(l.h),v=Math.cos(l.h);e>0&&(h.ax+=((l.v-h.pv)/e-h.ax)*Math.min(1,e*7),h.pv=l.v);let _=Math.max(-.035,Math.min(.05,-h.ax*.0011));n.position.set(l.x,l.y,l.z),n.rotation.set(l.pitch,l.h,0),n.scale.setScalar(1),n.updateMatrix();let M=this.bm=(this.bm||new de).copy(n.matrix);if(c){c.t+=e,c.vy-=18*e,c.x+=c.vx*e,c.y+=c.vy*e,c.z+=c.vz*e,c.rx+=c.wx*e,c.ry+=c.wy*e,c.rz+=c.wz*e;let C=.25+.5*Math.abs(Math.sin(c.rz))+.35*(1-Math.abs(Math.cos(c.rz)))+.3*Math.abs(Math.sin(c.rx));c.y<C-.2&&c.vy<0&&(c.y=C-.2,c.vy<-3&&(this.spk.burst(l.x+c.x,l.ry+.1,l.z+c.z,this.std?26:9,8,5,l.ry,c.vx,c.vz,.7),this.chunks(u,l.x+c.x,l.ry+.4,l.z+c.z,5,6,l.ry,c.vx*.6,c.vz*.6)),c.vy*=-.3,c.vx*=.62,c.vz*=.62,c.wx*=.5,c.wy*=.6,c.wz*=.5),h.g.position.set(l.x+c.x,l.ry+c.y,l.z+c.z),h.g.rotation.set(c.rx,l.h+c.ry,c.rz),h.dm.uB.value=Math.min(1,c.t*2.4),h.dm.uD.value=1,e>0&&Math.random()<e*(this.std?26:10)&&this.flip.add({gy:l.ry,x:l.x+c.x+K(-.7,.7),y:l.ry+c.y+.6,z:l.z+c.z+K(-.9,.9),vx:c.vx*.4,vz:c.vz*.4,vy:K(2,4.5),L:K(.7,1.3),s0:1.5,s1:K(3.4,5),f0:4,f1:34,h:1.25,r:.085,g:.08,b:.077,a:.92,rot:K(-.8,.8)})}else{h.g.position.set(l.x,l.y+(l.sus||0)*.55,l.z),h.g.rotation.set(l.pitch+_,l.h,-l.roll);let C=1-l.hp/Qe[l.car].hp;h.dm.uD.value+=(Math.max(0,C*1.05-.1)-h.dm.uD.value)*Math.min(1,e*4+.001),h.dm.uB.value=Math.max(0,C-.72)*.9}h.heal=Math.max(0,h.heal-e*1.4),h.paint.u.uH.value=h.heal>0?1:0,h.paint.u.uT.value=1-h.heal,h.blk=Math.max(0,(h.blk||0)-e*3.5),h.sh.uniforms.a.value=this.std?.85:.5,h.sh.uniforms.h.value=h.blk,h.sh.uniforms.t.value=a%100,h.spin+=l.v*e/p.wr;{let C=h.lv[0].userData.sw;C&&(C.rotation.z+=(l.in.st*1.7-C.rotation.z)*Math.min(1,e*12))}if(h.tl.color.setRGB(1,.03,.025).multiplyScalar(c?.05:l.in.b?5.5:.9),h.S.visible=l.shield>0,h.S.visible){let C=1+h.blk*.14;h.S.scale.set(1.6*C,p.top*.95*C,p.len*.58*C)}let E=d&&!c?1:0,A=l.air?0:l.pitch,b=E/(1+g*.16);n.position.set(l.x,x+.035,l.z),n.rotation.set(A,l.h,0),n.scale.set(3.5*b,1,p.len*1.36*b),n.updateMatrix(),this.dSh.setMatrixAt(u,n.matrix);let S=l.nitro>0||l.bo?h.nit:l.shock>0?mn.simsek:l.shield>0?mn.kalkan:null,R=S||h.neon||tx;n.scale.set(4.6*E,1,7*E),n.updateMatrix(),this.dUG.setMatrixAt(u,n.matrix),this.dUG.setColorAt(u,this.tc.copy(R).multiplyScalar((S?.17:.2)*(xt.theme==="sahil"?.6:1)/(1+g*.35)));let y=o[u]?1:0;if(n.scale.set(12*E*y,1,20*E*y*(l.air?.6:1)),n.position.x+=m*11.8,n.position.z+=v*11.8,n.position.y-=Math.sin(A)*11.8-.02,n.rotation.y=l.h+Math.PI,n.rotation.x=-A,n.updateMatrix(),this.dHL.setMatrixAt(u,xt.theme==="sahil"?this.ze:n.matrix),h.wi.length=0,d){let C=1e9;for(let L of this.views){let P=L.cam.position;C=Math.min(C,(P.x-l.x)**2+(P.z-l.z)**2)}let T=this.wm[h.wm][C<(this.views.length>2?120:380)?0:1];h.g.updateMatrix();for(let L=0;L<4;L++){if(c&&L!==1)continue;let P=L<2,N=L%2?1:-1,I=P?p.wr:p.wrr;r.position.set(N*p.tr[P?0:1],I-(l.air?.09:0),p.wb[P?0:1]),r.rotation.order="YXZ",r.rotation.set(N>0?h.spin%6.283:-h.spin%6.283,(P?-(l.air?0:Math.atan2(l.vl||0,Math.max(7,Math.abs(l.v)))*.85)-l.in.st*(.46-.3*Math.min(1,Math.abs(l.v)/55)):0)+(N>0?0:Math.PI),0),r.scale.setScalar(I),r.updateMatrix(),this.mm.multiplyMatrices(c?h.g.matrix:M,r.matrix),T.count<64&&(T.setMatrixAt(T.count,this.mm),h.wi.push(T,T.count++))}}if(!d||c)return;let w=(C,T,L)=>[l.x-v*C+m*L,l.y+T-L*Math.sin(l.pitch),l.z+m*C+v*L];for(let C of[1,-1]){let T=w(C*p.tl[0],p.tl[1],p.zb-.05);l.in.b&&i.add(T[0],T[1],T[2],.75,.62,.03,.02,0,0),xt.theme!=="sahil"&&(T=w(C*p.hl[0],p.hl[1],p.hl[2]+.04),i.add(T[0],T[1],T[2],.62,.34,.36,.36,0,0))}if(h.num&&i.add(l.x,l.y+p.top+1.45,l.z,1,h.col.r*1.2+.12,h.col.g*1.2+.12,h.col.b*1.2+.12,.9,15+h.num,0,-2-u),l.lock>=0&&t.cars[l.lock]&&!(l.dead>0)){let C=t.cars[l.lock],T=Math.min(1,l.lockT/.5),L=3.2+(1-T)*4;i.add(C.x,C.y+.8,C.z,L,2.4,T<1?1.6:.25,T<1?.5:.15,0,T<1?5:6,T<1?a*3:0,u)}if(e>0){let C=e*60;if(l.nitro>0||l.bo)for(let P of p.exc?[0]:[1,-1]){let N=h.nit,I=l.nitro>0?1.35:1,F=w(P*p.ex[0],p.ex[1],Math.min(p.ex[2],p.zb+.14)-.03),z=(1.7+Math.sin(a*47+u+P)*.2)*I;this.fl.add(F[0],F[1],F[2],F[0]-m*z,F[1]+.16,F[2]-v*z,.18*I,N,u*3.1+P),i.add(F[0]-m*.12,F[1],F[2]-v*.12,.34*I,1.1+N.r*.5,1.1+N.g*.5,1.2+N.b*.5,0,0),i.add(F[0]-m*.3,F[1],F[2]-v*.3,1.1*I,N.r*.24,N.g*.24,N.b*.24,0,0),Math.random()<.25*C&&this.spk.add(F[0],F[1],F[2],m*l.v*.55+K(-1.5,1.5),K(-.3,1.2),v*l.v*.55+K(-1.5,1.5),K(.15,.35),l.y,.025,.8,N)}let T=!l.air&&(l.drift>.3?Math.min(1,Math.abs(l.vl||0)/9):l.in.b&&l.v>24?.28:Math.abs(l.vl||0)>4.2?.3:0);for(let P of[0,1]){let N=w((P?1:-1)*p.tr[1],.2,p.wb[1]);if(this.skid(u,P,N,l.y+.028,T*.7,m,v),T>.12&&Math.random()<(this.std?.36:.18)*C*Math.min(1,T+.25)){let I=xt.theme==="sanayi"?.72:.86;this.flip.add({gy:l.y,x:N[0],y:N[1]+.1,z:N[2],vx:m*l.v*.3+K(-1,1),vz:v*l.v*.3+K(-1,1),vy:K(.5,1.7),dr:1.1,L:K(.8,1.7),s0:.6,s1:K(2.2,3.9),f0:24,f1:35,h:0,r:I,g:I*.99,b:I*.97,a:.3*T+.03,rot:K(0,6),vr:K(-.6,.6)})}}if(l.shock>0){if(Math.random()<.22*C){let P=w(K(-1,1),K(.2,p.top),K(p.zb,p.zf)),N=w(K(-1,1),K(.1,p.top),K(p.zb,p.zf));this.arc(P,N,.05,.08,.5)}if(Math.random()<.6*C){let P=w(K(-1,1),K(.3,1.2),K(-2,2));this.spk.add(P[0],P[1],P[2],m*l.v*.8+K(-4,4),K(0,4),v*l.v*.8+K(-4,4),K(.12,.3),l.y,.03,1.1,mn.simsek)}}let L=l.hp/Qe[l.car].hp;if(L<.45&&Math.random()<(this.std?.3:.14)*C*(1.2-L)){let P=w(K(-.3,.3),p.hood[1]-.2,p.wb[0]),N=L<.2;this.flip.add({x:P[0],y:P[1],z:P[2],vx:m*l.v*.62,vz:v*l.v*.62,vy:K(1,2.4),L:K(.6,1.1),s0:N?.7:.5,s1:K(1.8,3),f0:N?5:21,f1:35,h:N?1.2:0,r:.15,g:.145,b:.14,a:N?.9:.5,dr:.8,rot:K(-1,1)})}}}),e>0&&(this.fl.end(),this.flip.update(e),this.spk.update(e),this.deb.update(e,(l,u)=>{let h=this.wm[l][1];h.count<64&&h.setMatrixAt(h.count++,u)}));for(let l of this.wm)for(let u of l)u.visible=u.count>0,u.count&&(u.instanceMatrix.needsUpdate=!0);for(let l of[this.dSh,this.dUG,this.dHL])l.count=t.cars.length,l.visible=l.count>0,l.instanceMatrix.needsUpdate=!0;this.skD&&(this.skD=0,this.sk.geometry.attributes.position.needsUpdate=this.sk.geometry.attributes.al.needsUpdate=!0);for(let l of this.bl)l.l>0&&(l.l-=e,l.m.visible=l.l>0&&Math.random()<.8);this.wv=this.wv.filter(l=>{let u=t.cars[l.c];return l.r+=44*e,l.r<18&&u}),this.wave.forEach((l,u)=>{let h=this.wv[u];if(l.visible=!!h,h){let c=t.cars[h.c];l.position.set(c.x,c.y+.3,c.z),l.scale.set(h.r,h.r*.42,h.r),l.material.uniforms.a.value=.22*(1-h.r/19)}let f=this.sw[u];if(f.visible=!!h,h){let c=t.cars[h.c];f.position.set(c.x,c.ry+.12,c.z),f.rotation.set(c.air?0:c.pitch,c.h,0,"YXZ"),f.scale.setScalar(h.r),f.material.uniforms.a.value=1.5*(1-h.r/19),f.material.uniforms.t.value=a%50}}),this.dUG.instanceColor&&(this.dUG.instanceColor.needsUpdate=!0);{let l=0,u={};for(let h of t.shots){let f=mn[h.k],c=this.lp[h.id]||[h.x,h.y,h.z],d=h.x-c[0],p=h.y-c[1],x=h.z-c[2],g=Math.hypot(d,p,x);if(u[h.id]=[h.x,h.y,h.z],h.k==="gudum"){let m=this.ms[l++];m&&(m.visible=!0,m.position.set(h.x,h.y,h.z),g>.05&&m.rotation.set(-Math.atan2(p,Math.hypot(d,x)),Math.atan2(d,x),a*5));let v=g>.05?d/g:0,_=g>.05?x/g:0;if(i.add(h.x-v*.75,h.y,h.z-_*.75,1.5,1.9,1.05,.4,0,0),i.add(h.x-v*.7,h.y,h.z-_*.7,.55,3.4,2.8,1.9,0,0),e>0)for(let M=0;M<(this.std?2:1);M++){let E=M/2;this.flip.add({x:h.x-d*E-v,y:h.y-p*E+K(-.06,.06),z:h.z-x*E-_,vx:K(-.5,.5),vy:K(.1,.7),vz:K(-.5,.5),L:K(.55,.95),s0:.4,s1:K(1.3,2),f0:M?22:7,f1:35,h:M?0:.9,r:.62,g:.61,b:.6,a:.42,rot:K(0,6)})}}else if(i.add(h.x,h.y,h.z,1.1,f.r*1.5,f.g*1.5,f.b*1.3,0,0),e>0&&g>.1)for(let m=0;m<2;m++)this.spk.add(h.x-d*m*.5,h.y,h.z-x*m*.5,d/e*.25,K(-.4,.6),x/e*.25,.12,h.y-2,.07,1.5)}for(this.lp=u;l<this.ms.length;l++)this.ms[l].visible=!1}this.mi.forEach((l,u)=>{let h=t.mines[u];if(l.visible=!!h,!h)return;l.position.set(h.x,h.y+.1,h.z);let f=mn.mayin,c=Math.sin(a*9+h.x)>.1?1:.12;i.add(h.x,h.y+.42,h.z,.7*c+.2,2.6*c,.22*c,.16*c,0,0),i.add(h.x,h.y+.2,h.z,2.6,.26*c,.03*c,.03*c,0,0),i.add(h.x,h.y+1.7,h.z,.95,f.r*.8,f.g*.8,f.b*.8,.35,8+$s.indexOf("mayin"))}),this.domes.forEach((l,u)=>{let h=t.domes[u];if(l.visible=!!h&&!(h.arm>0),h&&h.arm>0&&i.add(h.x,h.y+.5,h.z,9*(1+h.arm),.3,.9,2,0,1),l.visible){if(l.position.set(h.x,h.y,h.z),l.scale.set(4.6,5.2,4.6),e>0&&Math.random()<e*5){let f=K(0,6.28),c=K(.6,3.9);this.bolt(h.x+Math.cos(f)*c,h.y,h.z+Math.sin(f)*c,K(5,9),1)}i.add(h.x,h.y+.4,h.z,8,.03,.12,.3,0,0)}}),this.domeM.uniforms.a.value=.2+.1*Math.sin(a*17)*Math.sin(a*41);for(let l of this.P){if(l.l-=e,l.l<=0)continue;if(l.vy-=l.gr*e,l.dr){let c=Math.exp(-l.dr*e);l.vx*=c,l.vy*=c,l.vz*=c}l.x+=l.vx*e,l.y+=l.vy*e,l.z+=l.vz*e;let u=1-l.l/l.L,h=1-u*u,f=l.k===2&&l.a>0&&l.r<1?l.a*h*1.05:h;i.add(l.x,l.y,l.z,Q9(l.s0,l.s1,u),l.r*f,l.g*f,l.b*f,l.a*h,l.k,l.rot)}this.P=this.P.filter(l=>l.l>0),this.rings=this.rings.filter(l=>{if(l.l-=e,l.l<=0)return l.m.visible=!1,!1;let u=1-l.l/l.L,h=1-Math.pow(1-u,3);return l.m.scale.set(l.r*h,8*(1-u)+1,l.r*h),l.m.material.uniforms.a.value=(1-u)*2,!0}),i.end()}drawViews(t,e){let i=this.r;i.setScissorTest(!0);for(let n of this.views){let r=Math.round(n.rect[0]*t),a=Math.round(n.rect[1]*e),o=Math.round(n.rect[2]*t),l=Math.round(n.rect[3]*e),u=i.getRenderTarget();if(u?(u.viewport.set(r,a,o,l),u.scissor.set(r,a,o,l),u.scissorTest=!0,i.setRenderTarget(u)):(i.setViewport(r,a,o,l),i.setScissor(r,a,o,l)),n.cam.aspect!==o/l&&(n.cam.aspect=o/l),n.cam.updateProjectionMatrix(),this.world.sky.position.copy(n.cam.position),this.std){let p=this.views.length<=(this.q==="yuksek"?2:1);this.sun.castShadow!==p&&(this.sun.castShadow=p);let x=new W(0,0,-1).applyQuaternion(n.cam.quaternion);x.y=0,x.normalize().multiplyScalar(this.shK*.62);let g=2*this.shK/this.sun.shadow.mapSize.x,m=this.sun.target.position;m.copy(n.cam.position).add(x),m.x=Math.round(m.x/g/8)*g*8,m.y=Math.round(m.y*2)/2,m.z=Math.round(m.z/g/8)*g*8,this.sun.position.copy(m).addScaledVector(this.sd,210),this.sun.target.updateMatrixWorld()}for(let p of this.cars)for(let x of p.lv)for(let g of x.children)g.name==="glass"&&(g.visible=!(n.mode===3&&this.cars[n.own]===p));let h=n.own!==void 0&&this.cars[n.own],f=h&&n.mode===4&&h.g.visible;f&&this.hideCars([n.own],!0);let c=this.views.length>2?8:this.q==="yuksek"?15:10;for(let p of this.cars)p.lod.levels[1].distance=this.q==="dusuk"?h===p&&this.views.length===1?14:7:c;this.sp.m.material.uniforms.me.value=n.own===void 0?-1:n.own,this.lines.visible=(n.sp||0)>.02,this.lines.material.uniforms.a.value=n.sp||0,this.lines.material.uniforms.c.value.set(n.spc||"#ffffff"),this.sp.m.material.uniformsNeedUpdate=!0,i.clear();let d=[];if(n.own!==void 0&&!(n.mode>1)&&!n.back){let p=n.cam.position,x=this.cars[n.own].g,g=n.camH||0,m=Math.sin(g),v=Math.cos(g);this.cars.forEach((_,M)=>{if(M===n.own||!_.g.visible)return;let E=_.g.position.x-p.x,A=_.g.position.z-p.z,b=E*m+A*v,S=Math.abs(-E*v+A*m);b>-4&&b<4.3&&S<2.1&&d.push(M)}),d.length&&this.hideCars(d,!0)}{let p=this.q==="orta"&&this.views.length===1;i.shadowMap.autoUpdate=!p,p&&(this.sf=(this.sf||0)+1)%2&&(i.shadowMap.needsUpdate=!0)}i.render(this.s,n.cam),d.length&&this.hideCars(d,!1),f&&this.hideCars([n.own],!1),u&&(u.scissorTest=!1,u.viewport.set(0,0,t,e),u.scissor.set(0,0,t,e))}i.setScissorTest(!1),i.getRenderTarget()||i.setViewport(0,0,t,e)}hideCars(t,e){let i=this.zero||(this.zero=new de().makeScale(0,0,0)),n=this.sv=this.sv||{};for(let r of t){let a=this.cars[r];a.g.visible=!e;for(let o=0;o<a.wi.length;o+=2){let l=a.wi[o],u=a.wi[o+1],h=r*8+o;e?(n[h]=n[h]||new de,l.getMatrixAt(u,n[h]),l.setMatrixAt(u,i)):l.setMatrixAt(u,n[h]),l.instanceMatrix.needsUpdate=!0}}}draw(t){if(this.views=t,this.cmp){this.r.info.autoReset=!1,this.r.info.reset();let e=this.fin.u,i=t.length===1&&t[0].sp||0;e.b.value=Math.min(1,i*.9),e.vg.value=t.length===1?1:0,e.tm.value=this.time%1,this.cmp.render()}else this.drawViews(this.W,this.H)}},em=["Yak\u0131n takip","Uzak takip","Kaput","\u0130\xE7eriden","Tampon"],Rc=class{constructor(){this.cam=new bi(60,1.7,.3,2600),this.h=null,this.sh=0,this.look=new W,this.dip=0,this.dv=0,this.n=0,this.e=new tn(0,0,0,"YXZ"),this.pp=new W,this.lk=0}kick(t){this.sh=Math.min(1.2,this.sh+t)}land(t){this.dv-=Math.min(9,t*.45),t>11&&this.kick(Math.min(.5,(t-9)*.045))}update(t,e,i={}){let n=i.mode|0,r=Math.atan2(t.vl||0,Math.max(10,Math.abs(t.v)));(this.h===null||i.snap)&&(this.h=t.h,this.y=t.y,this.v=t.v,this.sd=0,this.nz=0,this.ph=t.h,this.yr=0);let a=t.h-r*.35-this.h;a=Math.atan2(Math.sin(a),Math.cos(a)),this.h+=a*(1-Math.exp(-e*(t.drift>.3?4.6:7)));let o=t.h-this.ph;o=Math.atan2(Math.sin(o),Math.cos(o)),this.ph=t.h,e>0&&(this.yr+=(o/e-this.yr)*(1-Math.exp(-e*3.6))),this.y+=(t.y-this.y)*(1-Math.exp(-e*(t.air?8:18))),this.v+=(t.v-this.v)*(1-Math.exp(-e*3.5)),this.sh*=Math.exp(-e*6);let l=t.nitro>0?1:t.bo?.6:0;this.nz+=(l-this.nz)*(1-Math.exp(-e*4)),this.dv+=(-120*this.dip-14*this.dv)*e,this.dip+=this.dv*e,this.n+=e*29;let u=Math.min(1.3,Math.max(0,this.v)/62),h=this.sh*this.sh*.42,f=x=>Math.sin(this.n*x)*Math.cos(this.n*x*.73+x)*h,c=i.geo,d=i.back?Math.PI:0,p;if(n<2||!c||t.dead>0){this.wr=(this.wr||0)+((t.dead>0?1:0)-(this.wr||0))*(1-Math.exp(-e*3));let x=n===1,g=c?Math.max(0,c.top-1.35)*.55:0,m=(x?7.9:5.5)+u*.55+this.nz*.45+g*1.6+this.wr*3.2+(c?Math.max(0,-c.zb-2.3)*.8:0),v=(x?2.75:1.95)+g+(t.air?.25:0)+this.wr*1.1,_=this.h+d,M=Math.sin(_),E=Math.cos(_),A=d?0:Math.max(-1.6,Math.min(1.6,-this.yr*1.8));this.cam.position.set(t.x-M*m+f(1.3),this.y+v+this.dip*.4+f(1.7),t.z-E*m+f(1.1)),this.look.set(t.x+M*8-E*A,this.y+(x?.9:1)+this.dip*.2,t.z+E*8+M*A),this.cam.near!==.3&&(this.cam.near=.3),this.cam.up.set(0,1,0),this.cam.lookAt(this.look),h>.01&&this.cam.rotateZ(f(.9)*.05),p=56+u*9+this.nz*7+(i.wide?4:0)}else{let x=n===2?c.hood:n===3?c.eye:c.front;this.e.set(t.pitch*(n===3?.85:1),t.h,-(t.roll||0)*(n===3?.7:1)),this.pp.set(x[0],x[1]+(t.sus||0)*.4+this.dip*.08,d&&n===4?c.back[0]-.1:x[2]).applyEuler(this.e),this.cam.position.set(t.x+this.pp.x+f(1.3)*.4,t.y+this.pp.y+f(1.7)*.4,t.z+this.pp.z+f(1.1)*.4),this.lk+=((d?0:-this.yr*.22-r*.3)-this.lk)*(1-Math.exp(-e*7)),this.e.set(-t.pitch*(n===3?.85:1)-.035,t.h+Math.PI+d+this.lk,(t.roll||0)*(n===3?.6:.85)),this.cam.quaternion.setFromEuler(this.e);let g=n===3?.05:.12;this.cam.near!==g&&(this.cam.near=g),p=(n===3?66:62)+u*8+this.nz*7}this.cam.fov+=(p-this.cam.fov)*(i.snap?1:1-Math.exp(-e*4.5)),this.sp=Math.max(0,u-.9)*.7+this.nz*.7}};function im(s,t,e){if(e.c===t.n)e.t==="hit"?s.kick(.4*Math.min(1.6,e.p)):e.t==="boom"?s.kick(1.2):e.t==="land"?s.land(e.p):e.t==="scrape"&&e.p>7&&s.kick(Math.min(.35,e.p*.014));else if((e.t==="boom"||e.t==="burst"&&e.k!=="atis")&&e.x!==void 0){let i=Math.hypot(e.x-t.x,e.z-t.z);i<22&&s.kick(.75*(1-i/22))}}var Cc=class{constructor(t){let e=this.r=new Va({canvas:t,antialias:!0});e.setPixelRatio(Math.min(2,devicePixelRatio||1)),e.toneMapping=Fr,e.toneMappingExposure=.8,e.shadowMap.enabled=!0,e.shadowMap.type=ps,this.s=new Hn,this.s.background=new Lt("#15171a"),this.s.fog=new ga("#15171a",11,24);let i=Bu(e,Qs.sanayi,1024);this.s.environment=Ou(e,i,1).texture,this.s.environmentIntensity=.62;let n=new Pr("#fff1e0",2.6);n.position.set(4,7,3),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16}),n.shadow.bias=-6e-4,n.shadow.radius=5,this.s.add(n),this.cam=new bi(27,1.6,.1,60),this.hlm=new ti({color:"#eef3f8"}),this.tl=new ti({color:"#b3120f"}),this.a=.7,this.g=null;let r=new se(new Hs(26,48),new _i({color:"#2a2c2f",roughness:.42,metalness:.1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.s.add(r);let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,20,64,64,64);l.addColorStop(0,"#fff"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,128,128),this.ug=new se(new He(4,6.4),new ti({map:new un(a),blending:Si,transparent:!0,depthWrite:!1})),this.ug.rotation.x=-Math.PI/2,this.ug.position.y=.01}set(t){let e=yc(t.car),i=JSON.stringify(t)+e.has0;if(i===this.k)return;if(this.k=i,this.g){this.s.remove(this.g);for(let f of this.ms)f.dispose()}let n=Yu("yuksek",wi[t.col],t.kap),r=Ka("yuksek",null),a=e.has0?0:1,o=Ku(e,a,n,this.hlm,this.tl);this.ms=[n.paint,n.det,n.glass,r];let l=Hu[t.rim|0],u=l<0?e:yc(l);for(let f=0;f<4;f++){let c=new se(u.wh[a],r),d=f<2,p=f%2?1:-1,x=d?e.wr:e.wrr;c.rotation.order="YXZ",c.position.set(p*e.tr[d?0:1],x,e.wb[d?0:1]),c.scale.setScalar(x),c.rotation.y=(d?.3:0)+(p>0?0:Math.PI),c.castShadow=!0,o.add(c)}let h=Xa[t.neon|0][1];this.ug.visible=!!h,h&&this.ug.material.color.set(h==="oto"?wi[t.col]:h).multiplyScalar(.4),o.add(this.ug),this.s.add(o),this.g=o}draw(t){let e=this.r.domElement,i=e.clientWidth,n=e.clientHeight;if(!i||!n||!this.g)return;(this.w!==i||this.h!==n)&&(this.w=i,this.h=n,this.r.setSize(i,n,!1),this.cam.aspect=i/n,this.cam.updateProjectionMatrix()),this.a+=t*.35;let r=Math.max(9,13.5/this.cam.aspect);this.cam.position.set(Math.sin(this.a)*r,1.9,Math.cos(this.a)*r),this.cam.lookAt(0,.62,0),this.r.render(this.s,this.cam)}};var nm=new URLSearchParams(location.search),sm=window.VOLTAJ_AYAR||{},ja=nm.get("mq"),rm=ja?[ja]:sm.mqtt||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],Xr=new TextEncoder,nx=new TextDecoder,Pc=s=>{let t=Xr.encode(s);return[t.length>>8,t.length&255,...t]},Ic=(s,t)=>{let e=t.length,i=[];do{let r=e&127;e>>=7,e&&(r|=128),i.push(r)}while(e);let n=new Uint8Array(1+i.length+t.length);return n[0]=s,n.set(i,1),n.set(t,1+i.length),n},sx=self.crypto&&crypto.subtle,Lc=class{constructor(t){this.q=Promise.resolve(),this.last=0,this.ready=sx?(async()=>{let e=await crypto.subtle.importKey("raw",Xr.encode(t),"PBKDF2",!1,["deriveBits"]),i=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:Xr.encode("voltaj-v2"),iterations:6e4,hash:"SHA-256"},e,384));this.topic="voltaj/v2/"+[...i.slice(0,16)].map(n=>n.toString(16).padStart(2,"0")).join(""),this.k=await crypto.subtle.importKey("raw",i.slice(16),"AES-GCM",!1,["encrypt","decrypt"])})():Promise.reject(Error("https")),this.ready.catch(()=>{})}seal(t,e,i){t=Object.assign({},t,{_n:this.last=Math.max(this.last+1,Date.now())}),this.q=this.q.then(async()=>{let n=crypto.getRandomValues(new Uint8Array(12)),r=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:n,additionalData:Xr.encode(e)},this.k,Xr.encode(JSON.stringify(t)))),a=new Uint8Array(12+r.length);a.set(n),a.set(r,12),i(a)}).catch(()=>{})}async open(t,e){if(t.length<29||t.length>6e4)return null;try{return JSON.parse(nx.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12),additionalData:Xr.encode(e)},this.k,t.slice(12))))}catch{return null}}},kc=class{constructor(t,e,i,n){this.url=t,this.topics=e,this.on=i,this.up=n,this.ok=!1,this.dead=!1,this.open()}open(){if(this.dead)return;let t;try{t=this.w=new WebSocket(this.url,"mqtt")}catch{return}t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>t.send(Ic(16,[...Pc("MQTT"),4,2,0,40,...Pc("vj"+Math.random().toString(36).slice(2,12))])),t.onmessage=e=>{let i=new Uint8Array(e.data),n=new Uint8Array(this.buf.length+i.length);n.set(this.buf),n.set(i,this.buf.length),this.buf=n,this.read()},t.onclose=()=>{this.ok=!1,clearInterval(this.pi),this.up&&this.up(!1),this.dead||setTimeout(()=>this.open(),2500)}}read(){for(;;){let t=this.buf;if(t.length<2)return;let e=1,i=0,n=0,r;do{if(e>=t.length)return;r=t[e++],i|=(r&127)<<n,n+=7}while(r&128);if(t.length<e+i)return;let a=t[0]>>4,o=t.slice(e,e+i);if(this.buf=t.slice(e+i),a===2){if(o[1]!==0)continue;let l=[0,1];for(let u of this.topics)l.push(...Pc(u),0);this.w.send(Ic(130,l)),this.pi=setInterval(()=>{try{this.w.send(Ic(192,[]))}catch{}},25e3)}else if(a===9)this.ok=!0,this.up&&this.up(!0);else if(a===3){let l=o[0]<<8|o[1];this.on(o.slice(2+l),this)}}}pub(t,e){if(!this.ok||this.w.readyState!==1)return;let i=Pc(t),n=new Uint8Array(i.length+e.length);n.set(i),n.set(e,i.length),this.w.send(Ic(48,n))}close(){this.dead=!0;try{this.w.close()}catch{}}},am={iceServers:sm.ice||[{urls:"stun:stun.l.google.com:19302"}]},om=typeof RTCPeerConnection<"u"&&!nm.has("nortc"),lm=s=>new Promise(t=>{if(s.iceGatheringState==="complete")return t();let e=setTimeout(t,1800);s.addEventListener("icegatheringstatechange",()=>{s.iceGatheringState==="complete"&&(clearTimeout(e),t())})}),Dc=class{constructor(t,e){this.h=e,this.c=new Map,this.m=[],this.box=new Lc(t),this.box.ready.then(()=>{this.off||(this.T=this.box.topic,this.m=rm.map(i=>new kc(i,[this.T+"/h"],(n,r)=>this.box.open(n,"h").then(a=>a&&this.recv(a,r)),()=>e.status(this.m.filter(n=>n.ok).length))))},()=>e.status(-1)),this.iv=setInterval(()=>{let i=Date.now();for(let n of this.c.values())n.q=0,n.on&&i-n.last>4500&&(n.on=!1,e.leave(n))},700)}stop(){this.off=!0,clearInterval(this.iv);for(let t of this.m)t.close();for(let t of this.c.values())t.pc&&t.pc.close()}recv(t,e){if(this.off||typeof t._i!="string"||t._i.length>24||typeof t._k!="string")return;let i=this.c.get(t._i);if(!i){if(t.t!=="hi"||this.c.size>60)return;i={id:t._i,key:t._k,on:!1,n:0,q:0},this.c.set(t._i,i)}if(!(i.key!==t._k||!(t._n>i.n))){if(i.n=t._n,i.m=e,t.t==="offer")return this.answer(i,t.sdp);this.msg(i,t)}}msg(t,e){if(!(++t.q>140)){if(t.last=Date.now(),e.t==="hi"){if(t.w&&e._w!==t.w){if(this.relay(t,{t:"baska",w:e._w}),t.r)try{t.r.send(JSON.stringify({t:"baska",w:e._w}))}catch{}t.pc&&(t.pc.close(),t.pc=t.r=t.f=null)}t.w=e._w}else if(e._w&&t.w!==e._w)return;if(e.t==="p"){if(this.send(t,{t:"q",k:e.p}),t.on||!t.known)return;t.on=!0,this.h.back(t);return}e.t==="hi"&&(t.on=!0,t.known=!0),this.h.msg(t,e)}}async answer(t,e){if(!(!om||typeof e!="string"))try{t.pc&&t.pc.close();let i=t.pc=new RTCPeerConnection(am);i.ondatachannel=n=>{let r=n.channel;r.label!=="r"&&r.label!=="f"||(t[r.label]=r,r.onmessage=a=>{try{this.msg(t,JSON.parse(a.data))}catch{}},r.onclose=()=>{t[r.label]===r&&(t[r.label]=null)})},await i.setRemoteDescription({type:"offer",sdp:e}),await i.setLocalDescription(await i.createAnswer()),await lm(i),this.relay(t,{t:"ans",sdp:i.localDescription.sdp})}catch{}}relay(t,e){this.box.seal(e,t.id,i=>t.m&&t.m.pub(this.T+"/p/"+t.id,i))}direct(t){return!!(t.r&&t.r.readyState==="open")}send(t,e,i){let n=i?t.f:t.r;if(n&&n.readyState==="open"){if(i&&n.bufferedAmount>6e4)return;try{n.send(JSON.stringify(e))}catch{}}else i||this.relay(t,e)}},Nc=class{constructor(t,e,i,n){this.id=e,this.key=i,this.h=n,this.last=0,this.ping=0,this.m=[],this.n=0,this.w=Math.random().toString(36).slice(2,9),this.box=new Lc(t),this.box.ready.then(()=>{this.T=this.box.topic,this.m=rm.map(r=>new kc(r,[this.T+"/p/"+e],(a,o)=>this.box.open(a,e).then(l=>{!l||!(l._n>this.n)||(this.n=l._n,!this.use&&l.t!=="q"&&(this.use=o),this.on(l))}),a=>{a&&n.up()}))},()=>n.fail()),this.iv=setInterval(()=>{!this.joined||this.off||(this.k=(this.k||0)+1,this.kt=performance.now(),this.send({t:"p",p:this.k}),Date.now()-this.last>4e3&&(this.use=null,n.lost()))},1e3)}stop(){this.off=!0,clearInterval(this.iv),this.pc&&this.pc.close();for(let t of this.m)t.close()}on(t){if(!this.off){if(this.last=Date.now(),t.t==="q"){t.k===this.k&&(this.ping=performance.now()-this.kt);return}if(t.t==="baska"){t.w!==this.w&&(this.stop(),this.h.other());return}if(t.t==="ans"){this.pc&&this.pc.signalingState==="have-local-offer"&&this.pc.setRemoteDescription({type:"answer",sdp:t.sdp}).catch(()=>{});return}this.h.msg(t)}}get direct(){return!!(this.r&&this.r.readyState==="open")}async rtc(){if(!(!om||this.direct||this.busy||this.off)){this.busy=!0;try{this.pc&&this.pc.close();let t=this.pc=new RTCPeerConnection(am),e=t.createDataChannel("f",{ordered:!1,maxRetransmits:0}),i=t.createDataChannel("r");e.onmessage=i.onmessage=n=>{try{this.on(JSON.parse(n.data))}catch{}},i.onopen=()=>{this.r=i,this.f=e,this.tries=0,this.h.direct(!0)},i.onclose=()=>{this.r===i&&(this.r=this.f=null,this.h.direct(!1),setTimeout(()=>this.rtc(),1200))},await t.setLocalDescription(await t.createOffer()),await lm(t),this.relay({t:"offer",sdp:t.localDescription.sdp})}catch{}setTimeout(()=>{this.busy=!1,!this.direct&&(this.tries=(this.tries||0)+1)<4&&this.rtc()},7e3)}}relay(t){this.box.seal(Object.assign({},t,{_i:this.id,_k:this.key,_w:this.w}),"h",e=>{if(this.use)this.use.pub(this.T+"/h",e);else for(let i of this.m)i.pub(this.T+"/h",e)})}send(t,e){let i=e?this.f||this.r:this.r;i&&i.readyState==="open"?i.send(JSON.stringify(t.t==="hi"?Object.assign({_w:this.w},t):t)):this.relay(t)}};var Nn=(s,t,e)=>s<t?t:s>e?e:s,Yr=[1100,2e3,3200,4700,6400,8200],cm=[0,1,2,3,0,0,2,3,3,2,0,1],Fc=[0,15,25,35.5,47,59,96],Uc=class{constructor(){this.on=!0,this.eng=[],this.v={motor:.6,efekt:.8},this.B=null,this.last={}}get kapali(){return!this.x||this.x.state!=="running"}uyan(){if(this.x&&this.x.state!=="running"&&this.x.state!=="closed")try{let t=this.x.resume();t&&t.catch&&t.catch(()=>{})}catch{}}start(){if(this.x){this.uyan();return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-16,this.out.ratio.value=5,this.g=e.createGain(),this.g.gain.value=this.on?.85:0,this.out.connect(this.g),this.g.connect(e.destination),this.mo=e.createGain(),this.fx=e.createGain(),this.mo.connect(this.out),this.fx.connect(this.out),this.vol(),e.resume&&e.resume(),Wp().then(i=>{let n=new DataView(i),r=n.getUint32(0,!0),a=n.getUint32(4,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,r))),l=8+r;this.B={};for(let u of o){let h=new Int16Array(i,l+u.o*2,u.n),f=e.createBuffer(1,u.n,a),c=f.getChannelData(0);for(let d=0;d<u.n;d++)c[d]=h[d]/32768;this.B[u.k]=f}}).catch(()=>{})}vol(t,e){t!==void 0&&(this.v.motor=t),e!==void 0&&(this.v.efekt=e),this.x&&(this.mo.gain.value=this.v.motor*this.v.motor*1.5,this.fx.gain.value=this.v.efekt*this.v.efekt*1.35)}mute(t){this.on=!t,this.x&&(this.g.gain.value=t?0:.85)}loop(t,e){let i=this.x,n=i.createBufferSource(),r=i.createGain();return n.buffer=this.B[t],n.loop=!0,r.gain.value=0,n.connect(r),r.connect(e),n.start(0,Math.random()*n.buffer.duration*.9),{s:n,g:r}}play(t,e=1,i=1,n=0,r=0){if(!this.B||!this.B[t]||e<.02)return;let a=this.x,o=a.currentTime;if(this.last[t]&&o-this.last[t]<.045)return;this.last[t]=o;let l=a.createBufferSource(),u=a.createGain();l.buffer=this.B[t],l.playbackRate.value=i*(.96+Math.random()*.08),u.gain.value=Math.min(1,e);let h=l;if(r){let f=a.createBiquadFilter();f.type="lowpass",f.frequency.value=r,h.connect(f),h=f}if(n&&a.createStereoPanner){let f=a.createStereoPanner();f.pan.value=Nn(n,-.8,.8),h.connect(f),h=f}h.connect(u),u.connect(this.fx),l.start()}mk(t){let e=this.x,i=cm[t.car||0],n=e.createBiquadFilter(),r=e.createGain();return n.type="lowpass",n.frequency.value=900,n.Q.value=.3,r.gain.value=0,n.connect(r),r.connect(this.mo),{t:i,f:n,g:r,L:Yr.map(o=>this.loop("e"+i+"_"+o,n)),sk:this.loop("lastik",this.fx),wi:this.loop("ruzgar",this.fx),ro:this.loop("yol",this.fx),rpm:1100,gear:1,cut:0,ld:0}}kill(t){for(let e of[...t.L,t.sk,t.wi,t.ro]){try{e.s.stop()}catch{}e.g.disconnect()}t.g.disconnect()}engines(t,e=1){if(!this.x||!this.B)return;let i=this.x.currentTime,n=Nn(i-(this.te||i),0,.1);for(this.te=i;this.eng.length>t.length;)this.kill(this.eng.pop());t.forEach((r,a)=>{let o=this.eng[a];(!o||o.t!==cm[r.car||0])&&(o&&this.kill(o),o=this.eng[a]=this.mk(r)),isFinite(o.rpm)||(o.rpm=1100);let l=e/Math.sqrt(t.length),u=Math.max(0,Math.abs(r.v)||0),h=r.dead>0||r.dead===8||!isFinite(r.v),f=o.t===3?8300:o.t===0?7400:6300;!h&&!r.air&&(u>Fc[o.gear]*1&&o.gear<6?(o.gear++,o.cut=.13,this.play("vites",.16*l)):o.gear>1&&u<Fc[o.gear-1]*.86&&o.gear--);let c=Fc[o.gear-1]*.52,d=Nn((u-c)/(Fc[o.gear]-c),0,1),p=(r.in&&r.in.g||r.bo||r.nitro>0)&&!(r.in&&r.in.b&&!(r.drift>.3))?1:0,x=1050+(f-1050)*(.24+.76*d)*(o.gear===1?Nn(u/7+.3,.3,1):1);r.air&&p&&(x=f*.97),r.drift>.3&&(x=Math.min(f,x*1.08)),u<1.5&&(x=p?2600:1050),o.cut=Math.max(0,o.cut-n),o.rpm+=(x-o.rpm)*(1-Math.exp(-n*(o.cut>0?22:10))),o.ld+=((o.cut>0?.15:p?1:.28)-o.ld)*(1-Math.exp(-n*14));let g=Nn(o.rpm,900,9e3),m=0;for(;m<4&&g>Yr[m+1];)m++;let v=Nn((g-Yr[m])/(Yr[m+1]-Yr[m]),0,1);o.L.forEach((M,E)=>{M.s.playbackRate.setTargetAtTime(Nn(g/Yr[E],.45,2.2),i,.02),M.g.gain.setTargetAtTime(E===m?Math.cos(v*1.5708):E===m+1?Math.sin(v*1.5708):0,i,.03)}),o.f.frequency.setTargetAtTime((520+g*.36)*(.55+.75*o.ld),i,.04),o.g.gain.setTargetAtTime(h?0:(.13+.27*o.ld+.06*g/8e3)*l*(r.car===8?.3:1),i,.05);let _=r.drift>.3&&!r.air?Nn(Math.abs(r.vl||0)/17,0,1):r.in&&r.in.b&&u>18&&!r.air?.35:!r.air&&Math.abs(r.vl||0)>3.4?.16:0;o.sk.g.gain.setTargetAtTime(h?0:_*.17*l,i,.07),o.sk.s.playbackRate.setTargetAtTime(.82+_*.16+u/600,i,.08),o.wi.g.gain.setTargetAtTime(h?0:Math.pow(u/65,2)*.13*l*(r.bo||r.nitro>0?1.5:1),i,.1),o.wi.s.playbackRate.setTargetAtTime(.7+u/110,i,.1),o.ro.g.gain.setTargetAtTime(h||r.air?0:Nn(u/60,0,1)*.13*l,i,.05),o.ro.s.playbackRate.setTargetAtTime(.6+u/90,i,.1)})}events(t,e){if(!this.x||!this.B)return;let i=0;for(let n of t){let r=e(n),a=(l,u,h,f)=>this.play(l,u*r*r,h,0,f||(r<.55?1400+r*5e3:0)),o=r>.9;if(n.t==="beep"?this.play("say",.5):n.t==="go"&&this.play("basla",.6),n.t==="kill"&&o&&this.play("al",.5,.7),!(r<.12))switch(n.t){case"boom":a("patla",1),a("patla2",.55,.62),this.play("carp",.5*r*r,.7,0,r<.55?1800:0),setTimeout(()=>{a("kirik",.32,.9),a("carp2",.35,.75)},190),setTimeout(()=>a("carp",.3,.62),620);break;case"burst":n.k==="varil"?a("varil",.9):n.k==="atis"?a("carp2",.4,1.3):a("patla2",.8);break;case"wave":a("dalga",.7);break;case"hit":a(n.p>1.2?"carp":"carp2",.6,n.p>1.2?.85:1),n.p>1.2&&a("kirik",.22,1.1);break;case"scrape":i++<2&&(n.p>9?(a("carp",Math.min(.7,n.p*.03),1.05-Math.min(.35,n.p*.012)),n.p>16&&a("kirik",Math.min(.3,n.p*.011),1.05),a("surt",Math.min(.3,n.p*.014),.8)):a("surt",Math.min(.28,.05+n.p*.02)));break;case"pick":o&&this.play("al",.35);break;case"use":({nitro:()=>a("nitro",.65),gudum:()=>a("fuze",.6),atis:()=>a("atis",.5),kalkan:()=>a("kalkan",.45),tamir:()=>a("tamir",.45),mayin:()=>a("mayin",.5),simsek:()=>a("mayin",.3)}[n.k]||(()=>{}))();break;case"bolt":a("simsek",.75);break;case"zap":a("carp2",.4,1.4);break;case"block":a("kalkan",.4,1.3);break;case"sbreak":n.q||a("kirik",.55);break;case"land":n.p>4&&a("inis",Math.min(.6,n.p*.035));break;case"fall":a("patla2",.5,.6);break;case"near":case"dodge":o&&this.play("gec",.5);break;case"jumpok":break;case"lock":o&&this.play("kilit",.4);break;case"lap":o&&this.play("tur",.4);break;case"fin":o&&this.play("bitis",.6);break;case"cyc":o&&this.play("kilit",.22,1.3)}}}alarm(t){if(!this.x||!this.B)return;let e=this.x.currentTime;t<150&&e>(this.al||0)&&(this.al=e+Nn(t/110,.16,.7),this.play("uyari",.3,t<30?1.25:1))}ambient(t,e){if(!this.x||!this.B)return;let i=this.x.currentTime;if(!this.am){this.am={};for(let n of["deniz","sehir"])this.am[n]=this.loop(n,this.fx)}this.am.deniz.g.gain.setTargetAtTime(t==="sahil"?.09*e:0,i,.8),this.am.sehir.g.gain.setTargetAtTime(t==="sahil"?0:.07*e,i,.8)}};var be=(s,t,...e)=>{let i=document.createElement(s);t&&(i.className=t);for(let n of e)n!=null&&i.append(n);return i},we=(s,t)=>{t=String(t),s._v!==t&&(s._v=t,s.textContent=t)},hm=s=>(s=Math.max(0,s),Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0")+"."+Math.floor(s*10%10)),um=(s,t,e)=>e===void 0?"TUR "+s+"/"+t:"KALAN "+e.toFixed(1).replace(".",",")+" km",zc=class{constructor(t=300){let e=1e9,i=-1e9,n=1e9,r=-1e9,a=this.uc=xt.bitis?Math.floor(xt.bitis/ve):0,o=a||te;for(let x=0;x<o;x++)e=Math.min(e,De[x]),i=Math.max(i,De[x]),n=Math.min(n,Ne[x]),r=Math.max(r,Ne[x]);e-=20,i+=20,n-=20,r+=20,this.x0=e,this.z0=n,this.c=be("canvas","map"+(a?" uzun":""));let l=this.k=(t-28)/(a?Math.max(i-e,r-n):i-e);this.c.width=t=a?Math.round((i-e)*l+28):t,this.c.height=Math.round((r-n)*l+28);let u=this.b=document.createElement("canvas");u.width=t,u.height=this.c.height;let h=u.getContext("2d");h.lineJoin="round";let f=()=>{h.beginPath();for(let x=0;x<=o;x+=4){let[g,m]=this.p(De[x%te],Ne[x%te]);x?h.lineTo(g,m):h.moveTo(g,m)}a||h.closePath()};f(),h.strokeStyle="rgba(14,16,18,.7)",h.lineWidth=12,h.stroke(),f(),h.strokeStyle="#eceef0",h.lineWidth=5,h.stroke(),h.lineWidth=3,h.strokeStyle="#e3bb4f",h.beginPath();let c=0;for(let x=0;x<te;x+=2){let g=Hi[x];if(g!==g||Math.abs(g)<9){c=0;continue}let[m,v]=this.p(De[x]-vi[x]*g,Ne[x]+xi[x]*g);c++?h.lineTo(m,v):h.moveTo(m,v)}h.stroke();let[d,p]=this.p(De[0],Ne[0]);if(h.fillStyle="#c8371f",!a)h.fillRect(d-2.5,p-10,5,20);else for(let[x,g]of[[0,"#6cc48a"],[a,"#c8371f"]]){let[m,v]=this.p(De[x],Ne[x]);h.beginPath(),h.arc(m,v,8,0,7),h.fillStyle="#fff",h.fill(),h.beginPath(),h.arc(m,v,6,0,7),h.fillStyle=g,h.fill()}}p(t,e){return this.uc?[14+(t-this.x0)*this.k,14+(e-this.z0)*this.k]:[this.c.width-14-(t-this.x0)*this.k,this.c.height-14-(e-this.z0)*this.k]}draw(t,e){let i=this.c.getContext("2d");i.clearRect(0,0,this.c.width,this.c.height),i.drawImage(this.b,0,0);let n=(r,a,o)=>{let[l,u]=this.p(r.x,r.z);i.beginPath(),i.arc(l,u,a,0,7),i.fillStyle=o,i.fill()};for(let r of t)r!==e&&!r.human&&n(r,4.5,wi[r.col]);for(let r of t)r!==e&&r.human&&(n(r,8,"#fff"),n(r,6,wi[r.col]));e&&(n(e,10,"#fff"),n(e,7,wi[e.col]))}};var pm=s=>{let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,t)));return e.o=4+t+(4-(4+t)%4)%4,e.b=s,e},Bc=(s,t)=>new Uint8Array(s.b,s.o+t[0],t[1]),nf=s=>ki[s].dosya||"p"+s,rx=s=>Fu(nf(s)).then(pm),mm=s=>Fu(s).then(pm);var es="precision highp float;",is="precision mediump float;",Oc="float d=gl_Position.w*uF.w;vF=1.-exp(-d*d);",Ss={dunya:[es+"attribute vec4 p,c;attribute vec2 u;uniform mat4 uV;uniform vec3 uS,uO;uniform mediump vec4 uF;uniform float uK;varying vec2 vU;varying vec3 vC;varying float vF;void main(){gl_Position=uV*vec4(p.xyz*uS+uO,1.);vU=u*uK;vC=c.rgb*2.;"+Oc+"}",is+"uniform sampler2D t;uniform mediump vec4 uF;varying vec2 vU;varying vec3 vC;varying float vF;void main(){gl_FragColor=vec4(mix(texture2D(t,vU).rgb*vC,uF.rgb,vF),1.);}"],agac:[null,is+"uniform sampler2D t;uniform mediump vec4 uF;varying vec2 vU;varying vec3 vC;varying float vF;void main(){vec4 a=texture2D(t,vU);if(a.a<.42)discard;gl_FragColor=vec4(mix(a.rgb*vC,uF.rgb,vF),1.);}"],esya:[es+"attribute vec3 p;attribute vec2 u;attribute vec4 c;uniform mat4 uV,uM;uniform mediump vec4 uF;varying vec2 vU;varying vec3 vC;varying float vF;void main(){gl_Position=uV*(uM*vec4(p,1.));vU=u;vC=c.rgb*2.;"+Oc+"}",null],gok:[es+"attribute vec3 p;attribute vec2 u;uniform mat4 uV;uniform vec3 uO;varying vec2 vU;void main(){vU=u;gl_Position=uV*vec4(p+uO,1.);gl_Position.z=gl_Position.w*.99999;}",is+"uniform sampler2D t;varying vec2 vU;void main(){gl_FragColor=vec4(texture2D(t,vU).rgb,1.);}"],deniz:[es+"attribute vec3 p;uniform mat4 uV;uniform vec3 uO,uC;uniform mediump vec4 uF;uniform float uT;varying vec2 a,b;varying float vF,k;void main(){vec3 w=p+uO;gl_Position=uV*vec4(w,1.);vec2 q=p.xz*.035;a=q+vec2(uT*.021,uT*.013);b=q.yx*1.7+vec2(-uT*.017,uT*.023);float e=length(w-uC);k=pow(1.-clamp((uC.y-w.y)/e,0.,1.),4.);"+Oc+"}",is+"uniform sampler2D t;uniform mediump vec4 uF;varying vec2 a,b;varying float vF,k;void main(){float n=texture2D(t,a).r+texture2D(t,b).r-1.;vec3 c=mix(vec3(.10,.33,.42)+n*.22,uF.rgb*(.93+n*.35),k*.85);gl_FragColor=vec4(mix(c,uF.rgb,vF),1.);}"],arac:[es+`attribute vec4 p,n,c;uniform mat4 uV,uW[5];uniform vec3 uE,uG,uU,uA,uB,uP,uL;uniform mediump vec4 uF;uniform float uX,uD,uI;varying vec3 vC,vQ;varying vec2 vR;varying float vF,vG,vB;
void main(){mat4 m=uW[int(p.w+.5)];vec4 w=m*vec4(p.xyz*uX,1.);gl_Position=uV*w;vec3 N=normalize((m*vec4(n.xyz,0.)).xyz);float k=floor(n.w*127.+.5);vec3 I=uG*max(dot(N,uU),0.)+mix(uB,uA,N.y*.5+.5);vec3 L=min(vec3(1.7),pow(I,vec3(.4545)));vec3 b=c.rgb;vB=0.;vQ=p.xyz*uX;
 if(k>.5&&k<1.5){b=uP;vB=1.;}vec3 e=normalize(w.xyz-uE),r=reflect(e,N);float f=1.-max(dot(-e,N),0.);f=f*f*f;vG=k<.5?.1*(1.-c.a)+.12*f:k<1.5?.17+.5*f:k<2.5?.1+.55*f:.12;vG*=1.-uI;vR=r.xz/(1.+abs(r.y))*.5+.5;if(r.y<0.){vR=vec2(.5)+(vR-.5)*1.02;vG*=max(.12,1.+r.y*2.5);}
 vC=b*L*(1.-uD*.32)*(1.-uI*.88);if(k>3.5)vC=uL;else if(k>2.5)vC=vec3(.78,.81,.86);`+Oc+"}",is+"uniform sampler2D t;uniform mediump vec4 uF;uniform vec3 uY;uniform float uK;varying vec3 vC,vQ;varying vec2 vR;varying float vF,vG,vB;void main(){vec3 c=vC;if(uK>.5&&vB>.5){float a=abs(vQ.x),k=0.;if(uK<1.5)k=step(.1,a)*step(a,.3);else if(uK<2.5)k=step(vQ.y,.6);else if(uK<3.5)k=step(0.,sin((vQ.z+vQ.y*1.6)*3.4))*step(vQ.z,.6)*step(-1.7,vQ.z);else if(uK<4.5)k=step(.0,sin(vQ.z*14.)*sin((vQ.y+vQ.x*.8)*14.))*step(vQ.z,.7);else k=step(.35,sin(vQ.z*5.+vQ.x*2.)*sin(vQ.y*17.+vQ.z*7.))*step(vQ.z,1.1);c=mix(c,uY*dot(c,vec3(.5))+uY*.12,k);}c+=texture2D(t,vR).rgb*vG;gl_FragColor=vec4(mix(c,uF.rgb,vF),1.);}"],efekt:[es+"attribute vec3 p;attribute vec2 u;attribute vec4 c;uniform mat4 uV;varying vec2 vU;varying vec4 vC;void main(){gl_Position=uV*vec4(p,1.);vU=u;vC=c;}",is+"uniform sampler2D t;varying vec2 vU;varying vec4 vC;void main(){gl_FragColor=vC*texture2D(t,vU).a;}"],duman:[es+"attribute vec3 p;attribute vec2 u;attribute vec4 c;attribute float h;uniform mat4 uV;varying vec2 vU;varying vec4 vC;varying float vH;void main(){gl_Position=uV*vec4(p,1.);vU=u;vC=c;vH=h;}",is+"uniform sampler2D t;uniform vec3 sun,amb;varying vec2 vU;varying vec4 vC;varying float vH;void main(){vec3 s=texture2D(t,vU).rgb;float a=smoothstep(.04,.9,s.r)*vC.a;vec3 q=vC.rgb*(amb+sun*s.b);float e=s.g*vH;q+=vec3(smoothstep(.1,.45,e)*1.5,smoothstep(.24,.8,e),smoothstep(.5,1.1,e)*.8);gl_FragColor=vec4(min(q,1.)*a,a);}"],iz:[es+"attribute vec3 p;attribute float a;uniform mat4 uV;varying float v;void main(){gl_Position=uV*vec4(p,1.);v=a;}",is+"varying float v;void main(){gl_FragColor=vec4(0.,0.,0.,v);}"],kure:[es+"attribute vec3 p;uniform mat4 uV,uM;uniform vec3 uE;varying float f;void main(){vec4 w=uM*vec4(p,1.);gl_Position=uV*w;vec3 n=normalize((uM*vec4(p,0.)).xyz);f=1.-abs(dot(n,normalize(w.xyz-uE)));f=f*f*f+.04;}",is+"uniform vec3 uC;varying float f;void main(){gl_FragColor=vec4(uC*f,0.);}"]};Ss.agac[0]=Ss.dunya[0];Ss.esya[1]=Ss.dunya[1];var Ja=2600,fm=new de,dm=new de,eM=new Lt,Gc=s=>new Float32Array(s),Vc=class extends qr{constructor(t){super(t,"hafif")}kur(){let t=this.r.domElement,e={alpha:!1,antialias:!0,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1},i=this.gl=t.getContext("webgl",e)||t.getContext("experimental-webgl",e);if(!i)throw Error("webgl");this.dn||(this.dn=1,t.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.kayip=1}),t.addEventListener("webglcontextrestored",()=>{this.kayip=0,this.kur(),this.gonder(),this.aracGonder()})),this.pr={},this.at={},this.ani=i.getExtension("EXT_texture_filter_anisotropic"),this.tx=new Map,this.vb={},this.arg={};let n=(o,l=i.ARRAY_BUFFER,u=i.STATIC_DRAW)=>{let h=i.createBuffer();return i.bindBuffer(l,h),i.bufferData(l,o,u),h};this.B=n;let r=new Uint16Array(Ja*6);for(let o=0;o<Ja;o++)r.set([o*4,o*4+1,o*4+2,o*4,o*4+2,o*4+3],o*6);this.qi=n(r,i.ELEMENT_ARRAY_BUFFER),this.ab=this.ab||new ArrayBuffer(Ja*4*28),this.af=new Float32Array(this.ab),this.au=new Uint8Array(this.ab),this.sb=n(this.ab.byteLength,i.ARRAY_BUFFER,i.DYNAMIC_DRAW);{let o=[],l=[];for(let f=0;f<=10;f++)for(let c=0;c<=32;c++){let d=(c/32-.5)*6.2831853,p=-.12+f/10*(1.5707963+.12),x=Math.max(p,-.119);if(o.push(Math.cos(x)*Math.cos(d)*900,Math.sin(x)*900,Math.cos(x)*Math.sin(d)*900,c/32,f/10),f<10&&c<32){let g=f*33+c;l.push(g,g+1,g+32+1,g+1,g+32+2,g+32+1)}}this.dome={v:n(Gc(o)),i:n(new Uint16Array(l),i.ELEMENT_ARRAY_BUFFER),n:l.length}}{let o=[],l=[];for(let f=0;f<=8;f++)for(let c=0;c<=12;c++){let d=c/12*6.2831853,p=(f/8-.5)*3.14159;if(o.push(Math.cos(p)*Math.cos(d),Math.sin(p),Math.cos(p)*Math.sin(d)),f<8&&c<12){let x=f*13+c;l.push(x,x+12+1,x+1,x+1,x+12+1,x+12+2)}}this.kr={v:n(Gc(o)),i:n(new Uint16Array(l),i.ELEMENT_ARRAY_BUFFER),n:l.length}}{let o=[],l=[];for(let d=0;d<=20;d++)for(let p=0;p<=20;p++){let x=g=>(g=g*2-1,Math.sign(g)*(Math.abs(g)*120+Math.pow(Math.abs(g),4)*1900));if(o.push(x(p/20),0,x(d/20)),d<20&&p<20){let g=d*21+p;l.push(g,g+20+1,g+1,g+1,g+20+1,g+20+2)}}this.dz={v:n(Gc(o)),i:n(new Uint16Array(l),i.ELEMENT_ARRAY_BUFFER),n:l.length};let h=document.createElement("canvas");h.width=h.height=128;let f=h.getContext("2d"),c=f.createImageData(128,128);for(let d=0;d<128;d++)for(let p=0;p<128;p++){let x=0;for(let[m,v,_,M]of[[1,2,0,1],[3,-1,1,.8],[-2,5,2,.6],[7,3,.5,.45],[-6,9,3,.4],[11,-8,1.7,.35]])x+=Math.sin((m*p+v*d)/128*6.28318+_)*M;let g=(d*128+p)*4;c.data[g]=c.data[g+1]=c.data[g+2]=128+x*32,c.data[g+3]=255}f.putImageData(c,0,0),this.dalga=this.doku(h,{rep:1,mip:1})}this.skb=n(this.sk.geometry.attributes.position.array.byteLength,i.ARRAY_BUFFER,i.DYNAMIC_DRAW),this.ska=n(this.sk.geometry.attributes.al.array.byteLength,i.ARRAY_BUFFER,i.DYNAMIC_DRAW),this.skD=1;{let o=document.createElement("canvas");o.width=o.height=1024;let l=o.getContext("2d");l.drawImage(this.sp.m.material.uniforms.t.value.image,0,0);let u=(p,x,g)=>{let m=document.createElement("canvas");m.width=m.height=124;let v=m.getContext("2d");if(v.drawImage(p,0,0,124,124),g){let _=v.getImageData(0,0,124,124),M=_.data;for(let E=0;E<M.length;E+=4)M[E+3]=M[E],M[E]=M[E+1]=M[E+2]=255;v.putImageData(_,0,0)}l.drawImage(m,x*128+2,514)};u(this.dSh.material.map.image,0),u(this.dUG.material.map.image,1,1),u(this.dHL.material.map.image,2,1),u(this.sc.m.material.map.image,3);let h=document.createElement("canvas");h.width=h.height=128;let f=h.getContext("2d"),c=f.createRadialGradient(64,64,34,64,64,62);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.8,"rgba(255,255,255,.55)"),c.addColorStop(.93,"#fff"),c.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=c,f.fillRect(0,0,128,128),u(h,4),l.fillStyle="#fff",l.fillRect(640,512,128,128);let d=l.createLinearGradient(768,0,896,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,"#fff"),d.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=d,l.fillRect(769,512,126,128),this.atl=this.doku(o)}this.pat=null,this.beyaz=(()=>{let o=document.createElement("canvas");o.width=o.height=2;let l=o.getContext("2d");return l.fillStyle="#fff",l.fillRect(0,0,2,2),this.doku(o)})();let a=o=>{o.updateMatrixWorld(!0);let l=o.matrixWorld.clone().invert(),u=[],h=[],f=new W,c=new W;return o.traverse(d=>{if(!d.isMesh)return;let p=l.clone().multiply(d.matrixWorld),x=d.geometry,g=u.length/9,m=d.material.color.clone().convertLinearToSRGB();for(let v=0;v<x.attributes.position.count;v++){f.fromBufferAttribute(x.attributes.position,v).applyMatrix4(p),c.fromBufferAttribute(x.attributes.normal,v).transformDirection(p);let _=(.62+.38*c.y)*.5;u.push(f.x,f.y,f.z,.5,.5,m.r*_,m.g*_,m.b*_,1)}for(let v=0;v<x.index.count;v++)h.push(g+x.index.getX(v))}),{v:n(Gc(u)),i:n(new Uint16Array(h),i.ELEMENT_ARRAY_BUFFER),n:h.length}};this.mF=a(this.ms[0]),this.mM=a(this.mi[0]),this.aktif=null,this.nA=0}prog(t){let e=this.gl,i=this.pr[t];if(!i){let n=(l,u)=>{let h=e.createShader(l);return e.shaderSource(h,u),e.compileShader(h),h},r=e.createProgram();e.attachShader(r,n(e.VERTEX_SHADER,Ss[t][0])),e.attachShader(r,n(e.FRAGMENT_SHADER,Ss[t][1]));let a=Ss[t][0].match(/attribute [^;]+/g).join(",").replace(/attribute \w+ /g,"").split(","),o={};if(a.forEach((l,u)=>{e.bindAttribLocation(r,u,l),o[l]=u}),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(t+": "+e.getProgramInfoLog(r)+[...e.getAttachedShaders(r)].map(l=>e.getShaderInfoLog(l)));i=this.pr[t]={h:r,a:o,n:a.length,u:{}};for(let l=e.getProgramParameter(r,e.ACTIVE_UNIFORMS)-1;l>=0;l--){let u=e.getActiveUniform(r,l).name;i.u[u.replace("[0]","")]=e.getUniformLocation(r,u)}}if(this.aktif!==i){e.useProgram(i.h),this.aktif=i;for(let n=this.nA;n<i.n;n++)e.enableVertexAttribArray(n);for(let n=i.n;n<this.nA;n++)e.disableVertexAttribArray(n);this.nA=i.n}return i}dene(){for(let t in Ss)this.prog(t)}doku(t,e={}){let i=this.gl,n=i.createTexture();i.bindTexture(i.TEXTURE_2D,n),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!0),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);let r=e.opak?i.RGB:i.RGBA;i.texImage2D(i.TEXTURE_2D,0,r,r,e.opak?i.UNSIGNED_SHORT_5_6_5&&i.UNSIGNED_BYTE:i.UNSIGNED_BYTE,t);let a=e.rep?i.REPEAT:i.CLAMP_TO_EDGE;return i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,e.rs||a),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,a),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),e.mip?(i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_NEAREST),e.ani&&this.ani&&i.texParameteri(i.TEXTURE_2D,this.ani.TEXTURE_MAX_ANISOTROPY_EXT,e.ani)):i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),n}load(t){if(t===this.ti)return;xs(t),this.ti=t;let e=this.th=Qs[xt.theme];this.gl||this.kur(),this.sc.clear(),this.flip.L.length=this.spk.L.length=this.deb.L.length=0,this.P.length=0,this.sk.geometry.attributes.al.array.fill(0),this.skL={},this.skD=1,_s.length=0,this.H=null,this.world={g:new hi,lamps:[],reds:[],barrels:[],sky:new Le,parked:[],tick(){}};let i=this.is=(this.is||0)+1;return this.hazir=rx(t).then(n=>this.resimler(n)).then(n=>{if(this.is===i){this.temiz(),this.H=n;{let r=xt.solids,a={};xt.nokta&&r.forEach((o,l)=>a[o.n]=l),n.va=xt.nokta?n.varil.filter(o=>a[o[0]]!==void 0).map(o=>[a[o[0]],...o.slice(1)]):n.varil}this.world.lamps=n.lamps,this.world.reds=n.reds,_s.length=0;for(let r of n.smoke.slice(0,6))_s.push(r);for(let[r,a,o,l,u]of n.va){let h=new Le;h.position.set(a,o,l),h.rotation.y=u,h.updateMatrix(),this.world.barrels[r]=h}for(let r=0;r<this.world.barrels.length;r++)this.world.barrels[r]||(this.world.barrels[r]={});this.gonder()}}),this.hazir.catch(()=>{}),this.hazir}resimler(t){let e=Promise.resolve(),i=n=>new Promise((r,a)=>{let o=URL.createObjectURL(new Blob([Bc(t,n)],{type:"image/jpeg"})),l=new Image;l.onload=()=>{URL.revokeObjectURL(o),r(l)},l.onerror=()=>a(Error("resim")),l.src=o});for(let n of t.tex)e=e.then(()=>i(n.d)).then(r=>{if(n.im=r,n.a)return i(n.a).then(a=>{let o=document.createElement("canvas");o.width=n.w,o.height=n.h;let l=o.getContext("2d");l.drawImage(a,0,0);let u=l.getImageData(0,0,n.w,n.h).data;l.drawImage(r,0,0);let h=l.getImageData(0,0,n.w,n.h);for(let f=3;f<u.length;f+=4)h.data[f]=u[f-3];n.im=h})});return t.vr&&(e=e.then(()=>i(t.vr.d)).then(n=>{t.vr.im=n})),e.then(()=>t)}temiz(){let t=this.gl,e=this.H0;if(e){for(let i of e.bl)t.deleteBuffer(i.V),t.deleteBuffer(i.I);for(let i of e.tex)t.deleteTexture(i.T);e.vr&&(t.deleteBuffer(e.vr.V),t.deleteBuffer(e.vr.I),t.deleteTexture(e.vr.T)),t.deleteTexture(e.env),this.H0=null}}gonder(){let t=this.H,e=this.gl,i=this.B;if(!t||!e)return;this.H0=t;for(let a of t.bl)a.V=i(Bc(t,a.v)),a.I=i(new Uint16Array(t.b,t.o+a.i[0],a.i[1]/2),e.ELEMENT_ARRAY_BUFFER);for(let a of t.tex)a.T=a.ad==="gok"?this.doku(a.im,{opak:1,rs:e.REPEAT}):this.doku(a.im,{rep:!a.a,mip:1,opak:!a.a,ani:a.h===1024?4:0});t.vr&&(t.vr.V=i(new Float32Array(t.b,t.o+t.vr.v[0],t.vr.v[1]/4)),t.vr.I=i(new Uint16Array(t.b,t.o+t.vr.i[0],t.vr.i[1]/2),e.ELEMENT_ARRAY_BUFFER),t.vr.n=t.vr.i[1]/2,t.vr.T=this.doku(t.vr.im,{opak:1})),t.pv=t.pvs?Bc(t,t.pvs):null,t.S=t.hi.map((a,o)=>(a-t.lo[o])/2),t.O=t.hi.map((a,o)=>(a+t.lo[o])/2),t.B=(t.bolge||[[t.O,t.S]]).map(([a,o])=>[a,o.map(l=>l*65535/65534)]);{let a=t.tex[t.tex.length-1].im,o=document.createElement("canvas");o.width=256,o.height=64;let l=o.getContext("2d");l.drawImage(a,0,0,256,64);let u=l.getImageData(0,0,256,64).data,h=document.createElement("canvas");h.width=h.height=64;let f=h.getContext("2d"),c=f.createImageData(64,64);for(let d=0;d<64;d++)for(let p=0;p<64;p++){let x=(p+.5)/32-1,g=1-(d+.5)/32,m=Math.min(1,Math.hypot(x,g)),v=1.5708-2*Math.atan(m),_=Math.min(255,(Math.atan2(g,x)/6.2831853+.5)*256|0),M=Math.max(0,Math.min(63,(1-(v+.12)/1.69)*64|0)),E=(M*256+_)*4,A=(d*64+p)*4;for(let b=0;b<3;b++)c.data[A+b]=u[E+b];c.data[A+3]=255}f.putImageData(c,0,0),t.env=this.doku(h,{opak:1})}let n=t.isik,r=n.exp*1.15;this.isk={G:n.sun.map(a=>a*r),A:n.ust.map(a=>a*r),B:n.alt.map(a=>a*r)},this.pist=1}aracGonder(){let t=this.gl;for(let e of["uzak","yakin"]){let i=Pe[e];if(!(!i||!t)){for(let n of i.m)n.V=this.B(Bc(i,n.v)),n.I=this.B(new Uint16Array(i.b,i.o+n.i[0],n.i[1]/2),t.ELEMENT_ARRAY_BUFFER);i.gl=t}}}resize(t,e,i){let n=Math.max(2,Math.round(t*i)),r=Math.max(2,Math.round(e*i));if(n===this.W&&r===this.H_)return;this.W=n,this.H_=r;let a=this.r.domElement;a.width=n,a.height=r}draw(t){this.views=t,!(this.kayip||!this.gl)&&this.drawViews(this.W,this.H_)}q4(t,e,i,n,r,a,o,l,u){let h=this.qn;if(h>=Ja)return;this.qn=h+1;let f=this.af,c=this.au,d=h*24,p=a>=1?255:a<=0?0:a*255,x=o>=1?255:o<=0?0:o*255,g=l>=1?255:l<=0?0:l*255,m=u>=1?255:u<=0?0:u*255,v=[t,e,i,n];for(let _=0;_<4;_++){let M=v[_];f[d]=M[0],f[d+1]=M[1],f[d+2]=M[2],f[d+3]=_===1||_===2?r[2]:r[0],f[d+4]=_>1?r[3]:r[1];let E=(d+5)*4;c[E]=p,c[E+1]=x,c[E+2]=g,c[E+3]=m,d+=6}}yer(t,e,i,n,r,a,o,l){let u=t.instanceMatrix.array,h=e*16;if(u[h]===0&&u[h+2]===0)return;let f=u[h+12],c=u[h+13]+.03,d=u[h+14];if(l){let M=l.position;if((M.x-f)**2+(M.z-d)**2>14400)return}let p=u[h]/2,x=u[h+1]/2,g=u[h+2]/2,m=u[h+8]/2,v=u[h+9]/2,_=u[h+10]/2;this.q4([f-p+m,c-x+v,d-g+_],[f+p+m,c+x+v,d+g+_],[f+p-m,c+x-v,d+g-_],[f-p-m,c-x-v,d-g-_],i,n,r,a,o)}bas(t,e,i,n,r){if(i<=e)return;let a=this.gl,o=this.prog(t);a.uniformMatrix4fv(o.u.uV,!1,r),a.bindTexture(a.TEXTURE_2D,n),a.bindBuffer(a.ARRAY_BUFFER,this.sb),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,this.qi);let l=t==="duman"?28:24;a.vertexAttribPointer(o.a.p,3,a.FLOAT,!1,l,0),a.vertexAttribPointer(o.a.u,2,a.FLOAT,!1,l,12),a.vertexAttribPointer(o.a.c,4,a.UNSIGNED_BYTE,!0,l,20),t==="duman"&&a.vertexAttribPointer(o.a.h,1,a.FLOAT,!1,l,24),a.drawElements(a.TRIANGLES,(i-e)*6,a.UNSIGNED_SHORT,e*12),this.say.c++}drawViews(t,e){let i=this.gl,n=this.H,r=this.views.length;this.say={c:0,t:0},i.disable(i.BLEND),i.enable(i.SCISSOR_TEST),i.depthMask(!0);for(let a of this.views){let o=Math.round(a.rect[0]*t),l=Math.round(a.rect[1]*e),u=Math.round(a.rect[2]*t),h=Math.round(a.rect[3]*e);i.viewport(o,l,u,h),i.scissor(o,l,u,h);let f=n?n.sis:[.05,.06,.07];if(i.clearColor(f[0],f[1],f[2],1),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),!n)continue;let c=a.cam;c.aspect=u/h,c.updateProjectionMatrix(),c.updateMatrixWorld(),fm.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),this.sahne(a,fm.elements,c,r,n)}i.disable(i.SCISSOR_TEST)}sahne(t,e,i,n,r){let a=this.gl,o=i.position,l=this.say,u=[r.sis[0],r.sis[1],r.sis[2],r.sisK*1.12];a.enable(a.DEPTH_TEST),a.depthFunc(a.LEQUAL);let h=0,f=1e18,c=r.pv;if(c)for(let P=0;P<te;P+=4){let N=(De[P]-o.x)**2+(Ne[P]-o.z)**2;N<f&&(f=N,h=P)}let d=Math.min(r.nS-1,Math.floor(h*ve/r.adim))*r.nB,p=[];for(let P=0;P<4;P++){let N=P%2?-1:1,I=P>>1;p.push([e[3]+N*e[I],e[7]+N*e[4+I],e[11]+N*e[8+I],e[15]+N*e[12+I]])}let x=(n>2?65:n>1?85:120)*(this.det||1),g=(n>2?420:n>1?650:1500)*(this.det||1),m=r.uzak?(n>2?1800:n>1?3500:r.uzak)*(this.det||1):0,v=[u[0],u[1],u[2],(r.sisU||0)*1.12],_=null,M=null,E=-1,A=-1,b=-1,S=-1,R=-1,y=-1,w=0,C=()=>{y>=0&&(a.drawElements(a.TRIANGLES,w,a.UNSIGNED_SHORT,y*2),l.c++,l.t+=w/3,y=-1)},T=r.parc;for(let P=0;P<T.length;P++){if(c&&!(c[d+(P>>3)]&1<<(P&7)))continue;let N=T[P],I=N.bb,F=Math.max(I[0]-o.x,0,o.x-I[3]),z=Math.max(I[2]-o.z,0,o.z-I[5]);if(F*F+z*z>(N.u?m*m:N.k?x*x:g*g))continue;let it=1;for(let ut=0;ut<4;ut++){let Y=p[ut];if(Y[0]*(Y[0]>0?I[3]:I[0])+Y[1]*(Y[1]>0?I[4]:I[1])+Y[2]*(Y[2]>0?I[5]:I[2])+Y[3]<0){it=0;break}}if(!it)continue;let st=N.a?"agac":"dunya";if(st!==_||N.b!==b||N.t!==S||N.c!==R||N.d!==this.dB||N.z!==E||(N.u|0)!==A){if(C(),st!==_&&(M=this.prog(st),_=st,a.uniformMatrix4fv(M.u.uV,!1,e),a.uniform1f(M.u.uK,1/r.uvK),b=E=A=-1),N.z!==E){E=N.z;let ut=r.B[E|0];a.uniform3fv(M.u.uS,ut[1]),a.uniform3fv(M.u.uO,ut[0])}if((N.u|0)!==A&&(A=N.u|0,a.uniform4fv(M.u.uF,A?v:u)),N.b!==b){b=N.b;let ut=r.bl[b];a.bindBuffer(a.ARRAY_BUFFER,ut.V),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,ut.I),a.vertexAttribPointer(M.a.p,4,a.SHORT,!0,16,0),a.vertexAttribPointer(M.a.u,2,a.SHORT,!1,16,8),a.vertexAttribPointer(M.a.c,4,a.UNSIGNED_BYTE,!0,16,12)}N.t!==S&&(S=N.t,a.bindTexture(a.TEXTURE_2D,r.tex[S].T)),N.c!==R&&(R=N.c,R?a.disable(a.CULL_FACE):a.enable(a.CULL_FACE)),N.d!==this.dB&&(this.dB=N.d,N.d?(a.enable(a.POLYGON_OFFSET_FILL),a.polygonOffset(-1.5,-3)):a.disable(a.POLYGON_OFFSET_FILL))}y>=0&&N.o===y+w?w+=N.n:(C(),y=N.o,w=N.n)}C(),a.disable(a.POLYGON_OFFSET_FILL),this.dB=0,a.disable(a.CULL_FACE);let L=(P,N,I)=>{a.bindBuffer(a.ARRAY_BUFFER,N.v),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,N.i)};{let P=null,N=(F,z,q)=>{P||(P=this.prog("esya"),a.uniformMatrix4fv(P.u.uV,!1,e),a.uniform4fv(P.u.uF,u)),a.bindTexture(a.TEXTURE_2D,q),a.bindBuffer(a.ARRAY_BUFFER,F.V||F.v),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,F.I||F.i),a.vertexAttribPointer(P.a.p,3,a.FLOAT,!1,36,0),a.vertexAttribPointer(P.a.u,2,a.FLOAT,!1,36,12),a.vertexAttribPointer(P.a.c,4,a.FLOAT,!1,36,20),a.uniformMatrix4fv(P.u.uM,!1,z.elements),a.drawElements(a.TRIANGLES,F.n,a.UNSIGNED_SHORT,0),l.c++,l.t+=F.n/3},I=(F,z)=>(F.x-o.x)**2+(F.z-o.z)**2<z*z;if(r.vr)for(let F of this.world.barrels)F.position&&F.visible&&I(F.position,220)&&N(r.vr,F.matrix,r.vr.T);for(let F of this.ms)F.visible&&I(F.position,200)&&(F.updateMatrix(),N(this.mF,F.matrix,this.beyaz));for(let F of this.mi)F.visible&&I(F.position,110)&&(F.updateMatrix(),N(this.mM,F.matrix,this.beyaz))}if(this.araclar(t,e,i,n,r,u),r.deniz!==null){let P=this.prog("deniz"),N=this.dz,I=1/.035,F=Math.round(o.x/I)*I,z=Math.round(o.z/I)*I;L(P,N),a.vertexAttribPointer(P.a.p,3,a.FLOAT,!1,12,0),a.uniformMatrix4fv(P.u.uV,!1,e),a.uniform3f(P.u.uO,F,r.deniz,z),a.uniform3f(P.u.uC,o.x,o.y,o.z),a.uniform4fv(P.u.uF,u),a.uniform1f(P.u.uT,this.time%1e3),a.bindTexture(a.TEXTURE_2D,this.dalga),a.drawElements(a.TRIANGLES,N.n,a.UNSIGNED_SHORT,0),l.c++,l.t+=N.n/3}{let P=this.prog("gok"),N=this.dome;L(P,N),a.vertexAttribPointer(P.a.p,3,a.FLOAT,!1,20,0),a.vertexAttribPointer(P.a.u,2,a.FLOAT,!1,20,12),a.uniformMatrix4fv(P.u.uV,!1,e),a.uniform3f(P.u.uO,o.x,o.y,o.z),a.bindTexture(a.TEXTURE_2D,r.tex[r.tex.length-1].T),a.drawElements(a.TRIANGLES,N.n,a.UNSIGNED_SHORT,0),l.c++,l.t+=N.n/3}this.etkiler(t,e,i,n,r)}araclar(t,e,i,n,r,a){let o=this.gl,l=i.position,u=this.isk,h=Pe.uzak,f=Pe.yakin;if(!h)return;(h.gl!==o||f&&f.gl!==o)&&this.aracGonder();let c=null,d=this.wA=this.wA||new Float32Array(80),p=[-i.matrixWorld.elements[8],-i.matrixWorld.elements[10]],x=t.own!==void 0&&!(t.mode>1)&&!t.back,g=t.camH||0,m=Math.sin(g),v=Math.cos(g);this.cars.forEach((_,M)=>{if(!_.g.visible)return;let E=M===t.own;if(E&&t.mode===4)return;let A=_.g.position,b=A.x-l.x,S=A.z-l.z,R=Math.hypot(b,S);if(R>(n>1?200:330)||b*p[0]+S*p[1]<-6)return;if(x&&!E){let I=b*m+S*v,F=Math.abs(-b*v+S*m);if(I>-4&&I<4.3&&F<2.1)return}if(!c){c=this.prog("arac");let I=c.u;o.uniformMatrix4fv(I.uV,!1,e),o.uniform3f(I.uE,l.x,l.y,l.z),o.uniform3fv(I.uU,r.sun),o.uniform3fv(I.uG,u.G),o.uniform3fv(I.uA,u.A),o.uniform3fv(I.uB,u.B),o.uniform4fv(I.uF,a),o.bindTexture(o.TEXTURE_2D,r.env)}let y=f&&(E&&n<3||!E&&n===1&&R<9&&this.det===void 0)?f:h,w=y.m[_.car],C=c.u;_.g.updateMatrix(),d.set(_.g.matrix.elements,0);for(let I=0;I<4;I++){let F=_.wi[I*2];F?d.set(F.instanceMatrix.array.subarray(_.wi[I*2+1]*16,_.wi[I*2+1]*16+16),(I+1)*16):d.fill(0,(I+1)*16,(I+2)*16)}(y!==this.sonD||w!==this.sonM)&&(this.sonD=y,this.sonM=w),o.bindBuffer(o.ARRAY_BUFFER,w.V),o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,w.I),o.vertexAttribPointer(c.a.p,4,o.SHORT,!1,16,0),o.vertexAttribPointer(c.a.n,4,o.BYTE,!0,16,8),o.vertexAttribPointer(c.a.c,4,o.UNSIGNED_BYTE,!0,16,12),o.uniformMatrix4fv(C.uW,!1,d),o.uniform1f(C.uX,1/y.k);let T=_.pg||(_.pg=(()=>{let I=_.col.clone().convertLinearToSRGB(),F=_.col.r*.3+_.col.g*.6+_.col.b*.1;return[[I.r,I.g,I.b],F>.3?[.09,.1,.12]:[.9,.92,.94]]})()),L=_.paint.u.uH.value;o.uniform3f(C.uP,T[0][0]+L*.25,T[0][1]+L*.35,T[0][2]+L*.4),o.uniform3fv(C.uY,T[1]),o.uniform1f(C.uK,_.paint.u.uK.value),o.uniform1f(C.uD,Math.min(1,_.dm.uD.value)),o.uniform1f(C.uI,Math.min(1,_.dm.uB.value));let P=Math.min(1,_.tl.color.r);o.uniform3f(C.uL,P>.95?1:.62,P>.95?.12:.05,.05);let N=E&&t.mode===3?w.cam:w.top;o.drawElements(o.TRIANGLES,N,o.UNSIGNED_SHORT,0),this.say.c++,this.say.t+=N/3})}etkiler(t,e,i,n,r){let a=this.gl,o=i.position,l=i.matrixWorld.elements,u=l[0],h=l[1],f=l[2],c=l[4],d=l[5],p=l[6],x=-l[8],g=-l[9],m=-l[10],v=t.own===void 0?-1:t.own,_=512/1024;a.depthMask(!1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA);let M=y=>[(y*128+3)/1024,1-637/1024,(y*128+125)/1024,1-515/1024],E=this.dc=this.dc||[0,1,2,3,4,5,6].map(M),A=this.hz_=this.hz_||[...Array(32)].map((y,w)=>[(w%8+.02)/8,1-((w>>3)+.98)/8,(w%8+.98)/8,1-((w>>3)+.02)/8]);this.qn=0,(this.skD||this.skI!==this.skS)&&(this.skD=0,this.skS=this.skI,a.bindBuffer(a.ARRAY_BUFFER,this.skb),a.bufferSubData(a.ARRAY_BUFFER,0,this.sk.geometry.attributes.position.array),a.bindBuffer(a.ARRAY_BUFFER,this.ska),a.bufferSubData(a.ARRAY_BUFFER,0,this.sk.geometry.attributes.al.array)),a.enable(a.POLYGON_OFFSET_FILL),a.polygonOffset(-2,-6);{let y=this.prog("iz");if(a.uniformMatrix4fv(y.u.uV,!1,e),a.bindBuffer(a.ARRAY_BUFFER,this.skb),a.vertexAttribPointer(y.a.p,3,a.FLOAT,!1,0,0),a.bindBuffer(a.ARRAY_BUFFER,this.ska),a.vertexAttribPointer(y.a.a,1,a.FLOAT,!1,0,0),!this.ski){let w=this.sk.geometry.index;this.ski=[this.B(new Uint16Array(w.array),a.ELEMENT_ARRAY_BUFFER),w.count,a]}a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,this.ski[0]),a.drawElements(a.TRIANGLES,this.ski[1],a.UNSIGNED_SHORT,0),this.say.c++}for(let y=0;y<this.sc.n;y++)this.yer(this.sc.m,y,E[3],0,0,0,.72,i);for(let y=0;y<this.dSh.count;y++)this.yer(this.dSh,y,E[0],0,0,0,.8,i);{let y=this.pd.isik,w=y.instanceColor.array;for(let C=0;C<y.count;C++){let T=y.instanceMatrix.array,L=C*16,P=T[L+12],N=T[L+14];if((o.x-P)**2+(o.z-N)**2>8100)continue;let I=T[L+13]+.04,F=1.25;this.q4([P-F,I,N+F],[P+F,I,N+F],[P+F,I,N-F],[P-F,I,N-F],E[4],w[C*3]*.8,w[C*3+1]*.8,w[C*3+2]*.8,.25)}}if(this.dUG.instanceColor){let y=this.dUG.instanceColor.array;for(let w=0;w<this.dUG.count;w++)y[w*3]+y[w*3+1]+y[w*3+2]>.01&&this.yer(this.dUG,w,E[1],y[w*3]*1.6,y[w*3+1]*1.6,y[w*3+2]*1.6,0,i)}for(let y=0;y<this.dHL.count;y++)this.yer(this.dHL,y,E[2],.17,.165,.15,0,i);this.sw.forEach((y,w)=>{if(!y.visible)return;let C=y.scale.x,T=Math.min(1,y.material.uniforms.a.value),L=y.material.uniforms.c.value,P=y.position;this.q4([P.x-C,P.y,P.z+C],[P.x+C,P.y,P.z+C],[P.x+C,P.y,P.z-C],[P.x-C,P.y,P.z-C],E[4],L.r*T,L.g*T,L.b*T,0)});let b=this.qn;{let y=this.sp,w=y.p.array,C=y.c.array,T=y.k.array;for(let L=0;L<y.i;L++){let P=L*4,N=L*3,I=T[N+2];if(I>=0?I!==v:I<-1.5&&-I-2===v)continue;let F=w[P]-o.x,z=w[P+1]-o.y,q=w[P+2]-o.z,it=F*x+z*g+q*m;if(it<.6||it>260)continue;let st=w[P+3],ut=Math.max(.5,it-st*.45),Y=ut/it;st*=Y*.5;let gt=Math.exp(-((it*.0028)**2)),bt=o.x+F*Y,Mt=o.y+z*Y,rt=o.z+q*Y,B=T[N+1],$=Math.sin(B)*st,X=Math.cos(B)*st,V=u*X+c*$,nt=h*X+d*$,lt=f*X+p*$,ft=c*X-u*$,tt=d*X-h*$,j=p*X-f*$;this.q4([bt-V-ft,Mt-nt-tt,rt-lt-j],[bt+V-ft,Mt+nt-tt,rt+lt-j],[bt+V+ft,Mt+nt+tt,rt+lt+j],[bt-V+ft,Mt-nt+tt,rt-lt+j],A[T[N]|0],C[P]*gt,C[P+1]*gt,C[P+2]*gt,C[P+3]*gt)}}let S=(y,w,C,T,L,P,N,I,F,z,q)=>{let it=T-y,st=L-w,ut=P-C,Y=y-o.x,gt=w-o.y,bt=C-o.z,Mt=st*bt-ut*gt,rt=ut*Y-it*bt,B=it*gt-st*Y,$=Math.hypot(Mt,rt,B)||1;Mt*=N/$,rt*=N/$,B*=N/$,this.q4([y-Mt,w-rt,C-B],[y+Mt,w+rt,C+B],[T+Mt,L+rt,P+B],[T-Mt,L-rt,P-B],q,I,F,z,0)};{let y=this.spk,w=y.a.array,C=y.b.array,T=y.c.array,L=y.g.instanceCount|0;for(let P=0;P<L;P++){let N=P*4,I=P*3,F=(w[N]-o.x)*x+(w[N+1]-o.y)*g+(w[N+2]-o.z)*m;F<.4||F>130||S(C[I],C[I+1],C[I+2],w[N],w[N+1],w[N+2],Math.max(w[N+3]*1.2,F*.0016),T[I]*.6,T[I+1]*.6,T[I+2]*.6,E[6])}}{let y=this.fl,w=y.a.array,C=y.b.array,T=y.c.array;for(let L=0;L<y.i;L++){let P=L*4,N=L*3;S(w[P],w[P+1],w[P+2],C[P],C[P+1],C[P+2],w[P+3]*1.5,T[N]*.7+.12,T[N+1]*.7+.12,T[N+2]*.7+.12,A[0]),S(w[P],w[P+1],w[P+2],(w[P]+C[P])/2,(w[P+1]+C[P+1])/2,(w[P+2]+C[P+2])/2,w[P+3]*.6,.85,.9,1,A[0])}}for(let y of this.bl)if(y.m.visible){let w=y.m.geometry.attributes.position.array;for(let C=0;C<14;C++){let T=C*6;this.q4([w[T],w[T+1],w[T+2]],[w[T+3],w[T+4],w[T+5]],[w[T+9],w[T+10],w[T+11]],[w[T+6],w[T+7],w[T+8]],E[5],.75,.88,1,0)}}{let y=this.deb.m,w=y.instanceMatrix.array,C=y.instanceColor.array;for(let T=0;T<y.count;T++){let L=T*16,P=w[L+12],N=w[L+13],I=w[L+14];if((o.x-P)**2+(o.z-I)**2>6400)continue;let F=w[L]/2,z=w[L+1]/2,q=w[L+2]/2,it=w[L+8]*.35,st=w[L+9]*.35,ut=w[L+10]*.35,Y=.75+.35*Math.abs(w[L+5])/(Math.hypot(w[L+4],w[L+5],w[L+6])||1);this.q4([P-F+it,N-z+st,I-q+ut],[P+F+it,N+z+st,I+q+ut],[P+F-it,N+z-st,I+q-ut],[P-F-it,N-z-st,I-q-ut],E[5],Math.sqrt(C[T*3])*Y,Math.sqrt(C[T*3+1])*Y,Math.sqrt(C[T*3+2])*Y,1)}}let R=this.qn;a.bindBuffer(a.ARRAY_BUFFER,this.sb),R&&a.bufferSubData(a.ARRAY_BUFFER,0,this.af.subarray(0,R*24)),this.bas("efekt",0,b,this.atl,e),a.disable(a.POLYGON_OFFSET_FILL),this.duman(e,o,u,h,f,c,d,p,x,g,m,n,b,R);{let y=null,w=(C,T,L)=>{y||(y=this.prog("kure"),a.uniformMatrix4fv(y.u.uV,!1,e),a.uniform3f(y.u.uE,o.x,o.y,o.z),a.bindBuffer(a.ARRAY_BUFFER,this.kr.v),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,this.kr.i),a.vertexAttribPointer(y.a.p,3,a.FLOAT,!1,0,0)),a.uniformMatrix4fv(y.u.uM,!1,C.elements),a.uniform3f(y.u.uC,T.r*L,T.g*L,T.b*L),a.drawElements(a.TRIANGLES,this.kr.n,a.UNSIGNED_SHORT,0),this.say.c++};this.cars.forEach((C,T)=>{C.S.visible&&C.g.visible&&!(T===v&&t.mode>1)&&(C.S.updateMatrix(),dm.multiplyMatrices(C.g.matrix,C.S.matrix),w(dm,C.sh.uniforms.c.value,1.1+C.blk))});for(let C of this.domes)C.visible&&(C.updateMatrix(),w(C.matrix,this.domeM.uniforms.c.value,1.2));for(let C of this.wave.concat(this.rm))C.visible&&(C.updateMatrix(),w(C.matrix,C.material.uniforms.c.value,Math.min(1.4,C.material.uniforms.a.value*3)))}a.disable(a.BLEND),a.depthMask(!0)}duman(t,e,i,n,r,a,o,l,u,h,f,c,d,p){let x=this.gl,g=this.flip,m=g.g.instanceCount|0,v=Qs[xt.theme],_=this.af,M=this.au,E=g.p.array,A=g.k.array,b=g.c.array,S=0,R=c>2?26:c>1?40:70;if(m&&(!this.pat&&Pe.tex.patlama&&(this.pat=this.doku(Pe.tex.patlama.image,{opak:1})),this.pat)){for(let y=Math.max(0,m-R);y<m;y++){let w=y*4,C=E[w]-e.x,T=E[w+1]-e.y,L=E[w+2]-e.z,P=C*u+T*h+L*f;if(P<1.3||P>240)continue;let N=E[w+3],I=Math.max(.6,P-N*.35)/P;N*=I*.5;let F=e.x+C*I,z=e.y+T*I,q=e.z+L*I,it=A[w+1],st=Math.sin(it)*N,ut=Math.cos(it)*N,Y=Math.max(0,Math.min(35,A[w]))|0,gt=Y%6,bt=5-(Y/6|0),Mt=(gt+.01)/6,rt=(gt+.99)/6;if(A[w+2]<0){let ft=Mt;Mt=rt,rt=ft}let B=(bt+.01)/6,$=(bt+.99)/6,X=Math.min(1,b[w+3])*Math.min(1,(P-1.3)/4),V=Math.sqrt(b[w])*255,nt=Math.sqrt(b[w+1])*255,lt=Math.sqrt(b[w+2])*255;for(let ft=0;ft<4;ft++){let tt=ft===1||ft===2?1:-1,j=ft>1?1:-1,ot=S*28+ft*7,At=(ot+5)*4;_[ot]=F+(i*ut+a*st)*tt+(a*ut-i*st)*j,_[ot+1]=Math.max(z+(n*ut+o*st)*tt+(o*ut-n*st)*j,z-N*2),_[ot+2]=q+(r*ut+l*st)*tt+(l*ut-r*st)*j,_[ot+3]=tt>0?rt:Mt,_[ot+4]=j>0?$:B,M[At]=V,M[At+1]=nt,M[At+2]=lt,M[At+3]=X*255,_[ot+6]=A[w+3]}S++}if(S){this.db=this.db&&this.db.g===x?this.db:{g:x,b:this.B(Ja*4*28/8,x.ARRAY_BUFFER,x.DYNAMIC_DRAW)};let y=this.sb;this.sb=this.db.b,x.bindBuffer(x.ARRAY_BUFFER,this.sb),x.bufferSubData(x.ARRAY_BUFFER,0,_.subarray(0,S*28));let w=this.prog("duman"),C=this.isk;x.uniform3f(w.u.amb,Math.sqrt(C.A[0])*.75,Math.sqrt(C.A[1])*.75,Math.sqrt(C.A[2])*.75),x.uniform3f(w.u.sun,Math.sqrt(C.G[0])*.6,Math.sqrt(C.G[1])*.6,Math.sqrt(C.G[2])*.6),this.bas("duman",0,S,this.pat,t),this.sb=y}}this.bas("efekt",d,p,this.atl,t)}},gm=()=>Promise.all([mm("uzak").then(s=>{Pe.uzak=s,Pe.car=Pe.car||{meta:s.meta,m:s.meta.map(()=>({paint:[],w0:[]}))}}),new Promise((s,t)=>{if(Pe.tex.patlama)return s();new Ws().load("v/h/patlama.jpg",e=>{Pe.tex.patlama=e,s()},void 0,()=>t(Error("patlama")))})]),bm=()=>Pe.yakin?Promise.resolve():mm("yakin").then(s=>{Pe.yakin=s});var ax=[["H\u0131z",s=>(s.top-58)/10],["\u0130vme",s=>(s.acc-19)/15],["Yol tutu\u015F",s=>(s.grip-36)/23],["Z\u0131rh",s=>s.hp/330],["Drift",s=>s.dr/1.65]],Hc=class{constructor(t,e,i,n){this.o=e,this.xp=i,this.on=n;let r=this.cv=be("canvas","gcv");r.setAttribute("aria-label","Se\xE7ili ara\xE7"),this.nm=be("b","gn"),this.tg=be("span","gt"),this.kl=be("p","gk");let a=(u,h,f)=>{let c=be("button","",u);return c.type="button",c.setAttribute("aria-label",f),c.onclick=h,c};this.cm=be("div","gst"),this.list=be("div","gl",...Qe.map((u,h)=>{let f=be("button","gc",be("b","",u.name),be("span","",u.tag));return f.type="button",f.onclick=()=>this.pick(h),f}));let o=(u,h,f)=>be("div","gr",be("small","",f),be("div","gsw",...h.map((c,d)=>{let p=be("button");return p.type="button",p._k=u,p._i=d,p.style.background=c==="oto"?"linear-gradient(135deg,#a3161c,#12427e)":c||"#3a4046",p.setAttribute("aria-label",f+" "+(d+1)),p.onclick=()=>{this.o[u]=d,this.draw(1)},p}))),l=(u,h,f)=>{let c=be("b"),d=be("div","gr gop",be("small","",f),be("div","",a("\u2039",()=>p(-1),"\xD6nceki "+f),c,a("\u203A",()=>p(1),"Sonraki "+f))),p=x=>{this.o[u]=(this.o[u]+x+h.length)%h.length,this.draw(1)};return d._u=()=>{c.textContent=h[this.o[u]]},d};this.ops=[l("kap",Np,"Kaplama"),l("rim",Dp,"Jant")],this.sws=[o("col",wi.slice(0,10),"Renk"),o("neon",Xa.map(u=>u[1]),"Neon"),o("nit",fc.map(u=>u[1]),"Nitro")],t.replaceChildren(be("div","gv",r,be("div","gh",this.nm,this.tg),a("\u2039",()=>this.nav(-1),"\xD6nceki ara\xE7"),a("\u203A",()=>this.nav(1),"Sonraki ara\xE7")),this.kl,this.cm,this.list,...this.sws,...this.ops),t.querySelectorAll(".gv>button")[0].className="gp",t.querySelectorAll(".gv>button")[1].className="gp r",this.see=e.car,this.draw()}open(t){return this.xp()>=Qe[t].xp}nav(t){this.pick((this.see+t+Qe.length)%Qe.length)}pick(t){this.see=t,this.open(t)?(this.o.car=t,this.draw(1)):this.draw()}draw(t){let e=Qe[this.see],i=Qe[this.o.car],n=this.open(this.see);this.nm.textContent=e.name,this.tg.textContent=e.tag,this.kl.textContent=n?"":`Kilitli: ${e.xp.toLocaleString("tr")} puanda a\xE7\u0131l\u0131r. \u015Eu an ${this.xp().toLocaleString("tr")} puan\u0131n var.`,this.cm.replaceChildren(...ax.map(([r,a])=>{let o=Math.max(.04,Math.min(1,a(e))),l=Math.max(.04,Math.min(1,a(i))),u=be("u"),h=be("i");return u.style.width=o*100+"%",h.style.left=l*100+"%",be("div","",be("small","",r),be("p","",u,this.see!==this.o.car?h:null))})),[...this.list.children].forEach((r,a)=>{r.className="gc"+(a===this.see?" on":"")+(this.open(a)?"":" kl")});for(let r of this.sws)for(let a of r.lastChild.children)a.classList.toggle("on",this.o[a._k]===a._i);for(let r of this.ops)r._u();t===1&&this.on(this.o)}async start(){if(this.raf||this.go)return;this.go=1;try{if(await bc(!1),!this.go)return;this.sr||(this.sr=new Cc(this.cv)),bc(!0).catch(()=>{})}catch{this.cv.style.display="none",this.go=0;return}if(this.go=0,this.raf)return;let t=performance.now(),e=i=>{this.raf=requestAnimationFrame(e),this.sr.set({...this.o,car:this.see}),this.sr.draw(Math.min(.1,(i-t)/1e3)),t=i};this.raf=requestAnimationFrame(e)}stop(){this.go=0,cancelAnimationFrame(this.raf),this.raf=0}},ns=s=>({car:Math.max(0,Math.min(Qe.length-1,s.car|0)),col:Math.max(0,Math.min(9,s.col|0)),rim:Math.max(0,Math.min(3,s.rim|0)),neon:Math.max(0,Math.min(6,s.neon|0)),kap:Math.max(0,Math.min(5,s.kap|0)),nit:Math.max(0,Math.min(3,s.nit|0))});var xm=6,ox=s=>String(s||"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,12)||"Oyuncu",sf=(s,t,e)=>Math.max(t,Math.min(e,s)),vm=["kolay","orta","zor"];var Wc=class{constructor(t,e,i,n=!0){this.room=t,this.h=e,this.cfg={pist:0,bots:7,diff:"orta",laps:3,...i},this.pl=[],this.sim=null,this.mode="lobi",this.no=0,this.dur=!1,this.durAd="",this.q=[],this.sT=this.hT=this.hN=this.son=0;let r=this.ben={id:"ben",on:!0,yerel:!0,car:0,col:1,in:{st:0,g:0,b:0,n:0}};this.tel={joined:!1,direct:!0,ping:0,rtc(){},stop(){},send:a=>this.al(r,a)},this.net=n?new Dc(t,{status:a=>e.durum&&e.durum(a),leave:a=>{let o=this.bul(a);o&&(o.on=!1,o.sc&&(o.sc.away=!0),this.it())},back:a=>{let o=this.bul(a);o&&(o.on=!0,o.sc&&(o.sc.away=!1),this.surdur(o),this.it())},msg:(a,o)=>{let l=this.bul(a);if(o.t==="hi"){if(o.ekran||o.cagir)return;if(!l){if(this.pl.length>=xm){let u=this.mode==="lobi"?this.pl.findIndex(h=>!h.on):-1;if(u<0)return this.net.send(a,{t:"dolu",n:xm});this.pl.splice(u,1)}l={id:a.id,in:{st:0,g:0,b:0,n:0}}}l.c=a}l&&this.al(l,o)}}):null}bul(t){return this.pl.find(e=>e.id===t.id)}canli(){return this.pl.filter(t=>t.on)}ver(t,e,i){t.yerel?this.h.msg(e):this.net&&t.c&&this.net.send(t.c,e,i)}yarista(t){return t.sc&&t.rc===this.no}botSinir(){return 12-Math.max(1,this.canli().length)}al(t,e){let i=e.t,n=t===this.ben;if(i==="hi"){let r=!this.pl.includes(t);if(r&&this.pl.push(t),t.on=!0,t.sq=0,t.sc&&(t.sc.away=!1),t.name=ox(e.name),this.mode!=="yaris"||r){let a=ns(e),o=u=>!this.pl.some(h=>h!==t&&h.col===u),l=t.col;if(Qe[a.car].xp>(+e.xp||0)&&(a.car=0),Object.assign(t,a),!o(t.col))for(t.col=!r&&o(l)?l:0;!o(t.col);)t.col++}return this.surdur(t),this.it()}if(this.pl.includes(t)){if(i==="in"){let r=e.v;if(!Array.isArray(r)||r[4]<=t.sq)return;t.sq=+r[4]||0;let a=+r[0];t.in.st=isFinite(a)?sf(a,-1,1):0,t.in.g=r[1]?1:0,t.in.b=r[2]?1:0,t.in.n=r[3]?1:0;return}if(i==="a"){if(this.mode!=="yaris"||!this.yarista(t)||this.dur)return;e.k==="f"?this.sim.use(t.sc):e.k==="b"?this.sim.use(t.sc,!0):e.k==="c"&&this.sim.cycle(t.sc);return}if(i==="durdur")return this.durdur(!!e.on,t.name);if(i==="hz"){t.hz=e.p;return}if(i==="ayril")return n?this.kapat():(t.c.on=t.c.known=!1,t.on=!1,t.sc&&(t.sc.away=!0),this.mode==="lobi"&&this.pl.splice(this.pl.indexOf(t),1),this.it());n&&(i==="set"&&this.mode!=="yaris"?this.ayar(e.k,e.d>0?1:-1):i==="go"&&this.mode!=="yaris"?this.hazirla():i==="lob"&&this.mode!=="lobi"&&this.lobi())}}ayar(t,e){let i=this.cfg;t==="bot"&&(i.bots=sf(Math.min(i.bots,this.botSinir())+e,0,this.botSinir())),t==="zor"&&(i.diff=vm[(vm.indexOf(i.diff)+e+3)%3]),t==="tur"&&(i.laps=sf(i.laps+e,1,9)),t==="pist"&&(i.pist=(i.pist+e+ki.length)%ki.length),this.it()}it(){let t={...this.cfg,bots:Math.min(this.cfg.bots,this.botSinir())},e=this.pl.map(i=>[i.name,i.car,i.col,i.on?1:0]);for(let i of this.canli())this.ver(i,{t:"lob",tel:1,me:{n:this.pl.indexOf(i)+1,name:i.name,tv:-1,ph:1,hz:i.hz,...ns(i)},cap:i===this.ben,mode:this.mode,cfg:t,tvs:[],pl:e})}hazirla(){if(this.bT)return;let t=Date.now(),e=()=>{let i=this.canli().filter(n=>n.hz!==this.cfg.pist);if(!i.length||!i.includes(this.ben)&&Date.now()-t>2e4)return clearInterval(this.bT),this.bT=0,this.bilgi(""),this.basla(),!0;this.bilgi(i.includes(this.ben)?"Pist y\xFCkleniyor\u2026":i.map(n=>n.name).join(", ")+" pisti y\xFCkl\xFCyor\u2026")};e()||(this.bT=setInterval(e,250))}bilgi(t){if(t!==this.bM){this.bM=t;for(let e of this.canli())this.ver(e,{t:"bilgi",m:t})}}basla(){let t=this.canli();this.mode="yaris",this.dur=!1,this.no++,this.son=0,this.q=[],this.sim=new hc(t.map(e=>({id:e.id,name:e.name,...ns(e)})),{track:this.cfg.pist,bots:Math.min(this.cfg.bots,this.botSinir()),diff:this.cfg.diff,laps:this.cfg.laps}),t.forEach((e,i)=>{e.sc=this.sim.car(e.id),e.sc.in=e.in={st:0,g:0,b:0,n:0},e.sc.num=t.length>1?i+1:0,e.rc=this.no});for(let e of t)this.ver(e,this.basMsg(e));this.it()}basMsg(t){return{t:"start",view:!0,cars:this.sim.cars.map(e=>({n:e.n,...ns(e),col:e.col,name:e.name,human:e.human,num:e.num||0})),me:t.sc.n,laps:this.cfg.laps,track:this.cfg.pist,no:this.no}}surdur(t){this.mode==="yaris"&&this.yarista(t)&&(this.ver(t,this.basMsg(t)),this.dur&&this.ver(t,{t:"dur",on:1,ad:this.durAd}))}durdur(t,e){if(t=t&&this.mode==="yaris",t!==this.dur){this.dur=t,this.durAd=t?e:"";for(let i of this.canli())this.ver(i,{t:"dur",on:t?1:0,ad:this.durAd})}}lobi(){this.durdur(!1),this.mode="lobi",this.sim=null,this.pl=this.pl.filter(t=>t.on),this.it()}kapat(){clearInterval(this.bT);for(let e of this.canli())e.yerel||this.ver(e,{t:"kapandi"});this.mode="lobi",this.sim=null,this.pl=[];let t=this.net;this.net=null,t&&setTimeout(()=>t.stop(),500)}yalniz(){return this.canli().length<2}adim(t){let e=this.sim;if(!e||this.mode!=="yaris"||this.dur)return e;let i=Math.max(1,Math.ceil(t/.0168));for(let r=0;r<i;r++)e.step(t/i);let n=e.ev;return e.ev=[],n.length&&this.h.msg({t:"e",e:n}),this.yay(t,n),e.over&&(this.son+=t)>2.6&&this.bitir(),e}yay(t,e){let i=this.canli().filter(a=>!a.yerel&&this.yarista(a));if(this.hT+=t,this.sT+=t,this.hT>.066){this.hT=0,this.hN++,this.yarista(this.ben)&&this.ver(this.ben,{t:"h",...this.gosterge(this.ben.sc)});for(let a of i)this.hN%(this.net.direct(a.c)?2:5)===0&&this.ver(a,{t:"h",...this.gosterge(a.sc)})}if(!i.length)return;for(let a of e){let o={};for(let l in a)o[l]=typeof a[l]=="number"?Math.round(a[l]*10)/10:a[l];this.q.push(o)}if(this.sT<=(i.length>3?.049:.033))return;this.sT=0;let n=this.q,r=Op(this.sim);this.q=[];for(let a of i){let o=a.c;this.net.direct(o)?(this.ver(a,{t:"s",s:r},!0),n.length&&this.ver(a,{t:"e",e:n})):(o.eq=(o.eq||[]).concat(n).slice(-60),(o.sk=(o.sk||0)+1)%4===0&&(this.ver(a,{t:"s",s:r}),o.eq.length&&(this.ver(a,{t:"e",e:o.eq}),o.eq=[])))}}gosterge(t){return Bp(t,this.cfg.laps,this.sim.cars.length)}bitir(){let t=this.sim;if(t.cars.every(i=>!i.human||i.done))for(let i=0;i<1500&&!t.cars.every(n=>n.done);i++)t.step(1/30),t.ev=[];let e=[...t.cars].sort((i,n)=>i.pos-n.pos).map(i=>[i.name,i.col,i.done?hm(i.done):"\u2014",i.human?1:0,i.n]);this.mode="sonuc";for(let i of this.canli())this.ver(i,{t:"res",res:e,pos:this.yarista(i)?i.sc.pos:0,pts:this.yarista(i)?i.sc.pts:0,id:this.room+this.no+Math.round(t.t*100)});this.it()}};var Kr=function(s,t){let n=s,r=Za[t],a=null,o=0,l=null,u=[],h={},f=function(b,S){o=n*4+17,a=(function(R){let y=new Array(R);for(let w=0;w<R;w+=1){y[w]=new Array(R);for(let C=0;C<R;C+=1)y[w][C]=null}return y})(o),c(0,0),c(o-7,0),c(0,o-7),x(),p(),m(b,S),n>=7&&g(b),l==null&&(l=M(n,r,u)),v(l,S)},c=function(b,S){for(let R=-1;R<=7;R+=1)if(!(b+R<=-1||o<=b+R))for(let y=-1;y<=7;y+=1)S+y<=-1||o<=S+y||(0<=R&&R<=6&&(y==0||y==6)||0<=y&&y<=6&&(R==0||R==6)||2<=R&&R<=4&&2<=y&&y<=4?a[b+R][S+y]=!0:a[b+R][S+y]=!1)},d=function(){let b=0,S=0;for(let R=0;R<8;R+=1){f(!0,R);let y=Ts.getLostPoint(h);(R==0||b>y)&&(b=y,S=R)}return S},p=function(){for(let b=8;b<o-8;b+=1)a[b][6]==null&&(a[b][6]=b%2==0);for(let b=8;b<o-8;b+=1)a[6][b]==null&&(a[6][b]=b%2==0)},x=function(){let b=Ts.getPatternPosition(n);for(let S=0;S<b.length;S+=1)for(let R=0;R<b.length;R+=1){let y=b[S],w=b[R];if(a[y][w]==null)for(let C=-2;C<=2;C+=1)for(let T=-2;T<=2;T+=1)C==-2||C==2||T==-2||T==2||C==0&&T==0?a[y+C][w+T]=!0:a[y+C][w+T]=!1}},g=function(b){let S=Ts.getBCHTypeNumber(n);for(let R=0;R<18;R+=1){let y=!b&&(S>>R&1)==1;a[Math.floor(R/3)][R%3+o-8-3]=y}for(let R=0;R<18;R+=1){let y=!b&&(S>>R&1)==1;a[R%3+o-8-3][Math.floor(R/3)]=y}},m=function(b,S){let R=r<<3|S,y=Ts.getBCHTypeInfo(R);for(let w=0;w<15;w+=1){let C=!b&&(y>>w&1)==1;w<6?a[w][8]=C:w<8?a[w+1][8]=C:a[o-15+w][8]=C}for(let w=0;w<15;w+=1){let C=!b&&(y>>w&1)==1;w<8?a[8][o-w-1]=C:w<9?a[8][15-w-1+1]=C:a[8][15-w-1]=C}a[o-8][8]=!b},v=function(b,S){let R=-1,y=o-1,w=7,C=0,T=Ts.getMaskFunction(S);for(let L=o-1;L>0;L-=2)for(L==6&&(L-=1);;){for(let P=0;P<2;P+=1)if(a[y][L-P]==null){let N=!1;C<b.length&&(N=(b[C]>>>w&1)==1),T(y,L-P)&&(N=!N),a[y][L-P]=N,w-=1,w==-1&&(C+=1,w=7)}if(y+=R,y<0||o<=y){y-=R,R=-R;break}}},_=function(b,S){let R=0,y=0,w=0,C=new Array(S.length),T=new Array(S.length);for(let I=0;I<S.length;I+=1){let F=S[I].dataCount,z=S[I].totalCount-F;y=Math.max(y,F),w=Math.max(w,z),C[I]=new Array(F);for(let ut=0;ut<C[I].length;ut+=1)C[I][ut]=255&b.getBuffer()[ut+R];R+=F;let q=Ts.getErrorCorrectPolynomial(z),st=$a(C[I],q.getLength()-1).mod(q);T[I]=new Array(q.getLength()-1);for(let ut=0;ut<T[I].length;ut+=1){let Y=ut+st.getLength()-T[I].length;T[I][ut]=Y>=0?st.getAt(Y):0}}let L=0;for(let I=0;I<S.length;I+=1)L+=S[I].totalCount;let P=new Array(L),N=0;for(let I=0;I<y;I+=1)for(let F=0;F<S.length;F+=1)I<C[F].length&&(P[N]=C[F][I],N+=1);for(let I=0;I<w;I+=1)for(let F=0;F<S.length;F+=1)I<T[F].length&&(P[N]=T[F][I],N+=1);return P},M=function(b,S,R){let y=ym.getRSBlocks(b,S),w=_m();for(let T=0;T<R.length;T+=1){let L=R[T];w.put(L.getMode(),4),w.put(L.getLength(),Ts.getLengthInBits(L.getMode(),b)),L.write(w)}let C=0;for(let T=0;T<y.length;T+=1)C+=y[T].dataCount;if(w.getLengthInBits()>C*8)throw"code length overflow. ("+w.getLengthInBits()+">"+C*8+")";for(w.getLengthInBits()+4<=C*8&&w.put(0,4);w.getLengthInBits()%8!=0;)w.putBit(!1);for(;!(w.getLengthInBits()>=C*8||(w.put(236,8),w.getLengthInBits()>=C*8));)w.put(17,8);return _(w,y)};h.addData=function(b,S){S=S||"Byte";let R=null;switch(S){case"Numeric":R=lx(b);break;case"Alphanumeric":R=cx(b);break;case"Byte":R=hx(b);break;case"Kanji":R=ux(b);break;default:throw"mode:"+S}u.push(R),l=null},h.isDark=function(b,S){if(b<0||o<=b||S<0||o<=S)throw b+","+S;return a[b][S]},h.getModuleCount=function(){return o},h.make=function(){if(n<1){let b=1;for(;b<40;b++){let S=ym.getRSBlocks(b,r),R=_m();for(let w=0;w<u.length;w++){let C=u[w];R.put(C.getMode(),4),R.put(C.getLength(),Ts.getLengthInBits(C.getMode(),b)),C.write(R)}let y=0;for(let w=0;w<S.length;w++)y+=S[w].dataCount;if(R.getLengthInBits()<=y*8)break}n=b}f(!1,d())},h.createTableTag=function(b,S){b=b||2,S=typeof S>"u"?b*4:S;let R="";R+='<table style="',R+=" border-width: 0px; border-style: none;",R+=" border-collapse: collapse;",R+=" padding: 0px; margin: "+S+"px;",R+='">',R+="<tbody>";for(let y=0;y<h.getModuleCount();y+=1){R+="<tr>";for(let w=0;w<h.getModuleCount();w+=1)R+='<td style="',R+=" border-width: 0px; border-style: none;",R+=" border-collapse: collapse;",R+=" padding: 0px; margin: 0px;",R+=" width: "+b+"px;",R+=" height: "+b+"px;",R+=" background-color: ",R+=h.isDark(y,w)?"#000000":"#ffffff",R+=";",R+='"/>';R+="</tr>"}return R+="</tbody>",R+="</table>",R},h.createSvgTag=function(b,S,R,y){let w={};typeof arguments[0]=="object"&&(w=arguments[0],b=w.cellSize,S=w.margin,R=w.alt,y=w.title),b=b||2,S=typeof S>"u"?b*4:S,R=typeof R=="string"?{text:R}:R||{},R.text=R.text||null,R.id=R.text?R.id||"qrcode-description":null,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-title":null;let C=h.getModuleCount()*b+S*2,T,L,P,N,I="",F;for(F="l"+b+",0 0,"+b+" -"+b+",0 0,-"+b+"z ",I+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',I+=w.scalable?"":' width="'+C+'px" height="'+C+'px"',I+=' viewBox="0 0 '+C+" "+C+'" ',I+=' preserveAspectRatio="xMinYMin meet"',I+=y.text||R.text?' role="img" aria-labelledby="'+E([y.id,R.id].join(" ").trim())+'"':"",I+=">",I+=y.text?'<title id="'+E(y.id)+'">'+E(y.text)+"</title>":"",I+=R.text?'<description id="'+E(R.id)+'">'+E(R.text)+"</description>":"",I+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',I+='<path d="',P=0;P<h.getModuleCount();P+=1)for(N=P*b+S,T=0;T<h.getModuleCount();T+=1)h.isDark(P,T)&&(L=T*b+S,I+="M"+L+","+N+F);return I+='" stroke="transparent" fill="black"/>',I+="</svg>",I},h.createDataURL=function(b,S){b=b||2,S=typeof S>"u"?b*4:S;let R=h.getModuleCount()*b+S*2,y=S,w=R-S;return mx(R,R,function(C,T){if(y<=C&&C<w&&y<=T&&T<w){let L=Math.floor((C-y)/b),P=Math.floor((T-y)/b);return h.isDark(P,L)?0:1}else return 1})},h.createImgTag=function(b,S,R){b=b||2,S=typeof S>"u"?b*4:S;let y=h.getModuleCount()*b+S*2,w="";return w+="<img",w+=' src="',w+=h.createDataURL(b,S),w+='"',w+=' width="',w+=y,w+='"',w+=' height="',w+=y,w+='"',R&&(w+=' alt="',w+=E(R),w+='"'),w+="/>",w};let E=function(b){let S="";for(let R=0;R<b.length;R+=1){let y=b.charAt(R);switch(y){case"<":S+="&lt;";break;case">":S+="&gt;";break;case"&":S+="&amp;";break;case'"':S+="&quot;";break;default:S+=y;break}}return S},A=function(b){b=typeof b>"u"?2:b;let R=h.getModuleCount()*1+b*2,y=b,w=R-b,C,T,L,P,N,I={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},F={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},z="";for(C=0;C<R;C+=2){for(L=Math.floor((C-y)/1),P=Math.floor((C+1-y)/1),T=0;T<R;T+=1)N="\u2588",y<=T&&T<w&&y<=C&&C<w&&h.isDark(L,Math.floor((T-y)/1))&&(N=" "),y<=T&&T<w&&y<=C+1&&C+1<w&&h.isDark(P,Math.floor((T-y)/1))?N+=" ":N+="\u2588",z+=b<1&&C+1>=w?F[N]:I[N];z+=`
`}return R%2&&b>0?z.substring(0,z.length-R-1)+Array(R+1).join("\u2580"):z.substring(0,z.length-1)};return h.createASCII=function(b,S){if(b=b||1,b<2)return A(S);b-=1,S=typeof S>"u"?b*2:S;let R=h.getModuleCount()*b+S*2,y=S,w=R-S,C,T,L,P,N=Array(b+1).join("\u2588\u2588"),I=Array(b+1).join("  "),F="",z="";for(C=0;C<R;C+=1){for(L=Math.floor((C-y)/b),z="",T=0;T<R;T+=1)P=1,y<=T&&T<w&&y<=C&&C<w&&h.isDark(L,Math.floor((T-y)/b))&&(P=0),z+=P?N:I;for(L=0;L<b;L+=1)F+=z+`
`}return F.substring(0,F.length-1)},h.renderTo2dContext=function(b,S){S=S||2;let R=h.getModuleCount();for(let y=0;y<R;y++)for(let w=0;w<R;w++)b.fillStyle=h.isDark(y,w)?"black":"white",b.fillRect(w*S,y*S,S,S)},h};Kr.stringToBytes=function(s){let t=[];for(let e=0;e<s.length;e+=1){let i=s.charCodeAt(e);t.push(i&255)}return t};Kr.createStringToBytes=function(s,t){let e=(function(){let n=dx(s),r=function(){let l=n.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=n.read();if(l==-1)break;let u=r(),h=r(),f=r(),c=String.fromCharCode(l<<8|u),d=h<<8|f;o[c]=d,a+=1}if(a!=t)throw a+" != "+t;return o})(),i=63;return function(n){let r=[];for(let a=0;a<n.length;a+=1){let o=n.charCodeAt(a);if(o<128)r.push(o);else{let l=e[n.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var Ni={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Za={L:1,M:0,Q:3,H:2},ws={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ts=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,n={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return n.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^i},n.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},n.getPatternPosition=function(a){return s[a-1]},n.getMaskFunction=function(a){switch(a){case ws.PATTERN000:return function(o,l){return(o+l)%2==0};case ws.PATTERN001:return function(o,l){return o%2==0};case ws.PATTERN010:return function(o,l){return l%3==0};case ws.PATTERN011:return function(o,l){return(o+l)%3==0};case ws.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case ws.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case ws.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case ws.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},n.getErrorCorrectPolynomial=function(a){let o=$a([1],0);for(let l=0;l<a;l+=1)o=o.multiply($a([1,As.gexp(l)],0));return o},n.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Ni.MODE_NUMBER:return 10;case Ni.MODE_ALPHA_NUM:return 9;case Ni.MODE_8BIT_BYTE:return 8;case Ni.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Ni.MODE_NUMBER:return 12;case Ni.MODE_ALPHA_NUM:return 11;case Ni.MODE_8BIT_BYTE:return 16;case Ni.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Ni.MODE_NUMBER:return 14;case Ni.MODE_ALPHA_NUM:return 13;case Ni.MODE_8BIT_BYTE:return 16;case Ni.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},n.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let c=0;c<o;c+=1){let d=0,p=a.isDark(f,c);for(let x=-1;x<=1;x+=1)if(!(f+x<0||o<=f+x))for(let g=-1;g<=1;g+=1)c+g<0||o<=c+g||x==0&&g==0||p==a.isDark(f+x,c+g)&&(d+=1);d>5&&(l+=3+d-5)}for(let f=0;f<o-1;f+=1)for(let c=0;c<o-1;c+=1){let d=0;a.isDark(f,c)&&(d+=1),a.isDark(f+1,c)&&(d+=1),a.isDark(f,c+1)&&(d+=1),a.isDark(f+1,c+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let c=0;c<o-6;c+=1)a.isDark(f,c)&&!a.isDark(f,c+1)&&a.isDark(f,c+2)&&a.isDark(f,c+3)&&a.isDark(f,c+4)&&!a.isDark(f,c+5)&&a.isDark(f,c+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let c=0;c<o-6;c+=1)a.isDark(c,f)&&!a.isDark(c+1,f)&&a.isDark(c+2,f)&&a.isDark(c+3,f)&&a.isDark(c+4,f)&&!a.isDark(c+5,f)&&a.isDark(c+6,f)&&(l+=40);let u=0;for(let f=0;f<o;f+=1)for(let c=0;c<o;c+=1)a.isDark(c,f)&&(u+=1);let h=Math.abs(100*u/o/o-50)/5;return l+=h*10,l},n})(),As=(function(){let s=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)s[i]=1<<i;for(let i=8;i<256;i+=1)s[i]=s[i-4]^s[i-5]^s[i-6]^s[i-8];for(let i=0;i<255;i+=1)t[s[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return s[i]},e})(),$a=function(s,t){if(typeof s.length>"u")throw s.length+"/"+t;let e=(function(){let n=0;for(;n<s.length&&s[n]==0;)n+=1;let r=new Array(s.length-n+t);for(let a=0;a<s.length-n;a+=1)r[a]=s[a+n];return r})(),i={};return i.getAt=function(n){return e[n]},i.getLength=function(){return e.length},i.multiply=function(n){let r=new Array(i.getLength()+n.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<n.getLength();o+=1)r[a+o]^=As.gexp(As.glog(i.getAt(a))+As.glog(n.getAt(o)));return $a(r,0)},i.mod=function(n){if(i.getLength()-n.getLength()<0)return i;let r=As.glog(i.getAt(0))-As.glog(n.getAt(0)),a=new Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<n.getLength();o+=1)a[o]^=As.gexp(As.glog(n.getAt(o))+r);return $a(a,0).mod(n)},i},ym=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(n,r){let a={};return a.totalCount=n,a.dataCount=r,a},e={},i=function(n,r){switch(r){case Za.L:return s[(n-1)*4+0];case Za.M:return s[(n-1)*4+1];case Za.Q:return s[(n-1)*4+2];case Za.H:return s[(n-1)*4+3];default:return}};return e.getRSBlocks=function(n,r){let a=i(n,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+n+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let u=0;u<o;u+=1){let h=a[u*3+0],f=a[u*3+1],c=a[u*3+2];for(let d=0;d<h;d+=1)l.push(t(f,c))}return l},e})(),_m=function(){let s=[],t=0,e={};return e.getBuffer=function(){return s},e.getAt=function(i){let n=Math.floor(i/8);return(s[n]>>>7-i%8&1)==1},e.put=function(i,n){for(let r=0;r<n;r+=1)e.putBit((i>>>n-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let n=Math.floor(t/8);s.length<=n&&s.push(0),i&&(s[n]|=128>>>t%8),t+=1},e},lx=function(s){let t=Ni.MODE_NUMBER,e=s,i={};i.getMode=function(){return t},i.getLength=function(a){return e.length},i.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(n(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(n(o.substring(l,l+1)),4):o.length-l==2&&a.put(n(o.substring(l,l+2)),7))};let n=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},cx=function(s){let t=Ni.MODE_ALPHA_NUM,e=s,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(n(a.charAt(o))*45+n(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(n(a.charAt(o)),6)};let n=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},hx=function(s){let t=Ni.MODE_8BIT_BYTE,e=s,i=Kr.stringToBytes(s),n={};return n.getMode=function(){return t},n.getLength=function(r){return i.length},n.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},n},ux=function(s){let t=Ni.MODE_KANJI,e=s,i=Kr.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let n=i(s),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(n.length/2)},r.write=function(a){let o=n,l=0;for(;l+1<o.length;){let u=(255&o[l])<<8|255&o[l+1];if(33088<=u&&u<=40956)u-=33088;else if(57408<=u&&u<=60351)u-=49472;else throw"illegal char at "+(l+1)+"/"+u;u=(u>>>8&255)*192+(u&255),a.put(u,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Mm=function(){let s=[],t={};return t.writeByte=function(e){s.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,n){i=i||0,n=n||e.length;for(let r=0;r<n;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return s},t.toString=function(){let e="";e+="[";for(let i=0;i<s.length;i+=1)i>0&&(e+=","),e+=s[i];return e+="]",e},t},fx=function(){let s=0,t=0,e=0,i="",n={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return n.writeByte=function(o){for(s=s<<8|o&255,t+=8,e+=1;t>=6;)r(s>>>t-6),t-=6},n.flush=function(){if(t>0&&(r(s<<6-t),s=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)i+="="}},n.toString=function(){return i},n},dx=function(s){let t=s,e=0,i=0,n=0,r={};r.read=function(){for(;n<8;){if(e>=t.length){if(n==0)return-1;throw"unexpected end of file./"+n}let l=t.charAt(e);if(e+=1,l=="=")return n=0,-1;if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),n+=6}let o=i>>>n-8&255;return n-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},px=function(s,t){let e=s,i=t,n=new Array(s*t),r={};r.setPixel=function(u,h,f){n[h*e+u]=f},r.write=function(u){u.writeString("GIF87a"),u.writeShort(e),u.writeShort(i),u.writeByte(128),u.writeByte(0),u.writeByte(0),u.writeByte(0),u.writeByte(0),u.writeByte(0),u.writeByte(255),u.writeByte(255),u.writeByte(255),u.writeString(","),u.writeShort(0),u.writeShort(0),u.writeShort(e),u.writeShort(i),u.writeByte(0);let h=2,f=o(h);u.writeByte(h);let c=0;for(;f.length-c>255;)u.writeByte(255),u.writeBytes(f,c,255),c+=255;u.writeByte(f.length-c),u.writeBytes(f,c,f.length-c),u.writeByte(0),u.writeString(";")};let a=function(u){let h=u,f=0,c=0,d={};return d.write=function(p,x){if(p>>>x)throw"length over";for(;f+x>=8;)h.writeByte(255&(p<<f|c)),x-=8-f,p>>>=8-f,c=0,f=0;c=p<<f|c,f=f+x},d.flush=function(){f>0&&h.writeByte(c)},d},o=function(u){let h=1<<u,f=(1<<u)+1,c=u+1,d=l();for(let v=0;v<h;v+=1)d.add(String.fromCharCode(v));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(f));let p=Mm(),x=a(p);x.write(h,c);let g=0,m=String.fromCharCode(n[g]);for(g+=1;g<n.length;){let v=String.fromCharCode(n[g]);g+=1,d.contains(m+v)?m=m+v:(x.write(d.indexOf(m),c),d.size()<4095&&(d.size()==1<<c&&(c+=1),d.add(m+v)),m=v)}return x.write(d.indexOf(m),c),x.write(f,c),x.flush(),p.toByteArray()},l=function(){let u={},h=0,f={};return f.add=function(c){if(f.contains(c))throw"dup key:"+c;u[c]=h,h+=1},f.size=function(){return h},f.indexOf=function(c){return u[c]},f.contains=function(c){return typeof u[c]<"u"},f};return r},mx=function(s,t,e){let i=px(s,t);for(let o=0;o<t;o+=1)for(let l=0;l<s;l+=1)i.setPixel(l,o,e(l,o));let n=Mm();i.write(n);let r=fx(),a=n.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Sm=Kr,pM=Kr.stringToBytes;var gx=new URLSearchParams(location.search),pt=s=>document.getElementById(s),li=document.body,Ue={get(s){try{return localStorage.getItem("voltaj."+s)}catch{return null}},set(s,t){try{localStorage.setItem("voltaj."+s,t)}catch{}}},xf=location.hash.slice(1).toUpperCase().split("."),Qr=xf[0].replace(/[^A-Z0-9]/g,""),yi=Math.max(-1,Math.min(3,+xf[1]||0)),Zc=0,vf=[0],Jt=null,Fi={st:0,g:0,b:0,n:0},wm="",rf=0,bx=null,Ps=null,We=null,jr=null,Is=null,Yc=0,Qa=[],zi=new Uc,bn=!1,Ui=!1,Es=!1,Ls=null,af=null,ta=null,ia=!1,Tm=s=>{let t=new Uint8Array(s);return(self.crypto||{getRandomValues:e=>e.forEach((i,n)=>e[n]=Math.random()*256)}).getRandomValues(t),[...t].map(e=>(e%36).toString(36)).join("")},Kc=Ue.get("id"),jc=Ue.get("key");(!Kc||!jc)&&(Kc="t"+Tm(11),jc=Tm(20),Ue.set("id",Kc),Ue.set("key",jc));var Qc=()=>+(Ue.get("xp")||0),km={};try{km=JSON.parse(Ue.get("gorunum")||'{"col":1}')}catch{}var ce={name:Ue.get("ad")||"",...ns(km),oto:Ue.get("oto")!=="0",tilt:!1,inv:Ue.get("ters")==="1",ph:Ue.get("telekran")==="1"};Qe[ce.car].xp>Qc()&&(ce.car=0);for(let s of["pointerdown","touchend"])addEventListener(s,()=>{zi.x&&zi.uyan()},{passive:!0});setInterval(()=>{Ui&&bn&&zi.uyan()},2e3);window.K={get aud(){return zi},get gar(){return Cs},get net(){return Jt},st:Fi,get R(){return Ps},P:ce,get W(){return We},get oda(){return Ls}};var Rs=s=>{let t=["dogrudan","kopuk","manuel","kaptan","durdu","tel","davetli","kuran"].filter(e=>li.classList.contains(e));s.split(" ")[0]!==li.className.split(" ")[0]&&window.scrollTo(0,0),li.className=s+" "+t.join(" ")},pf=s=>{try{navigator.vibrate&&navigator.vibrate(s)}catch{}};pt("ad").value=ce.name;pt("kodg").value=Qr;li.classList.toggle("davetli",!!Qr);addEventListener("hashchange",()=>location.reload());var Cs=new Hc(pt("garaj"),ce,Qc,()=>{Ue.set("gorunum",JSON.stringify(ns(ce))),Jt&&Jt.joined&&!Ui&&Jr()});Cs.start();var Jr=()=>Jt.send({t:"hi",name:ce.name,...ns(ce),xp:Qc(),tv:yi,ph:ce.ph?1:0,tasindi:Zc}),Dm=()=>{try{let s=document.documentElement,t=s.requestFullscreen||s.webkitRequestFullscreen,e=t&&t.call(s);e&&e.then&&e.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}catch{}},Nm=()=>{ce.name=pt("ad").value.trim()||"Oyuncu",Ue.set("ad",ce.name),zi.start()};pt("katil").onclick=()=>{let s=li.classList.contains("davetli")?Qr:pt("kodg").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(s.length!==6){pt("hata").textContent="6 haneli kodu yaz.";return}if(Qr=s,Nm(),pt("hata").textContent="Ba\u011Flan\u0131yor\u2026",pt("katil").disabled=!0,Dm(),Jt)return Jr();Jt=new Nc(Qr,Kc,jc,{up(){Jr()},lost(){ia=!0,Hm=0,li.classList.add("kopuk"),Jr()},other(){$r(),Ui=!1,Rs("giris"),pt("hata").textContent="Bu telefon ba\u015Fka bir sekmede oyuna kat\u0131ld\u0131. Buradan devam etmek i\xE7in sayfay\u0131 yenile.",pt("katil").disabled=!0},fail(){pt("hata").textContent="Telefon ba\u011Flant\u0131s\u0131 i\xE7in adres https olmal\u0131."},direct(n){li.classList.toggle("dogrudan",n),n&&(ia=!1)},msg:Um});let t=Jt,e=0,i=setInterval(()=>{if(t!==Jt||t.joined)return clearInterval(i);++e>9?(clearInterval(i),Jt.stop(),Jt=null,pt("hata").textContent="Oda bulunamad\u0131. Kodu ve internet ba\u011Flant\u0131s\u0131n\u0131 kontrol edip yeniden dene.",pt("katil").disabled=!1):Jr()},1100)};var Am="ABCDEFGHJKLMNPRSTUVYZ23456789";function xx(){let s="";try{s=sessionStorage.getItem("voltaj.teloda")||""}catch{}if(s.length!==6){let t=new Uint32Array(6);self.crypto?crypto.getRandomValues(t):t.forEach((e,i)=>t[i]=Math.random()*1e9),s=[...t].map(e=>Am[e%Am.length]).join("");try{sessionStorage.setItem("voltaj.teloda",s)}catch{}}return s}pt("kur").onclick=()=>{Jt&&(Jt.stop(),Jt=null),Nm(),Dm(),pt("katil").disabled=!1;let s=xx(),t={};try{t=JSON.parse(Ue.get("telayar")||"{}")}catch{}Ls=new Wc(s,{msg:Um,durum:e=>{we(pt("dv-d"),e<0?"Arkada\u015F \xE7a\u011F\u0131rmak i\xE7in adres https olmal\u0131.":e?"":"Ba\u011Flant\u0131 kuruluyor\u2026")}},t),Jt=Ls.tel,ia=!1,vx(s),Jr()};var vx=s=>{let t=location.href.split(/[?#]/)[0]+(ja?"?mq="+encodeURIComponent(ja):"")+"#"+s;we(pt("dv-kod"),s);let e=Sm(0,"M");e.addData(t),e.make();let i=e.getModuleCount(),n=pt("dv-qr"),r=n.getContext("2d");n.width=n.height=(i+4)*4,r.fillStyle="#fff",r.fillRect(0,0,n.width,n.width),r.fillStyle="#05060f";for(let a=0;a<i;a++)for(let o=0;o<i;o++)e.isDark(a,o)&&r.fillRect((o+2)*4,(a+2)*4,4,4);pt("dv-g").onclick=async()=>{try{if(navigator.share){await navigator.share({title:"VOLTAJ",text:"VOLTAJ yar\u0131\u015F\u0131na kat\u0131l",url:t});return}}catch(a){if(a&&a.name==="AbortError")return}try{await navigator.clipboard.writeText(t),we(pt("dv-d"),"Link kopyaland\u0131.")}catch{we(pt("dv-d"),t)}}},$c=(s,t)=>{li.classList.toggle("durdu",!!s),s&&(we(pt("dur-ad"),t?t+" oyunu durdurdu":"Oyun durdu"),zi.engines([]),li.classList.remove("menu"))};function yf(s){if(Jt){typeof s!="string"&&Jt.send({t:"ayril"});let t=Jt;t.joined=!1,setTimeout(()=>t.stop(),400)}Jt=null,Ls=null,Es&&(Es=!1,yi=Math.max(-1,Math.min(3,+xf[1]||0)),ce.ph=Ue.get("telekran")==="1",li.classList.remove("tel","kaptan")),Ui=!1,Zc=0,ia=!1,$r(),$c(0),li.classList.remove("kopuk","menu"),Rs("giris"),pt("katil").disabled=!1,pt("hata").textContent=typeof s=="string"?s:li.classList.contains("davetli")?"Oyundan ayr\u0131ld\u0131n. D\xF6nmek i\xE7in KATIL'a bas.":"";try{document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}catch{}Cs.start()}var Fm=(s,t)=>{let e=0,i=s.textContent;s.onclick=()=>{if(e){clearTimeout(e),e=0,s.textContent=i,t();return}s.textContent="Emin misin? Bir daha bas",e=setTimeout(()=>{e=0,s.textContent=i},2600)}};function Um(s){if(ia&&(ia=!1,li.classList.remove("kopuk")),s.t==="tasi"){Jt.stop(),Jt=null,Qr=s.room,yi=s.tv,Zc=1,Ui=!1,$r(),pt("hata").textContent="Di\u011Fer TV'nin yar\u0131\u015F\u0131na ge\xE7iliyor\u2026",Rs("giris"),pt("katil").disabled=!1,pt("katil").click();return}if(s.t==="dur"){$c(s.on,s.ad);return}if(s.t==="kapandi"){yf("Oday\u0131 kuran oyuncu oyundan \xE7\u0131kt\u0131.");return}if(s.t==="bilgi"){we(pt("bilgi-m"),s.m);return}if(s.t==="dolu"){pt("hata").textContent="Oda dolu ("+(s.n||10)+" oyuncu).",pt("katil").disabled=!1;return}if(s.t==="lob"){Es=!!s.tel,li.classList.toggle("tel",Es),li.classList.toggle("kuran",!!Ls),Jt.joined||(Jt.joined=!0,Jt.rtc()),(s.me.col!==ce.col||s.me.car!==ce.car)&&(ce.col=s.me.col,ce.car=s.me.car,Cs.see=ce.car,Cs.draw()),we(pt("no"),s.me.n),pt("no").style.background=wi[s.me.col],we(pt("adim"),s.me.name),bx=s,Zc=0,yi=s.me.tv,Es||(ce.ph=!!s.me.ph),vf=s.tvs||[0],Es&&s.mode!=="yaris"&&Mx(s.cfg.pist,s.me.hz),Ls&&Ue.set("telayar",JSON.stringify(s.cfg)),we(pt("bk"),Es?"Yar\u0131\u015F\u0131 oday\u0131 kuran oyuncu ba\u015Flat\u0131r.":"Yar\u0131\u015F\u0131 ilk kat\u0131lan oyuncu ba\u015Flat\u0131r."),Mf(),pt("tvekle").style.display=s.cap?"":"none",pt("kaptan").style.display=s.cap?"":"none",pt("bekle").style.display=s.cap?"none":"",we(pt("k-bot"),s.cfg.bots),we(pt("k-zor"),{kolay:"Kolay",orta:"Orta",zor:"Zor"}[s.cfg.diff]),we(pt("k-tur"),s.cfg.laps),we(pt("k-pist"),ki[s.cfg.pist].name),we(pt("pistad"),ki[s.cfg.pist].name+" \xB7 "+(Pu(s.cfg.pist)||s.cfg.laps+" tur")),yx(s.cfg),pt("hata").textContent="",pt("ol").replaceChildren(...s.pl.map(t=>{let e=be("i");return e.style.background=wi[t[2]],be("li",t[3]?"":"kop",e,t[0])})),pt("k-lobi").style.display=s.cap?"":"none",pt("k-tek").style.display=s.cap?"":"none",s.mode!=="yaris"&&$c(0),li.classList.toggle("kaptan",!!s.cap),s.mode==="lobi"?(Ui=!1,$r(),Rs("lobi"),Cs.start()):s.mode==="yaris"&&!Ui&&Rs("lobi izle");return}if(s.t==="start"){ta=s;let t=!Ui||!of||of.no!==s.no,e=!t&&bn===s.view;if(Ui=!0,of=s,e)return;Cs.stop(),bn=s.view,Is=s.me,Qa=[],t&&(Fi.st=0),Rs("yaris"+(bn?" gor":"")),pt("slotlar").replaceChildren(...[0,1,2].map(()=>{let i=be("img");return be("div","slot",i,be("u"))})),we(pt("d-tur"),ki[s.track].bitis?"":"TUR 1/"+s.laps),bn?Tx(s):$r(),ea();return}if(s.t==="h"){_x(s);return}if(s.t==="s"){Ps&&Ps.push(s.s,performance.now());return}if(s.t==="e"){for(let t of s.e)Qa.push(t),t.c===Is&&(t.t==="hit"||t.t==="boom")?pf(t.t==="boom"?[120,40,200]:60):t.c===Is&&/^(near|dtier|jumpok|land)$/.test(t.t)&&!(t.t==="land"&&t.a<.25)&&pf(18);bn||(Qa=[]);return}if(s.t==="res"){if(Ui=!1,$r(),Rs("son"),window.scrollTo(0,0),we(pt("r-pos"),s.pos+"."),s.pts&&Ue.get("sonyaris")!==s.id){let t=Qc(),e=t+s.pts;Ue.set("sonyaris",s.id),Ue.set("xp",e);let i=Qe.filter(n=>n.xp>t&&n.xp<=e);we(pt("r-xp"),`+${s.pts} puan, toplam ${e.toLocaleString("tr")}`+(i.length?". A\xE7\u0131lan ara\xE7: "+i.map(n=>n.name).join(", "):"")),Cs.draw()}pt("r-l").replaceChildren(...s.res.map((t,e)=>{let i=be("i");return i.style.background=wi[t[1]],be("li",t[4]===Is?"ben":"",be("em","",e+1),i,be("b","",t[0]),be("s","",t[2]))}));return}}var Em=-1;function yx(s){let t=ki[s.pist],e=Pu(s.pist);if(we(pt("po-uz"),e?e+", tek y\xF6n":s.laps+" tur"),pt("turs").classList.toggle("tek",!!e),Em===s.pist)return;Em=s.pist,pt("po-im").src="v/o/"+t.id+".jpg",we(pt("po-ad"),t.name),we(pt("po-b"),t.info);let i=pt("po-h"),n=i.getContext("2d"),r=Pp(s.pist),a=r.map(g=>g[0]),o=r.map(g=>g[1]),l=Math.min(...a),u=Math.min(...o),h=Math.max(...a)-l,f=Math.max(...o)-u,c=(i.width-56)/Math.max(h,f),d=t.bitis?1:-1,p=g=>[i.width/2+d*(g[0]-l-h/2)*c,i.height/2+d*(g[1]-u-f/2)*c];n.clearRect(0,0,i.width,i.height),n.lineJoin=n.lineCap="round",n.beginPath(),r.forEach((g,m)=>m?n.lineTo(...p(g)):n.moveTo(...p(g))),t.bitis||n.closePath(),n.strokeStyle="#f1f2f3",n.lineWidth=9,n.stroke();let x=(g,m)=>{n.beginPath(),n.arc(...p(g),13,0,7),n.fillStyle="#fff",n.fill(),n.beginPath(),n.arc(...p(g),9,0,7),n.fillStyle=m,n.fill()};x(r[0],"#4fae74"),t.bitis&&x(r[r.length-1],"#c8371f")}var of=null,to={},Rm="";function _x(s){we(pt("d-pos"),s.p),we(pt("d-n"),"/"+s.n),we(pt("d-tur"),s.f?"B\u0130TT\u0130":um(s.l,ta?ta.laps:3,s.km)),we(pt("d-hiz"),s.v),pt("d-hp").style.width=s.hp+"%",pt("d-hp").style.background=s.hp<30?"#c9382c":s.hp<60?"#dba04a":"#8fd6a5",pt("d-bo").style.width=s.b+"%",s.b!==to.b&&(pt("n-dol").style.strokeDashoffset=289*(1-s.b/100)),pt("nitro").style.opacity=s.b>3?"":.55,to=s;let t=s.w?"G\xDCD\xDCM "+s.wd+" m \xB7 KA\xC7":s.mi?"MAYIN "+s.mi+" m":"";li.classList.toggle("uyari",!!t),t&&we(pt("uyar"),t),s.w&&bn&&zi.alarm(s.wd),we(pt("d-pt"),s.pt+" puan");let e=s.s.join();if(e!==Rm){Rm=e,[...pt("slotlar").children].forEach((n,r)=>{let a=s.s[r];if(n.className="slot"+(a?" on":""),a){let o=a.slice(0,-1);n.firstChild.src=Ec(o),n.style.color=Di[o].col,n.lastChild.textContent=o==="atis"?a.slice(-1):""}else n.lastChild.textContent=""});let i=s.s[0]&&s.s[0].slice(0,-1);pt("ates").classList.toggle("bos",!i),i&&(pt("ates-im").src=Ec(i)),we(pt("ates-ad"),i?Di[i].name:"Bo\u015F")}}var Zr=+(Ue.get("kamera")||0),mf=!1,eo=1,th=()=>+(Ue.get("hassas")||1),no=gx.get("gfx")==="dusuk"?"dusuk":"hafif",Cm=Promise.resolve(),Pm=-1;function zm(s){return Pm=s,Cm=Cm.catch(()=>{}).then(async()=>{if(Pm===s){if(!We&&no==="hafif"){await gm();try{let t=new Vc(pt("c"));t.load(s),t.dene(),We=t,setTimeout(()=>bm().catch(()=>{}),3e3)}catch{no="dusuk";let e=be("canvas");e.id="c",pt("c").replaceWith(e)}}We||(await qp("dusuk"),We=new qr(pt("c"),"dusuk")),We.load(s),We.hazir&&await We.hazir}})}var lf=0,qc=-1,cf=-1;function Mx(s,t){if(qc===s){cf===s&&t!==s&&Jt.send({t:"hz",p:s});return}cf=-1,qc=s,clearTimeout(lf);let e=()=>{let i=Jt;gc.f=(n,r)=>{n===nf(s)&&we(pt("yukl"),r<1?"Pist y\xFCkleniyor: %"+Math.round(r*100):"")},zm(s).then(()=>{qc===s&&(we(pt("yukl"),""),cf=s,Jt&&Jt.send({t:"hz",p:s}))}).catch(()=>{qc===s&&(we(pt("yukl"),"Pist y\xFCklenemedi, yeniden deneniyor. \u0130nternetini kontrol et."),lf=setTimeout(e,3e3))})};lf=setTimeout(e,We?500:0)}var Sx=()=>innerHeight>innerWidth,Xc=0,hf=0,uf=0,Im=0,ff=()=>no==="hafif"?1:.8;function wx(s){if(!Im)if(s>22){if(uf=0,Xc&&s>Xc*.93){if(++hf>1)return Im=1,We.qs=ff(),ea()}else hf=0;We.qs>.45&&(Xc=s,We.qs*=.82,ea())}else Xc=hf=0,s<17.8&&We.qs<ff()&&++uf>4&&(uf=0,We.qs=Math.min(ff(),We.qs*1.12),ea())}async function Tx(s){try{if(await zm(s.track),!Ui||!bn||!ta||ta.no!==s.no)return;s=ta,Is=s.me,eo=1,af=new zc(220),pt("mapw").replaceChildren(af.c);let t=Ls;Ps=t?null:new uc(s.cars,s.track),We.setCars(s.cars),Ps&&(Ps.laps=s.laps),jr=new Rc,ea(),cancelAnimationFrame(Yc);let e=performance.now(),i=0,n=0,r=0,a=o=>{Yc=requestAnimationFrame(a);let l=Math.max(0,Math.min(.1,(o-e)/1e3));if(e=o,t&&t.yalniz()&&Sx())return;let u=t?t.adim(l):Ps.sample(performance.now());if(!u||!Ui)return;let h=u.cars[Is];t||(h.lock=to.k===void 0?-1:to.k,h.lockT=to.kt||0);let f=Qa;Qa=[],We.S=u,We.events(f),We.update(u,t&&t.dur?0:l);for(let c of f)im(jr,h,c);for(let c of f)c.t==="beep"&&gf(c.n),c.t==="go"&&gf("BAS GAZA!");if(jr.update(h,l,{mode:Zr,geo:We.geo[h.car],back:mf,snap:eo}),eo=0,We.draw([{cam:jr.cam,rect:[0,0,1,1],own:Is,camH:jr.h,sp:jr.sp,mode:Zr,back:mf}]),zi.events(f,c=>c.c===Is?1:c.x===void 0?0:.6*(1-Math.hypot(c.x-h.x,c.z-h.z)/80)),zi.engines(t&&t.dur?[]:[h]),zi.x&&zi.ambient(xt.theme,.7),r++%5===0&&af.draw(u.cars,h),i+=l,n++,i>2){let c=i/n*1e3;i=n=0,wx(c)}};Yc=requestAnimationFrame(a)}catch{if(Es){Ui=!1,yf("Oyun a\xE7\u0131lamad\u0131. Sayfay\u0131 yenileyip yeniden dene.");return}bn=!1,Rs("yaris")}}function $r(){cancelAnimationFrame(Yc),zi.engines([]),zi.x&&zi.ambient(xt.theme,0),Ps=null}var Lm;function gf(s){let t=pt("soz");t.textContent=s,t.className="on",clearTimeout(Lm),Lm=setTimeout(()=>t.className="",900)}function ea(){if(We){We.qs=We.qs||(no==="hafif"?1:.8);let s=Math.min(devicePixelRatio||1,2),t=innerWidth*s,e=innerHeight*s,i=Math.min(1,(no==="hafif"?1600:1280)/Math.max(t,e));We.resize(t*i,e*i,We.qs)}}addEventListener("resize",()=>setTimeout(ea,80));var tr=pt("dir"),so=null,bf=0,Bm=pt("topuz"),Jc=pt("halka");tr.addEventListener("pointerdown",s=>{if(ce.tilt)return;so=s.pointerId;try{tr.setPointerCapture(so)}catch{}let t=tr.getBoundingClientRect();bf=Math.max(t.left+100,Math.min(t.right-78,s.clientX)),Jc.style.left=bf-t.left+"px",Jc.style.top=s.clientY-t.top+"px",Jc.classList.add("on"),Om(s)});var Om=s=>{if(s.pointerId!==so)return;let t=Math.max(-1,Math.min(1,(s.clientX-bf)/76));Bm.style.transform=`translate(-50%,-50%) translateX(${t*62}px)`,Fi.st=Math.max(-1,Math.min(1,Math.sign(t)*Math.pow(Math.max(0,Math.abs(t)-.05)/.95,1.45)*[.75,.95,1.2][th()]))};tr.addEventListener("pointermove",Om);var Gm=s=>{s.pointerId===so&&(so=null,Fi.st=0,Bm.style.transform="translate(-50%,-50%)",Jc.classList.remove("on"))};tr.addEventListener("pointerup",Gm);tr.addEventListener("pointercancel",Gm);var ks=(s,t)=>{s.addEventListener("pointerdown",e=>{e.preventDefault();try{s.setPointerCapture(e.pointerId)}catch{}s.classList.add("bas"),t(1)});for(let e of["pointerup","pointercancel"])s.addEventListener(e,()=>{s.classList.remove("bas"),t(0)})},_f=s=>t=>{t&&Jt&&(Jt.send({t:"a",k:s}),pf(12))};ks(pt("ates"),_f("f"));ks(pt("arka"),_f("b"));ks(pt("slotlar"),_f("c"));var Vm=0;ks(pt("gaz"),s=>Vm=s);ks(pt("fren"),s=>Fi.b=s);ks(pt("nitro"),s=>Fi.n=s);ks(pt("kam"),s=>{s&&(Zr=(Zr+1)%5,eo=1,Ue.set("kamera",Zr),bn?Ax(em[Zr]):Jt.send({t:"a",k:"v"}))});ks(pt("geri"),s=>{mf=!!s,eo=1,bn||Jt.send({t:"a",k:s?"r":"R0"})});var Ax=s=>gf(s),Hm=0,Ex=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function Rx(s){if(!ce.tilt)return;let t=s.accelerationIncludingGravity;if(!t||t.x===null)return;let e=(screen.orientation&&screen.orientation.angle!==void 0?screen.orientation.angle:window.orientation)||0,i,n=Ex?-1:1;e===90?i=t.y*n:e===270||e===-90?i=-t.y*n:i=-t.x*n;let r=Math.max(-1,Math.min(1,(ce.inv?-1:1)*i/[8,6.5,5][th()])),a=Math.sign(r)*Math.max(0,Math.abs(r)-.05)/.95;Fi.st+=(a-Fi.st)*.45}var Mf=()=>{we(pt("k-tv"),yi<0?"Yaln\u0131z telefon":"TV "+(yi+1)),we(pt("k-ph"),yi<0||ce.ph?"A\xE7\u0131k":"Kapal\u0131"),pt("phs").style.opacity=yi<0?.5:1,pt("m-ekran").textContent="G\xF6r\xFCnt\xFC: "+(yi<0?"yaln\u0131z telefon":ce.ph?"TV ve telefon":"yaln\u0131z TV")},io=(s,t)=>{yi=s,ce.ph=t,Ue.set("telekran",t?"1":"0"),Mf(),Jt&&Jt.send({t:"ek",tv:yi,ph:t?1:0})};document.querySelectorAll("[data-tv]").forEach(s=>s.onclick=()=>{let t=[...vf,-1];io(t[(Math.max(0,t.indexOf(yi))+ +s.dataset.tv+t.length)%t.length],ce.ph)});pt("phb").onclick=()=>{yi>=0&&io(yi,!ce.ph)};var df=0;pt("m-ekran").onclick=()=>{yi>=0&&(df=yi),yi<0?io(vf.includes(df)?df:0,!1):ce.ph?io(-1,!0):io(yi,!0)};pt("tvek").onclick=()=>{let s=pt("tvkod").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(s.length!==6){we(pt("bilgi-m"),"Di\u011Fer TV ekran\u0131ndaki 6 haneli kodu yaz.");return}we(pt("bilgi-m"),"TV aran\u0131yor\u2026"),Jt.send({t:"tvekle",kod:s})};var ro=()=>{li.classList.toggle("manuel",!ce.oto),pt("m-oto").textContent=ce.oto?"Otomatik gaz: a\xE7\u0131k":"Otomatik gaz: kapal\u0131",pt("m-egim").textContent=ce.tilt?"Direksiyon: telefonu e\u011F":"Direksiyon: dokunmatik",pt("m-hassas").textContent="Direksiyon hassasiyeti: "+["d\xFC\u015F\xFCk","orta","y\xFCksek"][th()],pt("m-ters").style.display=ce.tilt?"":"none",pt("m-ters").textContent=ce.inv?"E\u011Fim y\xF6n\xFC: ters":"E\u011Fim y\xF6n\xFC: normal",tr.classList.toggle("egim",ce.tilt)};pt("m-hassas").onclick=()=>{Ue.set("hassas",(th()+1)%3),ro()};pt("m-oto").onclick=()=>{ce.oto=!ce.oto,Ue.set("oto",ce.oto?"1":"0"),ro()};pt("m-ters").onclick=()=>{ce.inv=!ce.inv,Ue.set("ters",ce.inv?"1":"0"),ro()};pt("m-egim").onclick=async()=>{if(!ce.tilt){try{if(typeof DeviceMotionEvent>"u"||DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=="granted")return}catch{return}addEventListener("devicemotion",Rx)}ce.tilt=!ce.tilt,Fi.st=0,ro()};for(let s of document.querySelectorAll("[data-durdur]"))s.onclick=()=>{li.classList.remove("menu"),Jt&&Jt.send({t:"durdur",on:+s.dataset.durdur})};for(let s of document.querySelectorAll("[data-ayril]"))Fm(s,()=>yf());for(let s of document.querySelectorAll("[data-bitir]"))Fm(s,()=>{$c(0),Jt&&Jt.send({t:"lob"})});var Wm=()=>{let s=Ue.get("telses")!=="0";zi.mute(!s),pt("m-ses").textContent="Telefon sesi: "+(s?"a\xE7\u0131k":"kapal\u0131")};pt("m-ses").onclick=()=>{Ue.set("telses",Ue.get("telses")==="0"?"1":"0"),zi.start(),Wm()};Wm();pt("ayar").onclick=()=>li.classList.toggle("menu");document.querySelectorAll("[data-k]").forEach(s=>s.onclick=()=>{let[t,e]=s.dataset.k.split(",");Jt.send({t:"set",k:t,d:+e})});pt("go").onclick=()=>Jt.send({t:"go"});pt("k-tek").onclick=()=>Jt.send({t:"go"});pt("k-lobi").onclick=()=>Jt.send({t:"lob"});setInterval(()=>{if(!Ui||!Jt)return;Fi.g=ce.oto?Fi.b&&Math.abs(Fi.st)<.25?0:1:Vm;let s=[Math.round(Fi.st*100)/100,Fi.g?1:0,Fi.b?1:0,Fi.n?1:0],t=s.join(),e=performance.now(),i=Jt.direct?0:70,n=Jt.direct?120:400;(t!==wm&&e-rf>=i||e-rf>n)&&(wm=t,rf=e,s.push(++Hm),Jt.send({t:"in",v:s},!0))},25);document.addEventListener("visibilitychange",()=>{if(document.hidden&&Ls&&Ui&&Jt.send({t:"durdur",on:1}),!document.hidden){try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{})}catch{}Jt&&Jt.joined&&!Jt.direct&&(Jt.tries=0,Jt.rtc())}});document.addEventListener("contextmenu",s=>s.preventDefault());document.addEventListener("touchmove",s=>{Ui&&!(s.target.closest&&s.target.closest("#kart"))&&s.preventDefault()},{passive:!1});document.addEventListener("dblclick",s=>s.preventDefault());ro();Mf();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
