# Şuşa pistinin dokuları. Hepsi burada çizilir, dışarıdan resim alınmaz
import sys,os,math,random,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from scipy.ndimage import gaussian_filter as gf
R=np.random.default_rng(28);rn=random.Random(28);rk=lambda *c:np.array(c,float)
def nz(h,w,sy,sx=None):a=gf(R.standard_normal((h,w)).astype('f4'),(sy,sx if sx is not None else sy),mode='wrap');return a/a.std()
def resim(a):return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def karis(a,b,m):return a*(1-m[...,None])+b*m[...,None]
def isikli(h,k):return (np.roll(h,1,1)-np.roll(h,-1,1))*k+(np.roll(h,1,0)-np.roll(h,-1,0))*k*.8
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',n)
def kayalik(n=1024):
    """Şuşa'nın kireçtaşı duvarı: açık gri, tabaka tabaka, düşey kırıklı bloklar, su izleri, çatlaklarda ot. 1 karo 46 m"""
    Y,X=np.mgrid[0:n,0:n].astype(float);eg=nz(n,n,70,170)*13+nz(n,n,16,30)*3.2;y=(Y+eg)%n;ex=nz(n,n,40,24)*13+nz(n,n,9,7)*3.;x=(X+ex)%n
    si=[0]
    while si[-1]<n:si.append(si[-1]+rn.choice((26,38,54,84,120,150))*rn.uniform(.8,1.2))
    si=np.array(si[:-1]);k=np.clip(np.searchsorted(si,y,side='right')-1,0,len(si)-1);ust=np.append(si[1:],n)[k];v=(y-si[k])/(ust-si[k]);kal=ust-si[k];h=np.zeros((n,n));tn=np.zeros((n,n));ke=np.zeros((n,n))
    for t in range(len(si)):# her tabakada kendi blokları: derinliği ve tonu ayrı
        m=k==t;b=[0]
        while b[-1]<n:b.append(b[-1]+rn.uniform(.35,1.5)*max(34,float(np.append(si[1:],n)[t]-si[t])))
        b=np.array(b[:-1]);q=np.clip(np.searchsorted(b,x[m],side='right')-1,0,len(b)-1);d=np.array([rn.gauss(0,1) for _ in b]);son=np.append(b[1:],n)[q];uz=np.minimum(x[m]-b[q],son-x[m]);h[m]=rn.gauss(0,.9)+d[q]*.75-np.exp(-uz/3.2)*1.3;tn[m]=d[q]*5+rn.gauss(0,5);ke[m]=np.exp(-uz/2.1)*(d[q]>-.3)
    h-=np.exp(-v*kal/4.)*1.5;h+=nz(n,n,14,9)*.62+nz(n,n,5,3.4)*.40+nz(n,n,1.8)*.20;h=gf(h,.8,mode='wrap')
    a=np.zeros((n,n,3))+rk(192,184,168);a+=(tn+nz(n,n,70,50)*8)[...,None]*rk(1,.97,.88)+np.clip(isikli(h,30),-78,40)[...,None]*rk(1,.97,.90);ao=np.clip(gf(h,9,mode='wrap')-h,0,1.6);a*=(1-.24*ao)[...,None];a=karis(a,rk(70,66,60),np.clip(ke*.5+np.exp(-v*kal/3.)*.6,0,.8))
    a=karis(a,rk(206,164,116),np.clip(nz(n,n,60,16)-.9,0,1)*.40);a=karis(a,rk(112,112,114),np.clip(nz(n,n,90,7)-.8,0,1)*.42)
    ot=np.clip((np.exp(-v*kal/9.)*1.5+nz(n,n,7,14)*.8+nz(n,n,2)*.35-1.55)*1.6,0,1);a=karis(a,rk(88,106,52)+nz(n,n,1.2)[...,None]*15,ot*.9);return resim(a+nz(n,n,.8)[...,None]*4)
def yamac(n=512):
    """dik ama otlu yamaç: çimen, aralarından çıkan taş. 1 karo 27 m"""
    a=np.zeros((n,n,3))+rk(104,118,62)+nz(n,n,30)[...,None]*rk(10,8,3)+nz(n,n,6)[...,None]*rk(9,10,4)+nz(n,n,1.1)[...,None]*rk(11,12,7);h=nz(n,n,8,12)*.8+nz(n,n,2.4)*.4;k=np.clip((h-.75)*2.6,0,1);t=rk(188,182,166)+np.clip(isikli(h,30),-46,30)[...,None]+nz(n,n,1)[...,None]*5
    g=np.clip((np.roll(h,(-5,-4),(0,1))-.8)*2,0,1);a*=(1-.34*g)[...,None];return resim(karis(a,t,k))
