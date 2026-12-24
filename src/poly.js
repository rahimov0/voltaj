if(typeof globalThis==='undefined')self.globalThis=self;
if(!Array.prototype.at){const f=function(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return this[n]};for(const A of[Array,String,Float32Array,Uint16Array,Uint32Array])Object.defineProperty(A.prototype,'at',{value:f,writable:true,configurable:true})}
if(!self.queueMicrotask)self.queueMicrotask=f=>Promise.resolve().then(f);
if(!Object.fromEntries)Object.fromEntries=e=>{const o={};for(const[k,v]of e)o[k]=v;return o};
if(!Array.prototype.flat)Object.defineProperty(Array.prototype,'flat',{value:function(){return[].concat(...this)}});
{const kat=(e,k)=>{const f=document.createDocumentFragment();for(const x of k)f.appendChild(x instanceof Node?x:document.createTextNode(String(x)));return f},E=Element.prototype;
if(!E.append)for(const P of[E,DocumentFragment.prototype])P.append=function(...k){this.appendChild(kat(this,k))};
if(!E.replaceWith)E.replaceWith=function(...k){this.parentNode&&this.parentNode.replaceChild(kat(this,k),this)};
if(!NodeList.prototype.forEach)NodeList.prototype.forEach=Array.prototype.forEach}
if(!Object.entries)Object.entries=o=>Object.keys(o).map(k=>[k,o[k]]);if(!Object.values)Object.values=o=>Object.keys(o).map(k=>o[k]);
if(!String.prototype.padStart)String.prototype.padStart=function(n,c){let s=String(this);c=c===undefined?' ':String(c);while(s.length<n)s=c+s;return s};
if(!Array.prototype.flatMap)Object.defineProperty(Array.prototype,'flatMap',{value:function(f){return[].concat(...this.map(f))}});
if(!Array.prototype.includes)Object.defineProperty(Array.prototype,'includes',{value:function(v){return this.indexOf(v)>=0}});
if(!self.AbortController)self.AbortController=function(){this.signal=undefined;this.abort=()=>{}};
if(!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(...k){while(this.firstChild)this.removeChild(this.firstChild);this.append(...k)};
