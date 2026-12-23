if(typeof globalThis==='undefined')self.globalThis=self;
if(!Array.prototype.at){const f=function(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return this[n]};for(const A of[Array,String,Float32Array,Uint16Array,Uint32Array])Object.defineProperty(A.prototype,'at',{value:f,writable:true,configurable:true})}
if(!self.queueMicrotask)self.queueMicrotask=f=>Promise.resolve().then(f);
if(!Object.fromEntries)Object.fromEntries=e=>{const o={};for(const[k,v]of e)o[k]=v;return o};
if(!Array.prototype.flat)Object.defineProperty(Array.prototype,'flat',{value:function(){return[].concat(...this)}});
if(!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(...k){while(this.firstChild)this.removeChild(this.firstChild);this.append(...k)};
