"""Efekt, ortam ve arayüz seslerini oyunun ses dosyasına (public/v/ses.bin) çevirir.
Kullanım: python uretim/ses.py <ElevenLabs paketleri: p1,p2,p4,p5,p6.mp3> <Stunt Rally sesleri> <SuperTuxKart sesleri> <Kenney paketleri>
Kaynaklar ve lisansları THIRD_PARTY_NOTICES.md bölüm 5'te. Geri sayım, tur, bitiş, uyarı ve kilit sesleri burada hesaplanır.
Ölçü: telefon hoparlörü 400 Hz'in altını veremez. Bu yüzden her efektin gücü 400 Hz üstünde yeniden ölçülür (tel) ve aynı düzeye getirilir;
pesi ağır olanın pesi kısılır, tizi sönük olanın tizi açılır. Aynı adla biten .1 .2 .3 sesler bir olayın çeşitleridir, oyun sırayla değiştirir."""
import json,struct,subprocess,sys
import numpy as np
from scipy.signal import butter,resample_poly,sosfilt
HAM,SR3,STK,KEN=sys.argv[1:5];K=44100;SR=22050;rng=np.random.default_rng(7)
def oku(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(K),'-'],capture_output=True,check=True).stdout,'<f4').astype(float)
# paketlerdeki kayıtlar ve süreleri (sonlarındaki 0,25 sn boşlukla)
PAKET={'p1':'atis .85 carp 1.61 carp2 .85 dalga 1.73 fuze 1.73 inis 1.13 kalkan 1.33 kirik 1.33 mayin 1.05 nitro 2.25 patla 2.81 patla2 1.53 simsek 2.45 surt 1.45 tamir 1.13 tus .73 v8y 4.25 varil 2.01',
 'p2':'al .85 basla 1.45 bitis 2.73 bosal .930249 deniz 8.25 gec 1.13 kir 10.25 lastik 4.25 pat .73 ruzgar 5.25 say .73 sehir 10.25 toprak 4.25 tur 1.05 uyari .73 vites .73 yol 4.25',
 'p4':'v8bos 4.25 v8orta 4.25 v12a 4.25 eski 4.25 dizel 4.25 alti 4.25 v12b 4.25 elek 4.25 korna 1.05 kalabalik 5.25 kac 1.13',
 'p5':'lastik2 3.280204 pat2 .981429 eski2 3.280204 toprak2 3.138412',
 'p6':' '.join(k+' 5.25'for k in'fuze3 atis3 kalkan3 simsek3 dalga3 mayin3 tamir3 nitro3 patlaA patlaB agirA agirB agirC hafifA hafifB hafifC surtun3 kayma3 yol3'.split())}
H={}
for p,l in PAKET.items():
    x=oku(f'{HAM}/{p}.mp3');q=l.split();t=0
    for k,d in zip(q[::2],q[1::2]):d=float(d);H[k]=x[int(t*K):int((t+d-.25)*K)];t+=d
def suz(x,alt=0,ust=0):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/K)
    if ust:F=F/(1+(f/ust)**6)**.5
    if alt:F=F*(f/alt)**3/(1+(f/alt)**6)**.5
    return np.fft.irfft(F,len(x))
def ton(x,**d):
    """eşitleme: ton(x,f100=-6,f3000=4) verilen frekanslarda dB, aralar yumuşak geçer"""
    p=sorted((int(k[1:]),v)for k,v in d.items());F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/K);return np.fft.irfft(F*10**(np.interp(np.log(np.maximum(f,1)),[np.log(a)for a,_ in p],[b for _,b in p])/20),len(x))
