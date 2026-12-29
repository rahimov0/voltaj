"""Efekt, ortam ve arayüz seslerini oyunun ses dosyasına (public/v/ses.bin) çevirir.
Kullanım: python uretim/ses.py <ElevenLabs paketleri: p1,p2,p4,p5,p6.mp3> <Stunt Rally sesleri> <SuperTuxKart sesleri> <Kenney paketleri>
Kaynaklar ve lisansları THIRD_PARTY_NOTICES bölüm 5'te. Hesapla üretilen ses yoktur: arayüz ve işaret sesleri de gerçek vuruş kayıtlarından kurulur.
Ölçü: her efektin gücü telefonun verebildiği bantta (220 Hz üstü) aynı düzeye getirilir. Tiz açılmaz; yumusat() tizi hafifçe indirir.
Aynı adla biten .1 .2 .3 sesler bir olayın çeşitleridir, oyun sırayla değiştirir."""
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
TEL=butter(2,220,'hp',fs=K,output='sos');gur=lambda x:float(np.sqrt(np.convolve(sosfilt(TEL,x)**2,np.ones(int(.12*K))/int(.12*K),'same').max()))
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
EL=lambda n:oku(f'{HAM}/efekt/el_{n}.mp3')
def perde(x,k):"""kaydı k katı hızda çalar: k<1 kalınlaştırır""";n=int(len(x)/k);return np.interp(np.arange(n)*k,np.arange(len(x)),x)
def dizi(*a):
    """(ses, başlama, güç)"""
    o=np.zeros(max(int(z*K)+len(x)for x,z,g in a))
    for x,z,g in a:i=int(z*K);o[i:i+len(x)]+=x/max(1e-6,gur(x))*g
    return o
yumusat=lambda x,k=1:ton(x,f900=0,f2500=-3*k,f6000=-8*k,f11000=-13*k)
sr=lambda n:oku(f'{SR3}/{n}.wav');stk=lambda n:oku(f'{STK}/{n}.ogg');ken=lambda n:oku(f'{KEN}/{n}.ogg')
S={}
vur=lambda n,k=1:perde(ken('impact-sounds/impact'+n),k)
# ---- silahlar ve güçler: kaydın kendisi, altında gerçek bir vuruşun gövdesi
S['fuze']=(yumusat(kat((kes(H['fuze3'],1.35,.5),1),(kes(vur('Punch_heavy_001'),.4,.2),.5))),'s')
S['atis']=(yumusat(kat((kes(EL('atis'),.6,.3),1),(kes(H['atis3'],.3,.15),.3)),.7),'s')
S['kalkan']=(yumusat(kat((perde(kes(H['kalkan3'],.6,.3),.7),1),(kes(vur('Soft_heavy_000'),.4,.2),.6)),1.3),'s')
S['simsek']=(yumusat(kat((perde(kes(H['simsek3'],1.2,.5),.8),1),(kes(H['patla2'],.7,.3),.45))),'s')
S['dalga']=(yumusat(kat((perde(kes(H['dalga3'],.9,.4),.8),1),(kes(H['patla2'],.6,.25),.6)),1.3),'s')
S['mayin']=(yumusat(kat((perde(kes(H['mayin3'],.5,.2),.7),1),(kes(vur('Metal_heavy_001'),.3,.12),.6))),'s')
S['tamir']=(yumusat(kat((perde(kes(H['tamir3'],.5,.2),.75),1),(kes(vur('Plate_heavy_003'),.3,.12),.5,.3))),'s')
S['nitro']=(yumusat(kat((kes(stk('nitro'),1.6,.8),1),(kes(H['nitro3'],1.3,.6),.8),(kes(vur('Punch_heavy_003'),.4,.2),.5))),'s')
# ---- patlama ve çarpmalar: gövde + sac + cam
for i,(a,c)in enumerate((('patlaA','kirik'),('patlaB','varil')),1):S[f'patla.{i}']=(yumusat(kat((kes(H[a],1.9,.8),1),(kes(vur('Punch_heavy_000'),.5,.25),.5),(kes(H[c],.8,.35),.18,.28))),'s')
S['patla2']=(yumusat(kat((kes(H['patla2'],1.1,.45),1),(kes(vur('Punch_heavy_002'),.45,.2),.5))),'s')
for i,(a,c)in enumerate((('agirA','crash_11'),('agirB','crash_08'),('agirC','crash_06')),1):S[f'carp.{i}']=(yumusat(kat((kes(H[a],.95,.4),1),(kes(vur(f'Punch_heavy_00{i}'),.45,.2),.6),(kes(sr(c),.5,.25),.35)),.7),'s')
for i,(a,c)in enumerate((('hafifA','crash_01'),('hafifB','crash_02'),('hafifC','crash_03')),1):S[f'carp2.{i}']=(yumusat(kat((kes(H[a],.38,.18),1),(kes(sr(c),.34,.16),.8)),.8),'s')
S['carp2.4']=(yumusat(kat((kes(sr('crash_04'),.3,.14),1),(kes(vur('Plate_medium_003'),.4,.2),.5))),'s')
S['kirik']=(yumusat(kes(H['kirik'],.8,.3)),'s');S['surt']=(yumusat(kes(H['surt'],.85,.3)),'s');S['varil']=(kat((kes(H['varil'],1.2,.4),1)),'s')
S['inis']=(yumusat(kat((kes(H['inis'],.5,.2),1),(kes(sr('hit_terrain4'),.6,.3),.6))),'s')
S['surtun']=(dongu(duz(yumusat(perde(H['surtun3'][int(.3*K):int(2.6*K)],.72),1.3),.1),1.8,.4),'l')
# ---- lastik, yol, vites, egzoz. Lastik çığlığı kalınlaştırılır, altına lastiğin asfaltta sürtünmesi konur
# Kayıt yavaşlatılmaz: %60 hızda çalınınca gıcırtı sabit iki tona dönüşüyor, robot gibi duyuluyordu
def lastik():
    n=int(3.3*K);a=np.tile(H['kayma3'][int(.3*K):int(4.6*K)],2)[:n];b=np.tile(suz(H['toprak2'],250,2400),2)[int(.2*K):int(.2*K)+n];a=suz(a,170,1700);return a/a.std()+b/b.std()*.75
