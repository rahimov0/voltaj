# Kapadokya pistinin dokuları. Hepsi burada çizilir, dışarıdan resim alınmaz
import sys,os,math,random,numpy as np,importlib.util as iu
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import gaussian_filter as gf
BU=os.path.dirname(os.path.realpath(__file__));S=iu.module_from_spec(sp:=iu.spec_from_file_location('susadoku',os.path.join(BU,'..','susa','doku.py')));sp.loader.exec_module(S)
nz,resim,karis,isikli,F,rk,tas,yaprakli,rn,R=S.nz,S.resim,S.karis,S.isikli,S.F,S.rk,S.tas,S.yaprakli,S.rn,S.R
def tuf(n=1024):
    """peribacası gövdesi: açık krem tüf. Yatay katmanlar belli belirsiz, yağmurun açtığı düşey yivler, içinde küçük taşlar ve delikler. 1 karo 20 m"""
    Y,X=np.mgrid[0:n,0:n].astype(float);a=np.zeros((n,n,3))+rk(212,196,166)
    k=np.zeros(n);y=0
    while y<n:h=rn.choice((14,24,40,70,110));k[y:y+h]=rn.gauss(0,1);y+=h
    k=gf(k,3,mode='wrap');ex=(Y+nz(n,n,60,90)*12).astype(int)%n;a+=k[ex][...,None]*rk(7,8,10)
    h=nz(n,n,120,7)*1.0+nz(n,n,60,3.2)*.55+nz(n,n,16,12)*.75+nz(n,n,5)*.45+nz(n,n,1.7)*.28;h=gf(h,.7,mode='wrap');a+=np.clip(isikli(h,26),-60,34)[...,None]*rk(1,.95,.84);ao=np.clip(gf(h,10,mode='wrap')-h,0,2);a*=(1-.13*ao)[...,None]
    a=karis(a,rk(224,190,156),np.clip(nz(n,n,110,130)-.3,0,1)*.24);a=karis(a,rk(234,226,206),np.clip(nz(n,n,50,30)-.7,0,1)*.5);a=karis(a,rk(150,136,116),np.clip(nz(n,n,130,6)-1.1,0,1)*.45)
    im=resim(a);g=ImageDraw.Draw(im)
    for _ in range(1500):# tüfün içindeki koyu ve açık taş parçaları
        x,y=rn.random()*n,rn.random()*n;r=rn.choice((1,1.4,2,3));c=rn.choice([(150,132,110),(122,108,94),(236,226,208),(172,140,112)]);g.ellipse((x-r,y-r*.8,x+r,y+r*.8),fill=c)
    for _ in range(46):# oyuk
        x,y=rn.random()*n,rn.random()*n;r=rn.uniform(3,8);g.ellipse((x-r-1,y-r,x+r+1,y+r+2),fill=(232,218,192));g.ellipse((x-r,y-r,x+r,y+r),fill=(118,100,80))
    return resim(np.asarray(im.filter(ImageFilter.GaussianBlur(.5))).astype(float)+nz(n,n,.8)[...,None]*4)
def _catlak(n):# iki komşu bloğun arası
    p=np.array([(rn.random()*n,rn.random()*n) for _ in range(34)]);p=np.concatenate([p+[a,b] for a in(-n,0,n) for b in(-n,0,n)]);Y,X=np.mgrid[0:n,0:n].astype('f4');X=X+nz(n,n,14)*7+nz(n,n,4)*2;Y=(Y+nz(n,n,14)*7+nz(n,n,4)*2)*1.5;d=np.full((2,n,n),1e9,'f4')
    for a,b in p:
        e=np.hypot(X-a,Y-b*1.5);d[1]=np.where(e<d[0],d[0],np.minimum(d[1],e));d[0]=np.minimum(d[0],e)
    return np.clip(1-(d[1]-d[0])/5.,0,1)
