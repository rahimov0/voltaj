# Erzurum kar pistinin dokuları. Hepsi burada çizilir, dışarıdan resim alınmaz
import sys,os,math,random,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from scipy.ndimage import gaussian_filter as gf
R=np.random.default_rng(25);rn=random.Random(25);rk=lambda *c:np.array(c,float)
def nz(h,w,sy,sx=None):a=gf(R.standard_normal((h,w)).astype('f4'),(sy,sx if sx is not None else sy),mode='wrap');return a/a.std()
def resim(a):return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def karis(a,b,m):return a*(1-m[...,None])+b*m[...,None]
def isikli(h,k):# yükseklikten soldan gelen ışık
    return (np.roll(h,1,1)-np.roll(h,-1,1))*k+(np.roll(h,1,0)-np.roll(h,-1,0))*k*.6
def kar(n=512):
    """rüzgârın dalga dalga işlediği yumuşak kar. 1 karo 9 m"""
    h=nz(n,n,26,60)*1.+nz(n,n,9,30)*.45+nz(n,n,3,8)*.14;a=np.zeros((n,n,3))+rk(232,238,246);l=isikli(h,60);a+=np.clip(l,-24,18)[...,None]*rk(1.,.86,.62)+nz(n,n,.7)[...,None]*2.2;p=(R.random((n,n))>.9985);a[p]=255;return resim(a)
def karkaya(n=512):
    """dik yamaç: kaya katmanları, aralarında tutunmuş kar"""
    h=nz(n,n,7,13)*.8+nz(n,n,2,3.4)*.5+nz(n,n,18,30)*.7;a=np.zeros((n,n,3))+rk(128,122,118)+nz(n,n,9,30)[...,None]*rk(11,9,7);l=isikli(h,46);a+=np.clip(l,-46,44)[...,None];k=np.clip((nz(n,n,13,20)+nz(n,n,3,4)*.5+.55)*1.9,0,1);return resim(karis(a,rk(232,238,247)+nz(n,n,3)[...,None]*4,k))
YOLRENK=rk(221,229,240)
def yol(n=1024,gen=18.,boy=26):
    """baştan başa kar: ortada ezilmiş kar ve teker olukları, iki yanda teker girmemiş derin kar (sim.js derinKar)"""
    x=(np.arange(n)+.5)/n*gen-gen/2;yy=np.arange(n)/n*2*math.pi;a=np.zeros((n,n,3))+YOLRENK;a+=nz(n,n,40,14)[...,None]*rk(5,4,3)+nz(n,n,7,2.4)[...,None]*4.5+nz(n,n,.8)[...,None]*4
    a+=nz(n,n,60,1.1)[...,None]*2.6 # kürek bıçağının boyuna çizgileri
    for m,g_ in((-4.3,.55),(-2.75,.7),(-1.1,1.),(.55,1.),(2.6,.75),(4.2,.6)):
        k=m+.26*np.sin(yy+m)+.11*np.sin(yy*3+m*2);d=x[None]-k[:,None];iz=np.exp(-(d/.36)**2)*g_*np.clip(.8+.25*nz(n,n,34,3),0,1.1);a=karis(a,rk(184,199,218)+nz(n,n,9,.8)[...,None]*4,np.clip(iz*.8,0,1))
        tr=(np.abs(d)<.24)&(((np.arange(n)*boy/n)[:,None]+np.abs(d)*1.1)%.31<.12);a[tr]-=9
        a+=(np.exp(-((np.abs(d)-.52)/.13)**2)*9)[...,None]
    s=np.clip(nz(n,n,24,11)-.9,0,1);a=karis(a,rk(240,245,251),s*.8) # izlerin üstünü yer yer kapatan taze kar
    ke=np.clip((np.abs(x)[None]-5.75+nz(n,n,26,12)*.4+nz(n,n,3)*.2)/.8,0,1);t=R.random((n,n))>.985;top=np.clip(gf(t.astype('f4'),1.6,mode='wrap')*14,0,1)*np.exp(-((np.abs(x)-6.)/1.5)**2)[None];a+=isikli(top,30)[...,None];dk=nz(n,n,16,30)*1.+nz(n,n,5,9)*.5;de=rk(238,243,250)+np.clip(isikli(dk,42),-26,12)[...,None]*rk(1.,.86,.62)+nz(n,n,2)[...,None]*2;a=karis(a,de,np.maximum(ke,top*.7));return resim(a)
