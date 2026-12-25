# Bakü pistinin dokuları: kireç taşı cepheler, sur, asfalt, bordür, tel çit, seyirci. Hepsi burada çizilir
import math,random,numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import gaussian_filter as gf
R=np.random.default_rng(8);rd=random.Random(8)
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',n)
def nz(h,w,a,b=None):q=gf(R.standard_normal((h,w)),(a,b or a),mode='wrap');return q/q.std()
def im_(a):return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def tas(W,H,renk,sy,sx,derz=16,oyn=7):
    """kesme taş duvar: sıra yüksekliği sy, taş boyu sx (piksel)"""
    a=np.ones((H,W))*0.;g=np.zeros((H,W))
    for j in range(math.ceil(H/sy)):
        o=(j%2)*sx//2
        for i in range(-1,math.ceil(W/sx)+1):
            v=rd.gauss(0,oyn);x0,x1=max(0,i*sx+o),min(W,(i+1)*sx+o)
            if x1<=x0:continue
            a[j*sy:(j+1)*sy,x0:x1]=v;g[j*sy:(j+1)*sy,x0:min(W,x0+2)]=1
        g[j*sy:j*sy+2]=1
    a=a+nz(H,W,1)*3+nz(H,W,40,25)*5-g*derz;return np.asarray(renk,float)*(1+a[...,None]/230)
def cam(g,x0,y0,x1,y1,kem=False,ton=None):
    t=ton or rd.choice([(46,56,64),(58,70,80),(74,88,98),(40,46,52)]);r=(x1-x0)/2
    if kem:g.pieslice((x0,y0,x1,y0+2*r),180,360,fill=t);g.rectangle((x0,y0+r,x1,y1),fill=t)
    else:g.rectangle((x0,y0,x1,y1),fill=t)
    g.polygon([(x0+2,y1-(y1-y0)*.35),(x0+2,y0+(r if kem else 2)),(x1-(x1-x0)*.3,y0+(r if kem else 2))],fill=tuple(int(c*1.3)+8 for c in t))
    if rd.random()<.4:g.rectangle((x0+2,y0+(r if kem else 3),x0+(x1-x0)*rd.choice([.3,.45,.95]),y1-2),fill=tuple(int(c*rd.uniform(.62,.8)) for c in(214,205,188)))
    m=(x0+x1)/2;ce=(120,96,70);g.line((m,y0+2,m,y1),fill=ce,width=4);g.line((x0,y0+(y1-y0)*.34,x1,y0+(y1-y0)*.34),fill=ce,width=4)
    if kem:g.arc((x0-2,y0-2,x1+2,y0+2*r+2),180,360,fill=ce,width=4)
    g.line((x0,y0+(r if kem else 0),x0,y1),fill=ce,width=4);g.line((x1,y0+(r if kem else 0),x1,y1),fill=ce,width=4)
A=(248,232,196);G1=(176,156,120);G2=(150,130,98)
def korkuluk(g,x0,x1,y,tas_=True):
    g.rectangle((x0-6,y+34,x1+6,y+48),fill=A);g.rectangle((x0-4,y+49,x1+4,y+58),fill=G2)
    if tas_:
        for x in range(int(x0),int(x1)-4,13):g.ellipse((x,y+6,x+9,y+34),fill=(236,220,184),outline=G1)
        g.rectangle((x0-4,y-2,x1+4,y+7),fill=A)
    else:
        for x in range(int(x0),int(x1),9):g.line((x,y,x,y+34),fill=(40,40,42),width=3);g.arc((x-4,y+8,x+5,y+20),0,360,fill=(40,40,42),width=2)
        g.line((x0,y,x1,y),fill=(34,34,36),width=5)