def bazalt(n=512):
    """şapka kayası: koyu kahverengi gri, çatlak bloklar, kuzey yüzünde liken. 1 karo 6 m"""
    h=nz(n,n,40)*.9+nz(n,n,12)*.8+nz(n,n,3.4)*.5;a=np.zeros((n,n,3))+rk(112,96,84)+nz(n,n,50)[...,None]*rk(9,8,8)+np.clip(isikli(gf(h,.8,mode='wrap'),32),-52,40)[...,None];c=_catlak(n);a*=(1-.55*c)[...,None];a=karis(a,rk(158,140,104),np.clip(nz(n,n,16)-1.0,0,1)*.6);return resim(a+nz(n,n,1)[...,None]*5)
def yiv(n=1024):
    """vadi yamacı: dalga dalga donmuş gibi duran beyaz tüf, tepeden bakışta damar damar yivler, diplerinde kuru ot. 1 karo 36 m"""
    Y,X=np.mgrid[0:n,0:n]/n*2*math.pi;w=nz(n,n,60)*.9+nz(n,n,26)*.35;s=np.sin(X*9+w*2.2)+.5*np.sin(X*19+w*3+1)+.25*np.sin(X*41+w*4);h=s*.8+nz(n,n,30,8)*.5+nz(n,n,5)*.2+nz(n,n,1.8)*.12
    a=np.zeros((n,n,3))+rk(218,204,178)+nz(n,n,70)[...,None]*rk(6,8,10)+np.clip(isikli(h,30),-56,30)[...,None]*rk(1,.96,.86);a*=(1-.10*np.clip(gf(h,16,mode='wrap')-h,0,2))[...,None];a=karis(a,rk(224,186,156),np.clip(nz(n,n,46,90)-.6,0,1)*.42)
    ot=np.clip((-s*.7+nz(n,n,12)*.7+nz(n,n,2)*.4-1.35)*1.6,0,1);return resim(karis(a,rk(134,128,74)+nz(n,n,1.2)[...,None]*14,ot*.85)+nz(n,n,.8)[...,None]*4)
def step(n=512):
    """güz bozkırı: soluk toprak, sararmış kısa ot, geven öbekleri. 1 karo 11 m"""
    a=np.zeros((n,n,3))+rk(196,174,130)+nz(n,n,36)[...,None]*rk(8,8,8)+nz(n,n,5)[...,None]*rk(7,7,6)+nz(n,n,1.2)[...,None]*8;im=resim(karis(a,rk(170,152,88),np.clip(nz(n,n,16)*.8+nz(n,n,4)*.4+.1,0,1)*.6));g=ImageDraw.Draw(im)
    for i in range(int(n*n/26)):
        x,y=rn.random()*n,rn.random()*n;l=rn.uniform(3,9);e=rn.uniform(-3,3);t=rn.uniform(.72,1.2);c=tuple(int(q*t) for q in rn.choice([(196,170,96),(176,156,84),(142,136,72),(214,192,128)]))
        for ox in(0,-n,n):
            if -12<x+ox<n+12:g.line((x+ox,y,x+ox+e,y-l),fill=c)
    for i in range(90):
        x,y=rn.random()*n,rn.random()*n;r=rn.uniform(3,9)
        for _ in range(26):g.line((x,y,x+rn.gauss(0,r),y+rn.gauss(0,r)),fill=rn.choice([(124,128,72),(148,142,84),(104,110,62)]))
    for i in range(130):x,y=rn.random()*n,rn.random()*n;r=rn.uniform(1,2.6);g.ellipse((x-r,y-r,x+r,y+r*.7),fill=rn.choice([(222,208,180),(168,148,116)]))
    return im.filter(ImageFilter.GaussianBlur(.45))
def bag(n=512):# bağ ve bahçe toprağı: sürülmüş, soluk; 1 karo 9 m
    x=np.arange(n)/n*2*math.pi;h=np.sin(x*4)[None]*1.2+nz(n,n,6)*.6+nz(n,n,2)*.4;return resim(np.zeros((n,n,3))+rk(186,156,112)+nz(n,n,40)[...,None]*8+np.clip(isikli(h,16),-40,28)[...,None]+nz(n,n,1)[...,None]*6)