def buz(n=512):
    """çıplak buz: koyu mavi cam gibi, içinde çatlak ve kabarcık; kenarı yolun karına karışır (doku yatayda enine, düşeyde boyuna)"""
    y,x=np.mgrid[0:n,0:n]/n-.5;a=np.zeros((n,n,3))+rk(84,126,164);a+=nz(n,n,40,16)[...,None]*rk(13,12,9)+nz(n,n,9,3)[...,None]*rk(6,6,5)
    im=resim(a);g=ImageDraw.Draw(im)
    for i in range(26):
        p=[(rn.random()*n,rn.random()*n)];d=rn.uniform(0,6.28)
        for _ in range(rn.randint(4,10)):d+=rn.uniform(-.6,.6);l=rn.uniform(14,42);p.append((p[-1][0]+math.cos(d)*l,p[-1][1]+math.sin(d)*l))
        c=rn.randint(176,226);g.line(p,fill=(c-14,c-2,min(255,c+8)),width=rn.choice((1,1,2)))
        if rn.random()<.5:g.line([(q[0]+3,q[1]+2) for q in p],fill=(82,116,148),width=1)
    a=np.asarray(im.filter(ImageFilter.GaussianBlur(.6))).astype(float);kb=gf((R.random((n,n))>.997).astype('f4'),1.)*7;a=karis(a,rk(205,222,236),np.clip(kb,0,.7));to=np.clip((nz(n,n,30,12)-.75)*1.6,0,1);a=karis(a,YOLRENK+6,to*.8)
    m=np.maximum(np.abs(x),np.abs(y))*2+nz(n,n,11)*.035+nz(n,n,3)*.016;k=np.clip((m-.86)/.09,0,1);return resim(karis(a,YOLRENK+nz(n,n,2)[...,None]*4,k))
def yigin(n=256):
    y,x=np.mgrid[0:n,0:n]/n-.5;r=np.hypot(x,y)*2;h=nz(n,n,7)*.8+nz(n,n,2.4)*.4;a=np.zeros((n,n,3))+rk(240,245,252)+np.clip(isikli(h,34),-34,14)[...,None]*rk(1,.88,.66);k=np.clip((r-.76+nz(n,n,8)*.05)/.18,0,1);return resim(karis(a,YOLRENK,k))
def yaprakli(n,ciz,ss=2):
    N=n*ss;im=Image.new('RGBA',(N,N),(0,0,0,0));ciz(ImageDraw.Draw(im),N);im=im.resize((n,n),Image.LANCZOS);a=np.asarray(im).astype('f4');al=a[...,3:]/255;b=gf(a[...,:3]*al,(5,5,0));w=gf(al,(5,5,0));z=np.where(w>.004,b/np.maximum(w,.004),a[...,:3][al[...,0]>.5].mean(0));return resim(a[...,:3]*al+z*(1-al)),Image.fromarray(np.clip(a[...,3],0,255).astype('uint8')).convert('RGB')
def cam():
    """dalları kar tutmuş çam"""
    def ciz(g,N):
        g.rectangle((N*.485,N*.5,N*.515,N),fill=(74,58,46,255))
        for i in range(24):
            y=.91-i*.0365;w=.29*(1-i/25)**.88+.016
            for k in range(130):
                u=rn.uniform(-1,1);x=.5+u*w;yy=y+abs(u)*.05+rn.uniform(-.016,.02);l=rn.uniform(.012,.032);t=rn.uniform(.55,1.1)*(.7+.4*i/24)*(1.08-.2*u);g.line((x*N,yy*N,(x+u*l*.7)*N,(yy+l)*N),fill=tuple(int(min(255,q*t)) for q in(50,78,60))+(255,),width=max(2,int(N*.0036)))
            for k in range(74):
                u=rn.uniform(-1,1);x=.5+u*w*.97;yy=y+abs(u)*.047-.012+rn.uniform(-.006,.01);l=rn.uniform(.008,.022);t=rn.uniform(.84,1.02)*(1.02-.10*u);g.line(((x-l*.6)*N,(yy+abs(u)*.004)*N,(x+l*.6)*N,(yy+.004)*N),fill=tuple(int(min(255,q*t)) for q in(228,237,250))+(255,),width=max(3,int(N*.0075)))
    return yaprakli(512,ciz)