def orman(n=512):
    """tepeden orman: yan yana yuvarlak taçlar. 1 karo 60 m"""
    im=Image.new('RGB',(n,n),(34,46,24));g=ImageDraw.Draw(im);L=[(rn.random()*n,rn.random()*n,rn.uniform(8,19)) for _ in range(900)]
    for x,y,r in L:
        c=rn.choice([(74,98,40),(86,108,46),(64,90,40),(98,116,52),(80,96,38)]);t=rn.uniform(.75,1.12)
        for ox in(-n,0,n):
            for oy in(-n,0,n):
                if -30<x+ox<n+30 and -30<y+oy<n+30:
                    X,Y=x+ox,y+oy;g.ellipse((X-r+3,Y-r+4,X+r+3,Y+r+4),fill=(28,38,20));
                    for q,k in((1.,.66),(.82,.86),(.58,1.06),(.32,1.25)):g.ellipse((X-r*q-(1-q)*r*.35,Y-r*q-(1-q)*r*.35,X+r*q-(1-q)*r*.35,Y+r*q-(1-q)*r*.35),fill=tuple(int(min(255,v*t*k)) for v in c))
    a=np.asarray(im.filter(ImageFilter.GaussianBlur(.7))).astype(float);return resim(a+nz(n,n,1)[...,None]*9)
def cayir(n=512):
    """Cıdır düzü: kısa biçilmiş gibi otlak, sararmış yerler, kır çiçekleri. 1 karo 9 m"""
    a=np.zeros((n,n,3))+rk(116,130,60)+nz(n,n,34)[...,None]*rk(11,8,3)+nz(n,n,8)[...,None]*rk(8,8,3);a=karis(a,rk(166,154,92),np.clip(nz(n,n,20)-.8,0,1)*.6);im=resim(a);g=ImageDraw.Draw(im)
    for i in range(int(n*n/17)):
        x,y=rn.random()*n,rn.random()*n;l=rn.uniform(4,10);e=rn.uniform(-3,3);t=rn.uniform(.66,1.36);c=tuple(int(q*t) for q in((122,140,60) if rn.random()>.3 else(170,158,92)))
        for ox in(0,-n,n):
            if -12<x+ox<n+12:g.line((x+ox,y,x+ox+e,y-l),fill=c)
    for i in range(170):x,y=rn.random()*n,rn.random()*n;c=rn.choice([(240,238,226),(238,204,70),(176,92,160),(206,58,48)]);g.ellipse((x,y,x+2.6,y+2.6),fill=c)
    return im.filter(ImageFilter.GaussianBlur(.4))
def _asfalt(n,ton,cak=.986):
    a=ton+nz(n,n,.6)*6+nz(n,n,2)*3+nz(n,n,60,14)*4;c=R.random((n,n));a=np.where(c>cak,a+24,a);return np.stack([a,a*.995,a*.985],-1)
def yol(n=1024,gen=17.):
    """dağ yolu: asfalt, beyaz kenar çizgisi, kesik orta çizgi, yama ve ek yerleri, kenarda toz. boyu 26 m"""
    a=_asfalt(n,92);x=(np.arange(n)+.5)/n*gen-gen/2
    for m in(-5.1,-3.2,3.2,5.1):a-=(np.exp(-((x-m)/.42)**2)*7)[None,:,None]
    for _ in range(5):
        x0,y0,w,h=rn.randrange(n),rn.randrange(n),rn.randrange(90,240),rn.randrange(70,300);yy=(y0+np.arange(h))%n;xx=np.clip(x0+np.arange(w),0,n-1);a[np.ix_(yy,xx)]-=rn.uniform(8,16)
    im=resim(a);g=ImageDraw.Draw(im)
    for _ in range(7):
        p=[(rn.random()*n,rn.random()*n)];d=rn.uniform(0,6.28)
        for _k in range(22):d+=rn.uniform(-.75,.75);p.append((p[-1][0]+math.cos(d)*9,p[-1][1]+math.sin(d)*9))
        g.line(p,fill=(70,69,67),width=1)
    a=np.asarray(im).astype(float);asi=np.clip(.86+.22*nz(n,n,5),0,1)
    for m in(-7.35,7.35):k=(np.abs(x-m)<.085)[None]*asi;a=karis(a,rk(222,220,212),k)
    k=(np.abs(x)<.075)[None]*((np.arange(n)%512)<230)[:,None]*asi;a=karis(a,rk(226,224,216),k)
    ke=np.clip((np.abs(x)[None]-7.75+nz(n,n,24,12)*.24+nz(n,n,3)*.14)/.5,0,1);a=karis(a,rk(158,146,124)+nz(n,n,1)[...,None]*13,ke*.9);return resim(a)
