"""Dizel takımı (gdz.bin): gerçek Toyota Hilux dizel kaydından (Freesound 379914, Alex_hears_things, CC0).
Kayıtta motor en çok 1450 devire çıkıyor. Hızlandırılsa sincap sesi olurdu; bunun yerine tek tek yanma vuruşları kesilir ve istenen devirde art arda dizilir (PSOLA).
Vuruşun tok gövdesi ve dizel takırtısı böylece kayıttaki gibi kalır. Ardışık dört vuruş birlikte alınır: silindirlerin birbirinden farkı korunur.
Kullanım: python uretim/motor/dizel.py <gercek-motor klasörü> [çıktı klasörü]"""
import json,struct,sys,os
import numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from iz import oku,SR
from cekis import guc,bant,kapa
KL=sys.argv[1];CIK=sys.argv[2] if len(sys.argv)>2 else 'public/v/m'
x=oku(KL+'/hilux-dizel-379914.mp3');
def izle(x,t0,t1):
    """ateşleme perdesi: birinci ve ikinci katın birlikte en güçlü olduğu çizgi, sıçramadan (Viterbi)"""
    F=np.arange(21,54,.25);A=np.arange(t0,t1,.05);S=[]
    for z in A:
        g=x[int((z-.13)*SR):int((z+.13)*SR)];G=np.abs(np.fft.rfft(g*np.hanning(len(g)),1<<16));v=lambda f:np.interp(f,np.arange(len(G))*SR/65536,G);S.append(np.log(v(F)+1e-3)+np.log(v(2*F)+1e-3)-.5*np.log(v(1.5*F)+1e-3))
    S=np.array(S);S-=S.max(1)[:,None];D=S[0].copy();B=[];d=np.abs(F[:,None]-F[None])*.35;d[np.abs(F[:,None]-F[None])>2.6]=99
    for i in range(1,len(A)):M=D[None]-d;j=M.argmax(1);B.append(j);D=M.max(1)+S[i]
    c=[int(D.argmax())]
    for j in B[::-1]:c.append(int(j[c[-1]]))
    return A,F[c[::-1]]
t,f0=izle(x,23.5,33.6);f0=np.convolve(np.pad(f0,2,'edge'),np.ones(5)/5,'valid')
print('ateşleme perdesi',' '.join(f'{f0[np.argmin(abs(t-z))]:.0f}' for z in np.arange(23.8,33.5,.4)))
# vuruş anları: perdeye göre adımla, her adımda kısa süreli gücün tepesine otur
e=np.sqrt(np.convolve(x*x,np.hanning(int(.006*SR)),'same'));T=[];z=23.7
while z<33.4:
    p=1/np.interp(z,t,f0);a=int((z-p*.28)*SR);b=int((z+p*.28)*SR);j=a+int(np.argmax(e[a:b]*np.hanning(b-a+2)[1:-1]**.3));T.append(j/SR);z=j/SR+p
T=np.array(T);from scipy.signal import butter,sosfiltfilt
# vuruşları birbirine hizala: pes gövdeleri üst üste gelsin, yoksa art arda dizilince birbirini söndürüp hışırtıya döner
xl=sosfiltfilt(butter(3,[35,330],'bp',fs=SR,output='sos'),x);hw=int(.011*SR);kes=lambda c:xl[c-hw:c+hw]
C=(T*SR).astype(int);nrm=lambda g:g/(np.linalg.norm(g)+1e-9);gz=1/np.gradient(T)>30
for tur in range(8):
    for grup in(gz,~gz):
        K=np.where(grup)[0];K=K[(K>1)&(K<len(T)-2)];kal=nrm(np.mean([nrm(kes(C[i])) for i in K],0));D=range(-int(.006*SR),int(.006*SR)+1,2)
        for i in K:C[i]+=max(D,key=lambda d:float(kal@nrm(kes(C[i]+d)))-abs(d)*2e-4)
        if tur==7:print('hizalama benzerliği',round(float(np.mean([kal@nrm(kes(C[i])) for i in K])),2))
