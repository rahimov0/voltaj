"""Efekt, ortam ve motor kayıtlarını oyunun ses dosyasına (public/v/ses.bin) çevirir.
Kayıtlar ElevenLabs ses efekti modeliyle üretildi, ham paketler depoya konmaz: python uretim/ses.py <p1.mp3, p2.mp3, p4.mp3, p5.mp3 klasörü> [önceki ses.bin]
Önceki dosya verilirse yeni seslerin yüksekliği eskisine eşitlenir, böylece src/audio.js içindeki düzeyler geçerli kalır."""
import json,struct,subprocess,sys
import numpy as np
from scipy.signal import resample_poly,stft
HAM=sys.argv[1];ESKI=sys.argv[2] if len(sys.argv)>2 else None;K=44100;SR=22050
# paketlerdeki kayıtlar ve süreleri (sonlarındaki 0,25 sn boşlukla)
PAKET={'p1':'atis .85 carp 1.61 carp2 .85 dalga 1.73 fuze 1.73 inis 1.13 kalkan 1.33 kirik 1.33 mayin 1.05 nitro 2.25 patla 2.81 patla2 1.53 simsek 2.45 surt 1.45 tamir 1.13 tus .73 v8y 4.25 varil 2.01',
 'p2':'al .85 basla 1.45 bitis 2.73 bosal .930249 deniz 8.25 gec 1.13 kir 10.25 lastik 4.25 pat .73 ruzgar 5.25 say .73 sehir 10.25 toprak 4.25 tur 1.05 uyari .73 vites .73 yol 4.25',
 'p4':'v8bos 4.25 v8orta 4.25 v12a 4.25 eski 4.25 dizel 4.25 alti 4.25 v12b 4.25 elek 4.25 korna 1.05 kalabalik 5.25 kac 1.13',
 'p5':'lastik2 3.280204 pat2 .981429 eski2 3.280204 toprak2 3.138412'}
H={}
for p,l in PAKET.items():
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{HAM}/{p}.mp3','-f','f32le','-ac','1','-ar',str(K),'-'],capture_output=True,check=True).stdout,'<f4').astype(float)
    q=l.split();t=0
    for k,d in zip(q[::2],q[1::2]):d=float(d);H[k]=x[int(t*K):int((t+d-.25)*K)];t+=d
def suz(x,alt=0,ust=0):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/K)
    if ust:F=F/(1+(f/ust)**6)**.5
    if alt:F=F*(f/alt)**3/(1+(f/alt)**6)**.5
    return np.fft.irfft(F,len(x))