def tozyol(n=1024,gen=18.):
    """vadinin toprak yolu: ezilmiş açık tüf tozu, tekerlek izleri, ortada ve kenarda kuru ot. boyu 26 m"""
    x=(np.arange(n)+.5)/n*gen-gen/2;yy=np.arange(n)/n*2*math.pi;a=np.zeros((n,n,3))+rk(214,194,158)+nz(n,n,40,26)[...,None]*rk(7,8,8)+nz(n,n,7)[...,None]*4+np.clip(isikli(nz(n,n,4)+nz(n,n,1.6)*.5,9),-22,18)[...,None];o=np.zeros((n,n))-.2
    for m,g_ in((-4.9,.9),(-2.6,1.),(2.6,1.),(4.9,.9)):d=x[None]-(m+.22*np.sin(yy+m)+.1*np.sin(yy*3+m))[:,None];q=np.exp(-(d/.55)**2);o-=q*g_;a=karis(a,rk(190,166,128)+np.clip(isikli(nz(n,n,3,2),7),-14,12)[...,None],q*.6)
    o+=.34*np.exp(-(x/.6)**2)+np.clip((np.abs(x)-6.6)/1.6,0,2)+nz(n,n,18,10)*.24+nz(n,n,4)*.2;c=np.tile(np.asarray(step(512)).astype(float),(2,2,1));im=resim(karis(a,c,np.clip(o*2.2,0,1)));g=ImageDraw.Draw(im)
    for _ in range(420):q,y=rn.random()*n,rn.random()*n;r=rn.uniform(1,3.4);g.ellipse((q-r,y-r*.8+1.4,q+r,y+r*.8+1.4),fill=(150,130,102));g.ellipse((q-r,y-r*.8,q+r,y+r*.8),fill=rn.choice([(232,218,190),(206,186,152)]))
    return im