def gicir():
    x=perde(stk('skid'),.86);return ton(suz(x,320,2300),f300=-4,f700=0,f1400=-2,f2300=-8)
S['lastik']=(dongu(duz(lastik(),.25),2.7,.5),'l')
S['gicir']=(dongu(duz(gicir(),.4),2.45,.55),'l')
S['yol']=(dongu(duz(ton(H['yol3'][int(.9*K):int(4.7*K)],f60=-8,f150=-3,f400=0,f1000=0,f3000=-3,f8000=-10),.4),3.,.5),'l')
S['toprak']=(dongu(suz(H['toprak2'],50,3500),2.4,.4),'l')
S['vites.1']=(kat((kes(sr('engines_gear_shift1'),.19,.08),1)),'s');S['vites.2']=(kat((kes(sr('engines_gear_shift4a'),.17,.07),1)),'s')
# egzoz patlaması: patlama kayıtlarının ilk anı, altında vuruş. Dört ayrı çeşit: tek kayıt art arda çalınca, içindeki metal çınlama yüzünden robotik "tık tık" duyuluyordu
def pat(a,k,sure,v,vk,g):
    x=perde(kes(H[a],sure*k,sure*k*.8),k);x=x*np.exp(-np.arange(len(x))/K/(sure*.38));return yumusat(kat((suz(x,90,3200),1),(kes(vur(v,vk),.13,.08),g)),1.2)