zarf=lambda x,t=.01:np.sqrt(np.convolve(x*x,np.ones(int(t*K))/int(t*K),'same'))
def tek(k,sure,alt=30,ust=9000,son=.12):
    """kısa ses: baştaki sessizliği atar, kuyruğu yumuşakça bitirir"""
    x=suz(H[k],alt,ust);e=zarf(x);b=max(0,int(np.argmax(e>e.max()*.1)-.004*K));x=x[b:b+int(sure*K)].copy();n=min(len(x)//2,int(son*K));x[-n:]*=np.cos(np.linspace(0,np.pi/2,n))**2;m=int(.002*K);x[:m]*=np.linspace(0,1,m);return x
def kat(*a):
    o=np.zeros(max(len(x) for x,g in a))
    for x,g in a:o[:len(x)]+=x/np.abs(x).max()*g
    return o
def dongu(x,sure,gecis=.35):
    """eşit güçlü geçişle kesintisiz döngü"""
    n=int(sure*K);g=int(gecis*K);x=x[:n+g];n=len(x)-g;o=x[:n].copy();w=np.linspace(0,np.pi/2,g);o[:g]=x[:g]*np.sin(w)+x[n:n+g]*np.cos(w);return o
def duz(x,t=.25):
    """yavaş ses dalgalanmasını düzler"""
    e=zarf(x,t);return x/np.maximum(e,e.max()*.12)
def sabit(x,lo,hi,sure):
    """motor kaydı: ana perdeyi izler, zamanı bükerek devri sabitler, tam çevrim sayısında döngüye alır. Döndürür: döngü, perde (Hz)"""
    f,t,Z=stft(x,K,nperseg=8192,noverlap=8192-512,nfft=32768);A=np.abs(Z);s=(f>lo)&(f<hi);F=f[s];p=np.array([F[A[s][:,i].argmax()] for i in range(len(t))]);p=np.convolve(np.pad(p,12,'edge'),np.ones(25)/25,'valid');fo=float(np.median(p))
    hiz=np.interp(np.arange(len(x))/K,t,p)/fo;faz=np.cumsum(hiz);y=np.interp(np.arange(0,faz[-1]),faz,np.arange(len(x)));y=np.interp(y,np.arange(len(x)),x)
    n=round(sure*fo)/fo;return duz(dongu(suz(y,35,7000),n,.3),.2),fo
S={}
S['patla']=(kat((tek('patla',2.4,son=.7),1),(tek('patla2',1.2,son=.4),.45)),'s')
S['patla2']=(tek('patla2',1.2,son=.4),'s')
S['carp']=(kat((tek('carp',1.1,ust=6500,son=.4),1),(tek('inis',.5,ust=700),.6)),'s')
S['carp2']=(kat((tek('carp2',.45,ust=6000,son=.2),1),(tek('inis',.35,ust=500),.4)),'s')
S['surt']=(tek('surt',.85,ust=5500,son=.3),'s');S['inis']=(tek('inis',.6,ust=5000,son=.25),'s')
S['al']=(tek('al',.6,ust=7000,son=.25),'s');S['fuze']=(tek('fuze',1.4,ust=7000,son=.5),'s');S['atis']=(tek('atis',.5,ust=7500),'s')
S['dalga']=(tek('dalga',1.4,ust=6000,son=.5),'s');S['simsek']=(tek('simsek',2.1,ust=8000,son=.6),'s');S['nitro']=(kat((tek('nitro',1.7,ust=6500,son=.6),1),(tek('fuze',.6,ust=600),.35)),'s')
S['kalkan']=(tek('kalkan',1.,ust=6000,son=.4),'s');S['kirik']=(tek('kirik',.8,ust=7000,son=.3),'s');S['mayin']=(tek('mayin',.6,ust=6000,son=.2),'s');S['tamir']=(tek('tamir',.88,ust=6000,son=.2),'s')
S['gec']=(tek('gec',.8,ust=5000,son=.3),'s');S['say']=(tek('say',.45,ust=5000),'s');S['basla']=(tek('basla',1.1,ust=6000,son=.4),'s');S['tur']=(tek('tur',.8,ust=6000,son=.3),'s');S['bitis']=(tek('bitis',2.4,ust=7000,son=.8),'s')
S['uyari']=(tek('uyari',.35,ust=4000,son=.1),'s');S['vites']=(tek('vites',.35,ust=4500,son=.15),'s');S['varil']=(tek('varil',1.2,ust=5000,son=.4),'s')
S['tus']=(kat((tek('tus',.12,ust=5000,son=.06),1),(tek('vites',.1,ust=1200,son=.06),.35)),'s');S['kilit']=(kat((tek('tus',.1,ust=2600,son=.05),1),(tek('mayin',.12,ust=2000,son=.06),.4)),'s')
S['pat']=(tek('pat2',.3,ust=5000,son=.15),'s');S['bosal']=(tek('bosal',.6,alt=300,ust=5500,son=.3),'s');S['korna']=(tek('korna',.75,ust=5000),'s');S['kac']=(tek('kac',.8,ust=6000,son=.2),'s')
l=H['lastik'];L=lambda a,b:l[int(a*K):int(b*K)]
S['lastik']=(dongu(duz(suz(L(.72,2.42),180,4200),.12),1.35,.33),'l')
S['toprak']=(dongu(suz(H['toprak2'],50,7000),2.4,.4),'l')
for k,s,u in(('ruzgar',4.4,4000),('yol',3.5,4500),('deniz',7.,4500),('sehir',7.5,4500),('kir',8.,5000),('kalabalik',4.4,5000)):S[k]=(dongu(suz(H[k],40,u),s,.5),'d')
PERDE={}
for k,a,b,s in(('v8bos',110,140,2.4),('v8orta',110,140,2.4),('v12a',225,310,2.4),('v12b',85,125,2.4),('eski2',110,140,2.),('dizel',110,145,2.4),('alti',185,240,2.4),('elek',240,300,2.4)):
    x,f=sabit(H[k],a,b,s);S['m_'+k]=(x,'m');PERDE[k]=round(f,1)
# yükseklik: en gür 150 ms içindeki güç eski sesle aynı olsun
gur=lambda x,r:float(np.sqrt(np.convolve(x*x,np.ones(int(.15*r))/int(.15*r),'same').max()))
HE={}
if ESKI:
    b=open(ESKI,'rb').read();n,sr=struct.unpack('<II',b[:8])
    for h in json.loads(b[8:8+n]):o=8+n+h['o']*2;HE[h['k']]=gur(np.frombuffer(b[o:o+h['n']*2],'<i2')/32768,sr)
VAR={'tus':.1,'pat':.2,'bosal':.13,'korna':.2,'kac':.16,'toprak':.2,'kir':.12,'kalabalik':.14}
KAT={'carp':1.35,'carp2':1.25,'patla':1.1,'inis':.9,'kirik':.85}  # çarpma tok, cam kırığı kısık
liste=[];govde=b''
for k,(x,t) in S.items():
    hz=11025 if t=='d' else SR;x=resample_poly(x,1,K//hz);hedef=.16 if t=='m' else HE.get(k,VAR.get(k,.18))*KAT.get(k,1)
    x=x*hedef/gur(x,hz);x=np.where(abs(x)>.7,np.sign(x)*(.7+.28*np.tanh((abs(x)-.7)/.28)),x)
    if t!='s':x=x-x.mean()
    b=(np.clip(x,-1,1)*32000).astype('<i2').tobytes();h={'k':k,'t':'s' if t=='s' else 'l','o':len(govde)//2,'n':len(b)//2}
    if hz!=SR:h['r']=hz
    liste.append(h);govde+=b;print(f'{k:10s} {len(x)/hz:5.2f} sn  gür {gur(x,hz):.3f} (hedef {hedef:.3f})  tepe {abs(x).max():.2f}')
h=json.dumps(liste).encode();h+=b' '*((4-(8+len(h))%4)%4);open('public/v/ses.bin','wb').write(struct.pack('<II',len(h),SR)+h+govde);print(len(govde)//1024,'KB',PERDE)
