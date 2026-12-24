# İstanbul pistinin kendi dokuları: asfalt, apartman cepheleri, dükkânlar, yaya korkuluğu
import numpy as np,random,math
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from scipy.ndimage import gaussian_filter as gf
R=np.random.default_rng(3);rnd=random.Random(5)
F=lambda n,b='LiberationSansNarrow-Bold':ImageFont.truetype(f'/usr/share/fonts/truetype/liberation/{b}.ttf',n)
def nz(h,w,sy,sx):
    a=gf(R.standard_normal((h,w)),(sy,sx),mode='wrap');return a/a.std()
def asfalt(w,h,g=101):
    a=g+nz(h,w,.6,.6)*8+nz(h,w,1.6,1.6)*3.5+nz(h,w,60,14)*3.2+nz(h,w,200,5)*2.2
    c=R.random((h,w));a=np.where(c>.985,a+26,a);a=np.where(c<.012,a-24,a);return a
def yama(a,x,y,w,h,k):# tamir yaması
    a[y:y+h,x:x+w]=a[y:y+h,x:x+w]*.5+(k+nz(h,w,.7,.7)*7)*.5;b=np.zeros(a.shape);b[y:y+h,x:x+w]=1;e=np.abs(gf(b,1.2)-.5)<.33;a[e]-=16
def yol(gen,cizgiler,sol,sag,boy=36,W=1024,H=1024,oluk=0):
    """gen: metre genişlik; cizgiler: kesikli çizgi yerleri (m); sol/sag: düz çizgi yerleri"""
    a=asfalt(W,H);x=np.arange(W)/W*gen;k=[sol]+cizgiler+[sag]
    for p,q in zip(k,k[1:]):
        m=(p+q)/2
        for t in(-.85,.85):a-=(9*np.exp(-((x-m-t)/.33)**2))[None]
        a-=(5*np.exp(-((x-m)/.4)**2))[None]
    a+=(6*np.clip((k[0]-x)/k[0],0,1)+6*np.clip((x-k[-1])/(gen-k[-1]),0,1))[None]
    yama(a,int(W*.52),int(H*.12),int(W*.16),int(H*.10),86);yama(a,int(W*.17),int(H*.63),int(W*.13),int(H*.16),92)
    # zift dolgulu ince çatlaklar
    for x0,y0,n in((.30,.05,300),(.71,.42,360),(.45,.80,180)):
        X=x0*W
        for i in range(n):
            X+=R.normal(0,.7);yy=(int(y0*H)+i)%H;a[yy,int(X)-1:int(X)+2]-=26
    im=np.stack([a*1.,a*1.,a*1.015],-1);yy=np.arange(H)/H*boy;asn=np.clip(.86+nz(H,W,1.2,1.2)*.10+nz(H,W,14,3)*.05,.45,1)
    def ciz(x0,w,mask):
        i0,i1=int((x0-w/2)/gen*W),int(math.ceil((x0+w/2)/gen*W));m=(asn[:,i0:i1]*mask[:,None])[...,None];im[:,i0:i1]=im[:,i0:i1]*(1-m)+np.array([232,232,226])*m
    for c in cizgiler:ciz(c,.19,((yy%12)<4.6).astype(float))
    ciz(sol,.24,np.ones(H));ciz(sag,.24,np.ones(H))
    if oluk:
        for a0,a1 in((0,int(.42/gen*W)),(W-int(.42/gen*W),W)):im[:,a0:a1]=np.array([150,147,140])+nz(H,a1-a0,1,1)[...,None]*5
        d=Image.fromarray(np.clip(im,0,255).astype('uint8'));g=ImageDraw.Draw(d)
        for mx,my in((.36,.33),(.66,.86)):
            r=int(.36/gen*W);ry=int(.36/boy*H);g.ellipse((mx*W-r,my*H-ry,mx*W+r,my*H+ry),fill=(66,65,64),outline=(120,118,114),width=2)
        return d
    return Image.fromarray(np.clip(im,0,255).astype('uint8'))
def sokak():
    a=asfalt(256,256,108);return Image.fromarray(np.clip(np.stack([a,a,a*1.01],-1),0,255).astype('uint8'))
def bisiklet():
    a=nz(256,256,.8,.8)*4;im=np.stack([a+58,a+104,a+142],-1);x=np.arange(256);y=np.arange(256)
    for c in(10,246):im[:,abs(x-c)<5]=225
    im[np.ix_((y%128)<56,abs(x-128)<4)]=225;return Image.fromarray(np.clip(im,0,255).astype('uint8'))
def cam(g,b,S,koyu=0):
    x0,y0,x1,y1=b;r=rnd.random();t=(38,48,58) if r<.5 else(58,72,86) if r<.8 else(92,104,112)
    g.rectangle(b,fill=t);h=y1-y0
    g.polygon([(x0,y0+h*.62),(x0,y0),(x0+(x1-x0)*.62,y0)],fill=tuple(min(255,int(c*1.38)+8) for c in t))
    if rnd.random()<.55:# perde
        w=(x1-x0)*rnd.choice([.25,.4,.95]);c=rnd.choice([(214,208,196),(196,190,182),(222,216,206),(170,150,132)]);g.rectangle((x0,y0,x0+w,y1),fill=tuple(int(v*.8) for v in c))
        for i in range(int(w/6)):g.line((x0+i*6,y0,x0+i*6,y1),fill=tuple(int(v*.68) for v in c))