def cali():
    """kardan çıkan kuru ot ve çalı; yatayda tekrar eder"""
    def ciz(g,N):
        for i in range(150):
            x=(i*.618034)%1*N;t=rn.uniform(.55,1.15);h=rn.uniform(.15,.8)**1.4*N;e=rn.uniform(-.1,.1)*N;c=tuple(int(q*t) for q in rn.choice([(150,120,78),(122,96,68),(178,150,98)]))
            for o in(-N,0,N):
                g.line((x+o,N,x+o+e*.4,N-h*.6,x+o+e,N-h),fill=c+(255,),width=int(N*.006))
                if i%3==0:
                    for s in(-1,1):g.line((x+o+e*.4,N-h*.6,x+o+e*.4+s*N*.03,N-h*.85),fill=c+(255,),width=int(N*.004))
        for i in range(60):
            x=(i*.618034+.2)%1*N;b=rn.uniform(.02,.06)*N
            for o in(-N,0,N):g.ellipse((x+o-b,N-b*.6,x+o+b,N+b),fill=(234,240,248,255))
    return yaprakli(256,ciz,3)
def cephe(n=512):
    """dağ oteli cephesi: altta taş, üstte ahşap, 4 x 4 pencere. Camlar koyu, bazısı ışıklı"""
    im=Image.new('RGB',(n,n),(150,108,72));g=ImageDraw.Draw(im);k=n//4
    for i in range(0,n,9):t=rn.uniform(.84,1.12);g.rectangle((0,i,n,i+8),fill=tuple(int(q*t) for q in(156,112,74)));g.line((0,i,n,i),fill=(96,66,44))
    for j in range(4):
        g.rectangle((0,j*k+k-13,n,j*k+k-5),fill=(228,230,232));g.rectangle((0,j*k+k-5,n,j*k+k-1),fill=(88,62,44))
        for i in range(4):x,y=i*k+k*.24,j*k+k*.2;w,h=k*.52,k*.56;g.rectangle((x-5,y-5,x+w+5,y+h+5),fill=(236,234,228));l=rn.random()<.3;g.rectangle((x,y,x+w,y+h),fill=(236,190,110) if l else(34,48,62));g.line((x+w/2,y,x+w/2,y+h),fill=(236,234,228),width=4);g.rectangle((x-6,y+h+4,x+w+6,y+h+10),fill=(244,247,252))
    return im.filter(ImageFilter.GaussianBlur(.5))
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',n)
# levha atlası: 2 sütun, 4 satır; her göz 512 x 256
LEVHA=['GOZLEMEVI','KONAKLI','BUZLU','RAKIM1','RAKIM2','YON','KAYAK','VOLTAJ']
def levhalar():
    im=Image.new('RGB',(1024,1024),(20,60,110));g=ImageDraw.Draw(im)
    def kutu(i,z,c=(245,248,252)):x,y=i%2*512,i//2*256;g.rectangle((x,y,x+511,y+255),fill=z);g.rectangle((x+9,y+9,x+502,y+246),outline=c,width=6);return x,y
    def yaz(x,y,q,s,f,m=460):
        while g.textlength(q,font=F(s))>m:s-=2
        g.text((x,y),q,font=F(s),fill=f,anchor='mm')
    b=(245,248,252)
    x,y=kutu(0,(18,42,78));yaz(x+256,y+92,'DOĞU ANADOLU GÖZLEMEVİ',46,b);yaz(x+256,y+170,'3134 m',72,(255,206,84))
    x,y=kutu(1,(18,42,78));yaz(x+256,y+92,'KONAKLI',86,b);yaz(x+256,y+176,'KAYAK MERKEZİ',52,(255,206,84))
    x,y=kutu(2,(238,190,30),(22,22,24));yaz(x+256,y+88,'DİKKAT',74,(22,22,24));yaz(x+256,y+172,'BUZLU YOL',70,(22,22,24))
    for i,q in((3,'2900 m'),(4,'2600 m')):x,y=kutu(i,(112,70,36));yaz(x+256,y+80,'RAKIM',50,b);yaz(x+256,y+166,q,92,b)
    x,y=kutu(5,(16,82,150));yaz(x+256,y+86,'KESKİN',74,b);yaz(x+256,y+170,'VİRAJLAR',74,b)
    x,y=kutu(6,(150,24,30));yaz(x+256,y+90,'KAYAKÇI',80,b);yaz(x+256,y+172,'ÇIKABİLİR',70,b)
    x,y=kutu(7,(14,16,20));yaz(x+256,y+128,'VOLTAJ',128,(120,222,255));return im
if __name__=='__main__':
    L=[kar(),karkaya(),yol(),buz(),yigin(),cephe(),levhalar()]
    for i_,al in(cam(),cali()):b=Image.new('RGB',i_.size,(150,180,205));b.paste(i_,(0,0),al.convert('L').point(lambda v:255 if v>107 else 0));L.append(b)
    S=Image.new('RGB',(5*400,2*400))
    for i,im in enumerate(L):S.paste(im.convert('RGB').resize((396,396)),(i%5*400,i//5*400))
    S.save('/tmp/w/doku.jpg',quality=88)