zarf=lambda x,t=.01:np.sqrt(np.convolve(x*x,np.ones(int(t*K))/int(t*K),'same'))
TEL=butter(2,400,'hp',fs=K,output='sos');gur=lambda x:float(np.sqrt(np.convolve(sosfilt(TEL,x)**2,np.ones(int(.12*K))/int(.12*K),'same').max()))
def kes(x,sure,son=.12,esik=.1):
    """baştaki sessizliği atar, kuyruğu yumuşakça bitirir"""
    e=zarf(x);b=max(0,int(np.argmax(e>e.max()*esik)-.004*K));x=x[b:b+int(sure*K)].copy();n=min(len(x)//2,int(son*K));x[-n:]*=np.cos(np.linspace(0,np.pi/2,n))**2;m=int(.0015*K);x[:m]*=np.linspace(0,1,m);return x
def kat(*a):
    """katmanlar: (ses, telefonda duyulan güç, gecikme sn)"""
    a=[(x,g,(z[0] if z else 0))for x,g,*z in a];o=np.zeros(max(len(x)+int(z*K)for x,g,z in a))
    for x,g,z in a:i=int(z*K);o[i:i+len(x)]+=x/max(1e-6,gur(x))*g
    return o
def dongu(x,sure,gecis=.35):
    """eşit güçlü geçişle kesintisiz döngü"""
    n=int(sure*K);g=int(gecis*K);x=x[:n+g];n=len(x)-g;o=x[:n].copy();w=np.linspace(0,np.pi/2,g);o[:g]=x[:g]*np.sin(w)+x[n:n+g]*np.cos(w);return o
def duz(x,t=.25):
    e=zarf(x,t);return x/np.maximum(e,e.max()*.12)
# ---- hesaplanan arayüz sesleri: üç hafif akortsuz testere + kapanan süzgeç + kısa oda yankısı
def nota(f,sure,ac=6,kapa=9,vur=.25,sus=0):
    t=np.arange(int(sure*K))/K;x=sum(((t*f*d+rng.random())%1*2-1)for d in(.996,1,1.0045))/3+.5*np.sin(6.2831853*f*t)
    a=np.exp(-t*kapa)*(1-sus)+sus;y=np.zeros_like(x);b=0.;c=0.;L=np.clip(6.2831853*f*(1+ac*np.exp(-t*kapa*1.2))/K,0,.9)
    for i in range(len(x)):b+=L[i]*(x[i]-b);c+=L[i]*(b-c);y[i]=c
    n=rng.standard_normal(len(x))*np.exp(-t*170)*vur;y=y*a+suz(n,1500,8000);m=int(.002*K);y[:m]*=np.linspace(0,1,m);n=int(min(.05,sure*.3)*K);y[-n:]*=np.linspace(1,0,n)**2;return y
def oda(x,pay=.22,sure=.35):
    n=int(sure*K);h=rng.standard_normal(n)*np.exp(-np.arange(n)/K*11);h=suz(h,500,6000);h/=np.sqrt((h**2).sum());N=len(x)+n;y=np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(h,N),N);o=np.zeros(N);o[:len(x)]=x;return o+pay*y
def dizi(*a):
    """(nota sesi, başlama, güç)"""
    o=np.zeros(max(int(z*K)+len(x)for x,z,g in a))
    for x,z,g in a:i=int(z*K);o[i:i+len(x)]+=x*g
    return o
def tis(sure,alt,ust,k):t=np.arange(int(sure*K))/K;return suz(rng.standard_normal(len(t)),alt,ust)*np.exp(-t*k)*np.minimum(1,t/.004)
def supur(sure,a,b,k=3):
    """yükselen parıltı"""
    t=np.arange(int(sure*K))/K;f=a*(b/a)**(t/sure);F=np.cumsum(f)/K*6.2831853;return(np.sin(F+2.2*np.sin(F*1.5))+.6*np.sin(F*2.01+1.4*np.sin(F*3)))*np.minimum(1,t/.03)*np.exp(-np.maximum(0,t-sure*.6)*k/sure)