def pencere(g,x,y,w,h,ce=(236,236,232),kanat=2):
    g.rectangle((x-3,y-3,x+w+3,y+h+3),fill=(150,148,143));g.rectangle((x-1,y-1,x+w+1,y+h+1),fill=ce)
    k=w/kanat
    for i in range(kanat):cam(g,(x+i*k+3,y+3,x+(i+1)*k-3,y+h-3),0)
    g.rectangle((x-6,y+h+3,x+w+6,y+h+8),fill=(206,203,196));g.rectangle((x-4,y+h+9,x+w+4,y+h+13),fill=(150,147,141))
def duvar(ton=226):
    a=ton+nz(1024,1024,.8,.8)*2.2+nz(1024,1024,90,40)*4+nz(1024,1024,60,2.5)*2.2;return Image.fromarray(np.clip(np.stack([a,a*.993,a*.975],-1),0,255).astype('uint8'))
def klima(g,x,y):g.rectangle((x,y,x+30,y+20),fill=(222,222,218),outline=(150,150,148));g.ellipse((x+4,y+2,x+20,y+18),fill=(120,122,124));g.line((x+30,y+18,x+34,y+40),fill=(170,170,168),width=2)
def balkon(g,x0,x1,yb,tur,renk):
    # yb: döşeme altı; kapı + korkuluk
    g.rectangle((x0+4,yb-104,x1-4,yb-8),fill=(112,109,104))# gölgeli iç
    m=(x0+x1)/2;pencere(g,x0+16,yb-94,(x1-x0)*.36,84,kanat=1);pencere(g,m+4,yb-94,(x1-x0)/2-26,62)
    if rnd.random()<.12:# çamaşır
        for i in range(5):g.rectangle((x0+20+i*(x1-x0-40)/5,yb-66,x0+20+(i+.8)*(x1-x0-40)/5,yb-44),fill=rnd.choice([(230,230,230),(180,70,70),(80,110,160),(220,200,120),(90,140,110)]))
    if rnd.random()<.24:t=rnd.choice([(176,70,52),(66,108,84),(196,150,70),(70,92,130)]);g.polygon([(x0+2,yb-112),(x1-2,yb-112),(x1+3,yb-90),(x0-3,yb-90)],fill=t);[g.polygon([(x0+2+i*22,yb-112),(x0+13+i*22,yb-112),(x0+12+i*22,yb-90),(x0+i*22,yb-90)],fill=(232,226,214)) for i in range(int((x1-x0)/22))]
    if tur=='cam':g.rectangle((x0,yb-46,x1,yb-8),fill=(136,160,170));g.polygon([(x0,yb-46),(x0+50,yb-46),(x0+20,yb-8),(x0,yb-8)],fill=(172,192,198));g.rectangle((x0,yb-49,x1,yb-45),fill=(212,214,214))
    elif tur=='dolu':g.rectangle((x0,yb-46,x1,yb-8),fill=renk);g.rectangle((x0-2,yb-50,x1+2,yb-45),fill=(238,236,230))
    else:
        g.rectangle((x0,yb-48,x1,yb-44),fill=(58,60,62));g.rectangle((x0,yb-12,x1,yb-9),fill=(58,60,62))
        for x in range(int(x0),int(x1),7):g.line((x,yb-46,x,yb-9),fill=(58,60,62),width=2)
    g.rectangle((x0-3,yb-9,x1+3,yb),fill=(224,221,213));g.rectangle((x0-1,yb+1,x1+1,yb+9),fill=(128,125,119))
def apartman(t):
    im=duvar([228,224,230][t]);g=ImageDraw.Draw(im);C=128
    if t==2:# yeni yapı: ahşap ve gri şeritler, camlı balkon
        for f in range(8):g.rectangle((0,f*C,1024,f*C+16),fill=(178,178,176));
        for x in(0,4):g.rectangle((x*C+2*C-14,0,x*C+2*C+14,1024),fill=(150,108,74))
    for f in range(8):
        y=f*C
        if t==0:
            for k in range(2):
                o=k*4*C;balkon(g,o+C*1+8,o+C*3-8,y+C-2,'demir' if (f+k)%3 else 'cam',(206,196,180))
                for c in(0,3):pencere(g,o+c*C+26,y+30,76,64);rnd.random()<.28 and klima(g,o+c*C+90,y+102)
        elif t==1:
            for c in range(8):
                if c%4==1:balkon(g,c*C+6,c*C+C+36,y+C-2,'dolu',(214,206,194))
                elif c%4!=2:pencere(g,c*C+22,y+28,84,68,kanat=3 if c%4==3 else 2);rnd.random()<.25 and klima(g,c*C+86,y+103)
                else:pencere(g,c*C+58,y+28,50,68,kanat=1)
        else:
            for k in range(2):
                o=k*4*C;pencere(g,o+16,y+26,C*2-46,84,ce=(70,72,75),kanat=4);balkon(g,o+C*2+20,o+C*4-8,y+C-2,'cam',0)
    im=np.asarray(im.filter(ImageFilter.GaussianBlur(.5))).astype(float);im+=nz(1024,1024,.7,.7)[...,None]*2;return Image.fromarray(np.clip(im,0,255).astype('uint8')).resize((512,512),Image.LANCZOS) if 0 else Image.fromarray(np.clip(im,0,255).astype('uint8'))