CAM=[(52,58,62),(66,74,78),(40,44,48),(92,96,92)];TA=(232,212,172);SV=(246,230,196)
def _tas(n,h=None,sy=32,sx=70):return resim(tas(n,h or n,TA,sy,sx,12,8,3)+nz(h or n,n,50)[...,None]*5)
def cephe(t):
    """1024 piksel: 4 göz (14 m) genişlik, 2 kat (7 m). t 0: kesme taş konak, kemerli pencere, oymalı silme · 1: taş ev, ahşap kapı ve kepenk · 2: sıvalı kasaba evi, balkon · 3: dükkânlar, üstü taş pansiyon"""
    n=1024;w=n//4;k=n//2;P=S._pen;ce=(116,78,50)
    if t==2:
        a=np.zeros((n,n,3))+rk(236,226,206)+nz(n,n,60,40)[...,None]*4+nz(n,n,1)[...,None]*2;a[n-70:]=np.asarray(_tas(n,70)).astype(float);im=resim(a);g=ImageDraw.Draw(im)
        for f in(0,1):
            for i in range(4):
                x=i*w+w/2;y=f*k
                if f==0 and i%2==1:g.rectangle((x-60,y+110,x+60,y+430),fill=(70,76,80));g.line((x,y+110,x,y+430),fill=(240,240,238),width=6);g.rectangle((x-104,y+430,x+104,y+452),fill=(206,196,176));[g.line((q,y+300,q,y+430),fill=(60,60,64),width=4) for q in range(int(x-100),int(x+104),15)];g.line((x-102,y+300,x+102,y+300),fill=(44,44,48),width=6)
                elif f==1 and i==3:g.rectangle((x-54,y+120,x+54,n),fill=(110,74,48));g.rectangle((x-54,y+120,x+54,n),outline=(232,216,184),width=8);g.line((x,y+128,x,n),fill=(66,42,28),width=4)
                else:P(g,x-52,y+140,x+52,y+350,False,(240,240,238),(240,230,208))
            g.rectangle((0,y+k-14,n,y+k),fill=(206,194,170))
        return im
    im=_tas(n);g=ImageDraw.Draw(im)
    if t==3:# altı dükkân: camekân, tente, asılı halı ve çanak çömlek
        for i in range(4):
            x=i*w+w/2;c=rn.choice([(156,34,34),(30,84,116),(196,140,44),(52,100,70)]);g.rectangle((x-108,k+96,x+108,n-8),fill=(60,48,38));g.rectangle((x-108,k+96,x+108,n-8),outline=(108,74,48),width=8)
            for j in range(8):q=x-92+j*24;h=rn.choice((60,90,130));z=rn.choice([(178,42,38),(40,92,140),(222,170,70),(120,46,70),(228,214,184),(46,110,96)]);g.rectangle((q,k+130,q+19,k+130+h),fill=z);[g.rectangle((q,k+130+o,q+19,k+134+o),fill=tuple(min(255,int(v*1.4)) for v in z)) for o in range(8,h-6,16)]
            for j in range(9):q=x-90+j*21;z=rn.choice([(190,96,58),(214,190,150),(50,96,150),(160,70,44)]);g.ellipse((q,n-70,q+18,n-40),fill=z);g.rectangle((q+6,n-80,q+12,n-66),fill=z)
            for j in range(9):q=x-117+j*26;g.polygon([(q,k+62),(q+26,k+62),(q+30,k+112),(q-4,k+112)],fill=c if j%2 else(240,234,220))
            P(g,x-46,130,x+46,350,True,ce,SV)
        g.rectangle((0,k-24,n,k-8),fill=SV);g.rectangle((0,0,n,16),fill=SV);return im
    for f in(0,1):
        y=f*k
        for i in range(4):
            x=i*w+w/2
            if t==0 and f==1 and i==1:
                g.pieslice((x-84,y+90,x+84,y+258),180,360,fill=SV);g.rectangle((x-84,y+174,x+84,n),fill=SV);g.pieslice((x-58,y+116,x+58,y+232),180,360,fill=(84,52,32));g.rectangle((x-58,y+174,x+58,n),fill=(104,66,40));g.line((x,y+120,x,n),fill=(58,36,22),width=5);[g.ellipse((x+math.cos(q)*71-4,y+174-math.sin(q)*71-4,x+math.cos(q)*71+4,y+178-math.sin(q)*71),fill=(196,170,124)) for q in np.arange(.15,3.1,.36)]
            elif t==0 and f==0:# üçlü kemer
                for o in(-62,0,62):P(g,x+o-24,y+150,x+o+24,y+360,True,ce,SV)
                g.arc((x-96,y+60,x+96,y+250),200,340,fill=SV,width=9)
            elif t==1 and f==1 and i==2:g.rectangle((x-56,y+150,x+56,n),fill=(48,96,124));g.rectangle((x-64,y+134,x+64,y+152),fill=SV);g.line((x,y+152,x,n),fill=(28,60,82),width=5);[g.rectangle((x+o,y+190,x+o+34,y+300),outline=(30,66,90),width=4) for o in(-46,12)]
            else:
                P(g,x-44,y+150,x+44,y+350,t==0,ce,SV)
                if t==1:[g.rectangle((x+o,y+146,x+o+34,y+352),fill=(122,84,54)) or [g.line((x+o+3,q,x+o+31,q),fill=(88,58,36),width=2) for q in range(y+154,y+350,10)] for o in(-90,56)]
        g.rectangle((0,y+k-30,n,y+k-14),fill=SV);g.rectangle((0,y+k-14,n,y+k-8),fill=(170,148,112))
        for q in range(0,n,30):g.polygon([(q,y+k-34),(q+15,y+k-46),(q+30,y+k-34)],fill=(214,192,150)) if t==0 else None
    return im