sr=lambda n:oku(f'{SR3}/{n}.wav');stk=lambda n:oku(f'{STK}/{n}.ogg');ken=lambda n:oku(f'{KEN}/{n}.ogg')
S={}
# ---- silahlar ve güçler
S['fuze']=(kat((kes(H['fuze3'],1.35,.5),1)),'s')
S['atis']=(kat((ton(kes(H['atis3'],.45,.15),f100=-8,f400=0,f1200=7,f6000=0,f11000=-4),1),(nota(520,.12,8,30,.1),.35)),'s')
S['kalkan']=(kat((ton(kes(H['kalkan3'],.75,.3),f150=-9,f500=0,f3000=6),1,.16),(suz(supur(.42,420,1180),300,7000),.6)),'s')
S['simsek']=(kat((kes(H['simsek3'],1.5,.5),1),(kes(H['patla2'],.7,.3),.25)),'s')
S['dalga']=(kat((ton(kes(H['dalga3'],1.05,.4),f100=-9,f300=-2,f1500=6,f6000=4),1),(tis(.6,700,6000,6),.5),(kes(H['patla2'],.5,.25),.3)),'s')
S['mayin']=(kat((kes(H['mayin3'],.6,.2),1)),'s')
S['tamir']=(kat((kes(H['tamir3'],.62,.2),1),(nota(988,.18,5,18,.05),.3,.42)),'s')
S['nitro']=(kat((ton(kes(stk('nitro'),1.55,.7),f100=-10,f300=-2,f1500=4,f6000=2),1),(tis(.5,1400,8000,7),1.),(ton(kes(H['nitro3'],1.3,.6),f120=-10,f800=3),.55)),'s')
# ---- patlama ve çarpmalar: gövde + sac + cam
for i,(a,c)in enumerate((('patlaA','kirik'),('patlaB','varil')),1):S[f'patla.{i}']=(kat((ton(kes(H[a],1.9,.8),f60=-3,f150=-6,f500=0,f2500=5,f8000=3),1),(kes(H[c],.8,.35),.22,.28)),'s')
S['patla2']=(kat((ton(kes(H['patla2'],1.1,.45),f150=-7,f500=0,f3000=6),1),(tis(.5,900,6000,8),.3)),'s')
for i,(a,c)in enumerate((('agirA','crash_11'),('agirB','crash_08'),('agirC','crash_06')),1):S[f'carp.{i}']=(kat((kes(H[a],.95,.4),1),(kes(sr(c),.5,.25),.45)),'s')
for i,(a,c)in enumerate((('hafifA','crash_05'),('hafifB','crash_07'),('hafifC','crash_03')),1):S[f'carp2.{i}']=(kat((ton(kes(H[a],.38,.18),f150=-5,f600=0,f3000=4),1),(ton(kes(sr(c),.28,.14),f150=-4,f3000=3),.6)),'s')
S['carp2.4']=(kat((ton(kes(sr('crash_09'),.4,.2),f150=-4,f3000=2),1)),'s')
S['kirik']=(kat((kes(H['kirik'],.8,.3),1)),'s');S['surt']=(kat((kes(H['surt'],.85,.3),1)),'s');S['varil']=(kat((kes(H['varil'],1.2,.4),1)),'s')
S['inis']=(kat((ton(kes(H['inis'],.5,.2),f150=-3,f1500=3),1),(kes(sr('hit_terrain3'),.35,.2),.4)),'s')
S['surtun']=(dongu(duz(ton(H['surtun3'][int(.3*K):int(2.6*K)],f150=-4,f3000=2),.1),1.8,.4),'l')
# ---- lastik, yol, vites, egzoz
S['lastik']=(dongu(suz(stk('skid'),250,7000),2.6,.35),'l')
S['yol']=(dongu(duz(ton(H['yol3'][int(.9*K):int(4.7*K)],f60=-16,f150=-14,f400=0,f1000=9,f3000=10,f8000=4),.4),3.,.5),'l')
S['toprak']=(dongu(suz(H['toprak2'],50,8000),2.4,.4),'l')
S['vites.1']=(kat((kes(sr('engines_gear_shift1'),.19,.08),1)),'s');S['vites.2']=(kat((kes(sr('engines_gear_shift4a'),.17,.07),1)),'s')
S['pat']=(kat((ton(kes(H['pat2'],.3,.15),f150=-5,f600=2,f2500=6),1)),'s')
S['bosal']=(kat((suz(kes(H['bosal'],.45,.25),500,7000),1)),'s')
S['gec']=(kat((ton(kes(H['gec'],.75,.3),f150=-8,f500=0,f2500=8),1)),'s')
S['korna']=(kat((kes(H['korna'],.75),1)),'s');S['kac']=(kat((kes(H['kac'],.8,.2),1)),'s')
# ---- yarış işaretleri ve arayüz
S['say']=(oda(dizi((nota(784,.34,7,7,.35),0,1),(nota(392,.3,8,9,.0),0,.5))),'s')
S['basla']=(oda(dizi(*[(nota(f,.95,9,3.2,.3,.1),0,g)for f,g in((784,.8),(1175,.8),(1568,.7),(392,.5))],(tis(.7,1500,9000,6),0,.25)),.3,.5),'s')
S['tur']=(oda(dizi((nota(1047,.16,6,12),0,.8),(nota(1319,.16,6,12),.09,.85),(nota(1568,.5,7,6),.18,1))),'s')
S['al']=(oda(dizi((nota(988,.1,5,20,.2),0,.7),(nota(1480,.32,6,9,.15),.065,1)),.18),'s')
S['kilit']=(kat((nota(1760,.06,3,30,.3),1),(nota(1760,.09,3,26,.3),1,.075)),'s')
S['uyari']=(kat((nota(1245,.1,8,5,.1,.5),1),(nota(932,.12,8,6,.1,.4),1,.1)),'s')
S['bitis']=(oda(dizi(*[(nota(f,.16,7,9),z,.8)for f,z in((784,0),(988,.13),(1175,.26))],*[(nota(f,1.5,9,2.2,.3,.05),.42,g)for f,g in((784,.7),(988,.6),(1175,.65),(1568,.8))],(tis(1.,2000,9000,4),.42,.22)),.35,.6),'s')
S['tus']=(kat((kes(ken('interface-sounds/select_002'),.05,.02),1),(kes(ken('interface-sounds/click_005'),.05,.02),.4)),'s')
S['sec']=(kat((kes(ken('interface-sounds/confirmation_002'),.4,.2),1)),'s')
for k,s,u in(('ruzgar',4.4,5000),('deniz',7.,5000),('sehir',7.5,5000),('kir',8.,5200),('kalabalik',4.4,5000)):S[k]=(dongu(suz(H[k],80,u),s,.5),'d')
liste=[];govde=b''
for k,(x,t)in S.items():
    if t=='s':
        # telefonda duyulan en gür 0,12 sn hep aynı; bütün banttaki tepe taşarsa yumuşakça bastırılır
        for _ in range(3):x=x*.24/gur(x);x=np.where(abs(x)>.6,np.sign(x)*(.6+.36*np.tanh((abs(x)-.6)/.36)),x)
    else:x=x-x.mean();x=x*.1/np.sqrt((sosfilt(TEL,np.tile(x,2))[len(x):]**2).mean());m=abs(x).max();x=x if m<.95 else np.tanh(x/m*1.5)/np.tanh(1.5)*.95
    hz=11025 if t=='d'else SR;y=resample_poly(x,1,K//hz);b=(np.clip(y,-1,1)*32000).astype('<i2').tobytes();h={'k':k,'t':'s'if t=='s'else'l','o':len(govde)//2,'n':len(b)//2}
    if hz!=SR:h['r']=hz
    liste.append(h);govde+=b;r=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-9);P=abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/K);q=lambda a,b:round(P[(f>=a)&(f<b)].sum()/P.sum()*100)
    print(f"{k:10s} {len(y)/hz:5.2f} sn  kayıp {r(x)-r(sosfilt(TEL,x)):4.1f} dB  tel gür {gur(x):.2f} tepe {abs(x).max():.2f}  <250 {q(0,250)} orta {q(250,2000)} >2k {q(2000,2e4)}")
h=json.dumps(liste).encode();h+=b' '*((4-(8+len(h))%4)%4);open('public/v/ses.bin','wb').write(struct.pack('<II',len(h),SR)+h+govde);print(len(govde)//1024,'KB')