def dukkan():
    im=Image.new('RGB',(2048,384),(120,118,114));g=ImageDraw.Draw(im);D=[('ECZANE','#f4f4f2','#c5202b'),('FIRIN','#7a3f1d','#ffe9c2'),('KEBAP SALONU','#b3201a','#fff3d6'),('KUAFÖR','#1d1f24','#f0d9a8'),('MARKET','#1f6b3a','#ffffff'),('KİTABEVİ','#23395d','#ffffff'),('DONDURMA','#f2b7c4','#7a1f3d'),('KAHVE','#2f2a26','#f3e6d0')]
    for i,(a,z,y) in enumerate(D):
        x=i*256;g.rectangle((x,0,x+255,383),fill=(170,166,158));g.rectangle((x+4,22,x+251,96),fill=z);n=62
        while g.textlength(a,font=F(n,'LiberationSans-Bold'))>(224 if a!='ECZANE' else 172):n-=2
        g.text((x+(128 if a!='ECZANE' else 100),59),a,font=F(n,'LiberationSans-Bold'),fill=y,anchor='mm')
        g.rectangle((x+10,104,x+246,376),fill=(38,42,46));ic=rnd.choice([(214,170,104),(200,196,180),(176,190,200)])
        for q in range(118):g.line((x+14,110+q*2.2,x+242,110+q*2.2),fill=tuple(int(c*(.62-.0032*q)) for c in ic))
        for r in range(3):# raflar
            yy=190+r*58;g.rectangle((x+18,yy,x+166,yy+4),fill=(70,60,50))
            for k in range(9):hh=rnd.randint(14,36);g.rectangle((x+22+k*16,yy-hh,x+34+k*16,yy),fill=tuple(rnd.randint(70,215) for _ in range(3)))
        g.rectangle((x+176,112,x+240,376),fill=(52,60,66),outline=(190,190,188),width=5);g.polygon([(x+182,300),(x+182,120),(x+230,120)],fill=(98,112,120));g.polygon([(x+20,240),(x+20,112),(x+120,112)],fill=None,outline=(200,206,208))
        if a=='ECZANE':g.ellipse((x+196,30,x+244,78),fill='#c5202b');g.text((x+220,54),'E',font=F(40,'LiberationSans-Bold'),fill='white',anchor='mm')
        if i in(1,2,7):
            for k in range(8):g.polygon([(x+8+k*30,98),(x+38+k*30,98),(x+36+k*30,146),(x+4+k*30,146)],fill=y if k%2 else z)
    return im
def korkuluk():
    im=Image.new('RGB',(256,128),(70,88,80));a=Image.new('L',(256,128),0);g=ImageDraw.Draw(a);d=ImageDraw.Draw(im)
    for y in(6,112):g.rectangle((0,y,256,y+9),fill=255);d.rectangle((0,y,256,y+3),fill=(110,130,120))
    for x in range(0,256,16):g.rectangle((x+5,8,x+10,118),fill=255);d.rectangle((x+5,8,x+6,118),fill=(104,122,113))
    return im,a
def beton():
    a=172+nz(256,512,.8,.8)*5+nz(256,512,8,24)*4;y=np.arange(256)[:,None];a-=22*np.clip((y-170)/86,0,1);a+=nz(256,512,40,1.5)*4
    for x in(0,1,2):a[:,x]-=45
    return Image.fromarray(np.clip(np.stack([a,a*.99,a*.965],-1),0,255).astype('uint8'))
DOKU=dict(yol=lambda:yol(23.5,[5.8,10.4,15.0],1.2,19.6),sehir=lambda:yol(18.9,[5.0,9.45,13.9],.62,18.28,oluk=1),sokak=sokak,bisiklet=bisiklet,ap0=lambda:apartman(0),ap1=lambda:apartman(1),ap2=lambda:apartman(2),dukkan=dukkan,beton=beton)
if __name__=='__main__':
    K=Image.new('RGB',(1800,1300));x=y=0
    for n,f in DOKU.items():
        im=f();t=im.resize((590,int(590*im.height/im.width))) if im.width>590 else im
        if x+t.width>1800:x=0;y+=600 if y==0 else 350
        K.paste(t,(x,y));x+=600 if t.width>300 else 270
    K.save('yenidoku.jpg')