for i,z in enumerate((('patlaA',1.5,.2,'Punch_medium_001',.9,.6),('patlaB',1.7,.17,'Punch_medium_003',1,.5),('patla2',1.35,.22,'Punch_heavy_002',1.1,.55),('patlaA',1.95,.15,'Punch_medium_000',1.1,.7)),1):S[f'pat.{i}']=(pat(*z),'s')
S['bosal']=(suz(perde(kes(H['bosal'],.35,.2),.4),150,1600),'s')
S['gec']=(yumusat(kes(H['gec'],.75,.3)),'s')
S['korna']=(suz(perde(kes(H['korna'],.75),.72),150,2200),'s');S['kac']=(yumusat(kes(H['kac'],.8,.2)),'s')
# ---- yarış işaretleri ve arayüz: tahta, sac ve çan vuruşu kayıtları, hepsi pes
S['say']=(yumusat(kat((kes(vur('Wood_medium_002'),.33,.2),1),(kes(vur('Punch_medium_000'),.4,.2),.7))),'s')
S['basla']=(yumusat(kat((kes(EL('basla'),1.6,.6),1),(kes(vur('Mining_001'),.8,.4),.8,.3),(kes(vur('Plank_medium_000'),.7,.3),.7,.3))),'s')
S['tur']=(yumusat(dizi((kes(vur('Bell_heavy_002'),.6,.3),0,.7),(kes(vur('Bell_heavy_001'),1.4,.8),.16,1))),'s')
S['al']=(yumusat(kat((kes(vur('Wood_light_000'),.26,.12),1),(kes(ken('interface-sounds/confirmation_001'),.29,.12),.5,.05),(kes(vur('Soft_medium_001'),.18,.08),.6))),'s')
S['kilit']=(yumusat(dizi((kes(vur('Wood_light_004'),.12,.06),0,1),(kes(vur('Wood_light_000'),.16,.08),.09,1))),'s')
S['uyari']=(yumusat(dizi((kes(vur('Tin_medium_000',.7),.2,.1),0,.8),(kes(vur('Punch_medium_002'),.3,.15),0,1))),'s')
S['bitis']=(yumusat(kat((ton(kes(EL('bitis'),3.,.9),f100=-8,f300=0,f700=5),1),(kes(H['kalabalik'],2.6,1.),.6,.2),(kes(vur('Bell_heavy_000'),1.4,.7),.5,.1))),'s')
S['tus']=(kat((kes(vur('Wood_light_003'),.09,.05),1)),'s')
S['sec']=(yumusat(kat((kes(vur('Plank_medium_000'),.3,.15),1),(kes(vur('Metal_heavy_003'),.2,.1),.4))),'s')
for k,s,u in(('ruzgar',4.4,5000),('deniz',7.,5000),('sehir',7.5,5000),('kir',8.,4200),('kalabalik',4.4,5000)):S[k]=(dongu(suz(H[k],80,u),s,.5),'d')
liste=[];govde=b''
for k,(x,t)in S.items():
    if t=='s':
        kay=lambda v:20*np.log10(np.sqrt((v**2).mean()/((sosfilt(TEL,v)**2).mean()+1e-12)))
        for _ in range(12):# yalnız dipten gelen efekt telefonda duyulmaz
            if kay(x)>5:x=ton(x,f90=-3,f220=0)
        # telefonda duyulan en gür 0,12 sn hep aynı; bütün banttaki tepe taşarsa yumuşakça bastırılır
        for _ in range(3):x=x*.24/gur(x);x=np.where(abs(x)>.6,np.sign(x)*(.6+.36*np.tanh((abs(x)-.6)/.36)),x)
    else:x=x-x.mean();x=x*.1/np.sqrt((sosfilt(TEL,np.tile(x,2))[len(x):]**2).mean());m=abs(x).max();x=x if m<.95 else np.tanh(x/m*1.5)/np.tanh(1.5)*.95
    hz=11025 if t=='d'else SR;y=resample_poly(x,1,K//hz);b=(np.clip(y,-1,1)*32000).astype('<i2').tobytes();h={'k':k,'t':'s'if t=='s'else'l','o':len(govde)//2,'n':len(b)//2}
    if hz!=SR:h['r']=hz
    liste.append(h);govde+=b;r=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-9);P=abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/K);q=lambda a,b:round(P[(f>=a)&(f<b)].sum()/P.sum()*100)
    print(f"{k:10s} {len(y)/hz:5.2f} sn  kayıp {r(x)-r(sosfilt(TEL,x)):4.1f} dB  tel gür {gur(x):.2f} tepe {abs(x).max():.2f}  <250 {q(0,250)} orta {q(250,2000)} >2k {q(2000,2e4)}")
h=json.dumps(liste).encode();h+=b' '*((4-(8+len(h))%4)%4);open('public/v/ses.bin','wb').write(struct.pack('<II',len(h),SR)+h+govde);print(len(govde)//1024,'KB')