def sokak(n=1024):
    """şehrin yenilenen sokağı: küp taş döşeme, iki yanda düz taş oluk. boyu 26 m"""
    im=Image.new('RGB',(n,n),(84,80,74));g=ImageDraw.Draw(im);h=n/64
    for j in range(64):
        x=-rn.uniform(0,20)
        while x<n:
            w=rn.uniform(16,27);t=rn.uniform(.82,1.14);b=rn.choice([(150,146,138),(138,134,128),(160,152,140),(128,126,124)]);y=j*h+math.sin(x/n*math.pi)*9;c=tuple(int(q*t) for q in b)
            for oy in(0,-n):g.rounded_rectangle((x+1,y+1+oy,x+w-1,y+h-1.5+oy),4,fill=c)
            x+=w
    a=np.asarray(im.filter(ImageFilter.GaussianBlur(.6))).astype(float)+nz(n,n,1)[...,None]*5+nz(n,n,40)[...,None]*5;x=(np.arange(n)+.5)/n
    for m in(.18,.32,.68,.82):a-=(np.exp(-((x-m)/.03)**2)*11)[None,:,None]
    for m in(.045,.955):k=np.clip((.018-np.abs(x-m))/.004,0,1);a=karis(a,rk(176,170,156)+nz(n,n,2)[...,None]*4-((np.arange(n)%64<2)*40)[:,None,None],np.repeat(k[None],n,0))
    return resim(a)
def iz(CD,n=1024,gen=21.):
    """otlaktan geçen toprak at yolu: ezilmiş izler, arada ot, kenarı otlağa karışır. boyu 26 m"""
    a=CD.toprak(n,n,rk(168,146,108));c=np.tile(np.asarray(cayir(512)).astype(float),(2,2,1));x=(np.arange(n)+.5)/n*gen-gen/2;yy=np.arange(n)/n*2*math.pi
    ot=np.zeros((n,n))-.35
    for m,g_ in((-4.4,.8),(-1.5,1.),(1.5,1.),(4.4,.8)):k=m+.25*np.sin(yy+m)+.1*np.sin(yy*3+m);d=x[None]-k[:,None];q=np.exp(-(d/.62)**2);ot-=q*.9*g_;a=karis(a,rk(142,120,88),q*.5)
    ot+=.55*np.exp(-(x/.5)**2)+.5*np.exp(-((np.abs(x)-3.)/.55)**2)+np.clip((np.abs(x)-6.4)/2.2,0,2)+nz(n,n,20,12)*.24+nz(n,n,4)*.2;return resim(karis(a,c,np.clip(ot*2.2,0,1)))
def tas(W,H,renk,sy,sx,derz=16,oyn=7,kaba=0):
    a=np.zeros((H,W));g=np.zeros((H,W))
    for j in range(math.ceil(H/sy)):
        x=-rn.randrange(0,sx)
        while x<W:
            w=int(sx*rn.uniform(.7,1.4));v=rn.gauss(0,oyn);x0,x1=max(0,x),min(W,x+w)
            if x1>x0:a[j*sy:(j+1)*sy,x0:x1]=v;g[j*sy:(j+1)*sy,x0:min(W,x0+2)]=1
            x+=w
        g[j*sy:j*sy+2]=1
    if kaba:q=nz(H,W,3)*kaba;a+=q+np.clip(isikli(q/kaba,8),-14,12)*kaba/4
    a=a+nz(H,W,1)*3+nz(H,W,40,25)*5-g*derz;return rk(*renk)*(1+a[...,None]/230)
def sur():# kale duvarı: kaba kireçtaşı, kireç harcı. 1 karo 6 m
    return resim(tas(512,512,(190,178,152),26,44,-9,15,5)+nz(512,512,24)[...,None]*8)
