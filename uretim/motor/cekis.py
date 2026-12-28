"""Motor sesleri: gaza basılı tek vites çekiş kayıtlarından (ElevenLabs, ses-kayit/motor/*.mp3) devir devir döngü çıkarır (public/v/m/<takım>.bin).
Kullanım: python uretim/motor/cekis.py <kayıt klasörü>
Ateşleme perdesi kayıt boyunca izlenir, kayıt o perdeye göre zamanda açılıp kapatılarak sabit devre getirilir, sonra kesintisiz döngü kesilir.
Pürüz, egzoz soluğu ve pes gövde kayıttaki gibi kalır; telefon için tiz açılmaz. Döngü adı G<ateşleme Hz>."""
import json,struct,sys,os
import numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from iz import oku,sirt,SR
KL=sys.argv[1];CIK=sys.argv[2] if len(sys.argv)>2 else 'public/v/m';YAL=sys.argv[3].split(',') if len(sys.argv)>3 else 0
G_='../gercek-motor/'
# takım: [(kayıt, izleme aralığı sn, perde alt/üst, bağ anı, bağ perdesi)], döngü perdeleri [(kayıt sırası, Hz)]
TAKIM={
 'v8':([('a2',0,6.4,55,330,5.5,290)],[(0,68),(0,105),(0,165),(0,215),(0,250),(0,290)]),
 'v12':([('v12a',1.0,6,60,330,5.5,290)],[(0,140),(0,205),(0,245),(0,288)]),
 'd6':([('f6b',0,5.75,80,330,5,285),('f6a',.4,5.5,120,320,4.5,262)],[(0,117),(0,170),(1,210),(1,240),(0,285)]),
 't4':([('t4a',.05,5.05,90,240,4,185)],[(0,140),(0,160),(0,190)]),
 's6':([('i6b',0,5.2,60,230,4.5,165)],[(0,72),(0,120),(0,160)]),
 'e4':([('k4b',.3,7.4,60,200,6.5,140)],[(0,102),(0,122),(0,142)]),
 'dz':([('dzb',.5,5.2,60,200,4,125)],[(0,84),(0,108),(0,132)]),
 'bb':([('bbb',.4,7.3,50,150,4,105)],[(0,60),(0,86),(0,108)]),
 # gerçek araç kayıtları (Freesound, CC0): ses-kayit/gercek-motor
 'gs6':([(G_+'supra-dinamometre-496171',18.3,25.4,150,430,22,265),(G_+'supra-dinamometre-496171',2.4,4.1,90,225,3.8,200)],[(1,125),(1,165),(0,205),(0,255),(0,315)]),
 'gt4':([(G_+'mini-vites-669623',4.1,9.1,75,225,8,195),(G_+'mini-vites-669623',1.0,3.6,38,130,2.6,85)],[(1,62),(0,90),(0,115),(0,150),(0,185),(0,210)]),
 'gv8':([(G_+'maserati-kalkis-585215',8.1,9.7,80,225,9.4,212),(G_+'maserati-kalkis-585215',10,12.2,150,220,11,190)],[(0,115),(0,150),(0,182),(0,214)]),
 'gyr':([(G_+'eski-yaris-arabasi-472610',26,32,70,165,31,155)],[(0,88),(0,105),(0,128),(0,152)])}
kw=butter(2,170,'hp',fs=SR,output='sos');guc=lambda x:float(np.sqrt((sosfilt(kw,np.tile(x,2))[len(x):]**2).mean()))
def bant(x,a,b):P=abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/SR);return 10*np.log10(P[(f>=a)&(f<b)].sum()/P.sum()+1e-9)
def uzat(o,per,sure,rng=np.random.default_rng(3)):
    """kısa sabit devirli parçayı uzatır: rastgele yerlerden alınan dilimler en benzeştikleri noktada birbirine bağlanır, tekrar duyulmaz"""
    g=int(.05*SR);y=o[:int(min(len(o)*.6,.9*SR))].copy()
    while len(y)<sure*SR:
        u=int(rng.uniform(.3,.55)*SR);u=min(u,len(o)-g-int(per)-2);b=int(rng.integers(0,len(o)-u-int(per)-1));s=y[-g:];c=[float(np.dot(s,o[b+j:b+j+g])/(1e-9+np.linalg.norm(o[b+j:b+j+g])))for j in range(int(per)+1)];j=int(np.argmax(c));p=o[b+j:b+j+u]
        r=max(0,min(1,c[j]/(1e-9+np.linalg.norm(s))));w=np.linspace(0,np.pi/2,g);A,B=np.cos(w),np.sin(w);k=1/np.sqrt(A*A+B*B+2*r*A*B);y=np.concatenate([y[:-g],(s*A+p[:g]*B)*k,p[g:]])
    return y
