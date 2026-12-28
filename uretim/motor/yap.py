"""Motor sesini motor.c benzetiminden kurar: public/v/m/<id>.bin
Oyunda yalnız elektrikli araç (vol) bununla üretilir; ötekiler kayit.py ile kurulan takımları kullanır.
Önce: gcc -O2 -o /tmp/motor motor.c -lm.
python3 yap.py [id ...]"""
import numpy as np,subprocess,json,struct,os,sys,re,glob
BU=os.path.dirname(os.path.abspath(__file__));KOK=os.path.join(BU,'..','..');SR=24000
ES=lambda n:[720/n*i for i in range(n)]
CAPRAZ=dict(aci=ES(8),bank=[0,1,0,1,1,0,1,0]);DUZ8=dict(aci=ES(8),bank=[0,1]*4);D4=dict(aci=ES(4));D6=dict(aci=ES(6),bank=[0,1]*3);S6=dict(aci=ES(6),bank=[0,0,0,1,1,1]);S5=dict(aci=ES(5));V12=dict(aci=ES(12),bank=[0,1]*6);HAVA4=dict(aci=ES(4),bank=[0,1,1,0])
# gerçek karşılıklarının ateşleme düzeni; boru boyları ve susturucu tahmini. kol, toplayici, kuyruk: milisaniye
MOTOR=dict(
 kor=dict(CAPRAZ,kol=2.45,toplayici=6.42,kuyruk=7.05,parlak=4200,turbo=.6),
 boz=dict(CAPRAZ,kol=4.5,toplayici=6.4,kuyruk=14.31,parlak=3800,bas=1.6,kolfark=.09),
 kale=dict(CAPRAZ,xboru=0.5,kol=3.18,toplayici=7.74,kuyruk=9.13,parlak=2400,turbo=.8,bas=1.2),
 sim=dict(D6,xboru=0.65,kolfark=.02,duzensiz=.04,kol=2.9,toplayici=4.2,kuyruk=6.5,parlak=5600,emme=.45),
 cita=dict(S5,kolfark=.03,kol=2.2,toplayici=5,kuyruk=9,parlak=4600,turbo=.6,duzensiz=.09),
 tul=dict(S6,xboru=0.7,kolfark=.02,duzensiz=.04,kol=2.8,toplayici=6,kuyruk=10,parlak=4600,turbo=.5),
 bal=dict(CAPRAZ,kol=2.84,toplayici=5.37,kuyruk=7.02,parlak=3400,turbo=.5,bas=1.7),
 met=dict(DUZ8,xboru=0.35,kolfark=.02,duzensiz=.04,kol=3.05,toplayici=3.16,kuyruk=5.95,parlak=6000,turbo=.6),
 vez=dict(CAPRAZ,xboru=0.5,kol=3.12,toplayici=8.57,kuyruk=10.47,parlak=2000,turbo=.9,bas=1),
 fin=dict(D4,kol=2.3,toplayici=5.4,kuyruk=8,parlak=4400,turbo=.4,duzensiz=.1),
 sal=dict(V12,xboru=0.9,kolfark=.015,duzensiz=.04,kol=1.93,toplayici=6.28,kuyruk=13.95,parlak=1500,turbo=.9),
 dag=dict(D4,kol=2.6,toplayici=6,kuyruk=12,parlak=2200,dizel=1.1,supap=.12,turbo=.7),
 har=dict(D4,kol=3.2,toplayici=4,kuyruk=5,parlak=2400,dizel=1.3,supap=.18,bas=2,duzensiz=.12),
 cek=dict(HAVA4,kol=3.31,toplayici=2.19,kuyruk=1.95,parlak=4600,supap=.22,duzensiz=.13),
 yay=dict(D4,kol=2.4,toplayici=6,kuyruk=12,parlak=2300,dizel=1.0,supap=.1,turbo=.8),
 dev=dict(CAPRAZ,kol=1.79,toplayici=4.2,kuyruk=1.49,parlak=6000,bas=2,kompresor=1.4,duzensiz=.14,kolfark=.1),
 alt=dict(D4,kol=3.4,toplayici=7,kuyruk=11,parlak=3100,supap=.16,emme=.4,duzensiz=.1),
 yed=dict(D4,kol=3.2,toplayici=6.4,kuyruk=10,parlak=3400,supap=.17,emme=.45,duzensiz=.12),
 bar=dict(D4,kol=3.9,toplayici=8.4,kuyruk=13.5,parlak=2300,supap=.14,emme=.3,bas=1.3,duzensiz=.09),
 koz=dict(D4,kol=3.8,toplayici=7.2,kuyruk=9,parlak=2700,supap=.22,emme=.35,bas=1.5,duzensiz=.13),
 mar=dict(D4,kol=3,toplayici=7.5,kuyruk=13,parlak=2700,supap=.1,emme=.35,bas=1.2),
 knt=dict(D4,kol=3.4,toplayici=7.0,kuyruk=3.81,parlak=5200,supap=.1,emme=.4,bas=1.6,duzensiz=.12,kolfark=.09),
 xez=dict(V12,xboru=0.9,kolfark=.012,duzensiz=.04,kol=2.58,toplayici=2.19,kuyruk=3.79,parlak=7000,emme=.35),
 alv=dict(D6,xboru=0.6,kolfark=.018,kol=2.6,toplayici=3.2,kuyruk=4,parlak=7200,emme=.55,duzensiz=.08),
 qar=dict(V12,xboru=0.85,kolfark=.015,duzensiz=.04,kol=2.48,toplayici=3.96,kuyruk=5.62,parlak=6000,emme=.4))