CAM_=[(44,54,62),(58,70,80),(74,88,98),(38,44,50)]
def _pen(g,x0,y0,x1,y1,kem,ce,sov,t=None):
    """kemerli ya da düz pencere, taş söveli"""
    r=(x1-x0)/2;t=t or rn.choice(CAM_);s=9
    if kem:g.pieslice((x0-s,y0-s,x1+s,y0+2*r+s),180,360,fill=sov);g.rectangle((x0-s,y0+r,x1+s,y1+s*.6),fill=sov);g.pieslice((x0,y0,x1,y0+2*r),180,360,fill=t);g.rectangle((x0,y0+r,x1,y1),fill=t)
    else:g.rectangle((x0-s,y0-s,x1+s,y1+s*.6),fill=sov);g.rectangle((x0,y0,x1,y1),fill=t)
    g.polygon([(x0+2,y1-(y1-y0)*.35),(x0+2,y0+(r if kem else 2)),(x1-(x1-x0)*.3,y0+(r if kem else 2))],fill=tuple(int(c*1.3)+8 for c in t));m=(x0+x1)/2
    g.line((m,y0+2,m,y1),fill=ce,width=4);g.line((x0,y0+(y1-y0)*.36,x1,y0+(y1-y0)*.36),fill=ce,width=4);g.line((x0,y0+(r if kem else 0),x0,y1),fill=ce,width=4);g.line((x1,y0+(r if kem else 0),x1,y1),fill=ce,width=4)
    g.rectangle((x0-s-4,y1+4,x1+s+4,y1+13),fill=tuple(min(255,c+12) for c in sov));g.rectangle((x0-s,y1+13,x1+s,y1+18),fill=(116,106,90))