def cephe(t):
    """1024 piksel: 4 kat (17,6 m) × 5 aralık (18 m)"""
    n=1024
    if t in(0,9):# petrol zenginlerinin konakları: kemerli pencere, sütunçe, taş korkuluk. 9: aynısının kırmızı tuğlalısı (Şehir Duması)
        im=im_(tas(n,n,(229,210,170),32,86) if t==0 else tas(n,n,(158,80,60),11,26,20,12));g=ImageDraw.Draw(im);w=n/5
        for f in range(4):
            y=f*256;kem=f%2==0
            for i in range(5):
                x=i*w+w/2;b=46;y0,y1=y+66,y+216
                g.rectangle((x-b-14,y0+(b if kem else -6),x+b+14,y1+6),fill=(240,224,188),outline=G1,width=3)
                if kem:g.pieslice((x-b-14,y0-14,x+b+14,y0+2*b+14),180,360,fill=(240,224,188),outline=G1,width=3);g.polygon([(x-10,y0-22),(x+10,y0-22),(x+6,y0+4),(x-6,y0+4)],fill=A,outline=G1)
                else:g.polygon([(x-b-24,y0-10),(x+b+24,y0-10),(x,y0-46)],fill=A,outline=G1)
                cam(g,x-b,y0,x+b,y1,kem)
                if (i+f)%5 in(1,3) and f<3:korkuluk(g,x-b-16,x+b+16,y1-34,f%2==0)
                else:g.rectangle((x-b-20,y1+4,x+b+20,y1+14),fill=A);g.rectangle((x-b-16,y1+15,x+b+16,y1+20),fill=G2)
                xs=i*w;g.rectangle((xs-11,y+34,xs+11,y+232),fill=(238,221,184));g.line((xs+11,y+34,xs+11,y+232),fill=G1,width=4);g.rectangle((xs-17,y+34,xs+17,y+50),fill=A);g.rectangle((xs-17,y+218,xs+17,y+234),fill=A)
            g.rectangle((0,y+236,n,y+250),fill=A);g.rectangle((0,y+251,n,y+256),fill=G2)
            for x in range(0,n,20):g.rectangle((x,y+22,x+10,y+31),fill=A)
            g.rectangle((0,y+32,n,y+34),fill=G2)
        g.rectangle((0,0,n,14),fill=A)
    elif t==1:# sovyet dönemi: düzgün sıra, çerçeveli pencere, sundurmalı balkon
        im=im_(tas(n,n,(222,206,172),26,64,11,5));g=ImageDraw.Draw(im);w=n/5
        for f in range(4):
            y=f*256
            for i in range(5):
                x=i*w+w/2;b=42;y0,y1=y+58,y+208
                if i in(1,3):
                    g.rectangle((x-b-26,y0-20,x+b+26,y1+30),fill=(150,134,106));g.pieslice((x-b-26,y0-58,x+b+26,y0+42),180,360,fill=(150,134,106));cam(g,x-b,y0+10,x+b,y1+26);korkuluk(g,x-b-26,x+b+26,y1-22,True)
                    for q in(-1,1):g.rectangle((x+q*(b+26)-7,y0-16,x+q*(b+26)+7,y1+30),fill=(238,223,190),outline=G1)
                else:g.rectangle((x-b-10,y0-12,x+b+10,y1+10),fill=(238,223,190),outline=G1,width=2);cam(g,x-b,y0,x+b,y1);g.rectangle((x-b-18,y0-26,x+b+18,y0-14),fill=A);g.rectangle((x-b-16,y1+8,x+b+16,y1+16),fill=A)
                if rd.random()<.16:g.rectangle((x+b+16,y1-10,x+b+50,y1+14),fill=(214,214,210),outline=(150,150,146));g.ellipse((x+b+20,y1-7,x+b+38,y1+11),fill=(110,112,114))
            g.rectangle((0,y+244,n,y+254),fill=(238,223,190));g.line((0,y+255,n,y+255),fill=G2,width=3)
    elif t==2:# yeni iş kulesi: cam giydirme
        a=np.zeros((n,n,3));x=np.arange(n);y=np.arange(n)
        for j in range(8):
            for i in range(10):
                v=np.array([92,122,142])*rd.uniform(.72,1.12);a[j*128:(j+1)*128,int(i*102.4):int((i+1)*102.4)]=v*(1+np.linspace(.22,-.16,128))[:,None,None]
        im=im_(a+nz(n,n,30)[...,None]*4);g=ImageDraw.Draw(im)
        for j in range(8):g.rectangle((0,j*128+104,n,j*128+127),fill=(196,200,200));g.line((0,j*128+103,n,j*128+103),fill=(60,70,78),width=3)
        for i in range(10):g.rectangle((i*102.4-3,0,i*102.4+3,n),fill=(176,182,184))
    elif t==3:# İçerişehir evleri: moloz taş, küçük pencere, ahşap şebekeli cumba
        im=im_(tas(n,n,(214,190,146),24,42,20,11));g=ImageDraw.Draw(im);w=n/4
        for f in range(4):
            y=f*256
            for i in range(4):
                x=i*w+w/2
                if (i*2+f)%4==1:
                    g.rectangle((x-88,y+40,x+88,y+214),fill=(116,74,42),outline=(70,44,24),width=5)
                    for q in range(4):cam(g,x-80+q*41,y+52,x-45+q*41,y+140,ton=(52,54,52));g.rectangle((x-80+q*41,y+152,x-45+q*41,y+204),fill=(134,88,52),outline=(82,52,30),width=3)
                    g.polygon([(x-96,y+40),(x+96,y+40),(x+84,y+22),(x-84,y+22)],fill=(96,62,36));g.rectangle((x-94,y+214,x+94,y+226),fill=(86,56,32))
                else:g.rectangle((x-44,y+66,x+44,y+206),fill=(228,206,164),outline=G1,width=3);cam(g,x-32,y+80,x+32,y+194,kem=(i+f)%3==0)
    elif t==5:# stalin dönemi konutu: cumbalı çıkma, çift sütunlu loca, kararmış taş
        im=im_(tas(n,n,(212,194,160),28,72,13,6)*(1-.10*np.clip(nz(n,n,60,9),-.4,2))[...,None]);g=ImageDraw.Draw(im);w=n/5;S=(236,220,186)
        for f in range(4):
            y=f*256
            for i in range(5):
                x=i*w+w/2
                if i==2:# loca: koyu derinlik, iki ince sütun
                    g.rectangle((x-92,y+26,x+92,y+226),fill=(120,106,84));g.rectangle((x-92,y+26,x+92,y+62),fill=(92,80,64));cam(g,x-62,y+84,x-8,y+214);cam(g,x+8,y+84,x+62,y+214)
                    for q in(-88,-30,30,88):g.rectangle((x+q-8,y+30,x+q+8,y+190),fill=S);g.line((x+q+8,y+30,x+q+8,y+190),fill=G2,width=3);g.rectangle((x+q-13,y+26,x+q+13,y+40),fill=A)
                    korkuluk(g,x-92,x+92,y+184)
                elif i in(0,4):# çıkma: üçlü pencere
                    g.rectangle((x-84,y,x+84,y+256),fill=(226,208,172));g.line((x+84,y,x+84,y+256),fill=G2,width=6);g.line((x-84,y,x-84,y+256),fill=A,width=4)
                    for q in(-52,0,52):cam(g,x+q-21,y+66,x+q+21,y+196)
                    g.rectangle((x-78,y+200,x+78,y+212),fill=A);g.rectangle((x-70,y+216,x+70,y+238),fill=(206,188,150),outline=G1,width=2)
                else:g.rectangle((x-46,y+50,x+46,y+206),fill=S,outline=G1,width=2);cam(g,x-36,y+62,x+36,y+198);g.rectangle((x-56,y+38,x+56,y+50),fill=A);g.rectangle((x-52,y+204,x+52,y+214),fill=A)
                if i in(1,3) and rd.random()<.4:g.rectangle((x-24,y+216,x+24,y+240),fill=(206,206,202),outline=(140,140,136));g.ellipse((x-6,y+218,x+14,y+238),fill=(104,106,108))
            g.rectangle((0,y+246,n,y+254),fill=S)
    elif t==6:# Venedik gotiği (İsmailiyyə sarayı): sivri kemer çiftleri, taş dantel, gül bezek. 4 aralık × 3 kat
        im=im_(tas(n,n,(236,222,190),26,64,9,4));g=ImageDraw.Draw(im);w=n/4;K=(246,234,206)
        def sivri(x,y0,y1,b,f):g.polygon([(x-b,y1),(x-b,y0+b*1.5)]+[(x-b+b*(1-math.cos(k/8*1.2))*1.57,y0+b*1.5*(1-math.sin(k/8*1.5707))) for k in range(9)]+[(x+b-b*(1-math.cos(k/8*1.2))*1.57,y0+b*1.5*(1-math.sin(k/8*1.5707))) for k in range(8,-1,-1)]+[(x+b,y1)],fill=f)
        for f in range(3):
            y=f*341
            for i in range(4):
                x=i*w+w/2;sivri(x,y+22,y+306,96,G1);sivri(x,y+27,y+306,91,K)
                for q in(-42,42):sivri(x+q,y+112,y+288,37,(150,132,100));sivri(x+q,y+119,y+284,31,(48,58,66));g.line((x+q,y+130,x+q,y+284),fill=(110,88,62),width=4);g.line((x+q-30,y+190,x+q+30,y+190),fill=(110,88,62),width=4);g.polygon([(x+q-28,y+284),(x+q-28,y+210),(x+q+8,y+284)],fill=(78,92,102))
                g.ellipse((x-27,y+62,x+27,y+116),fill=(142,124,94));[g.ellipse((x+math.cos(k*1.571)*12-9,y+89+math.sin(k*1.571)*12-9,x+math.cos(k*1.571)*12+9,y+89+math.sin(k*1.571)*12+9),fill=(58,66,72)) for k in range(4)]
                g.rectangle((x-6,y+128,x+6,y+288),fill=K);korkuluk(g,x-86,x+86,y+262) if f==1 else g.rectangle((x-92,y+288,x+92,y+302),fill=A)
                xs=i*w;g.rectangle((xs-15,y,xs+15,y+341),fill=K);g.line((xs+15,y,xs+15,y+341),fill=G1,width=4)
                for q in range(6):g.ellipse((xs-7,y+20+q*50,xs+7,y+44+q*50),fill=G1)
            g.rectangle((0,y+314,n,y+338),fill=K)
            for x in range(0,n,32):g.pieslice((x+2,y+302,x+30,y+332),180,360,fill=(196,176,138))
            g.rectangle((0,y+336,n,y+341),fill=G2)
    elif t==7:# 1970 sonrası kamu ve iş binası: dikey beyaz taş, aralarında koyu cam. 6 aralık × 4 kat
        a=np.ones((n,n,3))*np.array([224,218,204])+nz(n,n,1)[...,None]*2+nz(n,n,40,20)[...,None]*4;im=im_(a);g=ImageDraw.Draw(im);w=n/6
        for f in range(4):
            y=f*256
            for i in range(6):
                x=i*w;c=rd.choice([(52,70,84),(66,88,102),(80,102,116),(44,58,70)]);g.rectangle((x+34,y,x+w-34,y+256),fill=(98,104,106));g.rectangle((x+38,y+34,x+w-38,y+206),fill=c);g.polygon([(x+38,y+206),(x+38,y+60),(x+w-60,y+34),(x+w-38,y+34)],fill=tuple(int(q*1.25)+6 for q in c));g.line((x+w/2,y+34,x+w/2,y+206),fill=(150,154,152),width=5);g.line((x+38,y+92,x+w-38,y+92),fill=(150,154,152),width=4)
                if rd.random()<.3:g.rectangle((x+42,y+96,x+w/2-4,y+rd.randrange(130,200)),fill=(196,192,180))
                g.line((x+33,y,x+33,y+256),fill=(158,150,134),width=5);g.line((x+w-34,y,x+w-34,y+256),fill=(250,246,234),width=4)
    elif t==8:# Nizami Edebiyat Müzesi: mavi çinili localar, içinde şair heykelleri. 4 aralık × iki kat boyu tek sıra
        im=im_(tas(n,n,(226,208,170),36,92,12,5));g=ImageDraw.Draw(im);w=n/4;S=(242,226,192);M=[(34,108,142),(24,82,122),(52,140,160),(196,166,92)]
        for i in range(4):
            x=i*w+w/2;b=92;sv=lambda b,y0,y1:[(x-b,y1)]+[(x-b*math.cos(k/8*1.5707)**.8,y0+b*1.35*(1-math.sin(k/8*1.5707)**.8)) for k in range(9)]+[(x+b*math.cos(k/8*1.5707)**.8,y0+b*1.35*(1-math.sin(k/8*1.5707)**.8)) for k in range(8,-1,-1)]+[(x+b,y1)];g.polygon(sv(b+16,112,960),fill=S,outline=G1);g.polygon(sv(b,136,940),fill=M[0])
            for yy in range(180,900,26):
                for xx in range(int(x-b)+8,int(x+b)-12,26):
                    if yy>262 or abs(xx+10-x)<(yy-136)*.72-8:g.polygon([(xx+10,yy),(xx+20,yy+10),(xx+10,yy+20),(xx,yy+10)],fill=M[1+((xx//26+yy//26)%3)])
            H_=(214,204,184);g.rectangle((x-44,850,x+44,940),fill=(188,174,146),outline=G2,width=3);g.polygon([(x-34,850),(x-42,600),(x-30,520),(x+30,520),(x+42,600),(x+34,850)],fill=H_);g.polygon([(x+8,850),(x+14,530),(x+30,520),(x+42,600),(x+34,850)],fill=(178,168,148));g.ellipse((x-21,452,x+21,520),fill=H_);g.pieslice((x-25,440,x+25,496),180,360,fill=(198,188,166));g.line((x-20,600,x+24,660),fill=(160,150,130),width=9)
            xs=i*w;g.rectangle((xs-26,90,xs+26,980),fill=S);g.line((xs+26,90,xs+26,980),fill=G1,width=5);g.rectangle((xs-36,70,xs+36,96),fill=A,outline=G1)
        g.rectangle((0,20,n,64),fill=S);g.rectangle((0,64,n,72),fill=G2);g.rectangle((0,980,n,n),fill=S)
        for x in range(0,n,28):g.rectangle((x,46,x+14,62),fill=G1)
    else:# Hükümet Evi: iki katlı yüksek kemerler
        im=im_(tas(n,n,(233,216,178),30,72,12,5));g=ImageDraw.Draw(im);w=n/5
        for f in range(2):
            y=f*512
            for i in range(5):
                x=i*w+w/2;b=62;g.rectangle((x-b-10,y+60+b,x+b+10,y+476),fill=(244,230,196));g.pieslice((x-b-10,y+50,x+b+10,y+70+2*b),180,360,fill=(244,230,196),outline=G1,width=3)
                g.rectangle((x-b,y+60+b,x+b,y+476),fill=(142,126,98));g.pieslice((x-b,y+60,x+b,y+60+2*b),180,360,fill=(142,126,98));cam(g,x-36,y+110,x+36,y+250,True);cam(g,x-36,y+296,x+36,y+430);korkuluk(g,x-b,x+b,y+424)
                xs=i*w;g.rectangle((xs-22,y+70,xs+22,y+486),fill=(246,232,198));g.line((xs+22,y+70,xs+22,y+486),fill=G1,width=5);g.rectangle((xs-32,y+50,xs+32,y+72),fill=A,outline=G1)
            g.rectangle((0,y+22,n,y+46),fill=A);g.rectangle((0,y+47,n,y+52),fill=G2);g.rectangle((0,y+490,n,y+508),fill=A);g.rectangle((0,y+0,n,y+18),fill=(238,222,186))
            for x in range(0,n,24):g.rectangle((x,y+38,x+12,y+48),fill=G1)
    return im
DUK=['ÇAY EVİ','KİTAB','ÇÖRƏK','XALÇA','MODA','KAFE','GÜL','APTEK','ŞİRNİYYAT','OPTİKA']
def dukkan():# zemin kat: taş kemerli dükkânlar. 2048 × 256: 10 aralık (36 m) × 5 m
    im=im_(tas(2048,256,(218,198,156),42,100,18,6));g=ImageDraw.Draw(im);w=204.8
    for i in range(10):
        x=i*w+w/2;b=78;g.rectangle((x-b-9,96,x+b+9,256),fill=(240,224,188));g.pieslice((x-b-9,18,x+b+9,190),180,360,fill=(240,224,188),outline=G1,width=3);r=rd.choice([(40,44,48),(52,46,40),(34,46,54)]);g.rectangle((x-b,100,x+b,252),fill=r);g.pieslice((x-b,27,x+b,181),180,360,fill=r)
        for q in(-1,1):g.rectangle((x+(q*40)-30,112,x+(q*40)+30,226),fill=rd.choice([(172,150,110),(120,130,130),(196,176,130),(90,104,112)]));g.polygon([(x+q*40-30,112),(x+q*40+14,112),(x+q*40-30,190)],fill=(206,200,180))
        t=rd.choice([(132,38,30),(30,72,60),(38,58,96),(110,78,40)]);g.rectangle((x-b+4,74,x+b-4,104),fill=t);g.text((x,89),DUK[i],font=F(21),fill=(246,238,214),anchor='mm')
        if i%3==1:
            for q in range(8):g.polygon([(x-b+q*19.5,104),(x-b+(q+1)*19.5,104),(x-b+(q+1)*19.5,132),(x-b+q*19.5,132)],fill=t if q%2 else (236,230,214))
        g.polygon([(x-9,8),(x+9,8),(x+5,34),(x-5,34)],fill=A,outline=G1)
    g.rectangle((0,0,2048,9),fill=A);g.rectangle((0,240,2048,256),fill=(160,144,116));return im
def sur():# kale duvarı: kaba yontulmuş, yer yer koyu taş
    a=tas(512,512,(206,180,132),26,46,26,13);l=nz(512,512,24)[...,None]*9;return im_(a+l)
def kule():# Kız Kulesi gövdesi: dışa taşan yatay taş dilimler
    a=tas(512,512,(196,172,130),16,40,14,8);y=np.arange(512)%32;a*=(np.where(y<16,1.08,.74)*(1-.10*(y==16)))[:,None,None];return im_(a)
def yol():# yarış asfaltı 18 m: açık kenar, ortada koyu lastik izi, silik sokak çizgileri. 1024 = 30 m
    n=1024;a=88+nz(n,n,.6)*6+nz(n,n,2)*3+nz(n,n,70,14)*3.4;x=np.arange(n)/n
    a-=13*np.exp(-((x-.5)/.20)**2)[None];a-=6*np.exp(-((x-.36)/.025)**2)[None]+6*np.exp(-((x-.44)/.025)**2)[None]+6*np.exp(-((x-.57)/.025)**2)[None]+6*np.exp(-((x-.65)/.025)**2)[None]
    c=R.random((n,n));a=np.where(c>.986,a+20,a);im=np.stack([a,a,a*1.02],-1)
    for x0,x1 in((.022,.034),(.966,.978)):im[:,int(x0*n):int(x1*n)]=226+nz(n,int(x1*n)-int(x0*n),1)[...,None]*7
    for i in range(7):# lastik izleri
        x=rd.uniform(.25,.75);y0=rd.randrange(n);l=rd.randrange(180,420);yy=(y0+np.arange(l))%n;xx=(x*n+np.linspace(0,rd.uniform(-30,30),l)).astype(int)
        for q in range(-4,5):im[yy,np.clip(xx+q,0,n-1)]-=np.interp(np.arange(l),[0,40,l],[0,17,3])[:,None]
    im[int(n*.52):int(n*.52)+5]-=16;return im_(im)
def parke():# İçerişehir: küp taş
    a=tas(512,512,(158,150,138),22,24,30,11);return im_(a+nz(512,512,30)[...,None]*4)
def zemin():# şehir kaldırımı: iri açık taş karolar
    return im_(tas(512,512,(196,188,172),64,64,16,5))
def bariyer():# beton blok 4 m + üstünde reklam kuşağı. 1024 × 256, 4 blok
    a=np.ones((256,1024,3))*np.array([206,204,198])+nz(256,1024,1)[...,None]*4+nz(256,1024,20,50)[...,None]*5;im=im_(a);g=ImageDraw.Draw(im);R_=[((0,122,170),'BAKI'),((206,32,44),'VOLTAJ'),((0,128,86),'XƏZƏR'),((22,30,44),'KÜLƏK FM')]
    for i,(c,t) in enumerate(R_):
        x=i*256;g.rectangle((x+3,20,x+253,176),fill=c);g.text((x+128,98),t,font=F(76 if len(t)<5 else 56 if len(t)<7 else 46),fill='white',anchor='mm');g.line((x,0,x,256),fill=(96,94,90),width=4);g.rectangle((x+3,222,x+253,256),fill=(150,148,142))
        for q in(60,196):g.rectangle((x+q-16,228,x+q+16,250),fill=(60,60,60))
    return im
def cit():# yarış teli: renk ve alfa
    n=256;c=np.zeros((n,n));y,x=np.mgrid[0:n,0:n]
    for s in(1,-1):c[((x+s*y)%32)<4]=1
    for q in(6,250):c[abs(y-q)<4]=1
    c[:,:9]=1;c[:,-6:]=1;c[abs(y-128)<3]=1;k=np.ones((n,n,3))*np.array([150,154,158]);k[:,:9]=(112,116,120);return im_(k),im_(np.repeat((c*255)[...,None],3,2))
def kerb():
    a=np.zeros((128,256,3));a[:]=(228,226,220);a[:,:128]=(196,30,34);return im_(a+nz(128,256,1)[...,None]*4-nz(128,256,3,20)[...,None]*5)
def tecpro():
    a=np.zeros((128,256,3));a[:]=(26,86,164);a[:,170:]=(226,228,230);im=im_(a);g=ImageDraw.Draw(im)
    for x in(0,85,170):g.line((x,0,x,128),fill=(16,30,60),width=5)
    for y in(42,86):g.line((0,y,256,y),fill=(18,46,92),width=3)
    return im
def seyirci():# 512 × 128: iki sıra oturan insan
    im=Image.new('RGB',(512,128),(66,72,82));g=ImageDraw.Draw(im)
    for s in range(2):
        y=s*64;g.rectangle((0,y+50,512,y+64),fill=(28,86,150) if s else (36,98,164))
        for i in range(24):
            if rd.random()<.1:continue
            x=i*21.3+rd.uniform(1,5);c=rd.choice([(214,214,210),(196,40,42),(24,96,150),(20,130,90),(230,170,40),(40,44,54),(222,120,50),(120,160,200)]);t=rd.choice([(222,180,146),(196,150,116),(236,200,170)]);g.rounded_rectangle((x,y+24,x+17,y+56),5,fill=c);g.ellipse((x+3,y+7,x+14,y+22),fill=t);g.pieslice((x+2,y+4,x+15,y+20),180,360,fill=rd.choice([(40,30,24),(24,22,20),(190,30,34),(236,236,232)]))
    return im
def pit():# 1024 × 256: garaj kapıları, üstte camlı kat. 6 garaj = 36 m × 9 m
    im=Image.new('RGB',(1024,256),(226,228,230));g=ImageDraw.Draw(im);w=1024/6
    for i in range(6):
        x=i*w;c=[(200,36,40),(20,60,120),(230,120,30),(16,120,100),(40,42,48),(60,110,190)][i];g.rectangle((x+8,140,x+w-8,256),fill=(54,58,64));g.rectangle((x+26,166,x+w-26,256),fill=(86,90,96));g.rectangle((x+8,116,x+w-8,140),fill=c);g.text((x+w/2,128),f'PIT {i+1}',font=F(18),fill='white',anchor='mm')
        for q in range(4):cam(g,x+5+q*w/4,34,x+(q+1)*w/4-1,92,ton=(70,100,122))
    g.rectangle((0,0,1024,24),fill=(18,96,150));g.rectangle((0,98,1024,110),fill=(170,174,178));return im
def alev():# Alev Kuleleri: turuncuya dönen mavi cam
    n=512;y=np.linspace(0,1,n)[:,None,None];a=np.array([150,186,212])*(1-y)+np.array([72,112,150])*y;a=np.broadcast_to(a,(n,n,3)).copy();a*=(1+.10*np.sign(np.sin(np.arange(n)/n*2*math.pi*8)))[None,:,None]
    a[np.arange(n)%22<3]*=.72;a[:,np.arange(n)%64<3]*=.8;return im_(a+nz(n,n,40)[...,None]*8)
def levha(ADLAR):# 1024 × 1024: yol levhaları ve kapı yazıları, her satır 128
    im=Image.new('RGB',(1024,1024),'#222');g=ImageDraw.Draw(im)
    for i,(t,b,f) in enumerate(ADLAR):
        g.rectangle((0,i*128,1024,i*128+127),fill=b);n=92
        while g.textlength(t,font=F(n))>940:n-=2
        g.text((512,i*128+64),t,font=F(n),fill=f,anchor='mm')
    return im
def bayrak():# Azerbaycan bayrağı
    im=Image.new('RGB',(256,128),(0,146,188));g=ImageDraw.Draw(im);g.rectangle((0,43,256,85),fill=(226,28,52));g.rectangle((0,86,256,128),fill=(0,150,80));g.ellipse((108,48,140,80),fill='white');g.ellipse((114,51,140,77),fill=(226,28,52));c=(141,64)
    g.polygon([(c[0]+(9 if k%2==0 else 4.6)*math.cos(k*math.pi/8),c[1]+(9 if k%2==0 else 4.6)*math.sin(k*math.pi/8)) for k in range(16)],fill='white');return im
if __name__=='__main__':
    o=Image.new('RGB',(2048,1700),'#444')
    for i in range(9):o.paste(cephe(i).resize((400,400)).resize((220,220)),(i*226,0))
    o.paste(dukkan(),(0,410));x=0
    for q in(sur(),kule(),yol(),parke(),zemin()):o.paste(q.resize((400,400)),(x,680));x+=408
    y=1090
    for q in(bariyer(),pit()):o.paste(q,(0,y));y+=262
    y=1090
    for q in(cit()[1],kerb(),tecpro(),seyirci(),alev().resize((256,256)),bayrak()):o.paste(q,(1040 if y<1600 else 1560,y if y<1600 else 1100));y+=q.size[1]+4
    o.save('/tmp/baku/doku.png')