T=C/SR;P=1/np.interp(T,t,f0);R=1/P;yuk=np.gradient(np.interp(T,t,f0))
print('vuruş',len(T),'gazlı',int((R>37).sum()),'rölanti',int((R<28).sum()))
rng=np.random.default_rng(7)
def diz(sec,fk,sure,pay):
    """sec: kullanılacak vuruşların sıraları; pay: dilimin uzunluğu, sn"""
    # vuruşların ortak bölümü öne alınır: kabin hışırtısı azalır, motorun kendi vuruşu kalır
    on=int(min(.35*pay,.012)*SR);ar=int(pay*SR);OR=[np.mean([nrm(x[int(T[i]*SR)-on:int(T[i]*SR)+ar]) for i in sorted(sec) if i%4==m and T[i]*SR>on],0) for m in range(4)]
    n=int(sure*SR);o=np.zeros(n+SR);per=1/fk;s=.05;I=[i for i in sec if i+3 in sec and i+3<len(T)-2];once=-9
    while s<sure+.4:
        i=int(rng.choice(I))
        while abs(i-once)<6 and len(I)>12:i=int(rng.choice(I))
        once=i
        for k in range(4):
            c=int(T[i+k]*SR);g=x[c-on:c+ar].copy();m=nrm(OR[(i+k)%4]);g=nrm(g)*.55+m*.75;w=np.ones(len(g));w[:on]=np.sin(np.linspace(0,np.pi/2,on))**2;u=int(len(g)*.6);w[-u:]*=np.cos(np.linspace(0,np.pi/2,u))**2
            g=g*w/np.sqrt((g*g).mean()+1e-9);b=int((s+rng.normal(0,.008)*per)*SR);o[b:b+len(g)]+=g*(1+rng.normal(0,.07));s+=per*(1+rng.normal(0,.0025))
    return kapa(o[int(.1*SR):int((sure+.35)*SR)],int(round(sure*fk/4)*4/fk*SR))
def renk(d,ust,orta):
    F=np.fft.rfft(d);f=np.fft.rfftfreq(len(d),1/SR);F*=(f/42)**2/(1+(f/42)**4)**.5/(1+(f/ust)**4)**.5;d=np.fft.irfft(F,len(d));h=float(np.clip(np.clip(bant(d,400,2500),*orta)-bant(d,400,2500),-14,14));F=np.fft.rfft(d);d=np.fft.irfft(F*10**(h*np.clip(np.log2(np.maximum(f,1)/200)/1.2,0,1)/20),len(d))
    z=float(np.clip(bant(d,0,130)+5,0,5));F=np.fft.rfft(d);d=np.fft.irfft(F*10**(-z*np.clip(np.log2(200/np.maximum(f,1))/.8,0,1)/20),len(d));d=d/guc(d)*.115;m=abs(d).max();return np.tanh(d/m*1.3)*.9/np.tanh(1.3) if m>.9 else d
if __name__=='__main__':
    gaz=set(np.where(R>37)[0]);bos=set(np.where((R<32))[0]);L=[];G=b''
    for tu,sec,FK,ust,orta in(('G',gaz,(36,50,68,90,112,140),3200,(-8,-5)),('K',bos,(36,56,82,110),1100,(-12,-8))):
        for fk in FK:
            d=renk(diz(sec,fk,2.8,min(.03,1.9/fk if fk<80 else 1.45/fk)),ust,orta);b=(np.clip(d,-1,1)*32000).astype('<i2').tobytes();L.append({'k':tu+str(fk),'o':len(G)//2,'n':len(b)//2});G+=b
            F=abs(np.fft.rfft(d))**2;f=np.fft.rfftfreq(len(d),1/SR);top=F.sum();cz=[round(100*F[abs(f-fk*k/2)<2].sum()/top) for k in range(1,9)]
            print(tu,fk,f'{len(d)/SR:.2f}s tepe {abs(d).max():.2f} çizgi% (yarım mertebeler)',cz,'bant',[round(bant(d,a,c)) for a,c in((0,120),(120,250),(250,500),(500,1000),(1000,2000),(2000,4000))])
    h=json.dumps(L).encode();h+=b' '*((4-(8+len(h))%4)%4);open(f'{CIK}/gdz.bin','wb').write(struct.pack('<II',len(h),SR)+h+G);print(len(h)+len(G)+8)