def oyma():
    """kayaya oyulmuş açıklıklar: 4 x 2 göz. Pencere, kapı, kilise cephesi, güvercinlik, mağara ağzı. Kenarı saydam"""
    n=1024;im=Image.new('RGBA',(n,n//2),(0,0,0,0));g=ImageDraw.Draw(im);K=(236,220,190,255);G_=(150,130,104,255);D=(40,32,26,255);u=n//4
    def ke(x0,y0,x1,y1,c,q=0):r=(x1-x0)/2;g.pieslice((x0-q,y0-q,x1+q,y0+2*r+q),180,360,fill=c);g.rectangle((x0-q,y0+r,x1+q,y1+(q if q<9 else 0)),fill=c)
    def cam(x0,y0,x1,y1):
        ke(x0,y0,x1,y1,K,12);ke(x0,y0,x1,y1,G_);ke(x0+8,y0+10,x1-2,y1-2,D);m=(x0+x1)/2;g.line((m+3,y0+10,m+3,y1),fill=(112,76,48,255),width=6);g.line((x0+8,(y0+y1)/2,x1,(y0+y1)/2),fill=(112,76,48,255),width=6)
    cam(74,60,182,214)                                                    # 0: çerçeveli pencere
    x=u;ke(x+78,54,x+178,254,K,14);ke(x+78,54,x+178,254,G_);ke(x+86,64,x+176,254,(56,100,128,255));g.line((x+131,70,x+131,254),fill=(30,62,84,255),width=5);[g.rectangle((x+94+o,130,x+122+o,190),outline=(34,70,92,255),width=4) for o in(0,42)] # 1: mavi kapı
    x=2*u;[ (g.ellipse((x+a-e,b-f,x+a+e,b+f+4),fill=K),g.ellipse((x+a-e+3,b-f+4,x+a+e-1,b+f+2),fill=D)) for a,b,e,f in((70,90,26,34),(150,64,20,26),(196,130,24,30),(110,180,30,38),(196,214,18,22),(40,200,16,20))] # 2: düzensiz oyuklar
    x=3*u;g.rectangle((x+36,40,x+220,226),fill=(244,232,206,255));[g.rectangle((x+50+i*42,56+j*42,x+72+i*42,80+j*42),fill=D) for i in range(4) for j in range(4)];[g.line((x+40,48+j*42,x+216,48+j*42),fill=(172,72,48,255),width=4) for j in range(5)] # 3: güvercinlik
    y=u;x=0;g.rectangle((x+10,y+20,x+246,y+254),fill=(228,210,178,255));[ (ke(x+22+i*56,y+110,x+62+i*56,y+252,K,5),ke(x+22+i*56,y+110,x+62+i*56,y+252,G_),ke(x+28+i*56,y+116,x+62+i*56,y+252,D)) for i in range(4)];g.rectangle((x+10,y+82,x+246,y+94),fill=(196,174,138,255));[ke(x+30+i*34,y+34,x+50+i*34,y+76,(120,100,78,255)) for i in range(6)] # 4: kaya kilise cephesi
    x=u;g.polygon([(x+30,y+254),(x+40,y+150),(x+84,y+84),(x+150,y+66),(x+206,y+110),(x+228,y+190),(x+232,y+254)],fill=(150,128,100,255));g.polygon([(x+46,y+254),(x+58,y+160),(x+94,y+104),(x+148,y+88),(x+194,y+124),(x+212,y+196),(x+216,y+254)],fill=(34,27,22,255)) # 5: mağara ağzı
    x=2*u;ke(x+90,y+50,x+166,y+254,K,12);ke(x+90,y+50,x+166,y+254,(104,68,42,255));g.line((x+128,y+56,x+128,y+254),fill=(60,38,24,255),width=5) # 6: ahşap kapı
    x=3*u;cam(x+30,y+70,x+104,y+210);cam(x+152,y+70,x+226,y+210) # 7: ikiz pencere
    a=np.asarray(im).astype('f4');al=a[...,3:]/255;b=gf(a[...,:3]*al,(5,5,0));w=gf(al,(5,5,0));z=np.where(w>.004,b/np.maximum(w,.004),rk(212,196,166));return resim(a[...,:3]*al+z*(1-al)),Image.fromarray(a[...,3].astype('uint8')).convert('RGB')
def kilim():
    """4 kilim deseni yan yana, her biri 256 x 512"""
    im=Image.new('RGB',(1024,512));g=ImageDraw.Draw(im);PL=[((150,30,34),(24,44,84),(232,214,176),(214,150,50)),((28,54,96),(168,44,40),(236,222,190),(200,140,60)),((120,34,44),(40,88,84),(238,216,170),(224,120,48)),((196,120,48),(110,28,32),(244,230,200),(36,60,86))]
    for i,(a,b,c,d) in enumerate(PL):
        x=i*256;g.rectangle((x,0,x+255,511),fill=a);g.rectangle((x+8,14,x+247,497),fill=b);g.rectangle((x+30,36,x+225,475),fill=a)
        for y in range(20,496,16):[g.polygon([(q,y),(q+7,y+7),(q,y+14),(q-7,y+7)],fill=c if (y//16)%2 else d) for q in(x+19,x+236)]
        for j in range(3):
            y=112+j*146
            for r,f in((78,c),(64,b),(50,d),(34,a),(18,c),(8,b)):q=r//2*2;g.polygon([(x+128,y-q),(x+128+q,y),(x+128,y+q),(x+128-q,y)],fill=f)
            for s in(-1,1):[g.polygon([(x+128+s*(60+o*12),y-62+o*8),(x+128+s*(72+o*12),y-54+o*8),(x+128+s*(60+o*12),y-46+o*8)],fill=(c,d,b)[o]) for o in range(3)]
        for q in range(x+4,x+254,7):g.line((q,0,q,10),fill=(238,228,204));g.line((q,501,q,511),fill=(238,228,204))
    return resim(np.asarray(im).astype(float)*(.94+.06*np.sin(np.arange(512)*2.1))[:,None,None]+nz(512,1024,1)[...,None]*5)
def levhalar():
    im=Image.new('RGB',(1024,1024),(16,88,58));g=ImageDraw.Draw(im);b=(245,248,252)
    def kutu(i,z,c=b):x,y=i%2*512,i//2*256;g.rectangle((x,y,x+511,y+255),fill=z);g.rectangle((x+9,y+9,x+502,y+246),outline=c,width=6);return x,y
    def yaz(x,y,q,s,f,m=460):
        while g.textlength(q,font=F(s))>m:s-=2
        g.text((x,y),q,font=F(s),fill=f,anchor='mm')
    ma=(16,74,150);ka=(112,70,36)
    x,y=kutu(0,ka);yaz(x+256,y+88,'PAŞABAĞLARI',84,b);yaz(x+256,y+174,'PERİBACALARI',62,(255,214,110))
    x,y=kutu(1,ma);yaz(x+256,y+90,'GÖREME  8',84,b);yaz(x+256,y+176,'UÇHİSAR  12',74,b)
    x,y=kutu(2,(238,190,30),(22,22,24));yaz(x+256,y+88,'TOPRAK YOL',78,(22,22,24));yaz(x+256,y+172,'YAVAŞLA',84,(22,22,24))
    x,y=kutu(3,ka);yaz(x+256,y+88,'GÜL VADİSİ',84,b);yaz(x+256,y+174,'KIZILÇUKUR',62,(255,214,110))
    x,y=kutu(4,ma);yaz(x+256,y+128,'GÖREME',130,b)
    x,y=kutu(5,ka);yaz(x+256,y+88,'UÇHİSAR',88,b);yaz(x+256,y+174,'KALESİ',80,b)
    x,y=kutu(6,ma);yaz(x+256,y+128,'ÇAVUŞİN',120,b)
    x,y=kutu(7,(14,16,20));yaz(x+256,y+128,'VOLTAJ',128,(120,222,255));return im
def ot():
    """yol kenarı: güzün sararmış başaklı ot, arada mor deve dikeni. Yatayda tekrar eder"""
    def ciz(g,N):
        for i in range(380):
            x=(i*.618034)%1*N;t=rn.uniform(.75,1.2);h=rn.uniform(.25,.86)*N;e=rn.uniform(-.12,.12)*N;c=tuple(int(q*t) for q in rn.choice([(206,176,102),(188,160,86),(160,146,78),(224,198,130),(128,130,66)]))
            for o in(-N,0,N):g.line((x+o,N,x+o+e*.4,N-h*.6,x+o+e,N-h),fill=c+(255,),width=int(N*.007));(i%4==0) and g.ellipse((x+o+e-N*.009,N-h-N*.05,x+o+e+N*.009,N-h+N*.02),fill=(222,190,112,255))
        for i in range(9):
            x=(i*.618034+.2)%1*N;y=N-rn.uniform(.4,.8)*N;b=N*.02
            for o in(-N,0,N):g.line((x+o,N,x+o,y),fill=(118,126,82,255),width=int(N*.008));g.ellipse((x+o-b,y-b*.6,x+o+b,y+b),fill=(120,130,84,255));g.pieslice((x+o-b*1.3,y-b*2.2,x+o+b*1.3,y+b*.6),200,340,fill=(156,84,158,255))
    return yaprakli(256,ciz,3)
def asma():
    """alçak budanmış omca: Kapadokya bağlarında telsiz, yere yakın. Güz: yeşilden sarıya, kızıla döner"""
    def ciz(g,N):
        g.line((N*.5,N,N*.5,N*.6),fill=(84,62,46,255),width=int(N*.05));[g.line((N*.5,N*.7,N*(.5+a),N*(.42+abs(a)*.4)),fill=(92,68,50,255),width=int(N*.025)) for a in(-.3,-.12,.14,.32)]
        for i in range(430):a=rn.uniform(0,6.28);r=math.sqrt(rn.random());x=.5+math.cos(a)*r*.44;y=.52+math.sin(a)*r*.34;b=rn.uniform(.018,.036);t=rn.uniform(.66,1.16)*(1.3-.55*y);c=tuple(int(min(255,q*t)) for q in rn.choice([(136,146,56),(168,156,52),(196,150,46),(112,128,50),(190,96,48)]));g.polygon([((x+math.cos(a+q)*b*k)*N,(y+math.sin(a+q)*b*k)*N) for q,k in((0,1.2),(.9,.7),(1.7,1.),(2.6,.7),(3.5,1.),(4.4,.7),(5.3,1.))],fill=c+(255,))
    return yaprakli(256,ciz,3)
def kiremit(n=256):# alaturka kiremit, 1 karo 4 m
    x=np.arange(n)/n;y=np.arange(n);a=np.zeros((n,n,3))+rk(190,104,68);k=np.sin(x*2*math.pi*16);a+=(k*22)[None,:,None];a*=(1-.36*(k<-.75))[None,:,None];a*=(1-.30*(y%16<2.2))[:,None,None];q=R.random((16,16));a*=(.86+.3*np.repeat(np.repeat(q,16,0),16,1))[...,None];return resim(a+nz(n,n,24)[...,None]*7+nz(n,n,1)[...,None]*4)
def kavak():
    """güz kavağı: susa kavağının altın sarısına dönmüş, dibi hâlâ yeşil hali"""
    im,al=S.kavak();a=np.asarray(im.convert('RGB')).astype(float);h,w=a.shape[:2];g=a[...,:3]@np.array([.3,.6,.1])/150;m=np.clip(nz(h,w,18,18)*.9+.62+.35*(1-np.linspace(0,1,h)[:,None]),0,1)[...,None];c=(rk(148,158,62)*(1-m)+rk(238,186,58)*m)*g[...,None]**1.15;return resim(c),al
def kaba(n=512):return resim(tas(n,n,(206,186,150),26,44,-9,14,5)+nz(n,n,24)[...,None]*7)# kaba tüf duvar, 1 karo 6 m
def bayrak(h=256):
    """Türk bayrağı: ölçüler 2893 sayılı kanundaki oranlarla"""
    w=h*3//2;S_=4;G=h*S_;im=Image.new('RGB',(w*S_,G),(227,10,23));g=ImageDraw.Draw(im);c=lambda x,y,r,f:g.ellipse((x-r,y-r,x+r,y+r),fill=f);c(G*.5,G*.5,G*.25,(255,255,255));c(G*.5625,G*.5,G*.2,(227,10,23));x,y,r=G*.5625-G*.2+G/3+G*.125,G*.5,G*.125
    g.polygon([(x-math.cos(i*math.pi/5)*r*(1 if i%2==0 else .381966),y-math.sin(i*math.pi/5)*r*(1 if i%2==0 else .381966)) for i in range(10)],fill=(255,255,255));return im.resize((w,h),Image.LANCZOS)
def gok(KOK,GN,sis,W=2048,H=512):
    """gün doğumu sonrası gökyüzü: güneş yanında altın, karşısında pembe mor kuşak, tepede açık mavi, ince tüy bulutlar"""
    y=(np.arange(H)+.5)/H;el=np.clip(1-y,0,1)[:,None];az=np.arange(W)/W*2*math.pi;s=math.atan2(GN[2],GN[0]);d=np.cos(az-s)[None];q=el**.62
    a=rk(*[v*255 for v in sis])*(1-q[...,None])+rk(92,142,206)*q[...,None];a=a*np.ones((1,W,1));k=np.exp(-((el-.10)/.13)**2);a=a+(k*np.clip(-d,0,1)*.55)[...,None]*(rk(224,176,190)-a)+(np.exp(-(el/.20)**2)*np.clip(d,0,1)**1.5*.62)[...,None]*(rk(255,214,150)-a)
    gy=math.asin(GN[1])/(math.pi/2);r=np.hypot((np.angle(np.exp(1j*(az-s))))[None]*np.cos(gy*1.57),(el-gy)*1.57);a=a+(np.exp(-(r/.42)**2)*.55)[...,None]*(rk(255,232,190)-a)+(np.exp(-(r/.12)**2)*.8)[...,None]*(rk(255,246,220)-a);a=np.where((r<.035)[...,None],rk(255,252,240),a)
    b=nz(H,W,5,70)*.6+nz(H,W,2.4,26)*.45+nz(H,W,22,150)*.9;m=np.clip((b-.65)*.62,0,1)*np.exp(-((el-.42)/.24)**2);a=a+(m*.62)[...,None]*(rk(255,238,222)-a);e=np.clip((el-.02)/.05,0,1);return resim(rk(*[v*255 for v in sis])*(1-e[...,None])+a*e[...,None])
if __name__=='__main__':
    L=[tuf(),bazalt(),yiv(),step(),bag(),tozyol(),cephe(0),cephe(1),cephe(2),cephe(3),kavak()[0],kaba(),bayrak(),gok(None,np.array([.67,.476,.562]),[.86,.80,.735]),levhalar(),kiremit()]
    for i_,al in(oyma(),ot(),asma(),S.kavak(),S.agac((128,126,46),.42,.40,tohum=3)):b=Image.new('RGB',i_.size,(212,196,166));b.paste(i_,(0,0),al.convert('L').point(lambda v:255 if v>107 else 0));L.append(b)
    T=Image.new('RGB',(5*400,4*400))
    for i,im in enumerate(L):T.paste(im.convert('RGB').resize((396,396),Image.LANCZOS),(i%5*400,i//5*400))
    T.save('/tmp/w/doku.jpg',quality=88)