def cephe(t):
    """1024 piksel: 4 göz (14 m) genişlik. t 0: taş ev, üstte ahşap balkon (şüşəbənd) · 1: sıvalı, kemerli pencereli ev · 2: açık taş kaplı bina, 3 kat · 3: köy evi, moloz taş. Yükseklik 2 kat (7 m), 2'de 3 kat (10 m)"""
    n=1024;w=n//4
    if t==2:
        im=resim(tas(n,n,(224,212,186),30,74,10,5));g=ImageDraw.Draw(im);k=n/3
        for f in range(3):
            y=f*k
            for i in range(4):
                x=i*w+w/2;_pen(g,x-46,y+k*.24,x+46,y+k*.80,f==2 or (f==0 and i%2==0),(92,74,58),(240,230,206))
                if f<2 and (i+f)%3==0:
                    for q in range(int(x-66),int(x+66),11):g.line((q,y+k*.62,q,y+k*.84),fill=(40,40,42),width=3)
                    g.line((x-68,y+k*.62,x+68,y+k*.62),fill=(34,34,36),width=5);g.rectangle((x-72,y+k*.84,x+72,y+k*.88),fill=(236,226,204))
            g.rectangle((0,y+k-15,n,y+k-4),fill=(238,228,206));g.rectangle((0,y+k-4,n,y+k),fill=(150,138,116))
        return im
    if t==1:
        a=np.zeros((n,n,3))+rk(226,214,188)+nz(n,n,60,40)[...,None]*5+nz(n,n,1)[...,None]*2;a[n-120:]=tas(n,120,(176,166,146),30,60,20,12,3);a-=(np.exp(-(n-120-np.arange(n)[:n])**2/9000.)*(np.arange(n)<n-120)*16)[:,None,None];im=resim(a);g=ImageDraw.Draw(im);k=n//2
        for f in range(2):
            y=f*k
            for i in range(4):
                x=i*w+w/2
                if f==1 and i==2:g.pieslice((x-66,y+96,x+66,y+228),180,360,fill=(240,230,208));g.rectangle((x-66,y+162,x+66,n),fill=(240,230,208));g.pieslice((x-52,y+110,x+52,y+214),180,360,fill=(84,56,38));g.rectangle((x-52,y+162,x+52,n),fill=(98,64,42));g.line((x,y+116,x,n),fill=(52,34,24),width=5);[g.rectangle((x+o,y+190,x+o+34,y+300),outline=(66,42,28),width=4) for o in(-44,10)]
                else:_pen(g,x-50,y+120,x+50,y+350,True,(110,76,52),(242,232,210))
            g.rectangle((0,y+k-26,n,y+k-12),fill=(238,228,206)) if f==0 else None
        g.rectangle((0,0,n,22),fill=(236,226,204));[g.rectangle((q,24,q+13,40),fill=(236,226,204)) for q in range(0,n,28)];return im
    im=resim(tas(n,n,(188,178,156) if t==0 else(168,160,144),30 if t==0 else 24,56 if t==0 else 40,22,15,4));g=ImageDraw.Draw(im);k=n//2
    if t==3:
        for i in range(4):
            x=i*w+w/2
            for f in(0,1):
                if f==1 and i==1:g.rectangle((x-52,k+130,x+52,n),fill=(86,96,84));g.rectangle((x-60,k+122,x+60,k+134),fill=(120,88,60));g.line((x,k+134,x,n),fill=(50,56,48),width=4)
                else:_pen(g,x-44,f*k+130,x+44,f*k+320,False,(222,218,206),(150,112,76))
        return im
    # üst kat: ahşap camlı balkon. alt kat: kemerli taş kapı ve pencereler
    ah=(124,82,50);ak=(158,110,70);g.rectangle((0,18,n,k-14),fill=(70,48,34))
    for i in range(16):
        x=i*64;g.rectangle((x+5,120,x+59,k-150),fill=rn.choice(CAM_));g.polygon([(x+8,k-170),(x+8,124),(x+40,124)],fill=(104,120,130));g.line((x+32,120,x+32,k-150),fill=ak,width=4);g.line((x+5,210,x+59,210),fill=ak,width=4)
        g.pieslice((x+5,60,x+59,150),180,360,fill=rn.choice([(170,60,44),(44,96,140),(206,158,60),(60,120,84),(150,170,176)]));g.arc((x+4,58,x+60,152),180,360,fill=ah,width=5);g.line((x+32,60,x+32,106),fill=ah,width=3)
        g.rectangle((x+3,k-140,x+61,k-34),fill=ah);g.rectangle((x+12,k-128,x+52,k-46),outline=ak,width=5);g.line((x+12,k-128,x+52,k-46),fill=ak,width=3);g.line((x+52,k-128,x+12,k-46),fill=ak,width=3)
        if i%4==0:g.rectangle((x-9,18,x+9,k-14),fill=ak);g.rectangle((x-14,18,x+14,40),fill=ah)
    g.rectangle((0,8,n,26),fill=ak);g.rectangle((0,k-34,n,k-12),fill=ak);g.rectangle((0,k-12,n,k+4),fill=(66,44,30));[g.rectangle((q,k-12,q+16,k+12),fill=(92,62,40)) for q in range(20,n,86)]
    for i in range(4):
        x=i*w+w/2
        if i==1:g.pieslice((x-72,k+90,x+72,k+234),180,360,fill=(220,208,182));g.rectangle((x-72,k+162,x+72,n),fill=(220,208,182));g.pieslice((x-56,k+106,x+56,k+218),180,360,fill=(80,54,38));g.rectangle((x-56,k+162,x+56,n),fill=(94,62,42));g.line((x,k+110,x,n),fill=(48,32,24),width=5)
        else:_pen(g,x-42,k+140,x+42,k+360,True,(116,80,54),(220,208,182))
    return im