def ayar():
    s=open(KOK+'/src/motor.js').read();return{m[0]:(m[1],float(m[2]),float(m[3])) for m in re.findall(r"^ (\w+):M\('([^']*)',(\d+),(\d+),",s,re.M)}
def benzet(id,rpm,yuk,sure=.8):
    d=dict(MOTOR[id],rpm=rpm,yuk=yuk,sure=sure,cikti='/tmp/motor.f32');subprocess.run(['/tmp/motor']+[f'{k}='+(','.join(map(str,v)) if isinstance(v,list) else str(v)) for k,v in d.items()],check=True);return np.fromfile('/tmp/motor.f32','<f4').astype(float)
def indir(x):# 44100 → SR, döngü olarak (uçlar sürekli kalır)
    n=int(round(len(x)*SR/44100));X=np.fft.rfft(x);Y=np.zeros(n//2+1,complex);k=min(len(X),len(Y)-1);Y[:k]=X[:k];return np.fft.irfft(Y,n)*n/len(x)
# kulağa gelen denge (dB): 0-80, 80-250, 250-800, 800-2500, 2500 üstü. Telefon hoparlörü 150 Hz altını veremez, motor orta katlardan tanınır
RENK=dict(luks=(-5,-2.5,-6,-13,-22),spor=(-9,-4.5,-4,-6.5,-12),yaris=(-13,-6,-4,-5,-9),kaba=(-6,-3,-5,-8,-13),eski=(-9,-4,-4.5,-7,-12),dizel=(-7,-4,-7,-5,-9))
TON=dict(kor='spor',boz='kaba',kale='luks',sim='yaris',cita='spor',tul='spor',bal='kaba',met='yaris',vez='luks',fin='spor',sal='luks',dag='dizel',har='dizel',cek='eski',yay='dizel',dev='kaba',alt='eski',yed='eski',bar='eski',koz='eski',mar='eski',knt='spor',xez='yaris',alv='yaris',qar='spor')
def denge(x,ad,g=.75):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);S=np.abs(X)**2;T=S.sum();K=(0,80,250,800,2500,12000);M=np.log([45,140,450,1400,5000]);w=[g*np.clip(t-10*np.log10(S[(f>=a)&(f<b)].sum()/T+1e-9),-14,14) for t,a,b in zip(RENK[ad],K,K[1:])]
    return np.fft.irfft(X*10**(np.interp(np.log(np.maximum(f,1)),M,w)/20),len(x))
def nokta(bos,red,n):return[int(round(v,-1)) for v in np.exp(np.linspace(np.log(bos),np.log(red*.97),n))]
def elektrik(r,yuk):# asenkron motor: sargı ve dişli tınıları devirle birlikte yükselir
    n=int(SR*.8);t=np.arange(n)/SR;f=round(r/60*.8)/.8;rs=np.random.RandomState(3);S=lambda k,a:a*np.sin(2*np.pi*round(f*k*.8)/.8*t+rs.rand()*6);x=S(2,.30)+S(9,.34)+S(18,.16)+S(27,.05)+S(11.5,.10);u=np.fft.irfft(np.fft.rfft(rs.randn(n))*np.exp(-.5*((np.fft.rfftfreq(n,1/SR)-900)/500)**2),n);return x*(1+.12*np.sin(2*np.pi*5*t))+u/np.abs(u).max()*.07*(1+yuk)
def yaz(id,L):
    H=[];B=b''
    for k,x in L:b=(np.clip(x,-1,1)*32000).astype('<i2').tobytes();H.append(dict(k=k,o=len(B)//2,n=len(b)//2));B+=b
    h=json.dumps(H,separators=(',',':')).encode();h+=b' '*((4-(8+len(h))%4)%4);os.makedirs(KOK+'/public/v/m',exist_ok=True);open(f'{KOK}/public/v/m/{id}.bin','wb').write(struct.pack('<II',len(h),SR)+h+B);return len(B)
def duzey(x,r=.17):x=x-x.mean();x=x*r/(np.sqrt((x**2).mean())+1e-9);return np.tanh(x*1.15)/1.15
if __name__=='__main__':
    A=ayar()
    for id in sys.argv[1:] or A:
        ad,bos,red=A[id];L=[]
        if id=='vol':
            L=[(f'G{r}',duzey(elektrik(r,1))) for r in(1500,4000,8000,13000)]+[(f'K{r}',duzey(elektrik(r,0),.12)) for r in(1500,6000,13000)]
        else:
            for r in nokta(bos,red,6):L.append((f'G{r}',duzey(denge(indir(benzet(id,r,1)),TON[id]))))
            for r in nokta(bos,red,4):L.append((f'K{r}',duzey(denge(indir(benzet(id,r,0)),TON[id],.5),.13)))
        print(id,yaz(id,L)//1024,'KB',' '.join(k for k,_ in L))