def dongu(x,t,q,fk):
    """perdesi fk'ye en yakın parçayı sabit fk'ye getirir, döngüye kapatır"""
    m=np.arange(len(x))/SR;f=np.interp(m,t,q);f=np.convolve(f,np.ones(2205)/2205,'same');f[:1102]=f[1102];f[-1102:]=f[-1103]
    ic=(m>=t[0]+.06)&(m<=t[-1]-.06);sap=np.abs(np.log2(f/fk));sap[~ic]=9
    # fk çevresinde en uzun bölüm: en çok 2.4 sn, perde sapması en çok yarım oktavın yarısı
    c=int(sap.argmin());A=B=c;lim=.16
    while B-A<2.4*SR:
        a=sap[A-1] if A>0 else 9;b=sap[B+1] if B+1<len(x) else 9
        if min(a,b)>(lim if B-A>1.25*SR else .5):break
        if a<b:A-=1
        else:B+=1
    y=x[A:B+1];h=f[A:B+1];e=np.sqrt(np.convolve(y*y,np.ones(2756)/2756,'same')+1e-9);y=y/e # seviye tırmanışı düzleşir
    faz=np.cumsum(h)/SR;n=int(faz[-1]/fk*SR);z=np.interp(np.arange(n)*fk/SR,faz,np.arange(len(y)));k=np.arange(-8,8);i=np.floor(z).astype(int);o=np.zeros(n)
    for j in k:
        u=z-i-j;w=np.sinc(u)*np.where(abs(u)<8,.5+.5*np.cos(np.pi*u/8),0);o+=w*y[np.clip(i+j,0,len(y)-1)]
    # tam çevrim uzunluğu: sekiz ateşlemenin katı, en benzer yerde kapanır
    g=int(.22*SR);per=SR/fk*8;L=int((n-g)//per)
    if L<1:per=SR/fk*2;L=int((n-g)//per)
    N=int(round(L*per));en=(-9,N)
    for d in range(-int(SR/fk/2),int(SR/fk/2),2):
        M=N+d
        if M+g>n or M<g:continue
        r=np.corrcoef(o[:g],o[M:M+g])[0,1]
        if r>en[0]:en=(r,M)
    r,N=en;o=uzat(o,SR/fk,2.7);n=len(o);N=n-g
    M=max(range(N-int(SR/fk*8),N+1),key=lambda M:float(np.dot(o[:g],o[M:M+g])/(1e-9+np.linalg.norm(o[M:M+g]))));N=M;r=float(np.corrcoef(o[:g],o[N:N+g])[0,1])
    w=np.linspace(0,np.pi/2,g);d=o[:N].copy();r=max(0,r);a,b=np.sin(w),np.cos(w);k=1/np.sqrt(a*a+b*b+2*r*a*b);d[:g]=(o[:g]*a+o[N:N+g]*b)*k;return d,r,N/SR
if __name__=='__main__':
    # elektrikli araç: sabit motor uğultusu kaydı (p4.mp3, 'elek') kalınlaştırılır
    e=oku(KL+'/../p4.mp3')[int(29.95*SR):int(33.55*SR)];L=[];G=b''
    for k in(.24,.42):
        n=int(len(e)/k);y=np.interp(np.arange(n)*k,np.arange(len(e)),e);g=int(.3*SR);N=int(2.7*SR);w=np.linspace(0,np.pi/2,g);d=y[:N].copy();d[:g]=y[:g]*np.sin(w)+y[N:N+g]*np.cos(w);d=d/guc(d)*.1;b=(np.clip(d,-1,1)*32000).astype('<i2').tobytes();L.append({'k':'G'+str(round(547*k)),'o':len(G)//2,'n':len(b)//2});G+=b
    h=json.dumps(L).encode();h+=b' '*((4-(8+len(h))%4)%4);open(f'{CIK}/vol.bin','wb').write(struct.pack('<II',len(h),SR)+h+G)
    for ad,(kay,dev) in TAKIM.items():
        if YAL and ad not in YAL:continue
        Z=[(oku(f'{KL}/{k[0]}.mp3'),)for k in kay];Z=[(z[0],*sirt(z[0],*k[1:]))for z,k in zip(Z,kay)];L=[];G=b'';F=[]
        for i,fk in dev:
            d,r,s=dongu(*Z[i],fk);F.append((fk,d,r,s))
        for fk,d,r,s in F:
            P=np.fft.rfft(d);f=np.fft.rfftfreq(len(d),1/SR);P*=(f/45)**2/(1+(f/45)**4)**.5/(1+(f/(3800 if ad[0]=='g' else 7000))**4)**.5
            # döngülerin rengi birbirine yaklaşsın: orta bant gövdeye göre en çok -14, en az -4 dB
            d=np.fft.irfft(P,len(d));o=bant(d,400,2500);h=float(np.clip(o,-9,-6 if ad[0]=='g' else -4)-o);h=float(np.clip(h,-6,12));R=np.fft.rfft(d);d=np.fft.irfft(R*10**(h*np.clip(np.log2(np.maximum(f,1)/200)/1.2,0,1)/20),len(d))
            # yalnız dipten gelen motor telefonda duyulmaz: 130 Hz altı en çok 5 dB iner
            z=float(np.clip(bant(d,0,130)+5,0,5));R=np.fft.rfft(d);d=np.fft.irfft(R*10**(-z*np.clip(np.log2(200/np.maximum(f,1))/.8,0,1)/20),len(d));d=d/guc(d)*.115;t=abs(d).max()
            if t>.9:d=np.tanh(d/t*1.3)*.9/np.tanh(1.3)
            b=(d*32000).astype('<i2').tobytes();L.append({'k':'G'+str(fk),'o':len(G)//2,'n':len(b)//2});G+=b
            print(ad.ljust(4),fk,f'{s:.2f}s benzerlik {r:.2f} tepe {t:.2f} eş {h:+.1f}','bant',[round(bant(d,a,c)) for a,c in((0,120),(120,250),(250,500),(500,1000),(1000,2000),(2000,4000),(4000,11000))])
        h=json.dumps(L).encode();h+=b' '*((4-(8+len(h))%4)%4);open(f'{CIK}/{ad}.bin','wb').write(struct.pack('<II',len(h),SR)+h+G)