def minare(n=512):
    """Gövhər Ağa minaresinin tuğla kuşakları: kırmızı zemin, firuze ve beyaz baklava, zikzak, köşegen, güneş, yazı kuşağı. Yatayda tekrar eder, düşeyde 11 m"""
    W=n;H=n*2;im=np.zeros((H,W,3))+rk(184,128,98);b=8;ky=(92,126,142);be=(218,206,180);kr=(184,128,98);y=0;Y,X=np.mgrid[0:H//b,0:W//b];r=np.zeros((H//b,W//b,3))+rk(*kr)
    bant=[('d',22),('z',12),('k',22),('y',10),('g',18),('z',12),('d',22),('c',10)]
    for tur,h in bant:
        q=(Y>=y)&(Y<y+h);v=Y-y
        if tur=='d':d=abs((X%16)-8)+abs(v-h/2)*1.;m1=(d<8)&(d>=5.5);m2=d<2.6
        elif tur=='z':d=(v+abs((X%8)-4))%8;m1=d<2;m2=(d>=4)&(d<5.2)
        elif tur=='k':d=(X+v)%16;m1=d<3;m2=(d>=8)&(d<10)
        elif tur=='g':ax=(X%32)-16;an=np.arctan2(v-h/2,ax);ra=np.hypot(v-h/2,ax);m1=(ra<8.2)&(np.cos(an*8)>.1)&(ra>3);m2=(ra<2.6)
        elif tur=='y':m1=(np.sin(X*1.9)+np.sin(X*.9+v*1.1)>.55)&(v>2)&(v<h-3);m2=np.zeros_like(m1)
        else:d=(X+v)%6;m1=(d<2);m2=np.zeros_like(m1)
        r[q&m1]=ky if tur in'dkg' else be;r[q&m2]=be if tur in'dkg' else ky;r[(Y==y)|(Y==y+h-1)]=rk(222,206,176);y+=h
    if y<H//b:r[Y>=y]=np.where((((X+Y)%4)<1)[Y>=y][:,None],rk(150,80,58),rk(*kr))
    im=np.repeat(np.repeat(r,b,0),b,1)[:H,:W];im=im+np.repeat(np.repeat(R.standard_normal((H//b,W//b*1,1))*9,b,0),b,1);gr=np.ones((H,W));gr[::b]=.72;gr[:,::b]=.86;im=im*gr[...,None]+nz(H,W,1)[...,None]*4;return resim(im)
def camitas(n=512):# caminin gövdesi: iri düzgün kesme taş, 1 karo 7 m
    return resim(tas(n,n,(206,196,172),34,72,14,8,2))
def kiremit(n=256):# çatı: kenetli metal sac, 1 karo 4 m
    x=np.arange(n)/n;a=np.zeros((n,n,3))+rk(196,196,196);k=np.abs(((x*8)%1)-.5);a*=(1-.34*(k>.44)+.10*(k<.06))[None,:,None];a+=nz(n,n,30,6)[...,None]*9+nz(n,n,3)[...,None]*4;return resim(a)
def yaprakli(n,ciz,ss=2):
    N=n*ss;im=Image.new('RGBA',(N,N),(0,0,0,0));ciz(ImageDraw.Draw(im),N);im=im.resize((n,n),Image.LANCZOS);a=np.asarray(im).astype('f4');al=a[...,3:]/255;b=gf(a[...,:3]*al,(5,5,0));w=gf(al,(5,5,0));z=np.where(w>.004,b/np.maximum(w,.004),a[...,:3][al[...,0]>.5].mean(0));return resim(a[...,:3]*al+z*(1-al)),Image.fromarray(np.clip(a[...,3],0,255).astype('uint8')).convert('RGB')
def cicek():
    """yol kenarı: uzun ot, içinde xarıbülbül (mor, kuş gibi açan orkide), papatya, gelincik. Yatayda tekrar eder"""
    def ciz(g,N):
        for i in range(330):
            x=(i*.618034)%1*N;t=rn.uniform(.6,1.2);h=rn.uniform(.2,.72)*N;e=rn.uniform(-.09,.09)*N;c=tuple(int(q*t) for q in rn.choice([(104,130,54),(126,144,62),(160,150,84),(88,116,50)]))
            for o in(-N,0,N):g.line((x+o,N,x+o+e*.4,N-h*.6,x+o+e,N-h),fill=c+(255,),width=int(N*.007))
        for i in range(34):
            x=(i*.618034+.13)%1*N;y=N-rn.uniform(.34,.86)*N;t=(0,2,3,4,2,3,4,3,2)[i%9];b=N*.021
            for o in(-N,0,N):
                X=x+o;g.line((X,N,X,y),fill=(92,120,52,255),width=int(N*.007))
                if t==4:g.ellipse((X-b*1.1,y-b,X+b*1.1,y+b),fill=(238,200,62,255))
                elif t==0:
                    for q in range(3):
                        Y=y+q*b*2.3
                        for s in(-1,1):g.ellipse((X+s*b*1.1-b,Y-b*1.1,X+s*b*1.1+b,Y+b*.7),fill=(178,86,164,255))
                        g.ellipse((X-b*.8,Y-b*1.7,X+b*.8,Y),fill=(206,122,190,255));g.ellipse((X-b*.75,Y-b*.3,X+b*.75,Y+b*1.4),fill=(92,40,62,255));g.ellipse((X-b*.4,Y+b*.5,X+b*.4,Y+b*1.2),fill=(226,190,96,255))
                elif t==2:[g.ellipse((X+math.cos(a)*b*1.5-b*.7,y+math.sin(a)*b*1.5-b*.7,X+math.cos(a)*b*1.5+b*.7,y+math.sin(a)*b*1.5+b*.7),fill=(244,242,232,255)) for a in np.arange(0,6.2,.78)];g.ellipse((X-b*.8,y-b*.8,X+b*.8,y+b*.8),fill=(236,192,60,255))
                else:g.ellipse((X-b*1.7,y-b*1.2,X+b*1.7,y+b*1.3),fill=(206,44,34,255));g.ellipse((X-b*.5,y-b*.3,X+b*.5,y+b*.6),fill=(48,22,24,255))
    return yaprakli(256,ciz,3)
def agac(renk=(80,100,42),en=.40,boy=.42,govde=(96,84,70),n=512,tohum=1):
    """yamaç ağacı (meşe, vələs): düzensiz taç, ışık soldan üstten, içi koyu, yaprak öbekleri ince"""
    r_=random.Random(tohum)
    def ciz(g,N):
        x0=N*.5;g.line((x0,N,x0+N*.006,N*.52),fill=govde+(255,),width=int(N*.026))
        for a in(-.7,-.35,.05,.4,.75):g.line((x0,N*(.70-abs(a)*.05),x0+a*N*en*.8,N*(.44-.10*(1-abs(a)))),fill=tuple(int(q*.8) for q in govde)+(255,),width=int(N*.011))
        cy=.10+boy;ob=[]
        for i in range(120):
            a=r_.uniform(0,6.283);q=r_.random()**.5;kx=1+.16*math.sin(a*3+tohum)+.10*math.sin(a*5+tohum*2);x=.5+math.cos(a)*q*en*kx;y=cy+math.sin(a)*q*boy*(.92 if math.sin(a)<0 else .72)*kx;ob.append((q,x,y))
        ob.sort(key=lambda o:(o[0]<.45,-o[2]*.6+r_.uniform(-.12,.12)),reverse=False);ob=sorted(ob,key=lambda o:o[2]+r_.uniform(-.10,.10),reverse=True)
        for q,x,y in ob:
            R0=r_.uniform(.040,.072);ust=np.clip((cy+boy*.6-y)/(boy*1.5),0,1);t0=.62+.52*ust+.16*(.5-x)/en*.5;ho=r_.uniform(-.06,.06)
            for k in range(150):
                a=r_.uniform(0,6.283);r=math.sqrt(r_.random())*R0;px,py=x+math.cos(a)*r*1.15,y+math.sin(a)*r*.78;ic=math.sin(a)*r/R0;b=r_.uniform(.0032,.0075);t=t0*r_.uniform(.70,1.24)*(1.10-.34*ic)
                c=tuple(int(max(0,min(255,v*t))) for v in(renk[0]*(1+ho+.06),renk[1],renk[2]*(1-ho)));e=r_.uniform(-.6,.6);g.ellipse(((px-b*(1+e*.4))*N,(py-b*(.8-e*.3))*N,(px+b*(1+e*.4))*N,(py+b*(.8-e*.3))*N),fill=c+(255,))
    return yaprakli(n,ciz)
def cali():
    """yamaç çalısı: alçak, sık yapraklı"""
    def ciz(g,N):
        ob=sorted([(rn.uniform(.35,.92),rn.uniform(.12,.88)) for _ in range(46)])
        for y,x in ob:
            if (x-.5)**2/.16+(1-y)**2/.42>1:continue
            for k in range(90):a=rn.uniform(0,6.28);r=math.sqrt(rn.random())*.11;px,py=x+math.cos(a)*r,min(.995,y+math.sin(a)*r*.8);b=rn.uniform(.008,.016);t=rn.uniform(.7,1.2)*(1.35-.62*py);c=tuple(int(min(255,q*t)) for q in(96,122,50));g.ellipse(((px-b)*N,(py-b*.7)*N,(px+b)*N,(py+b*.7)*N),fill=c+(255,))
    return yaprakli(256,ciz,2)
def kavak():
    """uzun ince kavak"""
    def ciz(g,N):
        g.rectangle((N*.485,N*.7,N*.515,N),fill=(120,112,96,255))
        for i in range(74):
            y=.9-i/74*.87;w=(.12+.035*math.sin(i*1.9))*math.sin(min(1,(1-i/74)*1.5+.06)*1.57)**.8
            for k in range(95):u=rn.uniform(-1,1);px=.5+u*w;py=y+rn.uniform(-.025,.025);b=rn.uniform(.006,.012);t=rn.uniform(.66,1.2)*(1.14-.24*u)*(.8+.35*i/74);c=tuple(int(min(255,q*t)) for q in(92,122,54));g.ellipse(((px-b)*N,(py-b*1.3)*N,(px+b)*N,(py+b*1.3)*N),fill=c+(255,))
    return yaprakli(512,ciz)
# levha atlası: 2 sütun, 8 satır; her göz 512 x 256
def levhalar():
    im=Image.new('RGB',(1024,2048),(16,88,58));g=ImageDraw.Draw(im);b=(245,248,252)
    def kutu(i,z,c=b):x,y=i%2*512,i//2*256;g.rectangle((x,y,x+511,y+255),fill=z);g.rectangle((x+9,y+9,x+502,y+246),outline=c,width=6);return x,y
    def yaz(x,y,q,s,f,m=460):
        while g.textlength(q,font=F(s))>m:s-=2
        g.text((x,y),q,font=F(s),fill=f,anchor='mm')
    ma=(16,74,150);x,y=kutu(0,ma);yaz(x+256,y+90,'DAŞALTI',88,b);yaz(x+256,y+176,'KƏNDİ',58,b)
    x,y=kutu(1,(112,70,36));yaz(x+256,y+88,'CIDIR DÜZÜ',84,b);yaz(x+256,y+174,'1300 m',62,(255,214,110))
    x,y=kutu(2,(238,190,30),(22,22,24));yaz(x+256,y+88,'KƏSKİN',78,(22,22,24));yaz(x+256,y+172,'DÖNGƏLƏR',74,(22,22,24))
    x,y=kutu(3,(238,190,30),(22,22,24));yaz(x+256,y+88,'DİQQƏT',78,(22,22,24));yaz(x+256,y+172,'UÇURUM',84,(22,22,24))
    x,y=kutu(4,ma);yaz(x+256,y+128,'ŞUŞA',150,b)
    x,y=kutu(5,(112,70,36));yaz(x+256,y+88,'GÖVHƏR AĞA',70,b);yaz(x+256,y+172,'MƏSCİDİ',70,b)
    x,y=kutu(6,(150,24,30));yaz(x+256,y+90,'DAŞ',84,b);yaz(x+256,y+176,'DÜŞƏ BİLƏR',66,b)
    x,y=kutu(7,(112,70,36));yaz(x+256,y+88,'GƏNCƏ QAPISI',84,b);yaz(x+256,y+174,'ŞUŞA QALASI 1751',56,(255,214,110))
    for i,(p,q) in enumerate((('SAATLI','MƏSCİDİ'),('VAQİF','TÜRBƏSİ'),('KARVANSARAY','XVIII ƏSR'),('XARIBÜLBÜL','CIDIR DÜZÜ'),('TOPXANA','MEŞƏSİ'),('BÜLBÜLÜN EV-MUZEYİ','← 450 m'),('AŞAĞI GÖVHƏR AĞA','MƏSCİDİ'),('XAN SARAYI','← 270 m')),8):x,y=kutu(i,(112,70,36));yaz(x+256,y+88,p,78,b);yaz(x+256,y+172,q,62,(255,214,110))
    return im
if __name__=='__main__':
    import importlib.util as iu;CD=iu.module_from_spec(sp:=iu.spec_from_file_location('ciftdoku',os.path.join(os.path.dirname(os.path.realpath(__file__)),'..','ciftlik','doku.py')));sp.loader.exec_module(CD)
    L=[kayalik(),yamac(),orman(),cayir(),yol(),sokak(),iz(CD),sur(),cephe(0),cephe(1),cephe(2),cephe(3),minare().crop((0,0,512,512)),camitas(),kiremit(),levhalar()]
    for i_,al in(cicek(),cali(),kavak(),agac(),agac((92,104,46),.31,.46,tohum=5),agac((70,92,44),.43,.38,tohum=9)):b=Image.new('RGB',i_.size,(150,180,205));b.paste(i_,(0,0),al.convert('L').point(lambda v:255 if v>107 else 0));L.append(b)
    S=Image.new('RGB',(5*400,5*400))
    for i,im in enumerate(L):S.paste(im.convert('RGB').resize((396,396),Image.LANCZOS),(i%5*400,i//5*400))
    S.save('/tmp/w/doku.jpg',quality=88)
