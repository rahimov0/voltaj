// Kısa ömürlü izin dağıtır: tarayıcı oda konusunu söyler, yalnız o odanın konularına yazıp okuyabilen bir MQTT jetonu ve TURN şifresi alır.
// Bağımlılığı yoktur. Gizli değerler ortam değişkeninden gelir (sunucu/README.md).
import http from 'node:http';
import {createHmac,randomBytes} from 'node:crypto';
import {pathToFileURL} from 'node:url';

const b64=x=>Buffer.from(x).toString('base64url');
export const jwt=(o,gizli)=>{
  const g=b64('{"alg":"HS256","typ":"JWT"}')+'.'+b64(JSON.stringify(o));
  return g+'.'+createHmac('sha256',gizli).update(g).digest('base64url');
};

// rol "ev": odayı kuran cihaz. Oda konusu koddan türetilen 128 bitlik bir sayıdır.
export function izin({konu,rol,id},c,simdi=Date.now()){
  if(!/^voltaj\/v3\/[0-9a-f]{32}$/.test(konu||''))return null;
  if(rol!=='ev'&&!(rol==='tel'&&/^[A-Z2-9]{16}$/.test(id||'')))return null;
  const exp=Math.floor(simdi/1000)+c.sure,user='v'+randomBytes(8).toString('hex');
  const hak=(action,topic)=>({permission:'allow',action,topic});
  const acl=rol==='ev'?[hak('subscribe',konu+'/h'),hak('publish',konu+'/p/+')]:[hak('subscribe',konu+'/p/'+id),hak('publish',konu+'/h')];
  const o={user,pass:jwt({username:user,exp,acl},c.mqttGizli),ice:c.stun?[{urls:c.stun}]:[]};
  if(c.turn){
    const username=exp+':'+user;
    o.ice.push({urls:c.turn,username,credential:createHmac('sha1',c.turnGizli).update(username).digest('base64')});
  }
  return o;
}

export function sunucu(c){
  const sayac=new Map();
  setInterval(()=>sayac.clear(),60000).unref();
  return http.createServer((q,s)=>{
    const kok=q.headers.origin,uygun=c.siteler.includes(kok);
    const cevap=(kod,o)=>{
      const b={'content-type':'application/json','cache-control':'no-store',vary:'origin'};
      if(uygun)b['access-control-allow-origin']=kok;
      s.writeHead(kod,b);s.end(JSON.stringify(o));
    };
    const u=new URL(q.url,'http://x');
    if(u.pathname==='/saglik')return cevap(200,{iyi:true});
    if(q.method!=='GET'||u.pathname!=='/jeton')return cevap(404,{});
    if(!uygun)return cevap(403,{});
    const ip=c.vekil&&String(q.headers['x-forwarded-for']||'').split(',').pop().trim()||q.socket.remoteAddress;
    const n=(sayac.get(ip)||0)+1;sayac.set(ip,n);
    if(n>c.sinir)return cevap(429,{});
    const o=izin(Object.fromEntries(u.searchParams),c);
    return o?cevap(200,o):cevap(400,{});
  });
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const E=process.env;
  const gerek=k=>{if(!E[k]||E[k].length<32){console.error(k+' en az 32 karakter olmalı');process.exit(1)}return E[k]};
  sunucu({
    mqttGizli:gerek('MQTT_GIZLI'),turnGizli:gerek('TURN_GIZLI'),
    siteler:(E.SITELER||'').split(',').map(x=>x.trim()).filter(Boolean),
    turn:E.TURN?E.TURN.split(','):null,stun:E.STUN||null,
    sure:+(E.SURE||21600),sinir:+(E.SINIR||120),vekil:E.VEKIL==='1',
  }).listen(+(E.PORT||3000),()=>console.log('jeton hazır'));
}
