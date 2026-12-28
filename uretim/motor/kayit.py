"""Motor sesleri: Stunt Rally 3'ün devir devir motor kayıtlarını oyunun döngülerine çevirir (public/v/m/<takım>.bin).
Kaynak: github.com/stuntrally/stuntrally3 data/sounds/engines, CryHam, CC BY 4.0. engine-sim ile sabit devirde kaydedilmiş, dosya adındaki sayı x 1000 devir.
Kullanım: python uretim/motor/kayit.py <engines_*.wav klasörü>
Her döngü 1,8 saniyedir: bütün devirlerde tam sayıda motor çevrimi eder, ek yeri duyulmaz. Telefonun hoparlörü 300 Hz'in altını veremediği için
ses 300-2000 Hz arasında toplanır; bütün devirler aynı renge ve telefonda aynı yüksekliğe getirilir."""
import glob,json,re,struct,sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,resample_poly,sosfilt
KL=sys.argv[1];SR=22050;SN=1.8;N=int(SR*SN);G=int(.09*SR)
# takım: (kayıt adı, devirler, renk eğimi dB/oktav, tek perdenin payı sınırı)
TAKIM={'v8a':('b-v8',range(1,8),-1.),'v8b':('ct-v8',range(1,8),-2.),'v8c':('v8f',range(1,10),0.),'v8d':('gv8',range(1,8),-2.5),
 'a6':('b-i6r',range(1,9),-.5),'d6':('tsp',range(1,11),.5),'v12':('v12d',range(1,11),.5),
 'd4a':('su-mid',range(1,9),0.),'d4b':('su-low',range(1,8),-1.5),'d4c':('su-oe',range(1,9),.5),'diz':('su-low',range(1,6),-1.5)}
BANT=np.array([44,88,176,353,707,1414,2828,5657,11025.]);RENK=np.array([-14,-7,-3,0,0,-2,-9,-16.])# oktav bantlarının hedefi (dB)
def oku(p):
    r,x=wavfile.read(p);x=x.astype(float)/32768
    if x.ndim>1:x=x.mean(1)
    return resample_poly(x,1,r//SR)
def dongu(x):
    b=int((len(x)-N-G)//2)if len(x)>N+G else 0;x=x[b:b+N+G]
    if len(x)<N+G:# kısa kayıt: tam çevrimlerle uzatılır
        n=int(len(x)-G);n-=n%int(SR*.12);y=x[:n].copy();w=np.sin(np.linspace(0,np.pi/2,G))**2;y[:G]=x[:G]*w+x[n:n+G]*(1-w);return np.tile(y,N//n+1)[:N]
    o=x[:N].copy();w=np.sin(np.linspace(0,np.pi/2,G))**2;o[:G]=x[:G]*w+x[N:N+G]*(1-w);return o
def renk(x,egim):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);P=abs(F)**2;L=np.array([10*np.log10(P[(f>=a)&(f<b)].sum()+1e-9) for a,b in zip(BANT[:-1],BANT[1:])]);H=RENK+egim*np.arange(-3,5);d=H-L;d-=np.average(d,weights=10**((L-L.max())/20));d=np.clip(d*.85,-15,13)
    m=np.sqrt(BANT[:-1]*BANT[1:]);return np.fft.irfft(F*10**(np.interp(np.log(np.maximum(f,1)),np.log(m),d)/20),len(x))
def cizgi(x,pay=.17):
    """tek bir perde uğultuya dönmesin: gücün pay'ından fazlasını tutan çizgi kısılır"""
    F=np.fft.rfft(x)
    for _ in range(12):
        P=abs(F)**2;i=int(P.argmax());s=slice(max(0,i-2),i+3);p=P[s].sum()/P.sum()
        if p<=pay:break
        F[s]*=np.sqrt(pay*(1-p)/(p*(1-pay)))
    return np.fft.irfft(F,len(x))
TEL=butter(2,400,'hp',fs=SR,output='sos');tel=lambda x:np.sqrt((sosfilt(TEL,np.tile(x,2))[len(x):]**2).mean())
def tikirti(x,devir):
    """dizel vuruntusu: her ateşlemede kısa, tiz bir çıtırtı"""
    rng=np.random.default_rng(devir);h=devir/60*2;t=np.arange(N)/SR;n=rng.standard_normal(N);F=np.fft.rfft(n);f=np.fft.rfftfreq(N,1/SR);n=np.fft.irfft(F*np.exp(-((np.log2(np.maximum(f,1)/2300))**2)/.5),N);n/=n.std();faz=(t*h)%1;k=np.floor(t*h).astype(int)%4;kuv=np.array([1,.72,.9,.8])[k];return x/x.std()+n*np.exp(-faz/h/.0035)*kuv*1.5
import os
for ad,(kay,dev,egim) in TAKIM.items():
    L=[];govde=b''
    for d in dev:
        x=renk(dongu(oku(f'{KL}/engines_{kay}-{d}.wav')),egim)
        if ad=='diz':x=tikirti(x,d*1000)
        x=cizgi(cizgi(x));x/=x.std();x=np.tanh(x*.75)/.75;x=renk(x,egim);x=cizgi(x);x*=.085*(1+.35*(d-dev[0])/(len(dev)-1))/tel(x);t=abs(x).max()
        if t>.95:x=np.tanh(x/t*1.4)*.95/np.tanh(1.4)
        b=(x*32000).astype('<i2').tobytes();L.append({'k':'G'+str(d*1000),'o':len(govde)//2,'n':len(b)//2});govde+=b
        P=abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(N,1/SR);q=lambda a,b:round(P[(f>=a)&(f<b)].sum()/P.sum()*100);print(ad.ljust(4),d*1000,'tel',round(20*np.log10(tel(x)),1),'tepe',round(abs(x).max(),2),'<250',q(0,250),'orta',q(250,2000),'>2k',q(2000,11025),'çizgi',round(max(P[max(0,i-2):i+3].sum() for i in P.argsort()[-3:])/P.sum()*100),'ek',round(abs(x[0]-x[-1])/np.abs(np.diff(x)).max(),2))
    h=json.dumps(L).encode();h+=b' '*((4-(8+len(h))%4)%4);open(f'public/v/m/{ad}.bin','wb').write(struct.pack('<II',len(h),SR)+h+govde)
