// Tarayıcı denemeleri için bellek içi MQTT aracısı: sayfaların WebSocket'i buraya bağlanır, internete çıkılmaz
const uz=(b,i)=>{let l=0,m=0,d;do{d=b[i++];l|=(d&127)<<m;m+=7}while(d&128);return[l,i]};
export function agAraci(){
  const uyeler=new Set();
  return{
    adres:'ws://araci.test/mqtt',uyeler,
    async bagla(c){await c.routeWebSocket(/araci\.test/,w=>{
      const u={w,konular:new Set(),c};
      w.onMessage(m=>{
        const b=Buffer.from(m),T=b[0]>>4,[l,i]=uz(b,1),p=b.subarray(i,i+l);
        if(T===1){uyeler.add(u);w.send(Buffer.from([0x20,2,0,0]))}
        else if(T===8){let j=2;const r=[];while(j<p.length){const n=p.readUInt16BE(j);u.konular.add(p.toString('utf8',j+2,j+2+n));j+=3+n;r.push(0)}w.send(Buffer.from([0x90,2+r.length,p[0],p[1],...r]))}
        else if(T===12)w.send(Buffer.from([0xd0,0]));
        else if(T===3){const konu=p.toString('utf8',2,2+p.readUInt16BE(0));for(const x of uyeler)if(x.konular.has(konu))try{x.w.send(b)}catch{uyeler.delete(x)}}
      });
      w.onClose(()=>{uyeler.delete(u)});
    })}
  };
}
